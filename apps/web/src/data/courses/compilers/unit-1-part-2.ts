import type { CourseLesson } from "@/data/course-types";

export const compilersUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "ll-lr-parsing-generators",
    titleAr:
      "التحليل التنبؤي وLR (LL & LR Parsing): جداول FIRST/FOLLOW ومولدات المحللات (Parser Generators)",
    titleEn: "LL and LR parsing: FIRST/FOLLOW tables and parser generators",
    summaryAr:
      "المحللات اليدوية ليست الطريق الوحيد: نظرية التحليل تبني جداول قرار آليًا من القاعدة. نتعلم مجموعات FIRST وFOLLOW وبناء جدول LL(1) التنبؤي الذي يختار القاعدة برمز نظر واحد، وفكرة LR التي تؤجل القرار وتزيح وتختزل (Shift-Reduce) بمكدس حالات كما في yacc وBison، وصراعات الإزاحة والاختزال (Shift/Reduce Conflicts) وكيف تقرؤها، ونقارن مولدات مثل ANTLR وTree-sitter بالمحللات اليدوية لاختيار أداة لكل مشروع.",
    summaryEn:
      "Hand-written parsers are not the only road: parsing theory builds decision tables automatically from the grammar. We learn FIRST and FOLLOW sets and building an LL(1) predictive table choosing productions with one lookahead token, the LR idea deferring decisions with shift-reduce stack machines as in yacc and Bison, shift/reduce conflicts and how to read them, and compare generators like ANTLR and Tree-sitter with hand-written parsers to choose a tool per project.",
    duration: "75 دقيقة",
    source: "https://www.antlr.org/",
    prerequisitesAr: [
      "الدرس السابق: التحليل بالانحدار التكراري.",
      "قواعد BNF من درس القواعد؛ سنحسب مجموعات على أمثلة صغيرة.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Recursive descent and Pratt parsing.",
      "BNF grammars from the grammars lesson; we compute sets on small examples.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "حساب مجموعتي FIRST وFOLLOW لقاعدة صغيرة يدويًا.",
      "بناء جدول LL(1) وكشف تعارضاته وإصلاح القاعدة.",
      "تتبع محلل إزاحة واختزال LR على جملة بمكدس حالات.",
      "قراءة صراع إزاحة/اختزال وتحديد سببه في القاعدة.",
      "اختيار بين يدوي وANTLR وBison وTree-sitter بحسب الهدف.",
    ],
    objectivesEn: [
      "Compute FIRST and FOLLOW sets for a small grammar by hand.",
      "Build an LL(1) table, detect its conflicts, and fix the grammar.",
      "Trace an LR shift-reduce parser on a sentence with a state stack.",
      "Read a shift/reduce conflict and locate its cause in the grammar.",
      "Choose among hand-written, ANTLR, Bison, and Tree-sitter by goal.",
    ],
    explanationAr: [
      "المحلل التنبؤي LL(1) يسأل عند كل غير طرفي: أي قاعدة إنتاج أختار بالنظر لرمز واحد تالٍ؟ الجواب من مجموعتين: FIRST لما يمكن أن يبدأ به تفكيك، وFOLLOW لما يمكن أن يأتي بعد غير طرفي في جملة صحيحة. إن تقاطعت بدائل قاعدة في FIRST أو مع FOLLOW عند الفراغ، فالقاعدة ليست LL(1) وتحتاج إعادة هيكلة: عاملة مشتركة يسارية (Left Factoring) أو إزالة تكرار يساري.",
      "محللات LR تقلب الاستراتيجية: لا تقرر مبكرًا، بل تزيح الرموز إلى مكدس (Shift) حتى تتعرف نهاية قاعدة إنتاج فتختزلها (Reduce) إلى غير طرفيها. الحالات تلخص ما رأيناه وما نتوقعه، والجدول مولّد آليًا من القاعدة. LR أقوى من LL: يقبل قواعد بتكرار يساري طبيعي ويؤجل القرار حتى تتوفر معلومات كافية، ولهذا بنيت عليه مولدات yacc وBison التي صنعت محللات C وC++ لعقود.",
      "الصراع (Conflict) لحظة لا يعرف الجدول هل يزيح أم يختزل، وغالبًا سببه غموض في القاعدة مثل else المتداخلة أو عوامل بلا أسبقية معلنة. مولدات LR تبلّغ عن الصراعات وتحسم افتراضيًا بالإزاحة؛ المحترف يقرأ تقرير الصراع ويفهم أي جملة تسببه بدل تجاهله، لأن حسمًا صامتًا خاطئًا يعني لغة مختلفة عما قصدت.",
      "المشهد الحديث متنوع: ANTLR يولد محللات LL(*) قوية بتشخيصات جيدة وشعبية في أدوات اللغات، وTree-sitter يبني محللات تزايدية (Incremental) تعيد تحليل الجزء المتغير فقط داخل المحررات مع تحمل أخطاء ممتاز، والمحللات اليدوية تهيمن على لغات الإنتاج الكبرى لتشخيصاتها وسرعتها. اختيار الأداة قرار مشروع: سرعة تطوير أم تحكم أم تزايدية محرر.",
    ],
    explanationEn: [
      "An LL(1) predictive parser asks at each nonterminal: which production do I choose looking at one next token? The answer comes from two sets: FIRST, what an expansion can start with, and FOLLOW, what can come after a nonterminal in a valid sentence. If alternatives overlap in FIRST, or with FOLLOW when empty is possible, the grammar is not LL(1) and needs restructuring: left factoring or left-recursion removal.",
      "LR parsers flip the strategy: they do not decide early; they shift tokens onto a stack until recognizing a production's end, then reduce it to its nonterminal. States summarize what was seen and what is expected, and the table is generated automatically from the grammar. LR is stronger than LL: it accepts natural left recursion and defers decisions until enough information exists, which is why yacc and Bison generators built C and C++ parsers for decades.",
      "A conflict is a moment the table does not know whether to shift or reduce, usually caused by grammar ambiguity like dangling else or operators without declared precedence. LR generators report conflicts and default to shift; the professional reads the conflict report and understands which sentence causes it instead of ignoring it, because a silently wrong resolution means a different language than intended.",
      "The modern landscape is varied: ANTLR generates strong LL(*) parsers with good diagnostics, popular in language tooling; Tree-sitter builds incremental parsers re-parsing only the changed region inside editors with excellent error tolerance; hand-written parsers dominate major production languages for diagnostics and speed. Tool choice is a project decision: development speed, control, or editor incrementality.",
    ],
    sections: [
      {
        title: {
          ar: "FIRST وFOLLOW على قاعدة صغيرة",
          en: "FIRST and FOLLOW on a small grammar",
        },
        paragraphs: {
          ar: [
            "قاعدة: S → A b | c وA → a | ε. مجموعة FIRST(A) هي {a, ε} لأن A قد تفرغ، وFIRST(S) هي {a, b, c} لأن فراغ A يجعل b بداية ممكنة. وFOLLOW(A) هي {b} لأن b تأتي بعد A. بهذه المجموعات يبني الجدول قراره: عند S ورمز b اختر قاعدة A b مع فراغ A.",
            "الحساب خوارزمية نقطة ثابتة (Fixed Point): كرر تحديث المجموعات حتى تستقر. كل مولد محللات يفعل هذا آليًا، لكن حسابه يدويًا مرة يجعل تقارير التعارض مفهومة لا سحرية.",
          ],
          en: [
            "Grammar: S → A b | c and A → a | ε. FIRST(A) is {a, ε} because A can vanish, and FIRST(S) is {a, b, c} because A's emptiness makes b a possible start. FOLLOW(A) is {b} because b follows A. With these sets the table decides: at S with token b, choose production A b with A empty.",
            "Computation is a fixed-point algorithm: repeat updating sets until stable. Every parser generator does this automatically, but computing it by hand once makes conflict reports understandable, not magic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# FIRST sets by fixed-point iteration (mini grammar)\ngrammar = {'S': [['A','b'], ['c']], 'A': [['a'], []]}\nfirst = {nt: set() for nt in grammar}\nchanged = True\nwhile changed:\n    changed = False\n    for nt, prods in grammar.items():\n        for prod in prods:\n            if not prod:\n                add = {'eps'}\n            elif prod[0] in grammar:\n                add = first[prod[0]] - {'eps'}\n                if 'eps' in first[prod[0]] and len(prod) > 1:\n                    add = add | {prod[1]}\n            else:\n                add = {prod[0]}\n            if not add <= first[nt]:\n                first[nt] |= add; changed = True\nfor nt in grammar: print('FIRST(%s) =' % nt, sorted(first[nt]))",
          explanation: {
            ar: "نقطة ثابتة: كرر حتى لا يتغير شيء.",
            en: "Fixed point: repeat until nothing changes.",
          },
          expectedOutput: "FIRST(S) = ['a', 'b', 'c']\nFIRST(A) = ['a', 'eps']",
        },
        table: {
          title: {
            ar: "قرار: أي محلل لمشروعك؟",
            en: "Decision: which parser for your project?",
          },
          headers: {
            ar: ["الأداة", "قوتها", "ثمنها"],
            en: ["Tool", "Strength", "Cost"],
          },
          rows: [
            {
              cellsAr: [
                "يدوي انحدار/برات",
                "تشخيصات وسرعة وتحكم",
                "شيفرة أكثر وصيانة يدوية",
              ],
              cellsEn: [
                "Hand-written descent/Pratt",
                "Diagnostics, speed, control",
                "More code, manual upkeep",
              ],
            },
            {
              cellsAr: [
                "ANTLR",
                "قواعد معلنة وتطوير سريع",
                "اعتمادية تشغيل وتوليد",
              ],
              cellsEn: [
                "ANTLR",
                "Declared grammar, fast development",
                "Runtime and generation dependency",
              ],
            },
            {
              cellsAr: [
                "Bison (LALR)",
                "قواعد يسارية طبيعية ونضج",
                "صراعات وتشخيصات أصعب",
              ],
              cellsEn: [
                "Bison (LALR)",
                "Natural left recursion, maturity",
                "Conflicts, harder diagnostics",
              ],
            },
            {
              cellsAr: [
                "Tree-sitter",
                "تزايدية محررات وتحمل أخطاء",
                "منحنى تعلم ونظام خاص",
              ],
              cellsEn: [
                "Tree-sitter",
                "Editor incrementality, error tolerance",
                "Learning curve, own ecosystem",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: LL وLR اسمان لاتجاهي قراءة وبناء",
            en: "Note: LL and LR name reading and building directions",
          },
          body: {
            ar: "الحرف الأول اتجاه مسح المدخل يسارًا ليمين في الاثنين، والثاني اتجاه الاشتقاق: أيسر في LL وأيمن معكوس في LR.",
            en: "The first letter is input scan direction, left to right in both; the second is derivation direction: leftmost in LL, rightmost reversed in LR.",
          },
        },
      },
      {
        title: {
          ar: "إزاحة واختزال بمكدس",
          en: "Shift and reduce with a stack",
        },
        paragraphs: {
          ar: [
            "حلل 1 + 2 بقاعدة تعبير يسارية: أزح 1 واختزلها عاملًا ثم حدًا ثم تعبيرًا، أزح +، أزح 2 واختزلها حتى حد، ثم اختزل expr + term تعبيرًا كاملًا. المكدس ذاكرة القرار المؤجل: لا التزام بشكل الشجرة حتى تكتمل قاعدة إنتاج.",
            "لهذا يقبل LR التكرار اليساري طبيعيًا بينما يخنق LL: القرار بعد رؤية الطرفين لا قبلهما. الثمن جداول حالات ضخمة ورسائل خطأ أضعف تاريخيًا، عالجتها المولدات الحديثة جزئيًا.",
          ],
          en: [
            "Parse 1 + 2 with a left-recursive expression grammar: shift 1, reduce it to factor, term, expression; shift +; shift 2 and reduce to term; then reduce expr + term to a full expression. The stack is deferred-decision memory: no commitment to tree shape until a production completes.",
            "That is why LR accepts left recursion naturally while LL chokes on it: the decision comes after seeing both operands, not before. The cost is huge state tables and historically weaker error messages, partly addressed by modern generators.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Shift-reduce trace for 1 + 2 (simplified)\nsteps = [\n ('shift 1', ['1']),\n ('reduce factor->1, term->factor, expr->term', ['expr']),\n ('shift +', ['expr','+']),\n ('shift 2', ['expr','+','2']),\n ('reduce term->2', ['expr','+','term']),\n ('reduce expr->expr+term', ['expr']),\n ('accept', ['expr']),\n]\nfor action, stack in steps:\n    print(f'{action:45s} stack={stack}')",
          explanation: {
            ar: "المكدس يحمل القرار المؤجل حتى اكتمال قاعدة.",
            en: "The stack holds deferred decisions until a production completes.",
          },
          expectedOutput:
            "shift 1                                       stack=['1']\nreduce factor->1, term->factor, expr->term    stack=['expr']\nshift +                                       stack=['expr', '+']\nshift 2                                       stack=['expr', '+', '2']\nreduce term->2                                stack=['expr', '+', 'term']\nreduce expr->expr+term                        stack=['expr']\naccept                                        stack=['expr']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ تقرير الصراع كجملة مثال",
            en: "Tip: read a conflict report as an example sentence",
          },
          body: {
            ar: "كل صراع يقابله مدخل يثيره؛ ابنِ ذلك المدخل واختبر أي حسم تريده لغتك فعلًا.",
            en: "Every conflict has an input triggering it; construct that input and test which resolution your language truly wants.",
          },
        },
      },
      {
        title: {
          ar: "صراع else المتداخلة في الجدول",
          en: "Dangling-else conflict in the table",
        },
        paragraphs: {
          ar: [
            "عند رؤية else بعد جملة if داخلية مكتملة، الجدول محتار: إزاحة تربط else بالداخلية، واختزال يغلق الداخلية ويربطها بالخارجية. حسم الإزاحة الافتراضي يطابق قاعدة أقرب if، فهو صراع حميد موثق في قواعد C وJava. الصراع الخبيث ما لا تعرف جملته أو حسمه المقصود.",
            "القاعدة المهنية: صفر صراعات غير مفسرة. كل صراع إما يزال بإعادة هيكلة أو يوثق بحسم مقصود واختبار يثبته.",
          ],
          en: [
            "Seeing else after a complete inner if statement, the table hesitates: shifting binds else to the inner if, reducing closes the inner and binds it to the outer. The default shift resolution matches the nearest-if rule, so it is a benign conflict documented in C and Java grammars. A malignant conflict is one whose sentence or intended resolution you do not know.",
            "The professional rule: zero unexplained conflicts. Each conflict is either removed by restructuring or documented with intended resolution and a test proving it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Dangling else: shift binds to inner if (nearest-if rule)\nsrc = 'if a: if b: s1 else: s2'\nprint(src)\nprint('shift  -> else belongs to inner if b  (standard)')\nprint('reduce -> else belongs to outer if a  (rejected)')",
          explanation: {
            ar: "حسم الإزاحة يجسد قاعدة أقرب if.",
            en: "Shift resolution embodies the nearest-if rule.",
          },
          expectedOutput: "if a: if b: s1 else: s2\nshift  -> else belongs to inner if b  (standard)\nreduce -> else belongs to outer if a  (rejected)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تجاهل تحذيرات المولد دين لغوي",
            en: "Warning: ignoring generator warnings is language debt",
          },
          body: {
            ar: "صراع مهمل اليوم لغة مختلفة غدًا عما توثقه؛ عالجه أو وثّقه فورًا.",
            en: "A neglected conflict today is a different language tomorrow than documented; fix or document it now.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حفظ FIRST/FOLLOW دون فهم الفراغ",
          en: "Memorizing FIRST/FOLLOW without emptiness",
        },
        body: {
          ar: "الرمز الفارغ ε هو ما يربط المجموعتين؛ أغلب أخطاء الجداول منه.",
          en: "The empty symbol ε links the two sets; most table errors come from it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اعتبار LR أقوى يعني دائمًا أفضل",
          en: "Assuming stronger LR always means better",
        },
        body: {
          ar: "القوة النظرية لا تعوض تشخيصات ضعيفة أو صراعات غامضة في مشروعك.",
          en: "Theoretical power does not compensate weak diagnostics or murky conflicts in your project.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توليد محلل بلا اختبارات قاعدة",
          en: "Generating a parser without grammar tests",
        },
        body: {
          ar: "القاعدة شيفرة؛ كل إنتاج وصراع يحتاج اختبار قبول ورفض.",
          en: "A grammar is code; every production and conflict needs accept and reject tests.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب وابنِ جدولًا",
          en: "Compute and build a table",
        },
        prompt: {
          ar: "للقاعدة E → T E' وE' → + T E' | ε وT → number | ( E ) احسب FIRST وFOLLOW وابنِ جدول LL(1).",
          en: "For E → T E', E' → + T E' | ε, T → number | ( E ), compute FIRST and FOLLOW and build the LL(1) table.",
        },
        requirements: {
          ar: [
            "مجموعات كل غير طرفي مع تعليل الفراغ.",
            "خلايا الجدول الممتلئة وسبب كل اختيار.",
          ],
          en: [
            "Sets per nonterminal with emptiness justification.",
            "Filled table cells and each choice's reason.",
          ],
        },
        hint: {
          ar: "FOLLOW(E') يرث FOLLOW(E) لأن E' في نهاية قاعدة E.",
          en: "FOLLOW(E') inherits FOLLOW(E) because E' ends E's production.",
        },
        solution: {
          language: "python",
          code: "print('FIRST(E)=FIRST(T)={number,(}')\nprint(\"FIRST(E')={+,eps}\")\nprint(\"FOLLOW(E)={),$}  FOLLOW(E')={),$}  FOLLOW(T)={+,),$}\")\nprint(\"table: E[number]=T E'  E[(]=T E'  E'[+]=+ T E'  E'[)]=eps\")",
          explanation: {
            ar: "لا تعارض: بدائل E' منفصلة بـ+ مقابل قوس ونهاية.",
            en: "No conflict: E' alternatives separate by + versus parenthesis and end.",
          },
        },
      },
      {
        title: {
          ar: "اختر أداة لمحرر شيفرة",
          en: "Choose a tool for a code editor",
        },
        prompt: {
          ar: "تبني تلوين نحو وطي كتل داخل محرر لملفات كبيرة تُعدّل حرفًا حرفًا مع أخطاء مؤقتة كثيرة. اختر بين يدوي وANTLR وTree-sitter وعلل.",
          en: "You build syntax highlighting and block folding in an editor for large files edited character by character with many temporary errors. Choose among hand-written, ANTLR, and Tree-sitter, and justify.",
        },
        requirements: {
          ar: [
            "معايير: تزايدية، تحمل أخطاء، سرعة، صيانة.",
            "قرار نهائي وشرط يغيره.",
          ],
          en: [
            "Criteria: incrementality, error tolerance, speed, maintenance.",
            "Final decision and a condition that would change it.",
          ],
        },
        hint: {
          ar: "المحرر يحتاج إعادة تحليل الجزء المتغير فقط وشجرة رغم الأخطاء.",
          en: "Editors need re-parsing only the changed region and a tree despite errors.",
        },
        solution: {
          language: "python",
          code: "choice = 'Tree-sitter: incremental reparse + error-tolerant trees'\nprint(choice)\nprint('changes if: batch compiler with rich diagnostics -> hand-written')",
          explanation: {
            ar: "التزايدية وتحمل الأخطاء صُممتا لهذا السيناريو بالذات.",
            en: "Incrementality and error tolerance were designed for exactly this scenario.",
          },
        },
      },
    ],
    takeawaysAr: [
      "FIRST بداية ممكنة وFOLLOW ما يأتي بعد، وبهما جدول LL(1).",
      "LR يؤجل القرار بإزاحة واختزال فيقبل تكرارًا يساريًا طبيعيًا.",
      "الصراع سؤال قاعدة لا ضجيج مولد؛ فسّره أو أزله.",
      "ANTLR سرعة تطوير وTree-sitter تزايدية محررات ويدوي تحكم وتشخيص.",
      "القاعدة شيفرة تختبر قبولًا ورفضًا وصراعات.",
    ],
    takeawaysEn: [
      "FIRST is possible starts, FOLLOW what comes after; together the LL(1) table.",
      "LR defers decisions by shift-reduce, accepting natural left recursion.",
      "A conflict is a grammar question, not generator noise; explain or remove it.",
      "ANTLR for development speed, Tree-sitter for editor incrementality, hand-written for control and diagnostics.",
      "A grammar is code tested for acceptance, rejection, and conflicts.",
    ],
    glossary: [
      {
        term: "مجموعة FIRST",
        definition: {
          ar: "رموز يمكن أن يبدأ بها تفكيك غير طرفي.",
          en: "Tokens an expansion of a nonterminal can start with.",
        },
      },
      {
        term: "مجموعة FOLLOW",
        definition: {
          ar: "رموز يمكن أن تأتي بعد غير طرفي.",
          en: "Tokens that can come after a nonterminal.",
        },
      },
      {
        term: "الإزاحة والاختزال (Shift-Reduce)",
        definition: {
          ar: "دفع رمز للمكدس أو طي قاعدة مكتملة.",
          en: "Pushing a token or folding a completed production.",
        },
      },
      {
        term: "الصراع (Conflict)",
        definition: {
          ar: "حيرة الجدول بين إزاحة واختزال أو اختزالين.",
          en: "Table indecision between shift and reduce, or two reduces.",
        },
      },
      {
        term: "التحليل التزايدي (Incremental Parsing)",
        definition: {
          ar: "إعادة تحليل الجزء المتغير فقط من ملف.",
          en: "Re-parsing only the changed region of a file.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Parser tool landscape\ntools = {\n 'hand-written': 'diagnostics + speed + control',\n 'ANTLR': 'declared grammar, fast development',\n 'Bison': 'LALR, natural left recursion',\n 'Tree-sitter': 'incremental, error-tolerant, editors',\n}\nfor k,v in tools.items(): print(f'{k:14s} {v}')",
    quiz: [
      {
        questionAr:
          "غير طرفي قد يفرغ وبديله يبدأ برمز في FOLLOW له. النتيجة في LL(1):",
        questionEn:
          "A nonterminal can vanish and its alternative starts with a token in its FOLLOW. LL(1) result:",
        optionsAr: [
          "تعارض جدول يحتاج إعادة هيكلة",
          "جدول سليم دائمًا",
          "خطأ معجمي",
          "صراع إزاحة",
        ],
        optionsEn: [
          "Table conflict needing restructuring",
          "Always a sound table",
          "Lexical error",
          "Shift conflict",
        ],
        answer: 0,
        explanationAr: "تقاطع FIRST البديل مع FOLLOW عند الفراغ تعارض.",
        explanationEn:
          "Alternative FIRST overlapping FOLLOW with emptiness is a conflict.",
      },
      {
        questionAr: "لماذا يقبل LR التكرار اليساري طبيعيًا؟",
        questionEn: "Why does LR accept left recursion naturally?",
        optionsAr: [
          "لأنه بلا مكدس",
          "يقرر بعد رؤية الطرفين بالإزاحة والاختزال",
          "لأنه يتجاهل القاعدة",
          "لأنه معجمي",
        ],
        optionsEn: [
          "It has no stack",
          "It decides after seeing both operands via shift-reduce",
          "It ignores the grammar",
          "It is lexical",
        ],
        answer: 1,
        explanationAr: "تأجيل القرار جوهر قوة LR.",
        explanationEn: "Deferred decision is the core of LR power.",
      },
      {
        questionAr: "صراع إزاحة/اختزال في else المتداخلة حسمه القياسي:",
        questionEn:
          "The standard resolution of the dangling-else shift/reduce conflict:",
        optionsAr: [
          "اختزال دائمًا",
          "رفض البرنامج",
          "إزاحة تربط else بأقرب if",
          "حذف else",
        ],
        optionsEn: [
          "Always reduce",
          "Reject the program",
          "Shift, binding else to the nearest if",
          "Delete the else",
        ],
        answer: 2,
        explanationAr: "الإزاحة تجسد قاعدة أقرب if.",
        explanationEn: "Shifting embodies the nearest-if rule.",
      },
      {
        questionAr:
          "محرر يعيد تحليل حرف معدل في ملف ضخم مع أخطاء مؤقتة. الأنسب:",
        questionEn:
          "An editor re-parsing an edited character in a huge file with temporary errors. Best fit:",
        optionsAr: [
          "Bison وحده",
          "محلل بلا استعادة",
          "تعابير نمطية فقط",
          "Tree-sitter التزايدي المتحمل للأخطاء",
        ],
        optionsEn: [
          "Bison alone",
          "A parser without recovery",
          "Regular expressions only",
          "Incremental, error-tolerant Tree-sitter",
        ],
        answer: 3,
        explanationAr: "التزايدية وتحمل الأخطاء مصممتان للمحررات.",
        explanationEn:
          "Incrementality and error tolerance are designed for editors.",
      },
    ],
  },
  {
    slug: "semantic-analysis-symbol-tables",
    titleAr:
      "التحليل الدلالي (Semantic Analysis): جداول الرموز (Symbol Tables) والنطاقات (Scopes) وربط الأسماء",
    titleEn: "Semantic analysis: symbol tables, scopes, and name resolution",
    summaryAr:
      "الشجرة السليمة شكلًا قد تكون بلا معنى: اسم غير معرف، إعادة تعريف، استعمال قبل إعلان. التحليل الدلالي (Semantic Analysis) يمشي على شجرة النحو المجردة بجدول رموز (Symbol Table) مكدس النطاقات (Scopes) يربط كل استعمال بتعريفه، ويكشف التظليل (Shadowing) وإعادة التعريف والاستعمالات الميتة، ويجهز الشجرة المزينة (Decorated AST) لفحص الأنواع وتوليد الشيفرة. نبني محللًا دلاليًا كاملًا للغة مصغرة بزائر شجرة (AST Visitor).",
    summaryEn:
      "A well-shaped tree may still be meaningless: an undefined name, a redefinition, a use before declaration. Semantic analysis walks the AST with a symbol table of stacked scopes binding each use to its definition, detecting shadowing, redefinition, and dead uses, preparing a decorated AST for type checking and code generation. We build a complete semantic analyzer for a mini language with an AST visitor.",
    duration: "75 دقيقة",
    source: "https://craftinginterpreters.com/resolving-and-binding.html",
    prerequisitesAr: [
      "الدرس السابق: التحليل التنبؤي وLR.",
      "شجرة نحو مجردة من دروس التحليل؛ سنمثلها بقواميس Python.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: LL and LR parsing.",
      "ASTs from the parsing lessons; we represent them as Python dicts.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "بناء جدول رموز بنطاقات متداخلة وإدخال وبحث وتظليل صحيح.",
      "ربط كل استعمال اسم بتعريفه وكشف غير المعرف وإعادة التعريف.",
      "التمييز بين النطاق المعجمي والديناميكي وأثره في الإغلاقات.",
      "تنفيذ زائر شجرة يجمع الأخطاء الدلالية كلها دون توقف مبكر.",
      "تزيين الشجرة بمعلومات تخدم فحص الأنواع وتوليد الشيفرة.",
    ],
    objectivesEn: [
      "Build a symbol table with nested scopes, correct insertion, lookup, and shadowing.",
      "Bind each name use to its definition and detect undefined names and redefinitions.",
      "Distinguish lexical from dynamic scoping and its effect on closures.",
      "Implement a tree visitor collecting all semantic errors without early stopping.",
      "Decorate the tree with information serving type checking and code generation.",
    ],
    explanationAr: [
      "جدول الرموز (Symbol Table) قاموس من الاسم إلى معلوماته: نوعه وموضع تعريفه ونوعه البرمجي وعنوانه لاحقًا. لكن الاسم الواحد قد يعني أشياء مختلفة في أماكن مختلفة، فالجدول مكدس نطاقات (Scope Stack): كل كتلة ودالة تدفع نطاقًا جديدًا وتسحبه عند الخروج، والبحث يبدأ من الأعمق إلى الخارج. التظليل (Shadowing) تعريف داخلي يخفي خارجيًا بالاسم نفسه، مشروع غالبًا ومصدر أخطاء صامتة أحيانًا.",
      "ربط الأسماء (Name Resolution) يحوّل كل استعمال من مجرد نص إلى إشارة لتعريف بعينه. بعد الربط لا يهم الاسم: إعادة تسمية متغير في محرر، وكشف استعمال قبل تعريف، وتحذير متغير غير مستعمل، كلها عمليات على الروابط لا النصوص. اللغات الحديثة تجعل الربط مرحلة صريحة تخدم المحرر والمترجم معًا عبر خوادم اللغة (Language Servers).",
      "النطاق المعجمي (Lexical Scoping) يربط الاسم بحسب موضعه في النص: الدالة ترى متغيرات مكان تعريفها، وهو أساس الإغلاقات (Closures) في كل اللغات الحديثة تقريبًا. النطاق الديناميكي (Dynamic Scoping) يربط بحسب سلسلة النداءات وقت التنفيذ، كما في متغيرات Bash وEmacs Lisp الخاصة، قوي لأغراض ضيقة وخطير كافتراضي لأنه يجعل معنى الاسم يعتمد على من ناداك.",
      "الزائر (Visitor) نمط المشي على الشجرة: دالة لكل نوع عقدة تستدعي نفسها على الأبناء، حاملة جدول الرموز وسياقًا مثل داخل حلقة أم لا ونوع الدالة الحالية. الشجرة المزينة (Decorated AST) الناتجة تحمل على كل عقدة نوعها وربطها، فتصبح المراحل التالية قراءة معلومات لا إعادة استنتاج. جمع الأخطاء كلها بدل التوقف عند أولها قاعدة ذهبية هنا أيضًا.",
    ],
    explanationEn: [
      "A symbol table maps names to their information: kind, definition position, type, and later address. But one name can mean different things in different places, so the table is a scope stack: each block and function pushes a new scope and pops it on exit, and lookup starts innermost outward. Shadowing is an inner definition hiding an outer one of the same name, usually legal and sometimes a source of silent bugs.",
      "Name resolution turns each use from mere text into a reference to a specific definition. After binding, the name no longer matters: renaming a variable in an editor, detecting use before definition, and warning about unused variables are operations on links, not texts. Modern languages make binding an explicit stage serving editor and compiler together through language servers.",
      "Lexical scoping binds a name by its position in the text: a function sees variables of its definition place, the basis of closures in nearly all modern languages. Dynamic scoping binds by the runtime call chain, as in Bash variables and Emacs Lisp special variables, powerful for narrow purposes and dangerous as a default because a name's meaning depends on who called you.",
      "The visitor is the tree-walking pattern: a function per node type recursing on children, carrying the symbol table and context like inside-a-loop or current function type. The resulting decorated AST carries each node's type and binding, so later stages read information instead of re-deriving it. Collecting all errors instead of stopping at the first is a golden rule here too.",
    ],
    sections: [
      {
        title: {
          ar: "جدول رموز بمكدس نطاقات",
          en: "A symbol table with a scope stack",
        },
        paragraphs: {
          ar: [
            "ثلاث عمليات تكفي: ادفع نطاقًا وادخل اسمًا وابحث من الأعمق. الإدخال في النطاق الحالي فقط يكشف إعادة التعريف في المستوى نفسه، والبحث المتدرج يحقق التظليل طبيعيًا. كل رمز يحمل موضع تعريفه لرسالة «عُرّف هنا» عند التعارض.",
            "هياكل البيانات خلف الكواليس جداول تجزئة لكل نطاق أو جدول واحد بسلسلة روابط؛ الأداء مهم لأن كل اسم في برنامج ضخم يمر هنا، لكن الوضوح أولًا في التعلم.",
          ],
          en: [
            "Three operations suffice: push a scope, insert a name, look up from innermost. Inserting only in the current scope detects same-level redefinition, and layered lookup achieves shadowing naturally. Each symbol carries its definition position for a 'defined here' message on conflict.",
            "Behind the scenes, hash tables per scope or one table with link chains; performance matters because every name in a huge program passes here, but clarity comes first in learning.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Scopes:\n    def __init__(self): self.stack=[{}]\n    def push(self): self.stack.append({})\n    def pop(self): self.stack.pop()\n    def define(self, name, info):\n        if name in self.stack[-1]:\n            raise NameError(f'redefinition of {name}')\n        self.stack[-1][name]=info\n    def lookup(self, name):\n        for scope in reversed(self.stack):\n            if name in scope: return scope[name]\n        return None\ns=Scopes(); s.define('x', ('int', 1))\ns.push(); s.define('x', ('text', 5))  # shadowing\nprint('inner x:', s.lookup('x'))\ns.pop()\nprint('outer x:', s.lookup('x'))\nprint('missing y:', s.lookup('y'))",
          explanation: {
            ar: "التظليل يخفي ولا يمسح؛ الخروج يعيد الخارجي.",
            en: "Shadowing hides without erasing; exit restores the outer.",
          },
          expectedOutput: "inner x: ('text', 5)\nouter x: ('int', 1)\nmissing y: None",
        },
        table: {
          title: {
            ar: "قرار: قواعد نطاق لغتك؟",
            en: "Decision: your language's scope rules?",
          },
          headers: {
            ar: ["السؤال", "خيار صارم", "خيار مرن"],
            en: ["Question", "Strict option", "Flexible option"],
          },
          rows: [
            {
              cellsAr: [
                "إعادة تعريف بنفس النطاق",
                "خطأ غالبًا",
                "سماح صامت كما في var القديمة",
              ],
              cellsEn: [
                "Same-scope redefinition",
                "Usually an error",
                "Silent allowance like old var",
              ],
            },
            {
              cellsAr: [
                "تظليل خارجي",
                "تحذير أو منع",
                "سماح كما في أغلب اللغات",
              ],
              cellsEn: [
                "Shadowing outer",
                "Warn or forbid",
                "Allow, as in most languages",
              ],
            },
            {
              cellsAr: ["استعمال قبل تعريف", "خطأ", "رفع تعريف Hoisting"],
              cellsEn: ["Use before definition", "Error", "Hoisting"],
            },
            {
              cellsAr: ["متغير غير مستعمل", "تحذير مترجم", "تجاهل"],
              cellsEn: ["Unused variable", "Compiler warning", "Ignore"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الرفع Hoisting قرار دلالي لا سحر",
            en: "Note: hoisting is a semantic decision, not magic",
          },
          body: {
            ar: "JavaScript ترفع إعلانات var والدوال لأعلى النطاق قبل التنفيذ؛ فهمه يزيل غرابة أخطاء كثيرة.",
            en: "JavaScript hoists var and function declarations to scope top before execution; understanding it removes much error strangeness.",
          },
        },
      },
      {
        title: {
          ar: "زائر دلالي يجمع الأخطاء",
          en: "A semantic visitor collecting errors",
        },
        paragraphs: {
          ar: [
            "يمشي الزائر على جمل البرنامج: إعلان يدخل اسمًا، إسناد يتحقق من وجود الهدف، استعمال يبحث ويربط، كتلة تدفع نطاقًا وتسحبه، دالة تدخل وسائطها نطاقًا جديدًا. الأخطاء تُجمع في قائمة بمواضعها ويستمر المشي، فيرى المستخدم الصورة كاملة.",
            "سياق إضافي يمر مع الزائر: هل نحن داخل حلقة لشرعية break؟ ما نوع إرجاع الدالة الحالية لفحص return؟ هذه الأسئلة الدلالية الصغيرة تتجمع لتصنع صرامة اللغة أو مرونتها.",
          ],
          en: [
            "The visitor walks program statements: a declaration inserts a name, assignment checks its target exists, a use looks up and binds, a block pushes and pops a scope, a function inserts parameters into a new scope. Errors collect in a list with positions while walking continues, so the user sees the whole picture.",
            "Extra context travels with the visitor: are we inside a loop for break legality? What is the current function's return type for checking return? These small semantic questions accumulate into a language's strictness or flexibility.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Mini semantic check: undefined names + redefinitions\nprogram = [\n ('let','x',1), ('let','y',2), ('use','x'),\n ('use','z'),            # undefined\n ('let','x',3),          # redefinition\n ('block',[('let','x',9),('use','x')]),  # shadowing ok\n ('use','y'),\n]\ndef check(stmts, scopes=None, errors=None):\n    scopes = scopes if scopes is not None else [set()]\n    errors = errors if errors is not None else []\n    for st in stmts:\n        if st[0]=='let':\n            if st[1] in scopes[-1]: errors.append(f'redefinition: {st[1]}')\n            scopes[-1].add(st[1])\n        elif st[0]=='use':\n            if not any(st[1] in s for s in reversed(scopes)):\n                errors.append(f'undefined: {st[1]}')\n        elif st[0]=='block':\n            scopes.append(set()); check(st[1], scopes, errors); scopes.pop()\n    return errors\nprint(check(program))",
          explanation: {
            ar: "خطآن يُجمعان معًا والتظليل المشروع يمر.",
            en: "Two errors collected together; legal shadowing passes.",
          },
          expectedOutput: "['undefined: z', 'redefinition: x']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حذّر من التظليل في المراجعات",
            en: "Tip: warn on shadowing in reviews",
          },
          body: {
            ar: "تظليل متغير مهم باسم نفسه مصدر أخطاء صامتة؛ تحذير مترجم اختياري يكشفه مبكرًا.",
            en: "Shadowing an important variable with its own name breeds silent bugs; an optional compiler warning exposes it early.",
          },
        },
      },
      {
        title: {
          ar: "معجمي أم ديناميكي: إغلاق يثبت",
          en: "Lexical or dynamic: a closure proves it",
        },
        paragraphs: {
          ar: [
            "دالة تُعرّف حيث x تساوي 1 ثم تُنادى حيث x تساوي 2: بالنطاق المعجمي ترى 1 لأنها وُلدت هناك، وبالديناميكي ترى 2 لأن مناديها هناك. كل اللغات الحديثة تقريبًا معجمية، ولهذا تعمل الإغلاقات بثقة: الدالة تحمل بيئة تعريفها معها.",
            "فهم هذا يفسر أخطاء إغلاقات الحلقات الشهيرة في JavaScript القديمة وحل let بنطاق كتلة لكل تكرار. الدلالات ليست نظرية بعيدة؛ هي سلوك يومي.",
          ],
          en: [
            "A function defined where x is 1 and called where x is 2: lexically it sees 1 because it was born there; dynamically it sees 2 because its caller is there. Nearly all modern languages are lexical, which is why closures work confidently: a function carries its definition environment with it.",
            "Understanding this explains famous loop-closure bugs in old JavaScript and the let fix with per-iteration block scope. Semantics is not distant theory; it is daily behavior.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = 1\ndef read_x(): return x   # lexical: born where x=1\ndef caller():\n    x = 2\n    return read_x()      # still sees definition-place x\nprint('lexical result:', caller())\nprint('dynamic would give: 2')",
          explanation: {
            ar: "مكان التعريف يحكم لا مكان النداء.",
            en: "Definition place governs, not call place.",
          },
          expectedOutput: "lexical result: 1\ndynamic would give: 2",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: متغير عام يظلله محلي بلا قصد",
            en: "Warning: a local unintentionally shadowing a global",
          },
          body: {
            ar: "إسناد داخل دالة بلا إعلان قد ينشئ محليًا يخفي العام فلا يتغير العام أبدًا؛ أعلن نيتك صراحة.",
            en: "Assignment inside a function without declaration may create a local hiding the global, which then never changes; declare intent explicitly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بحث يبدأ من الخارج لا الأعمق",
          en: "Lookup starting outermost, not innermost",
        },
        body: {
          ar: "ينقلب التظليل فيرى البرنامج التعريف الخاطئ؛ ابحث من النطاق الحالي صعودًا دائمًا.",
          en: "Shadowing inverts and the program sees the wrong definition; always search current scope upward.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان سحب النطاق عند الخروج",
          en: "Forgetting to pop a scope on exit",
        },
        body: {
          ar: "أسماء كتلة تتسرب لما بعدها فتقبل برامج خاطئة؛ ادفع واسحب بزوج مضمون.",
          en: "Block names leak beyond it, accepting wrong programs; push and pop as a guaranteed pair.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "التوقف عند أول خطأ دلالي",
          en: "Stopping at the first semantic error",
        },
        body: {
          ar: "المستخدم يصلح خطأ في كل تشغيل؛ اجمع الكل واعرض بمواضع.",
          en: "The user fixes one error per run; collect all and show with positions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أضف دوال ووسائط",
          en: "Add functions and parameters",
        },
        prompt: {
          ar: "وسّع الفاحص الدلالي بدوال: تعريف يدخل اسم الدالة ووسائطها نطاقًا جديدًا، ونداء يتحقق من وجود الدالة وعدد الوسائط.",
          en: "Extend the semantic checker with functions: definition inserts the function name and parameters into a new scope; calls check existence and argument count.",
        },
        requirements: {
          ar: [
            "خطأ نداء دالة غير معرفة وخطأ عدد وسائط.",
            "وسيط يظلل متغيرًا خارجيًا بلا خطأ.",
          ],
          en: [
            "Undefined-function call error and argument-count error.",
            "A parameter shadowing an outer variable without error.",
          ],
        },
        hint: {
          ar: "خزّن مع اسم الدالة عدد وسائطها في جدول الرموز.",
          en: "Store the parameter count with the function name in the symbol table.",
        },
        solution: {
          language: "python",
          code: "funcs = {}\ndef define_fn(name, params): funcs[name]=len(params)\ndef call(name, argc):\n    if name not in funcs: return f'undefined function: {name}'\n    if funcs[name]!=argc: return f'{name} expects {funcs[name]} args, got {argc}'\n    return 'ok'\ndefine_fn('area', ['w','h'])\nprint(call('area',2), call('area',1), call('volume',3))",
          explanation: {
            ar: "عدد الوسائط معلومة دلالية في جدول الرموز لا في الشكل.",
            en: "Argument count is semantic information in the symbol table, not shape.",
          },
        },
      },
      {
        title: {
          ar: "كشف غير المستعمل",
          en: "Detect the unused",
        },
        prompt: {
          ar: "وسّع الفاحص ليحذر من متغيرات معرّفة غير مستعملة أبدًا، مع استثناء أسماء تبدأ بشرطة سفلية.",
          en: "Extend the checker to warn about defined-but-never-used variables, exempting underscore-prefixed names.",
        },
        requirements: {
          ar: [
            "تتبع استعمال كل تعريف عبر النطاقات.",
            "تحذير بموضع التعريف لا خطأ مانع.",
          ],
          en: [
            "Track each definition's uses across scopes.",
            "Warning with definition position, not a blocking error.",
          ],
        },
        hint: {
          ar: "علّم الرمز مستعملًا عند ربط كل استعمال بتعريفه.",
          en: "Mark a symbol used when binding each use to its definition.",
        },
        solution: {
          language: "python",
          code: "defined = {'x':1,'y':2,'_tmp':3,'z':4}\nused = {'x','z'}\nfor name,line in defined.items():\n    if name not in used and not name.startswith('_'):\n        print(f'warning: {name} defined at line {line} never used')",
          explanation: {
            ar: "الربط الدقيق يجعل كشف الميت عملية عد بسيطة.",
            en: "Precise binding makes dead detection simple counting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جدول الرموز مكدس نطاقات؛ البحث من الأعمق يحقق التظليل.",
      "ربط الأسماء يحوّل النصوص إلى إشارات لتعريفات بعينها.",
      "النطاق المعجمي أساس الإغلاقات؛ الديناميكي استثناء ضيق.",
      "الزائر يجمع الأخطاء كلها ويزين الشجرة للمراحل التالية.",
      "قواعد النطاق قرارات تصميم لغة تظهر أخطاء وتحذيرات.",
    ],
    takeawaysEn: [
      "The symbol table is a scope stack; innermost-first lookup achieves shadowing.",
      "Name resolution turns texts into references to specific definitions.",
      "Lexical scoping underpins closures; dynamic is a narrow exception.",
      "The visitor collects all errors and decorates the tree for later stages.",
      "Scope rules are language-design decisions surfacing as errors and warnings.",
    ],
    glossary: [
      {
        term: "جدول الرموز (Symbol Table)",
        definition: {
          ar: "خريطة أسماء لمعلومات تعريفاتها بنطاقات.",
          en: "A map of names to definition information, scoped.",
        },
      },
      {
        term: "النطاق (Scope)",
        definition: {
          ar: "منطقة نص يصلح فيها تعريف اسم.",
          en: "A text region where a name definition applies.",
        },
      },
      {
        term: "التظليل (Shadowing)",
        definition: {
          ar: "تعريف داخلي يخفي خارجيًا بالاسم نفسه.",
          en: "An inner definition hiding an outer same-named one.",
        },
      },
      {
        term: "ربط الأسماء (Name Resolution)",
        definition: {
          ar: "ربط كل استعمال بتعريفه المقصود.",
          en: "Binding each use to its intended definition.",
        },
      },
      {
        term: "الشجرة المزينة (Decorated AST)",
        definition: {
          ar: "شجرة تحمل أنواعًا وروابط على عقدها.",
          en: "A tree carrying types and bindings on its nodes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Scopes as nested dicts: lookup walks outward\nscopes = [{'x':1,'y':2}, {'x':9}]\ndef lookup(name):\n    for s in reversed(scopes):\n        if name in s: return s[name]\nprint('x =', lookup('x'), '(inner shadows outer)')\nprint('y =', lookup('y'), '(found outward)')",
    quiz: [
      {
        questionAr: "بحث اسم يبدأ من أي نطاق؟",
        questionEn: "Name lookup starts from which scope?",
        optionsAr: [
          "العام دائمًا أولًا",
          "الأعمق الحالي ثم صعودًا للخارج",
          "الأبجدي",
          "الأكبر حجمًا",
        ],
        optionsEn: [
          "Global always first",
          "Innermost current, then outward",
          "Alphabetical",
          "Largest scope",
        ],
        answer: 1,
        explanationAr: "الأعمق أولًا هو ما يحقق التظليل.",
        explanationEn: "Innermost first is what achieves shadowing.",
      },
      {
        questionAr: "دالة ترى متغير مكان تعريفها لا مكان ندائها. النطاق:",
        questionEn:
          "A function sees variables of its definition place, not call place. Scoping is:",
        optionsAr: ["ديناميكي", "عام فقط", "معجمي", "بلا نطاق"],
        optionsEn: ["Dynamic", "Global only", "Lexical", "Scopeless"],
        answer: 2,
        explanationAr: "المعجمي أساس الإغلاقات الحديثة.",
        explanationEn: "Lexical scoping underpins modern closures.",
      },
      {
        questionAr: "إعادة تعريف بنفس النطاق مقابل تظليل داخلي:",
        questionEn: "Same-scope redefinition versus inner shadowing:",
        optionsAr: [
          "كلاهما خطأ دائمًا",
          "كلاهما مشروع دائمًا",
          "لا فرق بينهما",
          "الأولى خطأ غالبًا والثاني مشروع غالبًا",
        ],
        optionsEn: [
          "Both always errors",
          "Both always legal",
          "No difference",
          "The first usually an error, the second usually legal",
        ],
        answer: 3,
        explanationAr: "المستوى نفسه تعارض، ومستوى أعمق تظليل.",
        explanationEn: "Same level conflicts; deeper level shadows.",
      },
      {
        questionAr: "فائدة ربط الأسماء قبل فحص الأنواع:",
        questionEn: "The benefit of name resolution before type checking:",
        optionsAr: [
          "كل استعمال يشير لتعريف بعينه فيُعرف نوعه",
          "يختصر الشيفرة",
          "يلغي الحاجة لجدول رموز",
          "يسرّع التنفيذ مباشرة",
        ],
        optionsEn: [
          "Each use references a specific definition, so its type is known",
          "It shortens code",
          "It removes the symbol table need",
          "It speeds execution directly",
        ],
        answer: 0,
        explanationAr: "النوع يسكن التعريف المربوط.",
        explanationEn: "Type lives on the bound definition.",
      },
    ],
  },
  {
    slug: "type-systems-checking-inference",
    titleAr:
      "أنظمة الأنواع (Type Systems): فحص الأنواع (Type Checking) والاستنتاج (Type Inference) والأنواع الفرعية",
    titleEn: "Type systems: type checking, type inference, and subtyping",
    summaryAr:
      "النوع عقد يمنع فئات كاملة من الأخطاء قبل التشغيل. نميّز الساكن من الديناميكي والقوي من الضعيف، ونبني فاحص أنواع (Type Checker) للغة مصغرة بقواعد توافق وتحويلات ضمنية محسوبة، ونفهم استنتاج الأنواع (Type Inference) على طريقة Hindley-Milner بالتوحيد (Unification) كما في Rust وHaskell وTypeScript جزئيًا، والأنواع الفرعية (Subtyping) والتعددية (Polymorphism) والأنواع العامة (Generics)، ومتى يكون النوع عبئًا ومتى يكون توثيقًا يفحص نفسه.",
    summaryEn:
      "A type is a contract preventing whole error classes before execution. We distinguish static from dynamic and strong from weak, build a type checker for a mini language with compatibility rules and measured implicit conversions, understand Hindley-Milner type inference by unification as in Rust, Haskell, and partly TypeScript, subtyping, polymorphism and generics, and when types are burden versus self-checking documentation.",
    duration: "80 دقيقة",
    source:
      "https://www.typescriptlang.org/docs/handbook/2/types-from-types.html",
    prerequisitesAr: [
      "الدرس السابق: التحليل الدلالي.",
      "ربط الأسماء من الدرس السابق؛ النوع يسكن التعريف المربوط.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Semantic analysis.",
      "Name resolution from the previous lesson; type lives on the bound definition.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "تصنيف لغة على محاور ساكن/ديناميكي وقوي/ضعيف بأمثلة دقيقة.",
      "بناء فاحص أنواع لتعبيرات وجمل ودوال بقواعد توافق صريحة.",
      "تتبع استنتاج نوع بالتوحيد على تعبير بمتغيرات أنواع.",
      "شرح الأنواع الفرعية وتباين الوسائط والإرجاع في الدوال.",
      "اختيار صرامة أنواع تناسب مشروعًا وفريقًا بمعايير معلنة.",
    ],
    objectivesEn: [
      "Classify a language on static/dynamic and strong/weak axes with precise examples.",
      "Build a type checker for expressions, statements, and functions with explicit compatibility rules.",
      "Trace type inference by unification on an expression with type variables.",
      "Explain subtyping and variance of function parameters and returns.",
      "Choose type strictness fitting a project and team by stated criteria.",
    ],
    explanationAr: [
      "محوران يخلط بينهما كثيرون: الساكن مقابل الديناميكي يخص زمن الفحص (قبل التشغيل أم أثناءه)، والقوي مقابل الضعيف يخص صرامة التحويلات الضمنية (هل يجمع النص والعدد صامتًا؟). Python ديناميكية قوية: ترفض جمع نص وعدد لكن وقت التنفيذ. JavaScript ديناميكية ضعيفة: تحوّل صامتًا فتنتج مفاجآت. Rust وGo وJava ساكنة قوية بدرجات. التصنيف الدقيق يمنع مقارنات خاطئة بين اللغات.",
      "فاحص الأنواع يمشي على الشجرة المزينة ويحسب نوع كل عقدة من أبنائها: عدد صحيح مع عدد صحيح يعطي صحيحًا، مقارنة تعطي منطقيًا، نداء دالة يفحص وسائطه مقابل وسائطها المعلنة ويعيد نوع إرجاعها. القواعد تُكتب كجدول عوامل أو دوال لكل عقدة، والخطأ الجيد يسمي المتوقع والموجود وموضعيهما. التحويلات الضمنية قرارات خطيرة: توسيع صحيح إلى عشري آمن غالبًا، وتضييق عشري إلى صحيح فقدان يجب أن يكون صريحًا.",
      "استنتاج الأنواع يقلب العبء: بدل إعلان كل نوع، متغيرات أنواع مجهولة وقيود مساواة تُحل بالتوحيد (Unification). في let f = fn x => x + 1 يجبر الجمع x على عدد فيُستنتج نوع الدالة كاملًا. Hindley-Milner في Haskell وOCaml يستنتج أعم نوع ممكن، وRust يستنتج محليًا مع إعلانات عند حدود الدوال، وTypeScript يستنتج من القيم الأولية. الاستنتاج الجيد يجعل الأنواع توثيقًا يكتبه المترجم لا المبرمج.",
      "الأنواع الفرعية (Subtyping) علاقة استبدال: حيث يُتوقع حيوان يصلح كلب. في الدوال يتباين الاتجاه: دالة تقبل حيوانًا تصلح حيث تُتوقع دالة تقبل كلبًا (عكس تباين الوسائط)، ودالة تعيد كلبًا تصلح حيث يُتوقع إرجاع حيوان (تباين مشترك للإرجاع). التعددية (Polymorphism) بأنواع عامة Generics تعمم دون فقدان فحص: قائمة من أي نوع T بعمليات آمنة لكل T. هذه المفاهيم تحكم واجهات المكتبات كلها.",
    ],
    explanationEn: [
      "Two axes many confuse: static versus dynamic concerns when checking happens (before or during execution); strong versus weak concerns implicit conversion strictness (does text plus number silently convert?). Python is dynamic and strong: it rejects text plus number, but at runtime. JavaScript is dynamic and weak: it converts silently, producing surprises. Rust, Go, and Java are static and strong to varying degrees. Precise classification prevents false language comparisons.",
      "A type checker walks the decorated tree computing each node's type from its children: integer with integer yields integer, comparison yields boolean, a function call checks arguments against declared parameters and returns its return type. Rules are written as an operator table or per-node functions, and a good error names expected, found, and both positions. Implicit conversions are dangerous decisions: widening integer to float is usually safe; narrowing float to integer loses data and should be explicit.",
      "Type inference flips the burden: instead of declaring every type, unknown type variables and equality constraints are solved by unification. In let f = fn x => x + 1, addition forces x to be a number, inferring the whole function type. Hindley-Milner in Haskell and OCaml infers the most general type; Rust infers locally with declarations at function boundaries; TypeScript infers from initial values. Good inference makes types documentation the compiler writes, not the programmer.",
      "Subtyping is a substitution relation: where an animal is expected, a dog fits. In functions direction flips: a function accepting an animal fits where a function accepting a dog is expected (parameter contravariance), and a function returning a dog fits where returning an animal is expected (return covariance). Polymorphism via generics generalizes without losing checking: a list of any type T with safe operations for every T. These concepts govern all library interfaces.",
    ],
    sections: [
      {
        title: {
          ar: "فاحص أنواع مصغر بقواعد صريحة",
          en: "A mini type checker with explicit rules",
        },
        paragraphs: {
          ar: [
            "أنواعنا: صحيح وعشري ونص ومنطقي. جدول عوامل يقرر نتيجة كل عملية أو يرفضها، والتوسيع من صحيح إلى عشري مسموح في الجمع المختلط. الزائر يعيد نوع العقدة ويرفع خطأ بموضع عند أول تعارض، أو يجمع الأخطاء بمتابعة بنوع خطأ خاص يمنع التسلسل الوهمي.",
            "لاحظ أن الفاحص لا ينفذ شيئًا: يحكم على كل المسارات الممكنة دفعة واحدة، بما فيها فرع شرط لا يُنفذ أبدًا في اختبارك. هذا شمول الفحص الساكن وقوته وسبب رفضه أحيانًا برامج كانت ستعمل.",
          ],
          en: [
            "Our types: integer, float, text, boolean. An operator table decides each operation's result or rejects it; widening integer to float is allowed in mixed addition. The visitor returns the node's type and raises a positioned error at first conflict, or collects errors continuing with a special error type preventing phantom cascades.",
            "Notice the checker executes nothing: it judges all possible paths at once, including a branch your test never runs. That is static checking's completeness and strength, and why it sometimes rejects programs that would have run.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Mini type checker: int, float, text, bool\nBIN = {\n ('int','+','int'):'int', ('float','+','float'):'float',\n ('int','+','float'):'float', ('float','+','int'):'float',\n ('text','+','text'):'text',\n ('int','<','int'):'bool', ('float','<','float'):'bool',\n}\ndef check(node, env):\n    kind = node[0]\n    if kind == 'num': return 'int' if isinstance(node[1], int) else 'float'\n    if kind == 'str': return 'text'\n    if kind == 'var': return env[node[1]]\n    if kind == 'bin':\n        lt, rt = check(node[2], env), check(node[3], env)\n        key = (lt, node[1], rt)\n        if key not in BIN:\n            raise TypeError(f'cannot apply {node[1]} to {lt} and {rt}')\n        return BIN[key]\n    raise ValueError(kind)\nenv = {'price':'float','qty':'int','name':'text'}\nprint(check(('bin','+',('var','price'),('var','qty')), env))\nprint(check(('bin','<',('var','qty'),('num',10)), env))\ntry:\n    check(('bin','+',('var','name'),('var','qty')), env)\nexcept TypeError as e:\n    print('rejected:', e)",
          explanation: {
            ar: "جدول العوامل هو قواعد اللغة مكتوبة شيفرة.",
            en: "The operator table is the language rules written as code.",
          },
          expectedOutput:
            "float\nbool\nrejected: cannot apply + to text and int",
        },
        table: {
          title: {
            ar: "قرار: صرامة أنواع مشروعك؟",
            en: "Decision: your project's type strictness?",
          },
          headers: {
            ar: ["السياق", "الاختيار", "السبب"],
            en: ["Context", "Choice", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج أولي سريع",
                "ديناميكي أو استنتاج خفيف",
                "سرعة تجريب قبل تثبيت تصميم",
              ],
              cellsEn: [
                "Fast prototype",
                "Dynamic or light inference",
                "Experiment speed before design settles",
              ],
            },
            {
              cellsAr: [
                "نظام مالي/طبي",
                "ساكن قوي صارم",
                "خطأ نوع كارثة لا إزعاج",
              ],
              cellsEn: [
                "Financial/medical system",
                "Strict static strong",
                "A type error is catastrophe, not annoyance",
              ],
            },
            {
              cellsAr: [
                "فريق كبير طويل العمر",
                "ساكن مع استنتاج",
                "توثيق يفحص نفسه عند كل تعديل",
              ],
              cellsEn: [
                "Large long-lived team",
                "Static with inference",
                "Self-checking documentation at every change",
              ],
            },
            {
              cellsAr: [
                "سكربتات أتمتة صغيرة",
                "ديناميكي قوي",
                "عبء إعلان يفوق فائدة الفحص",
              ],
              cellsEn: [
                "Small automation scripts",
                "Dynamic strong",
                "Declaration burden exceeds checking benefit",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النوع الساكن لا يعني كتابة كل نوع",
            en: "Note: static typing does not mean writing every type",
          },
          body: {
            ar: "الاستنتاج الحديث يجمع أمان الفحص المبكر وخفة الكتابة؛ الإعلانات تبقى عند حدود الدوال والواجهات حيث توثق العقد.",
            en: "Modern inference combines early-check safety with light writing; declarations remain at function and interface boundaries where they document the contract.",
          },
        },
      },
      {
        title: {
          ar: "التوحيد: حل قيود الأنواع",
          en: "Unification: solving type constraints",
        },
        paragraphs: {
          ar: [
            "كل تعبير مجهول النوع يأخذ متغير نوع، وكل عملية تولّد قيد مساواة: وسيط الجمع عدد، ونتيجة المقارنة منطقي، ووسيط النداء يساوي وسيط الدالة. التوحيد يحل القيود بتعويض متغيرات حتى تتثبت الأنواع أو يظهر تعارض مثل متغير يساوي عددًا ونصًا معًا. فحص الحدوث (Occurs Check) يمنع نوعًا لا نهائيًا مثل T يساوي قائمة من T بلا قاعدة.",
            "بهذه الآلية يستنتج Haskell نوع دالة كاملة من جسمها وحده. وحين يفشل الاستنتاج، رسالة الخطأ الجيدة تعرض سلسلة القيود التي أدت للتعارض لا مجرد نتيجته.",
          ],
          en: [
            "Each unknown-typed expression gets a type variable, and each operation generates an equality constraint: addition operand is a number, comparison result is boolean, call argument equals parameter. Unification solves constraints by substituting variables until types settle or a conflict appears, like a variable equal to both number and text. The occurs check prevents infinite types like T equals list of T with no base.",
            "With this machinery Haskell infers a whole function type from its body alone. When inference fails, a good error shows the constraint chain leading to conflict, not just its result.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Unification sketch: union-find over type variables\nparent = {}\ndef find(x):\n    parent.setdefault(x, x)\n    while parent[x] != x:\n        parent[x] = parent[parent[x]]; x = parent[x]\n    return x\ndef unify(a, b):\n    ra, rb = find(a), find(b)\n    if ra == rb: return True\n    concrete = {'int','float','text','bool'}\n    if ra in concrete and rb in concrete:\n        raise TypeError(f'cannot unify {ra} with {rb}')\n    if ra in concrete: parent[rb] = ra\n    else: parent[ra] = rb\n    return True\n# let f = fn x => x + 1   ==>  x : int, f : int -> int\nunify('x', 'int'); unify('result', 'int')\nprint('x =', find('x'), '| f : int -> int')\ntry:\n    unify('x', 'text')\nexcept TypeError as e:\n    print('conflict:', e)",
          explanation: {
            ar: "قيود مساواة تُحل بتعويض حتى التثبت أو التعارض.",
            en: "Equality constraints solved by substitution until settled or conflicting.",
          },
          expectedOutput:
            "x = int | f : int -> int\nconflict: cannot unify int with text",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعلن أنواع حدود الدوال العامة",
            en: "Tip: annotate public function boundaries",
          },
          body: {
            ar: "حتى مع استنتاج قوي، إعلان واجهة الدالة العامة عقد موثق يمنع تسرب تغييرات داخلية لرسائل خطأ بعيدة.",
            en: "Even with strong inference, annotating a public function's interface is a documented contract preventing internal changes leaking into distant errors.",
          },
        },
      },
      {
        title: {
          ar: "فرعية وتباين وعامة",
          en: "Subtyping, variance, and generics",
        },
        paragraphs: {
          ar: [
            "قائمة كلاب هل هي قائمة حيوانات؟ للقراءة نعم، وللكتابة لا: إضافة قطة لقائمة حيوانات كانت كلابًا تفسدها. لهذا قوائم Java متباينة مشتركة بثغرة معروفة، ومصفوفاتها أيضًا، بينما تفرق لغات أحدث بين قائمة قراءة فقط وقائمة قابلة للكتابة بتباين معلن. التباين ليس زخرفة نظرية؛ هو أمان واجهات المكتبات.",
            "الأنواع العامة Generics تكتب خوارزمية مرة لكل الأنواع بفحص كامل: مكدس من T يدفع T ويعيد T. محو الأنواع (Type Erasure) في Java يرمي T وقت التنفيذ، بينما تجسيدها في C++ وRust يولد شيفرة لكل نوع. لكل اختيار ثمن أداء ومرونة انعكاس.",
          ],
          en: [
            "Is a list of dogs a list of animals? For reading yes, for writing no: adding a cat to an animal list that was dogs corrupts it. That is why Java lists are invariant with a known array hole, while newer languages distinguish read-only from writable lists with declared variance. Variance is not theoretical decoration; it is library interface safety.",
            "Generics write an algorithm once for all types with full checking: a stack of T pushes T and returns T. Type erasure in Java discards T at runtime, while monomorphization in C++ and Rust generates code per type. Each choice has performance and reflection-flexibility costs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Variance intuition: readable vs writable collections\nclass Animal: pass\nclass Dog(Animal): pass\nclass Cat(Animal): pass\ndogs = [Dog(), Dog()]\nanimals_readonly = dogs          # reading as animals: safe\nprint('read as animals:', len(animals_readonly))\n# animals_writable = dogs; animals_writable.append(Cat())  # UNSAFE\nprint('writing Cat into dog list would corrupt it: forbidden by variance')",
          explanation: {
            ar: "القراءة تسمح بالفرعية والكتابة تمنعها.",
            en: "Reading allows subtyping; writing forbids it.",
          },
          expectedOutput: "read as animals: 2\nwriting Cat into dog list would corrupt it: forbidden by variance",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: any وcast هروب من الفحص",
            en: "Warning: any and casts escape checking",
          },
          body: {
            ar: "كل any في TypeScript أو تحويل قسري ثقب في العقد؛ احصره عند حدود البيانات الخارجية ووثّق سببه.",
            en: "Every any in TypeScript or forced cast is a hole in the contract; confine it to external data boundaries and document why.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خلط ساكن/ديناميكي بقوي/ضعيف",
          en: "Confusing static/dynamic with strong/weak",
        },
        body: {
          ar: "محوران مختلفان: زمن الفحص مقابل صرامة التحويل؛ صنّف اللغة على الاثنين.",
          en: "Two different axes: checking time versus conversion strictness; classify on both.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تحويلات ضمنية صامتة واسعة",
          en: "Wide silent implicit conversions",
        },
        body: {
          ar: "جمع نص وعدد صامتًا يخفي أخطاء؛ اجعل التحويل الخطير صريحًا.",
          en: "Silently adding text and number hides bugs; make dangerous conversion explicit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إفراط في any لإسكات الفاحص",
          en: "Overusing any to silence the checker",
        },
        body: {
          ar: "إسكات الفاحص لا يصلح الخطأ بل يؤجله لوقت التنفيذ أغلى.",
          en: "Silencing the checker does not fix the bug; it postpones it to costlier runtime.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وسّع الفاحص بدوال",
          en: "Extend the checker with functions",
        },
        prompt: {
          ar: "أضف للفاحص المصغر تعريف دالة بوسائط معلنة ونوع إرجاع، ونداء يفحص عدد الوسائط وأنواعها، وخطأ إرجاع مخالف.",
          en: "Add to the mini checker function definitions with declared parameters and return type, calls checking argument count and types, and a mismatched-return error.",
        },
        requirements: {
          ar: [
            "جدول دوال في البيئة بأنواع وسائط وإرجاع.",
            "ثلاثة اختبارات: نداء سليم، وسيط خاطئ، عدد خاطئ.",
          ],
          en: [
            "Function table in the environment with parameter and return types.",
            "Three tests: valid call, wrong argument, wrong count.",
          ],
        },
        hint: {
          ar: "نوع الدالة زوج: قائمة وسائط ونوع إرجاع.",
          en: "A function type is a pair: parameter list and return type.",
        },
        solution: {
          language: "python",
          code: "funcs = {'area': (['float','float'], 'float')}\ndef call(name, arg_types):\n    if name not in funcs: raise TypeError(f'undefined function {name}')\n    params, ret = funcs[name]\n    if len(arg_types) != len(params):\n        raise TypeError(f'{name} expects {len(params)} args, got {len(arg_types)}')\n    for got, want in zip(arg_types, params):\n        if got != want and not (got=='int' and want=='float'):\n            raise TypeError(f'{name}: expected {want}, got {got}')\n    return ret\nprint(call('area', ['float','int']))\ntry: call('area', ['text','float'])\nexcept TypeError as e: print('rejected:', e)",
          explanation: {
            ar: "النداء عقد: وسائط مطابقة مقابل إرجاع مضمون.",
            en: "A call is a contract: matching arguments for a guaranteed return.",
          },
        },
      },
      {
        title: {
          ar: "استنتج نوع دالة",
          en: "Infer a function type",
        },
        prompt: {
          ar: "استنتج يدويًا نوع الدالة التي تأخذ قائمة وتعيد أول عنصر مضافًا إليه 1، بمتغيرات أنواع وقيود توحيد خطوة بخطوة.",
          en: "Manually infer the type of a function taking a list and returning its first element plus 1, with type variables and unification constraints step by step.",
        },
        requirements: {
          ar: [
            "متغيرات أنواع للوسيط والعنصر والنتيجة.",
            "قيود من الفهرسة والجمع وحلها النهائي.",
          ],
          en: [
            "Type variables for parameter, element, and result.",
            "Constraints from indexing and addition and their final solution.",
          ],
        },
        hint: {
          ar: "الجمع مع 1 يجبر العنصر على عدد؛ القائمة إذن قائمة أعداد.",
          en: "Adding 1 forces the element to be a number; the list is a number list.",
        },
        solution: {
          language: "python",
          code: "print('xs : List[T], first : T, first + 1 forces T = int')\nprint('inferred: List[int] -> int')\nprint('without +1 it would stay generic: List[T] -> T')",
          explanation: {
            ar: "قيد واحد حوّل دالة عامة إلى متخصصة بالأعداد.",
            en: "One constraint turned a generic function into a number-specialized one.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ساكن/ديناميكي زمن فحص، وقوي/ضعيف صرامة تحويل.",
      "فاحص الأنواع يحسب نوع كل عقدة من أبنائها بقواعد صريحة.",
      "الاستنتاج قيود مساواة تُحل بالتوحيد حتى التثبت.",
      "الفرعية استبدال آمن، والتباين يحكم وسائط الدوال وإرجاعها.",
      "الأنواع العامة تعمم بفحص كامل دون نسخ خوارزميات.",
    ],
    takeawaysEn: [
      "Static/dynamic is checking time; strong/weak is conversion strictness.",
      "A type checker computes each node's type from its children by explicit rules.",
      "Inference is equality constraints solved by unification until settled.",
      "Subtyping is safe substitution; variance governs function parameters and returns.",
      "Generics generalize with full checking without copying algorithms.",
    ],
    glossary: [
      {
        term: "النوع (Type)",
        definition: {
          ar: "عقد قيم وعمليات مسموحة يفحص قبل أو أثناء التشغيل.",
          en: "A contract of values and allowed operations, checked before or during execution.",
        },
      },
      {
        term: "استنتاج الأنواع (Type Inference)",
        definition: {
          ar: "اشتقاق الأنواع من الاستعمال بقيود وتوحيد.",
          en: "Deriving types from use via constraints and unification.",
        },
      },
      {
        term: "التوحيد (Unification)",
        definition: {
          ar: "حل قيود مساواة أنواع بتعويض متغيرات.",
          en: "Solving type equality constraints by variable substitution.",
        },
      },
      {
        term: "النوع الفرعي (Subtyping)",
        definition: {
          ar: "علاقة استبدال آمن حيث يُتوقع النوع الأعم.",
          en: "Safe substitution where the more general type is expected.",
        },
      },
      {
        term: "التباين (Variance)",
        definition: {
          ar: "اتجاه الفرعية في وسائط الدوال وإرجاعها وحاوياتها.",
          en: "Subtyping direction in function parameters, returns, and containers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Two axes, four quadrants\nlangs = {\n 'Rust': 'static + strong',\n 'Python': 'dynamic + strong',\n 'JavaScript': 'dynamic + weak',\n 'TypeScript': 'static (gradual) over JavaScript',\n}\nfor k,v in langs.items(): print(f'{k:12s} {v}')",
    quiz: [
      {
        questionAr: "Python ترفض جمع نص وعدد لكن وقت التنفيذ. تصنيفها:",
        questionEn:
          "Python rejects text plus number, but at runtime. Its classification:",
        optionsAr: [
          "ساكنة ضعيفة",
          "ساكنة قوية",
          "ديناميكية قوية",
          "ديناميكية ضعيفة",
        ],
        optionsEn: [
          "Static and weak",
          "Static and strong",
          "Dynamic and strong",
          "Dynamic and weak",
        ],
        answer: 2,
        explanationAr: "زمن الفحص ديناميكي وصرامة التحويل قوية.",
        explanationEn: "Checking time dynamic, conversion strictness strong.",
      },
      {
        questionAr: "في let f = fn x => x + 1 الاستنتاج يجبر x على:",
        questionEn: "In let f = fn x => x + 1, inference forces x to be:",
        optionsAr: ["نصًا", "منطقيًا", "قائمة", "عددًا بقيود الجمع"],
        optionsEn: [
          "Text",
          "Boolean",
          "A list",
          "A number, by addition constraints",
        ],
        answer: 3,
        explanationAr: "الجمع مع 1 قيد عددي على x.",
        explanationEn: "Adding 1 is a numeric constraint on x.",
      },
      {
        questionAr:
          "دالة تقبل حيوانًا تصلح حيث تُتوقع دالة تقبل كلبًا لأن الوسائط:",
        questionEn:
          "A function accepting an animal fits where a function accepting a dog is expected because parameters are:",
        optionsAr: [
          "عكسية التباين",
          "مشتركة التباين",
          "ثابتة دائمًا",
          "بلا تباين",
        ],
        optionsEn: [
          "Contravariant",
          "Covariant",
          "Always invariant",
          "Variance-free",
        ],
        answer: 0,
        explanationAr: "قبول الأعم آمن حيث يأتي الأخص.",
        explanationEn:
          "Accepting the general is safe where the specific arrives.",
      },
      {
        questionAr: "قائمة كلاب للكتابة ليست قائمة حيوانات لأن:",
        questionEn: "A writable dog list is not an animal list because:",
        optionsAr: [
          "القراءة ممنوعة",
          "إضافة قطة تفسد قائمة الكلاب",
          "الكلاب ليست حيوانات",
          "القوائم بلا أنواع",
        ],
        optionsEn: [
          "Reading is forbidden",
          "Adding a cat would corrupt the dog list",
          "Dogs are not animals",
          "Lists have no types",
        ],
        answer: 1,
        explanationAr: "الكتابة تكسر الفرعية في الحاويات القابلة للتعديل.",
        explanationEn: "Writing breaks subtyping in mutable containers.",
      },
    ],
  },
];
