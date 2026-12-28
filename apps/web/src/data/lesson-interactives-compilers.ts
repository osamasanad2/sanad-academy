import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every Compilers lesson, including the first. */
export const compilersInteractives: Record<string, LessonInteractive> = {
  "compilers/compilers-mental-model-pipeline": {
    title: {
      ar: "محاكاة: رحلة تعبير عبر خط الأنابيب (Pipeline Journey)",
      en: "Simulation: an expression's pipeline journey",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبع total = price * 1.2 + fee من حروف خام إلى تعليمات معالج، وانقر أي مرحلة لترى ما ترميه وما تضيفه.",
      en: "Play the simulation and follow total = price * 1.2 + fee from raw characters to processor instructions; click any stage to see what it discards and adds.",
    },
    layout: "flow",
    nodes: [
      {
        id: "lexer",
        label: {
          ar: "المعجمي (Lexer)",
          en: "Lexer",
        },
        role: {
          ar: "حروف إلى رموز",
          en: "Characters to tokens",
        },
        detail: {
          ar: "يقطّع النص رموزًا مصنفة ويرمي المسافات والتعليقات، محتفظًا بموضع كل رمز لرسائل الخطأ.",
          en: "Slices text into classified tokens, discarding whitespace and comments while keeping each token's position for errors.",
        },
        examples: ["IDENT total", "STAR", "FLOAT 1.2"],
        hue: 265,
      },
      {
        id: "parser",
        label: {
          ar: "النحوي (Parser)",
          en: "Parser",
        },
        role: {
          ar: "رموز إلى شجرة",
          en: "Tokens to tree",
        },
        detail: {
          ar: "يركّب الرموز شجرة نحو مجردة تثبّت الأسبقية: الضرب داخل الجمع لا العكس.",
          en: "Assembles tokens into an abstract syntax tree fixing precedence: multiplication inside addition, not the reverse.",
        },
        examples: ["AST", "precedence"],
        hue: 230,
      },
      {
        id: "semantic",
        label: {
          ar: "الدلالي (Semantic)",
          en: "Semantic",
        },
        role: {
          ar: "ربط أسماء وفحص أنواع",
          en: "Name binding, type checking",
        },
        detail: {
          ar: "يربط price وfee بتعريفيهما ويتحقق أن الضرب والجمع بين أعداد عشرية مشروعة.",
          en: "Binds price and fee to their definitions and verifies floating multiply and add are legal.",
        },
        examples: ["symbol table", "float"],
        hue: 195,
      },
      {
        id: "optimizer",
        label: {
          ar: "المحسّن (Optimizer)",
          en: "Optimizer",
        },
        role: {
          ar: "تمثيل وسيط أسرع",
          en: "Faster IR",
        },
        detail: {
          ar: "يفكك التعبير تعليمات بسيطة وقد يدمج الثوابت ويحذف الحساب الميت دون تغيير المعنى.",
          en: "Flattens the expression into simple instructions, possibly folding constants and deleting dead computation without changing meaning.",
        },
        examples: ["TAC", "SSA", "DCE"],
        hue: 160,
      },
      {
        id: "codegen",
        label: {
          ar: "توليد الشيفرة (Codegen)",
          en: "Codegen",
        },
        role: {
          ar: "تعليمات معالج حقيقية",
          en: "Real processor instructions",
        },
        detail: {
          ar: "يختار سجلات عائمة وتعليمات ضرب وجمع، ثم يربط الرابط كل شيء في ملف تنفيذي.",
          en: "Picks floating registers and multiply/add instructions; the linker then assembles everything into an executable.",
        },
        examples: ["mulsd", "addsd", "linker"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حروف خام تدخل",
          en: "1 · Raw characters enter",
        },
        body: {
          ar: "السطر كما كتبه المبرمج: حروف ومسافات بلا أي بنية بعد.",
          en: "The line as written: characters and spaces with no structure yet.",
        },
        nodeIndex: 0,
        payload: "total = price * 1.2 + fee",
      },
      {
        title: {
          ar: "2 · رموز مصنفة",
          en: "2 · Classified tokens",
        },
        body: {
          ar: "سبعة رموز بأنواع ومواضع؛ اختفت المسافات وبقي المعنى المعجمي.",
          en: "Seven tokens with types and positions; whitespace gone, lexical meaning kept.",
        },
        nodeIndex: 1,
        payload: "IDENT EQ IDENT STAR FLOAT PLUS IDENT",
      },
      {
        title: {
          ar: "3 · شجرة تثبّت الأسبقية",
          en: "3 · A tree fixing precedence",
        },
        body: {
          ar: "الضرب عقدة داخل الجمع، فلا غموض في ترتيب الحساب بعد الآن.",
          en: "Multiplication is a node inside addition; computation order is now unambiguous.",
        },
        nodeIndex: 2,
        payload: "=(total, +( *(price,1.2), fee))",
      },
      {
        title: {
          ar: "4 · معنى مُتحقق منه",
          en: "4 · Verified meaning",
        },
        body: {
          ar: "الأسماء مربوطة والأنواع سليمة؛ التعبير صار برنامجًا مشروعًا لا مجرد شكل.",
          en: "Names bound, types sound; the expression is now a legal program, not just a shape.",
        },
        nodeIndex: 3,
        payload: "price: float, fee: float",
      },
      {
        title: {
          ar: "5 · تعليمات تنفذ",
          en: "5 · Instructions execute",
        },
        body: {
          ar: "سجلات وتعليمات ضرب وجمع عائمة؛ وصلنا من نية المبرمج إلى العتاد.",
          en: "Registers and floating multiply/add instructions; from programmer intent to hardware.",
        },
        nodeIndex: 4,
        payload: "mulsd/addsd",
      },
    ],
  },
  "compilers/lexical-analysis-tokens-dfa": {
    title: {
      ar: "محاكاة: أتمتة تقطّع سطرًا (Lexer Automaton)",
      en: "Simulation: an automaton slicing a line",
    },
    intro: {
      ar: "تتبع let total2 = 1.2e3 >= 100 حرفًا حرفًا: حالات الأتمتة تفتح الرموز وتغلقها بأطول تطابق.",
      en: "Follow let total2 = 1.2e3 >= 100 character by character: automaton states open and close tokens by maximal munch.",
    },
    layout: "flow",
    nodes: [
      {
        id: "start",
        label: {
          ar: "البداية (Start)",
          en: "Start",
        },
        role: {
          ar: "بين الرموز",
          en: "Between tokens",
        },
        detail: {
          ar: "تتخطى المسافات والتعليقات وتنتظر أول حرف يفتح رمزًا جديدًا.",
          en: "Skips whitespace and comments, awaiting the first character opening a new token.",
        },
        examples: ["space", "// comment"],
        hue: 265,
      },
      {
        id: "ident",
        label: {
          ar: "معرف (Identifier)",
          en: "Identifier",
        },
        role: {
          ar: "حروف وأرقام",
          en: "Letters and digits",
        },
        detail: {
          ar: "تستهلك الحروف والأرقام حتى حرف غريب، ثم تقارن بالكلمات المفتاحية: let كلمة وtotal2 معرف.",
          en: "Consumes letters and digits until a foreign character, then checks keywords: let is a keyword, total2 an identifier.",
        },
        examples: ["let", "total2"],
        hue: 230,
      },
      {
        id: "number",
        label: {
          ar: "عدد (Number)",
          en: "Number",
        },
        role: {
          ar: "صحيح وكسري وأس",
          en: "Integer, fraction, exponent",
        },
        detail: {
          ar: "حالات متسلسلة للجزء الصحيح والنقطة والكسري والأس تستهلك 1.2e3 كاملة.",
          en: "Chained states for integer, dot, fraction, and exponent consume 1.2e3 whole.",
        },
        examples: ["1.2e3", "0xFF"],
        hue: 195,
      },
      {
        id: "operator",
        label: {
          ar: "عامل (Operator)",
          en: "Operator",
        },
        role: {
          ar: "أطول تطابق",
          en: "Maximal munch",
        },
        detail: {
          ar: "ترى > فتنظر للحرف التالي: = يجعلها >= رمزًا واحدًا لا رمزين.",
          en: "Sees > and peeks ahead: = makes it >=, one token not two.",
        },
        examples: [">=", "==", "&&"],
        hue: 160,
      },
      {
        id: "emit",
        label: {
          ar: "إصدار رمز (Emit)",
          en: "Emit",
        },
        role: {
          ar: "نوع وقيمة وموضع",
          en: "Type, value, position",
        },
        detail: {
          ar: "كل رمز يخرج بحزمة كاملة للمحلل النحوي، وEOF يختم التيار.",
          en: "Each token exits as a full package to the parser; EOF seals the stream.",
        },
        examples: ["EOF"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كلمة تتشكل",
          en: "1 · A word forms",
        },
        body: {
          ar: "l ثم e ثم t ثم مسافة تغلق: المقارنة بالكلمات تجعلها LET لا معرفًا.",
          en: "l, e, t, then a space closes it: keyword comparison makes it LET, not an identifier.",
        },
        nodeIndex: 0,
        payload: "LET",
      },
      {
        title: {
          ar: "2 · معرف بأرقام",
          en: "2 · Identifier with digits",
        },
        body: {
          ar: "total2 تُستهلك كاملة لأن الأرقام مسموحة بعد الحرف الأول.",
          en: "total2 is consumed whole because digits are allowed after the first letter.",
        },
        nodeIndex: 1,
        payload: "IDENT total2",
      },
      {
        title: {
          ar: "3 · عدد بأس",
          en: "3 · Number with exponent",
        },
        body: {
          ar: "1.2e3 تمر بحالات الصحيح والنقطة والكسري والأس دون توقف.",
          en: "1.2e3 passes integer, dot, fraction, and exponent states without stopping.",
        },
        nodeIndex: 2,
        payload: "NUMBER 1.2e3",
      },
      {
        title: {
          ar: "4 · عامل من حرفين",
          en: "4 · Two-character operator",
        },
        body: {
          ar: "> وحدها ناقصة؛ النظر للأمام يضم = في رمز مقارنة واحد.",
          en: "> alone is incomplete; lookahead joins = into one comparison token.",
        },
        nodeIndex: 3,
        payload: ">=",
      },
      {
        title: {
          ar: "5 · تيار مكتمل",
          en: "5 · Complete stream",
        },
        body: {
          ar: "رموز مصنفة بمواضع وEOF أخير: جاهزة للمحلل النحوي.",
          en: "Classified tokens with positions and a final EOF: ready for the parser.",
        },
        nodeIndex: 4,
        payload: "LET IDENT = NUMBER >= NUMBER EOF",
      },
    ],
  },
  "compilers/grammars-cfg-ambiguity": {
    title: {
      ar: "محاكاة: اشتقاق جملة من قاعدة (Derivation)",
      en: "Simulation: deriving a sentence from a grammar",
    },
    intro: {
      ar: "تتبع اشتقاق 1 + 2 * 3 من رمز البداية حتى الجملة الكاملة، وراقب كيف تفرض الطبقات الأسبقية.",
      en: "Follow the derivation of 1 + 2 * 3 from the start symbol to the full sentence, watching layers enforce precedence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "expr",
        label: {
          ar: "تعبير (Expr)",
          en: "Expr",
        },
        role: {
          ar: "طبقة الجمع",
          en: "Addition layer",
        },
        detail: {
          ar: "أدنى أسبقية: يفصل حدودًا بعوامل جمع وطرح، ولا يلمس داخل الحد.",
          en: "Lowest precedence: separates terms with plus and minus, never reaching inside a term.",
        },
        examples: ["expr + term"],
        hue: 265,
      },
      {
        id: "term",
        label: {
          ar: "حد (Term)",
          en: "Term",
        },
        role: {
          ar: "طبقة الضرب",
          en: "Multiplication layer",
        },
        detail: {
          ar: "يفصل عوامل بضرب وقسمة؛ عمقه في الشجرة يجعله يُحسب قبل الجمع.",
          en: "Separates factors with multiplication and division; its depth makes it compute before addition.",
        },
        examples: ["term * factor"],
        hue: 230,
      },
      {
        id: "factor",
        label: {
          ar: "عامل (Factor)",
          en: "Factor",
        },
        role: {
          ar: "ذرات وأقواس",
          en: "Atoms and parentheses",
        },
        detail: {
          ar: "عدد أو معرف أو تعبير بين قوسين يبدأ من جديد بأدنى طبقة.",
          en: "A number, identifier, or parenthesized expression restarting at the lowest layer.",
        },
        examples: ["NUMBER", "( expr )"],
        hue: 195,
      },
      {
        id: "tree",
        label: {
          ar: "شجرة التحليل (Parse Tree)",
          en: "Parse Tree",
        },
        role: {
          ar: "تاريخ الاشتقاق",
          en: "Derivation history",
        },
        detail: {
          ar: "كل قاعدة مطبقة عقدة؛ الشجرة الكاملة تثبت أن الجملة من اللغة.",
          en: "Each applied production is a node; the full tree proves the sentence belongs to the language.",
        },
        examples: ["derivation"],
        hue: 160,
      },
      {
        id: "ast",
        label: {
          ar: "الشجرة المجردة (AST)",
          en: "AST",
        },
        role: {
          ar: "المعنى فقط",
          en: "Meaning only",
        },
        detail: {
          ar: "تختفي العقد الوسيطة والأقواس ويبقى جمع طرفاه عدد وضرب.",
          en: "Intermediate nodes and parentheses vanish; an addition of a number and a product remains.",
        },
        examples: ["+(1, *(2,3))"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · من رمز البداية",
          en: "1 · From the start symbol",
        },
        body: {
          ar: "expr وحده على الطاولة؛ كل خطوة تستبدل غير طرفي بتفكيكه.",
          en: "expr alone on the table; each step replaces a nonterminal with its expansion.",
        },
        nodeIndex: 0,
        payload: "expr",
      },
      {
        title: {
          ar: "2 · الجمع ينفصل",
          en: "2 · Addition separates",
        },
        body: {
          ar: "expr يصبح expr + term: انقسمت الجملة عند أضعف عامل أولًا.",
          en: "expr becomes expr + term: the sentence split at the weakest operator first.",
        },
        nodeIndex: 1,
        payload: "expr + term",
      },
      {
        title: {
          ar: "3 · الحد الأيسر عدد",
          en: "3 · Left term is a number",
        },
        body: {
          ar: "الطرف الأيسر ينزل عبر الطبقات حتى 1.",
          en: "The left side descends through layers to 1.",
        },
        nodeIndex: 2,
        payload: "1 + term",
      },
      {
        title: {
          ar: "4 · الضرب داخل الحد",
          en: "4 · Multiplication inside the term",
        },
        body: {
          ar: "term الأيمن يتفكك إلى factor * factor ثم 2 * 3 دون أن يسرقه الجمع.",
          en: "The right term expands to factor * factor then 2 * 3, unstealable by addition.",
        },
        nodeIndex: 3,
        payload: "1 + 2 * 3",
      },
      {
        title: {
          ar: "5 · معنى واحد",
          en: "5 · One meaning",
        },
        body: {
          ar: "شجرة واحدة وقيمة واحدة 7؛ لا غموض بفضل الطبقات.",
          en: "One tree, one value 7; no ambiguity thanks to layering.",
        },
        nodeIndex: 4,
        payload: "= 7",
      },
    ],
  },
  "compilers/recursive-descent-pratt-parsing": {
    title: {
      ar: "محاكاة: برات يبني شجرة (Pratt Tree Building)",
      en: "Simulation: Pratt building a tree",
    },
    intro: {
      ar: "تتبع تحليل 1 + 2 * 3 ^ 2 بقوى الربط: كل عامل يقرر هل يسرق الطرف الأيسر أم ينتظر.",
      en: "Follow parsing 1 + 2 * 3 ^ 2 by binding powers: each operator decides whether to steal the left operand or wait.",
    },
    layout: "flow",
    nodes: [
      {
        id: "atom",
        label: {
          ar: "ذرة (Atom)",
          en: "Atom",
        },
        role: {
          ar: "عدد أو قوس",
          en: "Number or parenthesis",
        },
        detail: {
          ar: "بداية كل تعبير: قيمة ذرية أو تعبير مقوّس يبدأ من الصفر.",
          en: "Every expression starts here: an atomic value or a parenthesized restart.",
        },
        examples: ["1", "( expr )"],
        hue: 265,
      },
      {
        id: "plus",
        label: {
          ar: "جمع (Plus)",
          en: "Plus",
        },
        role: {
          ar: "قوة ربط 1/2",
          en: "Binding power 1/2",
        },
        detail: {
          ar: "أضعف العوامل: ينتظر حتى ينتهي كل ما هو أقوى على يمينه.",
          en: "Weakest operator: waits until everything stronger on its right finishes.",
        },
        examples: ["+ (1,2)"],
        hue: 230,
      },
      {
        id: "times",
        label: {
          ar: "ضرب (Times)",
          en: "Times",
        },
        role: {
          ar: "قوة ربط 3/4",
          en: "Binding power 3/4",
        },
        detail: {
          ar: "أقوى من الجمع فيسرق 2 من يمينه، وأضعف من الأس فينتظره.",
          en: "Stronger than addition so it steals 2 on its right; weaker than power so it waits for it.",
        },
        examples: ["* (3,4)"],
        hue: 195,
      },
      {
        id: "power",
        label: {
          ar: "أس (Power)",
          en: "Power",
        },
        role: {
          ar: "قوة 6/5 يميني",
          en: "Power 6/5, right-assoc",
        },
        detail: {
          ar: "الأقوى هنا وترابطي يميني: 3 ^ 2 تتجمع قبل أن يلمسها الضرب.",
          en: "Strongest here and right-associative: 3 ^ 2 groups before multiplication touches it.",
        },
        examples: ["^ (6,5)"],
        hue: 160,
      },
      {
        id: "tree",
        label: {
          ar: "الشجرة (Tree)",
          en: "Tree",
        },
        role: {
          ar: "معنى مثبت",
          en: "Fixed meaning",
        },
        detail: {
          ar: "جمع طرفه الأيمن ضرب طرفه الأيمن أس: ترتيب حساب لا غموض فيه.",
          en: "Addition whose right is a product whose right is a power: unambiguous computation order.",
        },
        examples: ["+(1, *(2, ^(3,2)))"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ذرة أولى",
          en: "1 · First atom",
        },
        body: {
          ar: "يبدأ التحليل بـ1 طرفًا أيسر مؤقتًا.",
          en: "Parsing starts with 1 as a temporary left operand.",
        },
        nodeIndex: 0,
        payload: "lhs = 1",
      },
      {
        title: {
          ar: "2 · الجمع ينتظر",
          en: "2 · Addition waits",
        },
        body: {
          ar: "+ قوته اليسرى 1؛ يحلّل يمينه بحد 2 فيسمح للأقوى بالتجمع أولًا.",
          en: "+ has left power 1; it parses its right with limit 2, letting stronger operators group first.",
        },
        nodeIndex: 1,
        payload: "1 + expr(2)",
      },
      {
        title: {
          ar: "3 · الضرب يسرق",
          en: "3 · Multiplication steals",
        },
        body: {
          ar: "* أقوى من حد الجمع فيأخذ 2 ويحلّل يمينه بحد 4.",
          en: "* is stronger than addition's limit, takes 2, and parses its right with limit 4.",
        },
        nodeIndex: 2,
        payload: "2 * expr(4)",
      },
      {
        title: {
          ar: "4 · الأس يتجمع",
          en: "4 · Power groups",
        },
        body: {
          ar: "^ الأقوى يجمع 3 ^ 2 كاملة قبل عودة الضرب.",
          en: "^, the strongest, groups 3 ^ 2 whole before multiplication resumes.",
        },
        nodeIndex: 3,
        payload: "^(3,2)",
      },
      {
        title: {
          ar: "5 · شجرة نهائية",
          en: "5 · Final tree",
        },
        body: {
          ar: "+(1, *(2, ^(3,2))) قيمة واحدة وترتيب واحد.",
          en: "+(1, *(2, ^(3,2))): one value, one order.",
        },
        nodeIndex: 4,
        payload: "= 19",
      },
    ],
  },
  "compilers/ll-lr-parsing-generators": {
    title: {
      ar: "محاكاة: مكدس إزاحة واختزال (Shift-Reduce Stack)",
      en: "Simulation: the shift-reduce stack",
    },
    intro: {
      ar: "تتبع تحليل 1 + 2 * 3 بمكدس LR: رموز تُزاح وقواعد مكتملة تُختزل حتى تعبير واحد.",
      en: "Follow parsing 1 + 2 * 3 with an LR stack: tokens shift and completed productions reduce to one expression.",
    },
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: {
          ar: "المدخل (Input)",
          en: "Input",
        },
        role: {
          ar: "تيار رموز",
          en: "Token stream",
        },
        detail: {
          ar: "رموز تنتظر دورها؛ القرار لا يُتخذ حتى تدخل المكدس وتكتمل قاعدة.",
          en: "Tokens awaiting their turn; no decision until they enter the stack and a production completes.",
        },
        examples: ["1", "+", "2", "*", "3"],
        hue: 265,
      },
      {
        id: "shift",
        label: {
          ar: "الإزاحة (Shift)",
          en: "Shift",
        },
        role: {
          ar: "دفع للمكدس",
          en: "Push onto stack",
        },
        detail: {
          ar: "نقل الرمز التالي للمكدس تأجيلًا للقرار حتى تتوفر معلومات كافية.",
          en: "Moving the next token to the stack, deferring decision until enough information exists.",
        },
        examples: ["shift 2"],
        hue: 230,
      },
      {
        id: "stack",
        label: {
          ar: "المكدس (Stack)",
          en: "Stack",
        },
        role: {
          ar: "ذاكرة القرار المؤجل",
          en: "Deferred-decision memory",
        },
        detail: {
          ar: "يحمل رموزًا وغير طرفيات مختزلة وحالات تلخص التوقعات.",
          en: "Holds tokens, reduced nonterminals, and states summarizing expectations.",
        },
        examples: ["expr + term"],
        hue: 195,
      },
      {
        id: "reduce",
        label: {
          ar: "الاختزال (Reduce)",
          en: "Reduce",
        },
        role: {
          ar: "طي قاعدة مكتملة",
          en: "Fold a completed production",
        },
        detail: {
          ar: "عند اكتمال طرف أيمن قاعدة يُطوى إلى غير طرفيها عقدة شجرة.",
          en: "When a production's right side completes, it folds into its nonterminal as a tree node.",
        },
        examples: ["term -> term * factor"],
        hue: 160,
      },
      {
        id: "accept",
        label: {
          ar: "القبول (Accept)",
          en: "Accept",
        },
        role: {
          ar: "تعبير واحد وEOF",
          en: "One expression and EOF",
        },
        detail: {
          ar: "مكدس فيه تعبير واحد ومدخل فارغ: جملة مقبولة بشجرة كاملة.",
          en: "Stack holding one expression and empty input: an accepted sentence with a full tree.",
        },
        examples: ["accept"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · إزاحة واختزال مبكر",
          en: "1 · Shift and early reduce",
        },
        body: {
          ar: "1 تُزاح وتُختزل عبر factor وterm إلى expr.",
          en: "1 shifts and reduces through factor and term to expr.",
        },
        nodeIndex: 0,
        payload: "stack: expr",
      },
      {
        title: {
          ar: "2 · عامل وحد جديد",
          en: "2 · Operator and new term",
        },
        body: {
          ar: "+ تُزاح ثم 2 تُختزل إلى term؛ القرار عن الجمع لم يحن بعد.",
          en: "+ shifts, then 2 reduces to term; the addition decision is not due yet.",
        },
        nodeIndex: 1,
        payload: "stack: expr + term",
      },
      {
        title: {
          ar: "3 · ضرب يظهر",
          en: "3 · Multiplication appears",
        },
        body: {
          ar: "* بعد term تعني أن الاختزال الآن سيكون خطأ؛ الإزاحة تؤجل.",
          en: "* after term means reducing now would be wrong; shifting defers.",
        },
        nodeIndex: 2,
        payload: "stack: expr + term *",
      },
      {
        title: {
          ar: "4 · حد الضرب يكتمل",
          en: "4 · Product term completes",
        },
        body: {
          ar: "3 تُختزل factor ثم term * factor تُطوى term واحدًا.",
          en: "3 reduces to factor, then term * factor folds into one term.",
        },
        nodeIndex: 3,
        payload: "stack: expr + term",
      },
      {
        title: {
          ar: "5 · اختزال أخير وقبول",
          en: "5 · Final reduce and accept",
        },
        body: {
          ar: "expr + term تُطوى expr كاملًا والمدخل فارغ: قبول.",
          en: "expr + term folds to a complete expr with empty input: accept.",
        },
        nodeIndex: 4,
        payload: "accept",
      },
    ],
  },
  "compilers/semantic-analysis-symbol-tables": {
    title: {
      ar: "محاكاة: نطاقات تتداخل وتظلل (Scope Nesting)",
      en: "Simulation: scopes nesting and shadowing",
    },
    intro: {
      ar: "تتبع دخول كتلة تعرّف x جديدًا يظلل الخارجي، ثم الخروج وعودة الخارجي للظهور.",
      en: "Follow entering a block defining a new x shadowing the outer, then exiting and the outer reappearing.",
    },
    layout: "flow",
    nodes: [
      {
        id: "global",
        label: {
          ar: "العام (Global)",
          en: "Global",
        },
        role: {
          ar: "نطاق الجذر",
          en: "Root scope",
        },
        detail: {
          ar: "تعريفات تراها كل النطاقات الداخلية ما لم تُظلل.",
          en: "Definitions visible to all inner scopes unless shadowed.",
        },
        examples: ["x = 1", "y = 2"],
        hue: 265,
      },
      {
        id: "function",
        label: {
          ar: "الدالة (Function)",
          en: "Function",
        },
        role: {
          ar: "وسائط ومحليات",
          en: "Parameters and locals",
        },
        detail: {
          ar: "نطاق جديد بوسائط الدالة ومحلياتها فوق العام.",
          en: "A new scope with the function's parameters and locals above global.",
        },
        examples: ["param n"],
        hue: 230,
      },
      {
        id: "block",
        label: {
          ar: "الكتلة (Block)",
          en: "Block",
        },
        role: {
          ar: "تظليل داخلي",
          en: "Inner shadowing",
        },
        detail: {
          ar: "x جديد هنا يخفي الخارجي داخل الكتلة فقط.",
          en: "A new x here hides the outer one inside the block only.",
        },
        examples: ["let x = 9"],
        hue: 195,
      },
      {
        id: "lookup",
        label: {
          ar: "البحث (Lookup)",
          en: "Lookup",
        },
        role: {
          ar: "من الأعمق صعودًا",
          en: "Innermost upward",
        },
        detail: {
          ar: "كل استعمال يبحث من نطاقه الحالي إلى الخارج حتى يجد تعريفًا.",
          en: "Each use searches from its current scope outward until finding a definition.",
        },
        examples: ["x: 9", "y: 2"],
        hue: 160,
      },
      {
        id: "exit",
        label: {
          ar: "الخروج (Exit)",
          en: "Exit",
        },
        role: {
          ar: "سحب النطاق",
          en: "Scope popped",
        },
        detail: {
          ar: "انتهاء الكتلة يسحب نطاقها فيعود x الخارجي ظاهرًا كما كان.",
          en: "Block end pops its scope and the outer x reappears as before.",
        },
        examples: ["x: 1 again"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تعريفات عامة",
          en: "1 · Global definitions",
        },
        body: {
          ar: "x تساوي 1 وy تساوي 2 في نطاق الجذر.",
          en: "x is 1 and y is 2 in the root scope.",
        },
        nodeIndex: 0,
        payload: "{x:1, y:2}",
      },
      {
        title: {
          ar: "2 · دخول كتلة",
          en: "2 · Entering a block",
        },
        body: {
          ar: "نطاق جديد يُدفع فوق المكدس فارغًا.",
          en: "A new empty scope pushes onto the stack.",
        },
        nodeIndex: 1,
        payload: "push {}",
      },
      {
        title: {
          ar: "3 · تظليل",
          en: "3 · Shadowing",
        },
        body: {
          ar: "let x = 9 داخل الكتلة يخفي الخارجي دون مسحه.",
          en: "let x = 9 inside the block hides the outer without erasing it.",
        },
        nodeIndex: 2,
        payload: "inner x = 9",
      },
      {
        title: {
          ar: "4 · بحث متدرج",
          en: "4 · Layered lookup",
        },
        body: {
          ar: "x تُوجد داخليًا 9 وy تُوجد خارجيًا 2 في البحث نفسه.",
          en: "x is found inward as 9 and y outward as 2 in the same search.",
        },
        nodeIndex: 3,
        payload: "x=9, y=2",
      },
      {
        title: {
          ar: "5 · خروج وعودة",
          en: "5 · Exit and return",
        },
        body: {
          ar: "سحب النطاق يمحو الداخلي ويعود x الخارجي 1.",
          en: "Popping the scope erases the inner; outer x is 1 again.",
        },
        nodeIndex: 4,
        payload: "x = 1",
      },
    ],
  },
  "compilers/type-systems-checking-inference": {
    title: {
      ar: "محاكاة: قيود أنواع تُحل (Type Constraints)",
      en: "Simulation: type constraints being solved",
    },
    intro: {
      ar: "تتبع استنتاج نوع دالة من جسمها: متغيرات مجهولة وقيود تتجمع حتى يتثبت النوع الكامل.",
      en: "Follow inferring a function type from its body: unknown variables and constraints gathering until the full type settles.",
    },
    layout: "flow",
    nodes: [
      {
        id: "vars",
        label: {
          ar: "متغيرات أنواع (Type Vars)",
          en: "Type Vars",
        },
        role: {
          ar: "مجهولات مؤقتة",
          en: "Temporary unknowns",
        },
        detail: {
          ar: "كل تعبير مجهول يأخذ متغيرًا مثل T1 وT2 بانتظار القيود.",
          en: "Each unknown expression gets a variable like T1 and T2 awaiting constraints.",
        },
        examples: ["T1", "T2"],
        hue: 265,
      },
      {
        id: "constraints",
        label: {
          ar: "القيود (Constraints)",
          en: "Constraints",
        },
        role: {
          ar: "مساواة من العمليات",
          en: "Equality from operations",
        },
        detail: {
          ar: "الجمع والمقارنة والنداء تولّد قيود مساواة بين المتغيرات والأنواع المعلومة.",
          en: "Addition, comparison, and calls generate equality constraints between variables and known types.",
        },
        examples: ["T1 = int"],
        hue: 230,
      },
      {
        id: "unify",
        label: {
          ar: "التوحيد (Unify)",
          en: "Unify",
        },
        role: {
          ar: "تعويض وحل",
          en: "Substitute and solve",
        },
        detail: {
          ar: "تعويض المتغيرات ببعضها وبالأنواع المعلومة حتى الاستقرار أو التعارض.",
          en: "Substituting variables for each other and known types until stable or conflicting.",
        },
        examples: ["union-find"],
        hue: 195,
      },
      {
        id: "conflict",
        label: {
          ar: "التعارض (Conflict)",
          en: "Conflict",
        },
        role: {
          ar: "خطأ بسلسلة أسباب",
          en: "Error with a cause chain",
        },
        detail: {
          ar: "متغير يساوي عددًا ونصًا معًا: خطأ يعرض سلسلة القيود المؤدية.",
          en: "A variable equal to both number and text: an error showing the leading constraint chain.",
        },
        examples: ["int vs text"],
        hue: 160,
      },
      {
        id: "settled",
        label: {
          ar: "النوع المستقر (Settled)",
          en: "Settled",
        },
        role: {
          ar: "عقد كامل",
          en: "Complete contract",
        },
        detail: {
          ar: "نوع دالة كامل مستنتج بلا إعلان واحد من المبرمج.",
          en: "A complete function type inferred without a single programmer declaration.",
        },
        examples: ["int -> int"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مجهولات تولد",
          en: "1 · Unknowns are born",
        },
        body: {
          ar: "وسيط الدالة ونتيجتها متغيرا نوع بلا قيمة بعد.",
          en: "The function's parameter and result are type variables with no value yet.",
        },
        nodeIndex: 0,
        payload: "x:T1, result:T2",
      },
      {
        title: {
          ar: "2 · جمع يقيد",
          en: "2 · Addition constrains",
        },
        body: {
          ar: "x + 1 يجبر T1 على عدد صحيح وT2 على عدد صحيح.",
          en: "x + 1 forces T1 to integer and T2 to integer.",
        },
        nodeIndex: 1,
        payload: "T1=int, T2=int",
      },
      {
        title: {
          ar: "3 · توحيد يحل",
          en: "3 · Unification solves",
        },
        body: {
          ar: "تعويض المتغيرات بقيمها يثبت نوع الدالة كاملًا.",
          en: "Substituting variables with their values settles the whole function type.",
        },
        nodeIndex: 2,
        payload: "int -> int",
      },
      {
        title: {
          ar: "4 · استعمال آخر يفحص",
          en: "4 · Another use checks",
        },
        body: {
          ar: "نداء الدالة بنص يولّد قيدًا يتعارض مع المستقر فيُرفض.",
          en: "Calling the function with text generates a constraint conflicting with the settled type and is rejected.",
        },
        nodeIndex: 3,
        payload: "text vs int: rejected",
      },
      {
        title: {
          ar: "5 · عقد بلا إعلان",
          en: "5 · Contract without declaration",
        },
        body: {
          ar: "أمان فحص ساكن كامل بلا كتابة نوع واحد.",
          en: "Full static-check safety without writing a single type.",
        },
        nodeIndex: 4,
        payload: "f : int -> int",
      },
    ],
  },
  "compilers/intermediate-representation-ssa-cfg": {
    title: {
      ar: "محاكاة: من شجرة إلى SSA (Tree to SSA)",
      en: "Simulation: from tree to SSA",
    },
    intro: {
      ar: "تتبع خفض شرط بفرعين إلى كتل أساسية ونسخ SSA ودالة فاي عند الدمج.",
      en: "Follow lowering a two-branch condition to basic blocks, SSA versions, and a phi at the merge.",
    },
    layout: "flow",
    nodes: [
      {
        id: "ast",
        label: {
          ar: "الشجرة (AST)",
          en: "AST",
        },
        role: {
          ar: "بنية متداخلة",
          en: "Nested structure",
        },
        detail: {
          ar: "شرط بفرعين واستعمال بعد الدمج، التحكم مخفي في التداخل.",
          en: "A condition with two branches and a use after merge; control hidden in nesting.",
        },
        examples: ["if/else"],
        hue: 265,
      },
      {
        id: "tac",
        label: {
          ar: "تعليمات ثلاثية (TAC)",
          en: "TAC",
        },
        role: {
          ar: "خطوات بمؤقتات",
          en: "Steps with temporaries",
        },
        detail: {
          ar: "تعابير مفككة وقفزات صريحة إلى عناوين مسماة.",
          en: "Flattened expressions and explicit jumps to named labels.",
        },
        examples: ["t1 = a * b"],
        hue: 230,
      },
      {
        id: "blocks",
        label: {
          ar: "كتل أساسية (Blocks)",
          en: "Blocks",
        },
        role: {
          ar: "دخول وخروج واحد",
          en: "One entry, one exit",
        },
        detail: {
          ar: "شرط وفرعان ودمج: أربع كتل بحدود قفزات واضحة.",
          en: "Condition, two branches, merge: four blocks with clear jump boundaries.",
        },
        examples: ["entry", "then", "else", "merge"],
        hue: 195,
      },
      {
        id: "cfg",
        label: {
          ar: "رسم التدفق (CFG)",
          en: "CFG",
        },
        role: {
          ar: "أسهم مسارات ممكنة",
          en: "Possible-path edges",
        },
        detail: {
          ar: "كل مسار تنفيذ سهم؛ الدمج عقدة بسهمين داخلين.",
          en: "Every execution path an edge; merge is a node with two incoming edges.",
        },
        examples: ["cond -> then/else"],
        hue: 160,
      },
      {
        id: "ssa",
        label: {
          ar: "SSA وفاي (SSA/Phi)",
          en: "SSA/Phi",
        },
        role: {
          ar: "نسخة لكل إسناد",
          en: "Version per assignment",
        },
        detail: {
          ar: "فاي في الدمج تختار نسخة الفرع القادم والاستعمال يقرأ نتيجتها.",
          en: "Phi at merge selects the incoming branch version; the use reads its result.",
        },
        examples: ["x4 = phi(x2, x3)"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · شجرة شرط",
          en: "1 · Condition tree",
        },
        body: {
          ar: "if بفرعين يسند كل منهما x ثم استعمال بعد الشرط.",
          en: "An if whose branches each assign x, then a use after the condition.",
        },
        nodeIndex: 0,
        payload: "if c {x=1} else {x=2}; use x",
      },
      {
        title: {
          ar: "2 · خفض لقفزات",
          en: "2 · Lowering to jumps",
        },
        body: {
          ar: "الشرط يصبح فرعًا شرطيًا لعنوانين والدمج عنوان ثالث.",
          en: "The condition becomes a conditional branch to two labels, merge a third.",
        },
        nodeIndex: 1,
        payload: "br c, then, else",
      },
      {
        title: {
          ar: "3 · كتل تتحدد",
          en: "3 · Blocks form",
        },
        body: {
          ar: "القطع عند العناوين وبعد القفزات يرسم أربع كتل أساسية.",
          en: "Cutting at labels and after jumps draws four basic blocks.",
        },
        nodeIndex: 2,
        payload: "entry/then/else/merge",
      },
      {
        title: {
          ar: "4 · نسخ تترقم",
          en: "4 · Versions numbered",
        },
        body: {
          ar: "إسنادا الفرعين نسختان x2 وx3 لا متغير واحد متنازع.",
          en: "Branch assignments become versions x2 and x3, not one contested variable.",
        },
        nodeIndex: 3,
        payload: "x2=1, x3=2",
      },
      {
        title: {
          ar: "5 · فاي تحسم",
          en: "5 · Phi decides",
        },
        body: {
          ar: "x4 = phi(x2, x3) والاستعمال يقرأ x4 بتعريف وحيد معروف.",
          en: "x4 = phi(x2, x3) and the use reads x4 with one known definition.",
        },
        nodeIndex: 4,
        payload: "use x4",
      },
    ],
  },
  "compilers/runtime-stack-frames-closures": {
    title: {
      ar: "محاكاة: نداء وعودة وإغلاقة (Call, Return, Closure)",
      en: "Simulation: call, return, and closure",
    },
    intro: {
      ar: "تتبع نداء دالة يبني إطارًا ويرجع، وإغلاقة تحمل بيئتها بعد موت إطار منشئها.",
      en: "Follow a function call building a frame and returning, and a closure carrying its environment after its creator frame dies.",
    },
    layout: "flow",
    nodes: [
      {
        id: "caller",
        label: {
          ar: "المنادي (Caller)",
          en: "Caller",
        },
        role: {
          ar: "يجهز الوسائط",
          en: "Prepares arguments",
        },
        detail: {
          ar: "يضع الوسائط في سجلات الاتفاقية وينفذ تعليمة النداء.",
          en: "Places arguments in convention registers and executes the call instruction.",
        },
        examples: ["RDI, RSI"],
        hue: 265,
      },
      {
        id: "frame",
        label: {
          ar: "الإطار (Frame)",
          en: "Frame",
        },
        role: {
          ar: "عودة ومحليات",
          en: "Return address, locals",
        },
        detail: {
          ar: "عنوان عودة ومحليات وحفظ سجلات في مساحة مكدس واحدة.",
          en: "Return address, locals, and saved registers in one stack region.",
        },
        examples: ["return addr", "locals"],
        hue: 230,
      },
      {
        id: "callee",
        label: {
          ar: "المنادى (Callee)",
          en: "Callee",
        },
        role: {
          ar: "يحسب ويرجع",
          en: "Computes and returns",
        },
        detail: {
          ar: "ينفذ جسمه ويضع النتيجة في سجل الإرجاع ويفك إطاره.",
          en: "Runs its body, places the result in the return register, tears down its frame.",
        },
        examples: ["RAX = result"],
        hue: 195,
      },
      {
        id: "heap",
        label: {
          ar: "الكوْم (Heap)",
          en: "Heap",
        },
        role: {
          ar: "عمر أطول من نداء",
          en: "Outlives one call",
        },
        detail: {
          ar: "ما يهرب من الإطار يعيش هنا تحت جامع قمامة أو تحرير صريح.",
          en: "What escapes the frame lives here under a garbage collector or explicit freeing.",
        },
        examples: ["escaped object"],
        hue: 160,
      },
      {
        id: "closure",
        label: {
          ar: "الإغلاقة (Closure)",
          en: "Closure",
        },
        role: {
          ar: "شيفرة زائد بيئة",
          en: "Code plus environment",
        },
        detail: {
          ar: "تحمل متغيرات تعريفها معها وتعمل بعد موت إطار منشئها.",
          en: "Carries its definition variables and works after its creator frame dies.",
        },
        examples: ["code + env"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · وسائط في سجلات",
          en: "1 · Arguments in registers",
        },
        body: {
          ar: "المنادي يضع 3 و4 في سجلي الوسائط الأولين.",
          en: "The caller places 3 and 4 in the first two argument registers.",
        },
        nodeIndex: 0,
        payload: "RDI=3, RSI=4",
      },
      {
        title: {
          ar: "2 · نداء يدفع عودة",
          en: "2 · Call pushes return",
        },
        body: {
          ar: "تعليمة النداء تدفع عنوان العودة وتقفز لجسم الدالة.",
          en: "The call instruction pushes the return address and jumps to the function body.",
        },
        nodeIndex: 1,
        payload: "push return, jump",
      },
      {
        title: {
          ar: "3 · إطار يعمل",
          en: "3 · Frame at work",
        },
        body: {
          ar: "محليات المنادى في إطاره وحسابه في السجلات.",
          en: "The callee's locals sit in its frame; computation in registers.",
        },
        nodeIndex: 2,
        payload: "frame active",
      },
      {
        title: {
          ar: "4 · عودة تفك الإطار",
          en: "4 · Return tears down",
        },
        body: {
          ar: "النتيجة في سجل الإرجاع والإطار يختفي بتحريك مؤشر المكدس.",
          en: "Result in the return register; the frame vanishes by moving the stack pointer.",
        },
        nodeIndex: 3,
        payload: "RAX=7, frame gone",
      },
      {
        title: {
          ar: "5 · إغلاقة تنجو",
          en: "5 · Closure survives",
        },
        body: {
          ar: "بيئة ملتقطة على الكوْم تبقي متغيراتها حية بعد موت المنشئ.",
          en: "A captured heap environment keeps its variables alive after the creator dies.",
        },
        nodeIndex: 4,
        payload: "env alive on heap",
      },
    ],
  },
  "compilers/dataflow-analysis-liveness": {
    title: {
      ar: "محاكاة: حياة تدور في حلقة (Liveness in a Loop)",
      en: "Simulation: liveness circulating in a loop",
    },
    intro: {
      ar: "تتبع حياة متغيرات حلقة جمع عبر أسهمها الراجعة حتى تستقر المجموعات بنقطة ثابتة.",
      en: "Follow liveness of summation-loop variables across its back edge until sets stabilize at a fixed point.",
    },
    layout: "flow",
    nodes: [
      {
        id: "entry",
        label: {
          ar: "البداية (Entry)",
          en: "Entry",
        },
        role: {
          ar: "تعريفات أولى",
          en: "First definitions",
        },
        detail: {
          ar: "i وsum يُعرّفان هنا ويحيان لاستعمالات الحلقة والخروج.",
          en: "i and sum are defined here, live for loop and exit uses.",
        },
        examples: ["i=0", "sum=0"],
        hue: 265,
      },
      {
        id: "cond",
        label: {
          ar: "الشرط (Cond)",
          en: "Cond",
        },
        role: {
          ar: "يستعمل i وn",
          en: "Uses i and n",
        },
        detail: {
          ar: "حي عند مدخله كل ما تحتاجه الحلقة والخروج معًا.",
          en: "Live at its entry is everything loop and exit together need.",
        },
        examples: ["i", "n", "sum", "a"],
        hue: 230,
      },
      {
        id: "body",
        label: {
          ar: "الجسم (Body)",
          en: "Body",
        },
        role: {
          ar: "يستعمل ويعيد تعريف",
          en: "Uses and redefines",
        },
        detail: {
          ar: "يقرأ sum وa وi ثم يعيد تعريف sum وi لقيم التكرار التالي.",
          en: "Reads sum, a, i then redefines sum and i for the next iteration.",
        },
        examples: ["sum+=a[i]"],
        hue: 195,
      },
      {
        id: "backedge",
        label: {
          ar: "السهم الراجع (Back Edge)",
          en: "Back Edge",
        },
        role: {
          ar: "حياة تدور",
          en: "Liveness circulates",
        },
        detail: {
          ar: "حقائق الجسم تعود للشرط فتتسع مجموعاته حتى الاستقرار.",
          en: "Body facts flow back to the condition, widening its sets until stable.",
        },
        examples: ["body -> cond"],
        hue: 160,
      },
      {
        id: "exit",
        label: {
          ar: "الخروج (Exit)",
          en: "Exit",
        },
        role: {
          ar: "يستعمل sum فقط",
          en: "Uses only sum",
        },
        detail: {
          ar: "بعد الحلقة sum وحده حي؛ i وa يموتان عند الخروج.",
          en: "After the loop only sum is live; i and a die at exit.",
        },
        examples: ["return sum"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مجموعات فارغة",
          en: "1 · Empty sets",
        },
        body: {
          ar: "نبدأ بلا حقائق ونمشي عكسيًا من الخروج.",
          en: "Start with no facts and walk backward from exit.",
        },
        nodeIndex: 0,
        payload: "live = {}",
      },
      {
        title: {
          ar: "2 · الخروج يطلب sum",
          en: "2 · Exit demands sum",
        },
        body: {
          ar: "return sum يجعل sum حيًا عند مدخل الخروج.",
          en: "return sum makes sum live at exit entry.",
        },
        nodeIndex: 1,
        payload: "exit live-in {sum}",
      },
      {
        title: {
          ar: "3 · الشرط يجمع",
          en: "3 · Condition unions",
        },
        body: {
          ar: "حي الشرط اتحاد حاجتي الجسم والخروج: i وn وsum وa.",
          en: "Condition liveness unions body and exit needs: i, n, sum, a.",
        },
        nodeIndex: 2,
        payload: "cond {a,i,n,sum}",
      },
      {
        title: {
          ar: "4 · دوران يستقر",
          en: "4 · Circulation stabilizes",
        },
        body: {
          ar: "سهم راجع يعيد حقائق الجسم للشرط فلا جديد: نقطة ثابتة.",
          en: "The back edge returns body facts to the condition; nothing new: fixed point.",
        },
        nodeIndex: 3,
        payload: "stable",
      },
      {
        title: {
          ar: "5 · قرارات آمنة",
          en: "5 · Safe decisions",
        },
        body: {
          ar: "إسناد لا يحيا بعده يُحذف، وحيان معًا لا يشاركان سجلًا.",
          en: "A never-live assignment deletes; two co-live variables share no register.",
        },
        nodeIndex: 4,
        payload: "dead-code + regalloc input",
      },
    ],
  },
  "compilers/local-optimizations-constant-folding": {
    title: {
      ar: "محاكاة: كتلة تنهار لثابت (Block Collapsing)",
      en: "Simulation: a block collapsing to a constant",
    },
    intro: {
      ar: "تتبع كتلة خمس تعليمات تنهار بسلاسل طي وانتشار وحذف ميت إلى تعليمة واحدة.",
      en: "Follow a five-instruction block collapsing through folding, propagation, and dead deletion to one instruction.",
    },
    layout: "flow",
    nodes: [
      {
        id: "block",
        label: {
          ar: "الكتلة الأصلية (Block)",
          en: "Block",
        },
        role: {
          ar: "خمس تعليمات",
          en: "Five instructions",
        },
        detail: {
          ar: "x وy وz وw بسلسلة حسابات ثابتة المدخلات.",
          en: "x, y, z, w in a chain of constant-input computations.",
        },
        examples: ["x=2*3"],
        hue: 265,
      },
      {
        id: "fold",
        label: {
          ar: "الطي (Fold)",
          en: "Fold",
        },
        role: {
          ar: "ثابت في ثابت",
          en: "Constant in constant",
        },
        detail: {
          ar: "2*3 تصبح 6 وقت الترجمة بلا تعليمة تنفيذ.",
          en: "2*3 becomes 6 at compile time with no executed instruction.",
        },
        examples: ["x=6"],
        hue: 230,
      },
      {
        id: "propagate",
        label: {
          ar: "الانتشار (Propagate)",
          en: "Propagate",
        },
        role: {
          ar: "تعويض المعروف",
          en: "Substitute the known",
        },
        detail: {
          ar: "قيم x ثم y ثم z الثابتة تعوّض استعمالاتها فتطوى بدورها.",
          en: "Constant x, then y, then z substitute their uses and fold in turn.",
        },
        examples: ["y=7", "z=14"],
        hue: 195,
      },
      {
        id: "identity",
        label: {
          ar: "الهوية (Identity)",
          en: "Identity",
        },
        role: {
          ar: "جمع صفر",
          en: "Adding zero",
        },
        detail: {
          ar: "w=z+0 تصبح w=14 بهوية الجمع بعد الانتشار.",
          en: "w=z+0 becomes w=14 by additive identity after propagation.",
        },
        examples: ["w=14"],
        hue: 160,
      },
      {
        id: "dead",
        label: {
          ar: "حذف الميت (Dead Delete)",
          en: "Dead Delete",
        },
        role: {
          ar: "لا مستعمل باقٍ",
          en: "No user remains",
        },
        detail: {
          ar: "إسنادات x وy وz ماتت فتُحذف وتبقى تعليمة واحدة.",
          en: "x, y, z assignments died and delete; one instruction remains.",
        },
        examples: ["w = 14"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كتلة كاملة",
          en: "1 · Full block",
        },
        body: {
          ar: "خمس تعليمات بسلسلة اعتماد ثابتة من أولها.",
          en: "Five instructions in a constant dependency chain from the start.",
        },
        nodeIndex: 0,
        payload: "x=2*3; y=x+1; z=y*2; w=z+0",
      },
      {
        title: {
          ar: "2 · طي أول",
          en: "2 · First fold",
        },
        body: {
          ar: "2*3 تُحسب وقت الترجمة فتصبح x ثابتًا معروفًا.",
          en: "2*3 computes at compile time, making x a known constant.",
        },
        nodeIndex: 1,
        payload: "x=6",
      },
      {
        title: {
          ar: "3 · انتشار متسلسل",
          en: "3 · Chained propagation",
        },
        body: {
          ar: "تعويض x يطوي y وتعويض y يطوي z تباعًا.",
          en: "Substituting x folds y; substituting y folds z in turn.",
        },
        nodeIndex: 2,
        payload: "y=7, z=14",
      },
      {
        title: {
          ar: "4 · هوية تحسم",
          en: "4 · Identity settles",
        },
        body: {
          ar: "z+0 بهوية الجمع وقيمة z المعروفة يعطي w=14.",
          en: "z+0 by identity and known z gives w=14.",
        },
        nodeIndex: 3,
        payload: "w=14",
      },
      {
        title: {
          ar: "5 · ميت يُحذف",
          en: "5 · Dead deletes",
        },
        body: {
          ar: "لا مستعمل لـx وy وz بعد التعويض فتختفي إسناداتها.",
          en: "No users of x, y, z remain after substitution; their assignments vanish.",
        },
        nodeIndex: 4,
        payload: "w = 14 only",
      },
    ],
  },
  "compilers/loop-optimizations-inlining": {
    title: {
      ar: "محاكاة: حلقة تُحسّن على مراحل (Loop Optimization Stages)",
      en: "Simulation: a loop optimized in stages",
    },
    intro: {
      ar: "تتبع حلقة معالجة عناصر عبر نقل ثابت وفك وتوجيه متجهي حتى تعليمات SIMD عريضة.",
      en: "Follow an element-processing loop through invariant hoisting, unrolling, and vectorization to wide SIMD instructions.",
    },
    layout: "flow",
    nodes: [
      {
        id: "loop",
        label: {
          ar: "الحلقة الأصلية (Loop)",
          en: "Loop",
        },
        role: {
          ar: "حساب ثابت متكرر",
          en: "Repeated invariant",
        },
        detail: {
          ar: "كل تكرار يعيد حساب ثابت ويقفز ويفحص حدودًا.",
          en: "Each iteration recomputes an invariant, jumps, and checks bounds.",
        },
        examples: ["factor each time"],
        hue: 265,
      },
      {
        id: "licm",
        label: {
          ar: "نقل الثابت (LICM)",
          en: "LICM",
        },
        role: {
          ar: "مرة قبل الحلقة",
          en: "Once before the loop",
        },
        detail: {
          ar: "الثابت يُحسب مرة ويُقرأ من سجل داخل الحلقة.",
          en: "The invariant computes once and is read from a register inside.",
        },
        examples: ["factor hoisted"],
        hue: 230,
      },
      {
        id: "unroll",
        label: {
          ar: "الفك (Unroll)",
          en: "Unroll",
        },
        role: {
          ar: "أربعة عناصر بتكرار",
          en: "Four elements per iteration",
        },
        detail: {
          ar: "قفزات أقل وعمليات مستقلة أكثر لخط أنابيب المعالج.",
          en: "Fewer jumps and more independent operations for the pipeline.",
        },
        examples: ["x4 body"],
        hue: 195,
      },
      {
        id: "induction",
        label: {
          ar: "الاستقراء (Induction)",
          en: "Induction",
        },
        role: {
          ar: "جمع بدل ضرب",
          en: "Add instead of multiply",
        },
        detail: {
          ar: "عنوان العنصر يزيد بخطوة ثابتة جمعًا لا ضرب مؤشر.",
          en: "Element address grows by a constant step addition, not index multiplication.",
        },
        examples: ["addr += 8"],
        hue: 160,
      },
      {
        id: "simd",
        label: {
          ar: "المتجهي (SIMD)",
          en: "SIMD",
        },
        role: {
          ar: "تعليمة لعناصر كثيرة",
          en: "One instruction, many elements",
        },
        detail: {
          ar: "سجل عريض يعالج ثمانية عناصر بتعليمة ضرب واحدة.",
          en: "A wide register processes eight elements with one multiply instruction.",
        },
        examples: ["8-wide multiply"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حلقة ساذجة",
          en: "1 · Naive loop",
        },
        body: {
          ar: "ثابت يُعاد حسابه وقفزة وفحص حدود كل عنصر.",
          en: "Invariant recomputed, jump and bound check per element.",
        },
        nodeIndex: 0,
        payload: "per-element overhead",
      },
      {
        title: {
          ar: "2 · ثابت يخرج",
          en: "2 · Invariant exits",
        },
        body: {
          ar: "عامل القياس يُحسب قبل الحلقة مرة واحدة.",
          en: "The scale factor computes once before the loop.",
        },
        nodeIndex: 1,
        payload: "factor once",
      },
      {
        title: {
          ar: "3 · جسم يتكرر أربعًا",
          en: "3 · Body repeats fourfold",
        },
        body: {
          ar: "أربعة عناصر بتكرار وفحص حدود واحد وبقايا آمنة.",
          en: "Four elements per iteration, one bound check, safe remainder.",
        },
        nodeIndex: 2,
        payload: "unroll x4",
      },
      {
        title: {
          ar: "4 · عنوان يجمع",
          en: "4 · Address adds",
        },
        body: {
          ar: "مؤشر العنوان يزيد خطوة ثابتة بدل ضرب كل مرة.",
          en: "The address pointer adds a constant step instead of multiplying each time.",
        },
        nodeIndex: 3,
        payload: "addr += step",
      },
      {
        title: {
          ar: "5 · تعليمة عريضة",
          en: "5 · Wide instruction",
        },
        body: {
          ar: "SIMD يضرب ثمانية عناصر دفعة واحدة باستقلال مثبت.",
          en: "SIMD multiplies eight elements at once with proven independence.",
        },
        nodeIndex: 4,
        payload: "8 elements, 1 instruction",
      },
    ],
  },
  "compilers/instruction-selection-scheduling": {
    title: {
      ar: "محاكاة: تغطية وجدولة كتلة (Cover and Schedule)",
      en: "Simulation: covering and scheduling a block",
    },
    intro: {
      ar: "تتبع تعبير وصول مصفوفة يغطى بتعليمة عنونة معقدة ثم تجدول تحميلاته لإخفاء الذاكرة.",
      en: "Follow an array-access expression covered by a complex-addressing instruction, then its loads scheduled to hide memory.",
    },
    layout: "flow",
    nodes: [
      {
        id: "tree",
        label: {
          ar: "شجرة التعبير (Tree)",
          en: "Tree",
        },
        role: {
          ar: "جمع وضرب وتحميل",
          en: "Add, scale, load",
        },
        detail: {
          ar: "عقد تمثيل وسيط تنتظر تغطية بأنماط هدف.",
          en: "IR nodes awaiting cover by target patterns.",
        },
        examples: ["base + i*8"],
        hue: 265,
      },
      {
        id: "pattern",
        label: {
          ar: "النمط (Pattern)",
          en: "Pattern",
        },
        role: {
          ar: "عنونة معقدة",
          en: "Complex addressing",
        },
        detail: {
          ar: "نمط واحد يغطي ثلاث عقد بتعليمة تحميل واحدة.",
          en: "One pattern covers three nodes with a single load instruction.",
        },
        examples: ["[rbx+rcx*8+16]"],
        hue: 230,
      },
      {
        id: "deps",
        label: {
          ar: "الاعتماديات (Dependencies)",
          en: "Dependencies",
        },
        role: {
          ar: "بيانات وذاكرة",
          en: "Data and memory",
        },
        detail: {
          ar: "رسم يحدد ما يجوز تحريكه وما يجب أن يبقى مرتبًا.",
          en: "A graph bounding what may move and what must stay ordered.",
        },
        examples: ["use after def"],
        hue: 195,
      },
      {
        id: "schedule",
        label: {
          ar: "الجدولة (Schedule)",
          en: "Schedule",
        },
        role: {
          ar: "تحميلات مبكرة",
          en: "Early loads",
        },
        detail: {
          ar: "تحميلات تتقدم وحساب مستقل يملأ زمن وصولها.",
          en: "Loads hoist and independent computation fills their latency.",
        },
        examples: ["load, load, math"],
        hue: 160,
      },
      {
        id: "pipeline",
        label: {
          ar: "خط الأنابيب (Pipeline)",
          en: "Pipeline",
        },
        role: {
          ar: "عمل بلا انتظار فارغ",
          en: "Work without idle wait",
        },
        detail: {
          ar: "المعالج يعمل كل دورة بدل انتظار ذاكرة صامت.",
          en: "The processor works every cycle instead of silently waiting on memory.",
        },
        examples: ["no bubbles"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · شجرة تنتظر تغطية",
          en: "1 · Tree awaiting cover",
        },
        body: {
          ar: "تحميل وجمع وضرب عقدًا منفصلة في التمثيل الوسيط.",
          en: "Load, addition, and scaling as separate IR nodes.",
        },
        nodeIndex: 0,
        payload: "load(base+i*8+16)",
      },
      {
        title: {
          ar: "2 · نمط يدمج ثلاثًا",
          en: "2 · Pattern fuses three",
        },
        body: {
          ar: "عنونة معقدة تغطي العقد كلها بتعليمة واحدة.",
          en: "Complex addressing covers all nodes in one instruction.",
        },
        nodeIndex: 1,
        payload: "mov rax,[rbx+rcx*8+16]",
      },
      {
        title: {
          ar: "3 · اعتماديات ترسم",
          en: "3 · Dependencies drawn",
        },
        body: {
          ar: "استعمالات بعد تعريفاتها وقراءات لا تعبر كتابات متداخلة.",
          en: "Uses after definitions; reads never cross aliasing writes.",
        },
        nodeIndex: 2,
        payload: "dependency graph",
      },
      {
        title: {
          ar: "4 · تحميلات تتقدم",
          en: "4 · Loads hoist",
        },
        body: {
          ar: "تحميلان مستقلان أولًا وحساب مستقل بينهما وبين استعمالهما.",
          en: "Two independent loads first, independent computation between them and their uses.",
        },
        nodeIndex: 3,
        payload: "load, load, math, use",
      },
      {
        title: {
          ar: "5 · أنبوب ممتلئ",
          en: "5 · Pipeline full",
        },
        body: {
          ar: "ذاكرة تصل أثناء حساب فلا دورات انتظار فارغة.",
          en: "Memory arrives during computation; no idle wait cycles.",
        },
        nodeIndex: 4,
        payload: "no bubbles",
      },
    ],
  },
  "compilers/register-allocation-graph-coloring": {
    title: {
      ar: "محاكاة: تلوين رسم تداخل (Graph Coloring)",
      en: "Simulation: coloring an interference graph",
    },
    intro: {
      ar: "تتبع قيمًا افتراضية تتداخل حياتها فتتلون بسجلات حقيقية، وقيمة تُسرّب عند زمرة مستحيلة.",
      en: "Follow virtual values whose lifetimes interfere, colored with real registers, and one spilling at an impossible clique.",
    },
    layout: "flow",
    nodes: [
      {
        id: "values",
        label: {
          ar: "قيم افتراضية (Values)",
          en: "Values",
        },
        role: {
          ar: "كثيرة بلا سقف",
          en: "Many, unbounded",
        },
        detail: {
          ar: "التمثيل الوسيط يولّد قيمًا افتراضية بلا حد عدد سجلات.",
          en: "The IR generates virtual values with no register-count limit.",
        },
        examples: ["v1..v20"],
        hue: 265,
      },
      {
        id: "liveness",
        label: {
          ar: "الحياة (Liveness)",
          en: "Liveness",
        },
        role: {
          ar: "مديات متقاطعة",
          en: "Overlapping ranges",
        },
        detail: {
          ar: "مدى كل قيمة من تعريفها لآخر استعمال؛ التقاطع تداخل.",
          en: "Each value's range from definition to last use; overlap is interference.",
        },
        examples: ["live ranges"],
        hue: 230,
      },
      {
        id: "graph",
        label: {
          ar: "رسم التداخل (Graph)",
          en: "Graph",
        },
        role: {
          ar: "عقد وأسهم منع",
          en: "Nodes and forbidding edges",
        },
        detail: {
          ar: "سهم بين كل قيمتين متزامنتين يمنع مشاركة سجل.",
          en: "An edge between each simultaneous pair forbids register sharing.",
        },
        examples: ["interference"],
        hue: 195,
      },
      {
        id: "coloring",
        label: {
          ar: "التلوين (Coloring)",
          en: "Coloring",
        },
        role: {
          ar: "سجل لكل لون",
          en: "A register per color",
        },
        detail: {
          ar: "ألوان بعدد سجلات حقيقية ومتجاوران مختلفان دائمًا.",
          en: "Colors equal to real registers; neighbors always differ.",
        },
        examples: ["R1..R4"],
        hue: 160,
      },
      {
        id: "spill",
        label: {
          ar: "التسريب (Spill)",
          en: "Spill",
        },
        role: {
          ar: "قيمة لذاكرة",
          en: "A value to memory",
        },
        detail: {
          ar: "زمرة أكبر من سجلات تفرض أرخص قيمة لموقع ذاكرة.",
          en: "A clique larger than registers forces the cheapest value to a memory slot.",
        },
        examples: ["spill slot"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قيم بلا سقف",
          en: "1 · Unbounded values",
        },
        body: {
          ar: "عشرون قيمة افتراضية وأربعة سجلات حقيقية فقط.",
          en: "Twenty virtual values and only four real registers.",
        },
        nodeIndex: 0,
        payload: "20 values, 4 registers",
      },
      {
        title: {
          ar: "2 · مديات تتقاطع",
          en: "2 · Ranges overlap",
        },
        body: {
          ar: "حياة متزامنة عند نقاط كثيرة ترسم أسهم تداخل.",
          en: "Simultaneous liveness at many points draws interference edges.",
        },
        nodeIndex: 1,
        payload: "interference edges",
      },
      {
        title: {
          ar: "3 · حذف وتلوين جشع",
          en: "3 · Remove and greedy-color",
        },
        body: {
          ar: "عقد منخفضة الدرجة تُحذف لمكدس ثم تعود ملونة عكسيًا.",
          en: "Low-degree nodes remove to a stack, then return colored in reverse.",
        },
        nodeIndex: 2,
        payload: "stack coloring",
      },
      {
        title: {
          ar: "4 · زمرة مستحيلة",
          en: "4 · Impossible clique",
        },
        body: {
          ar: "خمس قيم متزامنة لا تتلون بأربعة سجلات مهما رتبنا.",
          en: "Five simultaneous values cannot color with four registers however ordered.",
        },
        nodeIndex: 3,
        payload: "clique 5 > 4",
      },
      {
        title: {
          ar: "5 · أرخص قيمة تُسرّب",
          en: "5 · Cheapest value spills",
        },
        body: {
          ar: "قيمة نادرة الاستعمال تذهب لذاكرة فيتلون الباقي كاملًا.",
          en: "A rarely used value goes to memory; the rest colors completely.",
        },
        nodeIndex: 4,
        payload: "spill rare, color rest",
      },
    ],
  },
  "compilers/linking-loading-elf-abi": {
    title: {
      ar: "محاكاة: رموز تُحل وعناوين تُصحح (Link and Load)",
      en: "Simulation: symbols resolved and addresses patched",
    },
    intro: {
      ar: "تتبع وحدتي ترجمة تجمعان برابط يحل رمزًا ويعيد توطين نداء، ثم محمّل يرسم التنفيذي ويبدأه.",
      en: "Follow two translation units merged by a linker resolving a symbol and relocating a call, then a loader mapping and starting the executable.",
    },
    layout: "flow",
    nodes: [
      {
        id: "units",
        label: {
          ar: "وحدات ترجمة (Units)",
          en: "Units",
        },
        role: {
          ar: "ملفات كائن مستقلة",
          en: "Independent object files",
        },
        detail: {
          ar: "كل ملف مصدري يترجم وحده بأقسامه ورموزه واحتياجاته.",
          en: "Each source file compiles alone with its sections, symbols, and needs.",
        },
        examples: ["main.o", "add.o"],
        hue: 265,
      },
      {
        id: "symbols",
        label: {
          ar: "الرموز (Symbols)",
          en: "Symbols",
        },
        role: {
          ar: "محتاج ومعرّف",
          en: "Needed and defined",
        },
        detail: {
          ar: "main يحتاج add وadd.o يعرّفها؛ خريطة حل واضحة.",
          en: "main needs add and add.o defines it; a clear resolution map.",
        },
        examples: ["U add", "T add"],
        hue: 230,
      },
      {
        id: "linker",
        label: {
          ar: "الرابط (Linker)",
          en: "Linker",
        },
        role: {
          ar: "جمع وحل وتصحيح",
          en: "Merge, resolve, patch",
        },
        detail: {
          ar: "أقسام تجمع ورموز تحل ومواضع نداء تصحح بعناوين نهائية.",
          en: "Sections merge, symbols resolve, call sites patch with final addresses.",
        },
        examples: ["relocation"],
        hue: 195,
      },
      {
        id: "executable",
        label: {
          ar: "التنفيذي (Executable)",
          en: "Executable",
        },
        role: {
          ar: "أقسام بعناوين",
          en: "Sections with addresses",
        },
        detail: {
          ar: "شيفرة وبيانات بمواضع نهائية ومكتبات ديناميكية معلنة.",
          en: "Code and data at final positions with declared dynamic libraries.",
        },
        examples: ["ELF"],
        hue: 160,
      },
      {
        id: "loader",
        label: {
          ar: "المحمّل (Loader)",
          en: "Loader",
        },
        role: {
          ar: "رسم وربط كسول",
          en: "Map and lazy-bind",
        },
        detail: {
          ar: "يرسم في ذاكرة عملية ويحل رموز مكتبات عند أول نداء.",
          en: "Maps into process memory and resolves library symbols at first call.",
        },
        examples: ["PLT/GOT"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ترجمة مستقلة",
          en: "1 · Independent compilation",
        },
        body: {
          ar: "ملفان يترجمان متوازيًا بلا معرفة عناوين بعضهما.",
          en: "Two files compile in parallel knowing neither's addresses.",
        },
        nodeIndex: 0,
        payload: "main.o + add.o",
      },
      {
        title: {
          ar: "2 · احتياج يقابل تعريفًا",
          en: "2 · Need meets definition",
        },
        body: {
          ar: "رمز add غير المعرف في main يجد تعريفه في add.o.",
          en: "Undefined add in main finds its definition in add.o.",
        },
        nodeIndex: 1,
        payload: "U add -> T add",
      },
      {
        title: {
          ar: "3 · عناوين تُصحح",
          en: "3 · Addresses patched",
        },
        body: {
          ar: "موضع نداء add يكتب إزاحته النهائية بعد وضع الأقسام.",
          en: "The add call site writes its final offset after section placement.",
        },
        nodeIndex: 2,
        payload: "relocated call",
      },
      {
        title: {
          ar: "4 · تنفيذي يكتمل",
          en: "4 · Executable complete",
        },
        body: {
          ar: "أقسام مجمعة بعناوين ومكتبات ديناميكية معلنة للتحميل.",
          en: "Merged sections with addresses and dynamic libraries declared for loading.",
        },
        nodeIndex: 3,
        payload: "ELF ready",
      },
      {
        title: {
          ar: "5 · تحميل وبدء",
          en: "5 · Load and start",
        },
        body: {
          ar: "نواة ومفسر ديناميكي يرسمان ويحلان كسولًا ثم يبدأ التنفيذ.",
          en: "Kernel and dynamic interpreter map and lazy-resolve, then execution starts.",
        },
        nodeIndex: 4,
        payload: "running",
      },
    ],
  },
  "compilers/jit-virtual-machines-bytecode": {
    title: {
      ar: "محاكاة: سخونة تترجم وافتراض يبطل (Hotness and Deopt)",
      en: "Simulation: hotness compiles, assumption breaks",
    },
    intro: {
      ar: "تتبع دالة تبدأ مفسرة ثم تسخن فتترجم بافتراض أنواع، ثم يبطل افتراض فتزال ترجمتها بأمان.",
      en: "Follow a function starting interpreted, heating up to compile with type assumptions, then an assumption breaking and safely deoptimizing.",
    },
    layout: "flow",
    nodes: [
      {
        id: "interp",
        label: {
          ar: "المفسر (Interpreter)",
          en: "Interpreter",
        },
        role: {
          ar: "كل شيفرة تبدأ هنا",
          en: "All code starts here",
        },
        detail: {
          ar: "تنفيذ بايت خطوة خطوة مع عدّ سخونة وملف أنواع.",
          en: "Bytecode execution step by step with hotness counting and type profiling.",
        },
        examples: ["bytecode loop"],
        hue: 265,
      },
      {
        id: "profile",
        label: {
          ar: "ملف التعريف (Profile)",
          en: "Profile",
        },
        role: {
          ar: "أنواع ونداءات واقعية",
          en: "Real types and calls",
        },
        detail: {
          ar: "وسيطان عددان دائمًا وموقع نداء أحادي الشكل.",
          en: "Two arguments always numbers, a monomorphic call site.",
        },
        examples: ["int, int"],
        hue: 230,
      },
      {
        id: "jit",
        label: {
          ar: "المحسّن الفوري (JIT)",
          en: "JIT",
        },
        role: {
          ar: "ترجمة ساخن فقط",
          en: "Compile hot only",
        },
        detail: {
          ar: "شيفرة آلة مباشرة بافتراضات وحراس رخيصة.",
          en: "Direct machine code with assumptions and cheap guards.",
        },
        examples: ["guarded fast path"],
        hue: 195,
      },
      {
        id: "guard",
        label: {
          ar: "الحارس (Guard)",
          en: "Guard",
        },
        role: {
          ar: "فحص افتراض رخيص",
          en: "Cheap assumption check",
        },
        detail: {
          ar: "نوع وسيط يفحص قبل مسار سريع في كل نداء.",
          en: "Argument type checked before the fast path on every call.",
        },
        examples: ["is int?"],
        hue: 160,
      },
      {
        id: "deopt",
        label: {
          ar: "إزالة التحسين (Deopt)",
          en: "Deopt",
        },
        role: {
          ar: "عودة آمنة لمفسر",
          en: "Safe return to interpreter",
        },
        detail: {
          ar: "إطار مفسر يعاد بناؤه ويكمل تنفيذ عام صحيح.",
          en: "Interpreter frame rebuilt; general correct execution continues.",
        },
        examples: ["rebuild frame"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تفسير وعدّ",
          en: "1 · Interpret and count",
        },
        body: {
          ar: "دالة تنفذ مفسرة وعداد سخونتها يرتفع كل نداء.",
          en: "Function executes interpreted; its hotness counter rises per call.",
        },
        nodeIndex: 0,
        payload: "counter rising",
      },
      {
        title: {
          ar: "2 · ملف أنواع يتثبت",
          en: "2 · Type profile settles",
        },
        body: {
          ar: "آلاف نداءات بوسيطين عددين بلا استثناء واحد.",
          en: "Thousands of calls with two numeric arguments, no exception.",
        },
        nodeIndex: 1,
        payload: "always int, int",
      },
      {
        title: {
          ar: "3 · ترجمة بافتراض",
          en: "3 · Compile with assumption",
        },
        body: {
          ar: "محسّن يولّد جمع أعداد مباشرًا بحارس نوع أوله.",
          en: "Optimizer generates direct numeric addition with a type guard first.",
        },
        nodeIndex: 2,
        payload: "fast path + guard",
      },
      {
        title: {
          ar: "4 · نص يبطل افتراضًا",
          en: "4 · Text breaks assumption",
        },
        body: {
          ar: "نداء بنص يفشل الحارس قبل أي نتيجة خاطئة.",
          en: "A text call fails the guard before any wrong result.",
        },
        nodeIndex: 3,
        payload: "guard failed",
      },
      {
        title: {
          ar: "5 · عودة آمنة",
          en: "5 · Safe return",
        },
        body: {
          ar: "إطار مفسر يعاد بناؤه وتنفيذ عام يكمل صحيحًا.",
          en: "Interpreter frame rebuilt and general execution continues correctly.",
        },
        nodeIndex: 4,
        payload: "deoptimized safely",
      },
    ],
  },
  "compilers/garbage-collection-runtime-memory": {
    title: {
      ar: "محاكاة: وسم وكنس وأجيال (Mark, Sweep, Generations)",
      en: "Simulation: mark, sweep, and generations",
    },
    intro: {
      ar: "تتبع كائنات تولد في جيل صغير، ناجون يرقّون لكبير، ودورة منقطعة تُكنس كاملة.",
      en: "Follow objects born in a young generation, survivors promoting to old, and a disconnected cycle swept whole.",
    },
    layout: "flow",
    nodes: [
      {
        id: "roots",
        label: {
          ar: "الجذور (Roots)",
          en: "Roots",
        },
        role: {
          ar: "مكدس وعامة وسجلات",
          en: "Stack, globals, registers",
        },
        detail: {
          ar: "نقاط بداية الحياة؛ ما لا يصل منها قمامة مهما بدا سليمًا.",
          en: "Liveness starting points; whatever is unreachable from them is garbage however sound it looks.",
        },
        examples: ["stack vars"],
        hue: 265,
      },
      {
        id: "young",
        label: {
          ar: "الجيل الصغير (Young)",
          en: "Young",
        },
        role: {
          ar: "تخصيص سريع وموت كثير",
          en: "Fast allocation, much death",
        },
        detail: {
          ar: "أغلب كائنات تموت هنا قبل جمع صغير تالٍ.",
          en: "Most objects die here before the next minor collection.",
        },
        examples: ["bump allocate"],
        hue: 230,
      },
      {
        id: "mark",
        label: {
          ar: "الوسم (Mark)",
          en: "Mark",
        },
        role: {
          ar: "مشي من جذور",
          en: "Walk from roots",
        },
        detail: {
          ar: "كل ما يُصل إليه يوسم حيًا عبر مراجع متسلسلة.",
          en: "Everything reached is marked live through chained references.",
        },
        examples: ["reachable"],
        hue: 195,
      },
      {
        id: "old",
        label: {
          ar: "الجيل الكبير (Old)",
          en: "Old",
        },
        role: {
          ar: "ناجون متكررون",
          en: "Repeated survivors",
        },
        detail: {
          ar: "كائنات عاشت جمعات صغيرة ترقّى وتجمع نادرًا.",
          en: "Objects surviving minor collections promote and collect rarely.",
        },
        examples: ["promoted"],
        hue: 160,
      },
      {
        id: "sweep",
        label: {
          ar: "الكنس (Sweep)",
          en: "Sweep",
        },
        role: {
          ar: "استعادة غير موسوم",
          en: "Reclaim unmarked",
        },
        detail: {
          ar: "دورة منقطعة وميت آخر يعودان مساحة حرة لتخصيص جديد.",
          en: "Disconnected cycle and other dead return as free space for new allocation.",
        },
        examples: ["free list"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ولادة في صغير",
          en: "1 · Born young",
        },
        body: {
          ar: "كائنات كثيرة تخصص بمؤشر متقدم رخيص في جيل صغير.",
          en: "Many objects allocate by cheap bump pointer in the young generation.",
        },
        nodeIndex: 0,
        payload: "allocate fast",
      },
      {
        title: {
          ar: "2 · أغلب يموت صغيرًا",
          en: "2 · Most die young",
        },
        body: {
          ar: "مراجع مؤقتات تسقط قبل جمع صغير تالٍ.",
          en: "Temporary references drop before the next minor collection.",
        },
        nodeIndex: 1,
        payload: "most unreachable",
      },
      {
        title: {
          ar: "3 · وسم من جذور",
          en: "3 · Mark from roots",
        },
        body: {
          ar: "مشي مراجع يوسم حيًا فقط وينقطع عن دورة ميتة.",
          en: "Reference walking marks only live and never reaches the dead cycle.",
        },
        nodeIndex: 2,
        payload: "marked live set",
      },
      {
        title: {
          ar: "4 · ناجون يرقّون",
          en: "4 · Survivors promote",
        },
        body: {
          ar: "قلائل ناجون ينسخون مضغوطين ويترقون لجيل كبير.",
          en: "Few survivors copy compactly and promote to the old generation.",
        },
        nodeIndex: 3,
        payload: "copy survivors",
      },
      {
        title: {
          ar: "5 · كنس يستعيد",
          en: "5 · Sweep reclaims",
        },
        body: {
          ar: "غير موسوم كله، دورة منقطعة ضمنه، يعود مساحة حرة.",
          en: "All unmarked, disconnected cycle included, returns as free space.",
        },
        nodeIndex: 4,
        payload: "reclaimed",
      },
    ],
  },
  "compilers/diagnostics-language-servers-incremental": {
    title: {
      ar: "محاكاة: ضغطة مفتاح لتشخيص (Keystroke to Diagnostic)",
      en: "Simulation: keystroke to diagnostic",
    },
    intro: {
      ar: "تتبع تعديلًا في محرر عبر خادم لغة: تحليل تزايدي وتشخيص دقيق وإكمال بلا تجميد مشروع ضخم.",
      en: "Follow an editor edit through a language server: incremental analysis, precise diagnostic, and completion without freezing a huge project.",
    },
    layout: "flow",
    nodes: [
      {
        id: "editor",
        label: {
          ar: "المحرر (Editor)",
          en: "Editor",
        },
        role: {
          ar: "تعديل وطلبات",
          en: "Edits and requests",
        },
        detail: {
          ar: "يرسل فروق ملف وطلبات إكمال وتعريف عبر LSP.",
          en: "Sends file diffs and completion and definition requests over LSP.",
        },
        examples: ["didChange"],
        hue: 265,
      },
      {
        id: "server",
        label: {
          ar: "خادم اللغة (Server)",
          en: "Server",
        },
        role: {
          ar: "تحليل مشروع",
          en: "Project analysis",
        },
        detail: {
          ar: "يستقبل تعديلات ويحلل بملفات ناقصة وأخطاء مؤقتة.",
          en: "Receives edits and analyzes with incomplete files and temporary errors.",
        },
        examples: ["LSP"],
        hue: 230,
      },
      {
        id: "incremental",
        label: {
          ar: "التزايدي (Incremental)",
          en: "Incremental",
        },
        role: {
          ar: "متغير فقط يعاد",
          en: "Only changed recomputes",
        },
        detail: {
          ar: "استعلامات مدخلاتها تغيرت فقط تعيد حسابها.",
          en: "Only queries whose inputs changed recompute.",
        },
        examples: ["demand queries"],
        hue: 195,
      },
      {
        id: "diagnostic",
        label: {
          ar: "التشخيص (Diagnostic)",
          en: "Diagnostic",
        },
        role: {
          ar: "موضع وسبب وإصلاح",
          en: "Position, cause, fix",
        },
        detail: {
          ar: "رسالة تعلّم بموضع مسطر ومتوقع وموجود واقتراح.",
          en: "A teaching message with underlined position, expected and found, and suggestion.",
        },
        examples: ["4 layers"],
        hue: 160,
      },
      {
        id: "completion",
        label: {
          ar: "الإكمال (Completion)",
          en: "Completion",
        },
        role: {
          ar: "عناصر بأنواع وتوثيق",
          en: "Items with types and docs",
        },
        detail: {
          ar: "اقتراحات سياقية من تحليل دلالي لا قاموس كلمات.",
          en: "Contextual suggestions from semantic analysis, not a word dictionary.",
        },
        examples: ["typed items"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حرف يُكتب",
          en: "1 · A character typed",
        },
        body: {
          ar: "محرر يرسل فرق تعديل صغيرًا لخادم لغة.",
          en: "Editor sends a small edit diff to the language server.",
        },
        nodeIndex: 0,
        payload: "didChange diff",
      },
      {
        title: {
          ar: "2 · استعلامات تتأثر",
          en: "2 · Queries affected",
        },
        body: {
          ar: "تحليل ملف معدل فقط واستعلامات تعتمد توقيعاته المتغيرة.",
          en: "Only the edited file's parse and queries depending on its changed signatures.",
        },
        nodeIndex: 1,
        payload: "affected queries",
      },
      {
        title: {
          ar: "3 · خطأ يظهر بدقة",
          en: "3 · Error appears precisely",
        },
        body: {
          ar: "تشخيص بموضع ومتوقع وموجود ينشر للمحرر فورًا.",
          en: "Diagnostic with position, expected, and found publishes to the editor immediately.",
        },
        nodeIndex: 2,
        payload: "diagnostic published",
      },
      {
        title: {
          ar: "4 · إكمال سياقي",
          en: "4 · Contextual completion",
        },
        body: {
          ar: "طلب إكمال يرد عناصر بأنواع وتوثيق من نطاق مؤشر.",
          en: "Completion request returns items with types and docs from cursor scope.",
        },
        nodeIndex: 3,
        payload: "typed completions",
      },
      {
        title: {
          ar: "5 · استجابة سريعة",
          en: "5 · Fast response",
        },
        body: {
          ar: "عشرات ميلي ثانية رغم مشروع ضخم بفضل تزايدية.",
          en: "Tens of milliseconds despite a huge project, thanks to incrementality.",
        },
        nodeIndex: 4,
        payload: "responsive editor",
      },
    ],
  },
  "compilers/dsl-transpilers-macros-metaprogramming": {
    title: {
      ar: "محاكاة: تحويل بخريطة مصدر (Transpile with Map)",
      en: "Simulation: transpiling with a source map",
    },
    intro: {
      ar: "تتبع شيفرة مصدرية تتحول لهدف بترويسة وإعادة تسمية، وخريطة تعيد مواضع أخطاء لأصلها.",
      en: "Follow source code transforming to a target with header and renaming, and a map returning error positions to origin.",
    },
    layout: "flow",
    nodes: [
      {
        id: "source",
        label: {
          ar: "المصدر (Source)",
          en: "Source",
        },
        role: {
          ar: "لغة كتبها إنسان",
          en: "Human-written language",
        },
        detail: {
          ar: "أسماء ومواضع أصلية يفهمها مطور ويصحح بها.",
          en: "Original names and positions a developer understands and debugs by.",
        },
        examples: ["let total"],
        hue: 265,
      },
      {
        id: "ast",
        label: {
          ar: "الشجرة (AST)",
          en: "AST",
        },
        role: {
          ar: "تحليل وتحويل",
          en: "Parse and transform",
        },
        detail: {
          ar: "عقد تتحول: إعادة تسمية وخفض بنى حديثة لأقدم.",
          en: "Nodes transform: renaming and lowering modern constructs to older.",
        },
        examples: ["transform"],
        hue: 230,
      },
      {
        id: "target",
        label: {
          ar: "الهدف (Target)",
          en: "Target",
        },
        role: {
          ar: "شيفرة مولّدة",
          en: "Generated code",
        },
        detail: {
          ar: "ترويسة مضافة وأسماء مشوهة ومواضع مزاحة عن أصل.",
          en: "Added header, mangled names, positions shifted from origin.",
        },
        examples: ["total_1"],
        hue: 195,
      },
      {
        id: "map",
        label: {
          ar: "خريطة المصدر (Map)",
          en: "Map",
        },
        role: {
          ar: "مقابلة مواضع وأسماء",
          en: "Position and name correspondence",
        },
        detail: {
          ar: "كل مقطع هدف مربوط بملف وسطر وعمود واسم أصلي.",
          en: "Each target segment linked to original file, line, column, and name.",
        },
        examples: ["line mapping"],
        hue: 160,
      },
      {
        id: "debug",
        label: {
          ar: "التصحيح (Debug)",
          en: "Debug",
        },
        role: {
          ar: "مواضع إنسانية",
          en: "Human positions",
        },
        detail: {
          ar: "مصحح يقف عند سطر أصلي بمتغيرات أصلية رغم تنفيذ مولّد.",
          en: "Debugger stops at original line with original variables despite generated execution.",
        },
        examples: ["original line"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مصدر إنساني",
          en: "1 · Human source",
        },
        body: {
          ar: "متغير total في سطر أول بلغة حديثة واضحة.",
          en: "Variable total on line one in a clear modern language.",
        },
        nodeIndex: 0,
        payload: "let total = ...",
      },
      {
        title: {
          ar: "2 · تحويل شجرة",
          en: "2 · Tree transform",
        },
        body: {
          ar: "إعادة تسمية وخفض بنى مع تسجيل مقابلة كل عقدة.",
          en: "Renaming and lowering constructs while recording each node's correspondence.",
        },
        nodeIndex: 1,
        payload: "rename + lower",
      },
      {
        title: {
          ar: "3 · هدف مزاح",
          en: "3 · Shifted target",
        },
        body: {
          ar: "ترويسة تزحزح سطورًا واسم يصبح total_1 غريبًا.",
          en: "Header shifts lines and the name becomes foreign total_1.",
        },
        nodeIndex: 2,
        payload: "generated line 2",
      },
      {
        title: {
          ar: "4 · خريطة تربط",
          en: "4 · Map links",
        },
        body: {
          ar: "سطر هدف ثانٍ يقابل أصليًا أول واسم total الأصلي.",
          en: "Target line two maps to original line one and original name total.",
        },
        nodeIndex: 3,
        payload: "2 -> 1, total",
      },
      {
        title: {
          ar: "5 · خطأ بموضع أصلي",
          en: "5 · Error at original position",
        },
        body: {
          ar: "مصحح وخطأ يظهران بلغة إنسان لا شيفرة مولّدة.",
          en: "Debugger and error appear in human language, not generated code.",
        },
        nodeIndex: 4,
        payload: "original position shown",
      },
    ],
  },
  "compilers/compiler-correctness-testing-production": {
    title: {
      ar: "محاكاة: فازينغ يكشف وتصغير يعزل (Fuzz and Reduce)",
      en: "Simulation: fuzzing discovers, reduction isolates",
    },
    intro: {
      ar: "تتبع برنامجًا عشوائيًا صالحًا يكشف اختلاف تحسين، ثم يصغّر آليًا حتى مثال أدنى يصلح ويحرس.",
      en: "Follow a valid random program exposing an optimization disagreement, then automatically reducing to a minimal example that gets fixed and guarded.",
    },
    layout: "flow",
    nodes: [
      {
        id: "generate",
        label: {
          ar: "التوليد (Generate)",
          en: "Generate",
        },
        role: {
          ar: "برامج صالحة عشوائية",
          en: "Valid random programs",
        },
        detail: {
          ar: "قواعد وقيود دلالية تولّد برامج تجتاز تحليلًا مبكرًا.",
          en: "Grammar and semantic constraints generate programs passing early analysis.",
        },
        examples: ["seeded corpus"],
        hue: 265,
      },
      {
        id: "differential",
        label: {
          ar: "الاختلافي (Differential)",
          en: "Differential",
        },
        role: {
          ar: "مستويان يجب اتفاقهما",
          en: "Two levels must agree",
        },
        detail: {
          ar: "برنامج نفسه بمستويي تحسين وسلوك ملاحظ يقارن.",
          en: "Same program at two optimization levels, observable behavior compared.",
        },
        examples: ["O0 vs O2"],
        hue: 230,
      },
      {
        id: "failure",
        label: {
          ar: "الفشل (Failure)",
          en: "Failure",
        },
        role: {
          ar: "نتيجتان مختلفتان",
          en: "Two different results",
        },
        detail: {
          ar: "اختلاف بلا سلوك غير معرف دليل خطأ تحويل.",
          en: "Disagreement without undefined behavior proves a transform bug.",
        },
        examples: ["42 vs 41"],
        hue: 195,
      },
      {
        id: "reduce",
        label: {
          ar: "التصغير (Reduce)",
          en: "Reduce",
        },
        role: {
          ar: "حذف مع بقاء فشل",
          en: "Delete while failure persists",
        },
        detail: {
          ar: "أجزاء تحذف وتبسط وكل خطوة تفحص بقاء اختلاف.",
          en: "Parts delete and simplify, each step checking disagreement persists.",
        },
        examples: ["1-minimal"],
        hue: 160,
      },
      {
        id: "guard",
        label: {
          ar: "الحراسة (Guard)",
          en: "Guard",
        },
        role: {
          ar: "اختبار دائم وإصلاح",
          en: "Permanent test and fix",
        },
        detail: {
          ar: "مثال أدنى يصلح تحويلًا ويدخل مجموعة فلا يعود خطؤه.",
          en: "Minimal example fixes the transform and enters the suite so its bug never returns.",
        },
        examples: ["regression test"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · توليد ببذرة",
          en: "1 · Seeded generation",
        },
        body: {
          ar: "برامج صالحة عشوائية ببذرة مسجلة تعيد إنتاج أي فشل.",
          en: "Valid random programs with a recorded seed reproducing any failure.",
        },
        nodeIndex: 0,
        payload: "seed corpus",
      },
      {
        title: {
          ar: "2 · مقارنة مستويين",
          en: "2 · Compare two levels",
        },
        body: {
          ar: "كل برنامج يجري بلا تحسين وبمحسّن وتقارن نتائجه.",
          en: "Each program runs unoptimized and optimized; results compare.",
        },
        nodeIndex: 1,
        payload: "O0 vs O2",
      },
      {
        title: {
          ar: "3 · اختلاف يظهر",
          en: "3 · Disagreement appears",
        },
        body: {
          ar: "نتيجتان مختلفتان بلا سلوك غير معرف: خطأ مؤكد.",
          en: "Two different results without undefined behavior: a certain bug.",
        },
        nodeIndex: 2,
        payload: "42 vs 41",
      },
      {
        title: {
          ar: "4 · تصغير آلي",
          en: "4 · Automatic reduction",
        },
        body: {
          ar: "حذف أجزاء وتبسيط مع بقاء اختلاف حتى أسطر قليلة.",
          en: "Deleting parts and simplifying while disagreement persists to a few lines.",
        },
        nodeIndex: 3,
        payload: "minimal case",
      },
      {
        title: {
          ar: "5 · إصلاح وحراسة",
          en: "5 · Fix and guard",
        },
        body: {
          ar: "تحويل يصلح ومثال أدنى اختبار حراسة دائم في مجموعة.",
          en: "Transform fixed; minimal example a permanent guard test in the suite.",
        },
        nodeIndex: 4,
        payload: "never returns",
      },
    ],
  },
  "compilers/compilers-capstone-mini-language": {
    title: {
      ar: "محاكاة: برنامج عرض عبر خط أنابيب كامل (Showcase Pipeline)",
      en: "Simulation: a showcase program through the full pipeline",
    },
    intro: {
      ar: "تتبع برنامج فيبوناتشي بلغة مصغرة من مواصفة ومعجمي ونحوي ودلالي وأنواع وتمثيل وتحسين لتنفيذ واختبار.",
      en: "Follow a Fibonacci program in a mini language from specification through lexer, parser, semantics, types, representation, and optimization to execution and testing.",
    },
    layout: "flow",
    nodes: [
      {
        id: "spec",
        label: {
          ar: "المواصفة (Spec)",
          en: "Spec",
        },
        role: {
          ar: "قواعد وأنواع ونطاقات",
          en: "Grammar, types, scopes",
        },
        detail: {
          ar: "عقد لغة يحكم بناء كل مرحلة وبرامج صحيحة وخاطئة متوقعة.",
          en: "A language contract governing every stage build and expected valid and invalid programs.",
        },
        examples: ["EBNF"],
        hue: 265,
      },
      {
        id: "front",
        label: {
          ar: "الواجهة الأمامية (Front End)",
          en: "Front End",
        },
        role: {
          ar: "معجمي ونحوي ودلالي",
          en: "Lexical, syntactic, semantic",
        },
        detail: {
          ar: "رموز بمواضع وشجرة وربط أسماء وفاحص أنواع بأخطاء مجمعة.",
          en: "Positioned tokens, tree, name resolution, and type checker with collected errors.",
        },
        examples: ["tokens", "AST", "types"],
        hue: 230,
      },
      {
        id: "ir",
        label: {
          ar: "التمثيل (IR)",
          en: "IR",
        },
        role: {
          ar: "كتل وتدفق وبايت",
          en: "Blocks, flow, bytecode",
        },
        detail: {
          ar: "تمثيل وسيط قابل فحص وتحسين بتحليلات مثبتة.",
          en: "Inspectable IR optimizable by proven analyses.",
        },
        examples: ["CFG", "SSA"],
        hue: 195,
      },
      {
        id: "opt",
        label: {
          ar: "التحسين (Optimize)",
          en: "Optimize",
        },
        role: {
          ar: "طي وحذف ميت آمن",
          en: "Safe folding and dead deletion",
        },
        detail: {
          ar: "تحسينان مثبتان واختلافي متفق مع تنفيذ غير محسن.",
          en: "Two proven optimizations with differential agreeing against unoptimized execution.",
        },
        examples: ["fold", "DCE"],
        hue: 160,
      },
      {
        id: "run",
        label: {
          ar: "التنفيذ والاختبار (Run/Test)",
          en: "Run/Test",
        },
        role: {
          ar: "عرض صحيح واختبارات خضراء",
          en: "Correct showcase, green tests",
        },
        detail: {
          ar: "برنامج عرض يطبع نتيجة صحيحة وذهبي واختلافي وفازينغ ناجحة.",
          en: "Showcase prints correct result; golden, differential, and fuzz tests pass.",
        },
        examples: ["fib(15)=610"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مواصفة وعرض",
          en: "1 · Spec and showcase",
        },
        body: {
          ar: "لغة موثقة وبرنامج فيبوناتشي هدف تصميم من البداية.",
          en: "Documented language and a Fibonacci program as design target from the start.",
        },
        nodeIndex: 0,
        payload: "spec + fib program",
      },
      {
        title: {
          ar: "2 · واجهة تفهم",
          en: "2 · Front end understands",
        },
        body: {
          ar: "رموز وشجرة وربط أسماء وأنواع بلا أخطاء مجمعة.",
          en: "Tokens, tree, name resolution, and types with no collected errors.",
        },
        nodeIndex: 1,
        payload: "typed AST",
      },
      {
        title: {
          ar: "3 · تمثيل يفحص",
          en: "3 · Representation inspected",
        },
        body: {
          ar: "كتل وتدفق وتمثيل وسيط يعرض بأعلام تصحيح.",
          en: "Blocks, flow, and IR displayed by debug flags.",
        },
        nodeIndex: 2,
        payload: "dump IR",
      },
      {
        title: {
          ar: "4 · تحسين يثبت",
          en: "4 · Optimization proves",
        },
        body: {
          ar: "طي وحذف ميت بتحليل واختلافي متفق النتائج.",
          en: "Folding and dead deletion by analysis with agreeing differential results.",
        },
        nodeIndex: 3,
        payload: "optimized = unoptimized",
      },
      {
        title: {
          ar: "5 · تنفيذ وشهادة",
          en: "5 · Execution and certificate",
        },
        body: {
          ar: "عرض صحيح واختبارات خضراء وروبرك وبوابات مجتازة.",
          en: "Correct showcase, green tests, rubric and gates passed.",
        },
        nodeIndex: 4,
        payload: "fib(15) = 610",
      },
    ],
  },
};
