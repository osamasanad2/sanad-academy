import type { CourseLesson } from "@/data/course-types";

export const kubernetesUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "gitops-cicd-delivery",
    titleAr:
      "التسليم المستمر وGitOps: من تعديل شيفرة إلى نشر مراقب قابل للتراجع",
    titleEn:
      "Continuous delivery and GitOps: from code change to watched rollbackable deployment",
    summaryAr:
      "تربط كل ما بنيت بسلسلة تسليم: اختبار وبناء صورة وفحص ونشر عبر Git كمصدر حقيقة وحيد، ووكيل GitOps يزامن العنقود مع المستودع ويرصد الانحراف.",
    summaryEn:
      "You connect everything built into a delivery chain: test, image build, scan, and deployment through Git as the single source of truth, with a GitOps agent syncing the cluster to the repository and detecting drift.",
    duration: "100 دقيقة",
    source: "https://argo-cd.readthedocs.io/en/stable/",
    prerequisitesAr: [
      "Helm وإصدارات وفحص صور ومراقبة.",
      "Git أساسي: تعديل وفرع وطلب دمج.",
    ],
    prerequisitesEn: [
      "Helm releases, image scanning, observability.",
      "Basic Git: change, branch, pull request.",
    ],
    objectivesAr: [
      "رسم سلسلة CI/CD من تعديل إلى نشر مراقب.",
      "شرح GitOps ومصدر الحقيقة الوحيد ورصد الانحراف.",
      "بناء صورة بإصدار فريد وفحصها قبل النشر.",
      "نشر تدريجي ببوابات اختبار ومراقبة وتراجع.",
      "منع تعديلات يدوية على إنتاج خارج المستودع.",
    ],
    objectivesEn: [
      "Draw a CI/CD chain from change to watched deployment.",
      "Explain GitOps, single source of truth, and drift detection.",
      "Build an image with a unique version and scan before deployment.",
      "Gradual deployment with test gates, watching, and rollback.",
      "Prevent manual production edits outside the repository.",
    ],
    explanationAr: [
      "سلسلة التسليم (CI/CD) خط إنتاج شيفرتك: تعديل يُختبر تلقائيًا، تُبنى صورة بإصدار فريد من بصمة التعديل، تُفحص ثغرات، تُحدّث قيم الحزمة بالإصدار الجديد في مستودع، فينشرها العنقود تدريجيًا وتراقب صحتها. كل خطوة بوابة: فشل اختبار أو فحص يوقف الخط قبل زوارك.",
      "GitOps قلب الفكرة: مستودع Git مصدر الحقيقة الوحيد لما يجب أن يكون عليه العنقود، ووكيل داخل العنقود كـArgo CD يقرأ المستودع ويزامن الواقع معه باستمرار ويرصد الانحراف (Drift) إن عدّل أحد يدويًا. النشر يصبح دمج تعديل مراجع، والتراجع إعادة تعديل سابق، والتاريخ كله مقروء.",
      "صورة بإصدار latest في سلسلة تسليم تعني لا تعرف ما نُشر فعلًا ولا تستطيع العودة إليه. إصدار فريد لكل بناء من بصمة تعديله يجعل كل نشر معروفًا وقابلًا للتراجع والمقارنة، وفحص الثغرات بوابة قبل دخول العنقود لا تقرير بعد دخوله.",
      "نشر تدريجي مراقب: نسخ جديدة تستقبل جزءًا أو تنتشر تباعًا مع فحوص جاهزية ومقاييس أخطاء، وإن ساءت المؤشرات تراجع تلقائي أو يدوي سريع. سرعة التسليم بلا بوابات ومراقبة سرعة نحو الحوادث، وبوابات بلا سرعة شلل؛ التوازن هندسة التسليم كلها.",
    ],
    explanationEn: [
      "The delivery chain (CI/CD) is your code's production line: a change is auto-tested, an image built with a unique version from the change fingerprint, scanned for vulnerabilities, chart values updated with the new version in a repository, then the cluster deploys gradually while you watch health. Each step is a gate: test or scan failure stops the line before your visitors.",
      "GitOps is the core idea: a Git repository is the single source of truth for what the cluster should be, and an in-cluster agent like Argo CD reads the repository, continuously syncs reality to it, and detects drift if someone edits manually. Deployment becomes merging a reviewed change, rollback reverting a previous change, and all history readable.",
      "An image tagged latest in a delivery chain means you do not know what actually deployed nor can return to it. A unique version per build from its change fingerprint makes every deployment known, rollbackable, and comparable, with vulnerability scanning a gate before cluster entry, not a report after.",
      "Watched gradual deployment: new copies receive a share or roll in turn with readiness probes and error metrics; if indicators worsen, fast automatic or manual rollback. Delivery speed without gates and watching is speed toward incidents; gates without speed are paralysis; balance is all of delivery engineering.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: خط إنتاج متجر على ورقة",
          en: "Start here: store production line on paper",
        },
        paragraphs: {
          ar: [
            "ارسم سلسلتك قبل أدواتها: تعديل واختبار وبناء وفحص وتحديث قيم ومزامنة ومراقبة وتراجع. كل محطة بوابة بسؤال نجاح واضح.",
            "ملف خطوات بسيط في مستودعك يوثق السلسلة ومسؤول كل محطة؛ الأدوات تخدم الرسم لا العكس.",
          ],
          en: [
            "Draw your chain before its tools: change, test, build, scan, values update, sync, watch, rollback. Each station is a gate with a clear success question.",
            "A simple steps file in your repository documents the chain and each station's owner; tools serve the drawing, not the reverse.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > delivery-plan.txt <<'EOF'\n1 change -> tests pass?\n2 build image: store-web:<git-sha>\n3 scan image -> no critical vulnerabilities?\n4 update chart values in Git (reviewed merge)\n5 GitOps agent syncs cluster\n6 watch rollout + error rate\n7 rollback = revert Git change\nEOF\ncat delivery-plan.txt",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) بداية كتابة ملف خطة حتى علامة EOF. (2) تعديل واختبارات ناجحة بوابة أولى. (3) بناء صورة بإصدار بصمة التعديل الفريد. (4) فحص ثغرات بوابة أمن. (5) تحديث قيم حزمة في Git بدمج مراجع. (6) وكيل GitOps يزامن العنقود. (7) مراقبة انتشار ونسبة أخطاء. (8) تراجع بإعادة تعديل Git. (9) نهاية الملف. (10) عرض الخطة للمراجعة.",
            en: "Line by line: (1) start writing a plan file until EOF marker. (2) change with passing tests, first gate. (3) build image versioned by unique change fingerprint. (4) vulnerability scan security gate. (5) update chart values in Git via reviewed merge. (6) GitOps agent syncs cluster. (7) watch rollout and error rate. (8) rollback by reverting Git change. (9) end of file. (10) show the plan for review.",
          },
          expectedOutput:
            "1 change -> tests pass?\n5 GitOps agent syncs cluster\n7 rollback = revert Git change",
        },
      },
      {
        title: {
          ar: "مصدر حقيقة واحد وانحراف مرصود",
          en: "One source of truth, detected drift",
        },
        paragraphs: {
          ar: [
            "عندما يكون المستودع الحقيقة، تعديل يدوي على العنقود انحراف يُرصد ويُصحح أو يُعتمد بتعديل مستودع مراجع. لا حالة خفية يعرفها شخص واحد في طرفيته.",
            "هذا يحوّل سؤال «من غيّر الإنتاج ومتى ولماذا؟» إلى تاريخ Git مقروء بمراجعاته، وهو أمن وتشغيل معًا.",
          ],
          en: [
            "When the repository is truth, a manual cluster edit is drift detected and corrected, or adopted via a reviewed repository change. No hidden state known by one person in their terminal.",
            "This turns “who changed production, when, and why?” into readable Git history with reviews—security and operations together.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "git log --oneline -5\ngit diff HEAD~1 -- values.yaml\nkubectl get deployment store-web -n sanad -o jsonpath='{.spec.template.spec.containers[0].image}'",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) آخر خمسة تعديلات في المستودع: من ومتى وماذا بعناوينها. (2) فرق قيم الحزمة في آخر تعديل: ما تغير فعلًا قبل النشر. (3) صورة النشر العاملة في العنقود الآن لمقارنتها بالمستودع وكشف انحراف. تطابق الثلاثة يعني حقيقة واحدة.",
            en: "Line by line: (1) last five repository changes: who, when, what by titles. (2) chart values diff in the last change: what actually changed before deployment. (3) the deployment image running in the cluster now, to compare with repository and detect drift. All three matching means one truth.",
          },
          expectedOutput: "a1b2c3d deploy store-web image a1b2c3d",
        },
        table: {
          title: {
            ar: "قرار: نشر يدوي أم سلسلة GitOps؟",
            en: "Decision: manual deployment or GitOps chain?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تجربة محلية شخصية",
                "أوامر يدوية موثقة",
                "سرعة تعلم بلا خط كامل",
              ],
              cellsEn: [
                "Personal local experiment",
                "Documented manual commands",
                "Learning speed without full line",
              ],
            },
            {
              cellsAr: [
                "فريق وبيئات وإنتاج زوار",
                "CI/CD وGitOps",
                "بوابات وتاريخ وتراجع وانحراف مرصود",
              ],
              cellsEn: [
                "Team, environments, visitor production",
                "CI/CD and GitOps",
                "Gates, history, rollback, detected drift",
              ],
            },
            {
              cellsAr: [
                "تعديل طارئ إنتاجي",
                "عبر المستودع بمراجعة سريعة",
                "لا حالة خفية خارج الحقيقة",
              ],
              cellsEn: [
                "Emergency production change",
                "Through repository, fast review",
                "No hidden state outside truth",
              ],
            },
            {
              cellsAr: [
                "صورة بلا إصدار فريد",
                "إيقاف الخط حتى التثبيت",
                "لا نشر مجهول لا يُراجع عنه",
              ],
              cellsEn: [
                "Image without unique version",
                "Stop line until pinned",
                "No unknown deployment that cannot roll back",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بوابات لا تُتجاوز وتراجع سريع",
          en: "Gates not bypassed and fast rollback",
        },
        paragraphs: {
          ar: [
            "اختبار فاشل أو ثغرة حرجة أو انتشار متوقف: الخط يقف ويُصلح السبب، لا يُتجاوز الباب «هذه المرة فقط». الاستثناءات المتكررة تلغي البوابات وتبقي شكلها.",
            "تراجع Git بإعادة تعديل أو Helm بإصدار سابق، ثم تحقق انتشار ومقاييس، ثم حادث موثق بوقاية. السرعة في العودة جزء من جودة النشر لا اعتراف فشل.",
          ],
          en: [
            "Failed test, critical vulnerability, or stalled rollout: the line stops and the cause is fixed; the gate is not bypassed “just this once.” Repeated exceptions abolish gates while keeping their shape.",
            "Roll back via Git revert or Helm previous release, verify rollout and metrics, then a documented incident with prevention. Return speed is part of deployment quality, not a failure confession.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "helm history store -n sanad\nhelm rollback store 1 -n sanad\nkubectl rollout status deployment/store-web -n sanad\nkubectl get pods -n sanad -l app=store",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تاريخ إصدارات الحزمة لاختيار عودة معروفة. (2) تراجع للإصدار السابق بكل كائناته. (3) تحقق اكتمال انتشار العودة. (4) اعرض نسخ المتجر سليمة جاهزة. تراجع مختبر سريع خير من إصلاح مرتجل طويل تحت ضغط زوار.",
            en: "Line by line: (1) chart release history to choose a known return. (2) roll back to previous release with all objects. (3) verify return rollout completion. (4) list store copies healthy and ready. A fast tested rollback beats long improvised fixing under visitor pressure.",
          },
          expectedOutput:
            "REVISION  STATUS      DESCRIPTION\n1         superseded  Install complete\n2         deployed    Upgrade complete",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أمن: لا تعديل إنتاج من طرفية خفية",
            en: "Security: no production edits from a hidden terminal",
          },
          body: {
            ar: "كل تغيير إنتاج عبر مستودع مراجع أو إجراء طارئ موثق يُعاد للمستودع فورًا. الحالة الخفية دين أمني وتشغيلي.",
            en: "Every production change through a reviewed repository, or a documented emergency action immediately returned to the repository. Hidden state is security and operations debt.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: صورة latest في خط تسليم",
          en: "Mistake: latest image in a delivery chain",
        },
        body: {
          ar: "نشر مجهول لا يُراجع عنه؛ إصدار فريد لكل بناء.",
          en: "Unknown deployment that cannot roll back; unique version per build.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاوز بوابة اختبار أو فحص «هذه المرة»",
          en: "Mistake: bypassing a test or scan gate “just this once”",
        },
        body: {
          ar: "الاستثناء المتكرر يلغي البوابة؛ أصلح السبب وأوقف الخط.",
          en: "Repeated exception abolishes the gate; fix cause and stop the line.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تعديلات يدوية إنتاج خارج المستودع",
          en: "Mistake: manual production edits outside the repository",
        },
        body: {
          ar: "انحراف خفي يفاجئ النشر التالي؛ الحقيقة في Git.",
          en: "Hidden drift surprises the next deployment; truth lives in Git.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة سلسلة متجر موثقة",
          en: "Exercise: documented store chain plan",
        },
        prompt: {
          ar: "اكتب خطة تسليم بسبع محطات وبوابة نجاح لكل محطة ومسؤول وتراجع، وراجعها كأنها طلب دمج.",
          en: "Write a delivery plan with seven stations, a success gate per station, an owner, and rollback; review it like a pull request.",
        },
        requirements: {
          ar: ["صورة بإصدار فريد وفحص بوابة.", "تراجع بإعادة تعديل Git."],
          en: [
            "Unique-version image and scan gate.",
            "Rollback by Git revert.",
          ],
        },
        hint: {
          ar: "رسم الدرس بداية الخطة.",
          en: "The lesson drawing starts the plan.",
        },
        solution: {
          language: "bash",
          code: "cat delivery-plan.txt\ngit log --oneline -5",
          explanation: {
            ar: "خط إنتاج مرسوم قبل أدواته.",
            en: "A production line drawn before its tools.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كشف انحراف",
          en: "Exercise: drift detection",
        },
        prompt: {
          ar: "قارن صورة النشر العاملة بقيم مستودعك، وغيّر النشر يدويًا في تعلمك، واكشف الفرق، ثم أعد الحقيقة من المستودع أو الحزمة.",
          en: "Compare the running deployment image with your repository values, hand-change the deployment in learning, detect the difference, then restore truth from repository or chart.",
        },
        requirements: {
          ar: ["فرق موثق حرفيًا.", "عودة للحقيقة وتحقق انتشار."],
          en: [
            "Literally documented difference.",
            "Return to truth and rollout verification.",
          ],
        },
        hint: {
          ar: "jsonpath يعرض الصورة العاملة.",
          en: "jsonpath shows the running image.",
        },
        solution: {
          language: "bash",
          code: "kubectl get deployment store-web -n sanad -o jsonpath='{.spec.template.spec.containers[0].image}'\nhelm history store -n sanad\nhelm rollback store 1 -n sanad\nkubectl rollout status deployment/store-web -n sanad",
          explanation: {
            ar: "انحراف مرصود ومصحح لا حالة خفية.",
            en: "Drift detected and corrected, no hidden state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سلسلة تسليم بوابات: اختبار وبناء وفحص ونشر ومراقبة.",
      "Git مصدر حقيقة ووكيل GitOps يزامن ويرصد انحرافًا.",
      "صورة بإصدار فريد لكل بناء قابلة للتراجع.",
      "نشر تدريجي مراقب وتراجع سريع مختبر.",
      "لا تعديل إنتاج خفي خارج المستودع.",
    ],
    takeawaysEn: [
      "Delivery chain gates: test, build, scan, deploy, watch.",
      "Git is truth; a GitOps agent syncs and detects drift.",
      "Unique-version image per build, rollbackable.",
      "Watched gradual deployment and fast tested rollback.",
      "No hidden production edits outside the repository.",
    ],
    glossary: [
      {
        term: "CI/CD",
        definition: {
          ar: "تكامل وتسليم مستمران بخط بوابات تلقائي.",
          en: "Continuous integration and delivery via automated gate line.",
        },
      },
      {
        term: "GitOps",
        definition: {
          ar: "مزامنة عنقود مع مستودع Git مصدر حقيقة.",
          en: "Syncing cluster to a Git repository source of truth.",
        },
      },
      {
        term: "Drift",
        definition: {
          ar: "انحراف واقع العنقود عن وصف المستودع.",
          en: "Cluster reality diverging from repository description.",
        },
      },
      {
        term: "Argo CD",
        definition: {
          ar: "وكيل GitOps يزامن ويرصد الانحراف.",
          en: "GitOps agent syncing and detecting drift.",
        },
      },
      {
        term: "Gate",
        definition: {
          ar: "بوابة نجاح توقف الخط عند فشلها.",
          en: "Success gate stopping the line on failure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: delivery chain\n# change -> tests -> build:<git-sha> -> scan\n# -> update values in Git -> GitOps sync\n# -> watch rollout/errors -> rollback=revert",
    quiz: [
      {
        questionAr:
          "نشرت صورة latest وساءت الخدمة ولا تعرف إصدارها السابق. الوقاية؟",
        questionEn:
          "You deployed a latest image, service worsened, previous version unknown. Prevention?",
        optionsAr: [
          "إصدار فريد لكل بناء من بصمة تعديله",
          "اسم صورة أطول",
          "نسخ أكثر",
          "حذف التاريخ",
        ],
        optionsEn: [
          "Unique version per build from its change fingerprint",
          "Longer image name",
          "More copies",
          "Delete history",
        ],
        answer: 0,
        explanationAr: "نشر معروف وحده قابل للتراجع والمقارنة.",
        explanationEn:
          "Only a known deployment is rollbackable and comparable.",
      },
      {
        questionAr:
          "مهندس عدّل إنتاجًا يدويًا ليلًا ونسي، ففاجأ النشر التالي الفريق. النظام المانع؟",
        questionEn:
          "An engineer hand-edited production at night and forgot, surprising the team next deployment. Preventing system?",
        optionsAr: [
          "طرفيات أسرع",
          "GitOps بمصدر حقيقة ورصد انحراف",
          "وسوم أكثر",
          "حذف المستودع",
        ],
        optionsEn: [
          "Faster terminals",
          "GitOps with source of truth and drift detection",
          "More labels",
          "Delete the repository",
        ],
        answer: 1,
        explanationAr: "لا حالة خفية خارج تاريخ مراجع.",
        explanationEn: "No hidden state outside reviewed history.",
      },
      {
        questionAr:
          "اختبار فشل والموعد ضاغط وطلب تجاوز البوابة مرة. الرد المهني؟",
        questionEn:
          "A test failed, deadline presses, bypass requested once. Professional reply?",
        optionsAr: [
          "تجاوز صامت دائمًا",
          "حذف الاختبار",
          "إيقاف الخط وإصلاح السبب؛ الاستثناء يلغي البوابة",
          "نشر ليلًا بلا مراقبة",
        ],
        optionsEn: [
          "Silent bypass always",
          "Delete the test",
          "Stop the line and fix the cause; exception abolishes the gate",
          "Deploy at night unwatched",
        ],
        answer: 2,
        explanationAr: "بوابة تُتجاوز عند الضغط ليست بوابة.",
        explanationEn: "A gate bypassed under pressure is not a gate.",
      },
      {
        questionAr: "تراجع سريع ناجح بعد نشر سيئ. تقييمه المهني؟",
        questionEn:
          "A fast successful rollback after a bad deployment. Professional assessment?",
        optionsAr: [
          "عار يجب إخفاؤه",
          "دليل حذف كل البوابات",
          "سبب منع أي نشر مستقبلًا",
          "جزء من جودة نشر مختبر لا فشل يُخفى",
        ],
        optionsEn: [
          "Shame to hide",
          "Proof to delete all gates",
          "Reason to ban all future deployment",
          "Part of tested deployment quality, not hidden failure",
        ],
        answer: 3,
        explanationAr: "سرعة عودة آمنة تسمح بتسليم واثق.",
        explanationEn: "Safe return speed enables confident delivery.",
      },
    ],
  },
  {
    slug: "production-readiness-managed-cost",
    titleAr:
      "جاهزية الإنتاج (Production Readiness): عنقود مُدار وتكلفة وقائمة تحقق قبل الزوار",
    titleEn:
      "Production readiness: managed cluster, cost, and a pre-visitor checklist",
    summaryAr:
      "تجمع كل خيوط الكورس في قرار إنتاج صادق: مُدار أم ذاتي، تكلفة محسوبة، وقائمة تحقق أمن ومراقبة ونسخ وتوسع وتسليم قبل أن يصل أول زائر حقيقي.",
    summaryEn:
      "You gather all course threads into an honest production decision: managed or self-run, calculated cost, and a security, observability, backup, scaling, and delivery checklist before the first real visitor arrives.",
    duration: "95 دقيقة",
    source: "https://kubernetes.io/docs/concepts/cluster-administration/",
    prerequisitesAr: [
      "كل دروس الكورس السابقة تقريبًا.",
      "متجر تجريبي يعمل محليًا بمكوناته.",
    ],
    prerequisitesEn: [
      "Nearly all previous course lessons.",
      "A practice store running locally with its components.",
    ],
    objectivesAr: [
      "مقارنة عنقود مُدار وذاتي بثمن ومسؤولية.",
      "تقدير تكلفة متجر: عقد وتخزين وشبكة ومراقبة.",
      "تطبيق قائمة جاهزية إنتاج على متجرك التجريبي.",
      "تحديد ما لا ينشر بعد وفجوات يجب سدها أولًا.",
      "خطة إطلاق تدريجي ومراقبة وتراجع لأول زوار.",
    ],
    objectivesEn: [
      "Compare managed and self-run clusters by cost and responsibility.",
      "Estimate store cost: nodes, storage, network, observability.",
      "Apply a production readiness checklist to your practice store.",
      "Identify what must not deploy yet and gaps to close first.",
      "A gradual launch, watching, and rollback plan for first visitors.",
    ],
    explanationAr: [
      "عنقود مُدار سحابيًا يعني المزود يدير مستوى التحكم وترقياته وبنيته، وأنت تدير تطبيقاتك وعقد العمل وقيمها. ذاتي يعني تحكمًا كاملًا ومسؤولية كاملة: ترقيات ونسخ etcd وشهادات وعقد وحوادث ليلية. لفريق صغير بلا خبرة تشغيل عميقة، المُدار غالبًا أرشد، والذاتي قرار يحتاج فريقًا وسببًا لا حماسًا.",
      "تكلفة العنقود ليست سعر عقد فقط: تخزين دائم ونسخ احتياطي وحركة شبكة وبوابة ومراقبة وسجلات وبيئات اختبار ووقت فريق. نسخ بلا سقف توسع وطلبات موارد خيالية وسجلات بلا احتفاظ مدروس فواتير صامتة. احسب شهريًا بسيناريو هادئ وذروة، وراجع الفاتورة كمراقبة تشغيلية لا مفاجأة محاسبية.",
      "قائمة جاهزية صادقة تمر على كل درس: صور مثبّتة مفحوصة، فحوص وموارد، أسرار بمدير وتدوير، صلاحيات ضيقة وجدران شبكة، بوابة TLS مجددة، مراقبة وتنبيهات بإجراء، نسخ وتمرين استعادة، توسع بسقف، تسليم GitOps ببوابات وتراجع. بند ناقص ليس عارًا؛ إطلاق بلا معرفة الناقص هو الخطر.",
      "إطلاق أول زوار تدريجي: نسبة صغيرة أو نطاق تجريبي، مراقبة أخطاء واستجابة وتكلفة، تراجع جاهز مجرب، ومسؤول مناوبة يعرف خطة الحادث. نجاح الإطلاق ليس غياب مشكلات بل اكتشافها صغيرة والعودة منها سريعًا ببيانات محفوظة وزوار محترمين.",
    ],
    explanationEn: [
      "A managed cloud cluster means the provider runs the control plane, its upgrades, and infrastructure; you manage your applications, worker nodes, and values. Self-run means full control and full responsibility: upgrades, etcd backup, certificates, nodes, night incidents. For a small team without deep operations experience, managed is usually wiser; self-run needs a team and a reason, not enthusiasm.",
      "Cluster cost is not node price only: persistent storage, backup, network traffic, gateway, observability, logs, test environments, and team time. Uncapped scaling, fantasy resource requests, and logs without considered retention are silent bills. Calculate monthly for calm and peak scenarios, and review the bill as operations observability, not an accounting surprise.",
      "An honest readiness checklist passes every lesson: pinned scanned images, probes and resources, secrets with manager and rotation, narrow permissions and network walls, renewed TLS gateway, observability and actionable alerts, backup and restore drill, capped scaling, GitOps delivery with gates and rollback. A missing item is no shame; launching without knowing what is missing is the danger.",
      "First-visitor launch is gradual: a small share or trial domain, watching errors, response, and cost, tested rollback ready, and an on-call owner knowing the incident plan. Launch success is not absence of problems but discovering them small and returning quickly with data preserved and visitors respected.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: قائمة تحقق متجرك",
          en: "Start here: your store checklist",
        },
        paragraphs: {
          ar: [
            "افحص متجرك التجريبي بأوامر جرد سريعة وقيّم كل بند: موجود ومختبر، موجود غير مختبر، غائب. الصدق في التصنيف أهم من اكتمال ظاهري.",
            "اكتب الفجوات مرتبة بخطرها على زائر وبيانات وفاتورة، لا بسهولة إصلاحها فقط.",
          ],
          en: [
            "Inspect your practice store with quick inventory commands and grade each item: present and tested, present untested, absent. Honest classification matters more than apparent completeness.",
            "Write gaps ordered by risk to visitor, data, and bill, not only ease of fixing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl get deployment,service,ingress,hpa,pvc,networkpolicy -n sanad\nhelm list -n sanad\nkubectl get pods -n sanad -o wide",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مكونات متجرك الأساسية في مساحته: نشر وخدمة وبوابة وتوسع وأقراص وجدران شبكة. (2) إصدارات Helm وتاريخها. (3) نسخ عاملة وعقدها وحالتها. جرد ثلاثي يغذي قائمة جاهزية صادقة لا انطباعًا.",
            en: "Line by line: (1) your store's core components in its namespace: deployment, service, gateway, autoscaling, disks, network walls. (2) Helm releases and history. (3) running copies, nodes, status. A three-part inventory feeding an honest readiness checklist, not an impression.",
          },
          expectedOutput:
            "NAME                         READY   STATUS\nstore-web-7d9c8f6b5-abc12    1/1     Running",
        },
      },
      {
        title: {
          ar: "قرار مُدار أم ذاتي بثمن كامل",
          en: "Managed or self-run at full cost",
        },
        paragraphs: {
          ar: [
            "احسب ثمن الذاتي كاملًا: أجهزة ووقت ترقيات ونسخ وحوادث وخبرة نادرة، لا سعر خادم فقط. وقارنه بالمُدار: رسوم إدارة وقيود مزود واعتماد عليه.",
            "قرار مكتوب بأسباب ومراجعة بعد نمو الفريق أو تغير الحاجة؛ لا قرار أبدي بلا مراجعة.",
          ],
          en: [
            "Calculate self-run full cost: machines, upgrade time, backup, incidents, rare expertise—not server price only. Compare with managed: management fees, provider limits, dependence.",
            "A written decision with reasons, reviewed as the team grows or needs change; no eternal decision without review.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > cluster-decision.txt <<'EOF'\nteam ops experience: small\nchoice: managed cluster\nreason: provider runs control plane/upgrades\nwe own: apps, values, security, backup drills, cost watch\nreview: after 6 months or team growth\nEOF\ncat cluster-decision.txt",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) بداية ملف قرار. (2) خبرة تشغيل الفريق صغيرة بصدق. (3) الاختيار عنقود مُدار. (4) السبب المزود يدير مستوى التحكم والترقيات. (5) مسؤولياتنا تطبيقات وقيم وأمن وتمارين نسخ ومراقبة تكلفة. (6) مراجعة بعد ستة أشهر أو نمو فريق. (7) نهاية ملف. (8) عرض القرار للمراجعة.",
            en: "Line by line: (1) start decision file. (2) team operations experience honestly small. (3) choice: managed cluster. (4) reason: provider runs control plane and upgrades. (5) our responsibilities: apps, values, security, backup drills, cost watching. (6) review after six months or team growth. (7) end of file. (8) show decision for review.",
          },
          expectedOutput:
            "choice: managed cluster\nreview: after 6 months or team growth",
        },
        table: {
          title: {
            ar: "قرار: جاهز لإنتاج أم فجوات أولًا؟",
            en: "Decision: production-ready or gaps first?",
          },
          headers: {
            ar: ["البند", "جاهز مختبر", "فجوة تمنع إطلاقًا"],
            en: ["Item", "Ready and tested", "Gap blocking launch"],
          },
          rows: [
            {
              cellsAr: [
                "أسرار وصلاحيات وجدران",
                "مدير أسرار وRBAC ضيق وسياسات مختبرة",
                "سر في Git أو مدير عنقود لبرنامج",
              ],
              cellsEn: [
                "Secrets, permissions, walls",
                "Secret manager, narrow RBAC, tested policies",
                "Secret in Git or cluster-admin for program",
              ],
            },
            {
              cellsAr: [
                "مراقبة وتنبيه",
                "لوحة أخطاء وتنبيه بإجراء",
                "لا أحد يعرف تدهورًا إلا زائر",
              ],
              cellsEn: [
                "Observability and alerts",
                "Error dashboard, actionable alert",
                "Nobody knows degradation but visitors",
              ],
            },
            {
              cellsAr: ["نسخ واستعادة", "تمرين مقاس ناجح", "نسخ لم يُستعد قط"],
              cellsEn: [
                "Backup and restore",
                "Successful timed drill",
                "Backup never restored",
              ],
            },
            {
              cellsAr: [
                "تسليم وتراجع",
                "GitOps ببوابات وتراجع مجرب",
                "نشر يدوي مجهول بلا عودة",
              ],
              cellsEn: [
                "Delivery and rollback",
                "GitOps gates, tested rollback",
                "Unknown manual deploy, no return",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إطلاق تدريجي بتراجع جاهز",
          en: "Gradual launch with rollback ready",
        },
        paragraphs: {
          ar: [
            "خطة إطلاق: نطاق تجريبي أو نسبة زوار صغيرة، لوحة أخطاء واستجابة وتكلفة مفتوحة، مسؤول مناوبة، تراجع مجرب، وشرط إيقاف واضح قبل البدء لا أثناء الذعر.",
            "وسّع النسبة بمراحل كل مرحلة بمراقبة ووقت كافٍ، ووثّق كل ملاحظة وفجوة قبل المرحلة التالية.",
          ],
          en: [
            "Launch plan: trial domain or small visitor share, error/response/cost dashboard open, on-call owner, tested rollback, and a clear stop condition defined before starting, not during panic.",
            "Widen the share in stages, each with watching and enough time, documenting every observation and gap before the next stage.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl rollout status deployment/store-web -n sanad\nkubectl get hpa,pods -n sanad\nhelm history store -n sanad",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) انتشار النشر مكتمل قبل زوار. (2) توسع ونسخ بحالة معروفة وحدود. (3) تاريخ إصدارات لتراجع معروف سريع. ثلاث تحققات قبل فتح باب، ومراقبة مستمرة بعده.",
            en: "Line by line: (1) deployment rollout complete before visitors. (2) autoscaling and copies in known state with bounds. (3) release history for known fast rollback. Three checks before opening a door, continuous watching after.",
          },
          expectedOutput: 'deployment "store-web" successfully rolled out',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فجوة معروفة خطة، مجهولة حادث",
            en: "Tip: a known gap is a plan; unknown is an incident",
          },
          body: {
            ar: "لا تنتظر كمالًا مطلقًا، لكن اعرف فجواتك وخطورتها ومسؤول سدها قبل زوار حقيقيين وبياناتهم.",
            en: "Do not wait for absolute perfection, but know your gaps, their danger, and who closes them before real visitors and their data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذاتي بلا فريق تشغيل لثمن خادم فقط",
          en: "Mistake: self-run without operations team for server price only",
        },
        body: {
          ar: "الوقت والحوادث والخبرة ثمن كامل؛ احسبه أو اختر مُدارًا.",
          en: "Time, incidents, expertise are full cost; calculate it or choose managed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق كامل بلا تدريج وتراجع مجرب",
          en: "Mistake: full launch without gradual stages and tested rollback",
        },
        body: {
          ar: "اكتشف صغيرًا وعد سريعًا؛ شرط إيقاف قبل البدء.",
          en: "Discover small and return fast; stop condition before starting.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تكلفة بلا سقف توسع ومراقبة فاتورة",
          en: "Mistake: cost without scaling ceiling and bill watching",
        },
        body: {
          ar: "فواتير صامتة من توسع وسجلات وتخزين؛ راقب كتشغيل.",
          en: "Silent bills from scaling, logs, storage; watch like operations.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قائمة جاهزية مصنفة",
          en: "Exercise: classified readiness checklist",
        },
        prompt: {
          ar: "قيّم متجرك في الأمن والمراقبة والنسخ والتوسع والتسليم: مختبر أو موجود أو غائب، ورتب الفجوات بخطرها.",
          en: "Grade your store on security, observability, backup, scaling, delivery: tested, present, or absent; order gaps by danger.",
        },
        requirements: {
          ar: ["تصنيف صادق بلا تجميل.", "مسؤول وخطة لكل فجوة خطرة."],
          en: [
            "Honest classification without decoration.",
            "Owner and plan for each dangerous gap.",
          ],
        },
        hint: {
          ar: "جرد الدرس يغذي التصنيف.",
          en: "Lesson inventory feeds classification.",
        },
        solution: {
          language: "bash",
          code: "kubectl get deployment,service,ingress,hpa,pvc,networkpolicy -n sanad\nhelm list -n sanad\nkubectl get pods -n sanad -o wide",
          explanation: {
            ar: "جاهزية معروفة الفجوات قابلة للإطلاق التدريجي.",
            en: "Readiness with known gaps, fit for gradual launch.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار وتكلفة مكتوبان",
          en: "Exercise: written decision and cost",
        },
        prompt: {
          ar: "اكتب قرار مُدار أو ذاتي بأسبابه ومسؤولياتك وتكلفة شهرية هادئة وذروة وموعد مراجعة.",
          en: "Write a managed-or-self decision with reasons, your responsibilities, calm and peak monthly cost, and review date.",
        },
        requirements: {
          ar: ["ثمن وقت فريق داخل الحساب.", "سقف توسع ومراقبة فاتورة مذكوران."],
          en: [
            "Team time cost inside calculation.",
            "Scaling ceiling and bill watching mentioned.",
          ],
        },
        hint: {
          ar: "ملف قرار الدرس قالب بداية.",
          en: "Lesson decision file is a starting template.",
        },
        solution: {
          language: "bash",
          code: "cat cluster-decision.txt",
          explanation: {
            ar: "قرار إنتاج مبرر لا حماس أداة.",
            en: "A justified production decision, not tool enthusiasm.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مُدار لفريق صغير غالبًا أرشد، وذاتي بفريق وسبب.",
      "تكلفة كاملة: عقد وتخزين وشبكة ومراقبة ووقت فريق.",
      "قائمة جاهزية بكل دروس الكورس مصنفة بصدق.",
      "إطلاق تدريجي بمراقبة وتراجع وشرط إيقاف.",
      "فجوة معروفة خطة ومجهولة حادث منتظر.",
    ],
    takeawaysEn: [
      "Managed usually wiser for small teams; self-run with team and reason.",
      "Full cost: nodes, storage, network, observability, team time.",
      "Readiness checklist across all course lessons, honestly classified.",
      "Gradual launch with watching, rollback, stop condition.",
      "Known gap is a plan; unknown is a waiting incident.",
    ],
    glossary: [
      {
        term: "Managed cluster",
        definition: {
          ar: "عنقود مُدار يدير المزود تحكمه وترقياته.",
          en: "Provider-run control plane and upgrades cluster.",
        },
      },
      {
        term: "Production readiness",
        definition: {
          ar: "جاهزية إنتاج بقائمة أمن ومراقبة ونسخ وتسليم.",
          en: "Production fitness via security, observability, backup, delivery checklist.",
        },
      },
      {
        term: "Gradual launch",
        definition: {
          ar: "إطلاق تدريجي بنسبة زوار ومراحل مراقبة.",
          en: "Staged launch by visitor share with watching.",
        },
      },
      {
        term: "On-call",
        definition: {
          ar: "مسؤول مناوبة يعرف خطة حادث ويتصرف.",
          en: "Duty owner knowing incident plan and acting.",
        },
      },
      {
        term: "Cost observability",
        definition: {
          ar: "مراقبة فاتورة كإشارة تشغيلية مستمرة.",
          en: "Watching the bill as a continuous operations signal.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: readiness inventory\nkubectl get deployment,service,ingress,hpa,pvc,networkpolicy -n sanad\nhelm list -n sanad\nkubectl get pods -n sanad -o wide\n# Known gaps are a plan; unknown gaps are incidents.",
    quiz: [
      {
        questionAr:
          "فريق صغير بلا خبرة تشغيل عميقة ومتجر زوار. قرار أرشد غالبًا؟",
        questionEn:
          "Small team without deep operations experience, visitor store. Usually wisest decision?",
        optionsAr: [
          "عنقود مُدار ومسؤوليتنا التطبيقات والأمن والنسخ والتكلفة",
          "ذاتي كامل لثمن خادم أرخص فقط",
          "بلا عنقود ولا خطة",
          "إنتاج على جهاز مطور",
        ],
        optionsEn: [
          "Managed cluster; our responsibility apps, security, backup, cost",
          "Full self-run for cheaper server price only",
          "No cluster and no plan",
          "Production on a developer machine",
        ],
        answer: 0,
        explanationAr: "ثمن الذاتي الكامل وقت وحوادث وخبرة نادرة.",
        explanationEn: "Self-run full cost is time, incidents, rare expertise.",
      },
      {
        questionAr: "قائمة جاهزية فيها نسخ لم يُستعد وسر في Git. إطلاق زوار؟",
        questionEn:
          "Readiness list has never-restored backup and a secret in Git. Launch visitors?",
        optionsAr: [
          "نعم، الفجوات تجميلية",
          "لا، سد فجوات خطرة أولًا ثم إطلاق تدريجي",
          "نعم بلا مراقبة",
          "احذف القائمة واطلق",
        ],
        optionsEn: [
          "Yes, gaps are cosmetic",
          "No, close dangerous gaps first, then gradual launch",
          "Yes without watching",
          "Delete the list and launch",
        ],
        answer: 1,
        explanationAr: "فجوة خطرة معروفة تمنع بابًا حقيقيًا.",
        explanationEn: "A known dangerous gap blocks a real door.",
      },
      {
        questionAr:
          "فاتورة قفزت مع توسع بلا سقف وسجلات بلا احتفاظ مدروس. الوقاية؟",
        questionEn:
          "Bill jumped with uncapped scaling and unconsidered log retention. Prevention?",
        optionsAr: [
          "إيقاف المراقبة",
          "حذف كل السجلات فورًا دائمًا",
          "سقف توسع ومراقبة تكلفة وحدود احتفاظ مدروسة",
          "نسخ أكثر لتوزيع الثمن",
        ],
        optionsEn: [
          "Stop observability",
          "Always delete all logs immediately",
          "Scaling ceiling, cost watching, considered retention bounds",
          "More copies to spread cost",
        ],
        answer: 2,
        explanationAr: "التكلفة إشارة تشغيل تراقب لا مفاجأة محاسبية.",
        explanationEn:
          "Cost is an operations signal to watch, not an accounting surprise.",
      },
      {
        questionAr: "أول إطلاق ناجح مهنيًا يعني؟",
        questionEn: "A professionally successful first launch means?",
        optionsAr: [
          "غياب أي مشكلة مضمون",
          "زوار كاملون فورًا بلا مناوبة",
          "لا توثيق ملاحظات",
          "تدريجي مراقب بتراجع جاهز واكتشاف صغير سريع العودة",
        ],
        optionsEn: [
          "Guaranteed absence of any problem",
          "All visitors at once, no on-call",
          "No documenting observations",
          "Gradual, watched, rollback ready, small discoveries with fast return",
        ],
        answer: 3,
        explanationAr: "نجاح الإطلاق إدارة اكتشاف لا وعد كمال.",
        explanationEn:
          "Launch success is discovery management, not a perfection promise.",
      },
    ],
  },
  {
    slug: "capstone-store-platform",
    titleAr: "المشروع الختامي: منصة متجر كاملة على Kubernetes بروبرك 100 نقطة",
    titleEn:
      "Capstone: a complete store platform on Kubernetes with a 100-point rubric",
    summaryAr:
      "تجمع الكورس كله في متجر يعمل: واجهة وخادم وقاعدة بهوية وأقراص، إعدادات وأسرار آمنة، بوابة TLS، فحوص وموارد وتوسع، أمن ومراقبة ونسخ، حزمة Helm وسلسلة تسليم وتمرين حادث واستعادة موثقان.",
    summaryEn:
      "You assemble the whole course into a working store: frontend, API, and database with identity and disks; safe config and secrets; TLS gateway; probes, resources, and scaling; security, observability, and backup; a Helm chart, delivery chain, and documented incident and restore drills.",
    duration: "180 دقيقة",
    source: "https://kubernetes.io/docs/tutorials/",
    prerequisitesAr: [
      "كل دروس الكورس ووحداته الثلاث وبواباتها.",
      "عنقود محلي ومساحة sanad وملفات متجرك.",
    ],
    prerequisitesEn: [
      "All course lessons, three units, and their gates.",
      "Local cluster, sanad namespace, and your store files.",
    ],
    objectivesAr: [
      "بناء متجر متعدد الخدمات بملفات وحزمة منظمة.",
      "تأمينه بصلاحيات وجدران وأسرار وفحوص وموارد.",
      "كشفه ببوابة TLS وتوسعه بحدود ومراقبته بتنبيه.",
      "تسليمه بسلسلة بوابات وتراجع مجرب.",
      "توثيق حادث واستعادة وقائمة جاهزية بروبرك 100.",
    ],
    objectivesEn: [
      "Build a multi-service store with organized files and chart.",
      "Secure it with permissions, walls, secrets, probes, and resources.",
      "Expose it via TLS gateway, scale it with bounds, watch it with an alert.",
      "Deliver it via a gate chain with tested rollback.",
      "Document incident, restore, and readiness with a 100-point rubric.",
    ],
    explanationAr: [
      "مشروعك منصة متجر صغيرة كاملة لا مثالًا ورقيًا: واجهة ويب بنسخ متطابقة، خادم API ينادي قاعدة بيانات بهوية ثابتة وقرص دائم، إعدادات خارج الصور وأسرار بلا كشف، وخدمات داخلية خلف بوابة واحدة مشفرة. كل مكوّن يبرر نوع عبئه ووسومه وفحوصه وموارده كتابة.",
      "الأمن والتشغيل جزء البناء لا طلاء أخير: حسابات خدمة ضيقة وجدران شبكة مختبرة ونسخ مقيدة وصور مثبّتة مفحوصة، مراقبة أخطاء واستجابة بتنبيه إجراء، نسخ ثلاثي الطبقات وتمرين استعادة مقاس، توسع بسقف وانتشار نسخ. ما لا تستطيع إثباته بأمر ومخرجات حرفية لا تدّعيه في تقريرك.",
      "التسليم بحزمة Helm قيمها بيئة تعلمك، وسلسلة خطة بوابات اختبار وبناء وفحص ومزامنة GitOps ومراقبة وتراجع. حادث مقصود تشخّصه بمنهج مرتب وتوثق عرضًا وسببًا وإصلاحًا ووقاية، فتثبت أنك مشغّل لا ناسخ ملفات.",
      "روبرك 100 نقطة يوزع: بنية وخدمات 20، إعدادات وأسرار وتخزين 15، بوابة وفحوص وموارد وتوسع 15، أمن 15، مراقبة ونسخ واستعادة 15، تسليم وتراجع 10، توثيق حادث وجاهزية 10. اجتياز بوابات الوحدات والامتحان النهائي وشهادة إتمام مسار تحضيري لا تحل محل شهادة مهنية رسمية.",
    ],
    explanationEn: [
      "Your project is a complete small store platform, not a paper example: web frontend with identical copies, API server calling a database with stable identity and persistent disk, configuration outside images and secrets unexposed, internal services behind one encrypted gateway. Each component justifies its workload type, labels, probes, and resources in writing.",
      "Security and operations are part of the build, not final paint: narrow service accounts, tested network walls, restricted copies, pinned scanned images; error and response observability with an actionable alert; three-layer backup and timed restore drill; capped scaling and copy spread. What you cannot prove with a command and literal output, do not claim in your report.",
      "Delivery via a Helm chart valued for your learning environment, and a gate-chain plan of test, build, scan, GitOps sync, watching, and rollback. An intentional incident you diagnose by ordered method, documenting symptom, cause, fix, and prevention, proves you are an operator, not a file copier.",
      "A 100-point rubric distributes: structure and services 20, config/secrets/storage 15, gateway/probes/resources/scaling 15, security 15, observability/backup/restore 15, delivery/rollback 10, incident and readiness documentation 10. Passing unit gates and the final exam earns a preparatory-track completion certificate, not a substitute for an official professional certification.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: هيكل مشروع وخطة بناء",
          en: "Start here: project structure and build plan",
        },
        paragraphs: {
          ar: [
            "نظّم ملفاتك وحزمتك وقيمك ووثائق تشغيلك في مستودع واضح، واكتب خطة بناء بترتيب اعتماد: مساحة وأسرار وإعدادات وقاعدة وخادم وواجهة وبوابة ثم أمن ومراقبة وتسليم.",
            "كل خطوة بتحقق حرفي قبل التالية؛ بناء متجر كامل دفعة عمياء وصفة تشخيص مؤلم.",
          ],
          en: [
            "Organize files, chart, values, and operations docs in a clear repository, and write a build plan in dependency order: namespace, secrets, config, database, API, frontend, gateway, then security, observability, delivery.",
            "Each step verified literally before the next; building a whole store in one blind batch is a recipe for painful diagnosis.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "mkdir -p store-platform/{chart,docs}\nls store-platform\ncat > store-platform/docs/build-plan.txt <<'EOF'\n1 namespace + config + secrets (no secrets in Git)\n2 database StatefulSet + PVC + headless service\n3 api Deployment + ClusterIP + probes/resources\n4 web Deployment + ClusterIP + HPA\n5 ingress TLS + network policies + RBAC\n6 observability alert + backup/restore drill\n7 helm release + delivery gates + rollback drill\nEOF\ncat store-platform/docs/build-plan.txt",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أنشئ مجلد مشروع بحزمة ووثائق. (2) اعرض هيكله. (3) بداية خطة بناء مكتوبة. (4) مساحة وإعدادات وأسرار بلا أسرار في Git. (5) قاعدة StatefulSet وقرص وخدمة هوية. (6) خادم نشر وخدمة داخلية وفحوص وموارد. (7) واجهة نشر وخدمة وتوسع. (8) بوابة TLS وجدران وصلاحيات. (9) تنبيه مراقبة وتمرين نسخ واستعادة. (10) إصدار Helm وبوابات تسليم وتمرين تراجع. (11) نهاية ملف. (12) عرض خطة للمراجعة قبل البناء.",
            en: "Line by line: (1) create project folder with chart and docs. (2) list structure. (3) start written build plan. (4) namespace, config, secrets with no secrets in Git. (5) database StatefulSet, disk, identity service. (6) API deployment, internal service, probes, resources. (7) frontend deployment, service, scaling. (8) TLS gateway, walls, permissions. (9) observability alert and backup/restore drill. (10) Helm release, delivery gates, rollback drill. (11) end of file. (12) show plan for review before building.",
          },
          expectedOutput:
            "1 namespace + config + secrets (no secrets in Git)\n7 helm release + delivery gates + rollback drill",
        },
      },
      {
        title: {
          ar: "ابنِ وتحقق طبقة طبقة",
          en: "Build and verify layer by layer",
        },
        paragraphs: {
          ar: [
            "طبّق أو ثبّت بحزمة Helm في مساحة sanad، ثم تحقق سلسلة الزائر كاملة: بوابة فخدمة واجهة فنسخ جاهزة، وخادم ينادي قاعدة باسمها، وأهداف ممتلئة وفحوص ناجحة.",
            "سجّل مخرجات كل تحقق حرفيًا في تقرير مشروعك؛ الروبرك يكافئ إثباتًا لا ادعاء.",
          ],
          en: [
            "Apply or Helm-install into the sanad namespace, then verify the full visitor chain: gateway to frontend service to ready copies, API calling database by name, filled endpoints, passing probes.",
            "Record each verification output literally in your project report; the rubric rewards proof, not claims.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "helm template store ./store-platform/chart | head -40\nhelm upgrade --install store ./store-platform/chart -n sanad\nkubectl rollout status deployment/store-web -n sanad\nkubectl get pods,service,ingress,hpa,pvc,networkpolicy -n sanad\nkubectl get endpoints store-web store-api -n sanad",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) عاين حزمة المتجر قبل تطبيقها. (2) ثبّت أو رقِّ إصدار store في مساحة sanad بأمر واحد آمن التكرار. (3) تحقق اكتمال انتشار الواجهة. (4) جرد مكونات المنصة كلها. (5) أهداف خدمتي الواجهة والخادم ممتلئة بنسخ سليمة. سلسلة كاملة مثبتة لا أجزاء متفرقة.",
            en: "Line by line: (1) preview the store chart before applying. (2) install or upgrade release store in sanad with one safely repeatable command. (3) verify frontend rollout completion. (4) inventory all platform components. (5) frontend and API service endpoints filled with healthy copies. A proven full chain, not scattered parts.",
          },
          expectedOutput:
            'Release "store" has been upgraded. Happy Helming!\ndeployment "store-web" successfully rolled out',
        },
        table: {
          title: {
            ar: "قرار: روبرك المشروع الختامي 100 نقطة",
            en: "Decision: capstone rubric, 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل مطلوب"],
            en: ["Item", "Points", "Required evidence"],
          },
          rows: [
            {
              cellsAr: [
                "بنية وخدمات وأنواع أعباء مبررة",
                "20",
                "جرد مكونات وسلسلة زائر تعمل",
              ],
              cellsEn: [
                "Structure, services, justified workload types",
                "20",
                "Component inventory and working visitor chain",
              ],
            },
            {
              cellsAr: [
                "إعدادات وأسرار وتخزين دائم",
                "15",
                "حقن مثبت وبيانات تنجو من نسخة",
              ],
              cellsEn: [
                "Config, secrets, persistent storage",
                "15",
                "Proven injection and data surviving a copy",
              ],
            },
            {
              cellsAr: [
                "بوابة TLS وفحوص وموارد وتوسع",
                "15",
                "قواعد وشهادة وHPA بحدين",
              ],
              cellsEn: [
                "TLS gateway, probes, resources, scaling",
                "15",
                "Rules, certificate, bounded HPA",
              ],
            },
            {
              cellsAr: [
                "أمن صلاحيات وجدران وتقييد وصور",
                "15",
                "auth can-i واختبار جدار طرفين",
              ],
              cellsEn: [
                "Security permissions, walls, restriction, images",
                "15",
                "auth can-i and two-sided wall test",
              ],
            },
            {
              cellsAr: [
                "مراقبة ونسخ واستعادة مجربة",
                "15",
                "تنبيه إجراء وتمرين مقاس",
              ],
              cellsEn: [
                "Observability, backup, drilled restore",
                "15",
                "Actionable alert and timed drill",
              ],
            },
            {
              cellsAr: [
                "تسليم وتراجع وتوثيق حادث وجاهزية",
                "20",
                "بوابات وتاريخ وسجل حادث وفجوات",
              ],
              cellsEn: [
                "Delivery, rollback, incident and readiness docs",
                "20",
                "Gates, history, incident record, gaps",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حادث واستعادة وجاهزية: إثبات المشغّل",
          en: "Incident, restore, readiness: operator proof",
        },
        paragraphs: {
          ar: [
            "اصنع حادثًا مقصودًا آمنًا كصورة خاطئة أو جاهزية مكسورة، شخّصه بأسئلة مرتبة، أصلح وتراجع، ووثّق عرضًا وسببًا وإصلاحًا ووقاية. ثم تمرين استعادة مقاس وقائمة جاهزية مصنفة.",
            "تقريرك الختامي يربط كل بند روبرك بدليل أمر ومخرجات، وفجواتك الصادقة وخطة سدها قبل إنتاج حقيقي.",
          ],
          en: [
            "Create a safe intentional incident like a wrong image or broken readiness, diagnose by ordered questions, fix and roll back, document symptom, cause, fix, prevention. Then a timed restore drill and classified readiness checklist.",
            "Your final report ties each rubric item to command evidence and output, plus honest gaps and their closing plan before real production.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl get pods -n sanad -l app=store\nkubectl describe pod -n sanad -l app=store | tail -30\nkubectl logs -n sanad -l app=store --tail=50 --previous\nhelm history store -n sanad\nkubectl get all,pvc,ingress,hpa,networkpolicy -n sanad",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) حالة نسخ المتجر ووجه أي عطل. (2) أحداث وصفها حيث السبب غالبًا. (3) سجل سابق لكلام البرنامج قبل سقوطه. (4) تاريخ إصدارات لتراجع معروف. (5) جرد ختامي لمنصة كاملة لتقرير جاهزية. منهج تشخيص وإثبات بناء في خمسة أوامر.",
            en: "Line by line: (1) store copy status and any fault face. (2) description events where cause usually is. (3) previous log for the program's words before falling. (4) release history for known rollback. (5) final inventory of the complete platform for readiness report. Diagnosis method and build proof in five commands.",
          },
          expectedOutput:
            "NAME                         READY   STATUS    RESTARTS\nstore-web-7d9c8f6b5-abc12    1/1     Running   0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إثبات حرفي لكل ادعاء",
            en: "Tip: literal proof for every claim",
          },
          body: {
            ar: "اربط كل بند تقرير بأمر ومخرجاته الحرفية. مشغّل محترف يري دليله، وفجواته الصادقة جزء قوته لا ضعفه.",
            en: "Tie each report item to a command and its literal output. A professional operator shows evidence, and honest gaps are part of strength, not weakness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء كل الطبقات دفعة عمياء",
          en: "Mistake: building all layers in one blind batch",
        },
        body: {
          ar: "تحقق طبقة طبقة بترتيب اعتماد ومخرجات حرفية.",
          en: "Verify layer by layer in dependency order with literal outputs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير ادعاءات بلا أدلة أوامر",
          en: "Mistake: report of claims without command evidence",
        },
        body: {
          ar: "كل بند روبرك بدليل ومخرجات وفجوة صادقة.",
          en: "Each rubric item with evidence, outputs, honest gap.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار أو بيانات حقيقية في مشروع تعلم",
          en: "Mistake: real secrets or data in a learning project",
        },
        body: {
          ar: "قيم تطوير مؤقتة وبيانات تجريبية فقط دائمًا.",
          en: "Temporary dev values and practice data only, always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بناء منصة وتحقق سلسلة",
          en: "Exercise: build platform and verify chain",
        },
        prompt: {
          ar: "ابنِ متجرك بحزمة أو ملفات في sanad وتحقق بوابة وخدمات وأهداف ونسخ جاهزة وقاعدة باسمها، وسجّل الأدلة.",
          en: "Build your store by chart or files in sanad and verify gateway, services, endpoints, ready copies, and database by name; record evidence.",
        },
        requirements: {
          ar: ["معاينة حزمة قبل تثبيت.", "سلسلة زائر كاملة مثبتة."],
          en: ["Chart preview before install.", "Full visitor chain proven."],
        },
        hint: {
          ar: "خطة بناء الدرس ترتيب اعتمادك.",
          en: "Lesson build plan is your dependency order.",
        },
        solution: {
          language: "bash",
          code: "helm template store ./store-platform/chart | head -40\nhelm upgrade --install store ./store-platform/chart -n sanad\nkubectl rollout status deployment/store-web -n sanad\nkubectl get pods,service,ingress,hpa,pvc,networkpolicy -n sanad",
          explanation: {
            ar: "منصة تعمل مثبتة طبقة طبقة.",
            en: "A working platform proven layer by layer.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حادث واستعادة وتقرير روبرك",
          en: "Exercise: incident, restore, rubric report",
        },
        prompt: {
          ar: "اصنع حادثًا آمنًا وشخّص ووثّق وأصلح، وتمرّن استعادة مقاسة، واكتب تقرير روبرك بدليل لكل بند وفجوات صادقة.",
          en: "Create a safe incident, diagnose, document, fix; drill timed restore; write a rubric report with evidence per item and honest gaps.",
        },
        requirements: {
          ar: ["سجل حادث بأربعة عناصر.", "زمن استعادة وقائمة جاهزية مصنفة."],
          en: [
            "Incident record with four elements.",
            "Restore time and classified readiness list.",
          ],
        },
        hint: {
          ar: "منهج تشخيص وتمرين استعادة من الدروس.",
          en: "Diagnosis method and restore drill from lessons.",
        },
        solution: {
          language: "bash",
          code: "kubectl get pods -n sanad -l app=store\nkubectl describe pod -n sanad -l app=store | tail -30\nhelm history store -n sanad\nkubectl get all,pvc,ingress,hpa,networkpolicy -n sanad",
          explanation: {
            ar: "مشغّل يثبت ويوثق ويعرف فجواته.",
            en: "An operator who proves, documents, and knows gaps.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متجر كامل: واجهة وخادم وقاعدة بهوية وأقراص وبوابة.",
      "أمن ومراقبة ونسخ وتسليم جزء بناء لا طلاء أخير.",
      "كل ادعاء تقرير بدليل أمر ومخرجات حرفية.",
      "حادث موثق واستعادة مقاسة وجاهزية مصنفة بصدق.",
      "شهادة مسار تحضيري لا تحل محل شهادة مهنية رسمية.",
    ],
    takeawaysEn: [
      "Complete store: frontend, API, database with identity, disks, gateway.",
      "Security, observability, backup, delivery are build parts, not final paint.",
      "Every report claim with command evidence and literal outputs.",
      "Documented incident, timed restore, honestly classified readiness.",
      "Preparatory-track certificate does not replace an official professional certification.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات الكورس كلها.",
          en: "Final project assembling all course skills.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "روبرك: معايير تقييم موزعة نقاطًا بأدلة.",
          en: "Scoring criteria distributed in points with evidence.",
        },
      },
      {
        term: "Incident record",
        definition: {
          ar: "سجل حادث: عرض وسبب وإصلاح ووقاية.",
          en: "Incident record: symptom, cause, fix, prevention.",
        },
      },
      {
        term: "Readiness report",
        definition: {
          ar: "تقرير جاهزية بفجوات مصنفة وخطة سدها.",
          en: "Readiness report with classified gaps and closing plan.",
        },
      },
      {
        term: "Operator",
        definition: {
          ar: "مشغّل يبني ويراقب ويشخّص ويوثق بمنهج.",
          en: "Operator who builds, watches, diagnoses, documents by method.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes capstone: store platform\nhelm template store ./store-platform/chart | head -40\nhelm upgrade --install store ./store-platform/chart -n sanad\nkubectl rollout status deployment/store-web -n sanad\nkubectl get pods,service,ingress,hpa,pvc,networkpolicy -n sanad",
    quiz: [
      {
        questionAr:
          "قاعدة متجر تحتاج هوية ثابتة وقرصًا لكل نسخة وواجهته نسخ متطابقة. الأنواع؟",
        questionEn:
          "Store database needs stable identity and per-copy disk; frontend identical copies. Types?",
        optionsAr: [
          "قاعدة StatefulSet وواجهة Deployment",
          "كلاهما Job مجدول",
          "قاعدة Deployment وواجهة DaemonSet",
          "كلاهما خدمة NodePort فقط",
        ],
        optionsEn: [
          "Database StatefulSet, frontend Deployment",
          "Both scheduled Jobs",
          "Database Deployment, frontend DaemonSet",
          "Both NodePort services only",
        ],
        answer: 0,
        explanationAr: "نوع العبء بحسب حالة العمل وهويته.",
        explanationEn: "Workload type follows work state and identity.",
      },
      {
        questionAr:
          "تقرير مشروع يدّعي أمنًا ونسخًا بلا مخرجات أوامر. تقييم روبرك؟",
        questionEn:
          "A project report claims security and backup with no command outputs. Rubric assessment?",
        optionsAr: [
          "كامل لأنه مكتوب بثقة",
          "ادعاء بلا إثبات؛ كل بند بدليل حرفي وفجوة صادقة",
          "يكفي اسم المشروع",
          "الأدلة تضعف التقرير",
        ],
        optionsEn: [
          "Complete because confidently written",
          "Unproven claim; each item needs literal evidence and honest gap",
          "Project name suffices",
          "Evidence weakens a report",
        ],
        answer: 1,
        explanationAr: "المشغّل المحترف يري دليله لا يطلب تصديقه.",
        explanationEn:
          "A professional operator shows evidence, not asks for belief.",
      },
      {
        questionAr: "حادث مقصود شخّصته وأصلحته بلا توثيق وقاية. الناقص؟",
        questionEn:
          "An intentional incident diagnosed and fixed without prevention documentation. What is missing?",
        optionsAr: [
          "نسخ أكثر فقط",
          "حذف السجلات",
          "سجل عرض وسبب وإصلاح ووقاية يمنع التكرار",
          "اسم حادث أجمل",
        ],
        optionsEn: [
          "Only more copies",
          "Deleting logs",
          "Symptom, cause, fix, prevention record stopping recurrence",
          "A prettier incident name",
        ],
        answer: 2,
        explanationAr: "التوثيق والوقاية جزء إصلاح لا زينة.",
        explanationEn:
          "Documentation and prevention are part of fixing, not decoration.",
      },
      {
        questionAr: "أكملت الكورس والمشروع وبواباته. شهادتك تعني؟",
        questionEn:
          "You completed the course, project, and gates. Your certificate means?",
        optionsAr: [
          "رخصة تشغيل أي عنقود بلا خبرة",
          "ضمان عدم حوادث مستقبلًا",
          "إعفاء من مراقبة ونسخ",
          "إتمام مسار تحضيري مثبت بمشروع، لا بديل شهادة مهنية رسمية",
        ],
        optionsEn: [
          "License to run any cluster without experience",
          "Guarantee of no future incidents",
          "Exemption from observability and backup",
          "Preparatory-track completion proven by project, not an official professional certification substitute",
        ],
        answer: 3,
        explanationAr: "صدق الشهادة جزء احترافها.",
        explanationEn: "Certificate honesty is part of its professionalism.",
      },
    ],
  },
];
