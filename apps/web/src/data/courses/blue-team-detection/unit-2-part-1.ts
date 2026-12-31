import type { CourseLesson } from "@/data/course-types";

/** Blue Team Unit 2 part 1: Sigma, queries, tuning. */
export const blueTeamDetectionUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "sigma-rules-from-zero",
    titleAr: "قواعد Sigma (Sigma Rules): لغة كشف محمولة من الصفر",
    titleEn: "Sigma Rules: Portable Detection Language from Zero",
    summaryAr:
      "Sigma صيغة قواعد كشف مفتوحة بصيغة YAML تُكتب مرة وتُحوَّل إلى لغات SIEM مختلفة. تكتب قاعدتك الأولى سطرًا سطرًا، وتفهم الاختيار والشرط والمعدِّلات، وتتحقق من صحتها محليًا، وتقرأ قواعد مجتمعية بعين ناقدة.",
    summaryEn:
      "Sigma is an open YAML detection-rule format written once and converted to different SIEM languages. Write your first rule line by line, understand selection, condition, and modifiers, validate it locally, and read community rules with a critical eye.",
    duration: "90 دقيقة",
    source: "https://sigmahq.io/docs/guide/getting-started.html",
    prerequisitesAr: [
      "الوحدة الأولى: المصادر وSIEM وATT&CK ودورة الكشف.",
      "قراءة ملفات YAML أساسية: مفاتيح وقيم ومسافات بادئة.",
    ],
    prerequisitesEn: [
      "Unit 1: sources, SIEM, ATT&CK, detection lifecycle.",
      "Basic YAML reading: keys, values, indentation.",
    ],
    objectivesAr: [
      "شرح فكرة Sigma: قاعدة واحدة محمولة تُحوَّل لكل منصة.",
      "كتابة قاعدة Sigma كاملة: عنوان ومعرّف وسجل واختيار وشرط ومستوى.",
      "استخدام معدِّلات contains وendswith وall بوعي بكلفتها.",
      "التحقق من قاعدة محليًا بتحليل YAML وفحص الحقول الإلزامية.",
    ],
    objectivesEn: [
      "Explain Sigma's idea: one portable rule converted per platform.",
      "Write a complete Sigma rule: title, id, logsource, selection, condition, level.",
      "Use contains, endswith, and all modifiers aware of their cost.",
      "Validate a rule locally by parsing YAML and checking required fields.",
    ],
    explanationAr: [
      "مشكلة واقعية: كتبت قاعدة كشف بلغة Splunk، ثم انتقلت شركتك إلى Elastic فماتت قواعدك كلها. Sigma حل مجتمعي مفتوح: تكتب القاعدة مرة بصيغة YAML محايدة، وأدوات تحويل (Converters) تترجمها إلى لغة منصتك. YAML صيغة نصية منظمة بمفاتيح وقيم ومسافات بادئة تحدد التداخل، حساسة جدًا للمسافات. القاعدة الجيدة في Sigma وثيقة أيضًا: عنوان واضح، ومعرّف فريد (UUID)، وحالة، ووصف، ومراجع، ومؤلف وتاريخ، ووسوم تقنية ATT&CK، وإيجابيات كاذبة معروفة، ومستوى خطورة. نصف قيمة Sigma في هذا التوثيق الموحد لا في الشرط وحده.",
      "قلب القاعدة قسم الكشف (detection): اختيارات (Selections) مسماة تصف أنماط حقول، وشرط (condition) يركّبها بمنطق AND وOR وNOT. مصدر السجل (logsource) يقول أين تبحث: منتج windows وفئة process_creation مثلًا. معدِّلات الحقول (Modifiers) بعد شرطة عمودية تغيّر المطابقة: contains يعني يحتوي النص، وendswith ينتهي به، وall يعني طابق كل القيم. مثالنا: PowerShell بسطر أوامر يحتوي -enc وهو اختصار ترميز يخفي الأوامر غالبًا، تقنية T1059.001 مع إخفاء.",
      "تحذيرات مهنية: قاعدة مجتمعية جاهزة ليست زر سحر؛ اقرأ منطقها وإيجابياتها الكاذبة وجرّبها على بياناتك التاريخية قبل النشر. ومطابقات contains واسعة على حقول ضخمة مكلفة أداءً وقد تنفجر ضجيجًا. وSigma تصف نمط حدث واحد غالبًا؛ قواعد العتبة والتسلسل عبر الزمن تحتاج امتدادات ارتباط (Correlation) أو منطق منصة. اكتب قاعدتك بسيطة أولًا، واختبرها، ثم وسّع بوعي.",
    ],
    explanationEn: [
      "A real problem: you wrote detection in Splunk's language, your company moved to Elastic, and every rule died. Sigma is an open community solution: write the rule once in neutral YAML, and converters translate it to your platform's language. YAML is a structured text format of keys, values, and indentation defining nesting — very whitespace-sensitive. A good Sigma rule is also a document: clear title, unique ID (UUID), status, description, references, author and date, ATT&CK tags, known false positives, severity level. Half of Sigma's value is this unified documentation, not the condition alone.",
      "The rule's heart is the detection section: named selections describing field patterns, and a condition composing them with AND, OR, NOT logic. The logsource says where to search: product windows, category process_creation, for example. Field modifiers after a pipe change matching: contains means substring, endswith means suffix, all means match every value. Our example: PowerShell with a command line containing -enc, an encoding shorthand often hiding commands — technique T1059.001 with evasion.",
      "Professional warnings: a ready community rule is not a magic button; read its logic and false positives and test on your historical data before deploying. Broad contains matches on huge fields cost performance and can explode with noise. Sigma mostly describes a single-event pattern; threshold and sequence rules across time need correlation extensions or platform logic. Write your rule simple first, test it, then expand knowingly.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: قاعدتك الأولى سطرًا سطرًا",
          en: "From zero: your first rule line by line",
        },
        paragraphs: {
          ar: [
            "اقرأ القاعدة في كتلة الكود كوثيقة: العنوان يقول ماذا، والوصف لماذا، والوسم يربطها بـT1059.001، ومصدر السجل أين، والاختيار نمط الحقول، والشرط كيف يركّب، والمستوى خطورة التنبيه. تعليقات عربية بجانب الأسطر تشرح كل حقل. انسخها إلى ملف powershell-encoded.yml في مختبرك وغيّر قيمة واحدة، مثل -enc إلى -nop، ولاحظ تغير المعنى.",
            "التحقق المحلي خطوتان: تحليل YAML للتأكد من سلامة الصيغة، وفحص الحقول الإلزامية. المثال التالي ببرنامج Python يفعل الخطوتين ويطبع النتيجة حرفيًا؛ شغّله على قاعدتك واكسر مسافة بادئة عمدًا لترى رسالة الخطأ وتتعلم قراءتها.",
          ],
          en: [
            "Read the rule in the code block as a document: title says what, description why, tag links T1059.001, logsource where, selection the field pattern, condition how it composes, level the alert severity. Arabic comments beside lines explain each field. Copy it to powershell-encoded.yml in your lab, change one value such as -enc to -nop, and watch meaning change.",
            "Local validation is two steps: parse YAML for syntax soundness, and check required fields. The following Python program does both and prints the result literally; run it on your rule and deliberately break an indentation to see the error message and learn to read it.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# قاعدة Sigma: PowerShell بأمر مرمّز يخفي محتواه\ntitle: PowerShell Encoded Command  # عنوان واضح للمحلل\nid: 11111111-2222-4333-8444-555555555555  # معرّف فريد ثابت\nstatus: test  # حالة القاعدة: اختبار قبل الإنتاج\ndescription: Detects PowerShell launched with an encoded command argument.\nreferences:\n  - https://attack.mitre.org/techniques/T1059/001/\nauthor: Sanad Academy Lab\ndate: 2026-12-30\nlogsource:  # أين نبحث\n  product: windows\n  category: process_creation\ndetection:  # قلب القاعدة\n  selection:  # نمط الحقول المطلوب\n    Image|endswith: "\\\\powershell.exe"  # العملية تنتهي بهذا الاسم\n    CommandLine|contains: " -enc "  # سطر الأوامر يحتوي علامة الترميز\n  condition: selection  # الشرط: طابق الاختيار\nfalsepositives:\n  - Legitimate administration scripts using encoded commands\nlevel: medium  # خطورة التنبيه\ntags:\n  - attack.execution\n  - attack.t1059.001',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) توثيق: عنوان ومعرّف وحالة ووصف ومرجع. (2) مصدر سجل: Windows إنشاء عملية. (3) اختيار بحقلين: صورة العملية تنتهي بـpowershell.exe وسطر الأوامر يحتوي -enc. (4) شرط بسيط ومستوى متوسط ووسوم ATT&CK. إيجابية كاذبة معروفة مذكورة بصراحة: سكربتات إدارة مشروعة.",
            en: "Line by line: (1) documentation: title, id, status, description, reference. (2) logsource: Windows process creation. (3) selection with two fields: image ends with powershell.exe and command line contains -enc. (4) simple condition, medium level, ATT&CK tags. A known false positive is stated honestly: legitimate admin scripts.",
          },
          expectedOutput:
            "قاعدة YAML سليمة الصيغة عند تحليلها محليًا؛ التحقق البرمجي في التمرين الأول يطبع: OK fields complete",
        },
      },
      {
        title: {
          ar: "التحويل والاختبار على بياناتك",
          en: "Conversion and testing on your data",
        },
        paragraphs: {
          ar: [
            "أدوات Sigma الرسمية مثل sigma-cli تحوّل القاعدة إلى استعلام منصتك بعد ربط حقولها بحقول مصدرك عبر خط معالجة (Pipeline). التحويل لا يعفيك من الاختبار: شغّل الاستعلام المحوَّل على بيانات تاريخية أسبوعين وعدّ النتائج وافحص عينة يدويًا. قاعدة نظيفة في المختبر قد تصرخ مئة مرة يوميًا في بيئة حقيقية بسبب أداة إدارة مشروعة واحدة.",
            "سمّ قواعدك ونسّق معرّفاتها ووثّق إصداراتها في Git كما ستتعلم في درس الكشف كشيفرة؛ قاعدة بلا تاريخ تغييرات قنبلة صيانة مؤجلة.",
          ],
          en: [
            "Official Sigma tooling such as sigma-cli converts the rule to your platform's query after mapping its fields to your source fields via a pipeline. Conversion does not exempt testing: run the converted query on two weeks of historical data, count results, and inspect a sample manually. A clean lab rule may scream a hundred times daily in a real environment because of one legitimate admin tool.",
            "Name your rules, keep their IDs consistent, and version them in Git as the detection-as-code lesson will teach; a rule without change history is a deferred maintenance bomb.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي معدِّل مطابقة تختار؟",
            en: "Decision: which match modifier do you choose?",
          },
          headers: {
            ar: ["الحاجة", "المعدِّل", "لماذا"],
            en: ["Need", "Modifier", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "اسم عملية في أي مسار مجلد",
                "endswith",
                "المسار يختلف والاسم ثابت أخيرًا",
              ],
              cellsEn: [
                "Process name in any folder path",
                "endswith",
                "Path varies, name is the stable suffix",
              ],
            },
            {
              cellsAr: [
                "علامة داخل سطر أوامر طويل",
                "contains",
                "العلامة في المنتصف لا البداية ولا النهاية",
              ],
              cellsEn: [
                "A marker inside a long command line",
                "contains",
                "The marker is mid-string, not start or end",
              ],
            },
            {
              cellsAr: [
                "قيمتان يجب اجتماعهما معًا",
                "all مع قائمة",
                "كل قيمة شرط مستقل يجب تحققه",
              ],
              cellsEn: [
                "Two values must co-occur",
                "all with a list",
                "Each value is an independent required condition",
              ],
            },
            {
              cellsAr: [
                "قيمة دقيقة كاملة بلا زيادة",
                "بلا معدِّل",
                "المطابقة التامة أرخص وأدق متى أمكنت",
              ],
              cellsEn: [
                "Exact complete value, nothing extra",
                "No modifier",
                "Exact match is cheapest and most precise when possible",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قراءة قواعد المجتمع بعين ناقدة",
          en: "Reading community rules critically",
        },
        paragraphs: {
          ar: [
            "مستودع SigmaHQ الرسمي آلاف القواعد المراجعة، وهو كنز تعلم قبل أن يكون مكتبة نشر. اقرأ قاعدة واحدة أسبوعيًا واسأل: ما فرضيتها؟ ما حقولها؟ أين إيجابياتها الكاذبة؟ هل تناسب مصادر بياناتي؟ ستتعلم أنماط سلوك مهاجمين أسرع من أي كتاب، بشرط ألا تنسخ بلا فهم واختبار.",
            "انتبه لترخيص القواعد وشروط استخدامها عند إعادة النشر، وانسب العمل لأصحابه؛ أخلاق المهنة جزء من احترافها.",
          ],
          en: [
            "The official SigmaHQ repository holds thousands of reviewed rules — a learning treasure before a deployment library. Read one rule weekly and ask: its hypothesis, its fields, its false positives, does it fit my data sources? You will learn attacker behaviour patterns faster than from any book, provided you never copy without understanding and testing.",
            "Mind rule licences and terms when redistributing, and attribute authors; professional ethics is part of professionalism.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "contains واسعة = ضجيج وكلفة",
            en: "Broad contains = noise and cost",
          },
          body: {
            ar: "مطابقة نص قصير شائع داخل حقول ضخمة تصرخ بلا توقف وتبطئ البحث؛ ضيّق العلامة بمسافات أو سياق كما في مثال -enc محاطًا بمسافتين.",
            en: "Matching a short common substring inside huge fields screams endlessly and slows search; narrow the marker with spaces or context, as in the space-padded -enc example.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "مسافات YAML البادئة", en: "YAML indentation" },
        body: {
          ar: "مسافة زائدة واحدة تكسر القاعدة أو تغير معناها بصمت؛ حرّر بمحرر يظهر المسافات وحقّق قبل كل نشر.",
          en: "One extra space breaks the rule or silently changes meaning; edit with visible whitespace and validate before every deployment.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نسخ قاعدة مجتمع بلا اختبار",
          en: "Copying a community rule untested",
        },
        body: {
          ar: "بيئتك ليست بيئة كاتبها؛ اختبر تاريخيًا واقرأ إيجابياتها الكاذبة قبل النشر دائمًا.",
          en: "Your environment is not its author's; test historically and read its false positives before deploying, always.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "حقّق قاعدة محليًا", en: "Validate a rule locally" },
        prompt: {
          ar: "اكتب برنامج Python يحلّل نص قاعدة Sigma ويتحقق من حقول title وdetection وlevel ويطبع النتيجة.",
          en: "Write a Python program parsing Sigma rule text and checking title, detection, and level fields, printing the result.",
        },
        solution: {
          language: "python",
          code: '# التحقق من قاعدة Sigma: تحليل YAML وفحص حقول إلزامية\nimport yaml  # مكتبة تحليل YAML\nrule_text = """\ntitle: PowerShell Encoded Command\nlogsource:\n  product: windows\n  category: process_creation\ndetection:\n  selection:\n    Image|endswith: "\\\\\\\\powershell.exe"\n    CommandLine|contains: " -enc "\n  condition: selection\nlevel: medium\n"""\nrule = yaml.safe_load(rule_text)\nrequired = ["title", "logsource", "detection", "level"]\nmissing = [f for f in required if f not in rule]\nprint("OK fields complete" if not missing else f"MISSING {missing}")\nprint("condition:", rule["detection"]["condition"])',
          explanation: {
            ar: "المخرجات تؤكد اكتمال الحقول وتطبع الشرط؛ اكسر مسافة بادئة وشغّل مجددًا لترى خطأ التحليل بعينك.",
            en: "Output confirms complete fields and prints the condition; break an indentation and rerun to see the parse error yourself.",
          },
        },
      },
      {
        title: {
          ar: "عدّل القاعدة لهدف جديد",
          en: "Adapt the rule to a new target",
        },
        prompt: {
          ar: "عدّل قاعدة الدرس لرصد cmd.exe بسطر أوامر يحتوي whoami، مع عنوان ووسم مناسبين، واذكر إيجابية كاذبة متوقعة.",
          en: "Adapt the lesson rule to detect cmd.exe with whoami in its command line, with fitting title and tag, and name an expected false positive.",
        },
        solution: {
          language: "yaml",
          code: "title: Cmd Whoami Discovery\nlogsource:\n  product: windows\n  category: process_creation\ndetection:\n  selection:\n    Image|endswith: '\\cmd.exe'\n    CommandLine|contains: 'whoami'\n  condition: selection\nfalsepositives:\n  - Helpdesk diagnostics checking the current user\nlevel: low\ntags:\n  - attack.discovery\n  - attack.t1033",
          explanation: {
            ar: "whoami اكتشاف هوية T1033 خطورته منخفضة وحده ويرتفع بسياقه؛ إيجابيته الكاذبة تشخيصات دعم فني مشروعة.",
            en: "whoami is identity discovery T1033, low alone and rising with context; its false positive is legitimate helpdesk diagnostics.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Sigma قاعدة YAML محمولة تُكتب مرة وتُحوَّل لكل منصة SIEM.",
      "قلبها اختيار حقول وشرط منطقي ومصدر سجل ووسوم ATT&CK.",
      "المعدِّلات contains وendswith وall أدوات دقة بكلفة يجب وعيها.",
      "حقّق محليًا واختبر تاريخيًا قبل نشر أي قاعدة ولو مجتمعية.",
    ],
    takeawaysEn: [
      "Sigma is a portable YAML rule written once, converted per SIEM platform.",
      "Its heart: field selection, logical condition, logsource, ATT&CK tags.",
      "contains, endswith, and all are precision tools with costs to respect.",
      "Validate locally and test historically before deploying any rule, even community ones.",
    ],
    glossary: [
      {
        term: "Sigma",
        termAr: "سيغما",
        definition: {
          ar: "صيغة قواعد كشف مفتوحة بـYAML تُحوَّل إلى لغات منصات SIEM.",
          en: "Open YAML detection-rule format converted to SIEM platform languages.",
        },
      },
      {
        term: "Selection",
        termAr: "الاختيار",
        definition: {
          ar: "نمط حقول مسمى داخل قسم الكشف تصفه القاعدة وتركّبه بالشرط.",
          en: "A named field pattern inside the detection section, composed by the condition.",
        },
      },
      {
        term: "Modifier",
        termAr: "المعدِّل",
        definition: {
          ar: "لاحقة بعد شرطة عمودية تغيّر مطابقة الحقل مثل contains.",
          en: "A suffix after a pipe changing field matching, such as contains.",
        },
      },
      {
        term: "Logsource",
        termAr: "مصدر السجل",
        definition: {
          ar: "وصف أين تبحث القاعدة: منتج وفئة أحداث مثل Windows عملية.",
          en: "Where the rule searches: product and event category, e.g. Windows process.",
        },
      },
      {
        term: "UUID",
        termAr: "المعرّف الفريد",
        definition: {
          ar: "رقم تعريف فريد ثابت للقاعدة عبر إصداراتها ومنصاتها.",
          en: "A stable unique identifier for the rule across versions and platforms.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: قاعدة Sigma كاملة جاهزة للنسخ إلى ملف .yml والتحقق\n# احفظها powershell-encoded.yml ثم حقّقها ببرنامج التمرين الأول\ntitle: PowerShell Encoded Command\nid: 11111111-2222-4333-8444-555555555555\nstatus: test\ndescription: Detects PowerShell launched with an encoded command argument.\nreferences:\n  - https://attack.mitre.org/techniques/T1059/001/\nauthor: Sanad Academy Lab\ndate: 2026-12-30\nlogsource:\n  product: windows\n  category: process_creation\ndetection:\n  selection:\n    Image|endswith: "\\\\powershell.exe"\n    CommandLine|contains: " -enc "\n  condition: selection\nfalsepositives:\n  - Legitimate administration scripts using encoded commands\nlevel: medium\ntags:\n  - attack.execution\n  - attack.t1059.001',
    quiz: [
      {
        questionAr: "ما فكرة Sigma الأساسية؟",
        questionEn: "What is Sigma's core idea?",
        optionsAr: [
          "قاعدة YAML محمولة تُحوَّل إلى لغة كل منصة",
          "منصة SIEM تجارية جديدة تنافس Splunk مباشرة",
          "لغة برمجة عامة لبناء تطبيقات الويب الحديثة",
          "أداة مسح ثغرات تلقائية للشبكات الداخلية",
        ],
        optionsEn: [
          "A portable YAML rule converted to each platform's language",
          "A new commercial SIEM platform competing directly with Splunk",
          "A general programming language for building modern web apps",
          "An automatic vulnerability scanner for internal networks",
        ],
        answer: 0,
        explanationAr: "تكتب مرة بصيغة محايدة وتحوّلها الأدوات لمنصتك.",
        explanationEn:
          "Write once in neutral form; tools convert to your platform.",
      },
      {
        questionAr: "ماذا يفعل المعدِّل endswith؟",
        questionEn: "What does the endswith modifier do?",
        optionsAr: [
          "يطابق بداية قيمة الحقل فقط دون نهايتها دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
          "يطابق نهاية قيمة الحقل كاسم عملية أخير",
          "يعدّ مرات ظهور القيمة في كل الأحداث",
          "يحذف الحقل من نتائج البحث نهائيًا",
        ],
        optionsEn: [
          "Matches only the start of a field value, not its end with no need to check extra data or context ever",
          "Matches a field value's end, like a final process name",
          "Counts how often a value appears in all events",
          "Deletes the field from search results forever",
        ],
        answer: 1,
        explanationAr:
          "endswith يطابق لاحقة القيمة، مفيد لأسماء العمليات بمسارات مختلفة.",
        explanationEn:
          "endswith matches the value suffix, useful for process names in varying paths.",
      },
      {
        questionAr: "قبل نشر قاعدة مجتمعية جاهزة يجب أن؟",
        questionEn: "Before deploying a ready community rule you must?",
        optionsAr: [
          "تنشرها فورًا فمراجعة المجتمع تكفي دائمًا في بيئة العمل المعتادة دون تحقق إضافي",
          "ترفع خطورتها لأعلى مستوى احتياطًا دائمًا",
          "تقرأ منطقها وتختبرها على بياناتك التاريخية",
          "تحذف قسم الإيجابيات الكاذبة لتخفيفها",
        ],
        optionsEn: [
          "Deploy now; community review always suffices in the usual work environment without extra checking",
          "Raise severity to maximum as permanent precaution",
          "Read its logic and test it on your historical data",
          "Delete the false-positives section to lighten it",
        ],
        answer: 2,
        explanationAr:
          "بيئتك مختلفة؛ الاختبار التاريخي وقراءة الإيجابيات الكاذبة شرط نشر.",
        explanationEn:
          "Your environment differs; historical testing and reading false positives gate deployment.",
      },
      {
        questionAr: "أين يُكتب مصدر بحث القاعدة في Sigma؟",
        questionEn: "Where is a Sigma rule's search source written?",
        optionsAr: ["level", "falsepositives", "author", "logsource"],
        optionsEn: ["level", "falsepositives", "author", "logsource"],
        answer: 3,
        explanationAr:
          "logsource يحدد المنتج وفئة الأحداث التي تبحث فيها القاعدة.",
        explanationEn:
          "logsource names the product and event category the rule searches.",
      },
    ],
  },
  {
    slug: "query-languages-kql-lucene-spl",
    titleAr:
      "لغات الاستعلام (Query Languages): KQL وLucene وSPL بأساسيات عملية",
    titleEn: "Query Languages: Practical KQL, Lucene, and SPL Basics",
    summaryAr:
      "المحلل يعيش داخل لغة استعلام منصته. تتعلم أساسيات KQL في Elastic وSentinel، وصيغة Lucene، وSPL في Splunk، بفكرة واحدة مترجمة ثلاث مرات: فشل دخول متكرر ثم نجاح، مع تجميع وعدّ وفرز زمني.",
    summaryEn:
      "Analysts live inside their platform's query language. Learn KQL basics in Elastic and Sentinel, Lucene syntax, and Splunk SPL, with one idea translated three ways: repeated logon failure then success, with grouping, counting, and time sorting.",
    duration: "90 دقيقة",
    source: "https://www.elastic.co/guide/en/kibana/current/kuery-query.html",
    prerequisitesAr: [
      "الدرس السابق: قواعد Sigma وحقولها الموحدة.",
      "مفهوم الحقل والقيمة والتصفية والتجميع من الوحدة الأولى.",
    ],
    prerequisitesEn: [
      "Previous lesson: Sigma rules and unified fields.",
      "Field, value, filtering, and grouping concepts from Unit 1.",
    ],
    objectivesAr: [
      "كتابة استعلام تصفية وتجميع وعدّ في KQL وLucene وSPL.",
      "ترجمة فكرة كشف واحدة بين اللغات الثلاث بوعي بالفروق.",
      "استخدام نطاق زمني وفرز وحد نتائج بلا إغراق المنصة.",
      "محاكاة منطق الاستعلام محليًا ببرنامج Python على بيانات تجريبية.",
    ],
    objectivesEn: [
      "Write filter, group, and count queries in KQL, Lucene, and SPL.",
      "Translate one detection idea across the three languages aware of differences.",
      "Use time range, sorting, and result limits without flooding the platform.",
      "Simulate query logic locally with Python on sample data.",
    ],
    explanationAr: [
      "لغة الاستعلام (Query Language) طريقة سؤال البيانات: صفِّ الأحداث بهذه الحقول، جمّعها بهذا المفتاح، عدّها، افرزها زمنيًا. ثلاث لغات ستقابلها: KQL واسمها الكامل Kusto Query Language في Microsoft Sentinel وAzure، وقريب منها KQL في Elastic Kibana لتصفية الحقول، وصيغة Lucene محرك البحث خلف Elastic بكتابة حقل:قيمة، وSPL لغة Splunk بأنابيب (Pipes) تمرر النتائج مرحلة مرحلة. لا تحفظ ثلاث لغات كاملة؛ افهم العمليات الخمس المشتركة: تصفية، وتجميع، وعدّ، وفرز، وحد، وترجمها لأي لغة.",
      "فكرتنا المترجمة: عدّ فشل الدخول لكل مستخدم وعنوان خلال ساعة واعرض من تجاوز خمسًا. في KQL Sentinel: SecurityEvent ثم where EventID == 4625 ثم summarize Failures = count() by TargetUserName, IpAddress ثم where Failures >= 5. في Lucene: EventID:4625 ثم تجميع بصري في Kibana. في SPL: index=windows EventCode=4625 ثم stats count by user, src_ip ثم where count>=5. لاحظ أن أسماء الحقول تختلف بين المنصات رغم المعنى الواحد، وهو سبب التطبيع وSigma في الدرس السابق.",
      "أدب الاستعلام المهني: ابدأ دائمًا بنطاق زمني ضيق ثم وسّع، وصفِّ بحقول مفهرسة قبل نص حر واسع، وحدّ النتائج المعروضة، وتجنب نجمة بحث شاملة على فهارس ضخمة وقت ذروة العمل. استعلام بطيء واحد قد يزاحم كشفًا لحظيًا على المنصة نفسها. ووثّق استعلامات التحقيق الناجحة في مكتبة فريقك بعنوان وغرض، فهي رأس مال معرفي لا ذاكرة فردية.",
    ],
    explanationEn: [
      "A query language is how you question data: filter events by these fields, group by this key, count, sort by time. Three languages you will meet: KQL, the Kusto Query Language in Microsoft Sentinel and Azure, with a close KQL cousin in Elastic Kibana for field filtering; Lucene syntax, the search engine behind Elastic, written field:value; and SPL, Splunk's language with pipes passing results stage to stage. Do not memorize three full languages; understand five shared operations — filter, group, count, sort, limit — and translate them anywhere.",
      "Our translated idea: count logon failures per user and address within an hour, show whoever exceeds five. In Sentinel KQL: SecurityEvent, where EventID == 4625, summarize Failures = count() by TargetUserName, IpAddress, where Failures >= 5. In Lucene: EventID:4625 with visual aggregation in Kibana. In SPL: index=windows EventCode=4625, stats count by user, src_ip, where count>=5. Notice field names differ across platforms for one meaning — the reason for normalization and Sigma last lesson.",
      "Professional query manners: always start with a narrow time range then widen, filter by indexed fields before broad free text, limit displayed results, and avoid wildcard-everything searches on huge indexes at peak hours. One slow query can compete with real-time detection on the same platform. Document successful investigation queries in a team library with title and purpose; they are knowledge capital, not individual memory.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فكرة واحدة بثلاث لغات",
          en: "From zero: one idea in three languages",
        },
        paragraphs: {
          ar: [
            "اقرأ الاستعلامات الثلاثة في كتلة الكود وقارن مرحلة مرحلة: تصفية حدث الفشل، تجميع بالمستخدم والعنوان، عدّ، عتبة خمسة. تعليقات عربية تربط كل سطر بعمليته. غيّر العتبة ذهنيًا إلى ثلاثة ولاحظ أن التغيير رقم واحد في اللغات الثلاث، لأن الفكرة قبل الصيغة.",
            "محاكاة محلية ببرنامج Python تنفذ المنطق نفسه على بيانات تجريبية وتطبع النتيجة حرفيًا، لتتحقق من فهمك قبل لمس منصة حقيقية. هذه عادة مهندس: نموذج صغير يثبت المنطق، ثم ترجمة للمنصة.",
          ],
          en: [
            "Read the three queries in the code block and compare stage by stage: filter failure events, group by user and address, count, threshold five. Arabic comments tie each line to its operation. Mentally change the threshold to three and notice it is one number in all three languages, because the idea precedes syntax.",
            "A local Python simulation runs the same logic on sample data and prints the result literally, verifying your understanding before touching a real platform. An engineer's habit: a small model proves logic, then translate to platform.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# الفكرة: فشل دخول >= 5 لكل مستخدم وعنوان خلال ساعة\n# --- KQL (Microsoft Sentinel) ---\nSecurityEvent\n| where TimeGenerated > ago(1h) and EventID == 4625  # تصفية زمن وحدث\n| summarize Failures = count() by TargetUserName, IpAddress  # تجميع وعدّ\n| where Failures >= 5  # عتبة التنبيه\n\n# --- Lucene (Elastic / Kibana) ---\n# EventID:4625 AND @timestamp:[now-1h TO now]\n# ثم تجميع بصري: Terms على user ثم src_ip مع عدّ\n\n# --- SPL (Splunk) ---\nindex=windows EventCode=4625 earliest=-1h  # تصفية فهرس وحدث وزمن\n| stats count as Failures by user, src_ip  # تجميع وعدّ\n| where Failures >= 5",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) KQL يبدأ بالجدول ثم where ثم summarize. (2) Lucene يصفّي بحقل:قيمة والتجميع بصري في Kibana. (3) SPL يبدأ بالفهرس ثم stats بأنابيب. العمليات الخمس نفسها، وأسماء الحقول وحدها تختلف.",
            en: "Line by line: (1) KQL starts with table, where, summarize. (2) Lucene filters field:value with visual aggregation in Kibana. (3) SPL starts with index then stats through pipes. Same five operations; only field names differ.",
          },
          expectedOutput:
            "استعلامات للقراءة والترجمة في منصاتها؛ المحاكاة المحلية في التمرين الأول تطبع نتيجة المنطق نفسه حرفيًا",
        },
      },
      {
        title: {
          ar: "من الاستعلام إلى قاعدة مجدولة",
          en: "From query to scheduled rule",
        },
        paragraphs: {
          ar: [
            "استعلام تحقيق ناجح يتحول إلى قاعدة كشف مجدولة بثلاث إضافات: نطاق زمني منزلق يطابق جدول التشغيل، وعتبة مدروسة على بيانات تاريخية، وخطوات فرز في وصف التنبيه. فجوة زمنية بين تشغيلين تعني أحداثًا لا تُفحص أبدًا؛ اجعل النطاق أوسع قليلًا من الفاصل أو استخدم علامة مائية (Watermark) تتذكر آخر حدث فُحص.",
            "اختبر القاعدة المجدولة بتشغيلها يدويًا على نافذة ماضية معروفة النتيجة قبل تفعيل جدولها؛ قاعدة تصرخ أول تشغيل بمئات النتائج التاريخية درس ضجيج تعلمته في دورة الحياة.",
          ],
          en: [
            "A successful investigation query becomes a scheduled detection rule with three additions: a sliding time range matching the schedule, a threshold studied on historical data, and triage steps in the alert description. A time gap between runs means events never examined; make the range slightly wider than the interval or use a watermark remembering the last examined event.",
            "Test the scheduled rule by running it manually over a past window with known results before enabling its schedule; a rule screaming hundreds of historical results on first run is the noise lesson from the lifecycle.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي لغة وأداة لسؤالك؟",
            en: "Decision: which language and tool for your question?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Case", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منصتك Sentinel وتريد تجميعًا وعدًا",
                "KQL بـsummarize",
                "لغة المنصة الأصلية للتجميع والتحليل",
              ],
              cellsEn: [
                "Your platform is Sentinel and you want grouping and counting",
                "KQL with summarize",
                "The platform's native aggregation language",
              ],
            },
            {
              cellsAr: [
                "تصفية سريعة في Kibana بحقول معروفة",
                "KQL أو Lucene حقل:قيمة",
                "تصفية فورية وتجميع بصري بجانبها",
              ],
              cellsEn: [
                "Quick Kibana filtering by known fields",
                "KQL or Lucene field:value",
                "Instant filtering with visual aggregation beside it",
              ],
            },
            {
              cellsAr: [
                "منصتك Splunk وسلسلة تحويلات متتابعة",
                "SPL بأنابيب وstats",
                "مراحل متتابعة تمرر النتائج وتحوّلها",
              ],
              cellsEn: [
                "Your platform is Splunk with chained transforms",
                "SPL pipes and stats",
                "Sequential stages passing and transforming results",
              ],
            },
            {
              cellsAr: [
                "قاعدة تريد نقلها بين منصات مستقبلًا",
                "Sigma ثم حوّل",
                "صيغة محايدة تحفظ منطقك من موت المنصة",
              ],
              cellsEn: [
                "A rule you may move across platforms later",
                "Sigma then convert",
                "Neutral format preserves logic beyond platform death",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أخطاء استعلام تكلفك الحقيقة",
          en: "Query mistakes that cost you the truth",
        },
        paragraphs: {
          ar: [
            "أشهر ثلاثة: نطاق زمني خاطئ يخفي الحدث خارج النافذة، واسم حقل خاطئ يعيد صفر نتائج يبدو كسلامة، وحد نتائج صامت يقطع القائمة فتظنها كاملة. علاجها عادة واحدة: تحقق إيجابي معروف، أي ابحث أولًا عن حدث تعلم يقينًا أنه موجود، فإن لم يظهر فاستعلامك أو بياناتك مكسورة لا العالم آمن.",
            "صفر نتائج نتيجة تحتاج تفسيرًا لا احتفالًا: هل لا هجوم، أم لا بيانات، أم لا حقل؟ المحلل الناضج يميز الثلاثة قبل كتابة أي استنتاج في تقرير.",
          ],
          en: [
            "The famous three: wrong time range hiding the event outside the window; wrong field name returning zero results that look like safety; silent result limit truncating the list you think complete. One habit cures them: a known-positive check — first search for an event you know exists; if it does not appear, your query or data is broken, not the world safe.",
            "Zero results is a result needing interpretation, not celebration: no attack, no data, or no field? The mature analyst distinguishes the three before writing any conclusion in a report.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحقق إيجابي معروف قبل كل استنتاج",
            en: "Known-positive check before every conclusion",
          },
          body: {
            ar: "ابحث عن حدثك التجريبي المعروف أولًا؛ ظهوره يثبت سلامة البيانات والاستعلام، وغيابه يوقف الاستنتاج حتى يُشخَّص.",
            en: "Search for your known test event first; its appearance proves data and query soundness, its absence halts conclusions until diagnosed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "صفر نتائج يعني سلامة", en: "Zero results means safety" },
        body: {
          ar: "قد يعني حقلًا خاطئًا أو بيانات غائبة أو نطاقًا زمنيًا خاطئًا؛ تحقق إيجابيًا معروفًا أولًا.",
          en: "It may mean wrong field, absent data, or wrong time range; run a known-positive check first.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "بحث شامل بنجمة على فهرس ضخم",
          en: "Wildcard-everything on a huge index",
        },
        body: {
          ar: "يبطئ المنصة ويزاحم الكشف اللحظي؛ صفِّ بحقول مفهرسة ونطاق زمني ضيق أولًا.",
          en: "It slows the platform and competes with real-time detection; filter by indexed fields and narrow time first.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "حاكِ الاستعلام محليًا", en: "Simulate the query locally" },
        prompt: {
          ar: "نفّذ منطق عدّ الفشل لكل مستخدم وعنوان ببرنامج Python واعرض من بلغ خمسًا.",
          en: "Implement failure counting per user and address in Python and show whoever reaches five.",
        },
        solution: {
          language: "python",
          code: '# محاكاة منطق الاستعلام: تجميع وعدّ وعتبة\nfrom collections import Counter\nevents = [("sara", "203.0.113.9")] * 6 + [("omar", "10.0.0.7")] * 2\ncounts = Counter(events)  # التجميع بالمستخدم والعنوان معًا\nfor (user, src), n in sorted(counts.items()):\n    print(user, src, n)\n    if n >= 5:\n        print(f"ALERT T1110 user={user} failures={n}")',
          explanation: {
            ar: "سارة بست محاولات تتجاوز العتبة وتُنبَّه، وعمر بمحاولتين لا؛ المنطق نفسه في KQL وSPL وPython.",
            en: "Sara with six attempts crosses the threshold and alerts, omar with two does not; same logic in KQL, SPL, and Python.",
          },
        },
      },
      {
        title: { ar: "ترجم استعلامًا", en: "Translate a query" },
        prompt: {
          ar: "ترجم إلى SPL: أحداث إنشاء حساب 4720 آخر 24 ساعة مجمعة بالحساب المنشئ ومرتبة بالأحدث.",
          en: "Translate to SPL: account-creation events 4720 in the last 24 hours grouped by creator account, newest first.",
        },
        solution: {
          language: "text",
          code: "index=windows EventCode=4720 earliest=-24h\n| stats count, latest(_time) as last_seen by creator_user\n| sort - last_seen\n# تصفية حدث وزمن، تجميع بالمنشئ، فرز بالأحدث",
          explanation: {
            ar: "الترجمة تحفظ العمليات: تصفية ثم تجميع وعدّ ثم فرز، وتتغير الصيغة وأسماء الحقول فقط.",
            en: "Translation preserves operations — filter, group and count, sort — changing only syntax and field names.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمليات الاستعلام الخمس: تصفية وتجميع وعدّ وفرز وحد، في كل لغة.",
      "KQL للتجميع في Sentinel، وLucene حقل:قيمة، وSPL بأنابيب Splunk.",
      "ابدأ بنطاق زمني ضيق وحقول مفهرسة وحد نتائج واعٍ.",
      "صفر نتائج يحتاج تحققًا إيجابيًا معروفًا قبل أي استنتاج سلامة.",
    ],
    takeawaysEn: [
      "Five query operations: filter, group, count, sort, limit — in every language.",
      "KQL aggregation in Sentinel, Lucene field:value, Splunk SPL pipes.",
      "Start with narrow time range, indexed fields, and a conscious result limit.",
      "Zero results needs a known-positive check before any safety conclusion.",
    ],
    glossary: [
      {
        term: "KQL",
        termAr: "لغة كوستو للاستعلام",
        definition: {
          ar: "لغة استعلام Microsoft Sentinel وAzure للتصفية والتجميع والتحليل.",
          en: "Microsoft Sentinel and Azure query language for filtering, aggregation, analysis.",
        },
      },
      {
        term: "Lucene",
        termAr: "لوسين",
        definition: {
          ar: "محرك بحث خلف Elastic وصيغته حقل:قيمة للتصفية السريعة.",
          en: "Search engine behind Elastic; its field:value syntax filters quickly.",
        },
      },
      {
        term: "SPL",
        termAr: "لغة معالجة Splunk",
        definition: {
          ar: "لغة بحث Splunk بأنابيب تمرر النتائج عبر مراحل تحويل.",
          en: "Splunk search language with pipes passing results through transform stages.",
        },
      },
      {
        term: "Aggregation",
        termAr: "التجميع",
        definition: {
          ar: "ضم أحداث بمفتاح مشترك وعدّها أو تلخيصها رقميًا.",
          en: "Grouping events by a shared key and counting or summarizing them.",
        },
      },
      {
        term: "Watermark",
        termAr: "العلامة المائية",
        definition: {
          ar: "تذكر آخر حدث فُحص لمنع فجوات أو تكرار بين تشغيلات قاعدة.",
          en: "Remembering the last examined event to prevent gaps or duplicates between rule runs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مختبر الدرس: الاستعلام نفسه بثلاث لغات للنسخ والترجمة\n# KQL (Sentinel):\nSecurityEvent\n| where TimeGenerated > ago(1h) and EventID == 4625\n| summarize Failures = count() by TargetUserName, IpAddress\n| where Failures >= 5\n# Lucene (Kibana): EventID:4625 AND @timestamp:[now-1h TO now]\n# SPL (Splunk):\nindex=windows EventCode=4625 earliest=-1h\n| stats count as Failures by user, src_ip\n| where Failures >= 5",
    quiz: [
      {
        questionAr: "أي عملية تجمع الأحداث بالمستخدم وتعدّها في KQL؟",
        questionEn:
          "Which KQL operation groups events by user and counts them?",
        optionsAr: [
          "summarize ... by",
          "where",
          "sort by — خيار مطروح للفحص والتحقق",
          "take",
        ],
        optionsEn: [
          "summarize ... by",
          "where",
          "sort by — an option to examine and verify",
          "take",
        ],
        answer: 0,
        explanationAr: "summarize مع by هي عملية التجميع والعدّ في KQL.",
        explanationEn:
          "summarize with by is KQL's grouping and counting operation.",
      },
      {
        questionAr: "صيغة Lucene لتصفية حدث فشل الدخول؟",
        questionEn: "Lucene syntax to filter logon-failure events?",
        optionsAr: [
          "EventID == 4625",
          "EventID:4625",
          "summarize EventID 4625",
          "stats EventID=4625",
        ],
        optionsEn: [
          "EventID == 4625",
          "EventID:4625",
          "summarize EventID 4625",
          "stats EventID=4625",
        ],
        answer: 1,
        explanationAr: "Lucene يكتب حقل:قيمة دون مسافات حول النقطتين عادة.",
        explanationEn:
          "Lucene writes field:value, usually without spaces around the colon.",
      },
      {
        questionAr: "استعلامك أعاد صفر نتائج. أول خطوة مهنية؟",
        questionEn:
          "Your query returned zero results. First professional step?",
        optionsAr: [
          "إعلان سلامة البيئة في تقرير رسمي فورًا",
          "حذف القاعدة لأنها لا تعمل أبدًا مطلقًا",
          "تحقق إيجابي معروف بحدث تعلم أنه موجود",
          "توسيع النطاق الزمني لسنة كاملة دفعة واحدة",
        ],
        optionsEn: [
          "Declare environment safety in an official report immediately",
          "Delete the rule because it never works at all",
          "Known-positive check with an event you know exists",
          "Widen the time range to a full year at once",
        ],
        answer: 2,
        explanationAr:
          "الصفر قد يعني حقلًا أو بيانات أو زمنًا خاطئًا؛ التحقق المعروف يميز.",
        explanationEn:
          "Zero may mean wrong field, data, or time; the known-positive check distinguishes.",
      },
      {
        questionAr: "لماذا تبدأ الاستعلام بنطاق زمني ضيق؟",
        questionEn: "Why start a query with a narrow time range?",
        optionsAr: [
          "لأن المنصات تمنع النطاقات الواسعة قانونيًا",
          "لإخفاء النتائج القديمة عن المدققين دائمًا",
          "لأن الأحداث القديمة لا قيمة لها أبدًا مطلقًا دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
          "سرعة وأدب أداء ثم توسع عند الحاجة بدليل",
        ],
        optionsEn: [
          "Because platforms legally forbid wide ranges",
          "To always hide old results from auditors",
          "Because old events never have any value at all with no need to check extra data or context ever",
          "Speed and performance manners, then widen on evidence",
        ],
        answer: 3,
        explanationAr:
          "النطاق الضيق أسرع وأخف على المنصة، والتوسيع قرار بدليل.",
        explanationEn:
          "Narrow range is faster and lighter; widening is an evidence-based decision.",
      },
    ],
  },
  {
    slug: "use-case-design-false-positives-tuning",
    titleAr:
      "تصميم حالات الاستخدام والضبط (Use-Case Design and Tuning): إيجابيات كاذبة بلا غرق",
    titleEn: "Use-Case Design and Tuning: False Positives Without Drowning",
    summaryAr:
      "قاعدة تصرخ مئة مرة كذبًا تُطفأ أو تُتجاهل، فتموت إشارتها الحقيقية معها. تتعلم تصميم حالة استخدام بفرضية وسياق، وقياس الإيجابيات الكاذبة، وضبطًا باستثناءات ضيقة موثقة، ومتى ترفع العتبة ومتى تضيف سياقًا بدل رفعها.",
    summaryEn:
      "A rule screaming a hundred false alarms gets disabled or ignored, and its true signal dies with it. Learn use-case design with hypothesis and context, measuring false positives, tuning with narrow documented exceptions, and when to raise a threshold versus add context instead.",
    duration: "85 دقيقة",
    source: "https://attack.mitre.org/resources/",
    prerequisitesAr: [
      "دورة حياة الكشف وقواعد Sigma ولغات الاستعلام.",
      "مفهوم الدقة من درس دورة الحياة.",
    ],
    prerequisitesEn: [
      "Detection lifecycle, Sigma rules, and query languages.",
      "Precision concept from the lifecycle lesson.",
    ],
    objectivesAr: [
      "تصميم حالة استخدام بفرضية وسياق وإيجابيات كاذبة متوقعة.",
      "قياس دقة قاعدة وضجيجها الأسبوعي برقم قابل للمتابعة.",
      "الضبط باستثناء ضيق موثق بمالك وتاريخ انتهاء.",
      "التمييز بين رفع العتبة وإضافة سياق وخفض الخطورة كعلاجات مختلفة.",
    ],
    objectivesEn: [
      "Design a use case with hypothesis, context, and expected false positives.",
      "Measure rule precision and weekly noise with a trackable number.",
      "Tune with a narrow documented exception with owner and expiry.",
      "Distinguish raising threshold, adding context, and lowering severity as different remedies.",
    ],
    explanationAr: [
      "الإيجابية الكاذبة (False Positive) تنبيه على سلوك بريء يشبه سلوك المهاجم: أداة إدارة مشروعة تشغّل PowerShell مرمّزًا، وبرنامج نسخ احتياطي يقرأ ملفات كثيرة ليلًا. ليست عيبًا أخلاقيًا في القاعدة بل معلومة تصميم: كل قاعدة حساسة ستصيد بريئًا ما. العيب الحقيقي نشرها دون قياس ضجيجها وتركه يغرق المحللين حتى يتجاهلوا التنبيه الحقيقي بين مئة كاذب، وهي ظاهرة إرهاق التنبيهات (Alert Fatigue) التي قتلت كشفًا في حوادث حقيقية موثقة.",
      "تصميم حالة الاستخدام الجيد يسبق الضبط: فرضية سلوك مهاجم محددة، وسياق يميز البريء (حساب خدمة معروف، جهاز إدارة، ساعة مجدولة)، وإيجابيات كاذبة متوقعة مكتوبة قبل النشر، وخطوات فرز قصيرة. قاعدة «PowerShell مرمّز» تصبح أذكى بسياق: من جهاز محطة عمل عادية لا خادم إدارة، وبعملية أب غير متوقعة، وبمستخدم غير إداري. السياق يرفع الدقة دون رفع العتبة وإعماء القاعدة عن هجوم هادئ.",
      "الضبط (Tuning) علاجات مرتبة: أولًا إصلاح خطأ منطق أو حقل، ثم إضافة سياق مميز، ثم استثناء ضيق موثق (حساب وجهاز وسبب ومالك وانتهاء)، ثم رفع عتبة بدراسة أثرها على هجوم حقيقي محتمل، وأخيرًا خفض خطورة أو تقاعد إن ماتت القيمة. استثناء واسع مثل «تجاهل كل PowerShell من قسم تقنية المعلومات» باب مفتوح للمهاجم الذي يسرق حسابًا من القسم نفسه. كل ضبط يُقاس قبل وبعد برقم ضجيج أسبوعي ودقة.",
    ],
    explanationEn: [
      "A false positive is an alert on benign behaviour resembling attacker behaviour: a legitimate admin tool running encoded PowerShell, backup software reading many files at night. It is not a moral flaw in the rule but design information: every sensitive rule catches some innocent. The real flaw is deploying without measuring its noise and letting it drown analysts until they ignore the true alert among a hundred false — alert fatigue, which has killed detection in documented real incidents.",
      "Good use-case design precedes tuning: a specific attacker-behaviour hypothesis, context distinguishing the benign (known service account, admin device, scheduled hour), expected false positives written before deployment, and short triage steps. An 'encoded PowerShell' rule gets smarter with context: from an ordinary workstation not an admin server, with an unexpected parent process, by a non-admin user. Context raises precision without raising the threshold and blinding the rule to a quiet attack.",
      "Tuning remedies in order: first fix logic or field errors, then add distinguishing context, then a narrow documented exception (account, device, reason, owner, expiry), then raise the threshold studying its effect on a plausible real attack, finally lower severity or retire if value died. A broad exception like 'ignore all PowerShell from IT' is an open door for an attacker stealing an IT account. Every tuning is measured before and after with weekly noise and precision numbers.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: قس ضجيج قاعدة وقرر علاجها",
          en: "From zero: measure a rule's noise and decide its remedy",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: تنبيهات أسبوع تجريبية مصنفة حقيقية أو كاذبة بمصدرها. (1) نعدّ الكل والحقيقي. (2) نحسب الدقة. (3) نجد مصدر الضجيج الأكبر. (4) نطبع قرار ضبط مقترحًا. غيّر أعداد مصدر وشغّل مجددًا ولاحظ تغير القرار. الرقم قبل الرأي عادة المهندس.",
            "لاحظ أن دقة منخفضة مع تنبيهات حقيقية قيمة تعني ضبطًا لا تقاعدًا، بينما ضجيج كامل بلا حقيقي شهرًا يعني تقاعدًا أو إعادة تصميم جذرية. القرار بالرقم والسياق معًا.",
          ],
          en: [
            "A small working example: a week of sample alerts labelled true or false with source. (1) Count total and true. (2) Compute precision. (3) Find the biggest noise source. (4) Print a proposed tuning decision. Change one source's counts and rerun; watch the decision change. Number before opinion is the engineer's habit.",
            "Notice low precision with valuable true alerts means tuning, not retirement, while a month of pure noise with no true means retirement or radical redesign. Decision by number and context together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قياس ضجيج قاعدة أسبوعيًا واقتراح ضبط\nfrom collections import Counter\nalerts = [\n    ("true", "workstation-sara"), ("false", "admin-tool"),\n    ("false", "admin-tool"), ("false", "admin-tool"),\n    ("false", "backup-svc"), ("true", "workstation-omar"),\n    ("false", "admin-tool"), ("false", "admin-tool"),\n]\ntotal = len(alerts)\ntrue_n = sum(1 for label, _ in alerts if label == "true")\nnoise = Counter(src for label, src in alerts if label == "false")\nprint(f"total={total} true={true_n} precision={true_n/total:.0%}")\nprint("top noise:", noise.most_common(1))\nprint("decision: narrow exception for admin-tool account+device, owner+expiry")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ثمانية تنبيهات مصنفة. (2) الدقة اثنان من ثمانية أي 25%. (3) مصدر الضجيج الأكبر أداة الإدارة بخمسة. (4) القرار استثناء ضيق لحساب الأداة وجهازها بمالك وانتهاء، لا إطفاء القاعدة التي صادت حقيقيين.",
            en: "Line by line: (1) eight labelled alerts. (2) precision two of eight, 25%. (3) biggest noise source is the admin tool with five. (4) decision: narrow exception for the tool's account and device with owner and expiry — not disabling a rule that caught two true alerts.",
          },
          expectedOutput:
            "total=8 true=2 precision=25%\ntop noise: [('admin-tool', 5)]\ndecision: narrow exception for admin-tool account+device, owner+expiry",
        },
      },
      {
        title: {
          ar: "سياق يميز البريء من المهاجم",
          en: "Context that separates benign from attacker",
        },
        paragraphs: {
          ar: [
            "أقوى سياقات التمييز: هوية الحساب (خدمة معروفة أم مستخدم عادي)، والجهاز (خادم إدارة أم محطة عمل)، والعملية الأب (أداة مجدولة أم معالج نصوص)، والوقت (نافذة صيانة أم فجر عطلة)، والوجهة الشبكية (عنوان داخلي معروف أم خارجي جديد). كل سياق تضيفه للقاعدة يجب أن يكون حقلًا موجودًا فعلًا في بياناتك ومستقرًا، لا أمنية توثيقية.",
            "احذر سياقًا يملكه المهاجم: اسم ملف يستطيع تسميته، أو ساعة يستطيع الانتظار لها. السياق القوي ما يصعب تزويره: حساب خدمة مقيد بجهاز واحد، أو توقيع برنامج موثق، أو عملية أب مؤسسية ثابتة.",
          ],
          en: [
            "Strongest distinguishing contexts: account identity (known service vs ordinary user), device (admin server vs workstation), parent process (scheduled tool vs word processor), time (maintenance window vs holiday dawn), network destination (known internal vs new external). Every context you add must be a field actually present and stable in your data, not a documentation wish.",
            "Beware context the attacker controls: a filename they can choose, or an hour they can wait for. Strong context is hard to forge: a service account bound to one device, a verified program signature, a fixed corporate parent process.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي علاج لضجيج هذه القاعدة؟",
            en: "Decision: which remedy for this rule's noise?",
          },
          headers: {
            ar: ["الحالة", "العلاج", "لماذا"],
            en: ["Case", "Remedy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ضجيج من حساب خدمة واحد معروف وجهاز واحد",
                "استثناء ضيق موثق",
                "مصدر بريء محدد بدقة يصعب تقليده",
              ],
              cellsEn: [
                "Noise from one known service account and device",
                "Narrow documented exception",
                "Precisely identified benign source, hard to mimic",
              ],
            },
            {
              cellsAr: [
                "بريء ومهاجم يختلفان بالعملية الأب",
                "إضافة سياق الأب للقاعدة",
                "تمييز سلوكي يرفع الدقة دون إعماء",
              ],
              cellsEn: [
                "Benign and attacker differ by parent process",
                "Add parent context to rule",
                "Behavioural distinction raising precision without blindness",
              ],
            },
            {
              cellsAr: [
                "عتبة خمسة تصيد نسخًا احتياطيًا شرعيًا دائمًا",
                "رفع عتبة بدراسة أثر",
                "إن بقي هجوم حقيقي فوق العتبة الجديدة مرئيًا",
              ],
              cellsEn: [
                "Threshold five always catches legitimate backup",
                "Raise threshold studying impact",
                "If a real attack stays visible above the new threshold",
              ],
            },
            {
              cellsAr: [
                "شهر كامل ضجيج بلا تنبيه حقيقي واحد",
                "تقاعد أو إعادة تصميم",
                "قيمة ميتة تستهلك انتباه المحللين عبثًا",
              ],
              cellsEn: [
                "Full month of noise, zero true alerts",
                "Retire or redesign",
                "Dead value consuming analyst attention in vain",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سجل ضبط ومراجعة استثناءات",
          en: "Tuning log and exception review",
        },
        paragraphs: {
          ar: [
            "كل ضبط يُسجل: التاريخ، والقاعدة، والتغيير، وسبب برقم ضجيج قبل، والمالك، وتاريخ مراجعة. الاستثناءات تنتهي افتراضيًا وتُجدد بدليل حاجة مستمرة، لا تعيش للأبد بنسيان جماعي. مراجعة شهرية قصيرة لقائمة الاستثناءات المنتهية أرخص من حادث عبر باب منسي.",
            "شارك أرقام الضجيج مع المحللين بشفافية؛ ثقتهم بالقواعد رأس مالك، وقاعدة يثقون بها تُفرز بجدية حين تصرخ حقًا.",
          ],
          en: [
            "Every tuning is logged: date, rule, change, reason with before-noise number, owner, review date. Exceptions expire by default and renew with evidence of continuing need; they do not live forever by collective forgetting. A short monthly review of expiring exceptions is cheaper than an incident through a forgotten door.",
            "Share noise numbers transparently with analysts; their trust in rules is your capital, and a trusted rule gets serious triage when it truly screams.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "استثناء واسع باب للمهاجم",
            en: "A broad exception is a door for the attacker",
          },
          body: {
            ar: "«تجاهل قسمًا كاملًا» يعني حسابًا مسروقًا واحدًا من القسم يمر صامتًا؛ ضيّق الاستثناء لحساب وجهاز وسبب وانتهاء دائمًا.",
            en: "'Ignore a whole department' means one stolen department account passes silently; always narrow exceptions to account, device, reason, and expiry.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "رفع العتبة حتى الصمت",
          en: "Raising the threshold into silence",
        },
        body: {
          ar: "عتبة عالية تريح الضجيج وتُعمي عن هجوم هادئ بطيء؛ ادرس أثرها على سيناريو هجوم واقعي قبل اعتمادها.",
          en: "A high threshold calms noise and blinds you to a slow quiet attack; study its effect on a realistic attack scenario first.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "ضبط بلا قياس قبل وبعد",
          en: "Tuning without before/after measurement",
        },
        body: {
          ar: "لا تعرف إن نجح علاجك أو نقل الضجيج لمكان آخر؛ الرقم الأسبوعي حكمك.",
          en: "You cannot know if your remedy worked or moved noise elsewhere; the weekly number is your judge.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "احسب أثر استثناء", en: "Compute exception impact" },
        prompt: {
          ar: "قاعدة 80 تنبيهًا أسبوعيًا منها 6 حقيقية، واستثناء ضيق يزيل 50 كاذبة. احسب الدقة قبل وبعد.",
          en: "A rule fires 80 weekly alerts, 6 true; a narrow exception removes 50 false. Compute precision before and after.",
        },
        solution: {
          language: "python",
          code: '# دقة قبل الاستثناء وبعده\ntotal, true_n, removed_false = 80, 6, 50\nbefore = true_n / total\nafter = true_n / (total - removed_false)\nprint(f"before={before:.0%} after={after:.0%} remaining={total-removed_false}")',
          explanation: {
            ar: "الدقة تقفز من 8% إلى 20% ويبقى 30 تنبيهًا؛ تحسن كبير بلا فقدان أي تنبيه حقيقي واحد.",
            en: "Precision jumps from 8% to 20% with 30 alerts remaining; big improvement losing no true alert.",
          },
        },
      },
      {
        title: { ar: "صمم سياقًا مميزًا", en: "Design distinguishing context" },
        prompt: {
          ar: "قاعدة تنزيل ملفات تنفيذية تصيد تحديثات مشروعة. اقترح سياقين يميزان المهاجم واشرح صعوبة تزوير كل منهما.",
          en: "An executable-download rule catches legitimate updates. Propose two contexts distinguishing the attacker and explain each one's forgery difficulty.",
        },
        solution: {
          language: "text",
          code: "1) وجهة شبكية خارجية جديدة غير نطاق تحديثات الشركة المعروف: المهاجم يستطيع تسجيل نطاق مشابه لكنه لا يملك نطاق الشركة نفسه.\n2) عملية أب متصفح أو معالج نصوص بدل خدمة التحديث المؤسسية: تزوير الأب الحقيقي أصعب من تسمية ملف.\n1) New external destination vs known update domain. 2) Browser/word-processor parent vs corporate update service.",
          explanation: {
            ar: "سياق قوي ما يصعب تزويره: ملكية نطاق وهوية عملية أب مؤسسية، لا اسم ملف يختاره المهاجم.",
            en: "Strong context is hard to forge: domain ownership and corporate parent identity, not an attacker-chosen filename.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإيجابية الكاذبة معلومة تصميم، وإرهاق التنبيهات خطر يقتل الكشف.",
      "سياق مميز يرفع الدقة دون رفع عتبة تُعمي عن هجوم هادئ.",
      "علاجات مرتبة: إصلاح، سياق، استثناء ضيق، عتبة مدروسة، تقاعد.",
      "كل ضبط واستثناء بمالك وانتهاء وقياس قبل وبعد.",
    ],
    takeawaysEn: [
      "False positives are design information; alert fatigue is a detection-killing danger.",
      "Distinguishing context raises precision without a blinding threshold raise.",
      "Remedies in order: fix, context, narrow exception, studied threshold, retire.",
      "Every tuning and exception has owner, expiry, and before/after measurement.",
    ],
    glossary: [
      {
        term: "False Positive",
        termAr: "الإيجابية الكاذبة",
        definition: {
          ar: "تنبيه على سلوك بريء يشبه سلوك مهاجم في نمط القاعدة.",
          en: "An alert on benign behaviour resembling attacker behaviour in the rule pattern.",
        },
      },
      {
        term: "Alert Fatigue",
        termAr: "إرهاق التنبيهات",
        definition: {
          ar: "تجاهل المحللين التنبيهات لكثرة كاذبها حتى يفوتهم الحقيقي.",
          en: "Analysts ignoring alerts from excess false ones until the true is missed.",
        },
      },
      {
        term: "Exception",
        termAr: "الاستثناء",
        definition: {
          ar: "إعفاء ضيق موثق لحساب وجهاز وسبب ومالك وتاريخ انتهاء.",
          en: "A narrow documented exemption for account, device, reason, owner, expiry.",
        },
      },
      {
        term: "Context",
        termAr: "السياق",
        definition: {
          ar: "حقول مميزة كالحساب والجهاز والأب تفصل البريء عن المهاجم.",
          en: "Distinguishing fields like account, device, and parent separating benign from attacker.",
        },
      },
      {
        term: "Threshold",
        termAr: "العتبة",
        definition: {
          ar: "حد رقمي يبدأ عنده التنبيه كخمس محاولات فشل دخول.",
          en: "A numeric limit where alerting starts, such as five logon failures.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: سجل ضبط مبسط ومراجعة انتهاء الاستثناءات\n# python3 tuning_log.py\nfrom datetime import date\nexceptions = [\n    {"rule": "powershell-encoded", "scope": "svc-admin@SRV01", "expires": date(2027, 1, 15)},\n    {"rule": "mass-file-read", "scope": "backup-svc@SRV02", "expires": date(2026, 12, 1)},\n]\ntoday = date(2026, 12, 30)\nfor e in exceptions:\n    state = "EXPIRED - review now" if e["expires"] < today else "active"\n    print(e["rule"], e["scope"], state)',
    quiz: [
      {
        questionAr: "ما خطر إرهاق التنبيهات (Alert Fatigue)؟",
        questionEn: "What is the danger of alert fatigue?",
        optionsAr: [
          "تجاهل المحللين التنبيه الحقيقي بين كاذب كثير",
          "ارتفاع فاتورة تخزين السجلات الشهرية فقط في بيئة العمل المعتادة دون تحقق إضافي",
          "بطء شبكة مركز العمليات في أوقات الذروة",
          "نسيان كلمات مرور حسابات الخدمة المعروفة",
        ],
        optionsEn: [
          "Analysts ignoring the true alert among many false ones",
          "Only a higher monthly log-storage bill in the usual work environment without extra checking",
          "SOC network slowness at peak hours",
          "Forgetting known service-account passwords",
        ],
        answer: 0,
        explanationAr: "كثرة الكاذب تدرب المحلل على التجاهل فيفوته الحقيقي.",
        explanationEn:
          "Excess false alerts train analysts to ignore, missing the true one.",
      },
      {
        questionAr: "ضجيج من حساب خدمة واحد وجهاز واحد معروف. العلاج؟",
        questionEn: "Noise from one known service account and device. Remedy?",
        optionsAr: [
          "تجاهل كل تنبيهات القسم كاملًا للأبد",
          "استثناء ضيق موثق بمالك وتاريخ انتهاء",
          "حذف القاعدة نهائيًا من المنصة فورًا",
          "رفع خطورة القاعدة لأعلى مستوى دائمًا كما يبدو من أول نظرة سريعة على التنبيه",
        ],
        optionsEn: [
          "Ignore the whole department's alerts forever",
          "A narrow documented exception with owner and expiry",
          "Delete the rule from the platform forever immediately",
          "Always raise the rule severity to maximum as it appears from a first quick look at the alert",
        ],
        answer: 1,
        explanationAr: "مصدر بريء محدد بدقة يعالج باستثناء ضيق موثق.",
        explanationEn:
          "A precisely identified benign source gets a narrow documented exception.",
      },
      {
        questionAr: "لماذا السياق أفضل أحيانًا من رفع العتبة؟",
        questionEn:
          "Why is context sometimes better than raising the threshold?",
        optionsAr: [
          "لأنه أرخص تنفيذًا دائمًا بلا استثناء أبدًا عند الاعتماد على الانطباع الأول وحده دائمًا",
          "لأنه يلغي الحاجة لبيانات المصدر أصلًا",
          "يرفع الدقة دون إعماء عن هجوم هادئ بطيء",
          "لأنه يخفي التنبيهات عن المحللين تمامًا",
        ],
        optionsEn: [
          "Because it is always cheaper to implement, no exception when relying on first impression alone, always",
          "Because it eliminates needing source data at all",
          "It raises precision without blinding to a slow quiet attack",
          "Because it hides alerts from analysts completely",
        ],
        answer: 2,
        explanationAr: "السياق يميز البريء سلوكيًا ويبقي الهجوم الهادئ مرئيًا.",
        explanationEn:
          "Context distinguishes benign behaviourally, keeping quiet attacks visible.",
      },
      {
        questionAr: "كل استثناء ضبط يجب أن يحمل؟",
        questionEn: "Every tuning exception must carry?",
        optionsAr: [
          "اسم مدير الشركة وتوقيعه اليدوي الكامل",
          "وعدًا شفهيًا من فريق التطبيقات فقط",
          "لا شيء، الاستثناءات تعيش للأبد بصمت",
          "مالكًا وسببًا وتاريخ انتهاء ومراجعة",
        ],
        optionsEn: [
          "Company director's name and full handwritten signature",
          "Only a verbal promise from the applications team",
          "Nothing; exceptions live forever silently",
          "An owner, reason, expiry date, and review",
        ],
        answer: 3,
        explanationAr: "مالك وسبب وانتهاء ومراجعة تمنع أبوابًا منسية.",
        explanationEn:
          "Owner, reason, expiry, and review prevent forgotten doors.",
      },
    ],
  },
];
