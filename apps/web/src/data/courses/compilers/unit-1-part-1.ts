import type { CourseLesson } from "@/data/course-types";

export const compilersUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "compilers-mental-model-pipeline",
    titleAr:
      "النموذج الذهني للمترجمات (Compilers Mental Model): رحلة البرنامج من النص المصدري (Source Code) إلى التنفيذ",
    titleEn:
      "The compilers mental model: a program's journey from source code to execution",
    summaryAr:
      "مدخل كورس المترجمات في عائلة علوم الحاسوب: المترجم برنامج يقرأ برنامجًا ويحوّله إلى برنامج آخر مكافئ أسرع أو أقرب للعتاد. نتتبع خط الأنابيب كاملًا: تحليل معجمي (Lexical Analysis) يقطّع النص رموزًا، تحليل نحوي (Parsing) يبني شجرة، تحليل دلالي (Semantic Analysis) يتحقق من المعنى والأنواع، تمثيل وسيط (Intermediate Representation) وتحسين (Optimization)، ثم توليد شيفرة (Code Generation) وربط (Linking). ونميّز المترجم عن المفسر (Interpreter) والمترجم الفوري (JIT) والمحوّل بين اللغات (Transpiler)، بمحاكاة تفاعلية لرحلة تعبير واحد عبر المراحل كلها.",
    summaryEn:
      "Entry to Compilers in the computer science family: a compiler is a program that reads a program and transforms it into an equivalent one that is faster or closer to hardware. We trace the full pipeline: lexical analysis slicing text into tokens, parsing building a tree, semantic analysis checking meaning and types, intermediate representation and optimization, then code generation and linking. We distinguish compiler from interpreter, JIT, and transpiler, with an interactive simulation following one expression through every stage.",
    duration: "70 دقيقة",
    source: "https://craftinginterpreters.com/",
    prerequisitesAr: [
      "موضع الكورس: عائلة علوم الحاسوب، بعد الخوارزميات وهياكل البيانات ومعمارية الحاسوب؛ نفترض لغة برمجة واحدة بطلاقة (Python أو C أو Java) وأساسيات هياكل البيانات.",
      "يكفي أن تعرف كيف تكتب دالة وشرطًا وحلقة؛ سنبني كل المفاهيم من الصفر بأمثلة Python صغيرة قابلة للتشغيل.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Course placement: computer science family, after algorithms, data structures, and computer architecture; fluency in one language (Python, C, or Java) and basic data structures assumed.",
      "Writing a function, a condition, and a loop is enough; every concept is built from scratch with small runnable Python examples.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "رسم خط أنابيب المترجم كاملًا وتسمية مدخل كل مرحلة ومخرجها بدقة.",
      "التمييز بين المترجم والمفسر وJIT والمحوّل بين اللغات بمعيار زمن التحويل وهدفه.",
      "تتبع تعبير مثل total = price * 1.2 + fee عبر الرموز والشجرة والتمثيل الوسيط والتجميع.",
      "شرح لماذا يفصل المترجم الواجهة الأمامية عن الخلفية وما الذي يكسبه LLVM من ذلك.",
      "تصنيف أخطاء برنامج حقيقية إلى معجمية ونحوية ودلالية وزمن تشغيل.",
    ],
    objectivesEn: [
      "Draw the full compiler pipeline and name each stage's input and output precisely.",
      "Distinguish compiler, interpreter, JIT, and transpiler by when conversion happens and to what.",
      "Trace an expression like total = price * 1.2 + fee through tokens, tree, IR, and assembly.",
      "Explain why compilers split front end from back end and what LLVM gains from it.",
      "Classify real program errors as lexical, syntactic, semantic, or runtime.",
    ],
    explanationAr: [
      "المترجم (Compiler) مترجم لغات بمعنى حرفي: يأخذ نصًا بلغة مصدرية (Source Language) وينتج نصًا مكافئًا بلغة هدف (Target Language) غالبًا شيفرة آلة، ويبلّغ عن أخطاء البرنامج أثناء ذلك. الفكرة التي تجعل المجال كله ممكنًا هي التفكيك: لا مرحلة واحدة تفهم كل شيء، بل سلسلة مراحل كل منها تحوّل تمثيلًا إلى تمثيل أوضح للمرحلة التالية، حتى يصبح المعنى الضمني في ذهن المبرمج صريحًا تمامًا أمام العتاد.",
      "الواجهة الأمامية (Front End) تفهم لغة المصدر: المحلل المعجمي (Lexer) يقطّع الحروف إلى رموز (Tokens)، والمحلل النحوي (Parser) يركّب الرموز شجرة نحو مجردة (Abstract Syntax Tree) تعكس البنية والأسبقية، والمحلل الدلالي يربط كل اسم بتعريفه ويفحص الأنواع. الوسط (Middle End) يعمل على تمثيل وسيط مستقل عن اللغة والعتاد فيحسّن الأداء، والخلفية (Back End) تولّد تعليمات المعالج الهدف وتوزع السجلات.",
      "أين يقع المفسر؟ المفسر (Interpreter) ينفذ البرنامج مباشرة دون إنتاج شيفرة هدف مستقلة، فيبدأ أسرع ويجري أبطأ عادة. المترجم الفوري (Just-In-Time) هجين: يبدأ بالتفسير، يراقب الأجزاء الساخنة، ثم يترجمها إلى شيفرة آلة محسّنة أثناء التشغيل كما في V8 وHotSpot. والمحوّل (Transpiler) يترجم بين لغتين عاليتي المستوى مثل TypeScript إلى JavaScript. هذه نقاط على طيف واحد: متى نحوّل، وإلى ماذا، وبأي معلومات متاحة.",
      "فصل الواجهة عن الخلفية عبر تمثيل وسيط مشترك هو ما جعل LLVM ثورة: كل لغة جديدة تحتاج واجهة أمامية واحدة لتصل إلى كل المعالجات، وكل معالج جديد يحتاج خلفية واحدة ليستقبل كل اللغات؛ فبدل ضرب عدد اللغات في عدد المعالجات نجمعهما. الثمن أن التمثيل الوسيط يجب أن يكون غنيًا بما يكفي لحمل معنى اللغات كلها وبسيطًا بما يكفي للتحسين، وهذا التوتر سيعود في كل درس من الكورس.",
    ],
    explanationEn: [
      "A compiler is literally a language translator: it takes text in a source language and produces equivalent text in a target language, usually machine code, reporting program errors along the way. The idea making the whole field possible is decomposition: no single stage understands everything; a chain of stages each converts one representation into a clearer one for the next, until meaning implicit in the programmer's head is fully explicit for the hardware.",
      "The front end understands the source language: the lexer slices characters into tokens, the parser assembles tokens into an abstract syntax tree reflecting structure and precedence, and semantic analysis binds each name to its definition and checks types. The middle end works on an intermediate representation independent of language and hardware to optimize performance, and the back end emits target processor instructions and allocates registers.",
      "Where does the interpreter sit? An interpreter executes the program directly without producing separate target code, starting faster and usually running slower. A just-in-time compiler is a hybrid: it starts interpreting, watches hot parts, then compiles them to optimized machine code during execution, as in V8 and HotSpot. A transpiler converts between two high-level languages, like TypeScript to JavaScript. These are points on one spectrum: when we convert, to what, and with what information available.",
      "Splitting front from back through a shared intermediate representation is what made LLVM a revolution: each new language needs one front end to reach every processor, and each new processor needs one back end to receive every language; instead of multiplying languages by processors, we add them. The price is that the IR must be rich enough to carry every language's meaning and simple enough to optimize, a tension returning in every lesson of this course.",
    ],
    sections: [
      {
        title: {
          ar: "رحلة تعبير واحد عبر المراحل كلها",
          en: "One expression's journey through every stage",
        },
        paragraphs: {
          ar: [
            "خذ السطر total = price * 1.2 + fee. المعجمي ينتج رموزًا: معرف، يساوي، معرف، نجمة، عدد عشري، زائد، معرف. النحوي يبني شجرة جذرها الإسناد وفرعها الأيمن جمعٌ أحد طرفيه ضرب، لأن الضرب أعلى أسبقية. الدلالي يتحقق أن price وfee معرفان وأن الأنواع متوافقة. الوسيط يفكك التعبير إلى تعليمات ثلاثية بسيطة، والمحسّن قد يدمج الثوابت، والخلفية تختار سجلات وتعليمات ضرب وجمع عائمة حقيقية.",
            "لاحظ أن كل مرحلة ترمي معلومات وتضيف أخرى: المعجمي يرمي المسافات والتعليقات، النحوي يرمي الأقواس الزائدة لكنه يثبّت الأسبقية في شكل الشجرة، الدلالي يضيف نوع كل عقدة وربط كل اسم، والوسيط يرمي أسماء المتغيرات الأصلية غالبًا. فهم ما يُرمى ومتى هو مفتاح فهم رسائل الخطأ والمصححات وخرائط المصدر.",
          ],
          en: [
            "Take total = price * 1.2 + fee. The lexer emits tokens: identifier, equals, identifier, star, float, plus, identifier. The parser builds a tree whose root is assignment and whose right branch is an addition with a multiplication inside, because multiplication binds tighter. Semantic analysis checks price and fee are defined and types compatible. The IR flattens the expression into simple three-address instructions, the optimizer may fold constants, and the back end picks registers and real floating multiply and add instructions.",
            "Notice each stage discards information and adds other: the lexer drops whitespace and comments, the parser drops redundant parentheses but fixes precedence in the tree shape, semantic analysis adds each node's type and name binding, and the IR often drops original variable names. Understanding what is discarded when is the key to error messages, debuggers, and source maps.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Stage sketch: tokens -> tree -> three-address code\ntokens = ['total','=','price','*','1.2','+','fee']\ntree = ('=', 'total', ('+', ('*','price','1.2'), 'fee'))\nprint('tokens:', tokens)\nprint('tree:  ', tree)\nprint('TAC:   t1 = price * 1.2')\nprint('TAC:   total = t1 + fee')",
          explanation: {
            ar: "كل مرحلة تمثيل جديد أوضح من سابقه.",
            en: "Each stage is a new, clearer representation than the last.",
          },
          expectedOutput:
            "tokens: ['total', '=', 'price', '*', '1.2', '+', 'fee']\ntree:   ('=', 'total', ('+', ('*', 'price', '1.2'), 'fee'))\nTAC:   t1 = price * 1.2\nTAC:   total = t1 + fee",
        },
        table: {
          title: {
            ar: "قرار: أي أداة ترجمة تناسب هدفك؟",
            en: "Decision: which translation tool fits your goal?",
          },
          headers: {
            ar: ["الأداة", "متى تترجم؟", "تكسب", "تدفع"],
            en: ["Tool", "When?", "You gain", "You pay"],
          },
          rows: [
            {
              cellsAr: [
                "مترجم مسبق (AOT Compiler)",
                "قبل التشغيل",
                "أداء وفحص مبكر",
                "بطء بناء وثنائي لكل منصة",
              ],
              cellsEn: [
                "AOT compiler",
                "Before running",
                "Performance, early checks",
                "Slow builds, binary per platform",
              ],
            },
            {
              cellsAr: [
                "مفسر (Interpreter)",
                "أثناء التنفيذ",
                "بدء فوري ومرونة",
                "أداء أقل عادة",
              ],
              cellsEn: [
                "Interpreter",
                "While executing",
                "Instant start, flexibility",
                "Usually lower performance",
              ],
            },
            {
              cellsAr: [
                "مترجم فوري (JIT)",
                "أثناء التشغيل للأجزاء الساخنة",
                "أداء بمعلومات واقعية",
                "ذاكرة وتعقيد وإحماء",
              ],
              cellsEn: [
                "JIT compiler",
                "At runtime for hot parts",
                "Performance with real data",
                "Memory, complexity, warmup",
              ],
            },
            {
              cellsAr: [
                "محوّل (Transpiler)",
                "قبل التشغيل للغة أخرى",
                "نظام بيئي جاهز",
                "قيود اللغة الهدف",
              ],
              cellsEn: [
                "Transpiler",
                "Before running, to another language",
                "An existing ecosystem",
                "Target language limits",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لغة واحدة قد تستخدم الأدوات كلها",
            en: "Note: one language may use all the tools",
          },
          body: {
            ar: "Java تترجم مسبقًا إلى شيفرة بايت ثم تفسر وتترجم فوريًا في JVM؛ وPython تترجم إلى شيفرة بايت ثم تفسرها. اسأل دائمًا عن كل مرحلة لا عن اللغة ككل.",
            en: "Java compiles ahead to bytecode, then interprets and JIT-compiles in the JVM; Python compiles to bytecode then interprets it. Always ask about each stage, not the language as a whole.",
          },
        },
      },
      {
        title: {
          ar: "أين يظهر كل نوع خطأ؟",
          en: "Where does each error kind surface?",
        },
        paragraphs: {
          ar: [
            "الحرف الغريب مثل $ في لغة لا تعرفه خطأ معجمي. نسيان قوس إغلاق خطأ نحوي لأن الرموز سليمة لكن تركيبها مستحيل. جمع نص مع عدد في لغة صارمة الأنواع خطأ دلالي لأن التركيب سليم والمعنى مرفوض. القسمة على صفر متغير خطأ زمن تشغيل لأن قيمته لا تُعرف إلا أثناء التنفيذ. تصنيف الخطأ يخبرك أي مرحلة تتكلم وما المعلومات التي كانت لديها.",
            "المترجم الجيد لا يتوقف عند أول خطأ: يستعيد (Error Recovery) ويكمل ليبلّغ عن أخطاء أخرى، ويشير إلى الموضع الدقيق بسطر وعمود وتحت خط، ويقترح إصلاحًا أحيانًا. جودة التشخيصات صارت ميزة تنافسية في اللغات الحديثة مثل Rust وTypeScript، وسنخصص لها درسًا كاملًا لاحقًا.",
          ],
          en: [
            "A strange character like $ in a language that lacks it is a lexical error. A missing closing parenthesis is syntactic: tokens are fine but their arrangement is impossible. Adding text to a number in a strictly typed language is semantic: structure fine, meaning rejected. Dividing by a variable zero is a runtime error because its value is known only during execution. Classifying an error tells you which stage is speaking and what information it had.",
            "A good compiler does not stop at the first error: it recovers and continues to report more, points at the exact line and column with an underline, and sometimes suggests a fix. Diagnostic quality became a competitive feature in modern languages like Rust and TypeScript, and we devote a full lesson to it later.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Classify errors by the stage that can detect them\ncases = {\n 'total = price $ fee': 'lexical: unknown character',\n 'total = (price + fee': 'syntactic: unclosed parenthesis',\n 'total = price + \"fee\"': 'semantic: number + text (strict types)',\n 'total = price / count  # count==0 at runtime': 'runtime',\n}\nfor src, kind in cases.items():\n    print(f'{src:45s} -> {kind}')",
          explanation: {
            ar: "كل خطأ يولد في المرحلة التي تملك معلومات كشفه.",
            en: "Each error is born in the stage holding the information to detect it.",
          },
          expectedOutput: "total = price $ fee                           -> lexical: unknown character\ntotal = (price + fee                          -> syntactic: unclosed parenthesis\ntotal = price + \"fee\"                         -> semantic: number + text (strict types)\ntotal = price / count  # count==0 at runtime  -> runtime",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ أول خطأ فقط ثم أصلح وأعد البناء",
            en: "Tip: read only the first error, fix, rebuild",
          },
          body: {
            ar: "الأخطاء اللاحقة كثيرًا ما تكون ظلالًا لاستعادة المترجم من الخطأ الأول؛ إصلاحه يمحو نصف القائمة غالبًا.",
            en: "Later errors are often shadows of recovery from the first; fixing it usually erases half the list.",
          },
        },
      },
      {
        title: {
          ar: "الإقلاع الذاتي: كيف يترجم المترجم نفسه؟",
          en: "Bootstrapping: how does a compiler compile itself?",
        },
        paragraphs: {
          ar: [
            "أغلب المترجمات مكتوبة بلغتها نفسها: GCC بلغة C وC++، وRust بلغة Rust، وGo بلغة Go. الإقلاع الذاتي (Bootstrapping) يعني بناء مترجم جديد بمترجم أقدم أو بلغة أخرى ثم إعادة ترجمته بنفسه حتى يستقر. هذا ليس ترفًا: كتابة المترجم بلغته تختبر اللغة بقسوة وتجذب مساهمين يعرفونها، لكنها تعني أن خطأ في المترجم القديم قد يلوث الجديد، ولهذا توجد اختبارات ترجمة ذاتية متعددة المراحل.",
            "مخطط T الشهير يلخص الفكرة: مترجم يحوّل لغة مصدر إلى هدف مكتوب بلغة تنفيذ؛ تركيب مخططات T يشرح الترجمة المتقاطعة (Cross Compilation) لبناء مترجم يعمل على جهاز وينتج شيفرة لجهاز آخر، وهو أساس تطوير الهواتف والأنظمة المدمجة من حاسوب مكتبي.",
          ],
          en: [
            "Most compilers are written in their own language: GCC in C and C++, Rust in Rust, Go in Go. Bootstrapping means building a new compiler with an older one or another language, then recompiling it with itself until stable. This is no luxury: writing a compiler in its own language stress-tests the language and attracts contributors who know it, but a bug in the old compiler can contaminate the new one, hence multi-stage self-compilation tests.",
            "The famous T-diagram summarizes it: a compiler converts a source language to a target, written in an implementation language; composing T-diagrams explains cross compilation, building a compiler that runs on one machine and emits code for another, the basis of phone and embedded development from a desktop.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Inspect the stages of your own toolchain (read-only)\ngcc --version | head -1\npython3 --version\necho 'int main(){return 42;}' > /tmp/t.c\ngcc -S /tmp/t.c -o - | head -5   # assembly stage, printed not saved",
          explanation: {
            ar: "رؤية التجميع الوسيط تجعل خط الأنابيب ملموسًا.",
            en: "Seeing the intermediate assembly makes the pipeline tangible.",
          },
          expectedOutput: "gcc (GCC) 13.x",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: «المترجم أخطأ» آخر فرضية لا أولها",
            en: "Warning: 'the compiler is wrong' is the last hypothesis",
          },
          body: {
            ar: "أخطاء المترجمات الحقيقية موجودة لكنها نادرة أمام أخطاء برامجنا؛ اعزل مثالًا مصغرًا قبل اتهام الأداة.",
            en: "Real compiler bugs exist but are rare next to our own; isolate a minimal example before blaming the tool.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الخلط بين اللغة وتنفيذها",
          en: "Confusing a language with its implementation",
        },
        body: {
          ar: "قول «Python بطيئة» يخلط اللغة بتنفيذ CPython؛ توجد تنفيذات JIT أسرع بكثير. حدد التنفيذ دائمًا عند الحكم على الأداء.",
          en: "Saying 'Python is slow' confuses the language with CPython; JIT implementations are far faster. Always name the implementation when judging performance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اعتبار الترجمة صندوقًا أسود",
          en: "Treating compilation as a black box",
        },
        body: {
          ar: "من لا يعرف المراحل لا يفهم لماذا يرفض المترجم برنامجًا سليم الشكل أو لماذا يختفي متغير من المصحح بعد التحسين.",
          en: "Without the stages you cannot understand why a well-shaped program is rejected or why a variable vanishes from the debugger after optimization.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "افتراض أن التحسين يغير المعنى",
          en: "Assuming optimization changes meaning",
        },
        body: {
          ar: "المحسّن ملزم بحفظ سلوك البرنامج الملاحظ؛ إن تغيرت النتيجة فإما سلوك غير معرف في برنامجك أو خطأ مترجم نادر.",
          en: "The optimizer must preserve observable behavior; if results change, either your program has undefined behavior or it is a rare compiler bug.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صنّف خمسة أخطاء",
          en: "Classify five errors",
        },
        prompt: {
          ar: "لكل سطر حدد نوع الخطأ والمرحلة: حرف @ في تعبير حسابي، شرط بلا قوس إغلاق، استدعاء دالة غير معرفة، فهرس قائمة خارج الحدود، إسناد نص لمتغير عدد صحيح معلن.",
          en: "For each line name the error kind and stage: an @ in arithmetic, a condition missing its closing parenthesis, calling an undefined function, an out-of-range list index, assigning text to a declared integer variable.",
        },
        requirements: {
          ar: [
            "جدول: السطر، النوع، المرحلة، المعلومة اللازمة للكشف.",
            "تعليل حالة الفهرس: لماذا لا تُكشف دائمًا مبكرًا؟",
          ],
          en: [
            "Table: line, kind, stage, information needed to detect it.",
            "Justify the index case: why is it not always caught early?",
          ],
        },
        hint: {
          ar: "اسأل: هل أحتاج قيمة وقت التنفيذ لمعرفة الخطأ؟",
          en: "Ask: do I need a runtime value to know it is wrong?",
        },
        solution: {
          language: "python",
          code: "answers = [\n ('@ in arithmetic', 'lexical', 'lexer'),\n ('missing )', 'syntactic', 'parser'),\n ('undefined function', 'semantic', 'name resolution'),\n ('index out of range', 'runtime (sometimes semantic)', 'execution / bounds analysis'),\n ('text into int variable', 'semantic', 'type checker'),\n]\nfor row in answers: print(row)",
          explanation: {
            ar: "الفهرس قد يكون ثابتًا معروفًا فيُكشف مبكرًا، أو متغيرًا فلا يُعرف إلا تنفيذًا.",
            en: "A constant index can be caught early; a variable one only at runtime.",
          },
        },
      },
      {
        title: {
          ar: "تتبع تعبيرًا بنفسك",
          en: "Trace an expression yourself",
        },
        prompt: {
          ar: "تتبع y = (a + 2) * b - 3 عبر الرموز والشجرة والتعليمات الثلاثية، واذكر ما ترميه كل مرحلة.",
          en: "Trace y = (a + 2) * b - 3 through tokens, tree, and three-address code, naming what each stage discards.",
        },
        requirements: {
          ar: [
            "قائمة رموز بأنواعها.",
            "شجرة نصية وتعليمات ثلاثية بمتغيرات مؤقتة.",
          ],
          en: [
            "Token list with types.",
            "Text tree and three-address code with temporaries.",
          ],
        },
        hint: {
          ar: "الأقواس تجبر الجمع قبل الضرب رغم الأسبقية.",
          en: "Parentheses force addition before multiplication despite precedence.",
        },
        solution: {
          language: "python",
          code: "tokens = ['y','=','(','a','+','2',')','*','b','-','3']\ntree = ('=','y',('-',('*',('+','a','2'),'b'),'3'))\nprint(tokens); print(tree)\nprint('t1 = a + 2'); print('t2 = t1 * b'); print('y = t2 - 3')",
          explanation: {
            ar: "الأقواس اختفت من الشجرة وبقي أثرها في شكلها.",
            en: "Parentheses vanished from the tree; their effect remains in its shape.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المترجم سلسلة مراحل: معجمي، نحوي، دلالي، وسيط وتحسين، توليد وربط.",
      "كل مرحلة تمثيل جديد يرمي معلومات ويضيف أخرى.",
      "مترجم ومفسر وJIT ومحوّل نقاط على طيف زمن التحويل وهدفه.",
      "فصل الواجهة عن الخلفية عبر تمثيل وسيط يجمع اللغات والمعالجات بدل ضربها.",
      "تصنيف الخطأ يحدد المرحلة المتكلمة ومعلوماتها.",
    ],
    takeawaysEn: [
      "A compiler is a chain: lexical, syntactic, semantic, IR and optimization, generation and linking.",
      "Each stage is a new representation discarding and adding information.",
      "Compiler, interpreter, JIT, and transpiler are points on a when-and-to-what spectrum.",
      "Splitting front and back via IR adds languages and processors instead of multiplying them.",
      "Classifying an error identifies the speaking stage and its information.",
    ],
    glossary: [
      {
        term: "المترجم (Compiler)",
        definition: {
          ar: "برنامج يحوّل لغة مصدر إلى لغة هدف مكافئة.",
          en: "A program converting a source language to an equivalent target language.",
        },
      },
      {
        term: "الواجهة الأمامية (Front End)",
        definition: {
          ar: "مراحل فهم لغة المصدر: معجمي ونحوي ودلالي.",
          en: "Stages understanding the source: lexical, syntactic, semantic.",
        },
      },
      {
        term: "الخلفية (Back End)",
        definition: {
          ar: "مراحل توليد شيفرة المعالج الهدف وتوزيع السجلات.",
          en: "Stages generating target processor code and allocating registers.",
        },
      },
      {
        term: "المترجم الفوري (JIT)",
        definition: {
          ar: "ترجمة الأجزاء الساخنة إلى شيفرة آلة أثناء التشغيل.",
          en: "Compiling hot parts to machine code during execution.",
        },
      },
      {
        term: "الإقلاع الذاتي (Bootstrapping)",
        definition: {
          ar: "بناء مترجم بلغته ثم إعادة ترجمته بنفسه.",
          en: "Building a compiler in its own language, then recompiling it with itself.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# The pipeline as data: each stage transforms a representation\nstages = [\n ('lexer', 'characters', 'tokens'),\n ('parser', 'tokens', 'AST'),\n ('semantic', 'AST', 'typed AST'),\n ('optimizer', 'IR', 'faster IR'),\n ('codegen', 'IR', 'assembly'),\n ('linker', 'object files', 'executable'),\n]\nfor name, inp, out in stages:\n    print(f'{name:10s} {inp:14s} -> {out}')",
    quiz: [
      {
        questionAr:
          "برنامج يرفضه المترجم لأن متغيرًا استُخدم قبل تعريفه رغم سلامة تركيبه. أي مرحلة تتكلم؟",
        questionEn:
          "A program is rejected because a variable is used before definition although its structure is fine. Which stage is speaking?",
        optionsAr: [
          "التحليل الدلالي وربط الأسماء",
          "التحليل المعجمي",
          "الربط",
          "توزيع السجلات",
        ],
        optionsEn: [
          "Semantic analysis and name resolution",
          "Lexical analysis",
          "Linking",
          "Register allocation",
        ],
        answer: 0,
        explanationAr: "التركيب سليم والمعنى مرفوض: هذا عمل الدلالي.",
        explanationEn: "Structure is fine, meaning rejected: semantic work.",
      },
      {
        questionAr: "لماذا يفصل LLVM الواجهة الأمامية عن الخلفية بتمثيل وسيط؟",
        questionEn:
          "Why does LLVM split front and back ends with an intermediate representation?",
        optionsAr: [
          "لإبطاء الترجمة عمدًا",
          "كل لغة جديدة تصل لكل المعالجات وكل معالج يستقبل كل اللغات",
          "لإخفاء الأخطاء",
          "لمنع التحسين",
        ],
        optionsEn: [
          "To slow compilation deliberately",
          "Each new language reaches all processors and each processor receives all languages",
          "To hide errors",
          "To prevent optimization",
        ],
        answer: 1,
        explanationAr: "الجمع بدل الضرب: واجهة لكل لغة وخلفية لكل معالج.",
        explanationEn:
          "Addition instead of multiplication: one front per language, one back per processor.",
      },
      {
        questionAr:
          "تطبيق يبدأ فورًا ثم يسرع تدريجيًا أثناء التشغيل. النمط الأرجح؟",
        questionEn:
          "An app starts instantly then gradually speeds up while running. Most likely pattern?",
        optionsAr: [
          "ترجمة مسبقة فقط",
          "تفسير بلا أي ترجمة",
          "ترجمة فورية JIT تراقب الأجزاء الساخنة",
          "تحويل بين لغتين",
        ],
        optionsEn: [
          "Ahead-of-time compilation only",
          "Interpretation with no compilation",
          "JIT compilation watching hot parts",
          "Transpiling between languages",
        ],
        answer: 2,
        explanationAr: "الإحماء التدريجي بصمة JIT.",
        explanationEn: "Gradual warmup is the JIT fingerprint.",
      },
      {
        questionAr: "أي خطأ لا يمكن كشفه عمومًا قبل التنفيذ؟",
        questionEn:
          "Which error generally cannot be detected before execution?",
        optionsAr: [
          "قوس إغلاق مفقود",
          "حرف غير معروف",
          "استدعاء دالة غير معرفة",
          "قسمة على متغير قد يكون صفرًا",
        ],
        optionsEn: [
          "Missing closing parenthesis",
          "Unknown character",
          "Calling an undefined function",
          "Division by a variable that may be zero",
        ],
        answer: 3,
        explanationAr: "قيمة المتغير معلومة تنفيذًا فقط عمومًا.",
        explanationEn: "A variable's value is generally known only at runtime.",
      },
    ],
  },
  {
    slug: "lexical-analysis-tokens-dfa",
    titleAr:
      "التحليل المعجمي (Lexical Analysis): من الحروف إلى الرموز (Tokens) بأتمتة منتهية (Finite Automata)",
    titleEn: "Lexical analysis: from characters to tokens with finite automata",
    summaryAr:
      "المحلل المعجمي (Lexer) أول من يلمس النص: يحوّل سيل الحروف إلى رموز مصنفة ذات قيم ومواضع، متجاوزًا المسافات والتعليقات. نبني محللًا يدويًا كاملًا بلغة Python للغة مصغرة، ونفهم قاعدة أطول تطابق (Maximal Munch)، والفرق بين النمط (Pattern) والرمز (Token) والقيمة المعجمية (Lexeme)، وكيف تتحول التعابير النمطية (Regular Expressions) إلى أتمتة منتهية حتمية (DFA) تعمل بزمن خطي، ولماذا حالات مثل 1..2 وa+++b دروس في تصميم اللغة لا مجرد فضول.",
    summaryEn:
      "The lexer is the first to touch the text: it converts a stream of characters into classified tokens with values and positions, skipping whitespace and comments. We build a complete hand-written lexer in Python for a mini language, understand maximal munch, the difference between pattern, token, and lexeme, how regular expressions become deterministic finite automata running in linear time, and why cases like 1..2 and a+++b are language-design lessons, not mere curiosities.",
    duration: "75 دقيقة",
    source: "https://docs.python.org/3/library/tokenize.html",
    prerequisitesAr: [
      "الدرس السابق: النموذج الذهني للمترجمات.",
      "تعابير نمطية أساسية مفيدة لكن غير مشروطة؛ سنشرح ما نحتاجه منها.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: The compilers mental model.",
      "Basic regular expressions help but are not required; we explain what we need.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "بناء محلل معجمي يدوي ينتج رموزًا بقيم ومواضع وأخطاء واضحة.",
      "تطبيق قاعدة أطول تطابق وحل تعارض الكلمات المفتاحية والمعرفات.",
      "تحويل تعبير نمطي بسيط إلى أتمتة منتهية وتتبع حالاتها على مدخل.",
      "معالجة الأعداد والنصوص والتعليقات وحالات الحواف مثل الهروب ونهاية الملف.",
      "اختيار بين محلل يدوي ومولّد مثل flex بحسب حجم اللغة وصيانتها.",
    ],
    objectivesEn: [
      "Build a hand-written lexer emitting tokens with values, positions, and clear errors.",
      "Apply maximal munch and resolve keyword-versus-identifier conflicts.",
      "Convert a simple regular expression to a finite automaton and trace its states on input.",
      "Handle numbers, strings, comments, and edge cases like escapes and end of file.",
      "Choose between a hand-written lexer and a generator like flex by language size and maintenance.",
    ],
    explanationAr: [
      "ثلاثة مفاهيم يخلط بينها المبتدئ: النمط (Pattern) قاعدة تصف عائلة نصوص مثل «حرف يتبعه حروف أو أرقام»، والقيمة المعجمية (Lexeme) نص فعلي طابق النمط مثل total2، والرمز (Token) الحزمة المرسلة للمحلل النحوي: نوع وقيمة وموضع. المحلل المعجمي يقرأ الحروف ويطابق أطول قيمة ممكنة عند كل موضع، ثم يقرر نوعها: كلمة مفتاحية إن طابقت قائمة محجوزة، وإلا معرفًا.",
      "قاعدة أطول تطابق (Maximal Munch) تحسم أغلب الغموض: >= رمز واحد لا > ثم =، وifx معرف واحد لا كلمة if ثم x. وعند تساوي الطول تفوز الأولوية: الكلمة المفتاحية على المعرف. لكن القاعدة تخلق مفاجآت مصممة: a+++b تُقرأ a++ + b في C لأن الأطول يفوز، و1..2 قد تُقرأ عددًا عشريًا 1. ثم .2 في لغات تسمح بذلك. مصمم اللغة يختار قواعده وهو يعرف هذه الحواف.",
      "خلف الكواليس، كل نمط تعبير نمطي (Regular Expression) يقابله أتمتة منتهية (Finite Automaton): حالات وانتقالات على الحروف. الأتمتة غير الحتمية (NFA) سهلة البناء من التعبير، والحتمية (DFA) سريعة التنفيذ بحالة واحدة وانتقال واحد لكل حرف، أي زمن خطي في طول المدخل بلا تراجع كارثي. مولدات مثل flex تبني DFA من أنماطك؛ والمحللات اليدوية في لغات مثل Go وRust تقلد الفكرة بشيفرة صريحة أسرع تشخيصًا وأسهل تحكمًا.",
      "الموضع جزء من الرمز لا زينة: سطر وعمود بداية كل رمز يجعلان رسائل الخطأ والمصححات وأدوات إعادة التسمية ممكنة. والمحلل الجيد يبلّغ عن الحرف الغريب ويتخطاه مكملًا بدل الانهيار، ويعامل نهاية الملف رمزًا صريحًا (EOF) يبسّط منطق المحلل النحوي. هذه التفاصيل الصغيرة هي الفرق بين لعبة تعليمية وأداة إنتاجية.",
    ],
    explanationEn: [
      "Three concepts beginners confuse: a pattern is a rule describing a family of texts like 'a letter followed by letters or digits'; a lexeme is an actual text matching the pattern, like total2; a token is the package sent to the parser: type, value, and position. The lexer reads characters, matches the longest possible lexeme at each position, then decides its type: a keyword if it matches the reserved list, otherwise an identifier.",
      "Maximal munch settles most ambiguity: >= is one token, not > then =; ifx is one identifier, not keyword if then x. On equal length, priority wins: keyword over identifier. But the rule creates designed surprises: a+++b reads as a++ + b in C because longest wins, and 1..2 may read as float 1. then .2 in languages allowing that. The language designer chooses rules knowing these edges.",
      "Behind the scenes, every regular-expression pattern corresponds to a finite automaton: states and transitions on characters. A nondeterministic automaton (NFA) is easy to build from the expression; a deterministic one (DFA) runs fast with one state and one transition per character, linear time in input length with no catastrophic backtracking. Generators like flex build a DFA from your patterns; hand-written lexers in languages like Go and Rust imitate the idea with explicit code, better diagnostics, and more control.",
      "Position is part of the token, not decoration: each token's starting line and column make error messages, debuggers, and rename tools possible. A good lexer reports a strange character, skips it, and continues instead of crashing, and treats end of file as an explicit EOF token simplifying parser logic. These small details separate a teaching toy from a production tool.",
    ],
    sections: [
      {
        title: {
          ar: "محلل يدوي كامل للغة مصغرة",
          en: "A complete hand-written lexer for a mini language",
        },
        paragraphs: {
          ar: [
            "الهيكل ثابت في كل محلل يدوي: مؤشر يتحرك على النص، دالة تتخطى المسافات والتعليقات، ثم تفرع على الحرف الحالي: حرف يبدأ معرفًا أو كلمة مفتاحية، رقم يبدأ عددًا، علامة اقتباس تبدأ نصًا، وغير ذلك عامل من حرف أو حرفين بأطول تطابق. كل فرع يستهلك حروفه ويرجع رمزًا، والحلقة الرئيسية تجمع حتى EOF.",
            "اكتبه بنفسك مرة واحدة وستقرأ أي محلل إنتاجي بسهولة؛ النمط نفسه في مترجمات حقيقية مع طبقات إضافية: تخزين مؤقت، رموز بلا تخصيص ذاكرة، ومعالجة يونيكود كاملة في المعرفات.",
          ],
          en: [
            "The skeleton is constant in every hand-written lexer: a cursor moving over the text, a function skipping whitespace and comments, then branching on the current character: a letter starts an identifier or keyword, a digit starts a number, a quote starts a string, otherwise an operator of one or two characters by maximal munch. Each branch consumes its characters and returns a token; the main loop collects until EOF.",
            "Write it once yourself and you will read any production lexer easily; the same pattern appears in real compilers with extra layers: buffering, allocation-free tokens, and full Unicode identifiers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "KEYWORDS = {'if','else','while','let','return'}\ndef lex(src):\n    toks, i, n = [], 0, len(src)\n    while i < n:\n        c = src[i]\n        if c.isspace(): i += 1; continue\n        if c.isalpha() or c == '_':\n            j = i\n            while j < n and (src[j].isalnum() or src[j] == '_'): j += 1\n            word = src[i:j]\n            toks.append((word.upper() if word in KEYWORDS else 'IDENT', word))\n            i = j; continue\n        if c.isdigit():\n            j = i\n            while j < n and (src[j].isdigit() or src[j] == '.'): j += 1\n            toks.append(('NUMBER', src[i:j])); i = j; continue\n        two = src[i:i+2]\n        if two in ('==','!=','>=','<=','&&','||'):\n            toks.append((two, two)); i += 2; continue\n        toks.append((c, c)); i += 1\n    toks.append(('EOF',''))\n    return toks\nprint(lex('let total = price * 1.2 if total >= 100'))",
          explanation: {
            ar: "أطول تطابق والكلمات المفتاحية في هيكل واحد.",
            en: "Maximal munch and keywords in one skeleton.",
          },
          expectedOutput:
            "[('LET', 'let'), ('IDENT', 'total'), ('=', '='), ('IDENT', 'price'), ('*', '*'), ('NUMBER', '1.2'), ('IF', 'if'), ('IDENT', 'total'), ('>=', '>='), ('NUMBER', '100'), ('EOF', '')]",
        },
        table: {
          title: {
            ar: "قرار: محلل يدوي أم مولّد؟",
            en: "Decision: hand-written lexer or generator?",
          },
          headers: {
            ar: ["المعيار", "يدوي (Hand-written)", "مولّد flex/re2c"],
            en: ["Criterion", "Hand-written", "Generator flex/re2c"],
          },
          rows: [
            {
              cellsAr: [
                "التشخيصات",
                "تحكم كامل برسائل دقيقة",
                "عامة تحتاج تخصيصًا",
              ],
              cellsEn: [
                "Diagnostics",
                "Full control, precise messages",
                "Generic, needs customization",
              ],
            },
            {
              cellsAr: [
                "سرعة التطوير",
                "أبطأ في الأنماط الكثيرة",
                "أنماط معلنة باختصار",
              ],
              cellsEn: [
                "Development speed",
                "Slower with many patterns",
                "Patterns declared tersely",
              ],
            },
            {
              cellsAr: ["الأداء", "ممتاز بضبط يدوي", "DFA مضغوط سريع"],
              cellsEn: [
                "Performance",
                "Excellent when tuned",
                "Fast compressed DFA",
              ],
            },
            {
              cellsAr: [
                "الصيانة",
                "شيفرة عادية يفهمها الفريق",
                "أداة إضافية في البناء",
              ],
              cellsEn: [
                "Maintenance",
                "Ordinary code the team reads",
                "Extra build tool",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أغلب اللغات الحديثة يدوية المحلل",
            en: "Note: most modern languages hand-write the lexer",
          },
          body: {
            ar: "Go وRust وTypeScript محللاتها يدوية لأجل التشخيصات والسرعة والتحكم في الحالات الخاصة مثل النصوص القالبية.",
            en: "Go, Rust, and TypeScript hand-write lexers for diagnostics, speed, and control of special cases like template strings.",
          },
        },
      },
      {
        title: {
          ar: "من التعبير النمطي إلى الأتمتة",
          en: "From regular expression to automaton",
        },
        paragraphs: {
          ar: [
            "نمط المعرف [A-Za-z_][A-Za-z0-9_]* أتمتة بحالتين: بداية تنتقل بحرف أو شرطة سفلية إلى حالة قبول، والقبول يبقى في نفسه مع كل حرف أو رقم، وأي حرف آخر ينهي الرمز. نمط العدد أطول قليلًا بحالات للجزء الصحيح والنقطة والكسري والأس. تركيب أنماط كل الرموز في DFA واحدة مع أولويات هو بالضبط ما يفعله flex.",
            "الزمن الخطي مضمون لأن كل حرف يسبب انتقالًا واحدًا؛ قارن بمحركات تعابير نمطية متراجعة قد تنفجر زمنيًا على أنماط خبيثة. لهذا تفضل أدوات المترجمات الأتمتة الحتمية، وتستخدم مكتبات مثل RE2 الفكرة نفسها لأمان الأداء.",
          ],
          en: [
            "The identifier pattern [A-Za-z_][A-Za-z0-9_]* is a two-state automaton: start moves on a letter or underscore to an accepting state, which stays in itself on letters or digits, and any other character ends the token. The number pattern is slightly longer with states for integer part, dot, fraction, and exponent. Combining all token patterns into one DFA with priorities is exactly what flex does.",
            "Linear time is guaranteed because each character causes one transition; contrast backtracking regex engines that can explode on evil patterns. That is why compiler tools prefer deterministic automata, and libraries like RE2 use the same idea for performance safety.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# DFA for identifiers: states START, IDENT(accept), DEAD\ndef is_ident(s):\n    state = 'START'\n    for c in s:\n        if state == 'START':\n            state = 'IDENT' if (c.isalpha() or c == '_') else 'DEAD'\n        elif state == 'IDENT':\n            state = 'IDENT' if (c.isalnum() or c == '_') else 'DEAD'\n    return state == 'IDENT'\nfor w in ['total','_x2','2fast','if','a-b']:\n    print(w, is_ident(w))",
          explanation: {
            ar: "حالة واحدة وانتقال لكل حرف: زمن خطي.",
            en: "One state and one transition per character: linear time.",
          },
          expectedOutput:
            "total True\n_x2 True\n2fast False\nif True\na-b False",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الكلمة المفتاحية تُفحص بعد المعرف",
            en: "Tip: check keywords after scanning the identifier",
          },
          body: {
            ar: "امسح أطول معرف أولًا ثم قارنه بقائمة الكلمات؛ هكذا يبقى ifx معرفًا وif كلمة مفتاحية دون حالات خاصة.",
            en: "Scan the longest identifier first, then compare with the keyword list; ifx stays an identifier and if a keyword with no special cases.",
          },
        },
      },
      {
        title: {
          ar: "حواف تصميم: أعداد ونصوص وتعليقات",
          en: "Design edges: numbers, strings, comments",
        },
        paragraphs: {
          ar: [
            "الأعداد تخفي قرارات: هل 1. عدد؟ هل .5؟ ماذا عن 0xFF سداسي عشري و1_000_000 بفواصل و1e-3 بأس؟ كل إجابة حالة في الأتمتة واختبار يجب كتابته. النصوص أصعب: هروب وعلامات اقتباس داخلية، نصوص متعددة الأسطر، واستيفاء قالب يعيد المحلل إلى وضع الشيفرة داخل النص، وهو ما يسمى أوضاع المحلل (Lexer Modes).",
            "التعليقات قرار لغوي أيضًا: هل تتداخل تعليقات الكتلة كما في Rust؟ هل التعليق التوثيقي رمز يصل لأدوات التوثيق؟ المحلل يرمي التعليقات عادة، لكن أدوات التنسيق وإعادة الهيكلة تحتاجها، فتُحفظ أحيانًا كرموز تافهة (Trivia) ملحقة بالرمز التالي كما في Roslyn وSwift.",
          ],
          en: [
            "Numbers hide decisions: is 1. a number? .5? What about hex 0xFF, separators 1_000_000, exponent 1e-3? Each answer is a state in the automaton and a test to write. Strings are harder: escapes and inner quotes, multiline strings, and template interpolation returning the lexer to code mode inside a string, called lexer modes.",
            "Comments are a language decision too: do block comments nest as in Rust? Is a doc comment a token reaching documentation tools? Lexers usually discard comments, but formatters and refactoring tools need them, so they are sometimes kept as trivia attached to the next token, as in Roslyn and Swift.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Edge cases every lexer test suite should pin down\ncases = ['1.', '.5', '0xFF', '1_000', '1e-3', 'a+++b', '1..2', 'ifx', '>=']\nfor c in cases:\n    print(f'{c:10s} -> decide and test this in your language')",
          explanation: {
            ar: "كل حالة حافة قرار تصميم موثق باختبار.",
            en: "Every edge case is a design decision pinned by a test.",
          },
          expectedOutput: "1.         -> decide and test this in your language\n.5         -> decide and test this in your language\n0xFF       -> decide and test this in your language\n1_000      -> decide and test this in your language\n1e-3       -> decide and test this in your language\na+++b      -> decide and test this in your language\n1..2       -> decide and test this in your language\nifx        -> decide and test this in your language\n>=         -> decide and test this in your language",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تستخدم split لتقطيع الشيفرة",
            en: "Warning: never split code with split()",
          },
          body: {
            ar: "تقسيم النص على المسافات ينهار أمام a+b والنصوص والتعليقات؛ المحلل الحقيقي يمشي حرفًا حرفًا بحالات صريحة.",
            en: "Splitting on whitespace collapses on a+b, strings, and comments; a real lexer walks character by character with explicit states.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان المواضع في الرموز",
          en: "Forgetting token positions",
        },
        body: {
          ar: "رمز بلا سطر وعمود يجعل كل رسالة خطأ لاحقة عمياء؛ احفظ الموضع من أول يوم.",
          en: "A token without line and column blinds every later error message; store position from day one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "معالجة الكلمات المفتاحية قبل أطول تطابق",
          en: "Checking keywords before maximal munch",
        },
        body: {
          ar: "فحص البادئة يجعل letter تبدأ بكلمة let؛ امسح المعرف كاملًا أولًا.",
          en: "Prefix checking makes letter start with keyword let; scan the full identifier first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الانهيار عند أول حرف غريب",
          en: "Crashing on the first strange character",
        },
        body: {
          ar: "بلّغ وتخطَّ واكمل؛ المستخدم يريد كل أخطائه دفعة واحدة لا واحدًا في كل تشغيل.",
          en: "Report, skip, continue; users want all their errors at once, not one per run.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أضف النصوص والتعليقات",
          en: "Add strings and comments",
        },
        prompt: {
          ar: "وسّع محلل الدرس ليدعم نصوصًا بعلامات اقتباس مزدوجة مع هروب، وتعليقات سطر تبدأ بـ//، وموضع سطر وعمود لكل رمز.",
          en: "Extend the lesson lexer to support double-quoted strings with escapes, // line comments, and line/column position per token.",
        },
        requirements: {
          ar: [
            "اختبارات: نص فيه هروب، تعليق في نهاية سطر، خطأ حرف غريب مع موضعه.",
            "رمز EOF بموضع نهاية الملف.",
          ],
          en: [
            "Tests: string with escape, trailing comment, strange character error with position.",
            "EOF token with end-of-file position.",
          ],
        },
        hint: {
          ar: "تتبع السطر والعمود مع كل حرف تستهلكه، والأسطر الجديدة تعيد العمود لصفر.",
          en: "Track line and column with every consumed character; newlines reset the column.",
        },
        solution: {
          language: "python",
          code: "def lex2(src):\n    toks=[]; i=0; line=1; col=1; n=len(src)\n    def adv(k=1):\n        nonlocal i,line,col\n        for _ in range(k):\n            if src[i]=='\\n': line+=1; col=1\n            else: col+=1\n            i+=1\n    while i<n:\n        c=src[i]\n        if c.isspace(): adv(); continue\n        if src.startswith('//',i):\n            while i<n and src[i]!='\\n': adv()\n            continue\n        start=(line,col)\n        if c=='\"':\n            adv(); buf=[]\n            while i<n and src[i]!='\"':\n                if src[i]=='\\\\': adv(); buf.append(src[i]); adv()\n                else: buf.append(src[i]); adv()\n            adv(); toks.append(('STRING',''.join(buf),start)); continue\n        if c.isalpha() or c=='_':\n            j=i\n            while j<n and (src[j].isalnum() or src[j]=='_'): j+=1\n            w=src[i:j]; adv(j-i); toks.append(('IDENT',w,start)); continue\n        adv(); toks.append((c,c,start))\n    toks.append(('EOF','',(line,col)))\n    return toks\nprint(lex2('x = \"hi\" // note\\ny'))",
          explanation: {
            ar: "الهروب يستهلك الحرف التالي حرفيًا والتعليق يختفي مع بقاء المواضع صحيحة.",
            en: "Escapes consume the next character literally; the comment vanishes while positions stay correct.",
          },
        },
      },
      {
        title: {
          ar: "ارسم أتمتة عدد عشري",
          en: "Draw a float automaton",
        },
        prompt: {
          ar: "صمم حالات أتمتة لعدد عشري يقبل 12 و12.5 و12e3 و12.5e-2 ويرفض 12. وe3 و12e، واكتب دالة تحقق واختباراتها.",
          en: "Design automaton states for a float accepting 12, 12.5, 12e3, 12.5e-2 and rejecting 12., e3, 12e; write a validator and its tests.",
        },
        requirements: {
          ar: [
            "قائمة حالات وانتقالات وحالات قبول.",
            "اختبارات قبول ورفض لكل حالة حافة.",
          ],
          en: [
            "State list, transitions, and accepting states.",
            "Accept/reject tests for every edge.",
          ],
        },
        hint: {
          ar: "حالات: صحيح، نقطة، كسري، أس، إشارة أس، أرقام أس.",
          en: "States: integer, dot, fraction, exponent, exponent sign, exponent digits.",
        },
        solution: {
          language: "python",
          code: "import re\npat = re.compile(r'^\\d+(\\.\\d+)?([eE][+-]?\\d+)?$')\nfor s in ['12','12.5','12e3','12.5e-2','12.','e3','12e']:\n    print(s, bool(pat.match(s)))",
          explanation: {
            ar: "التعبير النمطي والأتمتة وجهان لقاعدة واحدة.",
            en: "The regular expression and the automaton are two faces of one rule.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرمز نوع وقيمة وموضع؛ النمط قاعدة والقيمة المعجمية نص مطابق.",
      "أطول تطابق يحسم العوامل والمعرفات، والأولوية تحسم الكلمات المفتاحية.",
      "كل نمط أتمتة منتهية؛ الحتمية تعطي زمنًا خطيًا بلا تراجع.",
      "الأعداد والنصوص والتعليقات قرارات تصميم لغة تظهر كحالات واختبارات.",
      "المحلل الجيد يبلّغ ويكمل ويختم برمز EOF صريح.",
    ],
    takeawaysEn: [
      "A token is type, value, position; a pattern is a rule, a lexeme matching text.",
      "Maximal munch settles operators and identifiers; priority settles keywords.",
      "Every pattern is a finite automaton; determinism gives linear time without backtracking.",
      "Numbers, strings, and comments are language-design decisions surfacing as states and tests.",
      "A good lexer reports, continues, and ends with an explicit EOF token.",
    ],
    glossary: [
      {
        term: "المحلل المعجمي (Lexer)",
        definition: {
          ar: "يحوّل الحروف إلى رموز مصنفة بمواضع.",
          en: "Converts characters to classified tokens with positions.",
        },
      },
      {
        term: "الرمز (Token)",
        definition: {
          ar: "حزمة نوع وقيمة وموضع تصل للمحلل النحوي.",
          en: "A type-value-position package reaching the parser.",
        },
      },
      {
        term: "القيمة المعجمية (Lexeme)",
        definition: {
          ar: "النص الفعلي المطابق لنمط رمز.",
          en: "The actual text matching a token pattern.",
        },
      },
      {
        term: "أطول تطابق (Maximal Munch)",
        definition: {
          ar: "اختيار أطول قيمة معجمية عند كل موضع.",
          en: "Choosing the longest lexeme at each position.",
        },
      },
      {
        term: "الأتمتة الحتمية (DFA)",
        definition: {
          ar: "حالات وانتقال واحد لكل حرف وزمن خطي.",
          en: "States with one transition per character and linear time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Maximal munch in action\nsrc = 'a>=b ifx if a+++b'\nprint('source:', src)\nprint('>= is one token, ifx one identifier, if a keyword')\nprint('a+++b -> a ++ + b  (longest match wins in C-like rules)')",
    quiz: [
      {
        questionAr: "كيف يُقطّع ifx = 1 معجميًا؟",
        questionEn: "How is ifx = 1 lexed?",
        optionsAr: [
          "كلمة if ثم معرف x ثم يساوي ثم عدد",
          "معرف ifx ثم يساوي ثم عدد",
          "خطأ معجمي",
          "نص واحد",
        ],
        optionsEn: [
          "Keyword if, identifier x, equals, number",
          "Identifier ifx, equals, number",
          "Lexical error",
          "One string",
        ],
        answer: 1,
        explanationAr: "أطول تطابق يجعل ifx معرفًا واحدًا.",
        explanationEn: "Maximal munch makes ifx one identifier.",
      },
      {
        questionAr: "لماذا يفضل المترجم أتمتة حتمية على محرك تعابير متراجع؟",
        questionEn:
          "Why does a compiler prefer a deterministic automaton over a backtracking regex engine?",
        optionsAr: [
          "لأنها أقصر شيفرة دائمًا",
          "لأنها تفهم الأنواع",
          "زمن خطي مضمون بلا انفجار تراجعي",
          "لأنها تولد شيفرة آلة",
        ],
        optionsEn: [
          "Always shorter code",
          "It understands types",
          "Guaranteed linear time with no backtracking explosion",
          "It generates machine code",
        ],
        answer: 2,
        explanationAr: "انتقال واحد لكل حرف يعني زمنًا خطيًا.",
        explanationEn: "One transition per character means linear time.",
      },
      {
        questionAr: "رمز بلا موضع سطر وعمود يضر أساسًا بـ:",
        questionEn: "A token without line and column mainly harms:",
        optionsAr: [
          "سرعة التنفيذ",
          "حجم الملف التنفيذي",
          "توزيع السجلات",
          "رسائل الخطأ والمصححات وأدوات التحرير",
        ],
        optionsEn: [
          "Execution speed",
          "Executable size",
          "Register allocation",
          "Error messages, debuggers, and editor tools",
        ],
        answer: 3,
        explanationAr: "الموضع أساس كل تشخيص لاحق.",
        explanationEn: "Position underpins every later diagnostic.",
      },
      {
        questionAr: "في a+++b بقواعد شبيهة بـC النتيجة:",
        questionEn: "In a+++b under C-like rules the result is:",
        optionsAr: [
          "a++ + b بأطول تطابق",
          "a + ++b دائمًا",
          "خطأ معجمي حتمًا",
          "أربعة عوامل منفصلة",
        ],
        optionsEn: [
          "a++ + b by maximal munch",
          "Always a + ++b",
          "Necessarily a lexical error",
          "Four separate operators",
        ],
        answer: 0,
        explanationAr: "الأطول عند كل موضع يفوز.",
        explanationEn: "Longest at each position wins.",
      },
    ],
  },
  {
    slug: "grammars-cfg-ambiguity",
    titleAr:
      "القواعد النحوية (Grammars): قواعد حرة السياق (Context-Free Grammars) والغموض (Ambiguity) والأسبقية",
    titleEn: "Grammars: context-free grammars, ambiguity, and precedence",
    summaryAr:
      "قبل كتابة محلل نحوي نحتاج لغة لوصف بنية اللغة نفسها: القواعد حرة السياق (CFG) بصيغة BNF وEBNF، برموز طرفية وغير طرفية وقواعد إنتاج واشتقاقات وأشجار تحليل. نعالج الغموض (Ambiguity) الشهير في a - b - c وif-else المتداخلة، ونفرّق شجرة التحليل (Parse Tree) عن شجرة النحو المجردة (AST)، ونتعلم كيف تعبّر الأسبقية (Precedence) والترابطية (Associativity) عن نية المصمم، ولماذا بعض قواعد اللغات الحقيقية ليست حرة السياق أصلًا.",
    summaryEn:
      "Before writing a parser we need a language to describe the language's structure: context-free grammars in BNF and EBNF, with terminals, nonterminals, productions, derivations, and parse trees. We treat the famous ambiguity of a - b - c and nested if-else, distinguish parse tree from abstract syntax tree, learn how precedence and associativity express designer intent, and why some real language rules are not context-free at all.",
    duration: "70 دقيقة",
    source: "https://web.stanford.edu/class/cs143/",
    prerequisitesAr: [
      "الدرس السابق: التحليل المعجمي.",
      "لا خلفية نظرية مشروطة؛ سنبني الرموز من أمثلة تعبيرات تعرفها.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Lexical analysis.",
      "No theory background required; we build notation from expressions you know.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "قراءة وكتابة قواعد BNF وEBNF للغة مصغرة وتسمية أجزائها.",
      "اشتقاق جملة من قاعدة ورسم شجرة تحليلها خطوة بخطوة.",
      "كشف الغموض بإيجاد اشتقاقين مختلفين للجملة نفسها وإصلاحه.",
      "تمثيل الأسبقية والترابطية في بنية القاعدة نفسها.",
      "التمييز بين شجرة التحليل وشجرة النحو المجردة وما يبقى في كل منهما.",
    ],
    objectivesEn: [
      "Read and write BNF and EBNF grammars for a mini language and name their parts.",
      "Derive a sentence from a grammar and draw its parse tree step by step.",
      "Detect ambiguity by finding two different derivations of one sentence and fix it.",
      "Encode precedence and associativity in the grammar structure itself.",
      "Distinguish parse tree from abstract syntax tree and what survives in each.",
    ],
    explanationAr: [
      "القاعدة حرة السياق (Context-Free Grammar) أربعة أشياء: رموز طرفية (Terminals) هي رموز المحلل المعجمي الفعلية مثل + وعدد ومعرف، ورموز غير طرفية (Nonterminals) أسماء بنى مثل تعبير وجملة، وقواعد إنتاج (Productions) تقول كيف يتفكك كل غير طرفي، ورمز بداية. سميت حرة السياق لأن قاعدة تفكيك غير الطرفي لا تعتمد على ما حوله؛ هذا القيد بالذات يجعل التحليل الفعال ممكنًا.",
      "الاشتقاق (Derivation) تطبيق القواعد من رمز البداية حتى جملة طرفية كاملة، وشجرة التحليل (Parse Tree) رسم ذلك التاريخ. الغموض (Ambiguity) أن توجد للجملة شجرتا تحليل مختلفتا المعنى: 1 - 2 - 3 هل هي (1-2)-3 أم 1-(2-3)؟ القاعدة الغامضة لا تخبر المحلل أيهما، فيختار بحسب خوارزميته لا نيتك. الحل إعادة هيكلة القاعدة بطبقات أسبقية وتكرار يساري يجسد الترابطية اليسرى.",
      "مشكلة else المتداخلة (Dangling Else) أشهر غموض في الجمل: في if a if b s1 else s2 لأي if تعود else؟ كل اللغات تقريبًا تجيب: لأقرب if غير مكتملة. بعض اللغات تحسمها بالتصميم: Python بالمسافة البادئة، وGo وRust بإلزام الأقواس المعقوفة، فتختفي المشكلة من القاعدة أصلًا. درس تصميم: أفضل غموض ما لم تسمح به اللغة.",
      "شجرة التحليل تحتفظ بكل شيء: أقواس وفواصل وكلمات مفتاحية وعقد وسيطة لكل قاعدة. شجرة النحو المجردة (AST) ترمي ما لا معنى له بعد التحليل وتبقي البنية الدلالية: عامل وطرفاه، نداء ووسائطه. المحلل النحوي يبني AST مباشرة عادة دون شجرة تحليل كاملة، لكن فهم الفرق يشرح لماذا تختفي الأقواس وتبقى الأسبقية محفوظة في الشكل.",
    ],
    explanationEn: [
      "A context-free grammar is four things: terminals, the lexer's actual tokens like + and number and identifier; nonterminals, names of structures like expression and statement; productions saying how each nonterminal expands; and a start symbol. It is context-free because a nonterminal's expansion rule does not depend on its surroundings; exactly this restriction makes efficient parsing possible.",
      "A derivation applies productions from the start symbol to a complete terminal sentence; the parse tree draws that history. Ambiguity means one sentence has two parse trees with different meanings: is 1 - 2 - 3 equal to (1-2)-3 or 1-(2-3)? An ambiguous grammar does not tell the parser which, so it chooses by algorithm, not your intent. The fix restructures the grammar with precedence layers and left recursion embodying left associativity.",
      "The dangling else is the most famous statement ambiguity: in if a if b s1 else s2, which if owns the else? Nearly all languages answer: the nearest incomplete if. Some settle it by design: Python with indentation, Go and Rust by requiring braces, so the problem vanishes from the grammar entirely. A design lesson: the best ambiguity is one the language never allows.",
      "The parse tree keeps everything: parentheses, commas, keywords, intermediate nodes per production. The abstract syntax tree discards what no longer means anything after parsing, keeping semantic structure: an operator and its operands, a call and its arguments. Parsers usually build the AST directly without a full parse tree, but understanding the difference explains why parentheses vanish while precedence survives in the shape.",
    ],
    sections: [
      {
        title: {
          ar: "قاعدة تعبيرات بطبقات أسبقية",
          en: "An expression grammar with precedence layers",
        },
        paragraphs: {
          ar: [
            "القاعدة الساذجة expr → expr + expr | expr * expr | number غامضة. الإصلاح طبقات: تعبير للجمع والطرح، حد للضرب والقسمة، عامل للأس والأقواس والذرات. كل طبقة تستدعي الأعلى أسبقية منها، فلا يستطيع الجمع أن يسرق طرف ضرب. والتكرار اليساري في كل طبقة يجعل a - b - c ترابطية يسرى.",
            "EBNF يختصر: الأقواس المعقوفة للتكرار والمربعة للاختياري والخط للبدائل، فتصبح القاعدة مقروءة كمواصفة لغة حقيقية. مواصفات لغات مثل Go وRust منشورة بصيغ قريبة، وقراءتها مهارة مهنية مباشرة.",
          ],
          en: [
            "The naive grammar expr → expr + expr | expr * expr | number is ambiguous. The fix is layers: expression for addition and subtraction, term for multiplication and division, factor for power, parentheses, and atoms. Each layer calls the tighter-binding one, so addition cannot steal a multiplication operand. Left recursion in each layer makes a - b - c left-associative.",
            "EBNF abbreviates: braces for repetition, brackets for optional, bar for alternatives, making the grammar readable like a real language specification. Specifications of languages like Go and Rust are published in similar forms, and reading them is a direct professional skill.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "expr   := term { ('+' | '-') term }        # lowest precedence\nterm   := factor { ('*' | '/') factor }\nfactor := unary [ '^' factor ]             # right-associative power\nunary  := '-' unary | atom\natom   := NUMBER | IDENT | '(' expr ')'\n# 1 + 2 * 3  parses as  1 + (2 * 3)  by layering alone",
          explanation: {
            ar: "الطبقات تجسد الأسبقية في بنية القاعدة.",
            en: "Layers embody precedence in the grammar's structure.",
          },
          expectedOutput: "expr   := term { ('+' | '-') term }",
        },
        table: {
          title: {
            ar: "قرار: كيف تحسم غموضًا؟",
            en: "Decision: how do you settle an ambiguity?",
          },
          headers: {
            ar: ["الغموض", "الحل بالقاعدة", "الحل بالتصميم"],
            en: ["Ambiguity", "Grammar fix", "Design fix"],
          },
          rows: [
            {
              cellsAr: [
                "أسبقية عوامل",
                "طبقات تعبير/حد/عامل",
                "أقواس إلزامية نادرًا",
              ],
              cellsEn: [
                "Operator precedence",
                "Expression/term/factor layers",
                "Mandatory parentheses, rarely",
              ],
            },
            {
              cellsAr: ["ترابطية الطرح", "تكرار يساري", "—"],
              cellsEn: ["Subtraction associativity", "Left recursion", "—"],
            },
            {
              cellsAr: [
                "else متداخلة",
                "قاعدة أقرب if",
                "أقواس أو مسافة بادئة",
              ],
              cellsEn: [
                "Dangling else",
                "Nearest-if rule",
                "Braces or indentation",
              ],
            },
            {
              cellsAr: ["أس متسلسل", "تكرار يميني", "دالة أس صريحة"],
              cellsEn: [
                "Chained power",
                "Right recursion",
                "Explicit power function",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الغموض خاصية قاعدة لا لغة بالضرورة",
            en: "Note: ambiguity is a grammar property, not always a language one",
          },
          body: {
            ar: "لغة واحدة قد توصف بقاعدة غامضة وأخرى مكافئة غير غامضة؛ إعادة الهيكلة تغير القاعدة لا اللغة.",
            en: "One language may be described by an ambiguous grammar and an equivalent unambiguous one; restructuring changes the grammar, not the language.",
          },
        },
      },
      {
        title: {
          ar: "اشتقاق وشجرة: 1 + 2 * 3",
          en: "Derivation and tree: 1 + 2 * 3",
        },
        paragraphs: {
          ar: [
            "اشتق أيسر: expr ثم expr + term ثم term + term ثم factor + term ثم 1 + term ثم 1 + factor * factor ثم 1 + 2 * 3. الشجرة تجعل الضرب أعمق من الجمع، والعمق يعني التنفيذ أولًا عند التقييم من الأسفل. كل محلل نحوي، يدويًا كان أو مولدًا، يبني هذه الشجرة ضمنيًا أو صراحة.",
            "قارن بشجرة AST: عقدة جمع طرفاها 1 وعقدة ضرب طرفاها 2 و3. اختفت عقد expr وterm وfactor الوسيطة والأقواس، وبقي المعنى كاملًا. هذا الاختصار ما ستبرمجه في الدرس التالي.",
          ],
          en: [
            "Leftmost derivation: expr, then expr + term, term + term, factor + term, 1 + term, 1 + factor * factor, then 1 + 2 * 3. The tree puts multiplication deeper than addition, and depth means evaluated first bottom-up. Every parser, hand-written or generated, builds this tree implicitly or explicitly.",
            "Compare the AST: an addition node with operands 1 and a multiplication node with operands 2 and 3. Intermediate expr, term, factor nodes and parentheses vanished; meaning stayed whole. This compression is what you will program next lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# AST as nested tuples: depth = evaluation order\nast = ('+', 1, ('*', 2, 3))\ndef ev(node):\n    if isinstance(node, int): return node\n    op, a, b = node\n    return ev(a) + ev(b) if op == '+' else ev(a) * ev(b)\nprint(ast, '=', ev(ast))\nprint('wrong tree would give:', (1 + 2) * 3)",
          explanation: {
            ar: "عمق العقدة ترتيب حسابها.",
            en: "Node depth is computation order.",
          },
          expectedOutput: "('+', 1, ('*', 2, 3)) = 7\nwrong tree would give: 9",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم الشجرة قبل كتابة المحلل",
            en: "Tip: draw the tree before writing the parser",
          },
          body: {
            ar: "أغلب أخطاء الأسبقية تُرى في رسم شجرة واحدة على ورقة قبل أي شيفرة.",
            en: "Most precedence bugs are visible in one hand-drawn tree before any code.",
          },
        },
      },
      {
        title: {
          ar: "حدود القواعد حرة السياق",
          en: "Limits of context-free grammars",
        },
        paragraphs: {
          ar: [
            "بعض قواعد اللغات الحقيقية ليست حرة السياق: «كل متغير يُعرّف قبل استعماله» و«عدد وسائط النداء يطابق تعريف الدالة» و«نوعا طرفي الجمع متوافقان» كلها تعتمد على سياق بعيد. لهذا توجد مرحلة دلالية أصلًا: القاعدة تحكم الشكل، والدلالي يحكم المعنى والسياق. حتى C فيها غموض شهير يحتاج جدول رموز أثناء التحليل: هل T * x; إعلان مؤشر أم ضرب؟ بحسب هل T نوع معرف.",
            "معرفة هذا الحد تمنع محاولة حشر كل شيء في القاعدة؛ صمم قاعدة نظيفة للشكل واترك المعنى لمرحلته، كما تفعل اللغات الحديثة كلها تقريبًا.",
          ],
          en: [
            "Some real language rules are not context-free: 'every variable is defined before use', 'call argument count matches the function definition', 'addition operand types are compatible' all depend on distant context. That is why a semantic stage exists: the grammar governs shape, semantics governs meaning and context. Even C has a famous ambiguity needing a symbol table during parsing: is T * x; a pointer declaration or multiplication? It depends on whether T is a defined type.",
            "Knowing this limit prevents stuffing everything into the grammar; design a clean grammar for shape and leave meaning to its stage, as nearly all modern languages do.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Shape vs meaning: both parse, only one is meaningful\nprograms = ['x = y + 1   # y undefined: semantic error',\n            'f(1, 2)     # f takes 3 args: semantic error',\n            'x = \"a\" - 1 # type mismatch: semantic error']\nfor p in programs: print(p)",
          explanation: {
            ar: "الشكل سليم والمعنى مرفوض في الحالات كلها.",
            en: "Shape fine, meaning rejected in every case.",
          },
          expectedOutput: "x = y + 1   # y undefined: semantic error\nf(1, 2)     # f takes 3 args: semantic error\nx = \"a\" - 1 # type mismatch: semantic error",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قاعدة تقبل كل شيء لا تعني لغة صحيحة",
            en: "Warning: a grammar accepting everything is not a correct language",
          },
          body: {
            ar: "التحليل النحوي الناجح بداية الحكم لا نهايته؛ المعنى يُفحص بعده.",
            en: "Successful parsing is the start of judgment, not the end; meaning is checked after.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قاعدة غامضة ومحلل يختار صامتًا",
          en: "Ambiguous grammar, silently choosing parser",
        },
        body: {
          ar: "المحلل سيختار شجرة ما؛ إن لم تحسم القاعدة اخترتَ بالصدفة لا بالتصميم.",
          en: "The parser will pick some tree; if the grammar does not settle it, you chose by accident, not design.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خلط شجرة التحليل بـAST",
          en: "Confusing parse tree with AST",
        },
        body: {
          ar: "بناء عقد لكل قاعدة إنتاج يثقل كل مرحلة لاحقة؛ اختصر إلى المعنى.",
          en: "Building a node per production burdens every later stage; compress to meaning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حشر فحوص المعنى في القاعدة",
          en: "Stuffing meaning checks into the grammar",
        },
        body: {
          ar: "أنواع وتعريفات ووسائط مكانها الدلالي؛ القاعدة للشكل فقط.",
          en: "Types, definitions, and arguments belong to semantics; the grammar is for shape only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اكتب قاعدة جمل مصغرة",
          en: "Write a mini statement grammar",
        },
        prompt: {
          ar: "اكتب EBNF للغة فيها إسناد وشرط if-else وحلقة while وكتلة أقواس ونداء دالة، مع حسم else المتداخلة بالأقواس الإلزامية.",
          en: "Write EBNF for a language with assignment, if-else, while loop, brace blocks, and function calls, settling dangling else with mandatory braces.",
        },
        requirements: {
          ar: [
            "قواعد للبرنامج والجملة والتعبير بطبقات أسبقية.",
            "مثال جملة مشتقة من قاعدتك.",
          ],
          en: [
            "Productions for program, statement, and layered expression.",
            "One example sentence derived from your grammar.",
          ],
        },
        hint: {
          ar: "ابدأ من program := { statement } وفكك كل جملة.",
          en: "Start from program := { statement } and expand each statement.",
        },
        solution: {
          language: "text",
          code: "program := { statement }\nstatement := 'let' IDENT '=' expr ';'\n           | 'if' '(' expr ')' block [ 'else' block ]\n           | 'while' '(' expr ')' block\n           | IDENT '(' [ expr { ',' expr } ] ')' ';'\nblock := '{' { statement } '}'\nexpr := term { ('+'|'-') term }\nterm := factor { ('*'|'/') factor }\nfactor := NUMBER | IDENT | '(' expr ')'",
          explanation: {
            ar: "الأقواس الإلزامية حول كتل if وelse تحسم التداخل بنيويًا.",
            en: "Mandatory braces around if and else blocks settle nesting structurally.",
          },
        },
      },
      {
        title: {
          ar: "أثبت الغموض وأصلحه",
          en: "Prove ambiguity and fix it",
        },
        prompt: {
          ar: "للقاعدة expr → expr - expr | number أظهر اشتقاقين مختلفين لـ8 - 4 - 2 بقيمتين مختلفتين، ثم أصلح القاعدة لتفرض الترابطية اليسرى.",
          en: "For expr → expr - expr | number show two derivations of 8 - 4 - 2 with different values, then fix the grammar to force left associativity.",
        },
        requirements: {
          ar: [
            "شجرتان أو اشتقاقان وقيمتاهما.",
            "قاعدة مصلحة بطبقة وتكرار يساري.",
          ],
          en: [
            "Two trees or derivations and their values.",
            "Fixed grammar with a layer and left recursion.",
          ],
        },
        hint: {
          ar: "(8-4)-2=2 بينما 8-(4-2)=6.",
          en: "(8-4)-2=2 while 8-(4-2)=6.",
        },
        solution: {
          language: "python",
          code: "print('(8-4)-2 =', (8-4)-2)\nprint('8-(4-2) =', 8-(4-2))\nprint('fixed: expr := expr - term | term   # left recursion')",
          explanation: {
            ar: "قيمتان مختلفتان لجملة واحدة تعريف الغموض عمليًا.",
            en: "Two values for one sentence is ambiguity defined operationally.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القاعدة حرة السياق: طرفيات وغير طرفيات وإنتاجات وبداية.",
      "الغموض شجرتا معنى لجملة واحدة ويُصلح بإعادة الهيكلة.",
      "طبقات الأسبقية والتكرار اليساري يجسدان نية المصمم.",
      "else المتداخلة تُحسم بقاعدة أو بتصميم يمنعها.",
      "AST اختصار شجرة التحليل إلى المعنى فقط.",
    ],
    takeawaysEn: [
      "A CFG: terminals, nonterminals, productions, and a start symbol.",
      "Ambiguity is two meaning trees for one sentence, fixed by restructuring.",
      "Precedence layers and left recursion embody designer intent.",
      "Dangling else is settled by rule or by design preventing it.",
      "The AST compresses the parse tree to meaning only.",
    ],
    glossary: [
      {
        term: "القاعدة حرة السياق (CFG)",
        definition: {
          ar: "قواعد تفكيك غير طرفيات بلا اعتماد على السياق.",
          en: "Nonterminal expansion rules independent of context.",
        },
      },
      {
        term: "الاشتقاق (Derivation)",
        definition: {
          ar: "تطبيق الإنتاجات من البداية حتى جملة طرفية.",
          en: "Applying productions from start to a terminal sentence.",
        },
      },
      {
        term: "الغموض (Ambiguity)",
        definition: {
          ar: "شجرتا تحليل مختلفتا المعنى لجملة واحدة.",
          en: "Two parse trees with different meanings for one sentence.",
        },
      },
      {
        term: "الأسبقية (Precedence)",
        definition: {
          ar: "قوة ربط عامل مقارنة بغيره.",
          en: "How tightly an operator binds versus others.",
        },
      },
      {
        term: "شجرة النحو المجردة (AST)",
        definition: {
          ar: "بنية المعنى بعد رمي زوائد الشكل.",
          en: "Meaning structure after discarding shape extras.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Ambiguity has numeric consequences\nprint('left assoc:  (8-4)-2 =', (8-4)-2)\nprint('right assoc: 8-(4-2) =', 8-(4-2))\nprint('grammar must choose; silence is a bug')",
    quiz: [
      {
        questionAr: "قاعدة تعطي 1 - 2 - 3 قيمتين مختلفتين بحسب الشجرة. وصفها:",
        questionEn:
          "A grammar giving 1 - 2 - 3 two values depending on the tree is:",
        optionsAr: [
          "حرة سياق مثالية",
          "معجمية",
          "غامضة وتحتاج إعادة هيكلة",
          "دلالية",
        ],
        optionsEn: [
          "Perfectly context-free",
          "Lexical",
          "Ambiguous and needs restructuring",
          "Semantic",
        ],
        answer: 2,
        explanationAr: "شجرتا معنى لجملة واحدة هو الغموض.",
        explanationEn: "Two meaning trees for one sentence is ambiguity.",
      },
      {
        questionAr: "كيف تجسد القاعدة أسبقية الضرب على الجمع؟",
        questionEn:
          "How does a grammar encode multiplication binding tighter than addition?",
        optionsAr: [
          "ترتيب كتابة القواعد أبجديًا",
          "تعليق في المواصفة",
          "أسماء متغيرات أطول",
          "طبقة حد للضرب تستدعيها طبقة التعبير",
        ],
        optionsEn: [
          "Alphabetical order of productions",
          "A comment in the specification",
          "Longer variable names",
          "A term layer for multiplication called by the expression layer",
        ],
        answer: 3,
        explanationAr: "الطبقات تجعل الضرب أعمق في الشجرة.",
        explanationEn: "Layers put multiplication deeper in the tree.",
      },
      {
        questionAr: "في if a if b s1 else s2 الحل الشائع:",
        questionEn: "In if a if b s1 else s2 the common resolution:",
        optionsAr: [
          "else لأقرب if غير مكتملة",
          "else لأبعد if",
          "خطأ دائمًا",
          "else للاثنتين",
        ],
        optionsEn: [
          "Else belongs to the nearest incomplete if",
          "Else belongs to the farthest if",
          "Always an error",
          "Else belongs to both",
        ],
        answer: 0,
        explanationAr: "قاعدة أقرب if هي المعيار شبه العالمي.",
        explanationEn: "Nearest-if is the near-universal rule.",
      },
      {
        questionAr: "أي قاعدة ليست حرة السياق عمليًا؟",
        questionEn: "Which rule is practically not context-free?",
        optionsAr: [
          "الأقواس متوازنة",
          "كل متغير معرف قبل استعماله",
          "الجمع بين حدين",
          "كتلة بين قوسين معقوفين",
        ],
        optionsEn: [
          "Balanced parentheses",
          "Every variable defined before use",
          "Addition of two terms",
          "A block between braces",
        ],
        answer: 1,
        explanationAr: "التعريف قبل الاستعمال يعتمد على سياق بعيد.",
        explanationEn: "Definition before use depends on distant context.",
      },
    ],
  },
  {
    slug: "recursive-descent-pratt-parsing",
    titleAr:
      "التحليل بالانحدار التكراري (Recursive Descent) وتحليل برات (Pratt Parsing): بناء محلل نحوي بيدك",
    titleEn: "Recursive descent and Pratt parsing: building a parser by hand",
    summaryAr:
      "نحوّل قاعدة الدرس السابق إلى محلل نحوي (Parser) يعمل: الانحدار التكراري (Recursive Descent) دالة لكل غير طرفي تقرأ الرموز وتبني شجرة نحو مجردة، مع معالجة التكرار اليساري بتحويله إلى حلقات، ورسائل خطأ بمواضع. ثم تحليل برات (Pratt Parsing) الذي يعالج العوامل بجدول قوى ربط (Binding Powers) فيختصر طبقات الأسبقية كلها في دالة واحدة أنيقة تستخدمها لغات حقيقية، ونقارن الأسلوبين ونبني مقيّمًا يثبت صحة الشجرة.",
    summaryEn:
      "We turn the previous grammar into a working parser: recursive descent with a function per nonterminal reading tokens and building an AST, handling left recursion by converting it to loops, with positioned error messages. Then Pratt parsing, handling operators with a binding-power table that compresses all precedence layers into one elegant function used by real languages. We compare both styles and build an evaluator proving the tree correct.",
    duration: "80 دقيقة",
    source: "https://craftinginterpreters.com/parsing-expressions.html",
    prerequisitesAr: [
      "الدرس السابق: القواعد النحوية.",
      "محلل الدرس الثاني أو فهم الرموز؛ سنستعمل رموزًا مبسطة هنا.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Grammars.",
      "The lesson-two lexer or token understanding; we use simplified tokens here.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "كتابة محلل انحدار تكراري كامل لتعبيرات وجمل مصغرة.",
      "تحويل التكرار اليساري إلى حلقات دون تغيير الترابطية.",
      "تنفيذ تحليل برات بجدول قوى ربط للعوامل الثنائية والأحادية.",
      "إنتاج رسائل خطأ نحوية بموضع ومتوقع وموجود فعليًا.",
      "اختيار الأسلوب المناسب بحسب تعقيد اللغة وتشخيصاتها.",
    ],
    objectivesEn: [
      "Write a complete recursive descent parser for mini expressions and statements.",
      "Convert left recursion to loops without changing associativity.",
      "Implement Pratt parsing with a binding-power table for binary and unary operators.",
      "Produce syntax errors with position, expected, and found.",
      "Choose the fitting style by language complexity and diagnostics.",
    ],
    explanationAr: [
      "الانحدار التكراري ترجمة حرفية للقاعدة إلى شيفرة: كل غير طرفي دالة، وكل بديل فرع شرطي بحسب الرمز التالي، وكل طرفي متوقع يُستهلك أو يرفع خطأ. المحلل يحتفظ بمؤشر على تيار الرموز ودوال مساعدة: النظر للأمام (Peek)، التقدم (Advance)، المطابقة (Match) والاستهلاك المشروط (Consume). وضوحه يجعله اختيار أغلب اللغات الحديثة لواجهاتها الأمامية.",
      "المشكلة الوحيدة: التكرار اليساري المباشر expr → expr + term يجعل الدالة تنادي نفسها فورًا بلا استهلاك رمز، فتدور إلى الأبد. الحل إعادة كتابة القاعدة بصيغة تكرارية expr := term { (+|-) term } وتنفيذها حلقة: حلّل حدًا، ثم ما دام العامل التالي جمعًا أو طرخًا استهلكه وحلّل حدًا آخر وادمج يسارًا. الحلقة تجسد الترابطية اليسرى تمامًا كما فعل التكرار اليساري في الشجرة.",
      "تحليل برات يقلب المنظور: بدل طبقة لكل مستوى أسبقية، جدول يعطي كل عامل قوة ربط يسرى ويمنى، ودالة تعبير واحدة تأخذ حدًا أدنى للقوة. تحلّل طرفًا أيسر، ثم ما دام العامل التالي أقوى من الحد استهلكه وحلّل طرفه الأيمن بقوة العامل نفسه. الترابطية اليسرى أو اليمنى تصبح فرقًا برقم واحد في الجدول، وإضافة عامل جديد سطر واحد لا طبقة كاملة. لهذا تحبه لغات كثيرة العوامل في محللاتها اليدوية.",
      "رسالة الخطأ النحوية الجيدة ثلاثية: أين (سطر وعمود الرمز المخالف)، ماذا توقعت، وماذا وجدت. والاستعادة بعد الخطأ (Panic Mode) تتخطى رموزًا حتى حد جملة آمن مثل فاصلة منقوطة أو كلمة مفتاحية، فتكمل التحليل وتبلّغ عن أخطاء لاحقة بدل التوقف عند أولها. هذه الحرفة ما يفرق محللًا تعليميًا عن محلل لغة يستخدمها ملايين.",
    ],
    explanationEn: [
      "Recursive descent is a literal translation of the grammar into code: each nonterminal a function, each alternative a branch on the next token, each expected terminal consumed or raising an error. The parser keeps a cursor over the token stream and helpers: peek, advance, match, and consume. Its clarity makes it the choice of most modern language front ends.",
      "The one problem: direct left recursion expr → expr + term makes the function call itself immediately without consuming a token, looping forever. The fix rewrites the grammar in repetition form expr := term { (+|-) term } and implements it as a loop: parse a term, then while the next operator is plus or minus, consume it, parse another term, and fold left. The loop embodies left associativity exactly as left recursion did in the tree.",
      "Pratt parsing flips the perspective: instead of a layer per precedence level, a table gives each operator left and right binding powers, and one expression function takes a minimum power. It parses a left operand, then while the next operator binds stronger than the minimum, consumes it and parses its right operand at that operator's power. Left or right associativity becomes a one-number difference in the table, and adding an operator is one line, not a whole layer. That is why operator-rich languages love it in hand-written parsers.",
      "A good syntax error is a triple: where (the offending token's line and column), what was expected, and what was found. Recovery after error (panic mode) skips tokens to a safe statement boundary like a semicolon or keyword, continuing to report later errors instead of stopping at the first. This craft separates a teaching parser from a language parser used by millions.",
    ],
    sections: [
      {
        title: {
          ar: "انحدار تكراري بطبقات وحلقات",
          en: "Recursive descent with layers and loops",
        },
        paragraphs: {
          ar: [
            "ثلاث دوال: تعبير للجمع والطرح، حد للضرب والقسمة، عامل للذرات والأقواس والسالب الأحادي. كل دالة تبني عقد AST وتعيدها، والحلقات تدمج يسارًا. لاحظ أن الشيفرة تشبه القاعدة سطرًا بسطر؛ هذه المرآة هي سر قابلية الصيانة.",
            "جرّب 1 + 2 * 3 - 4 وتتبع النداءات: التعبير ينادي الحد، الحد ينادي العامل، والضرب يُدمج داخل الحد قبل عودة الجمع. عمق النداء هو عمق الشجرة نفسه.",
          ],
          en: [
            "Three functions: expression for addition and subtraction, term for multiplication and division, factor for atoms, parentheses, and unary minus. Each builds and returns AST nodes; loops fold left. Notice the code mirrors the grammar line by line; that mirror is the secret of maintainability.",
            "Try 1 + 2 * 3 - 4 and trace calls: expression calls term, term calls factor, and multiplication folds inside term before addition resumes. Call depth is tree depth itself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import re\ndef tokenize(s):\n    return re.findall(r'\\d+|[+\\-*/()]', s)\nclass P:\n    def __init__(self, toks): self.toks=toks; self.i=0\n    def peek(self): return self.toks[self.i] if self.i<len(self.toks) else None\n    def next(self): t=self.peek(); self.i+=1; return t\n    def expr(self):\n        node=self.term()\n        while self.peek() in ('+','-'):\n            op=self.next(); node=(op,node,self.term())\n        return node\n    def term(self):\n        node=self.factor()\n        while self.peek() in ('*','/'):\n            op=self.next(); node=(op,node,self.factor())\n        return node\n    def factor(self):\n        t=self.next()\n        if t=='(':\n            node=self.expr(); assert self.next()==')', 'expected )'\n            return node\n        if t=='-': return ('neg', self.factor())\n        return int(t)\nfor src in ['1 + 2 * 3 - 4','(1 + 2) * 3','10 - 3 - 2','-2 * 3']:\n    print(src, '->', P(tokenize(src)).expr())",
          explanation: {
            ar: "حلقات الدمج اليساري تجسد الترابطية.",
            en: "Left-folding loops embody associativity.",
          },
          expectedOutput: "1 + 2 * 3 - 4 -> ('-', ('+', 1, ('*', 2, 3)), 4)\n(1 + 2) * 3 -> ('*', ('+', 1, 2), 3)\n10 - 3 - 2 -> ('-', ('-', 10, 3), 2)\n-2 * 3 -> ('*', ('neg', 2), 3)",
        },
        table: {
          title: {
            ar: "قرار: انحدار طبقي أم برات؟",
            en: "Decision: layered descent or Pratt?",
          },
          headers: {
            ar: ["المعيار", "طبقي (Layered)", "برات (Pratt)"],
            en: ["Criterion", "Layered", "Pratt"],
          },
          rows: [
            {
              cellsAr: ["عوامل كثيرة", "دالة لكل مستوى", "سطر جدول لكل عامل"],
              cellsEn: [
                "Many operators",
                "Function per level",
                "One table line per operator",
              ],
            },
            {
              cellsAr: [
                "وضوح للمبتدئ",
                "مرآة مباشرة للقاعدة",
                "يحتاج فهم قوى الربط",
              ],
              cellsEn: [
                "Beginner clarity",
                "Direct grammar mirror",
                "Needs binding-power grasp",
              ],
            },
            {
              cellsAr: [
                "عوامل أحادية/لاحقة",
                "في طبقة العامل",
                "قوى ربط خاصة بها",
              ],
              cellsEn: [
                "Unary/postfix",
                "In factor layer",
                "Their own binding powers",
              ],
            },
            {
              cellsAr: ["تشخيصات", "ممتازة بمواضع دقيقة", "ممتازة أيضًا بعناية"],
              cellsEn: [
                "Diagnostics",
                "Excellent, precise",
                "Also excellent with care",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأسلوبان يتعايشان في محلل واحد",
            en: "Note: both styles coexist in one parser",
          },
          body: {
            ar: "جمل بانحدار تكراري وتعبيرات ببرات تركيبة شائعة في اللغات الحقيقية؛ اختر لكل جزء ما يناسبه.",
            en: "Statements by recursive descent and expressions by Pratt is a common real-language combination; pick per part.",
          },
        },
      },
      {
        title: {
          ar: "برات بجدول قوى ربط",
          en: "Pratt with a binding-power table",
        },
        paragraphs: {
          ar: [
            "كل عامل ثنائي زوج قوتين: يسرى تقرر هل يسرق الطرف الأيسر، ويمنى تحدد حد تحليل الطرف الأيمن. الجمع (1,2) والضرب (3,4) والأس الترابطي اليميني (6,5) لأن يمناه أضعف فيسمح لأس آخر أن يتجمع يمينًا. دالة واحدة وجدول يختصران طبقات كاملة.",
            "العوامل الأحادية واللاحقة تدخل الجدول نفسه: سالب بادئ بقوة يمنى، ونداء دالة وفهرسة لاحقان بأعلى قوة. هكذا يعالج برات تعبيرات لغات كاملة الأناقة.",
          ],
          en: [
            "Each binary operator is a power pair: left decides whether it steals the left operand, right sets the limit for parsing the right operand. Addition (1,2), multiplication (3,4), and right-associative power (6,5) because its weaker right power lets another power group rightward. One function and a table replace whole layers.",
            "Unary and postfix operators join the same table: prefix minus with a right power, function call and indexing as postfix with the highest power. That is how Pratt elegantly handles full language expressions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import re\nBP = {'+':(1,2), '-':(1,2), '*':(3,4), '/':(3,4), '^':(6,5)}\ndef tokenize(s): return re.findall(r'\\d+|[+\\-*/^()]', s)\nclass Pratt:\n    def __init__(self,toks): self.toks=toks; self.i=0\n    def peek(self): return self.toks[self.i] if self.i<len(self.toks) else None\n    def next(self): t=self.peek(); self.i+=1; return t\n    def expr(self, min_bp=0):\n        t=self.next()\n        if t=='(':\n            lhs=self.expr(0); assert self.next()==')'\n        elif t=='-':\n            lhs=('neg', self.expr(5))\n        else:\n            lhs=int(t)\n        while True:\n            op=self.peek()\n            if op not in BP: break\n            l_bp,r_bp=BP[op]\n            if l_bp < min_bp: break\n            self.next()\n            rhs=self.expr(r_bp)\n            lhs=(op,lhs,rhs)\n        return lhs\nfor src in ['1 + 2 * 3','2 ^ 3 ^ 2','10 - 3 - 2','-2 ^ 2']:\n    print(src,'->',Pratt(tokenize(src)).expr())",
          explanation: {
            ar: "الأس يمين الترابط لأن قوته اليمنى أضعف من اليسرى.",
            en: "Power is right-associative because its right power is weaker than its left.",
          },
          expectedOutput:
            "1 + 2 * 3 -> ('+', 1, ('*', 2, 3))\n2 ^ 3 ^ 2 -> ('^', 2, ('^', 3, 2))\n10 - 3 - 2 -> ('-', ('-', 10, 3), 2)\n-2 ^ 2 -> ('neg', ('^', 2, 2))",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الترابطية بأمثلة عددية",
            en: "Tip: test associativity with numeric examples",
          },
          body: {
            ar: "شجرة خاطئة الترابطية قد تبدو سليمة؛ قيمة عددية مختلفة تكشفها فورًا كما في الطرح والأس.",
            en: "A wrongly associated tree can look fine; a differing numeric value exposes it instantly, as with subtraction and power.",
          },
        },
      },
      {
        title: {
          ar: "أخطاء واستعادة: محلل لا ينهار",
          en: "Errors and recovery: a parser that does not collapse",
        },
        paragraphs: {
          ar: [
            "عند رمز غير متوقع ارفع خطأ يحمل الموضع والمتوقع والموجود، ثم في مستوى الجمل التقط الخطأ وتخطَّ حتى فاصلة منقوطة أو كلمة بداية جملة، وأكمل. المستخدم يصلح خمسة أخطاء في جولة واحدة بدل خمس جولات.",
            "احذر الاستعادة المفرطة التي تولّد أخطاء وهمية متسلسلة؛ حدّد نقاط مزامنة واضحة واكتم الأخطاء الثانوية داخل الجملة نفسها. التوازن حرفة تُضبط باختبارات رسائل خطأ ذهبية تقارن النص الكامل.",
          ],
          en: [
            "On an unexpected token raise an error carrying position, expected, and found; then at statement level catch it, skip to a semicolon or statement-starting keyword, and continue. The user fixes five errors in one round instead of five rounds.",
            "Beware over-eager recovery generating cascading phantom errors; define clear synchronization points and suppress secondary errors within the same statement. The balance is a craft tuned with golden error-message tests comparing full text.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Error triple: where, expected, found\ndef parse_factor(toks, i):\n    t = toks[i] if i < len(toks) else 'EOF'\n    if t.isdigit(): return int(t), i+1\n    raise SyntaxError(f\"at token {i}: expected number or '(', found {t!r}\")\ntry:\n    parse_factor(['1','+','*','2'], 2)\nexcept SyntaxError as e:\n    print(e)",
          explanation: {
            ar: "ثلاثية الموضع والمتوقع والموجود في رسالة واحدة.",
            en: "Position, expected, and found in one message.",
          },
          expectedOutput: "at token 2: expected number or '(', found '*'",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عمق تكرار بلا حد ثغرة",
            en: "Warning: unbounded recursion depth is a vulnerability",
          },
          body: {
            ar: "أقواس متداخلة بعشرات الآلاف قد تسقط المحلل بفيض مكدس؛ اللغات الإنتاجية تضع حد عمق وترفض بأدب.",
            en: "Tens of thousands of nested parentheses can crash a parser by stack overflow; production languages cap depth and refuse politely.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تكرار يساري مباشر في الانحدار",
          en: "Direct left recursion in descent",
        },
        body: {
          ar: "دالة تنادي نفسها قبل استهلاك رمز تدور للأبد؛ حوّله حلقة دمج يساري.",
          en: "A function calling itself before consuming a token loops forever; convert to a left-folding loop.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان فحص نهاية التيار",
          en: "Forgetting end-of-stream checks",
        },
        body: {
          ar: "قراءة بعد EOF تنهار أو تقبل برنامجًا ناقصًا؛ اجعل EOF رمزًا صريحًا وافحصه.",
          en: "Reading past EOF crashes or accepts a truncated program; make EOF explicit and check it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قبول بقايا بعد التحليل",
          en: "Accepting leftovers after parsing",
        },
        body: {
          ar: "إن بقيت رموز بعد جذر التحليل فالبرنامج فيه زوائد؛ تحقق أن التيار انتهى.",
          en: "Tokens remaining after the parse root mean trailing junk; verify the stream ended.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أضف المقارنات والمنطق",
          en: "Add comparisons and logic",
        },
        prompt: {
          ar: "وسّع محلل برات بعوامل مقارنة ومنطق بأسبقيات صحيحة، واختبر تعبيرًا يجمع أو و و ومقارنة.",
          en: "Extend the Pratt parser with comparisons and logic at correct precedences; test an expression combining or, and, and comparison.",
        },
        requirements: {
          ar: [
            "جدول قوى ربط مرتب من الأضعف للأقوى.",
            "شجرة المثال تثبت أن و أقوى من أو والمقارنة بينهما.",
          ],
          en: [
            "Binding-power table ordered weakest to strongest.",
            "Example tree proving and binds tighter than or with comparison between.",
          ],
        },
        hint: {
          ar: "الأضعف أو ثم و ثم المقارنة ثم الجمع.",
          en: "Weakest or, then and, then comparison, then addition.",
        },
        solution: {
          language: "python",
          code: "BP = {'||':(1,2),'&&':(3,4),'==':(5,6),'<':(5,6),'+':(7,8),'*':(9,10)}\nprint(sorted(BP.items(), key=lambda kv: kv[1][0]))\nprint('a || b && c == d  ->  ||(a, &&(b, ==(c,d)))')",
          explanation: {
            ar: "ترتيب القوى هو ترتيب الأسبقية نفسه.",
            en: "Power ordering is precedence ordering itself.",
          },
        },
      },
      {
        title: {
          ar: "جمل واستعادة أخطاء",
          en: "Statements and error recovery",
        },
        prompt: {
          ar: "ابنِ محلل جمل مصغرًا: إسناد وطباعة وشرط، مع استعادة تتخطى حتى فاصلة منقوطة وتجمع كل الأخطاء.",
          en: "Build a mini statement parser: assignment, print, and condition, with recovery skipping to semicolons and collecting all errors.",
        },
        requirements: {
          ar: [
            "برنامج فيه خطآن يُبلّغ عنهما معًا.",
            "جمل سليمة بعد الخطأ تُحلّل بنجاح.",
          ],
          en: [
            "A program with two errors reported together.",
            "Valid statements after an error still parse.",
          ],
        },
        hint: {
          ar: "التقط الخطأ في حلقة الجمل لا داخل التعبير.",
          en: "Catch errors in the statement loop, not inside expressions.",
        },
        solution: {
          language: "python",
          code: "def parse_program(stmts):\n    ok, errors = [], []\n    for s in stmts:\n        try:\n            if '=' not in s and not s.startswith('print'):\n                raise SyntaxError(f'expected statement, found {s!r}')\n            ok.append(s)\n        except SyntaxError as e:\n            errors.append(str(e))  # synchronize at ';' boundary\n    return ok, errors\nprint(parse_program(['x = 1','@@@','print x','???','y = 2']))",
          explanation: {
            ar: "المزامنة عند حدود الجمل تجمع الأخطاء دون انهيار.",
            en: "Synchronizing at statement boundaries collects errors without collapse.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الانحدار التكراري مرآة القاعدة: دالة لكل غير طرفي.",
      "التكرار اليساري يصبح حلقة دمج يساري تحفظ الترابطية.",
      "برات يختصر طبقات الأسبقية في جدول قوى ربط ودالة واحدة.",
      "الترابطية فرق رقم في قوى الربط اليمنى واليسرى.",
      "خطأ جيد: موضع ومتوقع وموجود، واستعادة عند حدود الجمل.",
    ],
    takeawaysEn: [
      "Recursive descent mirrors the grammar: a function per nonterminal.",
      "Left recursion becomes a left-folding loop preserving associativity.",
      "Pratt compresses precedence layers into a binding-power table and one function.",
      "Associativity is a number difference in left and right binding powers.",
      "A good error: position, expected, found; recovery at statement boundaries.",
    ],
    glossary: [
      {
        term: "الانحدار التكراري (Recursive Descent)",
        definition: {
          ar: "دالة تحليل لكل غير طرفي في القاعدة.",
          en: "A parsing function per grammar nonterminal.",
        },
      },
      {
        term: "تحليل برات (Pratt Parsing)",
        definition: {
          ar: "عوامل بجدول قوى ربط ودالة تعبير واحدة.",
          en: "Operators via binding-power table and one expression function.",
        },
      },
      {
        term: "قوة الربط (Binding Power)",
        definition: {
          ar: "رقم يقرر سرقة الطرف وحد التحليل الأيمن.",
          en: "A number deciding operand stealing and right-parse limit.",
        },
      },
      {
        term: "النظر للأمام (Lookahead)",
        definition: {
          ar: "فحص الرمز التالي دون استهلاكه.",
          en: "Inspecting the next token without consuming it.",
        },
      },
      {
        term: "الاستعادة (Error Recovery)",
        definition: {
          ar: "تخطي لحد آمن وإكمال التحليل بعد خطأ.",
          en: "Skipping to a safe boundary and continuing after an error.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Two parsers, one tree\nprint('layered descent: expr -> term -> factor')\nprint('pratt: one expr(min_bp) + binding-power table')\nprint('both build (+ 1 (* 2 3)) for 1 + 2 * 3')",
    quiz: [
      {
        questionAr: "دالة تعبير تنادي نفسها فورًا قبل استهلاك أي رمز. المشكلة:",
        questionEn:
          "An expression function calls itself immediately before consuming any token. The problem:",
        optionsAr: [
          "أسبقية خاطئة",
          "رمز EOF مفقود",
          "قوة ربط ضعيفة",
          "تكرار يساري مباشر يدور للأبد",
        ],
        optionsEn: [
          "Wrong precedence",
          "Missing EOF token",
          "Weak binding power",
          "Direct left recursion looping forever",
        ],
        answer: 3,
        explanationAr: "التكرار اليساري يحوَّل حلقة في الانحدار.",
        explanationEn: "Left recursion becomes a loop in descent.",
      },
      {
        questionAr: "في برات، أس ترابطي يميني يعني:",
        questionEn: "In Pratt parsing, right-associative power means:",
        optionsAr: [
          "قوته اليمنى أضعف من اليسرى فيتجمع يمينًا",
          "قوته صفر",
          "لا قوة له",
          "يُحلّل أخيرًا دائمًا",
        ],
        optionsEn: [
          "Its right power is weaker than its left, grouping rightward",
          "Its power is zero",
          "It has no power",
          "It always parses last",
        ],
        answer: 0,
        explanationAr: "ضعف اليمين يسمح لأس آخر بالتجمع يمينًا.",
        explanationEn: "Weak right power lets another power group rightward.",
      },
      {
        questionAr: "بعد تحليل جذر البرنامج بقيت رموز في التيار. الحكم:",
        questionEn:
          "Tokens remain in the stream after parsing the program root. Verdict:",
        optionsAr: [
          "طبيعي دائمًا",
          "خطأ: زوائد بعد نهاية البرنامج",
          "تُتجاهل صامتًا",
          "تُنفذ أولًا",
        ],
        optionsEn: [
          "Always normal",
          "Error: trailing junk after program end",
          "Silently ignored",
          "Executed first",
        ],
        answer: 1,
        explanationAr: "التحليل الكامل يستهلك التيار كله حتى EOF.",
        explanationEn: "Complete parsing consumes the whole stream to EOF.",
      },
      {
        questionAr: "رسالة خطأ نحوية جيدة تتضمن:",
        questionEn: "A good syntax error includes:",
        optionsAr: [
          "اعتذارًا فقط",
          "رقم سطر بلا سياق",
          "موضع ومتوقع وموجود فعليًا",
          "اقتراح إعادة تثبيت المترجم",
        ],
        optionsEn: [
          "Only an apology",
          "A line number without context",
          "Position, expected, and actually found",
          "A suggestion to reinstall the compiler",
        ],
        answer: 2,
        explanationAr: "الثلاثية تجعل الإصلاح فوريًا غالبًا.",
        explanationEn: "The triple usually makes the fix immediate.",
      },
    ],
  },
];
