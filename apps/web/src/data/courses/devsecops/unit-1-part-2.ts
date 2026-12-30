import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "sast-semgrep-codeql",
    titleAr: "الفحص الثابت للشيفرة SAST: Semgrep وCodeQL من الصفر",
    titleEn:
      "Static Application Security Testing (SAST): Semgrep and CodeQL from Zero",
    summaryAr:
      "الفحص الثابت لأمن التطبيقات (Static Application Security Testing, SAST) يقرأ شيفرتك دون تشغيلها ويبحث عن أنماط خطرة: حقن SQL، تنفيذ أوامر، تشفير ضعيف. تتعلم Semgrep بقواعده القابلة للكتابة بنفسك، وCodeQL بتحليله العميق لتدفق البيانات، وكيف تفرز النتائج وتدير الإيجابيات الكاذبة.",
    summaryEn:
      "Static application security testing (SAST) reads your code without running it, hunting dangerous patterns: SQL injection, command execution, weak crypto. You learn Semgrep with rules you write yourself, CodeQL with deep data-flow analysis, and how to triage findings and manage false positives.",
    duration: "85 دقيقة",
    source: "https://semgrep.dev/docs/",
    prerequisitesAr: [
      "أساسيات لغة برمجة واحدة على الأقل وقراءة شيفرة بسيطة.",
      "درس البوابة الأمنية: فهم فكرة فشل الأنبوب عند عتبة.",
    ],
    prerequisitesEn: [
      "Basics of at least one programming language and reading simple code.",
      "The security-gate lesson: pipeline failure at a threshold.",
    ],
    objectivesAr: [
      "شرح كيف يعمل SAST وحدوده مقارنة بالفحص الديناميكي.",
      "كتابة قاعدة Semgrep مخصصة واختبارها على مثال آمن وخطير.",
      "فهم تحليل تدفق البيانات في CodeQL: مصدر ومصرف وتنقية.",
      "فرز النتائج وتصنيفها: حقيقية، كاذبة، مقبولة المخاطرة.",
      "دمج SAST في الأنبوب بعتبة وعرض النتائج في طلب السحب.",
    ],
    objectivesEn: [
      "Explain how SAST works and its limits versus dynamic testing.",
      "Write a custom Semgrep rule and test it on safe and dangerous examples.",
      "Understand CodeQL data-flow analysis: source, sink, sanitizer.",
      "Triage findings: true positive, false positive, accepted risk.",
      "Integrate SAST into the pipeline with a threshold and PR annotations.",
    ],
    explanationAr: [
      "تخيل مراجعًا يقرأ كل سطر كتبته قبل تشغيل البرنامج، يعرف أنماط الكوارث: دمج مدخلات المستخدم مباشرة في استعلام قاعدة بيانات (حقن SQL)، أو تمريرها لأمر نظام (حقن أوامر)، أو استخدام دالة تجزئة مكسورة لكلمات المرور. هذا هو الفحص الثابت لأمن التطبيقات (Static Application Security Testing, SAST): تحليل الشيفرة المصدرية دون تنفيذها. ميزته السرعة والتوقيت المبكر — يعمل في محررك وعلى كل طلب سحب — وحدّه أنه لا يرى سلوك وقت التشغيل ولا إعدادات الخادم، فلا يغني عن بقية الفحوص.",
      "أداتان تهيمنان على المجال المفتوح. Semgrep يطابق أنماطًا بنيوية تشبه الشيفرة نفسها: تكتب القاعدة بلغة مشروعك تقريبًا، فيجدها بسرعة عبر لغات كثيرة، وهو ممتاز لقواعد فريقك الخاصة. CodeQL من GitHub يحوّل الشيفرة إلى قاعدة بيانات قابلة للاستعلام ويتتبع تدفق البيانات (Data Flow / Taint Tracking): من أين جاءت البيانات الملوثة (المصدر Source) إلى أين تصل خطرة (المصرف Sink) وهل مرت بتنقية (Sanitizer) في الطريق. CodeQL أعمق وأبطأ، وSemgrep أسرع وأقرب ليد المطور؛ فرق كثيرة تشغّل الاثنين.",
      "العدو الأول لSAST هو الإيجابيات الكاذبة (False Positives): تنبيهات على شيفرة آمنة فعلًا. إن غرق المطورون فيها عطّلوا الأداة أو تجاهلوها، فمات البرنامج الأمني كله. العلاج منهجي: ابدأ بقواعد عالية الثقة فقط، راجع كل نتيجة ووثّق الكاذبة بسبب مكتوب بجانب السطر، وقِس نسبة الكاذبة واجعل خفضها هدفًا. فاحص يصرخ مئة مرة كذبًا لن يُصدق في المرة الحقيقية.",
    ],
    explanationEn: [
      "Imagine a reviewer reading every line before the program runs, knowing disaster patterns: concatenating user input into a database query (SQL injection), passing it to a system command (command injection), or hashing passwords with a broken function. That is static application security testing (SAST): analyzing source code without executing it. Its strength is speed and early timing — in your editor and on every pull request — and its limit is blindness to runtime behavior and server configuration, so it never replaces other checks.",
      "Two open tools dominate. Semgrep matches structural patterns that look like code itself: you write the rule almost in your project's language, it runs fast across many languages, and it excels at your team's custom rules. GitHub's CodeQL turns code into a queryable database and tracks data flow (taint tracking): where tainted data originates (source), where it lands dangerously (sink), and whether it passed a sanitizer on the way. CodeQL is deeper and slower, Semgrep faster and closer to the developer's hand; many teams run both.",
      "SAST's first enemy is false positives: alerts on actually-safe code. If developers drown in them they disable or ignore the tool, and the whole security program dies. The cure is methodical: start with high-confidence rules only, review every finding, document false ones with a written reason beside the line, and measure the false-positive rate as a target to reduce. A scanner that cries wolf a hundred times will not be believed on the real one.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: نمط خطير وآمن جنبًا إلى جنب",
          en: "From zero: dangerous and safe patterns side by side",
        },
        paragraphs: {
          ar: [
            "حقن SQL (SQL Injection) أشهر مثال: بناء الاستعلام بدمج نص المستخدم يسمح للمهاجم بتغيير منطق الاستعلام نفسه، كإدخال ‎' OR '1'='1‎ فيرجع كل الصفوف. العلاج الاستعلامات المُعلمة (Parameterized Queries): ترسل القيمة منفصلة عن نص الاستعلام فلا تُفسر كشيفرة أبدًا. اقرأ النسختين وقارن: الفرق سطر واحد، والأثر بين اختراق كامل وأمان.",
            "هذا بالضبط ما تبحث عنه قواعد SAST: دالة خطرة (execute) تصلها بيانات غير موثوقة دون تنقية. القاعدة الجيدة لا تنبه على كل execute، بل على execute التي يتدفق إليها إدخال مستخدم — وهنا يتفوق تتبع التدفق على مطابقة النص البسيطة.",
          ],
          en: [
            "SQL injection is the classic example: building a query by concatenating user text lets an attacker change the query's logic itself, entering ' OR '1'='1 to return every row. The cure is parameterized queries: the value travels separately from query text and is never interpreted as code. Read both versions and compare: one line of difference, between full breach and safety.",
            "This is exactly what SAST rules hunt: a dangerous function (execute) reached by untrusted data without sanitization. A good rule does not flag every execute, only one user input flows into — where flow tracking beats simple text matching.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خطير: دمج إدخال المستخدم في الاستعلام (حقن SQL)\nname = request.args["name"]\ncursor.execute("SELECT * FROM users WHERE name = \'" + name + "\'")\n\n# آمن: استعلام مُعلم — القيمة منفصلة عن نص الاستعلام\ncursor.execute("SELECT * FROM users WHERE name = ?", (name,))',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) إدخال مستخدم من طلب الويب: مصدر ملوث. (2) دمجه نصيًا في الاستعلام: مصرف خطير، والقاعدة تنبه هنا. (3) النسخة الآمنة بعلامة استفهام وقيمة منفصلة: قاعدة البيانات تعاملها بيانات لا شيفرة، فلا تنبيه.",
            en: "Line by line: (1) user input from the web request: a tainted source. (2) concatenated into the query: a dangerous sink, the rule alerts here. (3) the safe version with a placeholder and separate value: the database treats it as data, not code, so no alert.",
          },
          expectedOutput:
            "# مخرجات توضيحية لقاعدة SAST (الأداة غير مثبّتة في بيئة الدرس):\n# ERROR python.sql-injection: سطر 3 — إدخال مستخدم يتدفق إلى execute\n# السطر الآمن الأخير: لا تنبيه",
        },
        callout: {
          kind: "security",
          title: {
            ar: "SAST لا يرى كل شيء",
            en: "SAST does not see everything",
          },
          body: {
            ar: "عيوب منطق الأعمال (خصم يطبق مرتين) وإعدادات خادم خاطئة وثغرات تبعيات لا تظهر في SAST. هو طبقة واحدة في دفاع متعدد الطبقات (Defense in Depth).",
            en: "Business-logic flaws (a discount applied twice), server misconfiguration, and dependency flaws do not appear in SAST. It is one layer in defense in depth.",
          },
        },
      },
      {
        title: {
          ar: "اكتب قاعدتك الأولى في Semgrep",
          en: "Write your first Semgrep rule",
        },
        paragraphs: {
          ar: [
            "قاعدة Semgrep ملف YAML: معرّف، نمط يشبه الشيفرة مع متغيرات ‎$X‎ تلتقط أي تعبير، رسالة، وخطورة. المثال يمنع استخدام MD5 لتجزئة كلمات المرور — دالة مكسورة سريعة تسمح بكسر الملايين في الثانية. لاحظ أن النمط بنيوي لا نصي: يطابق الاستدعاء مهما كانت المسافات أو أسماء المتغيرات.",
            "اختبر القاعدة دائمًا بمثالين: واحد خطير يجب أن تنبه عليه، وواحد آمن يجب أن تصمت عنه. قاعدة بلا اختبارين قد تصمت عن الكارثة أو تصرخ على كل شيء، وكلاهما يقتل الثقة بالأداة.",
          ],
          en: [
            "A Semgrep rule is a YAML file: an id, a code-like pattern with $X metavariables capturing any expression, a message, and severity. The example bans MD5 for password hashing — a broken, fast function allowing millions of guesses per second. Note the pattern is structural, not textual: it matches the call whatever the spacing or variable names.",
            "Always test a rule with two examples: one dangerous it must flag, one safe it must stay silent on. An untested rule may stay silent on disaster or scream at everything; both kill trust in the tool.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# قاعدة Semgrep: منع MD5 في تجزئة كلمات المرور\nrules:\n  - id: no-md5-password\n    languages: [python]\n    severity: ERROR\n    message: >-\n      MD5 مكسورة وسريعة؛ استخدم bcrypt أو argon2 لكلمات المرور\n    pattern-either:\n      - pattern: hashlib.md5($X)\n      - pattern: hashlib.new("md5", $X)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) معرّف القاعدة ولغتها وخطورتها المانعة. (2) رسالة تشرح البديل لا المشكلة فقط — المطور يحتاج طريقًا لا لومًا. (3) نمطان بديلان لطريقتي استدعاء MD5، و‎$X‎ يلتقط أي وسيط. تشغيلها: semgrep --config rule.yml .",
            en: "Line by line: (1) rule id, language, blocking severity. (2) a message explaining the alternative, not just the problem — developers need a path, not blame. (3) two alternative patterns for both MD5 call styles, $X capturing any argument. Run it: semgrep --config rule.yml .",
          },
          expectedOutput:
            "# مخرجات توضيحية (Semgrep غير مثبّت هنا):\n# app/auth.py:12 ERROR no-md5-password\n# 1 finding. النسخة الآمنة بـbcrypt: لا تنبيه",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "رسالة القاعدة تعلّم أو تُتجاهل",
            en: "A rule message teaches or gets ignored",
          },
          body: {
            ar: "اكتب في رسالة كل قاعدة: ما الخطر، وما البديل الآمن، ورابط شرح داخلي. رسالة «ممنوع» وحدها تولّد تجاوزات لا إصلاحات.",
            en: "Write in every rule message: the danger, the safe alternative, and an internal explanation link. A bare 'forbidden' message breeds overrides, not fixes.",
          },
        },
      },
      {
        title: {
          ar: "CodeQL وتتبع التدفق، والفرز العملي",
          en: "CodeQL data flow and practical triage",
        },
        paragraphs: {
          ar: [
            "CodeQL يبني قاعدة بيانات من شيفرتك ثم يستعلم عن مسارات تدفق: مصدر ملوث (طلب ويب) يصل مصرفًا خطيرًا (استعلام، أمر نظام، إخراج HTML) دون منقٍّ. لهذا يجد ثغرات تعبر دوال وملفات متعددة لا تراها مطابقة نمط محلية. تفعيله على GitHub خطوات: إعدادات المستودع، Code scanning، اختيار CodeQL، فيعمل على كل طلب سحب وتظهر النتائج تعليقات على الأسطر نفسها.",
            "الفرز (Triage) عمل أسبوعي قصير: كل نتيجة جديدة تصنف حقيقية فتُصلح بموعد، أو كاذبة فتُوثق بسبب بجانب السطر، أو مخاطرة مقبولة بقرار مكتوب وتاريخ مراجعة. تراكم نتائج غير مفرزة شهرًا يعني أن البوابة صارت ديكورًا.",
          ],
          en: [
            "CodeQL builds a database from your code and queries flow paths: a tainted source (web request) reaching a dangerous sink (query, system command, HTML output) without a sanitizer. So it finds flaws crossing multiple functions and files that local pattern matching misses. Enabling it on GitHub: repository settings, Code scanning, choose CodeQL; it runs on every pull request and annotates the exact lines.",
            "Triage is a short weekly job: each new finding is classified true and fixed by a date, false and documented with a reason beside the line, or accepted risk with a written decision and review date. A month of untriaged findings means the gate has become decoration.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# تفعيل CodeQL في GitHub Actions — تحليل عميق عند كل طلب سحب\nname: codeql\non: [pull_request]\npermissions:\n  contents: read\n  security-events: write   # لرفع النتائج لتبويب الأمان\njobs:\n  analyze:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: github/codeql-action/init@v3\n        with: { languages: python }   # لغات مشروعك\n      - uses: github/codeql-action/analyze@v3",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) يعمل عند طلبات السحب بصلاحية كتابة أحداث الأمان فقط. (2) init يجهز قاعدة بيانات الشيفرة للغات المختارة. (3) analyze يشغّل الاستعلامات ويرفع النتائج لتبويب Security وتعليقات طلب السحب. ملاحظة: لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) runs on pull requests with only security-events write permission. (2) init prepares the code database for chosen languages. (3) analyze runs queries and uploads results to the Security tab and PR annotations. Note: not run here; output is illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: تبويب Security ← Code scanning alerts\n# High: SQL injection في app/search.py:42 — مسار تدفق كامل معروض",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ابدأ بقواعد عالية الثقة",
            en: "Start with high-confidence rules",
          },
          body: {
            ar: "فعّل مجموعات القواعد الافتراضية الموثوقة أولًا (مثل p/owasp-top-ten في Semgrep) وقِس الضجيج أسبوعين قبل التوسع.",
            en: "Enable trusted default rule packs first (such as Semgrep p/owasp-top-ten) and measure noise for two weeks before expanding.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "Semgrep مقابل CodeQL: متى تختار أيهما؟",
          en: "Semgrep vs CodeQL: when to choose which?",
        },
        headers: {
          ar: ["الوجه", "Semgrep", "CodeQL"],
          en: ["Aspect", "Semgrep", "CodeQL"],
        },
        rows: [
          {
            cellsAr: [
              "الآلية",
              "مطابقة أنماط بنيوية سريعة",
              "قاعدة بيانات شيفرة وتتبع تدفق بيانات",
            ],
            cellsEn: [
              "Mechanism",
              "Fast structural pattern matching",
              "Code database and data-flow tracking",
            ],
          },
          {
            cellsAr: [
              "كتابة قواعد خاصة",
              "سهلة بلغة تشبه الشيفرة",
              "استعلامات QL تحتاج تعلمًا",
            ],
            cellsEn: [
              "Custom rules",
              "Easy, code-like language",
              "QL queries need learning",
            ],
          },
          {
            cellsAr: [
              "العمق",
              "محلي غالبًا داخل الدالة",
              "يعبر دوال وملفات متعددة",
            ],
            cellsEn: [
              "Depth",
              "Mostly local within a function",
              "Crosses functions and files",
            ],
          },
          {
            cellsAr: ["السرعة", "ثوانٍ، مناسب للمحرر", "دقائق، مناسب للأنبوب"],
            cellsEn: [
              "Speed",
              "Seconds, editor-friendly",
              "Minutes, pipeline-friendly",
            ],
          },
          {
            cellsAr: [
              "الأفضل ل",
              "قواعد الفريق والمنع السريع",
              "ثغرات تدفق معقدة وتدقيق عميق",
            ],
            cellsEn: [
              "Best for",
              "Team rules and fast bans",
              "Complex flow flaws and deep audit",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تشغيل كل القواعد من اليوم الأول",
          en: "Enabling every rule on day one",
        },
        body: {
          ar: "آلاف التنبيهات دفعة واحدة تعني تجاهلًا جماعيًا. ابدأ عالي الثقة، افرز، ثم وسّع تدريجيًا بقياس نسبة الكاذبة.",
          en: "Thousands of alerts at once mean collective ignoring. Start high-confidence, triage, then expand gradually while measuring the false rate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قمع النتائج بلا سبب مكتوب",
          en: "Suppressing findings with no written reason",
        },
        body: {
          ar: "تعليق تجاهل بلا مبرر يخفي ثغرة حقيقية مستقبلًا ولا يعرف أحد لماذا. كل قمع: سبب واسم وتاريخ.",
          en: "An ignore comment without justification may hide a real flaw later and nobody knows why. Every suppression: reason, name, date.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "اعتبار SAST النظيف شهادة أمان",
          en: "Treating clean SAST as a security certificate",
        },
        body: {
          ar: "SAST أعمى عن منطق الأعمال والإعدادات والتبعيات. نظافته طبقة واحدة لا حكم نهائي على أمان المنتج.",
          en: "SAST is blind to business logic, configuration, and dependencies. Its cleanliness is one layer, not a final verdict on product security.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قاعدة منع تنفيذ الأوامر",
          en: "A command-execution ban rule",
        },
        prompt: {
          ar: "اكتب قاعدة Semgrep تمنع os.system في Python برسالة تقترح subprocess بقائمة وسائط، واختبرها ذهنيًا على مثالين: خطير وآمن.",
          en: "Write a Semgrep rule banning os.system in Python with a message suggesting subprocess with an argument list, and mentally test it on dangerous and safe examples.",
        },
        requirements: {
          ar: [
            "قاعدة YAML كاملة بمعرّف ورسالة وخطورة",
            "مثال خطير تنبه عليه ومثال آمن تصمت عنه",
            "شرح لماذا قائمة الوسائط آمنة",
          ],
          en: [
            "A complete YAML rule with id, message, severity",
            "A dangerous example it flags and a safe one it ignores",
            "Why an argument list is safe",
          ],
        },
        hint: {
          ar: 'النمط os.system($X) يكفي للبداية؛ الآمن subprocess.run(["ls", path]) بلا shell=True.',
          en: "The pattern os.system($X) suffices to start; safe is subprocess.run(['ls', path]) without shell=True.",
        },
        solution: {
          language: "yaml",
          code: 'rules:\n  - id: no-os-system\n    languages: [python]\n    severity: ERROR\n    message: os.system يمرر النص لصدفة النظام؛ استخدم subprocess.run بقائمة وسائط\n    pattern: os.system($X)\n# خطير: os.system("ls " + folder) ← تنبيه\n# آمن: subprocess.run(["ls", folder]) ← صمت',
          explanation: {
            ar: "قائمة الوسائط لا تمر بصدفة نظام (Shell) فلا تُفسر الرموز الخاصة أوامر، بينما os.system يسلّم النص كاملًا للصدفة فيفتح حقن الأوامر.",
            en: "An argument list never passes through a shell, so special characters are not interpreted as commands, while os.system hands the whole string to the shell, opening command injection.",
          },
        },
      },
      {
        title: {
          ar: "افرِز خمس نتائج",
          en: "Triage five findings",
        },
        prompt: {
          ar: "نتائج: حقن SQL حقيقي، MD5 لاسم ملف مؤقت لا لكلمة مرور، مفتاح تجريبي في اختبارات، تنفيذ أمر بمدخل ثابت، تجزئة SHA1 لكلمات مرور قديمة. صنف كلًا وبرر.",
          en: "Findings: real SQL injection, MD5 for a temp filename not passwords, a test key in tests, command execution with constant input, SHA1 hashing of legacy passwords. Classify and justify each.",
        },
        requirements: {
          ar: [
            "تصنيف كل نتيجة: حقيقية/كاذبة/مقبولة",
            "مبرر جملة لكل تصنيف",
            "موعد إصلاح للحقيقية",
          ],
          en: [
            "Classify each: true/false/accepted",
            "One-sentence justification each",
            "A fix date for true positives",
          ],
        },
        hint: {
          ar: "السياق يحسم: MD5 لاسم ملف ليست كMD5 لكلمة مرور؛ اسأل دائمًا: ما البيانات ومن يتحكم بها؟",
          en: "Context decides: MD5 for a filename is not MD5 for passwords; always ask what data and who controls it.",
        },
        solution: {
          language: "text",
          code: "# حقن SQL: حقيقية — إصلاح فوري بموعد\n# MD5 لاسم مؤقت: كاذبة سياقيًا — توثيق بسبب بجانب السطر\n# مفتاح اختبارات: كاذبة إن كان مزيفًا ومقيدًا ببيئة الاختبار\n# أمر بمدخل ثابت: كاذبة — لا بيانات مستخدم تصل المصرف\n# SHA1 لكلمات مرور: حقيقية — خطة ترحيل إلى argon2 بموعد",
          explanation: {
            ar: "الفرز الجيد يفرق بين النمط والخطر الفعلي: نفس الدالة قد تكون كارثة أو بريئة بحسب البيانات المتدفقة إليها وسياق استخدامها.",
            en: "Good triage separates pattern from actual danger: the same function can be disaster or innocent depending on data flowing into it and usage context.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SAST يقرأ الشيفرة دون تشغيلها فيجد أنماطًا خطرة مبكرًا ورخيصًا.",
      "Semgrep لقواعد فريقك السريعة، وCodeQL لتتبع تدفق عميق عبر الملفات.",
      "المصدر والمصرف والمنقّي مفاهيم تحليل التدفق التي تفسر كل نتيجة.",
      "الإيجابيات الكاذبة تقتل برامج SAST؛ ابدأ عالي الثقة وافرز أسبوعيًا.",
      "كل قمع نتيجة يحتاج سببًا مكتوبًا، وكل قاعدة رسالة تعلّم البديل الآمن.",
    ],
    takeawaysEn: [
      "SAST reads code without running it, finding dangerous patterns early and cheaply.",
      "Semgrep for fast team rules, CodeQL for deep flow tracking across files.",
      "Source, sink, and sanitizer are the flow concepts explaining every finding.",
      "False positives kill SAST programs; start high-confidence and triage weekly.",
      "Every suppression needs a written reason; every rule message teaches the safe alternative.",
    ],
    glossary: [
      {
        term: "SAST",
        termAr: "الفحص الثابت لأمن التطبيقات",
        definition: {
          ar: "تحليل الشيفرة المصدرية دون تنفيذها بحثًا عن أنماط خطرة.",
          en: "Analyzing source code without executing it for dangerous patterns.",
        },
      },
      {
        term: "Taint Tracking",
        termAr: "تتبع التلوث",
        definition: {
          ar: "تتبع بيانات غير موثوقة من مصدرها إلى مصرف خطير.",
          en: "Tracking untrusted data from its source to a dangerous sink.",
        },
      },
      {
        term: "Source / Sink",
        termAr: "المصدر / المصرف",
        definition: {
          ar: "مدخل بيانات غير موثوقة / دالة خطيرة تصلها البيانات.",
          en: "Untrusted data entry / dangerous function data reaches.",
        },
      },
      {
        term: "False Positive",
        termAr: "إيجابية كاذبة",
        definition: {
          ar: "تنبيه على شيفرة آمنة فعلًا.",
          en: "An alert on actually-safe code.",
        },
      },
      {
        term: "Parameterized Query",
        termAr: "الاستعلام المُعلم",
        definition: {
          ar: "استعلام ترسل قيمه منفصلة فلا تُفسر كشيفرة.",
          en: "A query whose values travel separately, never interpreted as code.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# محاكاة مبسّطة لقاعدة SAST: أنماط خطرة في نص شيفرة\ncode_lines = [\n    'cursor.execute(\"SELECT * FROM u WHERE n=\" + name)',\n    'cursor.execute(\"SELECT * FROM u WHERE n=?\", (name,))',\n    'hashlib.md5(password.encode())',\n    'bcrypt.hashpw(password, bcrypt.gensalt())',\n]\nfor i, line in enumerate(code_lines, 1):\n    alert = (\"execute\" in line and \"+\" in line) or \"md5(\" in line\n    print(f\"line {i}: {'ALERT' if alert else 'ok'}\")\n# المخرجات الحرفية عند التشغيل:\n# line 1: ALERT\n# line 2: ok\n# line 3: ALERT\n# line 4: ok",
    quiz: [
      {
        questionAr: "ما الفرق الجوهري بين SAST والفحص الديناميكي؟",
        questionEn: "The core difference between SAST and dynamic testing?",
        optionsAr: [
          "SAST يحلل الشيفرة دون تشغيل، والديناميكي يهاجم التطبيق العامل",
          "SAST أغلى دائمًا ولا يعمل إلا على خوادم كبيرة، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "الديناميكي يقرأ الشيفرة والثابت يشغّل التطبيق، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "لا فرق؛ الاسمان لشيء واحد تمامًا في كل السياقات، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "SAST analyzes code without running it; dynamic attacks the running app",
          "SAST is always pricier and needs big servers in all cases and contexts without any exception",
          "Dynamic reads code and static runs the app whatever the system size or runtime environment",
          "No difference; both names mean exactly the same thing as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "التوقيت والمنظور مختلفان: شيفرة قبل التشغيل مقابل سلوك أثناء التشغيل، ويكملان بعضهما.",
        explanationEn:
          "Timing and viewpoint differ: code before execution versus behavior during execution; they complement each other.",
      },
      {
        questionAr: "قاعدة Semgrep الجيدة تتميز بأنها:",
        questionEn: "A good Semgrep rule is distinguished by:",
        optionsAr: [
          "تنبه على كل استدعاء للدالة مهما كان السياق، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "لها مثال خطير تنبه عليه وآمن تصمت عنه ورسالة تعلّم البديل",
          "مكتوبة بلغة معقدة لا يفهمها المطورون أبدًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "تعمل مرة واحدة سنويًا على فرع قديم، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Flagging every call of the function regardless of context in all cases and contexts without any exception",
          "Having a dangerous example it flags, a safe one it ignores, and a message teaching the alternative",
          "Being written in a complex language developers never understand whatever the system size or runtime environment",
          "Running once a year on an old branch as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "الاختباران والرسالة التعليمية ما يبقي الثقة بالأداة حية.",
        explanationEn:
          "The two tests and teaching message keep trust in the tool alive.",
      },
      {
        questionAr: "في تحليل التدفق، «المنقّي» (Sanitizer) هو:",
        questionEn: "In flow analysis, a sanitizer is:",
        optionsAr: [
          "برنامج حذف ملفات مؤقتة من القرص",
          "شخص ينظف مكاتب فريق التطوير",
          "خطوة تجعل البيانات آمنة قبل وصولها مصرفًا خطيرًا",
          "اسم آخر لقاعدة البيانات",
        ],
        optionsEn: [
          "A program deleting temp files from disk",
          "A person cleaning the dev team's offices",
          "A step making data safe before it reaches a dangerous sink",
          "Another name for the database",
        ],
        answer: 2,
        explanationAr:
          "كالاستعلام المُعلم أو ترميز الإخراج: يكسر مسار التلوث فلا تنبيه.",
        explanationEn:
          "Like parameterized queries or output encoding: it breaks the taint path, so no alert.",
      },
      {
        questionAr: "أخطر أثر لتراكم الإيجابيات الكاذبة دون فرز:",
        questionEn: "The worst effect of untriaged false positives piling up:",
        optionsAr: [
          "يزداد حجم المستودع قليلًا",
          "تصبح الشيفرة أسرع تلقائيًا",
          "تتحسن جودة التوثيق دون جهد",
          "يتجاهل الفريق الأداة كلها فتمر الثغرات الحقيقية",
        ],
        optionsEn: [
          "The repository grows slightly",
          "Code becomes faster automatically",
          "Documentation quality improves effortlessly",
          "The team ignores the tool entirely and real flaws pass",
        ],
        answer: 3,
        explanationAr:
          "فاحص يصرخ كذبًا لا يُصدق عند الحقيقة؛ الفرز الأسبوعي يحمي الثقة.",
        explanationEn:
          "A scanner crying wolf is disbelieved when real; weekly triage protects trust.",
      },
    ],
  },
  {
    slug: "sca-dependencies-dependabot-trivy",
    titleAr: "أمن التبعيات SCA: Dependabot وRenovate وTrivy وGrype من الصفر",
    titleEn:
      "Dependency Security (SCA): Dependabot, Renovate, Trivy, and Grype from Zero",
    summaryAr:
      "معظم شيفرة تطبيقك ليست من كتابتك: مكتبات خارجية (Dependencies) قد تحمل ثغرات معروفة. تحليل مكونات البرمجيات (Software Composition Analysis, SCA) يجرد تبعياتك ويقارنها بقواعد الثغرات. تتعلم Dependabot وRenovate للتحديث الآلي، وTrivy وGrype للفحص، وملفات القفل (Lockfiles) وأرقام CVE ودرجات CVSS.",
    summaryEn:
      "Most of your app's code is not yours: third-party dependencies that may carry known vulnerabilities. Software composition analysis (SCA) inventories dependencies and matches them against vulnerability databases. You learn Dependabot and Renovate for automated updates, Trivy and Grype for scanning, lockfiles, CVE IDs, and CVSS scores.",
    duration: "85 دقيقة",
    source: "https://docs.github.com/en/code-security/dependabot",
    prerequisitesAr: [
      "فهم أن التطبيقات تستخدم مكتبات خارجية بإصدارات محددة.",
      "درس البوابة الأمنية وطلبات السحب في GitHub.",
    ],
    prerequisitesEn: [
      "Understanding that apps use third-party libraries at pinned versions.",
      "The security-gate lesson and GitHub pull requests.",
    ],
    objectivesAr: [
      "شرح SCA ولماذا التبعيات سطح هجوم رئيسي.",
      "قراءة تنبيه ثغرة: CVE وCVSS والإصدار المُصلح.",
      "تفعيل Dependabot أو Renovate بتحديثات مجمعة مجدولة.",
      "فحص مشروع بTrivy أو Grype وقراءة التقرير وفرزه.",
      "فهم ملفات القفل والتبعيات المتعدية (Transitive).",
    ],
    objectivesEn: [
      "Explain SCA and why dependencies are a major attack surface.",
      "Read a vulnerability alert: CVE, CVSS, and the fixed version.",
      "Enable Dependabot or Renovate with grouped scheduled updates.",
      "Scan a project with Trivy or Grype, read and triage the report.",
      "Understand lockfiles and transitive dependencies.",
    ],
    explanationAr: [
      "تطبيق ويب نموذجي: شيفرتك أنت ربما 10%، والباقي مكتبات (Dependencies) جلبها مدير حزم مثل npm أو pip، وكل مكتبة تجلب مكتبات أخرى تسمى تبعيات متعدية (Transitive Dependencies) قد لا تعرف أسماءها أصلًا. إن اكتُشفت ثغرة في أي منها صارت ثغرة في تطبيقك، والمهاجم لا يهتم أنك لم تكتبها. تحليل مكونات البرمجيات (Software Composition Analysis, SCA) يجرد كل المكونات بإصداراتها الدقيقة ويقارنها بقواعد بيانات ثغرات معروفة.",
      "لكل ثغرة معروفة معرّف عالمي: الثغرات والتعرضات الشائعة (Common Vulnerabilities and Exposures, CVE) مثل CVE-2021-44228 الشهيرة في مكتبة Log4j، ودرجة خطورة بنظام تقييم الثغرات الشائع (Common Vulnerability Scoring System, CVSS) من 0 إلى 10. لكن الدرجة وحدها لا تحسم الأولوية: ثغرة 9.8 في مكتبة لا تصلها بيانات مهاجم أقل إلحاحًا من 7.5 في مسار مكشوف للإنترنت ويُستغل فعليًا. قوائم الاستغلال الفعلي مثل كتالوج CISA للثغرات المستغلة معروفة (Known Exploited Vulnerabilities, KEV) تساعد على هذا الفرز.",
      "الأدوات تنقسم وظيفتين: الفحص والتنبيه (Trivy وGrype وDependabot alerts) والتحديث الآلي (Dependabot وRenovate يفتحان طلبات سحب بترقية الإصدارات). الفحص بلا تحديث سريع قائمة أمنيات، والتحديث بلا اختبارات آلية مقامرة. والأساس الصامت: ملف القفل (Lockfile) الذي يثبت الإصدارات الدقيقة لكل تبعية متعدية، فبدونه يبني كل مطور وكل أنبوب نسخة مختلفة ولا يعرف أحد ما شُحن فعلًا.",
    ],
    explanationEn: [
      "A typical web app: your own code maybe 10%, the rest libraries fetched by a package manager like npm or pip, each pulling more called transitive dependencies whose names you may not even know. A flaw found in any becomes a flaw in your app, and attackers do not care that you did not write it. Software composition analysis (SCA) inventories every component at its exact version and matches it against known-vulnerability databases.",
      "Each known flaw has a global ID: common vulnerabilities and exposures (CVE), like the famous CVE-2021-44228 in Log4j, and a severity score under the common vulnerability scoring system (CVSS) from 0 to 10. But score alone does not set priority: a 9.8 in a library attacker data never reaches is less urgent than a 7.5 on an internet-exposed path being actively exploited. Actively-exploited lists like CISA's known exploited vulnerabilities (KEV) catalog help this triage.",
      "Tools split into two jobs: scanning and alerting (Trivy, Grype, Dependabot alerts) and automated updating (Dependabot and Renovate opening pull requests that bump versions). Scanning without fast updating is a wish list; updating without automated tests is gambling. The silent foundation is the lockfile pinning exact versions of every transitive dependency; without it each developer and pipeline builds something different and nobody knows what actually shipped.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: اقرأ تنبيه ثغرة كاملًا",
          en: "From zero: read a complete vulnerability alert",
        },
        paragraphs: {
          ar: [
            "تنبيه نموذجي يقول: الحزمة lodash إصدارك 4.17.20، ثغرة CVE-2021-23337، خطورة عالية CVSS 7.2، الإصلاح في 4.17.21. أربعة أسئلة فورية: هل نستخدم الدالة المصابة فعلًا؟ هل يصلها إدخال مهاجم؟ هل يوجد استغلال فعلي معروف؟ وما كلفة الترقية واختبارها؟ أغلب التنبيهات تُحسم بالترقية السريعة لأن الإصلاح إصدار رقعي صغير (Patch) مصمم للتوافق.",
            "واحذر التبعيات المتعدية: قد لا تعتمد على lodash مباشرة بل عبر مكتبة أخرى. أدوات SCA تعرض شجرة الاعتماد كاملة فتعرف أي ترقية مباشرة تسحب الإصلاح، أو تضيف تجاوز إصدار (Override) مؤقتًا موثقًا حتى تحدّث المكتبة الوسيطة.",
          ],
          en: [
            "A typical alert says: package lodash, your version 4.17.20, CVE-2021-23337, high severity CVSS 7.2, fixed in 4.17.21. Four immediate questions: do we actually use the vulnerable function? Does attacker input reach it? Is there known active exploitation? What does upgrading and testing cost? Most alerts resolve by quick upgrade because the fix is a small patch release designed for compatibility.",
            "Beware transitive dependencies: you may not depend on lodash directly but through another library. SCA tools show the full dependency tree so you know which direct upgrade pulls the fix, or add a documented temporary version override until the intermediate library updates.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '// مثال مبسط لتنبيه SCA — الحقول التي تقرأها أولًا\n{\n  "package": "lodash",\n  "installed": "4.17.20",\n  "fixedIn": "4.17.21",\n  "cve": "CVE-2021-23337",\n  "cvss": 7.2,\n  "path": ["my-app", "chart-lib", "lodash"]\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) الحزمة وإصدارك والإصدار المُصلح: مسافة الترقية رقعة واحدة. (2) معرّف CVE للبحث والتوثيق، وCVSS للخطورة الأولية. (3) مسار الاعتماد يكشف أنها متعدية عبر chart-lib، فالترقية المباشرة قد لا تكفي وحدها.",
            en: "Line by line: (1) package, your version, fixed version: upgrade distance is one patch. (2) CVE ID for lookup and records, CVSS for initial severity. (3) the dependency path reveals it is transitive via chart-lib, so a direct bump alone may not suffice.",
          },
          expectedOutput:
            "# مخرجات توضيحية لفرز التنبيه (لا أداة مشغّلة هنا):\n# القرار: ترقية chart-lib لأحدث إصدار يسحب lodash المُصلحة\n# اختبارات آلية خضراء ← دمج خلال يوم عمل",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "رقّع بسرعة، ورقِّ الكبير بخطة",
            en: "Patch fast, plan the big upgrades",
          },
          body: {
            ar: "الترقيات الرقاعية والأمنية ادمجها خلال أيام باختبارات آلية؛ الترقيات الكبرى الكاسرة (Major) خطط لها ربعيًا حتى لا تتراكم حتى تصبح مستحيلة.",
            en: "Merge patch and security upgrades within days behind automated tests; plan breaking major upgrades quarterly so they never accumulate into impossibility.",
          },
        },
      },
      {
        title: {
          ar: "التحديث الآلي: Dependabot وRenovate",
          en: "Automated updates: Dependabot and Renovate",
        },
        paragraphs: {
          ar: [
            "Dependabot مدمج في GitHub: ملف إعداد واحد يفتح طلبات سحب بترقيات مجدولة، ويمكن تجميعها (Grouping) حتى لا يغرق الفريق بعشرين طلبًا أسبوعيًا. Renovate بديل أقوى تخصيصًا يعمل على منصات متعددة وبقواعد دقيقة للدمج الآلي للرقعيات بعد اختبارات خضراء. القاعدة الذهبية: تحديثات صغيرة متكررة مملة أفضل من تحديث ضخم مرعب سنويًا — الملل هنا فضيلة أمنية.",
            "ملاحظة صدق: الإعداد التالي لم يُشغّل هنا بلا حساب GitHub؛ ستراه يعمل في تمرينك على مستودع تجريبي بإصدار قديم متعمد.",
          ],
          en: [
            "Dependabot is built into GitHub: one config file opens scheduled upgrade pull requests, groupable so the team is not flooded with twenty weekly PRs. Renovate is a more customizable alternative across platforms, with fine rules for auto-merging patches after green tests. Golden rule: small frequent boring updates beat one terrifying yearly mega-upgrade — boredom here is a security virtue.",
            "Honesty note: the config below was not run here without a GitHub account; you will see it work in your exercise on a test repo with a deliberately old version.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# .github/dependabot.yml — تحديثات أسبوعية مجمعة\nversion: 2\nupdates:\n  - package-ecosystem: npm      # نظام الحزم\n    directory: /\n    schedule: { interval: weekly }   # إيقاع أسبوعي هادئ\n    groups:\n      patches:                  # تجميع الرقعيات في طلب واحد\n        update-types: [patch]\n    open-pull-requests-limit: 5 # سقف يمنع الإغراق",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) نظام الحزم ومجلد المشروع. (2) جدول أسبوعي بدل تنبيهات يومية مرهقة. (3) تجميع التحديثات الرقاعية في طلب سحب واحد يراجع مرة. (4) سقف طلبات مفتوحة يحمي انتباه الفريق. تنبيهات الثغرات الأمنية تصل فورًا منفصلة عن هذا الجدول.",
            en: "Line by line: (1) package ecosystem and project directory. (2) weekly schedule instead of exhausting daily alerts. (3) grouping patch updates into one PR reviewed once. (4) an open-PR cap protecting team attention. Security vulnerability alerts arrive immediately, separate from this schedule.",
          },
          expectedOutput:
            "# مخرجات توضيحية: طلب سحب أسبوعي واحد «ترقية 6 حزم رقاعية»\n# اختبارات خضراء ← دمج. تنبيه CVE عالٍ ← طلب فوري منفصل",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "دمج آلي بلا اختبارات مقامرة",
            en: "Auto-merge without tests is gambling",
          },
          body: {
            ar: "الدمج الآلي للترقيات آمن فقط خلف اختبارات آلية ذات معنى تغطي المسارات الحرجة. بلا اختبارات، كل ترقية تحتاج مراجعة بشرية.",
            en: "Auto-merging upgrades is safe only behind meaningful automated tests covering critical paths. Without tests, every upgrade needs human review.",
          },
        },
      },
      {
        title: {
          ar: "الفحص في الأنبوب: Trivy وGrype",
          en: "Pipeline scanning: Trivy and Grype",
        },
        paragraphs: {
          ar: [
            "Trivy من Aqua فاحص شامل: تبعيات وصور حاويات وبنية تحتية وأسرار، وGrype من Anchore متخصص ثغرات الحزم مع Syft لتوليد قوائم المكونات. في الأنبوب: افحص ملفات المشروع عند طلب السحب بعتبة عالية فأعلى مع تجاهل ما لا إصلاح له بعد (Ignore Unfixed) حتى لا تعاقب الفريق على ثغرة بلا حل، لكن وثّقها وراقب صدور إصلاحها.",
            "واحذر فخ «الفحص النظيف»: قواعد الثغرات تتحدث يوميًا، فمشروع نظيف اليوم قد يصبح مكشوفًا غدًا دون تغيير سطر. لذلك فحص مجدول دوري على الفرع الرئيسي أيضًا، لا عند طلبات السحب فقط.",
          ],
          en: [
            "Trivy by Aqua is an all-in-one scanner: dependencies, container images, infrastructure, secrets. Grype by Anchore specializes in package vulnerabilities with Syft for bills of materials. In the pipeline: scan project files on pull requests at high-and-above, ignoring not-yet-fixable flaws so the team is not punished for a flaw with no cure — but document them and watch for fixes.",
            "Beware the clean-scan trap: vulnerability databases update daily, so a clean project today can be exposed tomorrow without a line changed. Hence scheduled scans of the main branch too, not only on pull requests.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# خطوة فحص تبعيات Trivy في الأنبوب\n- name: فحص التبعيات\n  uses: aquasecurity/trivy-action@0.24.0\n  with:\n    scan-type: fs\n    severity: HIGH,CRITICAL   # عتبة مانعة\n    ignore-unfixed: true      # لا منع لثغرة بلا إصلاح بعد\n    exit-code: '1'",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) فحص نظام ملفات المشروع وملفات القفل فيه. (2) العتبة عالية فأعلى. (3) تجاهل غير القابلة للإصلاح من المنع مع بقائها في التقرير. (4) رمز خروج مانع. لم يُشغّل هنا لغياب الأداة؛ المخرجات توضيحية.",
            en: "Line by line: (1) scan project files and their lockfiles. (2) threshold high and above. (3) unfixed flaws excluded from blocking but kept in the report. (4) blocking exit code. Not run here without the tool; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: lodash 4.17.20 CVE-2021-23337 HIGH مُصلحة في 4.17.21\n# النتيجة: فشل الأنبوب حتى الترقية",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملف القفل هو الحقيقة",
            en: "The lockfile is the truth",
          },
          body: {
            ar: "ثبّت ملف القفل في المستودع دائمًا وراجعه في طلبات السحب؛ بدونه لا يعرف أحد الإصدارات الفعلية المشحونة ولا يجدي أي فحص.",
            en: "Always commit the lockfile and review it in pull requests; without it nobody knows the actual shipped versions and scanning is pointless.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أدوات SCA: من يفعل ماذا؟",
          en: "SCA tools: who does what?",
        },
        headers: {
          ar: ["الأداة", "الوظيفة الأساسية", "ملاحظة اختيار"],
          en: ["Tool", "Core job", "Choosing note"],
        },
        rows: [
          {
            cellsAr: [
              "Dependabot",
              "تنبيهات وطلبات ترقية في GitHub",
              "الأسهل بداية لمستودعات GitHub",
            ],
            cellsEn: [
              "Dependabot",
              "Alerts and upgrade PRs in GitHub",
              "Easiest start for GitHub repos",
            ],
          },
          {
            cellsAr: [
              "Renovate",
              "ترقيات آلية بقواعد دقيقة متعددة المنصات",
              "لمن يحتاج تخصيصًا ودمجًا آليًا محكومًا",
            ],
            cellsEn: [
              "Renovate",
              "Automated upgrades, fine rules, multi-platform",
              "For customization and governed auto-merge",
            ],
          },
          {
            cellsAr: [
              "Trivy",
              "فحص تبعيات وصور وبنية وأسرار",
              "فاحص واحد شامل للأنبوب",
            ],
            cellsEn: [
              "Trivy",
              "Dependencies, images, IaC, secrets",
              "One all-in-one pipeline scanner",
            ],
          },
          {
            cellsAr: [
              "Grype + Syft",
              "فحص ثغرات + توليد SBOM",
              "ثنائي قوي لسلسلة الإمداد",
            ],
            cellsEn: [
              "Grype + Syft",
              "Vulnerability scan + SBOM generation",
              "Strong supply-chain pair",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تجاهل التبعيات المتعدية",
          en: "Ignoring transitive dependencies",
        },
        body: {
          ar: "معظم الثغرات تختبئ في تبعيات لم تخترها مباشرة. افحص الشجرة كاملة من ملف القفل لا قائمة المباشرة فقط.",
          en: "Most flaws hide in dependencies you never chose directly. Scan the full tree from the lockfile, not only direct ones.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الفرز بدرجة CVSS وحدها",
          en: "Triaging by CVSS alone",
        },
        body: {
          ar: "الاستغلال الفعلي وقابلية الوصول من الإنترنت يغيران الأولوية جذريًا. ادمج KEV وسياق الاستخدام في القرار.",
          en: "Active exploitation and internet reachability change priority radically. Fold KEV and usage context into the decision.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "ترقيات بلا اختبارات آلية",
          en: "Upgrades without automated tests",
        },
        body: {
          ar: "ترقية أمنية تكسر الإنتاج تدفع الفريق لإيقاف التحديثات كلها. اختبارات المسارات الحرجة شرط التحديث السريع الآمن.",
          en: "A security upgrade breaking production pushes teams to stop all updates. Critical-path tests are the condition for safe fast updating.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "فعّل Dependabot على مستودع تجريبي",
          en: "Enable Dependabot on a test repo",
        },
        prompt: {
          ar: "أنشئ مشروع Node صغيرًا بتبعية قديمة معروفة الثغرة، فعّل Dependabot بالإعداد من الدرس، ووثق التنبيه وطلب الترقية ثم ادمجه بعد اختبار بسيط.",
          en: "Create a small Node project with a known-vulnerable old dependency, enable Dependabot with the lesson config, document the alert and upgrade PR, then merge after a simple test.",
        },
        requirements: {
          ar: [
            "تنبيه ثغرة موثق بمعرّف CVE",
            "طلب ترقية مفتوح آليًا",
            "دمج بعد تحقق وملاحظة الإصدار الجديد في ملف القفل",
          ],
          en: [
            "A documented vulnerability alert with CVE ID",
            "An automatically opened upgrade PR",
            "Merge after verification, noting the new lockfile version",
          ],
        },
        hint: {
          ar: "إصدار lodash 4.17.20 مثال كلاسيكي آمن للتجربة في مستودع خاص لا ينشر شيئًا.",
          en: "lodash 4.17.20 is a classic safe example for a private test repo that publishes nothing.",
        },
        solution: {
          language: "json",
          code: '// package.json التجريبي — تبعية قديمة متعمدة للتعلم فقط\n{ "dependencies": { "lodash": "4.17.20" } }\n// المتوقع: تنبيه CVE-2021-23337 وطلب ترقية إلى 4.17.21 فأعلى',
          explanation: {
            ar: "التجربة في مستودع معزول لا يخدم مستخدمين، فتتعلم دورة التنبيه والترقية كاملة دون تعريض أي نظام حقيقي.",
            en: "The experiment lives in an isolated repo serving no users, so you learn the full alert-upgrade cycle without exposing any real system.",
          },
        },
      },
      {
        title: {
          ar: "افرِز ثلاثة تنبيهات بسياق",
          en: "Triage three alerts with context",
        },
        prompt: {
          ar: "تنبيهات: CVSS 9.8 في أداة بناء داخلية، و7.5 مستغلة فعليًا في مكتبة ويب مكشوفة، و5.3 في تبعية اختبارات فقط. رتب الإصلاح وبرر.",
          en: "Alerts: CVSS 9.8 in an internal build tool, actively exploited 7.5 in an exposed web library, 5.3 in a test-only dependency. Order the fixes and justify.",
        },
        requirements: {
          ar: [
            "ترتيب مبرر لا يتبع الدرجة وحدها",
            "ذكر الاستغلال الفعلي وقابلية الوصول",
            "موعد لكل إصلاح",
          ],
          en: [
            "A justified order not following score alone",
            "Mention active exploitation and reachability",
            "A date for each fix",
          ],
        },
        hint: {
          ar: "المستغلة فعليًا على مسار مكشوف تتقدم غالبًا رغم درجة أقل؛ تبعية الاختبارات آخرًا لأنها لا تُشحن.",
          en: "Actively exploited on an exposed path usually leads despite lower score; test-only dependency last since it never ships.",
        },
        solution: {
          language: "text",
          code: "# 1) 7.5 المستغلة فعليًا والمكشوفة — إصلاح اليوم\n# 2) 9.8 أداة البناء الداخلية — إصلاح هذا الأسبوع مع عزل الشبكة\n# 3) 5.3 تبعية اختبارات — مع التحديثات المجدولة العادية",
          explanation: {
            ar: "الأولوية = خطورة × قابلية وصول × استغلال فعلي، لا رقم CVSS وحيدًا معزولًا عن سياق التشغيل.",
            en: "Priority = severity × reachability × active exploitation, not a lone CVSS number isolated from runtime context.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معظم شيفرتك مكتبات غيرك؛ SCA يجردها ويقارنها بقواعد الثغرات المعروفة.",
      "CVE معرّف الثغرة وCVSS درجتها، لكن الاستغلال الفعلي والوصول يحسمان الأولوية.",
      "Dependabot أو Renovate لترقيات صغيرة متكررة مملة خلف اختبارات آلية.",
      "Trivy أو Grype في الأنبوب بعتبة، وفحص مجدول لأن قواعد الثغرات تتحدث يوميًا.",
      "ملف القفل حقيقة الإصدارات المشحونة؛ ثبّته وراجعه دائمًا.",
    ],
    takeawaysEn: [
      "Most of your code is others' libraries; SCA inventories them against known-vulnerability databases.",
      "CVE identifies, CVSS scores, but active exploitation and reachability decide priority.",
      "Dependabot or Renovate for small frequent boring upgrades behind automated tests.",
      "Trivy or Grype in the pipeline with a threshold, plus scheduled scans as databases update daily.",
      "The lockfile is the truth of shipped versions; always commit and review it.",
    ],
    glossary: [
      {
        term: "SCA",
        termAr: "تحليل مكونات البرمجيات",
        definition: {
          ar: "جرد التبعيات ومقارنتها بقواعد الثغرات المعروفة.",
          en: "Inventorying dependencies and matching them to known-vulnerability databases.",
        },
      },
      {
        term: "CVE",
        termAr: "الثغرات والتعرضات الشائعة",
        definition: {
          ar: "معرّف عالمي موحد لكل ثغرة معروفة.",
          en: "A unified global identifier for each known vulnerability.",
        },
      },
      {
        term: "CVSS",
        termAr: "نظام تقييم الثغرات الشائع",
        definition: {
          ar: "درجة خطورة من 0 إلى 10 بمعايير موحدة.",
          en: "A 0-10 severity score under unified criteria.",
        },
      },
      {
        term: "Transitive Dependency",
        termAr: "تبعية متعدية",
        definition: {
          ar: "مكتبة جلبتها مكتبة أخرى لا اختيارك المباشر.",
          en: "A library pulled by another library, not your direct choice.",
        },
      },
      {
        term: "Lockfile",
        termAr: "ملف القفل",
        definition: {
          ar: "ملف يثبت الإصدارات الدقيقة لكل التبعيات.",
          en: "A file pinning exact versions of all dependencies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فرز تنبيهات SCA: درجة × وصول × استغلال فعلي\nalerts = [\n    ("build-tool CVE", 9.8, 0.2, False),\n    ("web-lib CVE", 7.5, 1.0, True),\n    ("test-dep CVE", 5.3, 0.0, False),\n]\ndef priority(cvss, reach, exploited):\n    return round(cvss * reach * (2 if exploited else 1), 1)\nfor name, cvss, reach, exp in sorted(alerts, key=lambda a: -priority(a[1], a[2], a[3])):\n    print(f"priority={priority(cvss, reach, exp)} {name}")\n# المخرجات الحرفية عند التشغيل:\n# priority=15.0 web-lib CVE\n# priority=2.0 build-tool CVE\n# priority=0.0 test-dep CVE',
    quiz: [
      {
        questionAr: "لماذا التبعيات سطح هجوم رئيسي؟",
        questionEn: "Why are dependencies a major attack surface?",
        optionsAr: [
          "لأن معظم شيفرة التطبيق منها وثغرة أي منها تصبح ثغرتك",
          "لأنها مكتوبة بلغات قديمة دائمًا",
          "لأن مديري الحزم يضيفون فيروسات عمدًا",
          "لأنها تعمل أبطأ من الشيفرة اليدوية",
        ],
        optionsEn: [
          "Because most app code is theirs and any flaw in them becomes yours",
          "Because they are always written in old languages",
          "Because package managers deliberately add viruses",
          "Because they run slower than hand-written code",
        ],
        answer: 0,
        explanationAr:
          "حجمها وهيمنتها على الشيفرة المشحونة يجعلان ثغراتها ثغراتك فعليًا.",
        explanationEn:
          "Their volume and dominance of shipped code make their flaws effectively yours.",
      },
      {
        questionAr:
          "تنبيه CVSS 7.5 مستغل فعليًا على مسار مكشوف مقابل 9.8 داخلي معزول؛ الأولوية غالبًا:",
        questionEn:
          "Actively exploited CVSS 7.5 on an exposed path vs isolated internal 9.8; priority usually:",
        optionsAr: [
          "للداخلي لأن درجته أعلى دائمًا بلا استثناء، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "للمستغل فعليًا المكشوف رغم درجته الأقل",
          "لا إصلاح لأي منهما حتى الإصدار السنوي، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "لأيهما أقدم تاريخ اكتشاف فقط، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "The internal one, higher score always wins without exception in all cases and contexts without any exception",
          "The actively exploited exposed one despite lower score",
          "Neither until the annual release whatever the system size or runtime environment",
          "Whichever was discovered earlier only as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "الاستغلال الفعلي وقابلية الوصول يرفعان الخطر الواقعي فوق الدرجة النظرية.",
        explanationEn:
          "Active exploitation and reachability raise real risk above the theoretical score.",
      },
      {
        questionAr: "وظيفة ملف القفل (Lockfile):",
        questionEn: "The lockfile's job:",
        optionsAr: [
          "تسريع تحميل صفحات الويب للمستخدمين، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "تشفير شيفرة المشروع قبل النشر، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "تثبيت الإصدارات الدقيقة لكل التبعيات المتعدية",
          "حفظ كلمات مرور فريق التطوير، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Speeding web page loads for users in all cases and contexts without any exception",
          "Encrypting project code before release whatever the system size or runtime environment",
          "Pinning exact versions of all transitive dependencies",
          "Storing the dev team's passwords as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr:
          "به يعرف الجميع ما شُحن فعلًا ويعيدون بناءه نفسه، ويفحصه SCA بدقة.",
        explanationEn:
          "With it everyone knows what shipped, rebuilds identically, and SCA scans precisely.",
      },
      {
        questionAr: "أفضل إيقاع تحديث تبعيات آمن:",
        questionEn: "The safest dependency update rhythm:",
        optionsAr: [
          "تحديث ضخم واحد كل عامين، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "لا تحديث أبدًا ما دام التطبيق يعمل، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "تحديث كل شيء يوميًا دون اختبارات، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "ترقيات صغيرة متكررة مجمعة خلف اختبارات آلية",
        ],
        optionsEn: [
          "One huge update every two years in all cases and contexts without any exception",
          "Never update while the app works whatever the system size or runtime environment",
          "Update everything daily without tests as an absolute rule allowing no tuning, graduation, or review",
          "Small frequent grouped upgrades behind automated tests",
        ],
        answer: 3,
        explanationAr:
          "الصغير المتكرر الممل يمنع تراكم دين يصبح ترقيته مستحيلة ومرعبة.",
        explanationEn:
          "Small frequent boring updates prevent debt accumulating into impossible, terrifying upgrades.",
      },
    ],
  },
];
