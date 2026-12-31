import type { CourseLesson } from "@/data/course-types";

export const csFoundationsUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "compilers-interpreters-runtime",
    titleAr:
      "المترجمات والمفسرات: من شيفرة مصدرية إلى تنفيذ وآلات افتراضية (Compilers and interpreters)",
    titleEn:
      "Compilers and interpreters: from source code to execution and virtual machines",
    summaryAr:
      "كيف يفهم الحاسوب شيفرتك؟ تحليل معجمي ونحوي وشجرة AST وتحليل دلالي وتوليد شيفرة وتحسين، وفرق مترجم ومفسر وآلة افتراضية وJIT، ورسائل أخطاء تقرأ كخريطة لا كتهديد، قبل تعمق اللغات والمترجمات لاحقا.",
    summaryEn:
      "How does the computer understand your code? Lexical and syntax analysis, AST, semantic analysis, code generation and optimization, compiler versus interpreter versus virtual machine and JIT, and error messages read as a map not a threat, before deepening languages and compilers later.",
    duration: "85 دقيقة",
    source: "https://docs.python.org/3/reference/index.html",
    prerequisitesAr: [
      "الدرس السابق: لغات وأنماط وأنواع.",
      "شجرة من هياكل البيانات وتعبيرات حسابية.",
      "رأيت رسائل أخطاء برمجية ولو مرة.",
    ],
    prerequisitesEn: [
      "Previous lesson: languages, paradigms, types.",
      "Trees from data structures and arithmetic expressions.",
      "You have seen programming error messages at least once.",
    ],
    objectivesAr: [
      "تتبع مراحل ترجمة من نص لتنفيذ.",
      "شرح تحليل معجمي ونحوي وAST ودلالي.",
      "مقارنة مترجم ومفسر وVM وJIT بمقايضات.",
      "قراءة رسالة خطأ وتحديد نوعه وموضعه.",
      "شرح تحسينات مترجم وحدودها الآمنة.",
    ],
    objectivesEn: [
      "Trace translation stages from text to execution.",
      "Explain lexical, syntax, AST, and semantic analysis.",
      "Compare compiler, interpreter, VM, and JIT by trade-offs.",
      "Read an error message identifying type and location.",
      "Explain compiler optimizations and their safe limits.",
    ],
    explanationAr: [
      "شيفرتك نص، والمعالج يفهم تعليمات آلة فقط، وبينهما مترجم أو مفسر. المراحل: تحليل معجمي يقطع نصا لرموز (أسماء وأعداد وعوامل)، وتحليل نحوي يبني شجرة تعبير AST وفق قواعد لغة، وتحليل دلالي يفحص أنواعا ونطاقات، ثم توليد شيفرة آلة أو بايت كود لآلة افتراضية، مع تحسينات تحافظ على المعنى.",
      "المترجم (Compiler) يترجم كاملا قبل تشغيل لملف تنفيذي سريع، ويمسك أخطاء كثيرة مبكرا: C وRust وGo. المفسر (Interpreter) ينفذ أثناء قراءة تقريبا فيسرع تجريبا ويبطئ تنفيذ خام: Python وJavaScript تاريخيا. حدود حديثة ضبابية: Python يترجم لبايت كود، وJavaScript محركات JIT تترجم ساخنا أثناء تشغيل.",
      "الآلة الافتراضية (VM) معالج برمجي ينفذ بايت كود محمولا بين أنظمة: JVM لجافا وCLR لدوت نت ومفسر Python. محمولية وأمان وإدارة ذاكرة مقابل طبقة إضافية. JIT يراقب شيفرة ساخنة متكررة ويترجمها لآلة أصلية أثناء تشغيل فيجمع مرونة مفسر وسرعة مترجم بتعقيد محرك.",
      "رسائل الأخطاء خريطة: نوع خطأ وملف وسطر ورسالة وأثر استدعاءات. نحوي يعني قواعد صياغة، واسم غير معرف نطاق أو إملاء، ونوع خلط بيانات، وتشغيل قسمة صفر أو فهرس خارج. اقرأ أول سطر وآخر سطر أثر وموضعك أنت في الأثر، واصلح سببا واحدا كل مرة.",
    ],
    explanationEn: [
      "Your code is text; the processor understands only machine instructions; between them a compiler or interpreter. Stages: lexical analysis cuts text into tokens (names, numbers, operators), syntax analysis builds an AST per language grammar, semantic analysis checks types and scopes, then code generation to machine code or bytecode for a virtual machine, with meaning-preserving optimizations.",
      "A compiler translates fully before running to a fast executable, catching many errors early: C, Rust, Go. An interpreter executes roughly as it reads, speeding experimentation and slowing raw execution: Python and JavaScript historically. Modern boundaries blur: Python compiles to bytecode, and JavaScript JIT engines compile hot code during running.",
      "A virtual machine is a software processor executing portable bytecode across systems: JVM for Java, CLR for .NET, Python interpreter. Portability, safety, and memory management for an extra layer. JIT watches hot repeated code and compiles it to native during running, combining interpreter flexibility and compiler speed at engine complexity.",
      "Error messages are a map: error type, file, line, message, and call trace. Syntax means grammar rules, undefined name means scope or spelling, type means data mixing, runtime means division by zero or index out of range. Read first line, last trace line, and your own frame in the trace; fix one cause at a time.",
    ],
    sections: [
      {
        title: {
          ar: "من نص إلى شجرة: تحليل معجمي ونحوي (Text to tree)",
          en: "Text to tree: lexical and syntax analysis",
        },
        paragraphs: {
          ar: [
            "تعبير 2 + 3 × 4 رموزه أعداد وعوامل، وشجرته جذر جمع وفرعاه 2 وضرب 3×4 لأن أولوية ضرب أعلى. المترجم لا يخمن؛ قواعد لغة تحدد الشجرة، والأقواس تجبر شجرة أخرى. فهم AST يفسر أولوية عمليات وأخطاء أقواس ورسائل نحوية.",
            "أدوات تنسيق وتحليل ثابت ومحررات ذكية كلها تستهلك AST: إعادة تسمية آمنة واكتشاف أخطاء وتلوين صياغة. شجرة واحدة تخدم منظومة كاملة.",
          ],
          en: [
            "Expression 2 + 3 x 4 tokens are numbers and operators; its tree root is addition with children 2 and multiplication 3x4 because multiplication precedence is higher. The compiler does not guess; language grammar determines the tree, parentheses force another. Understanding AST explains operator precedence, parenthesis errors, and syntax messages.",
            "Formatters, static analyzers, and smart editors all consume AST: safe renaming, error detection, syntax coloring. One tree serves a whole ecosystem.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import ast\ntree = ast.parse("2 + 3 * 4", mode="eval")\nprint(ast.dump(tree, indent=1))\nprint("value:", eval(compile(tree, "<expr>", "eval")))',
          explanation: {
            ar: "شجرة تعبير Python تكشف أولوية ضرب.",
            en: "Python expression tree reveals multiplication precedence.",
          },
          expectedOutput: `Expression(
 body=BinOp(
  left=Constant(value=2),
  op=Add(),
  right=BinOp(
   left=Constant(value=3),
   op=Mult(),
   right=Constant(value=4))))
value: 14`,
        },
        table: {
          title: {
            ar: "قرار: مترجم أم مفسر أم VM؟ (Decision: compiler, interpreter, or VM?)",
            en: "Decision: compiler, interpreter, or VM?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "المقايضة"],
            en: ["Need", "Choice", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "أداء خام ونشر تنفيذي",
                "مترجم أصلي",
                "بناء أبطأ ومنصات متعددة",
              ],
              cellsEn: [
                "Raw performance, executable shipping",
                "Native compiler",
                "Slower build, multiple platforms",
              ],
            },
            {
              cellsAr: ["تجريب وتعليم وسكربتات", "مفسر", "تنفيذ خام أبطأ"],
              cellsEn: [
                "Experimentation, teaching, scripts",
                "Interpreter",
                "Slower raw execution",
              ],
            },
            {
              cellsAr: [
                "محمولية عبر أنظمة",
                "بايت كود وVM",
                "طبقة تشغيل إضافية",
              ],
              cellsEn: [
                "Cross-system portability",
                "Bytecode and VM",
                "Extra runtime layer",
              ],
            },
            {
              cellsAr: ["ويب تفاعلي سريع", "JIT", "تعقيد محرك وذاكرة"],
              cellsEn: [
                "Fast interactive web",
                "JIT",
                "Engine complexity and memory",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أقواس تغير شجرة لا تجميل",
            en: "Note: parentheses change the tree, not decoration",
          },
          body: {
            ar: "(2+3)×4 شجرة مختلفة ونتيجة مختلفة؛ الأقواس تعليمات تحليل صريحة.",
            en: "(2+3)x4 is a different tree and result; parentheses are explicit parsing instructions.",
          },
        },
      },
      {
        title: {
          ar: "دلالي وتحسين وتوليد شيفرة (Semantics, optimization, and code generation)",
          en: "Semantics, optimization, and code generation",
        },
        paragraphs: {
          ar: [
            "بعد الشجرة يفحص دلالي: هل المتغير معرف؟ هل تجمع نصا وعددا؟ هل دالة تستدعى بوسائط صحيحة؟ ثم تحسينات: حساب ثوابت مسبقا، حذف شيفرة ميتة، فك حلقات صغيرة، تخصيص سجلات. كل تحسين يجب أن يحفظ معنى ملحوظا، ولهذا أخطاء مترجمات نادرة وخطيرة.",
            "شيفرة مقروءة واضحة تساعد مترجما ومحسنا وبشرا؛ لا تكتب حيلا غامضة ظنا أنها أسرع، فالمترجم الحديث أذكى من حيل يدوية غالبا وقس قبل ادعاء.",
          ],
          en: [
            "After the tree, semantic checks: is the variable defined? Are you adding text and number? Is a function called with right arguments? Then optimizations: constant folding, dead-code removal, small-loop unrolling, register allocation. Every optimization must preserve observable meaning; hence compiler bugs are rare and serious.",
            "Clear readable code helps compiler, optimizer, and humans; do not write obscure tricks thinking them faster—the modern compiler is usually smarter than hand tricks, and measure before claiming.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فكرة طي ثابت: مترجم يحسب 2*3*4 وقت بناء\nx = 2 * 3 * 4\nprint("x =", x)\nimport dis\ndis.dis(lambda: 2 + 3 * 4)',
          explanation: {
            ar: "بايت كود Python وتحسين ثوابت ظاهران.",
            en: "Python bytecode and constant optimization visible.",
          },
          expectedOutput: `x = 24
  5           0 RESUME                   0
              2 RETURN_CONST             1 (14)`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب واضحًا ودع المترجم يحسن",
            en: "Tip: write clearly and let the compiler optimize",
          },
          body: {
            ar: "وضوح يخدم صيانة وتحسينًا معًا؛ حيل غامضة تبطئ بشرًا ولا تسرع آلة غالبًا.",
            en: "Clarity serves maintenance and optimization together; obscure tricks slow humans and rarely speed machines.",
          },
        },
      },
      {
        title: {
          ar: "رسائل أخطاء تقرأ كخريطة (Error messages read as a map)",
          en: "Error messages read as a map",
        },
        paragraphs: {
          ar: [
            "أثر استدعاء طويل مخيف لكنه سلسلة: من استدعى من حتى سطر الانفجار. ابحث عن ملفاتك أنت في الأثر لا مكتبات، واقرأ نوع خطأ ورسالته حرفيا، وأعد إنتاج بأصغر مثال. تصحيح منهجي: فرضية، تجربة صغيرة، ملاحظة، تكرار. تخمين عشوائي وتغييرات متعددة يضيعان السبب.",
            "سجل خطأ جيد في إنتاج يحمل سياقا دون أسرار: عملية ومدخلات آمنة ووقت وإصدار. أخطاء صامتة مبتلعة بلا تسجيل كابوس تشغيل.",
          ],
          en: [
            "A long traceback is a chain: who called whom until the exploding line. Find your own files in the trace, not libraries, read error type and message literally, reproduce with smallest example. Systematic debugging: hypothesis, small experiment, observation, repeat. Random guessing and multiple changes lose the cause.",
            "A good production error log carries context without secrets: operation, safe inputs, time, version. Silently swallowed errors without logging are an operations nightmare.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def divide(a, b):\n    return a / b\ntry:\n    print(divide(10, 0))\nexcept ZeroDivisionError as e:\n    print("caught:", type(e).__name__, "-", e)\n    print("fix the cause: check b != 0 before dividing")',
          explanation: {
            ar: "خطأ تشغيل يمسك ويشخص بسببه.",
            en: "Runtime error caught and diagnosed by cause.",
          },
          expectedOutput: `caught: ZeroDivisionError - division by zero
fix the cause: check b != 0 before dividing`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تبتلع أخطاء بصمت",
            en: "Warning: do not swallow errors silently",
          },
          body: {
            ar: "except فارغة تخفي أعطالًا وتفسد بيانات بصمت؛ سجل وعالج أو دعها تظهر بوضوح.",
            en: "Empty except hides faults and corrupts data silently; log and handle, or let it surface clearly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفسر يعني بلا ترجمة إطلاقًا",
          en: "Mistake: interpreter means no translation at all",
        },
        body: {
          ar: "Python لبايت كود وJavaScript JIT؛ حدود حديثة متدرجة لا ثنائية حادة.",
          en: "Python to bytecode, JavaScript JIT; modern boundaries are graded, not sharp binary.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسالة خطأ طويلة تعني مشكلة كبيرة",
          en: "Mistake: long error message means big problem",
        },
        body: {
          ar: "غالبا فاصلة أو اسم أو نوع واحد في قاع الأثر؛ اقرأ النوع والموضع أولا.",
          en: "Usually one comma, name, or type at trace bottom; read type and location first.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: تحسين يدوي غامض قبل قياس",
          en: "Mistake: obscure hand optimization before measuring",
        },
        body: {
          ar: "مترجم ومحسن حديثان وقس بملف أداء؛ وضوح أولا دائما.",
          en: "Modern compiler and optimizer, and measure with profiling; clarity first always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ارسم AST تعبيرات (Exercise: draw expression ASTs)",
          en: "Exercise: draw expression ASTs",
        },
        prompt: {
          ar: "ارسم أو اطبع AST لتعبيرين بأقواس مختلفة وقارن نتيجة وشجرة، واشرح أولوية.",
          en: "Draw or print AST for two differently parenthesized expressions, compare result and tree, explain precedence.",
        },
        requirements: {
          ar: ["شجرتان مطبوعتان أو مرسومتان.", "شرح أولوية وأقواس بجملتين."],
          en: [
            "Two printed or drawn trees.",
            "Precedence and parentheses explained in two sentences.",
          ],
        },
        hint: {
          ar: "وحدة ast في Python تطبع الشجرة.",
          en: "Python ast module prints the tree.",
        },
        solution: {
          language: "python",
          code: 'import ast\nfor expr in ["2 + 3 * 4", "(2 + 3) * 4"]:\n    print(expr, "=", eval(expr))\n    print(ast.dump(ast.parse(expr, mode="eval")))',
          explanation: {
            ar: "أقواس مختلفة شجرة ونتيجة مختلفتان.",
            en: "Different parentheses, different tree and result.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عيادة أخطاء مصنفة (Exercise: classified error clinic)",
          en: "Exercise: classified error clinic",
        },
        prompt: {
          ar: "اصنع ثلاثة أخطاء مقصودة: نحوي واسم ونوع، وسجل نوع كل ورسالته وموضعه وإصلاحه.",
          en: "Create three deliberate errors: syntax, name, and type; record each type, message, location, and fix.",
        },
        requirements: {
          ar: ["ثلاثة أخطاء مصنفة موثقة.", "إصلاح كل منها بسطر واحد."],
          en: ["Three documented classified errors.", "One-line fix for each."],
        },
        hint: {
          ar: "نفذ كل خطأ منفردا لترى رسالته نقية.",
          en: "Run each error alone to see its clean message.",
        },
        solution: {
          language: "python",
          code: 'errors = []\ntry:\n    eval("1 + \'a\'")\nexcept TypeError as e:\n    errors.append(("TypeError", str(e)))\ntry:\n    eval("undefined_name + 1")\nexcept NameError as e:\n    errors.append(("NameError", str(e)))\nfor kind, message in errors:\n    print(kind, "->", message)',
          explanation: {
            ar: "تصنيف أخطاء يحول خوفا لمهارة.",
            en: "Classifying errors turns fear into skill.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ترجمة مراحل: رموز وشجرة ودلالي وتوليد.",
      "مترجم قبل تشغيل ومفسر أثناءه وحدود ضبابية حديثة.",
      "VM بايت كود محمول وJIT ترجمة ساخنة أثناء تشغيل.",
      "رسالة خطأ خريطة: نوع وموضع وأثر استدعاء.",
      "تحسينات تحفظ معنى وتخدم شيفرة واضحة.",
    ],
    takeawaysEn: [
      "Translation stages: tokens, tree, semantics, generation.",
      "Compiler before running, interpreter during, modern blur.",
      "VM portable bytecode; JIT hot compilation during running.",
      "Error message is a map: type, location, trace.",
      "Optimizations preserve meaning and serve clear code.",
    ],
    glossary: [
      {
        term: "محلل معجمي / نحوي (Lexer / Parser)",
        definition: {
          ar: "محلل معجمي يقطع رموزا ونحوي يبني شجرة.",
          en: "Lexer cuts tokens; parser builds tree.",
        },
      },
      {
        term: "شجرة صياغة مجردة (AST)",
        definition: {
          ar: "شجرة صياغة مجردة لبنية برنامج.",
          en: "Abstract syntax tree of program structure.",
        },
      },
      {
        term: "بايت كود / آلة افتراضية (Bytecode / VM)",
        definition: {
          ar: "بايت كود لآلة افتراضية محمولة.",
          en: "Bytecode for a portable virtual machine.",
        },
      },
      {
        term: "ترجمة أثناء التشغيل (JIT)",
        definition: {
          ar: "ترجمة أثناء تشغيل لشيفرة ساخنة.",
          en: "Just-in-time compilation of hot code.",
        },
      },
      {
        term: "أثر الاستدعاءات (Traceback)",
        definition: {
          ar: "أثر استدعاءات حتى موضع خطأ.",
          en: "Call chain to the error location.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض علوم حاسوب: مصدر لشجرة لقيمة\nimport ast\nexpr = "(2 + 3) * 4"\nprint(ast.dump(ast.parse(expr, mode="eval")))\nprint(expr, "=", eval(expr))',
    quiz: [
      {
        questionAr:
          "خطأ جمع نص وعدد اكتشف قبل تشغيل في لغة ثابتة. مرحلة غالبة؟",
        questionEn:
          "Text-plus-number error caught before running in a static language. Likely stage?",
        optionsAr: [
          "تحليل معجمي",
          "تحليل دلالي وفحص أنواع",
          "توليد شيفرة فقط",
          "تشغيل آلة افتراضية",
        ],
        optionsEn: [
          "Lexical analysis",
          "Semantic analysis and type checking",
          "Code generation only",
          "Virtual machine execution",
        ],
        answer: 1,
        explanationAr: "الأنواع والنطاقات عمل دلالي بعد الشجرة.",
        explanationEn: "Types and scopes are semantic work after the tree.",
      },
      {
        questionAr:
          "محرك JavaScript يترجم حلقة ساخنة لآلة أصلية أثناء تشغيل. تقنية؟",
        questionEn:
          "JavaScript engine compiles a hot loop to native during running. Technique?",
        optionsAr: [
          "تحليل معجمي فقط",
          "جمع قمامة",
          "JIT ترجمة أثناء تشغيل",
          "جدولة نظام تشغيل",
        ],
        optionsEn: [
          "Lexical analysis only",
          "Garbage collection",
          "JIT just-in-time compilation",
          "OS scheduling",
        ],
        answer: 2,
        explanationAr: "ساخن متكرر يترجم أصليا أثناء عمل.",
        explanationEn: "Hot repeated code compiles natively while running.",
      },
      {
        questionAr: "أثر خطأ طويل في مكتبات وملفك. أين تبدأ؟",
        questionEn:
          "Long error trace across libraries and your file. Where start?",
        optionsAr: [
          "أول سطر مكتبة عشوائيا",
          "إعادة تثبيت كل شيء",
          "حذف رسالة خطأ",
          "نوع خطأ ورسالته وأقرب إطار من ملفاتي",
        ],
        optionsEn: [
          "Random first library line",
          "Reinstall everything",
          "Delete the error message",
          "Error type, message, and nearest frame from my files",
        ],
        answer: 3,
        explanationAr: "موضعك ونوع خطأ يحددان سببا غالبا.",
        explanationEn: "Your location and error type usually pinpoint cause.",
      },
      {
        questionAr: "فائدة بايت كود وآلة افتراضية أساسا؟",
        questionEn: "Main benefit of bytecode and virtual machine?",
        optionsAr: [
          "محمولية عبر أنظمة مع إدارة ذاكرة وأمان",
          "إلغاء أخطاء منطق",
          "سرعة خام فوق أصلي دائما",
          "لا حاجة لشيفرة مصدرية",
        ],
        optionsEn: [
          "Portability across systems with memory management and safety",
          "Eliminating logic errors",
          "Raw speed always above native",
          "No source code needed",
        ],
        answer: 0,
        explanationAr: "طبقة محمولة مقابل كلفة تشغيل إضافية.",
        explanationEn: "Portable layer for extra runtime cost.",
      },
    ],
  },
  {
    slug: "networks-internet-overview",
    titleAr:
      "الشبكات والإنترنت لمحة: حزم وعناوين وDNS وبروتوكولات وويب (Networks and internet overview)",
    titleEn:
      "Networks and internet overview: packets, addresses, DNS, protocols, and the web",
    summaryAr:
      "كيف تصل رسالتك عبر قارات في أجزاء ثانية؟ حزم وعناوين IP وأسماء DNS وTCP وUDP وHTTP وHTTPS وطبقات بروتوكولات ونموذج عميل وخادم، خريطة مؤسسة قبل كورسات الشبكات والأمن المتخصصة، وتشخيص أعطال اتصال بمنهج طبقات.",
    summaryEn:
      "How does your message cross continents in fractions of a second? Packets, IP addresses, DNS names, TCP and UDP, HTTP and HTTPS, protocol layers, and client-server model—a founding map before specialized networking and security courses, plus layer-method connection troubleshooting.",
    duration: "85 دقيقة",
    source: "https://www.ietf.org/standards/rfcs/",
    prerequisitesAr: [
      "دروس معمارية وأنظمة تشغيل وطبقات.",
      "استخدام متصفح وروابط وWi-Fi يوميا.",
      "فكرة عنوان وبروتوكول كاتفاق تواصل.",
    ],
    prerequisitesEn: [
      "Architecture, OS, and layers lessons.",
      "Daily browser, links, and Wi-Fi use.",
      "Address and protocol as communication agreement.",
    ],
    objectivesAr: [
      "شرح تقسيم بيانات لحزم وتوجيهها وإعادة تجميعها.",
      "التمييز بين IP وDNS ومنفذ وURL.",
      "مقارنة TCP وUDP بموثوقية وسرعة واستخدام.",
      "تتبع طلب ويب من كتابة رابط لعرض صفحة.",
      "تشخيص عطل اتصال بطبقات منهجيا.",
    ],
    objectivesEn: [
      "Explain splitting data into packets, routing, and reassembly.",
      "Distinguish IP, DNS, port, and URL.",
      "Compare TCP and UDP by reliability, speed, and use.",
      "Trace a web request from typing a link to page display.",
      "Diagnose connection failure methodically by layers.",
    ],
    explanationAr: [
      "الشبكة تصل أجهزة لتبادل بيانات، والإنترنت شبكة شبكات ببروتوكولات مفتوحة. البيانات تقسم حزما (Packets) كل منها عنوان مصدر ووجهة ورقم تسلسل، وتسلك مسارات مختلفة عبر موجهات (Routers) تقرر خطوة تالية، وتجمع عند وجهة. تقسيم يجعل عطلا محليا لا يسقط اتصالا عالميا، وهو تصميم صمود أصلي.",
      "عنوان IP يحدد جهازا على شبكة، وDNS يترجم أسماء بشرية كـexample.com لعناوين، ومنفذ (Port) يحدد خدمة على جهاز: ويب 443 وDNS 53. URL يجمع مخططا واسما ومسارا. خلط هذه الطبقات سبب حيرة تشخيص: اسم لا يترجم غير خادم لا يرد غير صفحة خطأ تطبيق.",
      "TCP اتصال موثوق مرتب يعيد إرسال مفقود ويتحكم ازدحاما: ويب وبريد وملفات. UDP حزم سريعة بلا ضمان وصول أو ترتيب: فيديو مباشر وألعاب وDNS غالبا، حيث تأخر أسوأ من فقد إطار. اختيار بروتوكول مقايضة موثوقية وزمن كمون، وتطبيقات حديثة تبني موثوقية فوق UDP عند حاجة كـQUIC.",
      "طلب ويب: متصفح يسأل DNS عن عنوان، يفتح TCP، يتفاوض TLS لتشفير HTTPS وشهادة هوية، يرسل HTTP طلبا، خادم يرد بصفحة وموارد، متصفح يرسم. نموذج عميل يطلب وخادم يخدم أساس ويب وواجهات API، وند لند يوزع دورا بلا خادم مركزي أحيانا.",
    ],
    explanationEn: [
      "A network connects devices exchanging data; the internet is a network of networks with open protocols. Data splits into packets each with source, destination, and sequence, traveling different paths through routers deciding next hop, reassembling at destination. Splitting keeps a local fault from felling global communication—original resilient design.",
      "An IP address identifies a device on a network, DNS translates human names like example.com to addresses, and a port identifies a service on a device: web 443, DNS 53. A URL combines scheme, name, and path. Confusing these layers causes diagnostic confusion: name not resolving differs from server not responding differs from application error page.",
      "TCP is reliable ordered connection retransmitting loss and controlling congestion: web, mail, files. UDP is fast datagrams without delivery or order guarantee: live video, games, often DNS, where delay is worse than a lost frame. Protocol choice trades reliability and latency; modern apps build reliability over UDP when needed, like QUIC.",
      "A web request: browser asks DNS for address, opens TCP, negotiates TLS for HTTPS encryption and identity certificate, sends HTTP request, server replies page and resources, browser renders. Client-requests server-serves model underlies web and APIs; peer-to-peer sometimes distributes role without central server.",
    ],
    sections: [
      {
        title: {
          ar: "حزم وتوجيه: رسالة تسافر مقسمة (Packets and routing)",
          en: "Packets and routing: a message travels split",
        },
        paragraphs: {
          ar: [
            "صورة كبيرة لا تسافر كتلة واحدة بل آلاف حزم قد تختلف مساراتها وتصل بغير ترتيب، وبروتوكول نقل يرتب ويطلب مفقودا. موجه لا يعرف رحلة كاملة بل خطوة تالية نحو وجهة بجدول توجيه، كنظام بريد عالمي لا مركزي. صمود الإنترنت من بساطة قلبه وذكاء أطرافه.",
            "زمن كمون تأخر رحلة، وعرض نطاق كمية بثانية، وفقد حزم نسبة ضائعة. فيديو يحتاج عرضا وثباتا، ولعبة تحتاج كمون منخفضا، ونسخ ملف يحتاج موثوقية. قس ما يهم تطبيقك لا رقم إعلان واحد.",
          ],
          en: [
            "A large photo travels not as one block but thousands of packets possibly differing in path and arriving out of order; transport protocol reorders and requests missing. A router knows no full journey, only next hop toward destination by routing table, like a decentralized global postal system. Internet resilience comes from a simple core and smart edges.",
            "Latency is journey delay, bandwidth quantity per second, packet loss the lost ratio. Video needs bandwidth and stability, games low latency, file copy reliability. Measure what your application needs, not one advertising number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'message = "hello internet"\npackets = [(i, message[i:i+4]) for i in range(0, len(message), 4)]\nfor seq, chunk in packets:\n    print("packet", seq, repr(chunk))\nprint("reassembled:", "".join(c for _, c in sorted(packets)))',
          explanation: {
            ar: "تقسيم رسالة حزما مرقمة وإعادة تجميع.",
            en: "Splitting a message into numbered packets and reassembling.",
          },
          expectedOutput: `packet 0 'hell'
packet 4 'o in'
packet 8 'tern'
packet 12 'et'
reassembled: hello internet`,
        },
        table: {
          title: {
            ar: "قرار: TCP أم UDP؟ (Decision: TCP or UDP?)",
            en: "Decision: TCP or UDP?",
          },
          headers: {
            ar: ["الاستخدام", "البروتوكول", "السبب"],
            en: ["Use", "Protocol", "Why"],
          },
          rows: [
            {
              cellsAr: ["ويب وملفات وبريد", "TCP", "موثوقية وترتيب حتميان"],
              cellsEn: [
                "Web, files, mail",
                "TCP",
                "Reliability and order essential",
              ],
            },
            {
              cellsAr: [
                "فيديو مباشر وألعاب",
                "UDP غالبًا",
                "تأخر أسوأ من فقد إطار",
              ],
              cellsEn: [
                "Live video and games",
                "Usually UDP",
                "Delay worse than frame loss",
              ],
            },
            {
              cellsAr: [
                "استعلام DNS سريع",
                "UDP غالبًا",
                "طلب صغير وإعادة سهلة",
              ],
              cellsEn: [
                "Fast DNS query",
                "Usually UDP",
                "Small request, easy retry",
              ],
            },
            {
              cellsAr: [
                "ويب حديث QUIC",
                "UDP بموثوقية تطبيق",
                "سرعة اتصال ومرونة",
              ],
              cellsEn: [
                "Modern web QUIC",
                "UDP with app reliability",
                "Connection speed and flexibility",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إنترنت شبكة شبكات لا شركة واحدة",
            en: "Note: internet is a network of networks, not one company",
          },
          body: {
            ar: "بروتوكولات مفتوحة واتفاقات ربط تجعل آلاف شبكات مستقلة تبدو شبكة واحدة.",
            en: "Open protocols and peering agreements make thousands of independent networks appear as one.",
          },
        },
      },
      {
        title: {
          ar: "DNS وعناوين ومنافذ وURL بلا خلط (DNS, addresses, ports, and URL without confusion)",
          en: "DNS, addresses, ports, and URL without confusion",
        },
        paragraphs: {
          ar: [
            "اكتب رابطا: مخطط https، اسم مضيف يترجم DNS لعنوان IP، منفذ 443 ضمني، مسار مورد. خادم واحد يستضيف مواقع كثيرة باسم مضيف، وجهاز واحد خدمات كثيرة بمنافذ. تشخيص: هل يترجم الاسم؟ هل يصل عنوان؟ هل يرد منفذ؟ هل تطبيق سليم؟ أسئلة طبقات مرتبة.",
            "عناوين خاصة داخل بيتك (192.168) تترجم NAT لعنوان عام واحد عند راوتر، وIPv6 عناوين أطول تحل ندرة IPv4. تفاصيلها في كورس شبكات متخصص، وخريطتها هنا تكفي تشخيصا أول.",
          ],
          en: [
            "Type a link: https scheme, hostname DNS translates to IP, implicit port 443, resource path. One server hosts many sites by hostname; one device many services by ports. Diagnosis: does name resolve? Is address reachable? Does port answer? Is application healthy? Ordered layer questions.",
            "Private addresses inside your home (192.168) translate via NAT to one public address at the router; IPv6 longer addresses solve IPv4 scarcity. Details belong to the specialized networking course; its map here suffices for first diagnosis.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from urllib.parse import urlparse\nurl = urlparse("https://example.com:443/courses/cs?lang=ar")\nprint("scheme:", url.scheme)\nprint("host:", url.hostname, "port:", url.port)\nprint("path:", url.path, "query:", url.query)',
          explanation: {
            ar: "تفكيك URL لمخطط ومضيف ومنفذ ومسار.",
            en: "Decomposing URL into scheme, host, port, path.",
          },
          expectedOutput: "scheme: https\nhost: example.com port: 443\npath: /courses/cs query: lang=ar",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: شخّص اتصالًا بطبقات من الأسفل",
            en: "Tip: diagnose connection by layers from bottom",
          },
          body: {
            ar: "رابط مادي وWi-Fi ثم عنوان ثم DNS ثم منفذ ثم تطبيق؛ لا تعيد تثبيت متصفح لعطل DNS.",
            en: "Physical link and Wi-Fi, then address, DNS, port, application; do not reinstall browser for a DNS fault.",
          },
        },
      },
      {
        title: {
          ar: "HTTP وHTTPS وعميل وخادم وواجهات (HTTP, HTTPS, client-server, and APIs)",
          en: "HTTP, HTTPS, client-server, and APIs",
        },
        paragraphs: {
          ar: [
            "HTTP لغة طلب ورد: طريقة GET أو POST ومسار وترويسات وحالة رد 200 نجاح و404 غير موجود و500 خطأ خادم. HTTPS يغلفه TLS تشفيرا وهوية شهادة، فيحمي محتوى من تنصت وتعديل على طريق. قفل متصفح يعني اتصالا مشفرا لجهة الشهادة، لا أن موقعا صادق المحتوى.",
            "واجهات API برمجية HTTP غالبا ببيانات JSON بين تطبيقات، وعديمة حالة غالبا كل طلب يحمل سياقه ومصادقته. فهم طلب ورد وحالات يجعلك تقرأ أخطاء تكامل بثقة في أي مجال.",
          ],
          en: [
            "HTTP is request-response language: GET or POST method, path, headers, status 200 success, 404 not found, 500 server error. HTTPS wraps it in TLS encryption and certificate identity, protecting content from eavesdropping and tampering en route. Browser lock means encrypted connection to certificate holder, not that site content is honest.",
            "APIs are usually HTTP with JSON data between applications, often stateless with each request carrying context and authentication. Understanding request, response, and statuses lets you read integration errors confidently in any field.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'request = {"method": "GET", "path": "/courses/cs", "host": "example.com"}\nresponse = {"status": 200, "content_type": "text/html"}\nprint(request["method"], request["path"], "->", response["status"])\nfor code, meaning in [(200, "OK"), (404, "Not Found"), (500, "Server Error")]:\n    print(code, meaning)',
          explanation: {
            ar: "طلب ورد HTTP وحالات شائعة.",
            en: "HTTP request, response, and common statuses.",
          },
          expectedOutput: `GET /courses/cs -> 200
200 OK
404 Not Found
500 Server Error`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قفل HTTPS لا يعني موقعًا صادقًا",
            en: "Warning: HTTPS lock does not mean honest site",
          },
          body: {
            ar: "تشفير يحمي طريقًا لا نية وجهة؛ تحقق اسم نطاق ومصدر قبل بيانات حساسة دائمًا.",
            en: "Encryption protects the road, not destination intent; verify domain and source before sensitive data always.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سرعة إعلان واحدة تلخص شبكة",
          en: "Mistake: one advertised speed summarizes a network",
        },
        body: {
          ar: "كمون وعرض نطاق وفقد وثبات أبعاد مختلفة؛ لعبة وفيديو ونسخ يحتاج كل منها بعدا.",
          en: "Latency, bandwidth, loss, and stability are different dimensions; games, video, and copying each need one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DNS هو الإنترنت نفسه",
          en: "Mistake: DNS is the internet itself",
        },
        body: {
          ar: "DNS دليل أسماء؛ عطله يخفي أسماء واتصال بعنوان قد يعمل. طبقة واحدة من طبقات.",
          en: "DNS is a name directory; its failure hides names while address connection may work. One layer of many.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: إعادة تشغيل راوتر حل كل عطل",
          en: "Mistake: restarting router cures every fault",
        },
        body: {
          ar: "قد تصلح حالة عابرة، لكن تشخيص طبقات يحدد إن كان عطل مزود أو DNS أو تطبيق.",
          en: "It may fix transient state, but layer diagnosis determines provider, DNS, or application fault.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تتبع طلب ويب كامل (Exercise: trace a complete web request)",
          en: "Exercise: trace a complete web request",
        },
        prompt: {
          ar: "اكتب خطوات فتح موقع تعليمي من كتابة رابط لعرض صفحة، مصنفة طبقات: DNS وTCP وTLS وHTTP ورسم.",
          en: "Write steps opening an educational site from typing link to page display, classified by layers: DNS, TCP, TLS, HTTP, rendering.",
        },
        requirements: {
          ar: ["خمس خطوات مرتبة بطبقاتها.", "عطل محتمل لكل خطوة وعرضه."],
          en: [
            "Five ordered steps with layers.",
            "Possible fault per step and symptom.",
          ],
        },
        hint: {
          ar: "ابدأ باسم وينتهي ببكسلات شاشة.",
          en: "Start with a name, end with screen pixels.",
        },
        solution: {
          language: "python",
          code: 'steps = ["DNS: name -> IP", "TCP: open connection",\n         "TLS: encrypt + certificate", "HTTP: GET /",\n         "Browser: render page"]\nfor i, step in enumerate(steps, 1):\n    print(i, step)',
          explanation: {
            ar: "رحلة طلب ويب بطبقات مرتبة.",
            en: "Web request journey in ordered layers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة فقد حزم وإعادة إرسال (Exercise: simulate packet loss and retransmission)",
          en: "Exercise: simulate packet loss and retransmission",
        },
        prompt: {
          ar: "حاك إرسال 10 حزم مع فقد حزمتين، وأعد إرسالهما حتى اكتمال رسالة، وقارن سلوك UDP.",
          en: "Simulate sending 10 packets losing two, retransmit until message completes, compare UDP behavior.",
        },
        requirements: {
          ar: ["محاكاة تطبع فقدا وإعادة إرسال.", "مقارنة TCP وUDP بجملتين."],
          en: [
            "Simulation printing loss and retransmission.",
            "TCP versus UDP comparison in two sentences.",
          ],
        },
        hint: {
          ar: "TCP يعيد مفقودا وUDP يمضي غالبا.",
          en: "TCP retransmits missing; UDP usually moves on.",
        },
        solution: {
          language: "python",
          code: 'sent = list(range(10))\nlost = {3, 7}\nreceived = [p for p in sent if p not in lost]\nprint("first pass received:", received)\nreceived += sorted(lost)  # retransmission\nprint("complete:", sorted(received))',
          explanation: {
            ar: "فقد وإعادة إرسال يصنعان موثوقية TCP.",
            en: "Loss and retransmission make TCP reliability.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بيانات حزم مرقمة تسلك مسارات وتجمع بوجهة.",
      "IP عنوان وDNS اسم ومنفذ خدمة وURL يجمعها.",
      "TCP موثوق مرتب وUDP سريع بلا ضمان.",
      "HTTPS تشفير طريق وهوية شهادة لا صدق محتوى.",
      "تشخيص اتصال بطبقات من أسفل لأعلى.",
    ],
    takeawaysEn: [
      "Data is numbered packets traveling paths, reassembling at destination.",
      "IP address, DNS name, port service, URL combines.",
      "TCP reliable ordered; UDP fast without guarantee.",
      "HTTPS encrypts road and certificate identity, not content honesty.",
      "Diagnose connection by layers bottom to top.",
    ],
    glossary: [
      {
        term: "حزمة / موجّه (Packet / Router)",
        definition: {
          ar: "حزمة بيانات وموجه يقرر خطوة تالية.",
          en: "Data packet; router decides next hop.",
        },
      },
      {
        term: "عنوان IP / أسماء DNS / منفذ (IP / DNS / Port)",
        definition: {
          ar: "عنوان جهاز وترجمة أسماء ومنفذ خدمة.",
          en: "Device address; name translation; service port.",
        },
      },
      {
        term: "بروتوكولا TCP / UDP",
        definition: {
          ar: "نقل موثوق مرتب مقابل سريع بلا ضمان.",
          en: "Reliable ordered versus fast unguaranteed transport.",
        },
      },
      {
        term: "بروتوكولا HTTP / HTTPS",
        definition: {
          ar: "طلب ورد ويب وتغليفه بتشفير TLS.",
          en: "Web request-response wrapped in TLS encryption.",
        },
      },
      {
        term: "كمون / عرض نطاق (Latency / Bandwidth)",
        definition: {
          ar: "كمون تأخر وعرض نطاق كمية بثانية.",
          en: "Latency delay; bandwidth quantity per second.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض علوم حاسوب: رحلة حزمة\npackets = [(2, "net"), (0, "hel"), (1, "lo ")]\nprint("arrived out of order:", packets)\nprint("reassembled:", "".join(c for _, c in sorted(packets)))',
    quiz: [
      {
        questionAr:
          "موقع لا يفتح بالاسم لكنه يفتح بعنوان IP مباشرة. طبقة عطل مرجحة؟",
        questionEn:
          "Site fails by name but opens by direct IP address. Likely fault layer?",
        optionsAr: ["شاشة جهاز", "قرص خادم", "DNS ترجمة أسماء", "لوحة مفاتيح"],
        optionsEn: [
          "Device screen",
          "Server disk",
          "DNS name translation",
          "Keyboard",
        ],
        answer: 2,
        explanationAr: "عنوان يعمل واسم لا يترجم: دليل أسماء معطل.",
        explanationEn: "Address works, name does not resolve: directory fault.",
      },
      {
        questionAr: "لعبة مباشرة تفضل UDP غالبا لأن؟",
        questionEn: "Live game usually prefers UDP because?",
        optionsAr: [
          "UDP يضمن ترتيبًا كاملًا",
          "TCP لا يعمل ألعابًا إطلاقًا",
          "UDP مشفر دائمًا",
          "تأخر منخفض أهم من فقد إطار عابر",
        ],
        optionsEn: [
          "UDP guarantees full order",
          "TCP never works for games",
          "UDP always encrypted",
          "Low latency matters more than a passing lost frame",
        ],
        answer: 3,
        explanationAr: "موثوقية إعادة إرسال تكلف زمنا لا تحتمله لعبة.",
        explanationEn:
          "Retransmission reliability costs time games cannot afford.",
      },
      {
        questionAr: "رد HTTP 404 يعني؟",
        questionEn: "HTTP response 404 means?",
        optionsAr: [
          "مورد مطلوب غير موجود على خادم",
          "خادم انهار كليًا",
          "اتصال مشفر فشل",
          "طلب ناجح دائمًا",
        ],
        optionsEn: [
          "Requested resource not found on server",
          "Server totally crashed",
          "Encrypted connection failed",
          "Always successful request",
        ],
        answer: 0,
        explanationAr: "حالة تطبيق لا عطل شبكة بالضرورة.",
        explanationEn: "Application status, not necessarily network fault.",
      },
      {
        questionAr: "قفل HTTPS في متصفح يضمن أساسا؟",
        questionEn: "Browser HTTPS lock mainly guarantees?",
        optionsAr: [
          "محتوى موقع صادق",
          "اتصال مشفر لجهة شهادة النطاق",
          "أسعار عادلة",
          "لا برمجيات خبيثة أبدًا",
        ],
        optionsEn: [
          "Site content honest",
          "Encrypted connection to domain certificate holder",
          "Fair prices",
          "Never any malware",
        ],
        answer: 1,
        explanationAr: "تشفير طريق وهوية لا نية وجهة.",
        explanationEn: "Road encryption and identity, not destination intent.",
      },
    ],
  },
  {
    slug: "security-privacy-foundations",
    titleAr:
      "الأمن والخصوصية لمحة: تهديدات ومصادقة وتشفير وتجزئة وصلاحيات (Security and privacy overview)",
    titleEn:
      "Security and privacy overview: threats, authentication, encryption, hashing, and permissions",
    summaryAr:
      "الأمن ليس إضافة أخيرة بل خاصية تصميم: سرية وسلامة وتوافر، ومصادقة وكلمات مرور ومفاتيح، وتشفير وتجزئة وتوقيع، وصلاحيات أقل امتياز، وتصيد وبرمجيات خبيثة، وخصوصية بيانات، خريطة دفاعية قبل كورسات الأمن المتخصصة.",
    summaryEn:
      "Security is not a final add-on but a design property: confidentiality, integrity, and availability, authentication, passwords and keys, encryption, hashing, and signatures, least-privilege permissions, phishing and malware, and data privacy—a defensive map before specialized security courses.",
    duration: "85 دقيقة",
    source: "https://www.cisa.gov/secure-our-world",
    prerequisitesAr: [
      "دروس شبكات وأنظمة تشغيل وصلاحيات.",
      "حسابات وكلمات مرور تستخدمها يوميا.",
      "منظور دفاعي أخلاقي فقط في هذا الدرس.",
    ],
    prerequisitesEn: [
      "Networks, OS, and permissions lessons.",
      "Accounts and passwords you use daily.",
      "Defensive ethical perspective only in this lesson.",
    ],
    objectivesAr: [
      "شرح ثلاثية سرية وسلامة وتوافر بأمثلة.",
      "التمييز بين تشفير وتجزئة وتوقيع رقمي.",
      "تصميم مصادقة قوية: كلمات فريدة وMFA ومفاتيح مرور.",
      "تطبيق أقل امتياز ودفاع بطبقات على نظام صغير.",
      "تمييز تصيد وبرمجيات خبيثة ورد دفاعي سليم.",
    ],
    objectivesEn: [
      "Explain confidentiality, integrity, availability with examples.",
      "Distinguish encryption, hashing, and digital signature.",
      "Design strong authentication: unique passwords, MFA, passkeys.",
      "Apply least privilege and defense in depth to a small system.",
      "Recognize phishing and malware with sound defensive response.",
    ],
    explanationAr: [
      "أمن معلومات يحمي سرية (لا يطلع إلا مخول) وسلامة (لا يعدل دون كشف) وتوافر (يعمل عند حاجة). تهديدات: محتال تصيد، برمجية خبيثة وفدية، سرقة كلمات معادة، ثغرة غير مصححة، موظف بصلاحية زائدة. دفاع بطبقات: لا ضابط واحد يكفي، وكل طبقة تخفض احتمالا أو أثرا.",
      "التشفير يخفي محتوى بمفتاح ويعكس بمفتاح: متماثل سريع بمفتاح مشترك، وغير متماثل بمفتاح عام وخاص لتبادل آمن وتوقيع. التجزئة (Hash) بصمة أحادية الاتجاه لا تعكس: كلمات مرور تخزن مجزأة بملح وتكلفة، وملفات تتحقق ببصمة. التوقيع الرقمي يثبت مصدرا وسلامة بمفتاح خاص يتحقق بعام.",
      "المصادقة إثبات هوية: ما تعرف (كلمة مرور) وما تملك (هاتف/مفتاح) وما أنت (بصمة). كلمات فريدة طويلة بمدير كلمات، ومصادقة متعددة MFA، ومفاتيح مرور Passkeys مقاومة تصيد، تقلب حساباتك من أهداف سهلة لحصون. إعادة استخدام كلمة واحدة أخطر عادة شائعة.",
      "أقل امتياز: كل حساب وخدمة بأدنى صلاحية لمهمتها ولأقصر وقت. تحديثات تسد ثغرات، ونسخ احتياطي معزول مختبر يهزم فدية، وتدريب يميز تصيدا، وسجلات تكشف شذوذا. خصوصية تصميم: اجمع أقل بيانات، واشرح غرضا، واحم واحذف بسياسة. أمن وخصوصية ثقة منتج لا عبء امتثال فقط.",
    ],
    explanationEn: [
      "Information security protects confidentiality (only authorized see), integrity (no undetected modification), and availability (works when needed). Threats: phishing fraud, malware and ransomware, reused-password theft, unpatched vulnerability, over-privileged employee. Defense in depth: no single control suffices; each layer reduces likelihood or impact.",
      "Encryption hides content with a key and reverses with a key: symmetric fast with shared key, asymmetric public/private for safe exchange and signing. Hashing is one-way fingerprint, irreversible: passwords stored hashed with salt and cost, files verified by fingerprint. Digital signature proves source and integrity with private key verified by public.",
      "Authentication proves identity: what you know (password), have (phone/key), are (fingerprint). Unique long passwords in a manager, multi-factor authentication, and phishing-resistant passkeys turn accounts from easy targets into fortresses. Reusing one password is the most dangerous common habit.",
      "Least privilege: every account and service with minimum permission for its task and shortest time. Updates patch vulnerabilities, isolated tested backup defeats ransomware, training spots phishing, logs reveal anomalies. Privacy by design: collect least data, explain purpose, protect and delete by policy. Security and privacy are product trust, not only compliance burden.",
    ],
    sections: [
      {
        title: {
          ar: "تشفير وتجزئة وتوقيع بلا خلط (Encryption, hashing, and signature without confusion)",
          en: "Encryption, hashing, and signature without confusion",
        },
        paragraphs: {
          ar: [
            "رسالة سرية لصديق: تشفير. تخزين كلمة مرور للتحقق لاحقا: تجزئة بملح. إثبات أن تحديث برنامج من شركته ولم يعدل: توقيع وبصمة. خلطها أخطاء تصميم كلاسيكية: تشفير كلمات مرور بمفتاح قابل لسرقة يعكسها كلها، وتجزئة رسالة لا تخفيها لمن يخمن محتواها.",
            "لا تخترع تشفيرا بنفسك أبدا؛ استخدم مكتبات وبروتوكولات معيارية مختبرة. أمن عملي هندسة استخدام صحيح لأدوات مجربة لا رياضيات مرتجلة.",
          ],
          en: [
            "Secret message to a friend: encryption. Storing password for later verification: salted hashing. Proving a software update came from its company unmodified: signature and fingerprint. Mixing them is classic design error: encrypting passwords with a stealable key reverses them all; hashing a message does not hide guessable content.",
            "Never invent your own cryptography; use standard tested libraries and protocols. Practical security is correct-use engineering of proven tools, not improvised mathematics.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import hashlib\npassword = "correct horse battery staple"\ndigest = hashlib.sha256(password.encode()).hexdigest()\nprint("hash:", digest[:32], "...")\nprint("same input same hash:", digest == hashlib.sha256(password.encode()).hexdigest())\nprint("hash cannot be reversed to password")',
          explanation: {
            ar: "تجزئة بصمة أحادية لا تعكس لكلمة مرور.",
            en: "Hashing one-way fingerprint, irreversible to password.",
          },
          expectedOutput: `hash: c4bbcb1fbec99d65bf59d85c8cb62ee2 ...
same input same hash: True
hash cannot be reversed to password`,
        },
        table: {
          title: {
            ar: "قرار: تشفير أم تجزئة أم توقيع؟ (Decision: encryption, hashing, or signature?)",
            en: "Decision: encryption, hashing, or signature?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "السبب"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إخفاء رسالة قابلة لقراءة مستقبل",
                "تشفير",
                "يعكس بمفتاح",
              ],
              cellsEn: [
                "Hide message readable by recipient",
                "Encryption",
                "Reverses with key",
              ],
            },
            {
              cellsAr: [
                "تخزين كلمة مرور للتحقق",
                "تجزئة بملح وتكلفة",
                "لا حاجة لعكسها",
              ],
              cellsEn: [
                "Store password for verification",
                "Salted costly hashing",
                "No need to reverse",
              ],
            },
            {
              cellsAr: [
                "إثبات مصدر تحديث وسلامته",
                "توقيع رقمي",
                "خاص يوقع وعام يتحقق",
              ],
              cellsEn: [
                "Prove update source and integrity",
                "Digital signature",
                "Private signs, public verifies",
              ],
            },
            {
              cellsAr: ["كشف تعديل ملف", "بصمة تجزئة", "تغير بت يغير بصمة"],
              cellsEn: [
                "Detect file modification",
                "Hash fingerprint",
                "One bit change alters fingerprint",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تخترع تشفيرًا بنفسك أبدًا",
            en: "Warning: never invent your own cryptography",
          },
          body: {
            ar: "مكتبات وبروتوكولات معيارية مختبرة فقط؛ تشفير مرتجل ينكسر بصمت ويعطي أمانًا وهميًا.",
            en: "Standard tested libraries and protocols only; improvised crypto breaks silently giving false security.",
          },
        },
      },
      {
        title: {
          ar: "مصادقة قوية وتصيد وأقل امتياز (Strong authentication, phishing, and least privilege)",
          en: "Strong authentication, phishing, and least privilege",
        },
        paragraphs: {
          ar: [
            "تصيد يسرق هوية بخداع بشري لا كسر تشفير: رسالة عاجلة ورابط مشابه وطلب كلمة أو رمز. دفاع: تحقق بقناة ثانية، افحص نطاقا حرفيا، لا تدخل رموزا بطلب مفاجئ، وMFA ومفاتيح مرور تخفف أثر سرقة كلمة. أضعف حلقة غالبا إنسان مستعجل، فصمم عملية تبطئ الخداع.",
            "حساب يومي ليس مديرا، وتطبيق مصباح لا يحتاج جهات اتصال، وموظف مبيعات لا يرى رواتب. مراجعة صلاحيات دورية وحذف حسابات خاملة طبقة دفاع رخيصة عالية أثر.",
          ],
          en: [
            "Phishing steals identity by human deception, not breaking encryption: urgent message, lookalike link, request for password or code. Defense: verify via second channel, inspect domain literally, never enter codes on surprise request; MFA and passkeys reduce stolen-password impact. Weakest link is often a rushed human; design process slowing deception.",
            "Daily account is not admin, flashlight app needs no contacts, sales staff do not see salaries. Periodic permission review and deleting dormant accounts is a cheap high-impact defense layer.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'accounts = [\n    {"name": "email", "unique_pw": True, "mfa": True},\n    {"name": "old forum", "unique_pw": False, "mfa": False},\n]\nfor a in accounts:\n    risk = "LOW" if a["unique_pw"] and a["mfa"] else "HIGH: fix now"\n    print(a["name"], "->", risk)',
          explanation: {
            ar: "تدقيق حسابات: كلمة فريدة وMFA يخفضان خطرا.",
            en: "Account audit: unique password and MFA lower risk.",
          },
          expectedOutput: `email -> LOW
old forum -> HIGH: fix now`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بريدك الرئيسي مفتاح كل شيء",
            en: "Tip: your primary email is key to everything",
          },
          body: {
            ar: "استعادة حسابات تمر ببريده؛ كلمة فريدة وMFA ومفاتيح مرور له قبل أي حساب آخر.",
            en: "Account recovery flows through email; unique password, MFA, and passkeys for it before any other account.",
          },
        },
      },
      {
        title: {
          ar: "نسخ احتياطي وتحديث وخصوصية بتصميم (Backup, updates, and privacy by design)",
          en: "Backup, updates, and privacy by design",
        },
        paragraphs: {
          ar: [
            "فدية تشفر ملفات وتطلب دفعا؛ نسخ 3-2-1 معزول ومختبر استعادة يحول كارثة لإزعاج. تحديث تلقائي يسد ثغرات معروفة يستغلها مسح آلي. برمجية خبيثة علاماتها بطء غريب وعمليات مجهولة وطلبات فدية؛ عزل جهاز وطلب مساعدة مختص وعدم دفع أو عبث بأدلة.",
            "خصوصية: بيانات لا تجمعها لا تسرب. اجمع حدا أدنى لغرض معلن، واحم بتشفير وصلاحيات، واحذف بانتهاء غرض، وامنح مستخدم تحكما وشفافية. ثقة مستخدم أصل منتج يبنى سنوات ويهدم بتسريب واحد مهمل.",
          ],
          en: [
            "Ransomware encrypts files demanding payment; isolated tested 3-2-1 backup turns disaster into inconvenience. Automatic updates patch known flaws exploited by automated scanning. Malware signs: strange slowness, unknown processes, ransom demands; isolate device, seek specialist help, do not pay or tamper with evidence.",
            "Privacy: data you do not collect cannot leak. Collect minimum for declared purpose, protect with encryption and permissions, delete when purpose ends, give user control and transparency. User trust is a product asset built over years, demolished by one negligent leak.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'backup = {"copies": 3, "media": 2, "offsite": 1, "tested_restore": True}\nprint("3-2-1 backup:", backup)\nprint("untested backup is a hope, not a backup")',
          explanation: {
            ar: "نسخ 3-2-1 مختبر استعادة يهزم فدية.",
            en: "Tested 3-2-1 backup defeats ransomware.",
          },
          expectedOutput: `3-2-1 backup: {'copies': 3, 'media': 2, 'offsite': 1, 'tested_restore': True}
untested backup is a hope, not a backup`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نسخ غير مختبر أمل لا نسخ",
            en: "Note: untested backup is hope, not backup",
          },
          body: {
            ar: "اختبر استعادة دوريًا بملفات فعلية؛ اكتشاف فساد نسخ وقت كارثة متأخر جدًا.",
            en: "Test restore periodically with real files; discovering backup corruption during disaster is far too late.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كلمة مرور واحدة لكل حسابات",
          en: "Mistake: one password for all accounts",
        },
        body: {
          ar: "تسريب موقع واحد يفتح بريدا وبنكا بملء بيانات آلي؛ فريدة لكل حساب بمدير كلمات.",
          en: "One site leak opens email and bank by automated credential stuffing; unique per account via manager.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أمن بالغموض وحده",
          en: "Mistake: security by obscurity alone",
        },
        body: {
          ar: "إخفاء رابط أو منفذ لا يغني مصادقة وتشفيرا وصلاحيات؛ غموض طبقة إضافية لا أساس.",
          en: "Hiding link or port never replaces authentication, encryption, permissions; obscurity is extra layer, not foundation.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: جمع بيانات «قد نحتاجها يوما»",
          en: "Mistake: collecting data we might need someday",
        },
        body: {
          ar: "كل بيانات زائدة مسؤولية تسريب وامتثال؛ اجمع لغرض معلن واحذف بانتهائه.",
          en: "Every extra data is leak and compliance liability; collect for declared purpose, delete at its end.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق أمن شخصي آمن (Exercise: safe personal security audit)",
          en: "Exercise: safe personal security audit",
        },
        prompt: {
          ar: "دقق حساباتك: كلمات فريدة وMFA وصلاحيات تطبيقات وتحديثات ونسخ احتياطي، ورتب إصلاحات بأثر وكلفة دون مشاركة أسرار.",
          en: "Audit your accounts: unique passwords, MFA, app permissions, updates, backup; rank fixes by impact and cost without sharing secrets.",
        },
        requirements: {
          ar: [
            "قائمة تدقيق بلا أي كلمة مرور مكتوبة.",
            "ثلاثة إصلاحات مرتبة بأثر وكلفة.",
          ],
          en: [
            "Audit list with no password written.",
            "Three fixes ranked by impact and cost.",
          ],
        },
        hint: {
          ar: "ابدأ ببريد رئيسي وحسابات مالية.",
          en: "Start with primary email and financial accounts.",
        },
        solution: {
          language: "python",
          code: 'checks = [("email MFA", True), ("unique passwords", False),\n          ("auto updates", True), ("tested backup", False)]\nfor name, ok in checks:\n    print(name, "OK" if ok else "FIX")\nprint("fix unique passwords and backup first: high impact")',
          explanation: {
            ar: "تدقيق بلا أسرار يرتب إصلاحات واضحة.",
            en: "Secret-free audit ranks clear fixes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة تصيد دفاعية (Exercise: defensive phishing simulation)",
          en: "Exercise: defensive phishing simulation",
        },
        prompt: {
          ar: "اكتب رسالة تصيد وهمية واضحة العلامات للتدريب فقط، وحلل علاماتها وردا دفاعيا خطوة خطوة دون إرسالها لأحد.",
          en: "Write an obviously marked fake phishing message for training only, analyze its signs and defensive response step by step without sending it to anyone.",
        },
        requirements: {
          ar: ["علامات تصيد محللة صراحة.", "رد دفاعي بقناة ثانية وإبلاغ."],
          en: [
            "Phishing signs explicitly analyzed.",
            "Defensive response via second channel and reporting.",
          ],
        },
        hint: {
          ar: "تدريب داخلي فقط ولا روابط حقيقية ضارة.",
          en: "Internal training only, no real harmful links.",
        },
        solution: {
          language: "python",
          code: 'signs = ["urgent threat", "lookalike domain", "asks for code",\n         "unexpected attachment"]\nfor sign in signs:\n    print("red flag:", sign)\nprint("response: stop, verify via second channel, report")',
          explanation: {
            ar: "علامات تصيد تدرب عينا دفاعية.",
            en: "Phishing signs train a defensive eye.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سرية وسلامة وتوافر عدسة كل قرار أمني.",
      "تشفير يعكس وتجزئة لا تعكس وتوقيع يثبت مصدرا.",
      "كلمات فريدة وMFA ومفاتيح مرور حصن حسابات.",
      "أقل امتياز ودفاع بطبقات وتحديث ونسخ مختبر.",
      "خصوصية بتصميم: أقل بيانات لغرض معلن.",
    ],
    takeawaysEn: [
      "Confidentiality, integrity, availability lens every security decision.",
      "Encryption reverses, hashing does not, signature proves source.",
      "Unique passwords, MFA, passkeys fortress accounts.",
      "Least privilege, defense in depth, updates, tested backup.",
      "Privacy by design: least data for declared purpose.",
    ],
    glossary: [
      {
        term: "ثلاثية CIA (CIA triad)",
        definition: {
          ar: "سرية وسلامة وتوافر.",
          en: "Confidentiality, integrity, availability.",
        },
      },
      {
        term: "تشفير / تجزئة (Encryption / Hashing)",
        definition: {
          ar: "تشفير يعكس بمفتاح وتجزئة بصمة أحادية.",
          en: "Encryption reverses with key; hashing one-way fingerprint.",
        },
      },
      {
        term: "مصادقة متعددة / مفتاح مرور (MFA / Passkey)",
        definition: {
          ar: "مصادقة متعددة ومفتاح مرور مقاوم تصيد.",
          en: "Multi-factor authentication; phishing-resistant passkey.",
        },
      },
      {
        term: "أقل امتياز (Least privilege)",
        definition: {
          ar: "أقل امتياز: أدنى صلاحية لمهمة.",
          en: "Minimum permission for a task.",
        },
      },
      {
        term: "تصيد / فدية (Phishing / Ransomware)",
        definition: {
          ar: "تصيد خداع بشري وفدية تشفير ابتزازي.",
          en: "Phishing human deception; ransomware extortion encryption.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض علوم حاسوب: طبقات دفاع\nlayers = ["unique passwords", "MFA", "updates", "least privilege", "tested backup"]\nfor i, layer in enumerate(layers, 1):\n    print(i, layer)',
    quiz: [
      {
        questionAr: "تخزين كلمات مرور للتحقق عند دخول. أداة صحيحة؟",
        questionEn: "Storing passwords to verify at login. Correct tool?",
        optionsAr: [
          "تشفير بمفتاح واحد بالخادم",
          "نص صريح محمي بصلاحيات",
          "ضغط ZIP بكلمة",
          "تجزئة بملح وتكلفة لا تشفير قابل عكس",
        ],
        optionsEn: [
          "Encryption with one server key",
          "Plain text protected by permissions",
          "ZIP compression with password",
          "Salted costly hashing, not reversible encryption",
        ],
        answer: 3,
        explanationAr: "لا حاجة لعكس كلمة؛ بصمة مجزأة تكفي تحققا.",
        explanationEn:
          "No need to reverse password; hashed fingerprint suffices.",
      },
      {
        questionAr: "رسالة عاجلة تطلب رمز MFA برابط مشابه لبنكك. رد سليم؟",
        questionEn:
          "Urgent message asks MFA code via lookalike bank link. Sound response?",
        optionsAr: [
          "توقف وتحقق بقناة ثانية رسمية وأبلغ",
          "أدخل رمزًا بسرعة قبل إغلاق حساب",
          "رد بطلب إثبات هوية مرسل",
          "افتح مرفقًا للتحقق",
        ],
        optionsEn: [
          "Stop, verify via official second channel, and report",
          "Enter code quickly before account closes",
          "Reply asking sender identity proof",
          "Open attachment to verify",
        ],
        answer: 0,
        explanationAr: "تصيد كلاسيكي؛ قناة ثانية تكسر خداعا.",
        explanationEn: "Classic phishing; second channel breaks deception.",
      },
      {
        questionAr: "موظف مبيعات يصل رواتب شركة بصلاحيات واسعة. مبدأ منتهك؟",
        questionEn:
          "Sales employee accesses company salaries via broad permissions. Principle violated?",
        optionsAr: ["توافر", "أقل امتياز", "ضغط بيانات", "نسخ احتياطي"],
        optionsEn: [
          "Availability",
          "Least privilege",
          "Data compression",
          "Backup",
        ],
        answer: 1,
        explanationAr: "صلاحية تتجاوز مهمة خطر داخلي وخارجي.",
        explanationEn: "Permission beyond task is insider and outsider risk.",
      },
      {
        questionAr: "فدية شفرت ملفات شركة. طبقة كانت ستحول كارثة لإزعاج؟",
        questionEn:
          "Ransomware encrypted company files. Layer turning disaster into inconvenience?",
        optionsAr: [
          "كلمة مرور أطول فقط",
          "شاشة أكبر",
          "نسخ معزول مختبر استعادة 3-2-1",
          "إخفاء اسم شبكة",
        ],
        optionsEn: [
          "Longer password only",
          "Bigger screen",
          "Isolated tested-restore 3-2-1 backup",
          "Hiding network name",
        ],
        answer: 2,
        explanationAr: "استعادة موثوقة تلغي ابتزاز توافر.",
        explanationEn: "Reliable restore cancels availability extortion.",
      },
    ],
  },
];
