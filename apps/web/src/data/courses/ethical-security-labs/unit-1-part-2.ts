import type { CourseLesson } from "@/data/course-types";

export const ethicalUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "testing-methodology-evidence",
    titleAr:
      "منهجية الاختبار وتوثيق الأدلة (Testing Methodology & Evidence): من الاستطلاع إلى التقرير",
    titleEn: "Testing methodology and evidence: from reconnaissance to report",
    summaryAr:
      "الاختبار الأخلاقي عمل منهجي لا قفزات عشوائية: نتبع مراحل معروفة (PTES وOWASP WSTG وNIST SP 800-115) من تحديد النطاق والاستطلاع داخل المختبر إلى التحليل والتحقق الآمن من الثغرة وتوثيق الأدلة وكتابة التقرير وإعادة الاختبار، مع دفتر ملاحظات يجعل كل خطوة قابلة لإعادة الإنتاج.",
    summaryEn:
      "Ethical testing is methodical work, not random leaps: we follow known phases (PTES, OWASP WSTG, NIST SP 800-115) from scoping and in-lab reconnaissance through analysis, safe flaw verification, evidence documentation, reporting, and retesting, with a notebook making every step reproducible.",
    duration: "65 دقيقة",
    source: "https://owasp.org/www-project-web-security-testing-guide/",
    prerequisitesAr: [
      "مختبر معزول وهدف تدريبي محلي جاهزان من الدرسين السابقين.",
      "قواعد اشتباك مكتوبة تحدد نطاق جلستك.",
      "دفتر ملاحظات رقمي أو ورقي يرافق كل جلسة.",
    ],
    prerequisitesEn: [
      "An isolated lab and local training target ready from the previous lessons.",
      "Written rules of engagement defining your session scope.",
      "A digital or paper notebook accompanying every session.",
    ],
    objectivesAr: [
      "شرح مراحل منهجية اختبار معروفة وترتيبها المنطقي.",
      "تنفيذ استطلاع داخل النطاق يجمع صورة الهدف قبل لمس أي ثغرة.",
      "التحقق من ثغرة بأقل أثر ممكن ودون تجاوز إثبات الوجود.",
      "توثيق أدلة قابلة لإعادة الإنتاج: وقت وخطوات ولقطات وسجلات.",
      "إغلاق الحلقة بتقرير وإعادة اختبار بعد الإصلاح.",
    ],
    objectivesEn: [
      "Explain the phases of a known testing methodology and their logical order.",
      "Perform in-scope reconnaissance building a picture of the target before touching any flaw.",
      "Verify a flaw with minimal impact, without going beyond proving existence.",
      "Document reproducible evidence: time, steps, screenshots, and logs.",
      "Close the loop with a report and retest after the fix.",
    ],
    explanationAr: [
      "المنهجيات المعروفة تتفق على هيكل واحد بأسماء مختلفة: اتفاق ونطاق، استطلاع (Reconnaissance) وجمع معلومات، تحليل واكتشاف ثغرات محتملة، تحقق آمن من الوجود، ثم تقرير وإعادة اختبار. PTES يفصل مراحل اختبار الاختراق، وOWASP WSTG يفصل اختبار تطبيقات الويب بفئاته، وNIST SP 800-115 يقدم إطارًا رسميًا للاختبار التقني. قيمة المنهجية أنها تمنع نسيان فئات كاملة وتمنح عملك لغة يفهمها أي فريق أمن.",
      "الاستطلاع داخل المختبر يبني خريطة قبل أي تجربة: ما الخدمات والمنافذ، ما التقنيات والإصدارات الظاهرة، ما الصفحات والوظائف والأدوار، أين حدود الثقة، وأين البيانات الحساسة الوهمية. في هدف ويب تتصفح كالمستخدم العادي أولًا بحسابات اختبار بأدوار مختلفة، وتسجل كل وظيفة ومدخل. الخريطة الجيدة تحوّل الاختبار من تخمين إلى فرضيات مرتبة بالأثر المحتمل.",
      "التحقق الآمن (Safe Verification) مبدأ أخلاقي ومهني: إثبات وجود الثغرة بأقل خطوة تكفي، لا استغلالها لأقصى حد. إن أظهر حساب اختبار بيانات حساب اختبار آخر فالثغرة مثبتة؛ لا حاجة لتصفح كل السجلات. في المختبر بياناتك وهمية فيتسع هامش التجربة للتعلم، لكن العادة التي تبنيها هنا هي التي ستحملها لأي عمل مصرح لاحقًا: توقف عند الإثبات، وثّق، وانتقل للإصلاح.",
      "الدليل الجيد يجعل غيرك يعيد إنتاج النتيجة دون حضورك: هدف وإصدار، حساب اختبار ودوره، خطوات مرقمة، طلب واستجابة محفوظان، لقطة شاشة بلا بيانات حساسة، وقت وتاريخ، والأثر المتوقع. دفتر ملاحظات منظم بملفات لكل جلسة وهدف يحوّل ذاكرة متطايرة إلى أصل مهني، ويغذي التقرير الختامي وإعادة الاختبار بعد الإصلاح حيث تكرر الخطوات نفسها لتثبت أن الباب أُغلق.",
    ],
    explanationEn: [
      "Known methodologies agree on one structure under different names: agreement and scope, reconnaissance and information gathering, analysis and candidate flaw discovery, safe verification of existence, then reporting and retesting. PTES details penetration-testing phases, OWASP WSTG details web application testing by category, and NIST SP 800-115 gives an official technical-testing framework. A methodology's value is preventing whole categories from being forgotten and giving your work a language any security team understands.",
      "In-lab reconnaissance builds a map before any experiment: which services and ports, which visible technologies and versions, which pages, functions, and roles, where trust boundaries sit, and where synthetic sensitive data lives. On a web target you first browse as an ordinary user with test accounts of different roles, recording every function and input. A good map turns testing from guessing into hypotheses ordered by potential impact.",
      "Safe verification is an ethical and professional principle: prove a flaw exists with the smallest sufficient step, not exploit it to the maximum. If one test account shows another test account's data, the flaw is proven; no need to browse every record. In the lab your data is synthetic so experimentation room is wider for learning, but the habit you build here is what you carry to any later authorized work: stop at proof, document, move to the fix.",
      "Good evidence lets someone else reproduce the result without you present: target and version, test account and role, numbered steps, saved request and response, a screenshot without sensitive data, date and time, and expected impact. An organized notebook with files per session and target turns volatile memory into a professional asset, feeding the final report and the post-fix retest where you repeat the same steps to prove the door is closed.",
    ],
    sections: [
      {
        title: {
          ar: "المراحل الخمس من النطاق إلى إعادة الاختبار",
          en: "The five phases from scope to retest",
        },
        paragraphs: {
          ar: [
            "رتّب جلستك كخط إنتاج: نطاق مكتوب يراجع قبل البدء، استطلاع يرسم الخريطة، تحليل يرتب الفرضيات، تحقق آمن يثبت أو ينفي، وتوثيق يغلق الجلسة. تخطي مرحلة يظهر ثمنه لاحقًا: بلا استطلاع تختبر عشوائيًا، وبلا توثيق تعيد اكتشاف ما وجدته.",
            "خصص زمنًا لكل مرحلة قبل البدء؛ الاستطلاع والتوثيق يستحقان معًا نصف الجلسة على الأقل في العمل المهني، والتحقق نفسه أقصر مما يظن المبتدئون. من يقضي الجلسة كلها في محاولات بلا خريطة ولا سجل يخرج بانطباعات لا بنتائج.",
          ],
          en: [
            "Order your session like a production line: written scope reviewed before starting, reconnaissance drawing the map, analysis ranking hypotheses, safe verification proving or refuting, and documentation closing the session. Skipping a phase bills you later: without reconnaissance you test randomly, without documentation you rediscover what you found.",
            "Budget time per phase before starting; reconnaissance and documentation together deserve at least half the session in professional work, and verification itself is shorter than beginners think. Whoever spends the whole session attempting without map or record leaves with impressions, not results.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خطة جلسة بميزانيات مرحلة (دقائق)\nphases = [("scope review", 5), ("reconnaissance", 20), ("analysis", 10),\n          ("safe verification", 15), ("documentation", 15)]\ntotal = sum(m for _, m in phases)\nfor name, m in phases:\n    print(f"{name:20s} {m:3d} min  {m/total:.0%}")\nprint("total", total, "min")',
          explanation: {
            ar: "ميزانية زمنية للمراحل تمنع ابتلاع التحقق للجلسة كلها.",
            en: "A phase time budget prevents verification from swallowing the whole session.",
          },
          expectedOutput: "scope review           5 min  8%\nreconnaissance        20 min  31%\nanalysis              10 min  15%\nsafe verification     15 min  23%\ndocumentation         15 min  23%\ntotal 65 min",
        },
        table: {
          title: {
            ar: "قرار: ماذا تفعل في كل مرحلة وماذا لا تفعل؟",
            en: "Decision: what do you do in each phase, and what not?",
          },
          headers: {
            ar: ["المرحلة", "تفعل", "لا تفعل"],
            en: ["Phase", "Do", "Do not"],
          },
          rows: [
            {
              cellsAr: ["النطاق", "مراجعة الإذن والحدود", "البدء قبل التأكد"],
              cellsEn: [
                "Scope",
                "Review permission and limits",
                "Start before confirming",
              ],
            },
            {
              cellsAr: [
                "الاستطلاع",
                "رسم خريطة خدمات ووظائف وأدوار",
                "لمس ثغرات قبل اكتمال الصورة",
              ],
              cellsEn: [
                "Reconnaissance",
                "Map services, functions, roles",
                "Touch flaws before the picture is complete",
              ],
            },
            {
              cellsAr: [
                "التحليل",
                "ترتيب فرضيات بالأثر",
                "تجربة كل شيء بلا أولوية",
              ],
              cellsEn: [
                "Analysis",
                "Rank hypotheses by impact",
                "Try everything without priority",
              ],
            },
            {
              cellsAr: [
                "التحقق",
                "إثبات بأقل خطوة كافية",
                "استغلال لأقصى حد ممكن",
              ],
              cellsEn: [
                "Verification",
                "Prove with the smallest sufficient step",
                "Exploit to the maximum possible",
              ],
            },
            {
              cellsAr: [
                "التوثيق",
                "أدلة قابلة لإعادة الإنتاج",
                "الاعتماد على الذاكرة",
              ],
              cellsEn: [
                "Documentation",
                "Reproducible evidence",
                "Rely on memory",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المنهجية قائمة فحص لا سجن",
            en: "Note: methodology is a checklist, not a prison",
          },
          body: {
            ar: "عدّل ترتيب الخطوات لهدفك، لكن لا تحذف فئة كاملة دون تعليل مكتوب.",
            en: "Adapt step order to your target, but never drop a whole category without a written reason.",
          },
        },
      },
      {
        title: {
          ar: "الاستطلاع داخل النطاق: خريطة قبل لمس",
          en: "In-scope reconnaissance: a map before touching",
        },
        paragraphs: {
          ar: [
            "على هدف ويب محلي: تصفح بحساب مستخدم عادي ثم بحساب دور آخر، ودوّن الصفحات والنماذج والبارامترات والوظائف التي تمس الهوية أو المال أو بيانات الآخرين. على هدف شبكي: جرد خدمات وإصدارات بأدوات الدرس اللاحق. الناتج خريطة مكتوبة لا انطباع ذهني.",
            "علّم على الخريطة حدود الثقة ونقاط القرار: أين يُتحقق من الهوية، أين تُفحص الصلاحية، أين تعبر البيانات لنظام آخر. الفرضيات تولد عند هذه النقاط: ماذا لو غاب فحص الصلاحية هنا؟ ماذا لو قُبل مدخل غير متوقع هناك؟",
          ],
          en: [
            "On a local web target: browse as an ordinary user, then as another role, noting pages, forms, parameters, and functions touching identity, money, or others' data. On a network target: inventory services and versions with the later lesson's tools. The output is a written map, not a mental impression.",
            "Mark trust boundaries and decision points on the map: where identity is checked, where authorization is verified, where data crosses to another system. Hypotheses are born at these points: what if the authorization check is missing here? What if unexpected input is accepted there?",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هيكل دفتر استطلاع لهدف ويب محلي\ncat > recon-lab-web-01.md <<'EOF'\n# هدف: lab-web-01 (تطبيق تدريب محلي، نسخة مسجلة)\n## أدوار مختبرة: مجهول، user-a، user-b، admin-test\n## وظائف: دخول، ملف، بحث، رفع، رابط مشاركة\n## حدود ثقة: متصفح->تطبيق، تطبيق->قاعدة، مستخدم->وظائف إدارة\n## فرضيات مرتبة: 1) تفويض كائن 2) فحوص رفع 3) انتهاء جلسة\nEOF\ncat recon-lab-web-01.md",
          explanation: {
            ar: "هيكل ملاحظات استطلاع يحوّل التصفح إلى خريطة فرضيات.",
            en: "A reconnaissance notes skeleton turning browsing into a hypothesis map.",
          },
          expectedOutput: "# Target: lab-web-01",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حسابان بأدوار مختلفة منذ الاستطلاع",
            en: "Tip: two accounts with different roles from reconnaissance onward",
          },
          body: {
            ar: "كثير من ثغرات التفويض لا تظهر إلا بمقارنة ما يراه حسابان.",
            en: "Many authorization flaws appear only by comparing what two accounts see.",
          },
        },
      },
      {
        title: {
          ar: "التحقق الآمن وتوثيق الدليل",
          en: "Safe verification and documenting evidence",
        },
        paragraphs: {
          ar: [
            "لكل فرضية اكتب قبل التجربة: ما الخطوة، وما النتيجة التي تثبت الثغرة، وما النتيجة التي تنفيها، ومتى تتوقف. هذا الانضباط يمنع الانجراف من إثبات إلى استكشاف، ويجعل النتيجة السلبية معلومة قيمة لا فشلًا.",
            "احفظ الدليل فور حدوثه: طلب واستجابة، لقطة، سطر سجل، بتوقيت واضح واسم ملف يشرح نفسه. نظّف الدليل من أي بيانات حساسة قبل مشاركته، حتى في المختبر، لتبني عادة التعامل الآمن مع الأدلة.",
          ],
          en: [
            "For each hypothesis write before experimenting: the step, the result that proves the flaw, the result that refutes it, and when you stop. This discipline prevents drifting from proof into exploration, and makes a negative result valuable information, not failure.",
            "Save evidence the moment it happens: request and response, screenshot, log line, with clear timestamp and self-explaining filename. Clean evidence of any sensitive data before sharing, even in the lab, to build safe evidence-handling habits.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سجل نتيجة: كل ما يحتاجه إعادة اختبار\nfinding = {\n "id": "LAB-001", "target": "lab-web-01", "account": "user-a (tester)",\n "steps": ["login as user-a", "open own note 12", "change id to user-b note 13"],\n "result": "user-b note visible -> authorization flaw proven, stopped here",\n "evidence": ["2026-12-28_lab-001_request.txt", "2026-12-28_lab-001_screen.png"],\n "fix": "per-object authorization on server", "retest": "pending",\n}\nfor k, v in finding.items():\n    print(f"{k}: {v}")',
          explanation: {
            ar: "سجل ثغرة مكتمل يجعل إعادة الاختبار بعد الإصلاح مباشرة.",
            en: "A complete finding record makes post-fix retesting straightforward.",
          },
          expectedOutput: "id: LAB-001\ntarget: lab-web-01\naccount: user-a (tester)\nsteps: ['login as user-a', 'open own note 12', 'change id to user-b note 13']\nresult: user-b note visible -> authorization flaw proven, stopped here\nevidence: ['2026-12-28_lab-001_request.txt', '2026-12-28_lab-001_screen.png']\nfix: per-object authorization on server\nretest: pending",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الإثبات يكفي، الاستكشاف الزائد مخاطرة",
            en: "Warning: proof suffices; extra exploration is risk",
          },
          body: {
            ar: "كل خطوة بعد إثبات الثغرة تضيف مخاطرة دون قيمة دفاعية إضافية.",
            en: "Every step after proving the flaw adds risk without additional defensive value.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: القفز للتجربة بلا استطلاع",
          en: "Mistake: jumping to experiments without reconnaissance",
        },
        body: {
          ar: "تختبر ما يخطر ببالك وتفوت فئات كاملة لم ترها.",
          en: "You test what comes to mind and miss whole categories you never saw.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: استغلال الثغرة لأقصى حد لإثباتها",
          en: "Mistake: exploiting a flaw maximally to prove it",
        },
        body: {
          ar: "الإثبات بأقل خطوة هو المعيار المهني والأخلاقي.",
          en: "Proof with the smallest step is the professional and ethical standard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توثيق من الذاكرة بعد الجلسة",
          en: "Mistake: documenting from memory after the session",
        },
        body: {
          ar: "التفاصيل التي تعيد إنتاج النتيجة تتبخر خلال ساعات.",
          en: "Details that reproduce the result evaporate within hours.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة جلسة منهجية كاملة",
          en: "Exercise: a complete methodical session plan",
        },
        prompt: {
          ar: "اكتب خطة جلسة 65 دقيقة على هدفك المحلي موزعة على المراحل الخمس، مع فرضيتين مرتبتين وشرط إثبات ونفي لكل منهما.",
          en: "Write a 65-minute session plan on your local target across the five phases, with two ranked hypotheses and prove/refute conditions for each.",
        },
        requirements: {
          ar: ["زمن لكل مرحلة.", "شرط إثبات وشرط نفي وحد توقف لكل فرضية."],
          en: [
            "Time per phase.",
            "Prove condition, refute condition, and stop limit per hypothesis.",
          ],
        },
        hint: {
          ar: "التوثيق مرحلة بزمن محجوز لا بقايا وقت.",
          en: "Documentation is a phase with reserved time, not leftover time.",
        },
        solution: {
          language: "python",
          code: 'plan = [("scope",5),("recon",20),("analysis",10),("verify",15),("document",15)]\nassert sum(m for _,m in plan) == 65\nfor phase, minutes in plan:\n    print(phase, minutes)\nprint("hypotheses: object-authz (prove: other note visible), upload (prove: script stored)")',
          explanation: {
            ar: "خطة بزمن وفرضيات قابلة للحسم قبل لمس الهدف.",
            en: "A plan with time and decidable hypotheses before touching the target.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل ثغرة قابل لإعادة الإنتاج",
          en: "Exercise: a reproducible finding record",
        },
        prompt: {
          ar: "اختر ملاحظة من هدفك التدريبي واكتب سجلها الكامل: هدف وإصدار وحساب وخطوات ونتيجة ودليل وإصلاح مقترح وخطة إعادة اختبار.",
          en: "Pick an observation from your training target and write its full record: target, version, account, steps, result, evidence, proposed fix, and retest plan.",
        },
        requirements: {
          ar: ["خطوات مرقمة يعيدها غيرك.", "إصلاح وتحقق منه لا وصف ثغرة فقط."],
          en: [
            "Numbered steps someone else can repeat.",
            "A fix and its verification, not just a flaw description.",
          ],
        },
        hint: {
          ar: "تخيل قارئًا لم يحضر جلستك قط.",
          en: "Imagine a reader who never attended your session.",
        },
        solution: {
          language: "bash",
          code: "cat > finding-lab-001.md <<'EOF'\nهدف: lab-web-01 (version recorded)  Account: user-a (tester)\nSteps: 1 login  2 open own note  3 change note id to user-b's\nResult: other user's note visible (stopped at proof)\nEvidence: request/response + screenshot, timestamped\nFix: server-side per-object authorization\nRetest: repeat steps, expect 403/404\nEOF\ncat finding-lab-001.md",
          explanation: {
            ar: "سجل واحد يخدم التقرير وإعادة الاختبار معًا.",
            en: "One record serving both report and retest.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المنهجية مراحل مرتبة: نطاق واستطلاع وتحليل وتحقق آمن وتوثيق وإعادة اختبار.",
      "الخريطة قبل اللمس تحوّل التخمين إلى فرضيات مرتبة بالأثر.",
      "التحقق الآمن يثبت بأقل خطوة ويتوقف عند الإثبات.",
      "الدليل الموثق فورًا يجعل النتيجة قابلة لإعادة الإنتاج والتحقق من الإصلاح.",
      "النتيجة السلبية الموثقة معلومة قيمة لا وقت ضائع.",
    ],
    takeawaysEn: [
      "Methodology is ordered phases: scope, reconnaissance, analysis, safe verification, documentation, retest.",
      "A map before touching turns guessing into impact-ranked hypotheses.",
      "Safe verification proves with the smallest step and stops at proof.",
      "Evidence documented immediately makes results reproducible and fixes verifiable.",
      "A documented negative result is valuable information, not wasted time.",
    ],
    glossary: [
      {
        term: "الاستطلاع (Reconnaissance)",
        definition: {
          ar: "جمع معلومات ورسم خريطة الهدف داخل النطاق قبل التجربة.",
          en: "Gathering information and mapping the in-scope target before experimenting.",
        },
      },
      {
        term: "التحقق الآمن (Safe Verification)",
        definition: {
          ar: "إثبات الثغرة بأقل خطوة كافية دون استغلال موسع.",
          en: "Proving a flaw with the smallest sufficient step, without broad exploitation.",
        },
      },
      {
        term: "الدليل (Evidence)",
        definition: {
          ar: "طلبات ولقطات وسجلات موثقة تعيد إنتاج النتيجة.",
          en: "Documented requests, screenshots, and logs that reproduce the result.",
        },
      },
      {
        term: "إعادة الاختبار (Retest)",
        definition: {
          ar: "تكرار خطوات الثغرة بعد الإصلاح للتأكد من إغلاقها.",
          en: "Repeating flaw steps after the fix to confirm closure.",
        },
      },
      {
        term: "الفرضية (Hypothesis)",
        definition: {
          ar: "توقع قابل للحسم بشرط إثبات ونفي مكتوبين مسبقًا.",
          en: "A decidable expectation with prove and refute conditions written in advance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# متتبع مرحلة منهجية لجلسة مختبر\nphases = ["scope", "recon", "analysis", "verify", "document", "retest"]\ndone = {"scope", "recon", "analysis"}\nfor p in phases:\n    print(p, "done" if p in done else "pending")',
    quiz: [
      {
        questionAr:
          "بدأت جلستك بتجربة مدخلات غريبة على هدفك قبل رسم خريطته. ما الخلل المنهجي؟",
        questionEn:
          "You started your session trying strange inputs on your target before mapping it. Methodological flaw?",
        optionsAr: [
          "لا خلل، السرعة أهم",
          "الخلل أنك لم تستخدم أدوات أكثر",
          "الخلل في اختيار الهدف فقط",
          "تخطي الاستطلاع يجعل الاختبار تخمينًا ويفوّت فئات كاملة",
        ],
        optionsEn: [
          "No flaw; speed matters most",
          "The flaw is not using more tools",
          "The flaw is only target choice",
          "Skipping reconnaissance makes testing guesswork and misses whole categories",
        ],
        answer: 3,
        explanationAr: "الخريطة أولًا ترتب الفرضيات وتمنع نسيان أسطح كاملة.",
        explanationEn:
          "The map first ranks hypotheses and prevents forgetting whole surfaces.",
      },
      {
        questionAr:
          "أظهر حساب اختبارك بيانات حساب اختبار آخر بتغيير معرف. الخطوة المهنية التالية؟",
        questionEn:
          "Your test account showed another test account's data by changing an ID. Next professional step?",
        optionsAr: [
          "التوقف عند الإثبات وتوثيق الدليل وكتابة الإصلاح المقترح",
          "تصفح كل سجلات المستخدمين لقياس الحجم",
          "تجربة حذف سجل للتأكد من الأثر",
          "مشاركة البيانات كدليل علني",
        ],
        optionsEn: [
          "Stop at proof, document evidence, and write the proposed fix",
          "Browse all user records to measure size",
          "Try deleting a record to confirm impact",
          "Share the data as public proof",
        ],
        answer: 0,
        explanationAr: "التحقق الآمن يتوقف عند أقل إثبات كافٍ ثم يوثق ويصلح.",
        explanationEn:
          "Safe verification stops at the smallest sufficient proof, then documents and fixes.",
      },
      {
        questionAr: "ما الذي يجعل دليل ثغرة قابلًا لإعادة الإنتاج؟",
        questionEn: "What makes flaw evidence reproducible?",
        optionsAr: [
          "لقطة شاشة وحدها بلا سياق",
          "هدف وإصدار وحساب وخطوات مرقمة وطلب محفوظ وتوقيت",
          "وصف عام من الذاكرة",
          "اسم الثغرة فقط",
        ],
        optionsEn: [
          "A screenshot alone without context",
          "Target, version, account, numbered steps, saved request, and timestamp",
          "A general description from memory",
          "The flaw name only",
        ],
        answer: 1,
        explanationAr:
          "غيرك يجب أن يعيد الخطوات نفسها ويصل للنتيجة نفسها دون حضورك.",
        explanationEn:
          "Someone else must repeat the same steps and reach the same result without you.",
      },
      {
        questionAr: "فرضية اختبرتها ولم تثبت. قيمتها المنهجية؟",
        questionEn:
          "A hypothesis you tested was not proven. Its methodological value?",
        optionsAr: [
          "وقت ضائع يُحذف من السجل",
          "دليل أن الهدف آمن تمامًا",
          "معلومة موثقة تستبعد سطحًا وتوجه الجلسة التالية",
          "سبب لتجربة أعنف فورًا",
        ],
        optionsEn: [
          "Wasted time to delete from the record",
          "Proof the target is completely safe",
          "Documented information ruling out a surface and guiding the next session",
          "A reason to try harsher immediately",
        ],
        answer: 2,
        explanationAr: "النفي الموثق جزء من الخريطة، ولا يعني أمانًا شاملًا.",
        explanationEn:
          "Documented refutation is part of the map and does not mean total safety.",
      },
    ],
  },
  {
    slug: "tooling-workstation",
    titleAr:
      "محطة أدوات الاختبار (Testing Workstation): بيئة نظيفة وأدوات موثوقة المصدر",
    titleEn:
      "The testing workstation: a clean environment and trustworthy tools",
    summaryAr:
      "نجهز جهاز الاختبار داخل المختبر: نظام Linux مخصص للعمل الأمني، أدوات أساسية من مصادر رسمية مع التحقق من البصمات (Checksums)، إدارة إصدارات وتحديثات منضبطة، فصل أدوات الاختبار عن عملك اليومي، وسجل أدوات يوثق ما تستخدمه ولماذا — لأن أداة مجهولة المصدر قد تكون هي الثغرة.",
    summaryEn:
      "We prepare the testing machine inside the lab: a Linux system dedicated to security work, core tools from official sources with checksum verification, disciplined version and update management, separation between testing tools and daily work, and a tool log documenting what you use and why—because an unknown-source tool may itself be the flaw.",
    duration: "60 دقيقة",
    source: "https://www.kali.org/docs/",
    prerequisitesAr: [
      "مختبر معزول وجهاز اختبار منفصل عن الأهداف.",
      "أساسيات Linux وسطر الأوامر وإدارة الحزم.",
      "كل أداة هنا للاستخدام داخل نطاقك المصرح فقط.",
    ],
    prerequisitesEn: [
      "An isolated lab and a testing machine separate from targets.",
      "Linux basics, the command line, and package management.",
      "Every tool here is for use inside your authorized scope only.",
    ],
    objectivesAr: [
      "اختيار بيئة اختبار مخصصة وفصلها عن العمل اليومي.",
      "تثبيت أدوات من مصادر رسمية والتحقق من بصماتها وتوقيعاتها.",
      "تصنيف الأدوات الأساسية بوظائفها: جرد وفحص ويب وشبكة وسجلات.",
      "إدارة التحديثات والإصدارات دون كسر قابلية إعادة الإنتاج.",
      "توثيق سجل أدوات يربط كل أداة بغرضها وحدود استخدامها.",
    ],
    objectivesEn: [
      "Choose a dedicated testing environment separated from daily work.",
      "Install tools from official sources and verify checksums and signatures.",
      "Classify core tools by function: inventory, web testing, network, and logs.",
      "Manage updates and versions without breaking reproducibility.",
      "Document a tool log tying each tool to its purpose and usage limits.",
    ],
    explanationAr: [
      "جهاز الاختبار المخصص (Dedicated Testing Machine) — افتراضيًا غالبًا — يفصل أدوات الأمن عن حياتك الرقمية: بريدك وملفاتك ومتصفحك اليومي خارج بيئة تتعامل مع أهداف ضعيفة وملفات مشبوهة الشكل. توزيعات متخصصة مثل Kali Linux تجمع أدوات معروفة جاهزة، وبديلها المشروع توزيعة عادية تثبت عليها ما تحتاجه فقط. الأهم من الاختيار: بيئة تعرف مكوناتها، تعيد بناءها من لقطة، ولا تحمل أسرارك الشخصية.",
      "مصدر الأداة جزء من أمنها: مستودعات التوزيعة الرسمية ومواقع المشاريع الأصلية أولًا، مع التحقق من البصمة (Checksum) أو التوقيع الرقمي عند التنزيل المباشر، ورفض نسخ «مفعّلة» أو مجمعة من منتديات مجهولة. تاريخ الأمن مليء بأدوات هجوم مزيفة تخترق من يشغّلها؛ المختبر الأخلاقي لا يبنى على برمجيات لا يعرف صاحبها.",
      "الأدوات الأساسية تصنف بوظيفة لا بشهرة: جرد شبكي وخدمات (Nmap)، اختبار ويب واعتراض طلبات داخل المختبر (Burp Suite أو OWASP ZAP)، التقاط وتحليل حركة (Wireshark وtcpdump)، فحص ثغرات وتكوين (أدوات الدرس المخصص)، وتحليل سجلات ونصوص (grep وawk وPython). إتقان أداة واحدة لكل وظيفة بعمق — خياراتها وحدودها ومخرجاتها — خير من عشر أدوات تلمسها سطحيًا، وكل أداة تُستخدم داخل النطاق المصرح فقط وبإعدادات لا تتجاوزه.",
      "التحديث منضبط لا عشوائي: حدّث جهاز الاختبار في نافذة مخصصة عبر NAT مؤقت ثم أغلقه، ووثّق إصدارات أدواتك قبل جلسات مهمة لأن مخرجات الأداة وسلوكها يتغيران بين الإصدارات، وخذ لقطة قبل تحديث كبير. سجل الأدوات (Tool Log) يربط كل أداة بمصدرها وإصدارها وغرضها وحدود استخدامها؛ بعد سنة ستعرف لماذا هذه الأداة هنا وبأي نسخة أنتجت دليلًا معينًا.",
    ],
    explanationEn: [
      "A dedicated testing machine—usually virtual—separates security tools from your digital life: your mail, files, and daily browser stay outside an environment handling weak targets and suspicious-looking files. Specialized distributions like Kali Linux bundle known tools ready-made; the legitimate alternative is an ordinary distribution where you install only what you need. More important than the choice: an environment whose components you know, rebuildable from a snapshot, carrying none of your personal secrets.",
      "A tool's source is part of its security: official distribution repositories and original project sites first, checksum or digital signature verification on direct downloads, and refusal of 'cracked' or forum-bundled copies from unknown sources. Security history is full of fake attack tools compromising whoever runs them; an ethical lab is not built on software whose owner you do not know.",
      "Core tools classify by function, not fame: network and service inventory (Nmap), web testing and in-lab request interception (Burp Suite or OWASP ZAP), traffic capture and analysis (Wireshark and tcpdump), vulnerability and configuration scanning (the dedicated lesson's tools), and log and text analysis (grep, awk, Python). Mastering one tool per function deeply—its options, limits, and outputs—beats ten touched superficially, and every tool is used only inside authorized scope with settings that never exceed it.",
      "Updating is disciplined, not random: update the testing machine in a dedicated window over temporary NAT then close it, document tool versions before important sessions because outputs and behavior change between releases, and snapshot before a major update. The tool log ties each tool to its source, version, purpose, and usage limits; a year later you will know why this tool is here and which version produced a given piece of evidence.",
    ],
    sections: [
      {
        title: {
          ar: "بيئة مخصصة منفصلة عن عملك اليومي",
          en: "A dedicated environment separate from daily work",
        },
        paragraphs: {
          ar: [
            "جهاز الاختبار الافتراضي لا يحتوي بريدًا شخصيًا ولا مفاتيح إنتاج ولا ملفات عمل؛ حساباته للمختبر فقط، ومجلداته منظمة: أدوات، أهداف، أدلة، ملاحظات. إن تلوثت البيئة أو شككت فيها، أعد بناءها من لقطة نظيفة دون خسارة شيء يهمك — هذا هو ثمن الفصل وفائدته معًا.",
            "المجلدات المشتركة بين المضيف وجهاز الاختبار قناة عبور: فعّلها عند الحاجة لنقل أدلة فقط، واجعلها للقراءة فقط حيث أمكن، وعطّلها أثناء التجارب. كل قناة راحة بين المختبر وحياتك الرقمية يجب أن تكون قرارًا واعيًا لا إعدادًا منسيًا.",
          ],
          en: [
            "The virtual testing machine holds no personal mail, production keys, or work files; its accounts are lab-only and folders organized: tools, targets, evidence, notes. If the environment is polluted or doubted, rebuild it from a clean snapshot losing nothing you care about—that is both the price and the benefit of separation.",
            "Shared folders between host and testing machine are a crossing channel: enable them only when needed to move evidence, make them read-only where possible, and disable during experiments. Every convenience channel between lab and your digital life must be a conscious decision, not a forgotten setting.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# انضباط مجلد آلة اختبار\nmkdir -p ~/lab/{tools,targets,evidence,notes}\nls ~/lab\necho "rule: no personal mail, no production keys, no daily files here"',
          explanation: {
            ar: "تنظيم مجلدات بسيط يفصل الأدوات عن الأدلة عن الملاحظات.",
            en: "Simple folder organization separating tools, evidence, and notes.",
          },
          expectedOutput: "evidence",
        },
        table: {
          title: {
            ar: "قرار: من أين تأتي الأداة وكيف تتحقق منها؟",
            en: "Decision: where does a tool come from and how do you verify it?",
          },
          headers: {
            ar: ["المصدر", "الحكم", "التحقق"],
            en: ["Source", "Verdict", "Verification"],
          },
          rows: [
            {
              cellsAr: [
                "مستودع التوزيعة الرسمي",
                "مقبول",
                "توقيع الحزم تلقائيًا",
              ],
              cellsEn: [
                "Official distribution repository",
                "Acceptable",
                "Package signatures automatically",
              ],
            },
            {
              cellsAr: [
                "موقع المشروع الأصلي",
                "مقبول مع تحقق",
                "بصمة أو توقيع منشور",
              ],
              cellsEn: [
                "Original project site",
                "Acceptable with verification",
                "Published checksum or signature",
              ],
            },
            {
              cellsAr: [
                "حزمة مجمعة من منتدى مجهول",
                "مرفوض",
                "لا مصدر موثوق للتحقق",
              ],
              cellsEn: [
                "Bundle from an unknown forum",
                "Rejected",
                "No trustworthy source to verify",
              ],
            },
            {
              cellsAr: [
                "نسخة «مفعّلة» من أداة مدفوعة",
                "مرفوض",
                "مصدر مجهول ومخالفة ترخيص",
              ],
              cellsEn: [
                "A 'cracked' copy of a paid tool",
                "Rejected",
                "Unknown source and license violation",
              ],
            },
            {
              cellsAr: [
                "سكربت من مستودع عام معروف",
                "مراجعة قبل التشغيل",
                "قراءة الكود وتثبيت إصدار",
              ],
              cellsEn: [
                "Script from a known public repository",
                "Review before running",
                "Read the code, pin a version",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: أداة الهجوم المزيفة تخترق مشغّلها",
            en: "Warning: a fake attack tool compromises its operator",
          },
          body: {
            ar: "من يشغّل برمجيات مجهولة المصدر بصلاحيات عالية يسلّم جهازه طوعًا.",
            en: "Whoever runs unknown-source software with high privileges hands over their machine voluntarily.",
          },
        },
      },
      {
        title: {
          ar: "أدوات أساسية بوظائفها وحدودها",
          en: "Core tools by function and limits",
        },
        paragraphs: {
          ar: [
            "لكل وظيفة أداة تتقنها: Nmap لجرد خدمات مختبرك وفهم بصماتها، وBurp أو ZAP لاعتراض طلبات متصفحك نحو هدفك المحلي وتعديلها داخل المختبر، وWireshark وtcpdump لرؤية الحركة كما تسافر، وأدوات نصوص وPython لتحليل السجلات وبناء فحوص صغيرة. العمق في أداة يعلّمك بروتوكولها؛ التشتت يعلّمك واجهات فقط.",
            "لكل أداة حدود أمان تضبطها قبل التشغيل: نطاق أهداف مكتوب داخل إعداداتها حيث تدعم ذلك، ومعدل طلبات معتدل لا يغرق الهدف، وسجل مخرجات محفوظ. أداة فحص بلا ضبط نطاق قد تتجاوز هدفك إلى جيرانه؛ الضبط قبل التشغيل جزء من قواعد الاشتباك لا خطوة اختيارية.",
          ],
          en: [
            "For each function one tool you master: Nmap to inventory your lab's services and understand their fingerprints, Burp or ZAP to intercept your browser's requests to your local target and modify them inside the lab, Wireshark and tcpdump to see traffic as it travels, and text tools plus Python to analyze logs and build small checks. Depth in a tool teaches you its protocol; scattering teaches only interfaces.",
            "Every tool has safety limits you set before running: a written target scope inside its settings where supported, a moderate request rate that does not flood the target, and saved output logs. A scanner without scope settings may wander beyond your target to its neighbors; configuring before running is part of the rules of engagement, not an optional step.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سجل أداة: اسم ومصدر وعنصر نسخة نائب وغرض وحد\ncat > ~/lab/notes/tool-log.txt <<'EOF'\nnmap      official repo   inventory lab services      scope: lab subnet only\nzap       official site   web testing local target    scope: local target only\nwireshark official repo   traffic analysis            lab interface only\npython3   official repo   log analysis, small checks  own files only\nEOF\ncat ~/lab/notes/tool-log.txt",
          explanation: {
            ar: "سجل أدوات يربط كل أداة بمصدرها وغرضها وحد استخدامها.",
            en: "A tool log tying each tool to source, purpose, and usage limit.",
          },
          expectedOutput: "nmap",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أتقن أداة لكل وظيفة قبل إضافة غيرها",
            en: "Tip: master one tool per function before adding another",
          },
          body: {
            ar: "معيار الإتقان: تشرح مخرجاتها وحدودها وتضبط نطاقها دون بحث.",
            en: "Mastery test: you explain its outputs and limits and set its scope without searching.",
          },
        },
      },
      {
        title: {
          ar: "التحديث المنضبط وقابلية إعادة الإنتاج",
          en: "Disciplined updating and reproducibility",
        },
        paragraphs: {
          ar: [
            "نافذة تحديث أسبوعية: فعّل NAT مؤقتًا، حدّث من المصادر الرسمية، أغلق NAT، وتحقق من العزل إن تغيرت الشبكة. قبل جلسة مهمة وثّق إصدارات الأدوات المستخدمة في ملاحظات الجلسة؛ اختلاف إصدار قد يفسر اختلاف نتيجة بين جلستين.",
            "لقطة قبل تحديث كبير تحميك من كسر بيئة تعمل؛ وتحديثات الأمان لا تؤجل بحجة الاستقرار إن كانت البيئة تخرج للإنترنت ولو مؤقتًا. التوازن: تحديث مجدول موثق قابل للتراجع، لا تجميد أبدي ولا تحديث عشوائي قبل جلسة.",
          ],
          en: [
            "A weekly update window: enable temporary NAT, update from official sources, close NAT, and re-verify isolation if networking changed. Before an important session document the versions of tools used in session notes; a version difference may explain differing results between sessions.",
            "A snapshot before a major update protects a working environment; security updates are not postponed for stability if the environment reaches the internet even temporarily. The balance: scheduled, documented, reversible updating—not eternal freezing and not random updating right before a session.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سجّل نسخ أدوات قبل جلسة مهمة\n{ date +%F; nmap --version | head -1; python3 --version; } >> ~/lab/notes/versions.txt\ntail -3 ~/lab/notes/versions.txt",
          explanation: {
            ar: "توثيق الإصدارات يجعل نتائج الجلسة قابلة للتفسير والمقارنة.",
            en: "Documenting versions makes session results interpretable and comparable.",
          },
          expectedOutput: "Python 3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التجميد الأبدي ليس استقرارًا",
            en: "Note: eternal freezing is not stability",
          },
          body: {
            ar: "بيئة لا تُحدّث تتراكم ثغراتها؛ حدّث بجدول ولقطة وتراجع ممكن.",
            en: "An unupdated environment accumulates flaws; update on schedule with snapshot and rollback.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: أدوات من مصادر مجهولة",
          en: "Mistake: tools from unknown sources",
        },
        body: {
          ar: "قد تكون الأداة نفسها هي البرمجية الخبيثة التي تخترق جهازك.",
          en: "The tool itself may be the malware compromising your machine.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط جهاز الاختبار بالعمل اليومي",
          en: "Mistake: mixing the testing machine with daily work",
        },
        body: {
          ar: "أسرارك الشخصية لا مكان لها في بيئة تتعامل مع أهداف ضعيفة.",
          en: "Your personal secrets have no place in an environment handling weak targets.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشغيل فاحص بلا ضبط نطاق",
          en: "Mistake: running a scanner without scope settings",
        },
        body: {
          ar: "قد يتجاوز الهدف إلى أنظمة مجاورة خارج إذنك.",
          en: "It may wander beyond the target to neighboring systems outside your permission.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ابنِ سجل أدوات مختبرك",
          en: "Exercise: build your lab tool log",
        },
        prompt: {
          ar: "اكتب سجلًا لأدواتك الحالية أو المخططة: الاسم والمصدر والإصدار والوظيفة وحد الاستخدام، واحذف أو استبدل أي أداة مجهولة المصدر.",
          en: "Write a log of your current or planned tools: name, source, version, function, and usage limit, and remove or replace any unknown-source tool.",
        },
        requirements: {
          ar: ["مصدر رسمي لكل أداة.", "حد استخدام مكتوب لكل أداة."],
          en: [
            "An official source per tool.",
            "A written usage limit per tool.",
          ],
        },
        hint: {
          ar: "إن لم تعرف مصدر أداة، فهي أول مرشحة للحذف.",
          en: "If you do not know a tool's source, it is the first candidate for removal.",
        },
        solution: {
          language: "python",
          code: 'tools = [\n ("nmap", "official repo", "inventory", "lab subnet only"),\n ("zap", "official site", "web testing", "local target only"),\n ("wireshark", "official repo", "traffic", "lab interface only"),\n]\nfor name, src, fn, limit in tools:\n    print(f"{name:10s} {src:15s} {fn:12s} limit: {limit}")',
          explanation: {
            ar: "سجل صريح يجعل بيئتك قابلة للمراجعة والبناء من جديد.",
            en: "An explicit log makes your environment auditable and rebuildable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحقق من بصمة ملف منزّل",
          en: "Exercise: verify a downloaded file's checksum",
        },
        prompt: {
          ar: "نزّل ملفًا من مصدر رسمي، احسب بصمته SHA-256، وقارنها بالمنشورة، ووثق النتيجة. جرّب أيضًا تعديل نسخة لترى اختلاف البصمة.",
          en: "Download a file from an official source, compute its SHA-256 checksum, compare with the published one, and document the result. Also modify a copy to see the checksum change.",
        },
        requirements: {
          ar: [
            "بصمة محسوبة ومقارنة موثقة.",
            "ملاحظة أثر تعديل بسيط على البصمة.",
          ],
          en: [
            "A computed checksum and documented comparison.",
            "A note on a small modification's effect on the checksum.",
          ],
        },
        hint: {
          ar: "البصمة المنشورة يجب أن تأتي من قناة المصدر الرسمية نفسها.",
          en: "The published checksum must come from the official source's own channel.",
        },
        solution: {
          language: "bash",
          code: 'echo "lab tool placeholder" > tool.bin\nsha256sum tool.bin\ncp tool.bin tool2.bin && echo "x" >> tool2.bin\nsha256sum tool2.bin\necho "one byte changed -> completely different checksum"',
          explanation: {
            ar: "البصمة تكشف أي تعديل مهما صغر قبل أن تشغّل الملف.",
            en: "The checksum reveals any modification, however small, before you run the file.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جهاز اختبار مخصص منفصل عن حياتك الرقمية وأسرارك.",
      "الأدوات من مصادر رسمية مع تحقق بصمة أو توقيع دائمًا.",
      "أداة متقنة لكل وظيفة خير من تشتت سطحي.",
      "ضبط نطاق الأداة قبل تشغيلها جزء من قواعد الاشتباك.",
      "تحديث مجدول موثق بلقطة وإصدارات مسجلة قبل الجلسات المهمة.",
    ],
    takeawaysEn: [
      "A dedicated testing machine separate from your digital life and secrets.",
      "Tools from official sources, always with checksum or signature verification.",
      "One mastered tool per function beats superficial scattering.",
      "Setting a tool's scope before running it is part of the rules of engagement.",
      "Scheduled documented updates with snapshots and versions recorded before important sessions.",
    ],
    glossary: [
      {
        term: "البصمة الرقمية (Checksum)",
        definition: {
          ar: "قيمة تجزئة تكشف أي تعديل في ملف منزّل.",
          en: "A hash value revealing any modification in a downloaded file.",
        },
      },
      {
        term: "جهاز الاختبار (Testing Machine)",
        definition: {
          ar: "بيئة مخصصة لأدوات الأمن منفصلة عن العمل اليومي.",
          en: "An environment dedicated to security tools, separate from daily work.",
        },
      },
      {
        term: "سجل الأدوات (Tool Log)",
        definition: {
          ar: "توثيق مصدر كل أداة وإصدارها وغرضها وحدودها.",
          en: "Documentation of each tool's source, version, purpose, and limits.",
        },
      },
      {
        term: "ضبط النطاق (Scope Setting)",
        definition: {
          ar: "تقييد الأداة بأهداف مصرحة داخل إعداداتها.",
          en: "Restricting a tool to authorized targets in its settings.",
        },
      },
      {
        term: "قابلية إعادة الإنتاج (Reproducibility)",
        definition: {
          ar: "قدرة غيرك على تكرار نتيجتك بنفس البيئة والإصدارات.",
          en: "Others' ability to repeat your result with the same environment and versions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة مصدر أداة\ntools = [("nmap", "official"), ("mystery-hack-pack", "unknown"), ("zap", "official")]\nfor name, source in tools:\n    print(name, "OK" if source == "official" else "REMOVE: unknown source")',
    quiz: [
      {
        questionAr: "وجدت حزمة أدوات «احترافية مفعّلة» في منتدى مجهول. الحكم؟",
        questionEn:
          "You found a 'professional cracked' tool bundle on an unknown forum. Verdict?",
        optionsAr: [
          "رفضها؛ مصدر مجهول قد يخترق جهازك ومخالفة ترخيص",
          "تجربتها في جهاز الاختبار فهو معزول",
          "تشغيلها بصلاحيات منخفضة يكفي",
          "فحصها بمضاد فيروسات ثم قبولها دائمًا",
        ],
        optionsEn: [
          "Reject it; unknown source may compromise your machine and violates licensing",
          "Try it on the testing machine since it is isolated",
          "Running with low privileges suffices",
          "Scan with antivirus then always accept",
        ],
        answer: 0,
        explanationAr:
          "الأداة المجهولة قد تكون هي الخطر، والعزل لا يبرر برمجيات لا تعرف صاحبها.",
        explanationEn:
          "An unknown tool may itself be the danger; isolation does not justify software whose owner you do not know.",
      },
      {
        questionAr: "لماذا يفصل جهاز الاختبار عن بريدك وملفاتك اليومية؟",
        questionEn:
          "Why separate the testing machine from your daily mail and files?",
        optionsAr: [
          "لأن الأدوات لا تعمل مع البريد",
          "لحماية أسرارك من بيئة تتعامل مع أهداف ضعيفة وملفات مشبوهة",
          "لزيادة سرعة الجهاز فقط",
          "لأن الفصل شرط قانوني دائمًا",
        ],
        optionsEn: [
          "Because tools do not work with mail",
          "To protect your secrets from an environment handling weak targets and suspicious files",
          "Only to speed up the machine",
          "Because separation is always a legal requirement",
        ],
        answer: 1,
        explanationAr:
          "الفصل يجعل تلوث بيئة الاختبار حدثًا رخيصًا يعاد بناؤه بلا خسارة شخصية.",
        explanationEn:
          "Separation makes testing-environment pollution a cheap event rebuilt with no personal loss.",
      },
      {
        questionAr: "قبل تشغيل فاحص على هدفك المحلي، أهم ضبط؟",
        questionEn:
          "Before running a scanner on your local target, the most important setting?",
        optionsAr: [
          "أقصى سرعة ممكنة",
          "فحص كل الشبكات المجاورة للاكتمال",
          "تقييد نطاقه بهدفك المصرح ومعدل طلبات معتدل",
          "تعطيل سجل المخرجات",
        ],
        optionsEn: [
          "Maximum possible speed",
          "Scanning all neighboring networks for completeness",
          "Restricting its scope to your authorized target with a moderate request rate",
          "Disabling output logging",
        ],
        answer: 2,
        explanationAr:
          "ضبط النطاق يمنع تجاوز الأداة لحدود إذنك إلى جيران الهدف.",
        explanationEn:
          "Scope settings prevent the tool crossing your permission boundary to the target's neighbors.",
      },
      {
        questionAr:
          "اختلفت نتيجة فحص بين جلستين على الهدف نفسه. أول ما تراجعه؟",
        questionEn:
          "A scan result differed between two sessions on the same target. First thing to review?",
        optionsAr: [
          "مزاج الشبكة",
          "حجم شاشة الجهاز",
          "ترتيب المجلدات",
          "إصدارات الأدوات والهدف الموثقة في ملاحظات الجلستين",
        ],
        optionsEn: [
          "The network's mood",
          "Screen size",
          "Folder order",
          "Documented tool and target versions in both sessions' notes",
        ],
        answer: 3,
        explanationAr:
          "تغير الإصدار يغير السلوك والمخرجات؛ التوثيق يجعل الاختلاف قابلًا للتفسير.",
        explanationEn:
          "Version changes alter behavior and output; documentation makes differences interpretable.",
      },
    ],
  },
  {
    slug: "traffic-observation-proxy",
    titleAr:
      "مراقبة الحركة والوكيل (Traffic Observation & Proxy): رؤية الطلبات كما تسافر",
    titleEn: "Traffic observation and proxy: seeing requests as they travel",
    summaryAr:
      "نرى الشبكة بعين المدافع: التقاط حزم (Packet Capture) بـtcpdump وWireshark على واجهة المختبر، وكيل اعتراض (Intercepting Proxy) بين متصفحك وهدفك المحلي لقراءة طلبات HTTP وتعديلها داخل المختبر، وفهم ما يكشفه النص الصريح وما يحميه TLS، وحدود أخلاقية صارمة: حركة مختبرك فقط.",
    summaryEn:
      "We see the network with a defender's eye: packet capture with tcpdump and Wireshark on the lab interface, an intercepting proxy between your browser and local target to read and modify HTTP requests inside the lab, understanding what plaintext reveals and what TLS protects, under strict ethical limits: your lab traffic only.",
    duration: "65 دقيقة",
    source: "https://www.wireshark.org/docs/",
    prerequisitesAr: [
      "مختبر معزول وهدف ويب محلي ومتصفح على جهاز الاختبار.",
      "أساسيات HTTP: طلب واستجابة وترويسات وكوكيز.",
      "الالتقاط والاعتراض على حركة مختبرك وأجهزتك فقط، لا حركة أي شخص آخر.",
    ],
    prerequisitesEn: [
      "An isolated lab, local web target, and a browser on the testing machine.",
      "HTTP basics: request, response, headers, and cookies.",
      "Capture and interception on your lab and devices' traffic only, never anyone else's.",
    ],
    objectivesAr: [
      "التقاط حركة واجهة المختبر وقراءتها بمرشحات أساسية.",
      "تمييز ما يظهر في النص الصريح وما يخفيه TLS.",
      "استخدام وكيل اعتراض بين متصفحك وهدفك المحلي لقراءة الطلبات وتعديلها.",
      "تتبع جلسة HTTP كاملة من الطلب إلى الاستجابة وسجل الخادم.",
      "الالتزام بحدود أخلاقية: حركة أجهزتك ومختبرك فقط.",
    ],
    objectivesEn: [
      "Capture lab-interface traffic and read it with basic filters.",
      "Distinguish what plaintext shows from what TLS hides.",
      "Use an intercepting proxy between your browser and local target to read and modify requests.",
      "Trace a complete HTTP session from request to response and server log.",
      "Hold ethical limits: traffic of your devices and lab only.",
    ],
    explanationAr: [
      "التقاط الحزم (Packet Capture) يريك الشبكة كما هي لا كما تظنها: عناوين ومنافذ وبروتوكولات وتوقيت وأحجام، ونص صريح حيث لا تشفير. على واجهة مختبرك المعزولة تلتقط بـtcpdump ملفًا ثم تحلله بـWireshark بمرشحات (Filters) تضيق الرؤية: بروتوكول معين، منفذ معين، محادثة بين جهازين. مهارة القراءة هذه أساس تشخيص الشبكات وكشف التسرب وفهم ما ترسله تطبيقاتك فعلًا.",
      "TLS يغير ما تراه جذريًا: محتوى الطلبات والاستجابات مشفر، ويبقى ظاهرًا عادة عناوين الطرفين والتوقيت والأحجام واسم النطاق في كثير من الإعدادات. الدرس الدفاعي مزدوج: النص الصريح (HTTP بلا TLS) يكشف كل شيء لأي مراقب على الطريق، والتشفير يحمي المحتوى لكنه لا يخفي وجود الاتصال ولا يصلح ثغرة في التطبيق نفسه. في مختبرك قارن الالتقاطين على الهدف نفسه لترى الفرق بعينك.",
      "وكيل الاعتراض (Intercepting Proxy) مثل OWASP ZAP أو Burp يقف بين متصفحك وهدفك المحلي بموافقتك وإعدادك: يقرأ كل طلب واستجابة، ويتيح إيقاف طلب وتعديله قبل إرساله — تغيير بارامتر أو ترويسة أو كوكي — لاختبار كيف يتحقق الخادم. هذه هي الطريقة العملية لاختبار حدود الثقة: ما يرسله المتصفح «عادة» ليس ما يقبله الخادم «فقط»، والفرق بينهما سطح ثغرات كامل تدرسه داخل مختبرك.",
      "الحد الأخلاقي هنا حاد وواضح: تلتقط حركة أجهزتك ومختبرك، وتعترض متصفحك أنت نحو هدفك أنت. التقاط حركة شبكة لا تملكها أو اعتراض اتصالات أشخاص آخرين انتهاك خصوصية وقانون مهما كانت الأداة سهلة. حتى داخل مختبرك، عامل ملفات الالتقاط كأدلة حساسة: قد تحتوي رموز جلسات اختبار وكلمات مرور وهمية، فاحفظها في مجلد الأدلة واحذفها عند انتهاء الحاجة.",
    ],
    explanationEn: [
      "Packet capture shows the network as it is, not as you imagine: addresses, ports, protocols, timing, sizes, and plaintext where unencrypted. On your isolated lab interface you capture a file with tcpdump, then analyze it in Wireshark with filters narrowing the view: a protocol, a port, a conversation between two machines. This reading skill underlies network diagnosis, leak detection, and understanding what your applications actually send.",
      "TLS radically changes what you see: request and response content is encrypted, while endpoint addresses, timing, sizes, and often the domain name remain visible. The defensive lesson is double: plaintext (HTTP without TLS) reveals everything to any observer on the path, and encryption protects content but neither hides the connection's existence nor fixes a flaw in the application itself. In your lab, compare both captures on the same target to see the difference with your own eyes.",
      "An intercepting proxy such as OWASP ZAP or Burp stands between your browser and local target with your consent and configuration: it reads every request and response and lets you pause and modify a request before sending—changing a parameter, header, or cookie—to test how the server verifies. This is the practical way to test trust boundaries: what the browser 'usually' sends is not what the server 'only' accepts, and the gap between them is a whole flaw surface you study inside your lab.",
      "The ethical boundary here is sharp and clear: you capture traffic of your devices and lab, and intercept your own browser toward your own target. Capturing a network you do not own or intercepting other people's communications violates privacy and law however easy the tool makes it. Even inside your lab, treat capture files as sensitive evidence: they may contain test session tokens and synthetic passwords, so keep them in the evidence folder and delete when no longer needed.",
    ],
    sections: [
      {
        title: {
          ar: "التقاط حركة المختبر وقراءتها بمرشحات",
          en: "Capturing lab traffic and reading it with filters",
        },
        paragraphs: {
          ar: [
            "ابدأ بسؤال محدد قبل الالتقاط: هل يخرج هدفي للإنترنت؟ ما الخدمات التي يتحدث معها؟ أين يذهب طلب تسجيل الدخول؟ الالتقاط بلا سؤال ينتج ملفًا ضخمًا بلا إجابة. حدد الواجهة (واجهة المختبر)، والمدة، ومرشح الالتقاط، ثم حلل بمرشحات عرض تضيق تدريجيًا.",
            "اقرأ المحادثة لا الحزم المفردة: تتبع تدفق TCP واحدًا من المصافحة إلى الإغلاق، ولاحظ من بدأ، وماذا أُرسل، وكيف رد الطرف الآخر، وأين التأخير أو إعادة الإرسال. Wireshark يرسم هذا التتبع بضغطة، وفهمك للبروتوكول يحوّله إلى قصة.",
          ],
          en: [
            "Start with a specific question before capturing: does my target reach the internet? Which services does it talk to? Where does the login request go? Capture without a question produces a huge file with no answer. Set the interface (the lab interface), duration, and capture filter, then analyze with display filters narrowing gradually.",
            "Read the conversation, not individual packets: follow one TCP stream from handshake to close, noting who started, what was sent, how the other side replied, and where delay or retransmission occurs. Wireshark draws this follow in a click; your protocol understanding turns it into a story.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# التقط على واجهة مختبر فقط، قصير ومرشح (كيّف اسم واجهة)\n# sudo tcpdump -i vboxnet0 -w evidence/lab-capture.pcap \'host 192.168.56.10\'\necho "capture plan: interface=lab-only host=192.168.56.10 duration=60s"\necho "then analyze: wireshark evidence/lab-capture.pcap"\necho "display filters: http | tcp.port==3000 | ip.addr==192.168.56.10"',
          explanation: {
            ar: "خطة التقاط بسؤال وواجهة ومرشح قبل أي تنفيذ.",
            en: "A capture plan with question, interface, and filter before any execution.",
          },
          expectedOutput: "capture plan",
        },
        table: {
          title: {
            ar: "قرار: ماذا ترى في كل حالة؟",
            en: "Decision: what do you see in each case?",
          },
          headers: {
            ar: ["الحالة", "يظهر للمراقب", "يختفي"],
            en: ["Case", "Visible to observer", "Hidden"],
          },
          rows: [
            {
              cellsAr: [
                "HTTP نص صريح",
                "المسار والترويسات والمحتوى كاملًا",
                "لا شيء تقريبًا",
              ],
              cellsEn: [
                "Plaintext HTTP",
                "Path, headers, full content",
                "Almost nothing",
              ],
            },
            {
              cellsAr: [
                "HTTPS مع TLS",
                "العناوين والتوقيت والأحجام وغالبًا النطاق",
                "المحتوى والمسار والترويسات",
              ],
              cellsEn: [
                "HTTPS with TLS",
                "Addresses, timing, sizes, usually domain",
                "Content, path, headers",
              ],
            },
            {
              cellsAr: [
                "وكيل اعتراض على متصفحك",
                "طلباتك كاملة قبل التشفير",
                "لا شيء من جلستك أنت",
              ],
              cellsEn: [
                "Intercepting proxy on your browser",
                "Your full requests before encryption",
                "Nothing of your own session",
              ],
            },
            {
              cellsAr: [
                "سجل خادم هدفك",
                "ما وصل الخادم ومتى وبأي نتيجة",
                "ما حدث قبل الوصول",
              ],
              cellsEn: [
                "Your target's server log",
                "What reached the server, when, with what result",
                "What happened before arrival",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: حركة غيرك ليست مادة تعلم",
            en: "Warning: other people's traffic is not learning material",
          },
          body: {
            ar: "التقط واعترض على أجهزتك ومختبرك فقط؛ سهولة الأداة لا تصنع إذنًا.",
            en: "Capture and intercept only on your devices and lab; tool ease creates no permission.",
          },
        },
      },
      {
        title: {
          ar: "وكيل الاعتراض: تعديل طلبك نحو هدفك المحلي",
          en: "Intercepting proxy: modifying your request to your local target",
        },
        paragraphs: {
          ar: [
            "هيئ متصفح جهاز الاختبار ليمر عبر الوكيل المحلي، وثبّت شهادة الوكيل في متصفح الاختبار فقط إن احتجت HTTPS داخل المختبر، وحدد نطاق الوكيل بهدفك المحلي حتى لا يعترض تصفحًا آخر. ثم تصفح الهدف كالمستخدم، وراقب تاريخ الطلبات، واختر طلبًا واحدًا لتعديله: بارامتر معرف، أو حقل مخفي، أو ترويسة، وراقب رد الخادم.",
            "كل تعديل فرضية: إن قبل الخادم معرفًا لغيرك فالتفويض غائب، وإن قبل حقل دور إضافيًا فالتعيين الجماعي حاضر، وإن قبل سعرًا معدّلًا فمنطق الأعمال يثق بالعميل. وثّق الطلب الأصلي والمعدّل والردين؛ المقارنة هي الدليل.",
          ],
          en: [
            "Configure the testing machine's browser through the local proxy, install the proxy certificate in the test browser only if you need HTTPS inside the lab, and scope the proxy to your local target so it intercepts no other browsing. Then browse the target as a user, watch request history, and pick one request to modify: an ID parameter, a hidden field, or a header, and observe the server's reply.",
            "Every modification is a hypothesis: if the server accepts another's ID, authorization is absent; if it accepts an extra role field, mass assignment is present; if it accepts a modified price, business logic trusts the client. Document original and modified requests and both responses; the comparison is the evidence.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة انضباط جلسة وكيل\ncat <<'EOF'\n[ ] proxy scope set to local target only\n[ ] test browser only, certificate only in test browser\n[ ] original request saved before modification\n[ ] one change per test, response recorded\n[ ] finding written in defensive language: fix + retest\nEOF",
          explanation: {
            ar: "انضباط جلسة وكيل يجعل كل تعديل تجربة قابلة للتفسير.",
            en: "Proxy session discipline making every modification an interpretable experiment.",
          },
          expectedOutput: "[ ] proxy scope",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تغيير واحد في كل تجربة",
            en: "Tip: one change per experiment",
          },
          body: {
            ar: "تعديلان معًا يجعلان سبب الرد غامضًا؛ عزل المتغيرات عادة علمية وأمنية.",
            en: "Two modifications together obscure the response's cause; isolating variables is a scientific and security habit.",
          },
        },
      },
      {
        title: {
          ar: "تتبع جلسة كاملة: متصفح ووكيل وخادم وسجل",
          en: "Tracing a full session: browser, proxy, server, log",
        },
        paragraphs: {
          ar: [
            "اجمع الصور الثلاث للجلسة نفسها: ما أرسله المتصفح (تاريخ الوكيل)، وما سافر على الشبكة (الالتقاط)، وما سجله الخادم (سجلات الهدف). اختلاف الصور يكشف الحقيقة: طلب لم يصل، أو وصل معدّلًا، أو سُجل بلا أثر. المدافع الذي يقرأ الصور الثلاث يشخص الحوادث بثقة.",
            "زامن الساعات بين أجهزة المختبر حتى تتطابق الطوابع الزمنية عبر الصور؛ اختلاف دقائق بين جهازين يحوّل تتبعًا بسيطًا إلى لغز. في المختبر الافتراضي فعّل مزامنة وقت المضيف وتحقق منها قبل جلسات التتبع.",
          ],
          en: [
            "Collect three pictures of the same session: what the browser sent (proxy history), what traveled the network (capture), and what the server recorded (target logs). Differences between pictures reveal truth: a request that never arrived, arrived modified, or was logged without effect. A defender reading all three diagnoses incidents with confidence.",
            "Synchronize clocks across lab machines so timestamps align across pictures; minutes of drift between two machines turns simple tracing into a puzzle. In a virtual lab enable host time synchronization and verify it before tracing sessions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# اربط ثلاثة عروض لطلب واحد بطابع زمني\nviews = [\n ("proxy",   "10:02:11", "POST /login user-a"),\n ("capture", "10:02:11", "TCP 192.168.56.5 -> 192.168.56.10:3000"),\n ("server",  "10:02:12", "200 login ok user-a"),\n]\nfor src, ts, what in views:\n    print(f"{ts} {src:8s} {what}")\nprint("same second across views: session traced end to end")',
          explanation: {
            ar: "ربط الصور الثلاث بطابع زمني واحد يثبت رحلة الطلب كاملة.",
            en: "Linking the three views by one timestamp proves the request's full journey.",
          },
          expectedOutput: "10:02:11 proxy    POST /login user-a\n10:02:11 capture  TCP 192.168.56.5 -> 192.168.56.10:3000\n10:02:12 server   200 login ok user-a\nsame second across views: session traced end to end",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ملفات الالتقاط أدلة حساسة",
            en: "Note: capture files are sensitive evidence",
          },
          body: {
            ar: "احفظها في مجلد الأدلة واحذفها عند انتهاء الحاجة، حتى لو كانت بياناتها وهمية.",
            en: "Keep them in the evidence folder and delete when done, even if their data is synthetic.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: التقاط حركة شبكة لا تملكها",
          en: "Mistake: capturing traffic on a network you do not own",
        },
        body: {
          ar: "انتهاك خصوصية وقانون مهما كانت نية التعلم.",
          en: "A privacy and legal violation whatever the learning intent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وكيل بلا ضبط نطاق يعترض كل تصفحك",
          en: "Mistake: an unscoped proxy intercepting all your browsing",
        },
        body: {
          ar: "حدد نطاق الوكيل بهدفك المحلي ومتصفح الاختبار فقط.",
          en: "Scope the proxy to your local target and test browser only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديلات متعددة في طلب واحد",
          en: "Mistake: multiple modifications in one request",
        },
        body: {
          ar: "يستحيل عزو الرد لسبب واحد؛ غيّر متغيرًا واحدًا كل مرة.",
          en: "Attributing the response to one cause becomes impossible; change one variable at a time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قارن HTTP وHTTPS في الالتقاط",
          en: "Exercise: compare HTTP and HTTPS in a capture",
        },
        prompt: {
          ar: "على هدفك المحلي التقط جلسة HTTP ثم جلسة HTTPS إن توفرت، وقارن ما يظهر في كل منهما: مسار وترويسات ومحتوى مقابل عناوين وتوقيت وأحجام.",
          en: "On your local target capture an HTTP session then an HTTPS one if available, and compare what appears in each: path, headers, and content versus addresses, timing, and sizes.",
        },
        requirements: {
          ar: [
            "قائمة ظاهرات ومخفيات لكل حالة.",
            "استنتاج دفاعي عن النص الصريح.",
          ],
          en: [
            "A visible/hidden list per case.",
            "A defensive conclusion about plaintext.",
          ],
        },
        hint: {
          ar: "ابحث في الالتقاط عن كلمة مرور حساب الاختبار الوهمية.",
          en: "Search the capture for the synthetic test account's password.",
        },
        solution: {
          language: "bash",
          code: "cat > capture-compare.txt <<'EOF'\nHTTP : path, headers, cookies, body all visible in capture\nHTTPS: endpoints, timing, sizes visible; content encrypted\nConclusion: plaintext exposes everything to any observer on path\nEOF\ncat capture-compare.txt",
          explanation: {
            ar: "المقارنة العملية تثبت قيمة TLS أكثر من أي وصف نظري.",
            en: "Practical comparison proves TLS value better than any theoretical description.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرضية وكيل واحدة موثقة",
          en: "Exercise: one documented proxy hypothesis",
        },
        prompt: {
          ar: "اختر طلبًا في هدفك المحلي، عدّل متغيرًا واحدًا عبر الوكيل، ووثق الأصلي والمعدّل والردين وحكمك الدفاعي والإصلاح المقترح.",
          en: "Pick a request in your local target, modify one variable via the proxy, and document original, modified, both responses, your defensive verdict, and proposed fix.",
        },
        requirements: {
          ar: ["متغير واحد معدّل فقط.", "حكم وإصلاح بلغة دفاعية."],
          en: [
            "Only one variable modified.",
            "Verdict and fix in defensive language.",
          ],
        },
        hint: {
          ar: "ابدأ بمعرف كائن أو حقل مخفي؛ نتائجهما أوضح للمبتدئ.",
          en: "Start with an object ID or hidden field; their results are clearest for beginners.",
        },
        solution: {
          language: "python",
          code: 'test = {"request": "GET /notes/12 (own)", "modified": "GET /notes/13 (other user)",\n        "response_original": "200 own note", "response_modified": "200 other note",\n        "verdict": "missing per-object authorization", "fix": "server-side ownership check"}\nfor k, v in test.items():\n    print(f"{k}: {v}")',
          explanation: {
            ar: "تجربة واحدة نظيفة تعلّم حدود الثقة عمليًا.",
            en: "One clean experiment teaches trust boundaries practically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الالتقاط بسؤال وواجهة مختبر ومرشح، لا بلا خطة.",
      "النص الصريح يكشف كل شيء وTLS يحمي المحتوى لا وجود الاتصال.",
      "الوكيل بين متصفحك وهدفك المحلي يختبر حدود الثقة عمليًا.",
      "تغيير واحد كل تجربة ومقارنة موثقة بين الأصلي والمعدّل.",
      "حركة أجهزتك ومختبرك فقط، وملفات الالتقاط أدلة حساسة تحفظ وتحذف.",
    ],
    takeawaysEn: [
      "Capture with a question, lab interface, and filter—never without a plan.",
      "Plaintext reveals everything; TLS protects content, not the connection's existence.",
      "A proxy between your browser and local target tests trust boundaries practically.",
      "One change per experiment and a documented original-versus-modified comparison.",
      "Your devices' and lab's traffic only; capture files are sensitive evidence to guard and delete.",
    ],
    glossary: [
      {
        term: "التقاط الحزم (Packet Capture)",
        definition: {
          ar: "تسجيل حركة الشبكة لتحليلها لاحقًا بأدوات مثل Wireshark.",
          en: "Recording network traffic for later analysis with tools like Wireshark.",
        },
      },
      {
        term: "وكيل الاعتراض (Intercepting Proxy)",
        definition: {
          ar: "وسيط بموافقتك يقرأ طلبات متصفحك ويعدّلها نحو هدفك المحلي.",
          en: "A consent-based intermediary reading and modifying your browser requests to your local target.",
        },
      },
      {
        term: "النص الصريح (Plaintext)",
        definition: {
          ar: "بيانات غير مشفرة يقرؤها أي مراقب على الطريق.",
          en: "Unencrypted data readable by any observer on the path.",
        },
      },
      {
        term: "مرشح العرض (Display Filter)",
        definition: {
          ar: "قاعدة تضييق رؤية الالتقاط لبروتوكول أو منفذ أو محادثة.",
          en: "A rule narrowing capture view to a protocol, port, or conversation.",
        },
      },
      {
        term: "تتبع التدفق (Stream Follow)",
        definition: {
          ar: "قراءة محادثة واحدة من المصافحة إلى الإغلاق.",
          en: "Reading one conversation from handshake to close.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ما يراه مراقب: نص عادي مقابل TLS (مفاهيمي)\nviews = {"HTTP": ["path", "headers", "cookies", "body"],\n         "HTTPS": ["endpoints", "timing", "sizes"]}\nfor proto, visible in views.items():\n    print(proto, "visible:", ", ".join(visible))',
    quiz: [
      {
        questionAr: "زميل يعرض عليك التقاط حركة شبكة مقهى «لنتعلم». الحكم؟",
        questionEn:
          "A colleague suggests capturing a café network's traffic 'to learn'. Verdict?",
        optionsAr: [
          "قبول إن لم تقرأ المحتوى",
          "رفض؛ حركة أشخاص آخرين ليست مادة تعلم ولا إذن لك بها",
          "قبول على شبكة عامة",
          "قبول بمرشح يخفي الأسماء",
        ],
        optionsEn: [
          "Accept if you do not read content",
          "Refuse; other people's traffic is not learning material and you have no permission",
          "Accept on a public network",
          "Accept with a filter hiding names",
        ],
        answer: 1,
        explanationAr:
          "الالتقاط المشروع على أجهزتك ومختبرك فقط مهما سهلت الأداة.",
        explanationEn:
          "Legitimate capture is on your devices and lab only, however easy the tool.",
      },
      {
        questionAr: "في التقاط HTTPS على هدفك، ماذا يبقى ظاهرًا عادة؟",
        questionEn:
          "In an HTTPS capture of your target, what usually remains visible?",
        optionsAr: [
          "المسار الكامل والترويسات",
          "كلمات المرور في الجسم",
          "عناوين الطرفين والتوقيت والأحجام وغالبًا اسم النطاق",
          "الكوكيز كاملة",
        ],
        optionsEn: [
          "Full path and headers",
          "Passwords in the body",
          "Endpoint addresses, timing, sizes, and usually the domain name",
          "Complete cookies",
        ],
        answer: 2,
        explanationAr:
          "TLS يشفر المحتوى ويبقي بيانات الاتصال الوصفية ظاهرة غالبًا.",
        explanationEn:
          "TLS encrypts content while connection metadata usually remains visible.",
      },
      {
        questionAr:
          "عدّلت عبر الوكيل معرف كائن فظهرت بيانات مستخدم اختبار آخر. الاستنتاج الدفاعي؟",
        questionEn:
          "Via the proxy you modified an object ID and another test user's data appeared. Defensive conclusion?",
        optionsAr: [
          "المتصفح أخطأ في الإرسال",
          "الوكيل هو الثغرة ويجب حذفه",
          "إخفاء المعرفات في الواجهة يكفي",
          "غياب تفويض لكل كائن على الخادم؛ الإصلاح فحص ملكية خادمي",
        ],
        optionsEn: [
          "The browser sent wrongly",
          "The proxy is the flaw and must be deleted",
          "Hiding IDs in the UI suffices",
          "Missing per-object authorization on the server; fix is a server-side ownership check",
        ],
        answer: 3,
        explanationAr:
          "الخادم قبل طلبًا معدّلًا دون فحص ملكية؛ الواجهة ليست ضابطًا.",
        explanationEn:
          "The server accepted a modified request without ownership check; the UI is not a control.",
      },
      {
        questionAr: "لماذا تغيير واحد فقط في كل تجربة وكيل؟",
        questionEn: "Why only one change per proxy experiment?",
        optionsAr: [
          "لعزو رد الخادم لسبب واحد بوضوح قابل للتوثيق",
          "لأن الوكيل يمنع تغييرين",
          "لتوفير الوقت دائمًا",
          "لأن الخادم يرفض التغييرات المتعددة",
        ],
        optionsEn: [
          "To attribute the server response to one cause clearly and documentably",
          "Because the proxy forbids two changes",
          "To always save time",
          "Because servers reject multiple changes",
        ],
        answer: 0,
        explanationAr:
          "عزل المتغيرات يجعل التجربة قابلة للتفسير وإعادة الإنتاج.",
        explanationEn:
          "Isolating variables makes the experiment interpretable and reproducible.",
      },
    ],
  },
];
