import type { CourseLesson } from "@/data/course-types";

export const compilersUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "dsl-transpilers-macros-metaprogramming",
    titleAr:
      "لغات المجال والمحوّلات والماكرو (DSL, Transpilers & Macros): مترجمات صغيرة لأهداف محددة",
    titleEn:
      "DSLs, transpilers, and macros: small compilers for specific goals",
    summaryAr:
      "ليست كل ترجمة لغة كاملة لمعالج: لغات مجال مخصصة (DSL) كاستعلامات وتهيئة وقوالب، ومحوّلات (Transpilers) بين لغات عالية كTypeScript وBabel بخرائط مصدر (Source Maps)، وماكرو (Macros) يولّد شيفرة وقت ترجمة بنظافة صحية (Hygiene). نتعلم متى تبني DSL داخلية أو خارجية، وكيف تحفظ خرائط مصدر مواضع أصلية عبر تحويلات، وحدود توليد شيفرة آمن قابل صيانة.",
    summaryEn:
      "Not every translation is a full language to a processor: domain-specific languages for queries, configuration, and templates; transpilers between high-level languages like TypeScript and Babel with source maps; and macros generating code at compile time with hygiene. We learn when to build an internal or external DSL, how source maps preserve original positions through transforms, and the limits of safe maintainable code generation.",
    duration: "75 دقيقة",
    source: "https://babeljs.io/docs/",
    prerequisitesAr: [
      "الدرس السابق: التشخيصات وخوادم اللغة.",
      "خط أنابيب كامل من معجمي لدلالي؛ هنا نعيد استعماله بأهداف أصغر.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Diagnostics and language servers.",
      "The full pipeline from lexical to semantic; here we reuse it for smaller goals.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "تمييز DSL داخلية وخارجية واختيار بحسب مستخدمين وأدوات.",
      "بناء محوّل مصغر يحفظ مواضع بخريطة مصدر مبسطة.",
      "شرح ماكرو صحي يمنع التقاط أسماء غير مقصود.",
      "تقييم توليد شيفرة مقابل مكتبة وتجريد عادي.",
      "تصميم رسائل خطأ DSL بلغة مجالها لا بلغة تنفيذها.",
    ],
    objectivesEn: [
      "Distinguish internal and external DSLs and choose by users and tooling.",
      "Build a mini transpiler preserving positions with a simplified source map.",
      "Explain hygienic macros preventing unintended name capture.",
      "Evaluate code generation versus a library and ordinary abstraction.",
      "Design DSL error messages in its domain language, not its implementation language.",
    ],
    explanationAr: [
      "لغة مجال مخصصة (DSL) لغة صغيرة لمشكلة ضيقة: SQL للاستعلام، وCSS للتنسيق، وتعبيرات نمطية لمطابقة نص، وصيغ تهيئة. خارجية بقواعد ومحلل خاصين تمنح صياغة مثلى وتشخيصات مجال، وداخلية مدمجة في لغة مضيفة كبانٍ سلس في مكتبة تستعير أدواتها وأنواعها. اختيار بحسب من يكتبها: خبراء مجال غير مبرمجين يحتاجون خارجية مصقولة، ومبرمجون يكفيهم داخلية سريعة.",
      "المحوّل (Transpiler) مترجم هدفه لغة عالية: TypeScript إلى JavaScript، وBabel يحوّل JavaScript حديثًا لأقدم، وSass إلى CSS. خط أنابيبه مألوف: تحليل لشجرة، تحويلات شجرة، توليد نص هدف. خريطة المصدر (Source Map) تسجل مقابلة كل موضع هدف بموضعه الأصلي فتظهر أخطاء ومصححات بلغة كتبها الإنسان لا مولّدة. بلا خريطة، تصحيح محوّل كابوس مواضع غريبة.",
      "الماكرو (Macro) توليد شيفرة وقت ترجمة: نمط يطابق شيفرة ويستبدلها بقالب موسع. ماكرو نصي ساذج كمعالج C المسبق يلتقط أسماء غير مقصودة ويقيّم وسائط مرتين. ماكرو صحي (Hygienic) في Rust وScheme يحترم نطاقات: أسماء قالب لا تلتقط متغيرات موقع استعمال ولا العكس. قوة توليد بلا مفاجآت التقاط شرط استعمال مهني.",
      "توليد شيفرة مقابل مكتبة مقايضة صيانة: توليد يلغي تكرارًا نمطيًا ضخمًا ويخصص أداء، لكنه يضيف طبقة شيفرة مولّدة يجب تصحيحها ونسخها وفهمها. قاعدة عملية: مكتبة وتجريد أولًا، وتوليد حين يثبت تكرار أو أداء أو توليد من مصدر حقيقة واحد كعقود API. شيفرة مولّدة تُقرأ وتُختبر وتُنسخ كأي شيفرة، لا سحر معفى.",
    ],
    explanationEn: [
      "A domain-specific language is a small language for a narrow problem: SQL for querying, CSS for styling, regular expressions for text matching, configuration formats. External, with its own grammar and parser, gives optimal syntax and domain diagnostics; internal, embedded in a host language like a fluent builder library, borrows its tools and types. Choice depends on who writes it: non-programmer domain experts need a polished external one; programmers suffice with a fast internal one.",
      "A transpiler is a compiler whose target is a high-level language: TypeScript to JavaScript, Babel converting modern JavaScript to older, Sass to CSS. Its pipeline is familiar: parse to a tree, transform the tree, generate target text. A source map records each target position's correspondence to its original position, so errors and debuggers speak the human-written language, not the generated. Without a map, debugging transpiled code is a foreign-position nightmare.",
      "A macro is compile-time code generation: a pattern matching code and replacing it with an expanded template. A naive textual macro like C's preprocessor captures unintended names and evaluates arguments twice. A hygienic macro in Rust and Scheme respects scopes: template names capture neither use-site variables nor vice versa. Generation power without capture surprises is a condition of professional use.",
      "Code generation versus a library is a maintenance tradeoff: generation eliminates massive patterned repetition and specializes performance, but adds a generated-code layer to debug, version, and understand. A practical rule: library and abstraction first; generation when repetition, performance, or single-source-of-truth generation like API contracts proves it. Generated code is read, tested, and versioned like any code, no exempt magic.",
    ],
    sections: [
      {
        title: {
          ar: "DSL استعلام مصغرة بمحلل خاص",
          en: "A mini query DSL with its own parser",
        },
        paragraphs: {
          ar: [
            "لغة استعلام مثل find users where age > 18 sort name: معجمي ونحوي صغيران ودلالي يفحص حقولًا معروفة ورسائل خطأ بلغة مجال: حقل غير معروف واقتراح أقرب اسم. مستخدم مجال يقرأ استعلامه كجملة لا كنداءات مكتبة متسلسلة.",
            "داخلية مكافئة بانٍ سلس find('users').where('age','>',18) تستعير أنواع مضيف وأدواته بلا محلل جديد. صياغة أقل مثالية وتطوير أسرع بكثير غالبًا.",
          ],
          en: [
            "A query language like find users where age > 18 sort name: small lexer and parser, semantics checking known fields, and error messages in domain language: unknown field with nearest-name suggestion. A domain user reads their query as a sentence, not chained library calls.",
            "An internal equivalent fluent builder find('users').where('age','>',18) borrows host types and tools with no new parser. Less ideal syntax, usually far faster development.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Mini external DSL: parse and validate a query sentence\nKNOWN_FIELDS = {'name','age','city'}\ndef parse_query(src):\n    parts = src.split()\n    assert parts[0] == 'find' and parts[2] == 'where', 'expected: find <table> where <field> <op> <value>'\n    field, op, value = parts[3], parts[4], parts[5]\n    if field not in KNOWN_FIELDS:\n        raise ValueError(f'unknown field {field!r}; known: {sorted(KNOWN_FIELDS)}')\n    return {'table': parts[1], 'field': field, 'op': op, 'value': value}\nprint(parse_query('find users where age > 18'))\ntry:\n    parse_query('find users where salary > 5')\nexcept ValueError as e:\n    print('domain error:', e)",
          explanation: {
            ar: "مثال عملي على: DSL استعلام مصغرة بمحلل خاص.",
            en: "Worked example: A mini query DSL with its own parser.",
          },
        },
        table: {
          title: {
            ar: "قرار: DSL خارجية أم داخلية أم مكتبة؟",
            en: "Decision: external DSL, internal DSL, or library?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "السبب"],
            en: ["Situation", "Choice", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "خبراء مجال غير مبرمجين",
                "خارجية مصقولة",
                "صياغة وتشخيصات بلغة مجالهم",
              ],
              cellsEn: [
                "Non-programmer domain experts",
                "Polished external",
                "Syntax and diagnostics in their domain language",
              ],
            },
            {
              cellsAr: [
                "مبرمجون وتكرار نمطي",
                "داخلية بانٍ سلس",
                "أدوات مضيف بلا محلل جديد",
              ],
              cellsEn: [
                "Programmers, patterned repetition",
                "Internal fluent builder",
                "Host tools, no new parser",
              ],
            },
            {
              cellsAr: [
                "منطق متغير معقد",
                "مكتبة عادية",
                "تجريد مرن بلا لغة جديدة",
              ],
              cellsEn: [
                "Complex changing logic",
                "Ordinary library",
                "Flexible abstraction, no new language",
              ],
            },
            {
              cellsAr: [
                "توليد من عقد واحد",
                "مولّد شيفرة",
                "مصدر حقيقة واحد لعملاء كثيرين",
              ],
              cellsEn: [
                "Generation from one contract",
                "Code generator",
                "One source of truth for many clients",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كل DSL لغة تحتاج أدواتها",
            en: "Note: every DSL is a language needing its tools",
          },
          body: {
            ar: "تلوين وتشخيصات وتوثيق واختبارات وترحيل إصدارات: كلفة لغة كاملة مصغرة لا محلل فقط.",
            en: "Highlighting, diagnostics, documentation, tests, version migration: the cost of a whole mini language, not just a parser.",
          },
        },
      },
      {
        title: {
          ar: "خريطة مصدر تحفظ مواضع أصلية",
          en: "A source map preserves original positions",
        },
        paragraphs: {
          ar: [
            "تحويل يضيف سطر ترويسة ويعيد تسمية متغيرات يزيح كل مواضع هدف عن أصلها. خريطة مصدر جدول مقابلة مقاطع هدف بأصلها ملفًا وسطرًا وعمودًا واسمًا أصليًا أحيانًا. مصحح يترجم موضع تنفيذ مولّد لأصلي فيقف عند سطر كتبه الإنسان بمتغيراته الأصلية.",
            "خرائط متسلسلة عبر تحويلات متعددة تتركب: TypeScript ثم تجميع ثم تصغير، وكل خطوة خريطتها، وتركيبها يعيد للأصل الأول. كسر حلقة واحدة يفقد مواضع نهائية.",
          ],
          en: [
            "A transform adding a header line and renaming variables shifts every target position from its origin. A source map is a table mapping target segments to their origin file, line, column, and sometimes original name. A debugger translates a generated execution position to the original, stopping at the human-written line with its original variables.",
            "Chained maps across multiple transforms compose: TypeScript, then bundling, then minification, each step with its map, composition returning to the first origin. Breaking one link loses final positions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Simplified source map: target line -> original line\nsource_map = {2: 1, 3: 2, 4: 3}  # header line added at top\ndef original_position(target_line):\n    return source_map.get(target_line, target_line)\nfor target in [2, 3, 4]:\n    print(f'generated line {target} -> original line {original_position(target)}')",
          explanation: {
            ar: "مثال عملي على: خريطة مصدر تحفظ مواضع أصلية.",
            en: "Worked example: A source map preserves original positions.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: انشر خرائط مصدر بوعي أمني",
            en: "Tip: publish source maps with security awareness",
          },
          body: {
            ar: "خرائط تكشف شيفرة أصلية كاملة؛ في إنتاج حساس قدّمها لأدوات خطأ داخلية لا للعامة.",
            en: "Maps reveal complete original code; in sensitive production, serve them to internal error tools, not the public.",
          },
        },
      },
      {
        title: {
          ar: "ماكرو صحي لا يلتقط أسماء",
          en: "A hygienic macro captures no names",
        },
        paragraphs: {
          ar: [
            "ماكرو تبديل يستعمل متغيرًا مؤقتًا tmp: بلا نظافة، موقع استعمال فيه tmp خاص يتصادم فيفسد قيمة مستخدم. نظافة صحية تسمي مؤقت قالب بهوية فريدة نطاقيًا فلا يلتقط ولا يُلتقط. تقييم وسيط مرة واحدة شرط آخر: ماكرو يكرر وسيطًا بآثار جانبية يضاعف أثره.",
            "ماكرو إجرائي في Rust يحوّل شجرة رموز لشجرة بفحص أنواع لاحق، وقوة كاملة بمسؤولية تشخيصات ومواضع أصلية محفوظة عبر توليد.",
          ],
          en: [
            "A swap macro using a temporary tmp: without hygiene, a use site with its own tmp collides and corrupts a user value. Hygiene names the template temporary with a unique scoped identity, capturing nothing and captured by nothing. Evaluating an argument once is another condition: a macro repeating a side-effecting argument multiplies its effect.",
            "Procedural macros in Rust transform token trees to trees with later type checking: full power with responsibility for diagnostics and original positions preserved through generation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Hygiene: template temporary must not capture user variables\n# naive swap macro:  tmp = a; a = b; b = tmp   (clobbers user tmp!)\n# hygienic swap:     __tmp_1 = a; a = b; b = __tmp_1\ntmp, a, b = 'user-value', 1, 2\n__tmp_1 = a; a = b; b = __tmp_1\nprint('a,b =', a, b, '| user tmp preserved:', tmp)",
          explanation: {
            ar: "مثال عملي على: ماكرو صحي لا يلتقط أسماء.",
            en: "Worked example: A hygienic macro captures no names.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ماكرو نصي يقيّم وسيطًا مرتين",
            en: "Warning: a textual macro evaluating an argument twice",
          },
          body: {
            ar: "وسيط بزيادة أو نداء دالة يتكرر أثره الجانبي بصمت؛ قيّم مرة في متغير مؤقت صحي دائمًا.",
            en: "An argument with increment or function call repeats its side effect silently; always evaluate once into a hygienic temporary.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بناء DSL خارجية لمشكلة مكتبة",
          en: "Building an external DSL for a library problem",
        },
        body: {
          ar: "كلفة لغة وأدوات كاملة لتكرار يحله تجريد عادي؛ مكتبة أولًا دائمًا.",
          en: "Full language and tooling cost for repetition ordinary abstraction solves; library first, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تحويل بلا خريطة مصدر",
          en: "Transforming without a source map",
        },
        body: {
          ar: "تصحيح شيفرة مولّدة بمواضع غريبة وأسماء مشوهة كابوس دعم.",
          en: "Debugging generated code with foreign positions and mangled names is a support nightmare.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ماكرو يلتقط أسماء أو يكرر وسائط",
          en: "A macro capturing names or repeating arguments",
        },
        body: {
          ar: "فساد صامت لقيم مستخدم وآثار مضاعفة؛ نظافة وتقييم واحد شرطان.",
          en: "Silent user-value corruption and multiplied effects; hygiene and single evaluation are conditions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صمم DSL تهيئة أو مكتبة",
          en: "Design a config DSL or library",
        },
        prompt: {
          ar: "فريق يحتاج تعريف قواعد تسعير تتغير أسبوعيًا بأيدي محللين غير مبرمجين. قرر DSL خارجية أو داخلية أو مكتبة وصمم صياغة مثال ورسالة خطأ مجال.",
          en: "A team needs pricing rules changed weekly by non-programmer analysts. Decide external DSL, internal DSL, or library; design example syntax and a domain error message.",
        },
        requirements: {
          ar: [
            "قرار بمعايير مستخدمين وأدوات وكلفة صيانة.",
            "مثال قاعدة ورسالة خطأ بلغة تسعير.",
          ],
          en: [
            "Decision by users, tooling, and maintenance criteria.",
            "Example rule and error message in pricing language.",
          ],
        },
        hint: {
          ar: "غير مبرمجين يرجحون صياغة مجال مصقولة وتشخيصاتها.",
          en: "Non-programmers favor polished domain syntax and its diagnostics.",
        },
        solution: {
          language: "text",
          code: "rule weekend_discount: when day in [sat, sun] and total > 100 apply 10% off\nerror: unknown field 'totl' in rule weekend_discount; did you mean 'total'?",
          explanation: {
            ar: "صياغة وتشخيص بلغة محللين لا بلغة تنفيذ.",
            en: "Syntax and diagnostics in analysts' language, not implementation language.",
          },
        },
      },
      {
        title: {
          ar: "حوّل مع خريطة مصدر",
          en: "Transpile with a source map",
        },
        prompt: {
          ar: "حوّل شيفرة مصغرة تضيف ترويسة وتعيد تسمية متغير، وابنِ خريطة مصدر مبسطة تربط كل سطر هدف بأصله واسم أصلي.",
          en: "Transpile mini code adding a header and renaming a variable; build a simplified source map linking each target line to its origin and original name.",
        },
        requirements: {
          ar: [
            "نص هدف وخريطة مقابلة سطور وأسماء.",
            "ترجمة موضع خطأ هدف لأصلي بمثال.",
          ],
          en: [
            "Target text and a line/name correspondence map.",
            "Translating a target error position to original by example.",
          ],
        },
        hint: {
          ar: "ترويسة تزحزح سطورًا وإعادة تسمية تحتاج اسمًا أصليًا في خريطة.",
          en: "A header shifts lines; renaming needs the original name in the map.",
        },
        solution: {
          language: "python",
          code: "generated = ['// generated', 'let total_1 = price * qty;', 'print(total_1);']\nsource_map = {2: (1, 'total'), 3: (2, 'total')}\nfor i, line in enumerate(generated, 1):\n    print(i, line, '->', source_map.get(i, 'header'))",
          explanation: {
            ar: "موضع هدف واسم مولّد يعودان لأصل إنساني بخريطة.",
            en: "Target position and generated name return to human origin by map.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DSL خارجية صياغة مجال مصقولة وداخلية تستعير أدوات مضيف.",
      "محوّل خط أنابيب مألوف هدفه لغة عالية وخريطة مصدر تحفظ مواضع.",
      "ماكرو صحي يولّد بلا التقاط أسماء وبتقييم وسيط واحد.",
      "مكتبة أولًا وتوليد حين يثبت تكرار أو أداء أو مصدر حقيقة واحد.",
      "كل DSL لغة كاملة مصغرة بكلفة أدوات وتشخيصات وصيانة.",
    ],
    takeawaysEn: [
      "External DSLs give polished domain syntax; internal ones borrow host tools.",
      "A transpiler is a familiar pipeline targeting a high-level language; source maps preserve positions.",
      "A hygienic macro generates without name capture and with single argument evaluation.",
      "Library first; generation when repetition, performance, or single source of truth proves it.",
      "Every DSL is a whole mini language with tooling, diagnostics, and maintenance cost.",
    ],
    glossary: [
      {
        term: "لغة المجال (DSL)",
        definition: {
          ar: "لغة صغيرة لمشكلة ضيقة بصياغة مجالها.",
          en: "A small language for a narrow problem in domain syntax.",
        },
      },
      {
        term: "المحوّل (Transpiler)",
        definition: {
          ar: "مترجم هدفه لغة عالية المستوى أخرى.",
          en: "A compiler whose target is another high-level language.",
        },
      },
      {
        term: "خريطة المصدر (Source Map)",
        definition: {
          ar: "مقابلة مواضع هدف مولّد بمواضع أصلية.",
          en: "Correspondence of generated target positions to original positions.",
        },
      },
      {
        term: "الماكرو (Macro)",
        definition: {
          ar: "توليد شيفرة وقت ترجمة بنمط وقالب موسع.",
          en: "Compile-time code generation by pattern and expanded template.",
        },
      },
      {
        term: "النظافة الصحية (Hygiene)",
        definition: {
          ar: "احترام نطاقات يمنع التقاط أسماء غير مقصود.",
          en: "Scope respect preventing unintended name capture.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Small compilers everywhere\ntools = [\n ('SQL', 'external DSL for queries'),\n ('TypeScript', 'transpiler to JavaScript'),\n ('Rust macros', 'hygienic code generation'),\n ('regex', 'DSL for text matching'),\n]\nfor name, kind in tools: print(f'{name:14s} {kind}')",
    quiz: [
      {
        questionAr:
          "خبراء مجال غير مبرمجين يكتبون قواعد أسبوعيًا. الأنسب غالبًا:",
        questionEn:
          "Non-programmer domain experts writing weekly rules usually fit:",
        optionsAr: [
          "ماكرو نصي",
          "مكتبة معقدة بلا توثيق",
          "DSL خارجية بصياغة وتشخيصات مجالهم",
          "شيفرة آلة مباشرة",
        ],
        optionsEn: [
          "Textual macros",
          "Complex undocumented library",
          "External DSL with domain syntax and diagnostics",
          "Direct machine code",
        ],
        answer: 2,
        explanationAr: "مستخدمون يقررون صياغة وتشخيصات لازمة.",
        explanationEn: "Users decide needed syntax and diagnostics.",
      },
      {
        questionAr: "خريطة مصدر وظيفتها الأساسية:",
        questionEn: "A source map's core function is:",
        optionsAr: [
          "تسريع تنفيذ",
          "ضغط شيفرة",
          "إخفاء أخطاء",
          "ربط مواضع هدف مولّد بمواضع أصلية لتصحيح وأخطاء",
        ],
        optionsEn: [
          "Speeding execution",
          "Compressing code",
          "Hiding errors",
          "Mapping generated target positions to original positions for debugging and errors",
        ],
        answer: 3,
        explanationAr: "مواضع إنسانية عبر تحويلات هدف الخريطة.",
        explanationEn: "Human positions through transforms are the map's goal.",
      },
      {
        questionAr: "ماكرو صحي يمنع أساسًا:",
        questionEn: "A hygienic macro mainly prevents:",
        optionsAr: [
          "التقاط أسماء قالب لمتغيرات موقع استعمال أو العكس",
          "كل توليد شيفرة",
          "فحص أنواع",
          "تضمين دوال",
        ],
        optionsEn: [
          "Template names capturing use-site variables or vice versa",
          "All code generation",
          "Type checking",
          "Function inlining",
        ],
        answer: 0,
        explanationAr: "نطاقات محترمة بلا تصادم أسماء صامت.",
        explanationEn: "Respected scopes with no silent name collisions.",
      },
      {
        questionAr: "توليد شيفرة يبرر مقابل مكتبة حين:",
        questionEn: "Code generation is justified over a library when:",
        optionsAr: [
          "أي تكرار صغير",
          "تكرار نمطي ضخم أو أداء أو مصدر حقيقة واحد يثبت حاجته",
          "رغبة إخفاء منطق",
          "غياب اختبارات",
        ],
        optionsEn: [
          "Any small repetition",
          "Massive patterned repetition, performance, or single source of truth proves need",
          "Desire to hide logic",
          "Absence of tests",
        ],
        answer: 1,
        explanationAr: "كلفة طبقة مولّدة تحتاج عائدًا مثبتًا.",
        explanationEn: "Generated-layer cost needs proven return.",
      },
    ],
  },
  {
    slug: "compiler-correctness-testing-production",
    titleAr:
      "صحّة المترجمات واختبارها (Compiler Correctness & Testing): فازينغ (Fuzzing) ودلالات رسمية وإنتاج LLVM",
    titleEn:
      "Compiler correctness and testing: fuzzing, formal semantics, and production LLVM",
    summaryAr:
      "مترجم خاطئ يفسد كل برنامج يترجمه صامتًا. نتعلم اختبار مترجمات ببرامج ذهبية واختلافية (Differential Testing) وفازينغ (Fuzzing) يولّد برامج عشوائية صالحة، وتصغير حالات فشل (Test Case Reduction)، وسلوك غير معرف (Undefined Behavior) حدود عقد لغة، ودلالات رسمية (Formal Semantics) تثبت تحويلات، وبناء إنتاجي على LLVM بممرات وهدف جديد وتصحيح DWARF ومطهرات (Sanitizers) وتعقيم ترجمة متقاطعة.",
    summaryEn:
      "A wrong compiler silently corrupts every program it compiles. We learn compiler testing with golden and differential testing, fuzzing generating valid random programs, test-case reduction, undefined behavior as language-contract boundaries, formal semantics proving transforms, and production building on LLVM with passes, a new target, DWARF debugging, sanitizers, and cross-compilation.",
    duration: "80 دقيقة",
    source: "https://llvm.org/docs/TestingGuide.html",
    prerequisitesAr: [
      "الدرس السابق: لغات المجال والمحوّلات والماكرو.",
      "خط أنابيب كامل وتحسينات وخلفيات؛ هنا نثبت أنها لا تكسر معنى.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: DSLs, transpilers, and macros.",
      "Full pipeline, optimizations, and back ends; here we prove they do not break meaning.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "تصميم اختبارات ذهبية واختلافية لمترجم بمعايير قبول واضحة.",
      "تشغيل فازينغ برامج صالحة وتصغير حالة فشل مكتشفة.",
      "شرح سلوك غير معرف كعقد لغة يمكّن تحسينات ويهدد شيفرة مهملة.",
      "قراءة دلالات رسمية مبسطة وحكم تحويل بصحتها.",
      "تخطيط بناء إنتاجي على LLVM بممرات وهدف وتصحيح ومطهرات.",
    ],
    objectivesEn: [
      "Design golden and differential compiler tests with clear acceptance criteria.",
      "Run valid-program fuzzing and reduce a discovered failure case.",
      "Explain undefined behavior as a language contract enabling optimizations and threatening careless code.",
      "Read simplified formal semantics and judge a transform by its correctness.",
      "Plan a production LLVM build with passes, target, debugging, and sanitizers.",
    ],
    explanationAr: [
      "اختبار مترجم طبقات: وحدات لمراحل منفردة، وبرامج ذهبية (Golden Tests) بمخرجات متوقعة نصًا أو سلوكًا، واختلافي (Differential) يقارن مترجمين أو مستويي تحسين على برنامج نفسه فيجب اتفاق سلوك ملاحظ. اختلاف O0 وO2 على برنامج بلا سلوك غير معرف دليل خطأ مترجم أو تحويل غير آمن. مجموعات اختبار لغات حقيقية آلاف برامج صغيرة كل منها يحرس خطأ تاريخيًا.",
      "فازينغ (Fuzzing) يولّد مدخلات عشوائية ويطارد انهيارات واختلافات: مولّد برامج صالحة نحويًا ودلاليًا أعمق وصولًا من بايتات عشوائية ترفض مبكرًا. أدوات مثل Csmith ولّدت برامج C عشوائية صالحة فاكتشفت مئات أخطاء مترجمات إنتاجية. حالة فشل ضخمة تُصغّر آليًا (Reduction) بحذف أجزاء مع بقاء الفشل حتى مثال أدنى يفهمه إنسان ويصلحه.",
      "سلوك غير معرف (Undefined Behavior) عقد لغة: برنامج يفيض صحيحًا مؤشرًا في C أو يقرأ ذاكرة محررة خرج من عقد اللغة، فيجوز للمترجم افتراض عدم حدوثه وتحسين على أساسه، ونتائج قد تبدو عبثية. ليس خطأ مترجم بل شيفرة كسرت عقدها. مطهرات (Sanitizers) كASan وUBSan تدخل فحوصًا وقت تشغيل تكشف كسر عقد في اختبارات قبل إنتاج.",
      "دلالات رسمية (Formal Semantics) تعرّف معنى برنامج رياضيًا: خطوات صغيرة أو قواعد أنواع أو نموذج ذاكرة، فيمكن إثبات تحويل يحفظ معنى أو اكتشاف مثال مضاد آليًا. CompCert مترجم C مثبت الصحّة رسميًا أبطأ تحسينًا وأعلى ضمانًا لبرامج حرجة. إنتاجيًا، LLVM يمنح ممرات وخلفيات وتصحيح DWARF ومطهرات وترجمة متقاطعة؛ عملك واجهة أمامية واختبارات وضبط أهداف لا إعادة بناء عالم.",
    ],
    explanationEn: [
      "Compiler testing is layered: unit tests per stage, golden tests with expected text or behavior output, and differential testing comparing two compilers or optimization levels on the same program, where observable behavior must agree. O0 versus O2 disagreement on a program without undefined behavior proves a compiler bug or unsafe transform. Real language test suites are thousands of small programs, each guarding a historical bug.",
      "Fuzzing generates random inputs hunting crashes and disagreements: a syntactically and semantically valid program generator reaches deeper than random bytes rejected early. Tools like Csmith generated valid random C programs discovering hundreds of production compiler bugs. A huge failure case is automatically reduced by deleting parts while failure persists, to a minimal example a human understands and fixes.",
      "Undefined behavior is a language contract: a program overflowing a signed integer in C or reading freed memory left the language contract, so the compiler may assume it never happens and optimize on that basis, with seemingly absurd results. It is not a compiler bug but code breaking its contract. Sanitizers like ASan and UBSan insert runtime checks detecting contract breaks in tests before production.",
      "Formal semantics defines program meaning mathematically: small steps, type rules, or a memory model, so a transform can be proven meaning-preserving or a counterexample found automatically. CompCert is a formally verified C compiler, slower-optimizing and higher-assurance for critical programs. In production, LLVM provides passes, back ends, DWARF debugging, sanitizers, and cross-compilation; your work is front end, tests, and target tuning, not rebuilding the world.",
    ],
    sections: [
      {
        title: {
          ar: "اختلافي يكشف خطأ تحويل",
          en: "Differential testing exposes a transform bug",
        },
        paragraphs: {
          ar: [
            "برنامج نفسه بمستويي تحسين يعطي نتيجتين مختلفتين وبلا سلوك غير معرف: واحد منهما خاطئ حتمًا. تصغير آلي يحذف جملًا وتبسيط تعابير مع بقاء اختلاف حتى أسطر قليلة تحدد تحويلًا مذنبًا. هذه دورة اكتشاف أخطاء مترجمات إنتاجية حقيقية أسبوعيًا.",
            "مقارنة مترجمين مختلفين على لغة واحدة أقوى وأصعب تفسيرًا عند اختلاف تعريف لغة غامض؛ مواصفة تحسم من المخطئ.",
          ],
          en: [
            "The same program at two optimization levels giving different results with no undefined behavior: one is certainly wrong. Automatic reduction deletes statements and simplifies expressions while disagreement persists, to a few lines pinpointing a guilty transform. This is the real weekly production compiler bug discovery cycle.",
            "Comparing two different compilers on one language is stronger and harder to interpret when language definition is ambiguous; the specification decides who is wrong.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Differential testing sketch: two optimization levels must agree\ndef run_program(opt_level):\n    # simulated: O2 has a buggy transform for this input\n    return 42 if opt_level == 'O0' else 41\nresults = {level: run_program(level) for level in ['O0','O2']}\nprint(results)\nif len(set(results.values())) > 1:\n    print('DIFFERENTIAL FAILURE: reduce this case and file a bug')",
          explanation: {
            ar: "مثال عملي على: اختلافي يكشف خطأ تحويل.",
            en: "Worked example: Differential testing exposes a transform bug.",
          },
        },
        table: {
          title: {
            ar: "قرار: طبقة اختبار لأي خطر؟",
            en: "Decision: test layer for which risk?",
          },
          headers: {
            ar: ["الخطر", "الاختبار", "دليل نجاح"],
            en: ["Risk", "Test", "Success evidence"],
          },
          rows: [
            {
              cellsAr: [
                "مرحلة منفردة تنكسر",
                "وحدات وذهبيات مرحلة",
                "مخرجات متوقعة ثابتة",
              ],
              cellsEn: [
                "Single stage breaks",
                "Unit and stage golden tests",
                "Stable expected outputs",
              ],
            },
            {
              cellsAr: [
                "تحويل يغير معنى",
                "اختلافي مستويات تحسين",
                "اتفاق سلوك ملاحظ",
              ],
              cellsEn: [
                "Transform changes meaning",
                "Optimization-level differential",
                "Observable behavior agreement",
              ],
            },
            {
              cellsAr: [
                "مدخل غريب ينهار مترجمًا",
                "فازينغ برامج صالحة",
                "لا انهيار ولا اختلاف",
              ],
              cellsEn: [
                "Strange input crashes compiler",
                "Valid-program fuzzing",
                "No crash, no disagreement",
              ],
            },
            {
              cellsAr: [
                "كسر عقد ذاكرة",
                "مطهرات ASan/UBSan",
                "فحوص وقت تشغيل صامتة",
              ],
              cellsEn: [
                "Memory contract break",
                "ASan/UBSan sanitizers",
                "Silent runtime checks",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كل خطأ مكتشف اختبار حراسة دائم",
            en: "Note: every discovered bug becomes a permanent guard test",
          },
          body: {
            ar: "مثال مصغر يدخل مجموعة اختبار فلا يعود خطأه أبدًا؛ مجموعات ناضجة تاريخ أخطاء محروسة.",
            en: "A reduced example enters the test suite so its bug never returns; mature suites are a history of guarded bugs.",
          },
        },
      },
      {
        title: {
          ar: "فازينغ برامج صالحة وتصغير فشل",
          en: "Valid-program fuzzing and failure reduction",
        },
        paragraphs: {
          ar: [
            "مولّد يبني تعابير وجملًا بقواعد لغة وقيود دلالية كمتغيرات معرفة وأنواع متوافقة، فيصل عمق تحسينات وخلفيات بدل رفض معجمي مبكر. بذرة عشوائية مسجلة تعيد إنتاج أي فشل حتميًا، وتصغير يحذف ويبسط مع فحص بقاء فشل بعد كل خطوة.",
            "تغطية شيفرة مترجم تقود توليدًا نحو مسارات غير مكتشفة؛ فازينغ موجه تغطية يكتشف أعمق من عشوائية عمياء.",
          ],
          en: [
            "A generator builds expressions and statements by language grammar and semantic constraints like defined variables and compatible types, reaching optimization and back-end depth instead of early lexical rejection. A recorded random seed reproduces any failure deterministically, and reduction deletes and simplifies checking failure persistence after each step.",
            "Compiler code coverage guides generation toward undiscovered paths; coverage-guided fuzzing discovers deeper than blind randomness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Valid-program generator sketch with a recorded seed\nimport random\nrng = random.Random(42)\ndef gen_expr(depth=0):\n    if depth > 2 or rng.random() < 0.4:\n        return str(rng.randint(1, 9))\n    op = rng.choice(['+','-','*'])\n    return f'({gen_expr(depth+1)} {op} {gen_expr(depth+1)})'\nfor i in range(3):\n    print(f'program {i}: print({gen_expr()})')\nprint('seed 42 reproduces this corpus exactly')",
          explanation: {
            ar: "مثال عملي على: فازينغ برامج صالحة وتصغير فشل.",
            en: "Worked example: Valid-program fuzzing and failure reduction.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صغّر قبل أن تحقق يدويًا",
            en: "Tip: reduce before investigating manually",
          },
          body: {
            ar: "مثال أدنى آليًا يوفر ساعات قراءة برنامج فشل ضخم لا علاقة لأغلبه بالخطأ.",
            en: "An automatically minimal example saves hours reading a huge failing program mostly unrelated to the bug.",
          },
        },
      },
      {
        title: {
          ar: "بناء إنتاجي على LLVM",
          en: "Production building on LLVM",
        },
        paragraphs: {
          ar: [
            "واجهة أمامية تولّد LLVM IR سليمًا بأنواع ومواضع تصحيح، ومدير ممرات يطبق خط تحسين بمستوى مطلوب، وخلفية هدف تولّد كائنًا، ورابط نظام يجمع تنفيذيًا. هدف جديد يحتاج وصف سجلات وتعليمات واتفاقية نداء وجدولة، عمل كبير لكنه محدود بأدوات توليد جداول. مطهرات وتصحيح DWARF وترجمة متقاطعة تأتي من بنية ناضجة.",
            "اعتماد LLVM قرار مقايضة: سرعة وصول لأداء وأهداف ناضجة مقابل حجم اعتماد وتطور واجهات وإصدارات يجب مواكبتها.",
          ],
          en: [
            "A front end generates sound LLVM IR with types and debug locations; a pass manager applies an optimization pipeline at requested level; a target back end emits an object; the system linker assembles an executable. A new target needs register, instruction, calling-convention, and scheduling descriptions: large work bounded by table-generation tools. Sanitizers, DWARF debugging, and cross-compilation come from mature infrastructure.",
            "Depending on LLVM is a tradeoff decision: fast access to mature performance and targets versus dependency size and evolving interfaces and versions to track.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# LLVM pipeline inspection on your own code (read-only stages)\ncat > /tmp/add.c <<'EOF'\nint add(int a, int b) { return a + b; }\nEOF\nclang -S -emit-llvm -O2 /tmp/add.c -o - | head -12\n# define dso_local i32 @add(i32 %0, i32 %1) ... ret i32 %3",
          explanation: {
            ar: "مثال عملي على: بناء إنتاجي على LLVM.",
            en: "Worked example: Production building on LLVM.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحسين بلا اختبارات اختلافية مخاطرة صامتة",
            en: "Warning: optimization without differential tests is silent risk",
          },
          body: {
            ar: "تحويل جديد قد يفسد برامج نادرة الحالات؛ اختلافي وفازينغ قبل إطلاق أي ممر تحسين.",
            en: "A new transform may corrupt rare-case programs; differential testing and fuzzing before shipping any optimization pass.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختبار أمثلة سعيدة فقط",
          en: "Testing only happy examples",
        },
        body: {
          ar: "حواف وفروع وحلقات ومدخلات غريبة مواضع أخطاء مترجم؛ فازينغ واختلافي يكملان ذهبيات.",
          en: "Edges, branches, loops, and strange inputs are compiler bug sites; fuzzing and differential complete golden tests.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اتهام مترجم قبل فحص سلوك غير معرف",
          en: "Blaming the compiler before checking undefined behavior",
        },
        body: {
          ar: "شيفرة كسرت عقد لغتها نتائجها عبثية مشروعًا؛ مطهرات تحسم براءة مترجم أو إدانته.",
          en: "Code breaking its language contract legitimately yields absurd results; sanitizers settle compiler innocence or guilt.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إطلاق ممر تحسين بلا تصغير وحراسة",
          en: "Shipping an optimization pass without reduction and guards",
        },
        body: {
          ar: "خطأ نادر يفسد إنتاجًا صامتًا؛ اختلافي وفازينغ واختبارات حراسة قبل إطلاق.",
          en: "A rare bug silently corrupts production; differential, fuzzing, and guard tests before shipping.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صمم حملة اختبار ممر جديد",
          en: "Design a new-pass test campaign",
        },
        prompt: {
          ar: "ممر تحسين جديد ينقل حسابات خارج حلقات. صمم حملة: ذهبيات واختلافي وفازينغ ومطهرات ومعايير إطلاق وإيقاف.",
          en: "A new optimization pass hoists computation out of loops. Design a campaign: golden, differential, fuzzing, sanitizers, and ship/stop criteria.",
        },
        requirements: {
          ar: [
            "حالات حواف: حلقة فارغة واستثناء وكتابة ذاكرة وتداخل.",
            "معيار إطلاق كمي وشرط إيقاف فوري.",
          ],
          en: [
            "Edge cases: empty loop, exception, memory write, aliasing.",
            "Quantitative ship criterion and immediate stop condition.",
          ],
        },
        hint: {
          ar: "حلقة فارغة واستثناء محتمل أخطر حواف نقل حساب.",
          en: "Empty loop and possible exception are hoisting's most dangerous edges.",
        },
        solution: {
          language: "python",
          code: "campaign = [\n 'golden: invariant hoisted, variant stays',\n 'differential O0 vs O2 on loop corpus: must agree',\n 'fuzz valid loop programs 24h: zero crashes/diffs',\n 'sanitizers clean on test suite',\n 'ship only if all pass; stop on any differential failure',\n]\nfor step in campaign: print(step)",
          explanation: {
            ar: "طبقات اختبار متكاملة ومعيار إيقاف صلب قبل إطلاق.",
            en: "Integrated test layers and a hard stop criterion before shipping.",
          },
        },
      },
      {
        title: {
          ar: "صغّر حالة فشل يدويًا",
          en: "Reduce a failure case manually",
        },
        prompt: {
          ar: "برنامج طويل يعطي نتيجتين بمستويي تحسين. صف خطوات تصغير منهجية تحذف وتبسط مع فحص بقاء اختلاف حتى مثال أدنى، ومتى تتوقف.",
          en: "A long program gives two results at two optimization levels. Describe systematic reduction steps deleting and simplifying while checking disagreement persists to a minimal example, and when to stop.",
        },
        requirements: {
          ar: [
            "خوارزمية حذف أجزاء وفحص بقاء فشل.",
            "تعريف مثال أدنى مقبول لتقرير خطأ.",
          ],
          en: [
            "Chunk-deletion algorithm with failure-persistence checks.",
            "Definition of an acceptable minimal example for a bug report.",
          ],
        },
        hint: {
          ar: "احذف نصفًا كل مرة إن بقي فشل؛ ثنائية تصغير سريعة.",
          en: "Delete half each time if failure persists; binary reduction is fast.",
        },
        solution: {
          language: "python",
          code: "print('try deleting chunks; keep deletion only if diff persists')\nprint('simplify expressions and constants similarly')\nprint('stop when no single deletion keeps failure: 1-minimal')",
          explanation: {
            ar: "مثال أدنى لا يحذف منه شيء مع بقاء فشل هو هدف تصغير.",
            en: "A minimal example where nothing deletes while failure persists is reduction's goal.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار مترجم طبقات: وحدات وذهبيات واختلافي وفازينغ ومطهرات.",
      "اختلاف مستويي تحسين بلا سلوك غير معرف دليل خطأ مترجم.",
      "فازينغ برامج صالحة وتصغير آلي يكشفان ويعزلان أخطاء عميقة.",
      "سلوك غير معرف عقد لغة يمكّن تحسينًا ويعاقب شيفرة كاسرة.",
      "LLVM إنتاجي ممرات وخلفيات وتصحيح ومطهرات بكلفة اعتماد وتطور.",
    ],
    takeawaysEn: [
      "Compiler testing is layered: unit, golden, differential, fuzzing, sanitizers.",
      "Optimization-level disagreement without undefined behavior proves a compiler bug.",
      "Valid-program fuzzing and automatic reduction discover and isolate deep bugs.",
      "Undefined behavior is a language contract enabling optimization and punishing breaking code.",
      "Production LLVM gives passes, back ends, debugging, and sanitizers at dependency and evolution cost.",
    ],
    glossary: [
      {
        term: "الاختبار الاختلافي (Differential Testing)",
        definition: {
          ar: "مقارنة مترجمين أو مستويين على برنامج يجب اتفاق سلوكه.",
          en: "Comparing two compilers or levels on a program whose behavior must agree.",
        },
      },
      {
        term: "الفازينغ (Fuzzing)",
        definition: {
          ar: "توليد مدخلات عشوائية صالحة لصيد انهيار واختلاف.",
          en: "Generating valid random inputs to hunt crashes and disagreements.",
        },
      },
      {
        term: "التصغير (Reduction)",
        definition: {
          ar: "حذف وتبسيط حالة فشل مع بقائه حتى مثال أدنى.",
          en: "Deleting and simplifying a failure case while it persists to a minimal example.",
        },
      },
      {
        term: "السلوك غير المعرف (Undefined Behavior)",
        definition: {
          ar: "خروج برنامج من عقد لغته فيجوز افتراض عدم حدوثه.",
          en: "A program leaving its language contract, so non-occurrence may be assumed.",
        },
      },
      {
        term: "المطهر (Sanitizer)",
        definition: {
          ar: "فحوص وقت تشغيل تكشف كسر عقد ذاكرة وأنواع.",
          en: "Runtime checks detecting memory and type contract breaks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Compiler trust stack\nlayers = ['unit tests per stage','golden programs',\n          'differential O0 vs O2','valid-program fuzzing',\n          'sanitizers','formal proof for critical cores']\nfor layer in layers: print(layer)",
    quiz: [
      {
        questionAr: "نتيجتان مختلفتان بمستويي تحسين وبلا سلوك غير معرف تعنيان:",
        questionEn:
          "Different results at two optimization levels without undefined behavior mean:",
        optionsAr: [
          "برنامج أسرع فقط",
          "اختلاف مشروع دائمًا",
          "ذاكرة أكبر",
          "خطأ مترجم أو تحويل غير آمن حتمًا",
        ],
        optionsEn: [
          "Only a faster program",
          "Always legitimate difference",
          "More memory",
          "Certainly a compiler bug or unsafe transform",
        ],
        answer: 3,
        explanationAr: "سلوك ملاحظ يجب اتفاقه عبر مستويات.",
        explanationEn: "Observable behavior must agree across levels.",
      },
      {
        questionAr: "فازينغ برامج صالحة أعمق من بايتات عشوائية لأن:",
        questionEn:
          "Valid-program fuzzing reaches deeper than random bytes because:",
        optionsAr: [
          "يجتاز تحليلًا مبكرًا ليصل تحسينات وخلفيات",
          "أسرع توليدًا دائمًا",
          "بلا بذرة",
          "يكتب شيفرة أجمل",
        ],
        optionsEn: [
          "It passes early analysis to reach optimizations and back ends",
          "Always faster to generate",
          "Seedless",
          "Writes prettier code",
        ],
        answer: 0,
        explanationAr: "عمق وصول يقاس بمراحل تجتازها مدخلات.",
        explanationEn: "Reach depth is measured by stages inputs pass.",
      },
      {
        questionAr: "فيض صحيح مؤشر في C سلوك غير معرف يعني مترجمًا يجوز له:",
        questionEn:
          "Signed integer overflow in C as undefined behavior means the compiler may:",
        optionsAr: [
          "إيقاف برنامج دائمًا بأمان",
          "افتراض عدم حدوثه وتحسين على أساسه",
          "توسيع نوع تلقائيًا",
          "تجاهل شيفرة",
        ],
        optionsEn: [
          "Always stop the program safely",
          "Assume it never happens and optimize on that basis",
          "Automatically widen the type",
          "Ignore the code",
        ],
        answer: 1,
        explanationAr: "عقد لغة يحرر مترجمًا من حالة كاسرة.",
        explanationEn:
          "The language contract frees the compiler from the breaking case.",
      },
      {
        questionAr: "مثال فشل مصغر يدخل مجموعة اختبار لأنه:",
        questionEn:
          "A reduced failure example enters the test suite because it:",
        optionsAr: [
          "يكبر مجموعة فقط",
          "يوثق عشوائية",
          "يحرس خطأ تاريخيًا من عودة أبدًا",
          "يستبدل فازينغ",
        ],
        optionsEn: [
          "Only enlarges the suite",
          "Documents randomness",
          "Guards a historical bug from ever returning",
          "Replaces fuzzing",
        ],
        answer: 2,
        explanationAr: "حراسة دائمة قيمة تصغير بعد إصلاح.",
        explanationEn: "Permanent guarding is reduction's value after fixing.",
      },
    ],
  },
  {
    slug: "compilers-capstone-mini-language",
    titleAr:
      "المشروع الختامي (Capstone): بناء مترجم لغة مصغرة كامل من معجمي إلى تنفيذ واختبارات",
    titleEn:
      "Capstone: building a complete mini-language compiler from lexer to execution and tests",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: تصميم لغة مصغرة وبناء مترجمها كاملًا في Python أو لغة اختيارك: محلل معجمي بمواضع، محلل نحوي ببرات أو انحدار، ربط أسماء ونطاقات، فحص أنواع، تمثيل وسيط أو شيفرة بايت، تحسينات آمنة، توليد تنفيذ بآلة افتراضية أو ترجمة لهدف، تشخيصات ممتازة، واختبارات ذهبية واختلافية وفازينغ مصغر. تقييم بروبرك 100 نقطة وشهادة إتمام عند اجتياز بوابات الوحدات.",
    summaryEn:
      "A capstone gathering the whole course: design a mini language and build its complete compiler in Python or your chosen language: positioned lexer, Pratt or descent parser, name resolution and scopes, type checking, IR or bytecode, safe optimizations, execution generation via a virtual machine or target translation, excellent diagnostics, and golden, differential, and mini-fuzz tests. Assessed by a 100-point rubric with a completion certificate on passing unit gates.",
    duration: "240 دقيقة",
    source: "https://craftinginterpreters.com/",
    prerequisitesAr: [
      "الدرس السابق: صحّة المترجمات واختبارها.",
      "كل دروس الكورس؛ مشروع يجمع واجهة أمامية ووسطًا وخلفية واختبارًا.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Compiler correctness and testing.",
      "All course lessons; a project gathering front end, middle, back end, and testing.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "تصميم لغة مصغرة بمواصفة قواعد وأنواع ونطاقات موثقة.",
      "بناء خط أنابيب كامل معجمي ونحوي ودلالي وأنواع وتمثيل وتنفيذ.",
      "تطبيق تحسينين آمنين على الأقل بتحليل يثبت أمانهما.",
      "تشخيصات بمواضع ومتوقع وموجود واقتراحات إصلاح.",
      "اختبارات ذهبية واختلافية وفازينغ مصغر بمعايير قبول معلنة.",
    ],
    objectivesEn: [
      "Design a mini language with documented grammar, types, and scope specification.",
      "Build a complete pipeline: lexical, syntactic, semantic, types, representation, execution.",
      "Apply at least two safe optimizations with analysis proving their safety.",
      "Diagnostics with positions, expected and found, and fix suggestions.",
      "Golden, differential, and mini-fuzz tests with declared acceptance criteria.",
    ],
    explanationAr: [
      "مواصفة اللغة قبل شيفرة المترجم: قواعد EBNF، أنواع وقواعد توافق، نطاقات وتظليل، دلالات تقييم وآثار جانبية، وأمثلة برامج صحيحة وخاطئة بتشخيصات متوقعة. لغة مصغرة كافية: متغيرات ودوال وشرط وحلقة وقوائم أو سجلات بسيطة وأنواع عددية ومنطقية ونصية. طموح محسوب يكمل خط أنابيب كاملًا أفضل من لغة ضخمة نصف مبنية.",
      "البناء بمراحل قابلة اختبار منفردة: معجمي برموز ومواضع واختبارات، نحوي بشجرة وأسبقية وترابطية مختبرة عدديًا، دلالي بربط أسماء ونطاقات وأخطاء مجمعة، أنواع بفاحص أو استنتاج محدود، تمثيل وسيط أو بايت بكتل وتدفق، تنفيذ بآلة افتراضية أو توليد هدف. كل مرحلة مخرجاتها قابلة فحص بلا مراحل لاحقة.",
      "تحسينان آمنان بتحليل مثبت: طي وانتشار ثوابت، حذف ميت بحياة متغيرات، نقل ثابت حلقة، أو حذف تعبير مشترك. اختلافي بين تنفيذ محسن وغير محسن على مجموعة برامج يجب اتفاقه، وفازينغ تعابير صالحة ببذرة مسجلة يطارد اختلافًا أو انهيارًا. تحسين بلا إثبات واختبار لا يدخل مشروعًا ختاميًا محترفًا.",
      "تسليم احترافي: مستودع منظم بمواصفة لغة وأمثلة واختبارات آلية وتوثيق قرارات تصميم وحدود معروفة، وعرض برنامج حقيقي صغير بلغة مصغرة يحل مشكلة مفهومة. روبرك 100 نقطة يوزع على مواصفة وواجهة ودلالات وأنواع وتمثيل وتحسين وتشخيصات واختبارات وتوثيق، واجتياز بوابات وحدات 60% شرط شهادة إتمام الكورس.",
    ],
    explanationEn: [
      "Language specification before compiler code: EBNF grammar, types and compatibility rules, scopes and shadowing, evaluation semantics and side effects, and example valid and invalid programs with expected diagnostics. A sufficient mini language: variables, functions, condition, loop, simple lists or records, numeric, boolean, and text types. Calculated ambition completing a full pipeline beats a huge half-built language.",
      "Build in individually testable stages: lexer with tokens, positions, and tests; parser with tree, precedence, and associativity numerically tested; semantics with name resolution, scopes, and collected errors; types with a checker or limited inference; IR or bytecode with blocks and flow; execution by virtual machine or target generation. Each stage's output is inspectable without later stages.",
      "Two safe optimizations with proven analysis: constant folding and propagation, dead deletion by liveness, loop-invariant hoisting, or common-subexpression elimination. Differential between optimized and unoptimized execution on a program corpus must agree, and seeded valid-expression fuzzing hunts disagreement or crash. Optimization without proof and testing does not enter a professional capstone.",
      "Professional delivery: an organized repository with language specification, examples, automated tests, documented design decisions and known limits, and a small real program in the mini language solving an understandable problem. A 100-point rubric distributes across specification, front end, semantics, types, representation, optimization, diagnostics, tests, and documentation; passing 60% unit gates is the course completion certificate condition.",
    ],
    sections: [
      {
        title: {
          ar: "مواصفة لغة مصغرة قابلة بناء كامل",
          en: "A mini-language specification buildable completely",
        },
        paragraphs: {
          ar: [
            "لغة مقترحة: let وfn وif وwhile وreturn، أنواع int وfloat وbool وtext وقوائم، عوامل حساب ومقارنة ومنطق بأسبقيات معلنة، نطاق معجمي وتظليل مسموح، دوال بوسائط معلنة أنواع أو مستنتجة محليًا. مواصفة صفحتين بقواعد وأمثلة صحيحة وخاطئة تحكم كل قرار بناء لاحق وتمنع انحراف نطاق.",
            "برنامج عرض حقيقي من البداية هدف تصميم: آلة حاسبة مالية صغيرة أو معالج بيانات أو لعبة نصية، يختبر لغة باحتياجات فعلية لا أمثلة مصنوعة فقط.",
          ],
          en: [
            "A proposed language: let, fn, if, while, return; int, float, bool, text, and list types; arithmetic, comparison, and logic operators with declared precedences; lexical scope with allowed shadowing; functions with declared or locally inferred parameter types. A two-page specification with grammar and valid and invalid examples governs every later build decision and prevents scope drift.",
            "A real showcase program from the start is a design target: a small financial calculator, data processor, or text game, testing the language by actual needs, not only manufactured examples.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "program    := { declaration }\ndeclaration:= 'fn' IDENT '(' [params] ')' block\n            | statement\nstatement  := 'let' IDENT '=' expr ';'\n            | 'if' '(' expr ')' block [ 'else' block ]\n            | 'while' '(' expr ')' block\n            | 'return' expr ';'\n            | expr ';'\nblock      := '{' { statement } '}'\nexpr       := logic_or   (* precedence layers or Pratt table *)",
          explanation: {
            ar: "مثال عملي على: مواصفة لغة مصغرة قابلة بناء كامل.",
            en: "Worked example: A mini-language specification buildable completely.",
          },
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي 100 نقطة",
            en: "Capstone rubric, 100 points",
          },
          headers: {
            ar: ["المكون", "النقاط", "دليل قبول"],
            en: ["Component", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "مواصفة لغة وأمثلة",
                "10",
                "قواعد وأنواع ونطاقات وبرامج صحيحة وخاطئة موثقة",
              ],
              cellsEn: [
                "Language specification and examples",
                "10",
                "Documented grammar, types, scopes, valid and invalid programs",
              ],
            },
            {
              cellsAr: [
                "معجمي ونحوي",
                "20",
                "رموز بمواضع وشجرة وأسبقية مختبرة عدديًا",
              ],
              cellsEn: [
                "Lexer and parser",
                "20",
                "Positioned tokens, tree, numerically tested precedence",
              ],
            },
            {
              cellsAr: [
                "دلالات وأنواع",
                "20",
                "ربط أسماء ونطاقات وفاحص أنواع وأخطاء مجمعة",
              ],
              cellsEn: [
                "Semantics and types",
                "20",
                "Name resolution, scopes, type checker, collected errors",
              ],
            },
            {
              cellsAr: [
                "تمثيل وتنفيذ",
                "20",
                "تمثيل وسيط أو بايت وتنفيذ برامج عرض صحيحة",
              ],
              cellsEn: [
                "Representation and execution",
                "20",
                "IR or bytecode and correct showcase program execution",
              ],
            },
            {
              cellsAr: [
                "تحسينات آمنة",
                "10",
                "تحسينان بتحليل مثبت واختلافي متفق",
              ],
              cellsEn: [
                "Safe optimizations",
                "10",
                "Two optimizations with proven analysis and agreeing differential",
              ],
            },
            {
              cellsAr: ["تشخيصات", "10", "مواضع ومتوقع وموجود واقتراحات إصلاح"],
              cellsEn: [
                "Diagnostics",
                "10",
                "Positions, expected and found, fix suggestions",
              ],
            },
            {
              cellsAr: [
                "اختبارات وتوثيق",
                "10",
                "ذهبي واختلافي وفازينغ وتوثيق قرارات وحدود",
              ],
              cellsEn: [
                "Tests and documentation",
                "10",
                "Golden, differential, fuzzing, documented decisions and limits",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نطاق مكتمل يهزم طموحًا نصف مبني",
            en: "Note: completed scope beats half-built ambition",
          },
          body: {
            ar: "لغة صغيرة بخط أنابيب كامل واختبارات أقوى تعلمًا وتقييمًا من لغة ضخمة بمراحل ناقصة.",
            en: "A small language with a complete pipeline and tests is stronger learning and assessment than a huge language with missing stages.",
          },
        },
      },
      {
        title: {
          ar: "بناء بمراحل واختبار كل مرحلة",
          en: "Stage-by-stage building, testing each stage",
        },
        paragraphs: {
          ar: [
            "معجمي يختبر برموز متوقعة ومواضع وحواف أعداد ونصوص، نحوي بشجرات تعابير قيم عددية، دلالي ببرامج أخطاء مجمعة، أنواع بجدول توافق، تنفيذ ببرامج عرض مخرجات معروفة. مرحلة لا تجتاز اختباراتها لا تبنى فوقها مرحلة تالية؛ أخطاء أساس تتضاعف صعودًا.",
            "واجهات مراحل صريحة ببيانات قابلة طباعة وفحص: رموز وشجرة وشجرة مزينة وتمثيل وسيط، كلها تخرج بأعلام تصحيح في أداة سطر أوامر مشروعك.",
          ],
          en: [
            "Lexer tested by expected tokens, positions, number and string edges; parser by expression trees with numeric values; semantics by collected-error programs; types by compatibility table; execution by showcase programs with known output. A stage failing its tests gets no next stage built on it; foundation bugs multiply upward.",
            "Explicit stage interfaces with printable inspectable data: tokens, tree, decorated tree, IR, all emitted by debug flags in your project's command-line tool.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Stage inspection flags in your compiler CLI\n./minic --dump-tokens examples/fib.mini\n./minic --dump-ast examples/fib.mini\n./minic --dump-ir examples/fib.mini\n./minic examples/fib.mini        # execute showcase program",
          explanation: {
            ar: "مثال عملي على: بناء بمراحل واختبار كل مرحلة.",
            en: "Worked example: Stage-by-stage building, testing each stage.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: برنامج عرض مبكر يقود تصميم لغة",
            en: "Tip: an early showcase program drives language design",
          },
          body: {
            ar: "اكتب برنامج هدفك بلغة مصغرة قبل بناء مترجمها؛ احتياجاته تكشف بنى لازمة وزوائد تحذف.",
            en: "Write your target program in the mini language before building its compiler; its needs reveal necessary constructs and deletable excess.",
          },
        },
      },
      {
        title: {
          ar: "تحسين واختبار وتسليم احترافي",
          en: "Optimization, testing, professional delivery",
        },
        paragraphs: {
          ar: [
            "تحسينان بتحليل مثبت واختلافي متفق على مجموعة برامج وفازينغ تعابير ببذرة، وتشخيصات أربع طبقات لأخطاء شائعة، وتوثيق قرارات وحدود معروفة بصراحة. عرض نهائي يشغل برنامجًا حقيقيًا ويعرض مراحل خط أنابيب واختبارات آلية خضراء.",
            "حدود معروفة موثقة بصراحة علامة احتراف: ما لا تدعمه لغة ولماذا وما خطوة تالية لو استمر مشروع. إخفاء حدود يكتشف بتقييم أسرع من إعلانها.",
          ],
          en: [
            "Two optimizations with proven analysis and agreeing differential on a program corpus, seeded expression fuzzing, four-layer diagnostics for common errors, and honestly documented decisions and known limits. A final showcase runs a real program and displays pipeline stages and green automated tests.",
            "Honestly documented known limits are a professionalism mark: what the language does not support, why, and the next step if the project continued. Hiding limits is discovered by assessment faster than declaring them.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Capstone acceptance checklist\nchecklist = [\n 'spec: grammar, types, scopes, examples',\n 'lexer+parser: positions, precedence tests',\n 'semantics+types: collected errors',\n 'IR/bytecode + execution: showcase correct',\n '2 optimizations: proven + differential agrees',\n 'diagnostics: position, expected/found, fix',\n 'tests: golden + differential + seeded fuzz',\n 'docs: decisions, limits, next steps',\n]\nfor item in checklist: print('[ ]', item)",
          explanation: {
            ar: "مثال عملي على: تحسين واختبار وتسليم احترافي.",
            en: "Worked example: Optimization, testing, professional delivery.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحسين أخير بلا اختبار اختلافي",
            en: "Warning: a last-minute optimization without differential testing",
          },
          body: {
            ar: "تحسين يضاف قبل تسليم بلا إثبات واختلافي قد يفسد عرضًا كان يعمل؛ جمّد نطاقًا واختبر.",
            en: "An optimization added before delivery without proof and differential may corrupt a working showcase; freeze scope and test.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نطاق لغة ضخم لا يكتمل خط أنابيبه",
          en: "Huge language scope with incomplete pipeline",
        },
        body: {
          ar: "بنى كثيرة بمراحل ناقصة أضعف من لغة صغيرة كاملة مختبرة؛ احسب طموحًا يكمل.",
          en: "Many constructs with missing stages are weaker than a small complete tested language; calculate completable ambition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بناء مرحلة فوق أساس غير مختبر",
          en: "Building a stage on an untested foundation",
        },
        body: {
          ar: "أخطاء معجمي ونحوي تتضاعف دلاليًا وتنفيذيًا؛ اختبر كل مرحلة منفردة أولًا.",
          en: "Lexer and parser bugs multiply semantically and in execution; test each stage alone first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تحسين بلا إثبات واختلافي قبل تسليم",
          en: "Optimization without proof and differential before delivery",
        },
        body: {
          ar: "فساد صامت نادر الحالات يظهر بعرض أو تقييم؛ إثبات واختبار شرط دخول.",
          en: "Rare-case silent corruption appears in showcase or assessment; proof and testing are entry conditions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مواصفة وبرنامج عرض أولًا",
          en: "Specification and showcase first",
        },
        prompt: {
          ar: "اكتب مواصفة لغتك المصغرة صفحتين وبرنامج عرض حقيقيًا بها قبل أي شيفرة مترجم، مع ثلاثة برامج خاطئة بتشخيصات متوقعة.",
          en: "Write your mini-language specification in two pages and a real showcase program in it before any compiler code, with three invalid programs and expected diagnostics.",
        },
        requirements: {
          ar: [
            "قواعد وأنواع ونطاقات ودلالات تقييم موثقة.",
            "برنامج عرض يحل مشكلة مفهومة بلغة مصغرة.",
          ],
          en: [
            "Documented grammar, types, scopes, and evaluation semantics.",
            "Showcase program solving an understandable problem in the mini language.",
          ],
        },
        hint: {
          ar: "احتياجات برنامج عرض تحدد بنى لازمة وتمنع زوائد.",
          en: "Showcase needs determine necessary constructs and prevent excess.",
        },
        solution: {
          language: "text",
          code: "fn fib(n: int) -> int {\n  if (n < 2) { return n; }\n  return fib(n - 1) + fib(n - 2);\n}\nlet result = fib(15);\nprint(result);  // showcase: recursion, condition, calls, types",
          explanation: {
            ar: "برنامج عرض يختبر دوال وشرطًا وتكرارًا وأنواعًا دفعة واحدة.",
            en: "A showcase tests functions, condition, recursion, and types at once.",
          },
        },
      },
      {
        title: {
          ar: "حملة قبول نهائية",
          en: "Final acceptance campaign",
        },
        prompt: {
          ar: "نفّذ حملة قبول: ذهبيات مراحل، اختلافي محسن وغير محسن، فازينغ تعابير ببذرة، تشخيصات أخطاء شائعة، وعرض برنامج حقيقي. وثّق نتائج وحدودًا.",
          en: "Run an acceptance campaign: stage goldens, optimized versus unoptimized differential, seeded expression fuzzing, common-error diagnostics, and a real program showcase. Document results and limits.",
        },
        requirements: {
          ar: [
            "نتائج اختبارات آلية خضراء بأعداد معلنة.",
            "حدود معروفة وخطوات تالية موثقة بصراحة.",
          ],
          en: [
            "Green automated test results with declared counts.",
            "Known limits and next steps honestly documented.",
          ],
        },
        hint: {
          ar: "معايير قبول معلنة قبل تشغيل حملة لا بعد رؤية نتائجها.",
          en: "Acceptance criteria declared before running the campaign, not after seeing results.",
        },
        solution: {
          language: "python",
          code: "results = {'golden': 'pass', 'differential': 'agree',\n           'fuzz_seed_42': 'no crash/diff', 'showcase': 'correct output'}\nfor k, v in results.items(): print(k, '->', v)\nprint('known limits documented; rubric self-score attached')",
          explanation: {
            ar: "حملة قبول بمعايير مسبقة ونتائج موثقة تسليم احترافي.",
            en: "An acceptance campaign with prior criteria and documented results is professional delivery.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مواصفة لغة وبرنامج عرض يقودان بناء مترجم كامل النطاق.",
      "مراحل قابلة اختبار منفردة أساس خط أنابيب موثوق.",
      "تحسينان مثبتا تحليل ومتفقا اختلافي شرط احتراف.",
      "تشخيصات أربع طبقات واختبارات ذهبية واختلافية وفازينغ تسليم كامل.",
      "روبرك 100 وبوابات وحدات 60% طريق شهادة إتمام كورس.",
    ],
    takeawaysEn: [
      "Language specification and showcase program drive a complete-scope compiler build.",
      "Individually testable stages are a trustworthy pipeline foundation.",
      "Two analysis-proven, differential-agreeing optimizations are a professionalism condition.",
      "Four-layer diagnostics and golden, differential, and fuzz tests make complete delivery.",
      "A 100-point rubric and 60% unit gates are the course completion certificate path.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "بناء جامع يطبق كورسًا كاملًا بمنتج قابل تقييم.",
          en: "A gathering build applying a whole course in an assessable product.",
        },
      },
      {
        term: "المواصفة (Specification)",
        definition: {
          ar: "قواعد وأنواع ونطاقات ودلالات لغة موثقة قبل بناء.",
          en: "Documented grammar, types, scopes, and semantics before building.",
        },
      },
      {
        term: "برنامج العرض (Showcase Program)",
        definition: {
          ar: "برنامج حقيقي صغير يختبر لغة باحتياجات فعلية.",
          en: "A small real program testing a language by actual needs.",
        },
      },
      {
        term: "الروبرك (Rubric)",
        definition: {
          ar: "معايير تقييم موزعة نقاطًا بأدلة قبول معلنة.",
          en: "Assessment criteria with distributed points and declared acceptance evidence.",
        },
      },
      {
        term: "بوابة الوحدة (Unit Gate)",
        definition: {
          ar: "اختبار اجتياز 60% يفتح وحدة تالية وشهادة.",
          en: "A 60% pass test opening the next unit and certificate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Capstone pipeline, end to end\nstages = ['spec','lexer','parser','semantics','types',\n          'IR/bytecode','optimizations','execution','tests']\nprint(' -> '.join(stages))\nprint('rubric: 100 points, unit gates at 60%')",
    quiz: [
      {
        questionAr: "أقوى بداية مشروع ختامي:",
        questionEn: "The strongest capstone start is:",
        optionsAr: [
          "مواصفة لغة وبرنامج عرض قبل شيفرة مترجم",
          "تحسين عدواني أولًا",
          "لغة ضخمة بلا مواصفة",
          "واجهة رسومية قبل خط أنابيب",
        ],
        optionsEn: [
          "Language specification and showcase program before compiler code",
          "Aggressive optimization first",
          "Huge language without specification",
          "Graphical interface before pipeline",
        ],
        answer: 0,
        explanationAr: "مواصفة وعرض يحكمان نطاقًا قابل إكمال.",
        explanationEn: "Specification and showcase govern completable scope.",
      },
      {
        questionAr: "مرحلة لا تجتاز اختباراتها منفردة حكمها:",
        questionEn: "A stage failing its individual tests should:",
        optionsAr: [
          "تخفى بمرحلة لاحقة",
          "لا تبنى فوقها مرحلة تالية حتى تصلح",
          "تُحسّن فورًا",
          "تُسلّم كما هي",
        ],
        optionsEn: [
          "Be hidden by a later stage",
          "Get no next stage built on it until fixed",
          "Be optimized immediately",
          "Be delivered as is",
        ],
        answer: 1,
        explanationAr: "أخطاء أساس تتضاعف صعود خط أنابيب.",
        explanationEn: "Foundation bugs multiply up the pipeline.",
      },
      {
        questionAr: "تحسين يدخل مشروعًا ختاميًا بشرط:",
        questionEn: "An optimization enters a capstone on condition of:",
        optionsAr: [
          "سرعة مدعاة بلا قياس",
          "شيفرة أقصر فقط",
          "تحليل مثبت أمان واختلافي متفق",
          "تعقيد مبهر",
        ],
        optionsEn: [
          "Claimed speed without measurement",
          "Only shorter code",
          "Proven-safety analysis and agreeing differential",
          "Impressive complexity",
        ],
        answer: 2,
        explanationAr: "إثبات واختبار شرطا تحسين احترافي.",
        explanationEn:
          "Proof and testing are professional optimization conditions.",
      },
      {
        questionAr: "روبرك 100 نقطة وبوابات 60% وظيفتهما:",
        questionEn: "A 100-point rubric and 60% gates function to:",
        optionsAr: [
          "تزيين توثيق",
          "إخفاء حدود",
          "تسريع ترجمة",
          "تقييم معلن بأدلة قبول واجتياز وحدات لشهادة",
        ],
        optionsEn: [
          "Decorate documentation",
          "Hide limits",
          "Speed compilation",
          "Declared assessment with acceptance evidence and unit passing for a certificate",
        ],
        answer: 3,
        explanationAr: "معايير معلنة قبل بناء وتقييم عادل بعده.",
        explanationEn:
          "Criteria declared before building, fair assessment after.",
      },
    ],
  },
];
