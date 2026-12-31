import type { CourseLesson } from "@/data/course-types";

export const digitalForensicsUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "forensic-lab-setup-tools-documentation",
    titleAr: "بناء مختبر جنائي آمن (Forensic Lab) والأدوات والتوثيق",
    titleEn: "Building a Safe Forensic Lab: Tools and Documentation",
    summaryAr:
      "مختبرك الجنائي ليس غرفة فاخرة بل انضباط: محطة تحليل نظيفة، أجهزة افتراضية معزولة، أدوات موثقة الإصدارات، وملف قضية منظم. تتعرف على FTK Imager وAutopsy وKAPE وأدوات Eric Zimmerman، وتبني هيكل مجلدات قضية وقالب ملاحظات.",
    summaryEn:
      "Your forensic lab is discipline, not a fancy room: a clean analysis workstation, isolated virtual machines, version-documented tools, and an organized case file. Meet FTK Imager, Autopsy, KAPE, and Eric Zimmerman tools, and build a case folder structure and notes template.",
    duration: "70 دقيقة",
    source: "https://www.autopsy.com/",
    prerequisitesAr: [
      "الدرسان السابقان: القانون والحيازة، وأنواع الأدلة والتطاير.",
      "قدرة على إنشاء مجلدات وتشغيل طرفية؛ الباقي من الصفر.",
    ],
    prerequisitesEn: [
      "Previous lessons: law and custody, evidence types and volatility.",
      "Ability to create folders and use a terminal; the rest from zero.",
    ],
    objectivesAr: [
      "تصميم محطة تحليل: نظام نظيف، تخزين سريع، نسخ احتياطي، عزل شبكة.",
      "اختيار الأداة المناسبة: FTK Imager للتصوير، Autopsy للتحليل، KAPE للفرز السريع.",
      "توثيق كل أداة: الاسم والإصدار والمصدر والبصمة وتاريخ التحقق.",
      "بناء هيكل مجلدات قضية وقالب ملاحظات قابل لإعادة الإنتاج.",
      "حماية المختبر: تشفير التخزين، صلاحيات، وعدم خلط القضايا.",
    ],
    objectivesEn: [
      "Design an analysis workstation: clean OS, fast storage, backup, network isolation.",
      "Pick the right tool: FTK Imager to image, Autopsy to analyze, KAPE for fast triage.",
      "Document every tool: name, version, source, hash, verification date.",
      "Build a case folder structure and reproducible notes template.",
      "Protect the lab: encrypted storage, permissions, no case mixing.",
    ],
    explanationAr: [
      "المحطة الجنائية (Forensic Workstation) حاسوب مخصص للتحليل لا للاستخدام اليومي: نظام تشغيل نظيف محدث، ذاكرة وتخزين سريعان لأن صور الأقراص ضخمة، وشاشة مريحة لساعات القراءة. الأهم من العتاد الانضباط: لا تفتح بريدك الشخصي عليها، ولا تخلط قضيتين في مجلد واحد، ولا تثبت أداة من مصدر مجهول. الأجهزة الافتراضية (Virtual Machines: حواسيب داخل حاسوبك) تتيح بيئات Windows وLinux نظيفة لكل قضية، معزولة عن الشبكة عند فحص ملفات مشبوهة، وتُحذف أو تُعاد لحالة نظيفة بعدها.",
      "خريطة أدوات هذا الكورس: FTK Imager أداة مجانية مشهورة لتصوير الأقراص والذاكرة ومعاينة المحتوى دون تعديل. Autopsy واجهة رسومية فوق The Sleuth Kit (مجموعة أدوات سطر أوامر لتحليل أنظمة الملفات) لفتح الصور والبحث والخطوط الزمنية. KAPE يجمع آثار Windows المهمة بسرعة للفرز الأولي (Triage: فحص سريع يقرر أين تعمق). أدوات Eric Zimmerman (مثل MFTECmd وPECmd وEvtxECmd) تفك آثار Windows بدقة. Volatility 3 للذاكرة، وWireshark للشبكة. لا أداة سحرية؛ كل أداة لها نقطة قوة وحدود، والمحقق يقارن النتائج المهمة بأداة ثانية عند الشك.",
      "التوثيق هو منتجك الحقيقي. ملف القضية يحتوي: التصريح، سجل الحيازة، الصور وبصماتها، ملاحظات زمنية بكل خطوة وأداة وإصدار، المخرجات الخام، والتقرير. قالب ملاحظة جيد يجيب: متى، ماذا فعلت، بأي أداة وإصدار، على أي نسخة، ما النتيجة، وأين حفظتها وبصمتها. بعد شهر ستقرأ ملاحظاتك كأنها لشخص آخر؛ اكتبها لهذا الشخص. واحمِ المختبر نفسه: تخزين مشفر، كلمات مرور قوية، صلاحيات بأقل قدر، ونسخ احتياطية مختبرة الاستعادة، لأن تسرب قضية كارثة قانونية وأخلاقية.",
    ],
    explanationEn: [
      "A forensic workstation is a computer dedicated to analysis, not daily use: clean updated OS, ample memory and fast storage because disk images are huge, and a comfortable screen for hours of reading. Discipline beats hardware: no personal email on it, never mix two cases in one folder, never install a tool from an unknown source. Virtual machines (computers inside your computer) give clean Windows and Linux environments per case, network-isolated when examining suspicious files, deleted or reset clean afterwards.",
      "This course's tool map: FTK Imager, a well-known free tool to image disks and memory and preview content without modification. Autopsy, a graphical interface over The Sleuth Kit (command-line file-system analysis tools) to open images, search, and build timelines. KAPE collects key Windows artifacts fast for triage (a quick pass deciding where to dig). Eric Zimmerman tools (MFTECmd, PECmd, EvtxECmd) parse Windows artifacts precisely. Volatility 3 for memory, Wireshark for network. No tool is magic; each has strengths and limits, and investigators cross-check important results with a second tool when in doubt.",
      "Documentation is your real product. The case file holds: authorization, custody log, images and hashes, timestamped notes of every step with tool and version, raw outputs, and the report. A good note answers: when, what I did, with which tool and version, on which copy, what result, where stored, and its hash. In a month you will read your notes as a stranger; write for that person. Protect the lab itself: encrypted storage, strong passwords, least-privilege permissions, and restore-tested backups, because leaking a case is a legal and ethical disaster.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: هيكل قضية وقالب ملاحظات",
          en: "From zero: case structure and notes template",
        },
        paragraphs: {
          ar: [
            "مثال يعمل: ننشئ هيكل مجلدات قضية تجريبية ونطبع شجرتها. (1) مجلدات: تصريح وحيازة، صور، ملاحظات، مخرجات، تقرير. (2) ملف ملاحظات بقالب ثابت. غيّر رقم القضية ولاحظ أن الهيكل نفسه يتكرر كل قضية: التكرار هنا فضيلة، لأنه يمنع نسيان عنصر تحت الضغط ويجعل أي زميل يجد أي شيء في ثوانٍ.",
            "قاعدة تسمية: رقم القضية أولًا في كل ملف، وتاريخ بصيغة سنة-شهر-يوم، ووصف قصير. تجنب «نهائي2» و«جديد»؛ الأسماء الغامضة عدو التحقيق بعد شهر.",
          ],
          en: [
            "A working example: create a practice case folder structure and print its tree. (1) Folders: authorization/custody, images, notes, outputs, report. (2) A notes file with a fixed template. Change the case number and notice the same structure repeats every case: repetition is a virtue here, preventing forgotten elements under pressure and letting any colleague find anything in seconds.",
            "Naming rule: case number first in every filename, date as year-month-day, short description. Avoid 'final2' and 'new'; vague names are the enemy of an investigation a month later.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# هيكل مجلدات قضية تجريبية\nimport os\ncase = 'DF-001'\nfor sub in ['01-authorization-custody','02-images','03-notes','04-outputs','05-report']:\n    os.makedirs(f'{case}/{sub}', exist_ok=True)\n    print(f'{case}/{sub}')\n# قالب ملاحظة ثابت لكل خطوة\nprint('note: time | action | tool+version | copy | result | hash')",
          explanation: {
            ar: "خمسة مجلدات تغطي حياة القضية من التصريح إلى التقرير، وقالب ملاحظة يجيب الأسئلة الستة. شغّله في مجلد تدريبك وافتح الشجرة بنفسك.",
            en: "Five folders cover the case life from authorization to report, and a note template answering six questions. Run it in your practice folder and inspect the tree yourself.",
          },
          expectedOutput:
            "DF-001/01-authorization-custody\nDF-001/02-images\nDF-001/03-notes\nDF-001/04-outputs\nDF-001/05-report\nnote: time | action | tool+version | copy | result | hash",
        },
      },
      {
        title: {
          ar: "اختيار الأداة وتوثيقها والتحقق منها",
          en: "Choosing, documenting, and verifying tools",
        },
        paragraphs: {
          ar: [
            "قبل أي قضية، جرّب الأداة على صورة تدريبية معلومة النتيجة: هل ترى الملف المحذوف الذي زرعته؟ هل بصمتها صحيحة؟ هذا التحقق (Tool Validation) البسيط يحميك من أداة معطوبة أو إعداد خاطئ. سجل لكل أداة: الاسم، الإصدار، مصدر التنزيل الرسمي، بصمة ملف التثبيت، وتاريخ التحقق ونتيجته. عند التحديث أعد التحقق؛ إصدار جديد قد يغير صيغة مخرجات أو يصلح خطأ تحليل.",
            "مصادر رسمية فقط: مواقع المطورين ومستودعاتهم المعروفة. أداة «مكركة» من منتدى قد تحمل برمجية خبيثة وتهدم مصداقية كل نتيجة. وإن استخدمت أداة مدفوعة في عملك لاحقًا فالمنطق نفسه: ترخيص سليم وإصدار موثق وتدريب موثق.",
          ],
          en: [
            "Before any case, test the tool on a training image with known results: does it see the deleted file you planted? Is its hash correct? This simple tool validation protects you from a broken tool or wrong setting. Record per tool: name, version, official download source, installer hash, verification date and result. Re-verify on update; a new version may change output format or fix a parsing bug.",
            "Official sources only: developer sites and known repositories. A 'cracked' tool from a forum may carry malware and destroys credibility of every result. If you later use paid tools at work, same logic: valid license, documented version, documented training.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي أداة لأي مهمة؟",
            en: "Decision: which tool for which task?",
          },
          headers: {
            ar: ["المهمة", "الأداة الأولى", "لماذا"],
            en: ["Task", "First tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تصوير قرص ومعاينة سريعة",
                "FTK Imager",
                "مجاني، بصمات مدمجة، معاينة دون تعديل",
              ],
              cellsEn: [
                "Image a disk, quick preview",
                "FTK Imager",
                "Free, built-in hashing, read-only preview",
              ],
            },
            {
              cellsAr: [
                "تحليل صورة وبحث وخط زمني",
                "Autopsy / Sleuth Kit",
                "واجهة شاملة ووحدات تحليل جاهزة",
              ],
              cellsEn: [
                "Analyze image, search, timeline",
                "Autopsy / Sleuth Kit",
                "Comprehensive GUI, ready ingest modules",
              ],
            },
            {
              cellsAr: [
                "فرز Windows سريع قبل الصورة الكاملة",
                "KAPE",
                "يجمع الآثار المهمة في دقائق",
              ],
              cellsEn: [
                "Fast Windows triage before full image",
                "KAPE",
                "Collects key artifacts in minutes",
              ],
            },
            {
              cellsAr: [
                "فك أثر Windows محدد بدقة",
                "أدوات Zimmerman",
                "محللات متخصصة لكل نوع أثر",
              ],
              cellsEn: [
                "Parse a specific Windows artifact precisely",
                "Zimmerman tools",
                "Specialized parser per artifact type",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أمن المختبر وحدود التدريب",
          en: "Lab security and training limits",
        },
        paragraphs: {
          ar: [
            "بيانات القضايا حساسة: أسماء وملفات وربما أسرار شركات. خزنها مشفرة، وافصل القضايا بصلاحيات، ولا تنسخها لخدمات سحابية شخصية، ولا ترسلها بريدًا عاديًا. عند انتهاء القضية اتبع سياسة احتفاظ وإتلاف موثقة؛ الاحتفاظ الأبدي بلا سبب خطر، والإتلاف المبكر قد يخالف التزامًا قانونيًا. اسأل الجهة المسؤولة ولا تقرر وحدك.",
            "تدريبك في هذا الكورس على صور وملفات تنشئها بنفسك أو صور تدريبية عامة مصممة للتعليم من مصادر موثوقة. لا تنزّل «صور قضايا حقيقية مسربة» ولا تفحص بيانات أشخاص حقيقيين؛ المهارة تُبنى بأمان على بيانات تدريبية.",
          ],
          en: [
            "Case data is sensitive: names, files, perhaps company secrets. Store it encrypted, separate cases by permissions, never copy to personal cloud services or send by plain email. At case end follow a documented retention and destruction policy; indefinite retention without reason is risk, early destruction may breach a legal duty. Ask the responsible authority; do not decide alone.",
            "Your practice in this course uses images and files you create yourself or public training images designed for education from trusted sources. Never download 'leaked real case images' or examine real people's data; skill is built safely on training data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# سجل أداة موثق قبل الاستخدام\ntool = {'name':'FTK Imager','version':'record yours','source':'official site',\n        'installer_sha256':'record at download','verified':'on training image'}\nfor k, v in tool.items():\n    print(f'{k}: {v}')",
          explanation: {
            ar: "خمسة حقول تجعل أداتك قابلة للدفاع: ماذا، أي إصدار، من أين، بصمتها، وهل تحققت منها. املأها فعليًا عند تثبيت كل أداة في الكورس.",
            en: "Five fields make your tool defensible: what, which version, from where, its hash, and whether you verified it. Fill them for real when installing each course tool.",
          },
          expectedOutput:
            "name: FTK Imager\nversion: record yours\nsource: official site\ninstaller_sha256: record at download\nverified: on training image",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق من الأداة قبل القضية لا أثناءها",
            en: "Tip: verify the tool before the case, not during it",
          },
          body: {
            ar: "صورة تدريبية صغيرة معلومة المحتوى تكشف أخطاء الإعداد في دقائق هادئة، بدل اكتشافها تحت ضغط قضية حقيقية وسؤال محرج لاحقًا.",
            en: "A small training image with known content reveals setup errors in calm minutes, instead of under real-case pressure and an embarrassing later question.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: التحليل على حاسوبك اليومي بين ملفاتك",
          en: "Mistake: analyzing on your daily computer among your files",
        },
        body: {
          ar: "خلط القضايا بالشخصي خطر تسرب وتلوث وتشتيت. محطة أو جهاز افتراضي مخصص وهيكل قضية صارم.",
          en: "Mixing cases with personal data risks leaks, contamination, distraction. Dedicated workstation or VM and strict case structure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أداة من مصدر مجهول أو نسخة مكركة",
          en: "Mistake: tool from unknown source or cracked copy",
        },
        body: {
          ar: "قد تحمل خبيثًا وتهدم مصداقية النتائج كلها. مصادر رسمية وبصمة تثبيت موثقة.",
          en: "May carry malware and destroys all results' credibility. Official sources and documented installer hash.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملاحظات «سأكتبها لاحقًا»",
          en: "Mistake: 'I will write notes later'",
        },
        body: {
          ar: "التفاصيل تموت خلال ساعات. قالب ثابت واكتب أثناء العمل، ولو سطرًا واحدًا لكل خطوة.",
          en: "Details die within hours. Fixed template, write during work, even one line per step.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ابنِ مختبرك التدريبي",
          en: "Exercise: build your practice lab",
        },
        prompt: {
          ar: "أنشئ هيكل قضية DF-001 كما في الدرس، ووثّق أداتين ستثبتهما (الاسم والإصدار والمصدر الرسمي) في ملف أدوات.",
          en: "Create the DF-001 case structure as in the lesson, and document two tools you will install (name, version, official source) in a tools file.",
        },
        requirements: {
          ar: [
            "شجرة مجلدات كاملة مطبوعة أو مصورة.",
            "سجل أداة لكل أداة بحقول الدرس الخمسة.",
          ],
          en: [
            "Complete folder tree printed or screenshotted.",
            "A tool record per tool with the lesson's five fields.",
          ],
        },
        hint: {
          ar: "ابدأ بـFTK Imager وAutopsy من مواقعهما الرسمية فقط.",
          en: "Start with FTK Imager and Autopsy from their official sites only.",
        },
        solution: {
          language: "bash",
          code: "mkdir -p DF-001/{01-authorization-custody,02-images,03-notes,04-outputs,05-report}\nfind DF-001 -type d | sort",
          explanation: {
            ar: "هيكل ثابت يتكرر كل قضية؛ التكرار يمنع النسيان ويختصر البحث.",
            en: "A fixed structure repeated every case; repetition prevents forgetting and shortens searching.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قالب ملاحظة يصمد بعد شهر",
          en: "Exercise: a note template that survives a month",
        },
        prompt: {
          ar: "اكتب ملاحظة تجريبية كاملة لخطوة «حسبت بصمة ملف» تجيب: متى، ماذا، أداة وإصدار، أي نسخة، نتيجة، مكان الحفظ وبصمته.",
          en: "Write a complete practice note for 'hashed a file' answering: when, what, tool and version, which copy, result, storage place and its hash.",
        },
        requirements: {
          ar: [
            "الأسئلة الستة مجابة صراحة.",
            "لا اختصارات غامضة يفهمها كاتبها فقط.",
          ],
          en: [
            "All six questions answered explicitly.",
            "No cryptic abbreviations only the author understands.",
          ],
        },
        hint: {
          ar: "اقرأها بصوت عالٍ كأنك زميل لم يحضر العمل.",
          en: "Read it aloud as a colleague who was not present.",
        },
        solution: {
          language: "bash",
          code: "cat > note.txt <<'EOF'\n2026-01-05 10:15 | hashed note.txt | sha256sum (coreutils) | working copy | e69fdd4d... | 04-outputs/hash.txt\nEOF\ncat note.txt",
          explanation: {
            ar: "سطر واحد منضبط يغني عن ذاكرة شهر؛ هذا هو جوهر التوثيق الجنائي.",
            en: "One disciplined line replaces a month of memory; that is forensic documentation's core.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المختبر انضباط: محطة نظيفة، عزل، هيكل قضية ثابت.",
      "FTK Imager للتصوير، Autopsy للتحليل، KAPE للفرز، Zimmerman للآثار.",
      "وثّق كل أداة بإصدارها ومصدرها وبصمتها وتحققك منها.",
      "ملاحظة لكل خطوة: متى وماذا وأداة ونسخة ونتيجة وحفظ.",
      "احمِ بيانات القضايا تشفيرًا وصلاحيات واحتفاظًا منظمًا.",
    ],
    takeawaysEn: [
      "The lab is discipline: clean workstation, isolation, fixed case structure.",
      "FTK Imager images, Autopsy analyzes, KAPE triages, Zimmerman parses artifacts.",
      "Document each tool's version, source, hash, and your verification.",
      "A note per step: when, what, tool, copy, result, storage.",
      "Protect case data with encryption, permissions, managed retention.",
    ],
    glossary: [
      {
        term: "Forensic Workstation",
        termAr: "محطة التحليل الجنائي",
        definition: {
          ar: "حاسوب مخصص نظيف لتحليل الأدلة فقط.",
          en: "A dedicated clean computer for evidence analysis only.",
        },
      },
      {
        term: "Virtual Machine",
        termAr: "الجهاز الافتراضي",
        definition: {
          ar: "حاسوب معزول داخل حاسوبك لبيئة نظيفة لكل قضية.",
          en: "An isolated computer inside yours for a clean per-case environment.",
        },
      },
      {
        term: "Triage",
        termAr: "الفرز الأولي",
        definition: {
          ar: "فحص سريع يقرر أين تعمق التحليل لاحقًا.",
          en: "A quick pass deciding where to dig deeper later.",
        },
      },
      {
        term: "Tool Validation",
        termAr: "التحقق من الأداة",
        definition: {
          ar: "اختبار الأداة على بيانات معلومة النتيجة قبل القضية.",
          en: "Testing a tool on known-result data before the case.",
        },
      },
      {
        term: "Case File",
        termAr: "ملف القضية",
        definition: {
          ar: "كل وثائق القضية: تصريح وحيازة وصور وملاحظات وتقرير.",
          en: "All case documents: authorization, custody, images, notes, report.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# هيكل قضية ثابت\nfor d in ['custody','images','notes','outputs','report']:\n    print('DF-001/'+d)",
    quiz: [
      {
        questionAr: "لماذا لا تحلل قضية على حاسوبك الشخصي اليومي؟",
        questionEn: "Why not analyze a case on your daily personal computer?",
        optionsAr: [
          "لأن الحاسوب الشخصي أبطأ دائمًا من أي محطة",
          "لأن الأدوات الجنائية لا تعمل إلا في المختبرات",
          "لأن الشاشة الشخصية أصغر من شاشة المختبر حتمًا دون حاجة لتوثيق أو تحقق أو مراجعة لاحقة",
          "خطر خلط وتسرب وتلوث وصعوبة إثبات النظافة",
        ],
        optionsEn: [
          "Because personal computers are always slower",
          "Because forensic tools only run in laboratories",
          "Because personal screens are necessarily smaller with no need for documentation, verification, or later review",
          "Risk of mixing, leakage, contamination, unprovable cleanliness",
        ],
        answer: 3,
        explanationAr:
          "الفصل بين القضية والحياة اليومية يحمي البيانات والمصداقية معًا.",
        explanationEn:
          "Separating case work from daily life protects data and credibility together.",
      },
      {
        questionAr:
          "مهمة: فرز سريع لآثار Windows قبل تصوير كامل. الأداة الأولى؟",
        questionEn:
          "Task: fast Windows artifact triage before full imaging. First tool?",
        optionsAr: [
          "Wireshark لالتقاط حزم الشبكة الحالية فقط",
          "Volatility لتحليل صورة ذاكرة غير موجودة بعد",
          "محرر نصوص لفتح القرص وقراءة بايتاته يدويًا",
          "KAPE لجمع الآثار المهمة في دقائق",
        ],
        optionsEn: [
          "Wireshark to capture current network packets only",
          "Volatility to analyze a memory image not yet taken",
          "A text editor to open the disk and read bytes manually",
          "KAPE to collect key artifacts in minutes",
        ],
        answer: 3,
        explanationAr:
          "KAPE مصمم للفرز السريع؛ الشبكة والذاكرة لهما أدواتهما ووقتهما.",
        explanationEn:
          "KAPE is built for fast triage; network and memory have their own tools and timing.",
      },
      {
        questionAr: "ما الذي يجعل نتيجة أداة قابلة للدفاع لاحقًا؟",
        questionEn: "What makes a tool result defensible later?",
        optionsAr: [
          "أن الأداة مشهورة ويستخدمها كثيرون حول العالم",
          "أن واجهتها جميلة ومخرجاتها ملونة وواضحة",
          "أنها أسرع أداة في السوق بحسب إعلانها",
          "توثيق الاسم والإصدار والمصدر والتحقق المسبق",
        ],
        optionsEn: [
          "That the tool is famous and widely used",
          "That its interface is pretty and outputs colorful",
          "That it is the fastest tool per its advertisement",
          "Documented name, version, source, and prior verification",
        ],
        answer: 3,
        explanationAr:
          "الشهرة لا تكفي؛ سجل الإصدار والمصدر والتحقق على بيانات معلومة هو الدفاع.",
        explanationEn:
          "Fame is not enough; version, source, and known-data verification records are the defense.",
      },
      {
        questionAr: "وجدت «صورة قرص قضية حقيقية مسربة» للتدريب. التصرف؟",
        questionEn:
          "You find a 'leaked real case disk image' for practice. Action?",
        optionsAr: [
          "نزّلها وحللها سرًا دون نشر أي نتيجة منها",
          "شاركها مع زملاء التدريب لتعم الفائدة عليهم في كل الحالات ودون أي استثناء أو سياق",
          "افتحها دون تصويرها لأنها ليست قضيتك أصلًا",
          "لا تنزّلها؛ تدرب على صور أنشأتها أو تدريبية رسمية",
        ],
        optionsEn: [
          "Download and analyze secretly without publishing",
          "Share it with training colleagues for their benefit in every case, without any exception or context",
          "Open it without imaging since it is not your case",
          "Do not download; practice on self-made or official training images",
        ],
        answer: 3,
        explanationAr:
          "بيانات أشخاص حقيقيين ليست مادة تدريب؛ المهارة تُبنى بأمان وقانونية.",
        explanationEn:
          "Real people's data is not training material; skill is built safely and lawfully.",
      },
    ],
  },
  {
    slug: "acquisition-imaging-write-blocking",
    titleAr:
      "جمع الأدلة والتصوير الجنائي (Acquisition & Imaging) ومانع الكتابة",
    titleEn: "Acquisition and Forensic Imaging with Write Blocking",
    summaryAr:
      "الصورة الجنائية (Forensic Image) نسخة بتًا ببت من القرص كله بما فيه المحذوف والمساحات الفارغة. تتعلم مانع الكتابة (Write Blocker)، وصيغ RAW وE01، وخطوات FTK Imager وdd/dcfldd، وتصوّر ملفًا تجريبيًا بنفسك وتتحقق ببصمته.",
    summaryEn:
      "A forensic image is a bit-for-bit copy of the whole disk including deleted data and empty space. Learn write blockers, RAW and E01 formats, FTK Imager and dd/dcfldd steps, and image a practice file yourself and verify its hash.",
    duration: "80 دقيقة",
    source: "https://www.exterro.com/ftk-imager",
    prerequisitesAr: [
      "الدروس السابقة: الحيازة والتطاير والمختبر والأدوات.",
      "مجلد تدريب وملفات أنشأتها بنفسك فقط.",
    ],
    prerequisitesEn: [
      "Previous lessons: custody, volatility, lab, and tools.",
      "A practice folder and files you created yourself only.",
    ],
    objectivesAr: [
      "التمييز بين نسخ ملفات وصورة جنائية كاملة ونسخة منطقية.",
      "شرح مانع الكتابة العتادي والبرمجي ومتى يكفي كل منهما.",
      "اختيار صيغة الصورة: RAW أو E01 أو AFF4 بمعايير واضحة.",
      "تنفيذ تصوير تجريبي بـdd والتحقق بالبصمة حرفيًا.",
      "التعامل مع أخطاء القراءة والأقراص التالفة وتوثيقها.",
    ],
    objectivesEn: [
      "Distinguish file copy, full forensic image, and logical acquisition.",
      "Explain hardware and software write blocking and when each suffices.",
      "Choose image format: RAW, E01, or AFF4 by clear criteria.",
      "Perform a practice dd imaging and verify by hash literally.",
      "Handle read errors and damaged disks and document them.",
    ],
    explanationAr: [
      "نسخ الملفات الظاهرة بالسحب والإفلات ليس جمعًا جنائيًا: يفقد الملفات المحذوفة، والمساحات غير المخصصة (Unallocated Space: مناطق لا يملكها ملف حالي وقد تحمل بقايا محذوفة)، وأوقاتًا أصلية، وربما يغير ما نسخه. الصورة الجنائية (Forensic Image) نسخة بتًا ببت من كل قطاع (Sector: أصغر وحدة تخزين يقرأها القرص، غالبًا 512 بايت أو 4096) في الوسيط، بحيث تستطيع لاحقًا استرجاع محذوف وتحليل نظام الملفات كما كان. النسخة المنطقية (Logical Acquisition) تأخذ ملفات أو قسمًا محددًا فقط، وتفيد حين يستحيل الكامل كحساب سحابي أو هاتف مقفل جزئيًا، مع توثيق حدودها.",
      "عدوك الأول أثناء التصوير هو الكتابة على الأصل: نظام تشغيلك قد يكتب فهرسًا أو يصلح نظام ملفات بمجرد التوصيل. مانع الكتابة (Write Blocker) عتاد أو برنامج يقف بين القرص ومحطتك ويرفض أوامر الكتابة. العتادي أقوى دفاعًا لأنه مستقل عن نظامك؛ البرمجي (تركيب للقراءة فقط Read-Only Mount) أرخص لكنه يعتمد على ضبطك الصحيح. القاعدة: قرص قضية حقيقي لا يوصل دون مانع، وتوثق نوع المانع ورقمه التسلسلي في ملاحظاتك، وتختبره دوريًا على قرص تدريبي.",
      "الصيغ: RAW نسخة خام بسيطة بحجم القرص نفسه، تقرأها كل الأدوات تقريبًا، بلا ضغط ولا بيانات وصفية مدمجة. E01 (Expert Witness Format) تضغط وتجزئ وتخزن بصمات وبيانات قضية داخلها، وهي معيار عملي واسع. AFF4 صيغة مفتوحة حديثة مرنة. أيًا اخترت: احسب بصمة أثناء التصوير وبعده، واحفظ نسختين على وسيطين، واعمل على نسخة عمل (Working Copy) واترك الأصل والصورة الأم مختومين. أخطاء القراءة في قرص تالف توثق بمواضعها؛ أدوات مثل dcfldd وddrescue مصممة للتعامل مع القطاعات الصعبة بدل التوقف عند أول خطأ.",
    ],
    explanationEn: [
      "Drag-and-drop copying visible files is not forensic acquisition: it loses deleted files, unallocated space (areas no current file owns, possibly holding deleted remnants), original times, and may alter what it copies. A forensic image is a bit-for-bit copy of every sector (the smallest storage unit a disk reads, usually 512 or 4096 bytes) on the medium, so later you can recover deleted data and analyze the file system as it was. A logical acquisition takes only files or a partition, useful when full imaging is impossible — a cloud account or partially locked phone — with its limits documented.",
      "Your first enemy during imaging is writing to the original: your OS may write an index or repair a file system on mere connection. A write blocker is hardware or software between disk and workstation refusing write commands. Hardware defends more strongly, independent of your OS; software (read-only mount) is cheaper but depends on your correct configuration. Rule: a real case disk is never connected without a blocker; document blocker type and serial in notes and test it periodically on a practice disk.",
      "Formats: RAW is a simple raw copy the size of the disk, readable by nearly every tool, no compression or embedded metadata. E01 (Expert Witness Format) compresses, segments, and stores hashes and case data inside; a widespread practical standard. AFF4 is a modern open flexible format. Whichever you choose: hash during and after imaging, keep two copies on two media, work on a working copy, and leave original and master image sealed. Read errors on a damaged disk are documented by location; tools like dcfldd and ddrescue handle difficult sectors instead of stopping at the first error.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: صوّر ملفًا تجريبيًا وتحقق ببصمته",
          en: "From zero: image a practice file and verify by hash",
        },
        paragraphs: {
          ar: [
            "مثال حقيقي شغّلناه: ملف قرص تجريبي صغير اسمه disk.raw حجمه 1374 بايت وبصمته معروفة. (1) ننسخه قطاعًا قطاعًا بـdd. (2) نحسب بصمة الأصل والنسخة. (3) تطابق البصمتين يثبت نسخة مطابقة. جرّب بنفسك على أي ملف أنشأته: الأوامر نفسها تعمل على قرص حقيقي مع تغيير المصدر والهدف بحذر شديد، وخطأ حرف واحد في الهدف قد يمسح قرصًا — لهذا التدريب على ملفات أولًا.",
            "في FTK Imager الخطوات نفسها بواجهة: File ثم Create Disk Image، اختر المصدر، اختر صيغة E01 أو Raw، أدخل بيانات القضية، حدد الهدف، وفعّل حساب البصمات، ثم راقب الأخطاء حتى النهاية واحفظ سجل التصوير في ملف القضية.",
          ],
          en: [
            "A real example we ran: a small practice disk file disk.raw, 1374 bytes, known hash. (1) Copy it sector by sector with dd. (2) Hash original and copy. (3) Matching hashes prove an identical copy. Try it on any file you created: the same commands work on a real disk with source and destination changed very carefully — one wrong character in the destination can wipe a disk, hence practicing on files first.",
            "In FTK Imager the same steps via GUI: File, Create Disk Image, choose source, choose E01 or Raw, enter case data, set destination, enable hashing, watch errors to the end, and file the imaging log in the case folder.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تصوير ملف تجريبي والتحقق بالبصمة (تدريب آمن على ملف)\ndd if=disk.raw of=disk-copy.raw bs=512 status=none\nsha256sum disk.raw disk-copy.raw",
          explanation: {
            ar: "dd يقرأ من if (المصدر) ويكتب إلى of (الهدف) بكتل 512 بايت. تطابق بصمتي SHA-256 حرفيًا يعني نسخة مطابقة بتًا ببت؛ أي اختلاف يعني توقفًا وتحقيقًا لا تجاهلًا.",
            en: "dd reads from if (source) and writes to of (destination) in 512-byte blocks. Identical SHA-256 hashes mean a bit-for-bit copy; any mismatch means stop and investigate, never ignore.",
          },
          expectedOutput:
            "e9ac2b55c5b3d89c00a97b4e51e01401983603f8b4acdda911c40730b3c215d0  disk.raw\ne9ac2b55c5b3d89c00a97b4e51e01401983603f8b4acdda911c40730b3c215d0  disk-copy.raw",
        },
      },
      {
        title: {
          ar: "قرارات التصوير: صيغة ونسخ وأخطاء",
          en: "Imaging decisions: format, copies, and errors",
        },
        paragraphs: {
          ar: [
            "اختر الصيغة بمعايير: توافق الأدوات، ضغط يوفر مساحة، بيانات قضية مدمجة، وحجم أجزاء يناسب وسائط الحفظ. واحسب مساحتك قبل البدء: صورة RAW بحجم القرص، ونسختان تعني ضعفين، ومساحة تحليل إضافية. نفاد المساحة منتصف التصوير خطأ تخطيط لا مفاجأة. وسمِّ الصورة برقم القضية والقطعة والتاريخ، وسجل البصمات في سجل الحيازة فورًا.",
            "قرص يصدر أصواتًا أو يختفي ويعود: توقف وفكر. التصوير المتكرر العنيف قد يقتل قرصًا يحتضر؛ أحيانًا صورة واحدة حذرة بأداة تتجاوز القطاعات التالفة ثم تعود لها، وأحيانًا مختبر استرجاع متخصص. وثّق الأعراض والقرار ومن وافق عليه؛ الهدف حفظ أكبر قدر ممكن لا إثبات الشجاعة.",
          ],
          en: [
            "Choose format by criteria: tool compatibility, compression saving space, embedded case data, segment size fitting storage media. Calculate space before starting: RAW equals disk size, two copies double it, plus analysis space. Running out mid-imaging is a planning error, not a surprise. Name the image with case, item, and date; record hashes in the custody log immediately.",
            "A disk clicking or vanishing and returning: stop and think. Repeated aggressive imaging can kill a dying disk; sometimes one careful pass with a tool skipping bad sectors then returning, sometimes a specialist recovery lab. Document symptoms, decision, and approver; the goal is preserving the most possible, not proving bravery.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي صيغة صورة؟",
            en: "Decision: which image format?",
          },
          headers: {
            ar: ["المعيار", "RAW", "E01 / AFF4"],
            en: ["Criterion", "RAW", "E01 / AFF4"],
          },
          rows: [
            {
              cellsAr: [
                "التوافق مع الأدوات",
                "الأوسع تقريبًا",
                "واسع، تحقق من أدواتك",
              ],
              cellsEn: [
                "Tool compatibility",
                "Widest, nearly universal",
                "Wide; verify your tools",
              ],
            },
            {
              cellsAr: ["الحجم", "بحجم القرص كاملًا", "ضغط يقلل الحجم غالبًا"],
              cellsEn: [
                "Size",
                "Full disk size",
                "Compression usually reduces size",
              ],
            },
            {
              cellsAr: [
                "بيانات قضية وبصمات مدمجة",
                "لا، ملف مرافق منك",
                "نعم داخل الصيغة",
              ],
              cellsEn: [
                "Embedded case data and hashes",
                "No; your sidecar file",
                "Yes, inside the format",
              ],
            },
            {
              cellsAr: [
                "بساطة الفحص اليدوي",
                "الأبسط: بايتات مباشرة",
                "تحتاج أداة فك الصيغة",
              ],
              cellsEn: [
                "Manual inspection simplicity",
                "Simplest: direct bytes",
                "Needs a format-aware tool",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بعد التصوير: نسخ العمل والختم",
          en: "After imaging: working copies and sealing",
        },
        paragraphs: {
          ar: [
            "الصورة الأم لا تُحلل مباشرة إن أمكن: انسخ منها نسخة عمل، تحقق ببصمتها، وحلل النسخة. إن أفسدت أداة نسخة العمل أعد نسخها من الأم المختومة. الأصل المادي يعود مختومًا للخزنة مع تحديث سجل الحيازة، والصورة الأم على وسيط منفصل عن نسخة العمل. هذا الفصل الثلاثي — أصل، أم، عمل — هو ما يجعل خطأك قابلًا للإصلاح بدل أن يكون كارثة.",
            "أدوات سطر الأوامر تكمل الصورة: dcfldd نسخة dd ببصمات أثناء النسخ وتقارير، وhashdeep لبصمات ملفات كثيرة ومقارنتها، وThe Sleuth Kit لفحص الصورة لاحقًا. وثّق أمرك حرفيًا في الملاحظات؛ «صوّرت القرص» لا تكفي لإعادة الإنتاج.",
          ],
          en: [
            "The master image is not analyzed directly if avoidable: copy a working copy from it, verify its hash, analyze that. If a tool corrupts the working copy, re-copy from the sealed master. The physical original returns sealed to the safe with custody updated; the master sits on separate media from the working copy. This three-way separation — original, master, working — makes your mistakes recoverable instead of catastrophic.",
            "Command-line tools complete the picture: dcfldd is dd with hashing during copy and reporting, hashdeep hashes and compares many files, The Sleuth Kit examines the image later. Document your exact command in notes; 'imaged the disk' is not reproducible.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بصمات متعددة ومقارنة نسختين (مثال على ملفات تدريب)\nsha256sum disk.raw disk-copy.raw > hashes.txt\ncat hashes.txt\n# في لينكس حقيقي مع مانع كتابة: dcfldd if=/dev/sdX of=case.E01 hash=sha256",
          explanation: {
            ar: "حفظ البصمات في ملف مرافق يجعل التحقق لاحقًا أمرًا واحدًا. سطر dcfldd معلّق لأنه على قرص حقيقي يحتاج مانع كتابة وتأكدًا مضاعفًا من حرف القرص قبل التنفيذ.",
            en: "Saving hashes in a sidecar makes later verification one command. The dcfldd line is commented: on a real disk it needs a write blocker and double-checking the device letter before running.",
          },
          expectedOutput:
            "e9ac2b55c5b3d89c00a97b4e51e01401983603f8b4acdda911c40730b3c215d0  disk.raw\ne9ac2b55c5b3d89c00a97b4e51e01401983603f8b4acdda911c40730b3c215d0  disk-copy.raw",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: حرف قرص واحد قد يمسح قرصًا",
            en: "Safety: one device letter can wipe a disk",
          },
          body: {
            ar: "أوامر dd لا تسأل «هل أنت متأكد؟». قبل أي تنفيذ على عتاد حقيقي: مانع كتابة، تأكد من المصدر والهدف مرتين، وهدف على وسيط قضية مخصص لا قرص نظامك.",
            en: "dd never asks 'are you sure?' Before running on real hardware: write blocker, double-check source and destination, destination on dedicated case media — never your system disk.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توصيل قرص القضية دون مانع كتابة",
          en: "Mistake: connecting a case disk without a write blocker",
        },
        body: {
          ar: "نظامك قد يكتب بمجرد التوصيل فيغير الدليل. مانع عتادي مفضل وموثق الرقم التسلسلي.",
          en: "Your OS may write on mere connection, altering evidence. Hardware blocker preferred, serial documented.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ الملفات الظاهرة واعتباره تصويرًا",
          en: "Mistake: copying visible files and calling it imaging",
        },
        body: {
          ar: "تفقد المحذوف وغير المخصص والأوقات الأصلية. صورة بتًا ببت أو نسخة منطقية موثقة الحدود.",
          en: "You lose deleted, unallocated, and original times. Bit-for-bit image, or logical copy with documented limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحليل الصورة الأم مباشرة بلا نسخة عمل",
          en: "Mistake: analyzing the master image directly",
        },
        body: {
          ar: "خطأ أداة قد يفسد مرجعك الوحيد. أم مختومة ونسخة عمل قابلة لإعادة النسخ.",
          en: "A tool error can corrupt your only reference. Sealed master, re-copyable working copy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صوّر وتحقق بنفسك",
          en: "Exercise: image and verify yourself",
        },
        prompt: {
          ar: "أنشئ ملفًا تجريبيًا، انسخه بـdd أو FTK Imager، واحسب بصمتي الأصل والنسخة وقارنهما، وسجل الأمر والبصمات في ملاحظة قضية.",
          en: "Create a practice file, copy it with dd or FTK Imager, hash original and copy, compare, and record command and hashes in a case note.",
        },
        requirements: {
          ar: [
            "بصمتان متطابقتان معروضتان حرفيًا.",
            "ملاحظة فيها الأداة والأمر والوقت والنتيجة.",
          ],
          en: [
            "Two matching hashes shown literally.",
            "A note with tool, command, time, and result.",
          ],
        },
        hint: {
          ar: "ابدأ بملف صغير أنشأته؛ لا تتدرب على أقراص حقيقية بعد.",
          en: "Start with a small file you created; do not practice on real disks yet.",
        },
        solution: {
          language: "bash",
          code: "printf 'practice disk bytes\\n' > disk.raw\ndd if=disk.raw of=disk-copy.raw bs=512 status=none\nsha256sum disk.raw disk-copy.raw",
          explanation: {
            ar: "تطابق البصمتين هو شهادة النسخة المطابقة؛ سجلهما ولا تعتمد على الذاكرة.",
            en: "Matching hashes certify the identical copy; record them, never rely on memory.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تصوير قرص 1TB",
          en: "Exercise: imaging plan for a 1TB disk",
        },
        prompt: {
          ar: "قرص قضية 1TB: احسب مساحة صورة RAW ونسختين ومساحة تحليل، واختر صيغة وبرر، واذكر مانع الكتابة والتوثيق المطلوب.",
          en: "A 1TB case disk: calculate RAW image, two copies, and analysis space; choose and justify a format; state write blocking and documentation needed.",
        },
        requirements: {
          ar: [
            "أرقام مساحة صريحة لا تقدير غامض.",
            "تبرير صيغة بمعيارين على الأقل.",
          ],
          en: [
            "Explicit space numbers, not vague estimates.",
            "Format justified by at least two criteria.",
          ],
        },
        hint: {
          ar: "RAW بحجم القرص؛ الضغط لا يُضمن مع بيانات مشفرة أو مضغوطة أصلًا.",
          en: "RAW equals disk size; compression is not guaranteed with encrypted or pre-compressed data.",
        },
        solution: {
          language: "bash",
          code: "cat > plan.txt <<'EOF'\nRAW image 1TB x2 copies = 2TB + analysis 1TB => 3TB free minimum\nFormat E01 if tools support: compression + embedded hashes\nHardware write blocker, serial logged; hash during + after\nEOF\ncat plan.txt",
          explanation: {
            ar: "تخطيط المساحة قبل البدء يمنع توقفًا منتصف تصوير لا يمكن إعادته بسهولة.",
            en: "Planning space before starting prevents a mid-imaging stop that may be hard to redo.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الصورة الجنائية بتًا ببت تشمل المحذوف وغير المخصص.",
      "مانع الكتابة قبل أي توصيل لقرص قضية، وموثق دائمًا.",
      "RAW بسيط واسع التوافق، وE01 يضغط ويخزن بصمات وبيانات.",
      "بصمة أثناء التصوير وبعده، ونسختان على وسيطين.",
      "أصل مختوم، صورة أم مختومة، وتحليل على نسخة عمل.",
    ],
    takeawaysEn: [
      "A forensic image is bit-for-bit, including deleted and unallocated.",
      "Write blocker before connecting any case disk, always documented.",
      "RAW is simple and universal; E01 compresses and embeds hashes/data.",
      "Hash during and after imaging; two copies on two media.",
      "Sealed original, sealed master, analysis on a working copy.",
    ],
    glossary: [
      {
        term: "Forensic Image",
        termAr: "الصورة الجنائية",
        definition: {
          ar: "نسخة بتًا ببت من وسيط تخزين كامل.",
          en: "A bit-for-bit copy of entire storage media.",
        },
      },
      {
        term: "Write Blocker",
        termAr: "مانع الكتابة",
        definition: {
          ar: "عتاد أو برنامج يرفض الكتابة على دليل أثناء قراءته.",
          en: "Hardware or software refusing writes to evidence while reading it.",
        },
      },
      {
        term: "Unallocated Space",
        termAr: "المساحة غير المخصصة",
        definition: {
          ar: "مناطق لا يملكها ملف حالي وقد تحمل بقايا محذوفة.",
          en: "Areas no current file owns, possibly holding deleted remnants.",
        },
      },
      {
        term: "Logical Acquisition",
        termAr: "الجمع المنطقي",
        definition: {
          ar: "أخذ ملفات أو قسم محدد فقط مع توثيق الحدود.",
          en: "Taking only files or a partition, limits documented.",
        },
      },
      {
        term: "Sector",
        termAr: "القطاع",
        definition: {
          ar: "أصغر وحدة تخزين يقرأها القرص، غالبًا 512 أو 4096 بايت.",
          en: "Smallest unit a disk reads, usually 512 or 4096 bytes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# تصوير تجريبي وتحقق\n# dd if=disk.raw of=disk-copy.raw bs=512\n# sha256sum disk.raw disk-copy.raw  # يجب أن تتطابقا",
    quiz: [
      {
        questionAr: "لماذا لا يكفي نسخ الملفات الظاهرة جنائيًا؟",
        questionEn: "Why is copying visible files forensically insufficient?",
        optionsAr: [
          "لأن النسخ أبطأ من التصوير في كل الحالات",
          "لأن الملفات الظاهرة لا تُفتح بعد نسخها أبدًا",
          "لأن أنظمة التشغيل تمنع نسخ الملفات الظاهرة",
          "يفقد المحذوف وغير المخصص والأوقات الأصلية",
        ],
        optionsEn: [
          "Because copying is always slower than imaging",
          "Because visible files never open after copying",
          "Because operating systems block copying visible files",
          "It loses deleted, unallocated, and original times",
        ],
        answer: 3,
        explanationAr:
          "الدليل قد يكون محذوفًا أو في مساحة غير مخصصة؛ الصورة الكاملة تحفظه.",
        explanationEn:
          "Evidence may be deleted or in unallocated space; a full image preserves it.",
      },
      {
        questionAr: "وظيفة مانع الكتابة (Write Blocker) الأساسية؟",
        questionEn: "The core function of a write blocker?",
        optionsAr: [
          "تسريع قراءة القرص بضغط البيانات أثناء النقل",
          "تشفير الصورة حتى لا يقرأها إلا المحقق",
          "إصلاح القطاعات التالفة في قرص يحتضر تلقائيًا حتى لو ناقضته مصادر مستقلة متعددة موثقة",
          "منع أي كتابة على الأصل أثناء قراءته وتصويره",
        ],
        optionsEn: [
          "Speeding reads by compressing data in transit",
          "Encrypting the image so only the investigator reads it",
          "Automatically repairing bad sectors on a dying disk even if multiple documented independent sources contradict it",
          "Preventing any write to the original while reading/imaging",
        ],
        answer: 3,
        explanationAr: "المانع يحمي سلامة الأصل من نظام التحليل نفسه.",
        explanationEn:
          "The blocker protects original integrity from the analysis system itself.",
      },
      {
        questionAr: "بصمة نسخة العمل اختلفت عن بصمة الصورة الأم. التصرف؟",
        questionEn: "Working copy hash differs from master image hash. Action?",
        optionsAr: [
          "التحليل على أي حال فالفرق غالبًا غير مهم اعتمادًا على الانطباع وحده دون دليل موثق",
          "تعديل البصمة المسجلة لتطابق النسخة الجديدة",
          "التوقف وعدم التحليل وإعادة النسخ والتحقق والتوثيق",
          "حذف الصورة الأم لأنها أصبحت مشكوكًا فيها",
        ],
        optionsEn: [
          "Analyze anyway; the difference is probably minor relying on impression alone without documented evidence",
          "Edit the recorded hash to match the new copy",
          "Stop, do not analyze, re-copy, verify, and document",
          "Delete the master image as now suspect",
        ],
        answer: 2,
        explanationAr:
          "اختلاف البصمة يعني نسخة غير مطابقة؛ لا تحليل على دليل مشكوك السلامة.",
        explanationEn:
          "A hash mismatch means a non-identical copy; never analyze evidence of doubtful integrity.",
      },
      {
        questionAr: "متى تكون النسخة المنطقية خيارًا مقبولًا؟",
        questionEn: "When is a logical acquisition acceptable?",
        optionsAr: [
          "حين تكون مستعجلًا ولا تريد انتظار التصوير",
          "حين يستحيل الكامل كسحابة أو هاتف، مع توثيق الحدود",
          "حين يكون القرص كبيرًا ومساحتك محدودة فقط",
          "حين تظن أن المحذوف غير مهم في هذه القضية",
        ],
        optionsEn: [
          "When you are rushed and dislike waiting",
          "When full is impossible (cloud/phone), limits documented",
          "When the disk is large and your space is limited",
          "When you think deleted data is unimportant here",
        ],
        answer: 1,
        explanationAr:
          "الاستحالة الموثقة تبرر المنطقي؛ الاستعجال والظن لا يبرران فقدان دليل.",
        explanationEn:
          "Documented impossibility justifies logical; haste and assumptions do not justify losing evidence.",
      },
    ],
  },
];
