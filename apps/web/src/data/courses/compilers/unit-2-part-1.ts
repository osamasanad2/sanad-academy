import type { CourseLesson } from "@/data/course-types";

export const compilersUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "intermediate-representation-ssa-cfg",
    titleAr:
      "التمثيل الوسيط (Intermediate Representation): تعليمات ثلاثية (Three-Address Code) وSSA ورسم تدفق التحكم (CFG)",
    titleEn:
      "Intermediate representation: three-address code, SSA, and control-flow graphs",
    summaryAr:
      "بين الشجرة وشيفرة الآلة يسكن التمثيل الوسيط (IR): لغة بسيطة مستقلة عن المصدر والهدف تُبنى عليها التحسينات. نتعلم التعليمات ثلاثية العناوين (Three-Address Code)، والكتل الأساسية (Basic Blocks) ورسم تدفق التحكم (Control Flow Graph)، وصيغة الإسناد الواحد الساكن (SSA) بدوال فاي (Phi Functions) التي جعلت التحسينات الحديثة ممكنة، ونقرأ LLVM IR حقيقيًا ونقارن تمثيلات مثل شيفرة بايت JVM وWebAssembly.",
    summaryEn:
      "Between tree and machine code lives the intermediate representation: a simple language independent of source and target on which optimizations are built. We learn three-address code, basic blocks and control-flow graphs, static single assignment form with phi functions that made modern optimizations possible, read real LLVM IR, and compare representations like JVM bytecode and WebAssembly.",
    duration: "80 دقيقة",
    source: "https://llvm.org/docs/LangRef.html",
    prerequisitesAr: [
      "الدرس السابق: أنظمة الأنواع.",
      "شجرة مزينة بالأنواع والروابط من دروس الواجهة الأمامية.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Type systems.",
      "A type-and-binding decorated tree from the front-end lessons.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "خفض تعبيرات وجمل تحكم من شجرة إلى تعليمات ثلاثية العناوين.",
      "تقسيم شيفرة إلى كتل أساسية وبناء رسم تدفق تحكمها.",
      "تحويل متغيرات إلى صيغة SSA بدوال فاي عند نقاط الدمج.",
      "قراءة LLVM IR بسيط وتسمية أجزائه وعلاقته بالشيفرة المصدرية.",
      "اختيار مستوى تمثيل وسيط يناسب هدف تحسين أو نقل.",
    ],
    objectivesEn: [
      "Lower expressions and control statements from a tree to three-address code.",
      "Split code into basic blocks and build their control-flow graph.",
      "Convert variables to SSA form with phi functions at merge points.",
      "Read simple LLVM IR and name its parts and relation to source code.",
      "Choose an IR level fitting an optimization or portability goal.",
    ],
    explanationAr: [
      "التمثيل الوسيط لغة مصممة للمترجم لا للإنسان ولا للمعالج: عمليات بسيطة، أنواع صريحة، وتحكم صريح بقفزات إلى عناوين مسماة. التعليمات ثلاثية العناوين (Three-Address Code) تفكك كل تعبير معقد إلى خطوات بمتغيرات مؤقتة: t1 = a * b ثم t2 = t1 + c. البساطة مقصودة: كل تحسين يصبح إعادة كتابة محلية سهلة الفحص بدل جراحة في شجرة متداخلة.",
      "الكتلة الأساسية (Basic Block) سلسلة تعليمات تُنفذ كلها أو لا شيء: دخول واحد من أولها وخروج واحد من آخرها بقفزة أو فرع. رسم تدفق التحكم (CFG) عقدُه الكتل وأسهمه القفزات الممكنة؛ عليه تُبنى كل تحليلات التدفق: أي تعريف يصل هنا؟ أي متغير حي؟ أي كتلة لا تُزار أبدًا؟ الشجرة تخفي التحكم في التداخل، والرسم يجعله صريحًا قابلًا للحساب.",
      "صيغة الإسناد الواحد الساكن (SSA) قاعدة واحدة قوية: كل متغير يُسند مرة واحدة فقط، وكل إعادة إسناد تصنع نسخة مرقمة جديدة. عند دمج مسارين يختلف فيهما آخر تعريف، دالة فاي (Phi) تختار النسخة بحسب الكتلة القادمة. الثمن نسخ كثيرة ودوال فاي، والكسب أن كل استعمال يشير لتعريف وحيد معروف، فتصبح تحليلات الثوابت والنسخ والحياة محلية بسيطة. LLVM وGCC وV8 كلها تعمل بـSSA في قلوبها.",
      "مستوى التمثيل اختيار تصميم: عالٍ قريب من المصدر يحتفظ ببنية الحلقات والكائنات فيسهل تحسينات لغوية، ومنخفض قريب من الآلة يعرض السجلات والعناوين فيسهل توليد الشيفرة. LLVM IR وسط منخفض بأنواع وسجلات افتراضية لا نهائية بصيغة SSA. شيفرة بايت JVM وWebAssembly تمثيلات مكدسية مصممة للنقل والأمان والتحقق. المترجمات الكبيرة تستعمل طبقات تمثيل متعددة: MLIR فكرته تعميم هذه الطبقات نفسها.",
    ],
    explanationEn: [
      "An intermediate representation is a language designed for the compiler, not humans or processors: simple operations, explicit types, and explicit control with jumps to named labels. Three-address code flattens every complex expression into steps with temporaries: t1 = a * b then t2 = t1 + c. The simplicity is deliberate: each optimization becomes an easily checked local rewrite instead of surgery on a nested tree.",
      "A basic block is an instruction sequence executed all or nothing: one entry at its top, one exit at its bottom by jump or branch. The control-flow graph has blocks as nodes and possible jumps as edges; all flow analyses build on it: which definition reaches here? Which variable is live? Which block is never visited? The tree hides control in nesting; the graph makes it explicit and computable.",
      "Static single assignment has one powerful rule: each variable is assigned exactly once, and every reassignment creates a new numbered version. Where two paths merge with different last definitions, a phi function selects the version by incoming block. The price is many versions and phis; the gain is every use references one known definition, making constant, copy, and liveness analyses simple and local. LLVM, GCC, and V8 all run SSA at their cores.",
      "IR level is a design choice: high, near source, keeping loop and object structure for language optimizations; low, near machine, exposing registers and addresses for code generation. LLVM IR is a low-middle form with types and infinite virtual registers in SSA. JVM bytecode and WebAssembly are stack representations designed for portability, safety, and verification. Large compilers use multiple IR layers: MLIR's very idea is generalizing those layers.",
    ],
    sections: [
      {
        title: {
          ar: "خفض شجرة إلى تعليمات ثلاثية",
          en: "Lowering a tree to three-address code",
        },
        paragraphs: {
          ar: [
            "الخفض (Lowering) مشي على الشجرة يولّد تعليمات بمتغيرات مؤقتة جديدة لكل عقدة عملية، وجمل التحكم تصبح قفزات شرطية إلى عناوين. الحلقة تصبح كتلة شرط وكتلة جسم وقفزة راجعة؛ الشرط يصبح فرعًا لكتلتين ودمجًا. لا سحر: كل بنية لغوية لها نمط خفض ثابت.",
            "الأنواع الصريحة في التمثيل الوسيط تمنع إعادة استنتاجها: كل مؤقت يعرف هل هو صحيح أم عشري أم مؤشر، فتختار الخلفية التعليمات الصحيحة مباشرة.",
          ],
          en: [
            "Lowering walks the tree generating instructions with fresh temporaries per operation node; control statements become conditional jumps to labels. A loop becomes a condition block, body block, and back jump; a condition becomes a branch to two blocks and a merge. No magic: every language construct has a fixed lowering pattern.",
            "Explicit types in the IR prevent re-deriving them: each temporary knows whether it is integer, float, or pointer, so the back end picks correct instructions directly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Lower an expression tree to three-address code\ncounter = [0]\ndef fresh():\n    counter[0] += 1; return f't{counter[0]}'\ndef lower(node, out):\n    if isinstance(node, (int, str)): return str(node)\n    op, a, b = node\n    ra, rb = lower(a, out), lower(b, out)\n    t = fresh(); out.append(f'{t} = {ra} {op} {rb}')\n    return t\nout = []\nresult = lower(('+', ('*','price','qty'), ('*','tax','rate')), out)\nout.append(f'total = {result}')\nprint('\\n'.join(out))",
          explanation: {
            ar: "كل عقدة عملية تصبح تعليمة بمتغير مؤقت جديد.",
            en: "Each operation node becomes an instruction with a fresh temporary.",
          },
          expectedOutput:
            "t1 = price * qty\nt2 = tax * rate\nt3 = t1 + t2\ntotal = t3",
        },
        table: {
          title: {
            ar: "قرار: مستوى التمثيل الوسيط؟",
            en: "Decision: IR level?",
          },
          headers: {
            ar: ["المستوى", "يحتفظ بـ", "يناسب"],
            en: ["Level", "Keeps", "Fits"],
          },
          rows: [
            {
              cellsAr: [
                "عالٍ (High-level IR)",
                "حلقات وكائنات وبنية لغة",
                "تحسينات لغوية ونقل بين لغات",
              ],
              cellsEn: [
                "High-level IR",
                "Loops, objects, language structure",
                "Language optimizations, transpiling",
              ],
            },
            {
              cellsAr: [
                "وسط SSA (LLVM IR)",
                "أنواع وسجلات افتراضية وتحكم صريح",
                "تحسينات عامة وتوليد متعدد الأهداف",
              ],
              cellsEn: [
                "SSA middle (LLVM IR)",
                "Types, virtual registers, explicit control",
                "General optimization, multi-target codegen",
              ],
            },
            {
              cellsAr: [
                "شيفرة بايت مكدسية",
                "عمليات مكدس مضغوطة قابلة للتحقق",
                "نقل وأمان وتوزيع محمول",
              ],
              cellsEn: [
                "Stack bytecode",
                "Compact verifiable stack operations",
                "Portability, safety, portable distribution",
              ],
            },
            {
              cellsAr: [
                "منخفض آلي",
                "سجلات حقيقية وتعليمات هدف",
                "جدولة وتوزيع سجلات نهائي",
              ],
              cellsEn: [
                "Machine-level IR",
                "Real registers, target instructions",
                "Scheduling, final register allocation",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: SSA ليست لغة بل خاصية تمثيل",
            en: "Note: SSA is a property, not a language",
          },
          body: {
            ar: "أي تمثيل وسيط يمكن أن يكون بصيغة SSA أو لا؛ الخاصية هي الإسناد الواحد لكل نسخة متغير.",
            en: "Any IR may or may not be in SSA form; the property is single assignment per variable version.",
          },
        },
      },
      {
        title: {
          ar: "كتل أساسية ورسم تدفق",
          en: "Basic blocks and the flow graph",
        },
        paragraphs: {
          ar: [
            "اقطع الشيفرة عند كل عنوان قفز وكل تعليمة بعد قفزة: ما بين القطع كتل أساسية. ثم صل كل كتلة بخلفائها: هدف قفزتها وسقوطها الطبيعي. الرسم الناتج خريطة كل مسارات التنفيذ الممكنة، وعليه تُحسب الحلقات كنقاط رجوع، والكتل الميتة كعقد بلا وصول من البداية.",
            "كل تحليل لاحق في الكورس يمشي على هذا الرسم: تدفق بيانات، حياة متغيرات، هيمنة كتل. إتقان بنائه يدويًا على مثال صغير يجعل خوارزميات التحسين مفهومة لا صناديق سوداء.",
          ],
          en: [
            "Cut code at every jump target and every instruction after a jump: between cuts lie basic blocks. Then connect each block to its successors: jump target and natural fall-through. The resulting graph maps all possible execution paths; loops are computed as back edges, dead blocks as nodes unreachable from entry.",
            "Every later analysis in this course walks this graph: dataflow, variable liveness, block dominance. Mastering its hand construction on a small example makes optimization algorithms understandable, not black boxes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Basic blocks and CFG edges for a tiny loop\nblocks = {\n 'entry': ['i = 0', 'sum = 0', 'goto cond'],\n 'cond':  ['if i >= n goto exit'],\n 'body':  ['sum = sum + a[i]', 'i = i + 1', 'goto cond'],\n 'exit':  ['return sum'],\n}\nedges = {'entry':['cond'], 'cond':['body','exit'], 'body':['cond'], 'exit':[]}\nfor b, succ in edges.items():\n    print(f'{b:6s} -> {succ}')\nprint('back edge body->cond makes the loop')",
          explanation: {
            ar: "سهم راجع واحد يصنع حلقة في الرسم.",
            en: "One back edge makes a loop in the graph.",
          },
          expectedOutput: "entry  -> ['cond']\ncond   -> ['body', 'exit']\nbody   -> ['cond']\nexit   -> []\nback edge body->cond makes the loop",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم CFG قبل أي تحسين يدوي",
            en: "Tip: draw the CFG before any manual optimization",
          },
          body: {
            ar: "أغلب أخطاء نقل الشيفرة عبر فروع تظهر في الرسم وتختفي في النص المتسلسل.",
            en: "Most code-motion bugs across branches show in the graph and hide in sequential text.",
          },
        },
      },
      {
        title: {
          ar: "SSA ودوال فاي عند الدمج",
          en: "SSA and phi functions at merges",
        },
        paragraphs: {
          ar: [
            "متغير يُسند في فرعي شرط بقيمتين ثم يُستعمل بعد الدمج: أي نسخة تصل الاستعمال؟ دالة فاي في أول كتلة الدمج تختار بحسب الكتلة التي جئنا منها. هي ليست عملية تنفيذية حقيقية بل إعلان اختيار يحوّله مولد الشيفرة لاحقًا إلى نسخ على الحواف أو يذيبه بتوزيع السجلات.",
            "بناء SSA الكامل يحتاج حدود هيمنة (Dominance Frontiers) لحساب أين تلزم دوال فاي بالضبط دون إفراط. لكن الفكرة الأساسية تكفي الآن: نسخة لكل إسناد، وفاي عند كل دمج متعارض التعريفات.",
          ],
          en: [
            "A variable assigned different values in two condition branches then used after the merge: which version reaches the use? A phi function atop the merge block selects by which block we came from. It is not a real executable operation but a choice declaration the code generator later turns into edge copies or dissolves via register allocation.",
            "Full SSA construction needs dominance frontiers to compute exactly where phis are required without excess. But the core idea suffices now: a version per assignment, and a phi at every merge with conflicting definitions.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "; LLVM-like SSA for: if (x > 0) y = 1 else y = 2; return y\nentry:\n  %cond = icmp sgt i32 %x, 0\n  br i1 %cond, label %then, label %else\nthen:\n  br label %merge\nelse:\n  br label %merge\nmerge:\n  %y = phi i32 [ 1, %then ], [ 2, %else ]\n  ret i32 %y",
          explanation: {
            ar: "فاي تختار النسخة بحسب الكتلة القادمة.",
            en: "Phi selects the version by incoming block.",
          },
          expectedOutput: "merge:",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فاي ليست نداء دالة",
            en: "Warning: phi is not a function call",
          },
          body: {
            ar: "لا تُنفذ فاي كعملية؛ هي اختيار على حافة الرسم يذوب في توليد الشيفرة.",
            en: "Phi does not execute as an operation; it is a graph-edge choice dissolving in code generation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تمثيل وسيط بلا أنواع صريحة",
          en: "IR without explicit types",
        },
        body: {
          ar: "إعادة استنتاج الأنواع في كل مرحلة بطيئة وخاطئة؛ احمل النوع مع كل مؤقت.",
          en: "Re-deriving types at every stage is slow and error-prone; carry type with each temporary.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خلط كتلة أساسية بفرع واحد",
          en: "Confusing a basic block with one branch",
        },
        body: {
          ar: "الكتلة دخول واحد وخروج واحد؛ قفزة في وسطها تعني أنها كتلتان.",
          en: "A block has one entry and one exit; a jump in its middle means two blocks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إسنادات متعددة لنسخة SSA واحدة",
          en: "Multiple assignments to one SSA version",
        },
        body: {
          ar: "كسر الإسناد الواحد يفسد كل تحليل مبني عليه؛ نسخة جديدة لكل إسناد.",
          en: "Breaking single assignment corrupts every analysis built on it; new version per assignment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اخفض حلقة كاملة",
          en: "Lower a full loop",
        },
        prompt: {
          ar: "اخفض حلقة تجمع عناصر قائمة إلى كتل أساسية بعناوين وقفزات، وارسم أسهم CFG نصيًا.",
          en: "Lower a loop summing list elements to basic blocks with labels and jumps, and draw CFG edges textually.",
        },
        requirements: {
          ar: [
            "كتل: بداية وشرط وجسم وخروج.",
            "أسهم خلفاء لكل كتلة وسهم راجع محدد.",
          ],
          en: [
            "Blocks: entry, condition, body, exit.",
            "Successor edges per block with the back edge named.",
          ],
        },
        hint: {
          ar: "الشرط كتلة وحدها لأن القفزة الراجعة تستهدفه.",
          en: "The condition is its own block because the back jump targets it.",
        },
        solution: {
          language: "python",
          code: "blocks = ['entry','cond','body','exit']\nedges = {'entry':['cond'],'cond':['body','exit'],'body':['cond'],'exit':[]}\nfor b in blocks: print(b, '->', edges[b])\nprint('back edge: body -> cond')",
          explanation: {
            ar: "بنية الحلقة كلها في سهم راجع واحد.",
            en: "The whole loop structure is one back edge.",
          },
        },
      },
      {
        title: {
          ar: "حوّل إلى SSA",
          en: "Convert to SSA",
        },
        prompt: {
          ar: "حوّل شيفرة فيها x يُسند قبل شرط وفي فرعيه ثم يُستعمل بعده إلى صيغة SSA بدالة فاي واحدة.",
          en: "Convert code where x is assigned before a condition and in both branches, then used after, into SSA form with one phi function.",
        },
        requirements: {
          ar: ["نسخ مرقمة لكل إسناد.", "فاي في كتلة الدمج تختار بحسب القادم."],
          en: [
            "Numbered versions per assignment.",
            "Phi in the merge block selecting by predecessor.",
          ],
        },
        hint: {
          ar: "الاستعمال بعد الدمج يقرأ نتيجة فاي لا أي نسخة فرع مباشرة.",
          en: "The use after merge reads the phi result, not either branch version directly.",
        },
        solution: {
          language: "text",
          code: "x1 = 0\nif cond goto then else goto else\nthen: x2 = 1; goto merge\nelse: x3 = 2; goto merge\nmerge: x4 = phi(x2 from then, x3 from else)\nuse x4",
          explanation: {
            ar: "نسخة لكل إسناد وفاي واحدة عند الدمج المتعارض.",
            en: "A version per assignment and one phi at the conflicting merge.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التمثيل الوسيط لغة المترجم البسيطة بين الشجرة والآلة.",
      "تعليمات ثلاثية تفكك التعابير لمؤقتات وخطوات صغيرة.",
      "كتل أساسية ورسم تدفق يجعلان التحكم صريحًا قابلًا للحساب.",
      "SSA إسناد واحد لكل نسخة وفاي عند الدمج، أساس التحسين الحديث.",
      "مستوى التمثيل اختيار بين بنية لغة وقرب آلة.",
    ],
    takeawaysEn: [
      "The IR is the compiler's simple language between tree and machine.",
      "Three-address code flattens expressions into temporaries and small steps.",
      "Basic blocks and the flow graph make control explicit and computable.",
      "SSA is one assignment per version with phi at merges, the basis of modern optimization.",
      "IR level chooses between language structure and machine closeness.",
    ],
    glossary: [
      {
        term: "التمثيل الوسيط (IR)",
        definition: {
          ar: "لغة بسيطة بين المصدر والهدف للتحسين والنقل.",
          en: "A simple language between source and target for optimization and portability.",
        },
      },
      {
        term: "الكتلة الأساسية (Basic Block)",
        definition: {
          ar: "سلسلة تعليمات بدخول وخروج واحدين.",
          en: "An instruction sequence with one entry and one exit.",
        },
      },
      {
        term: "رسم تدفق التحكم (CFG)",
        definition: {
          ar: "عقد كتل وأسهم قفزات ممكنة.",
          en: "Block nodes and possible-jump edges.",
        },
      },
      {
        term: "SSA",
        definition: {
          ar: "إسناد واحد ساكن لكل نسخة متغير.",
          en: "Static single assignment per variable version.",
        },
      },
      {
        term: "دالة فاي (Phi Function)",
        definition: {
          ar: "اختيار نسخة بحسب الكتلة القادمة عند دمج.",
          en: "Selecting a version by incoming block at a merge.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# IR levels at a glance\nlevels = [\n ('AST', 'source structure, nested'),\n ('LLVM IR', 'SSA, typed, explicit control'),\n ('bytecode', 'stack ops, portable, verifiable'),\n ('machine IR', 'real registers, target instructions'),\n]\nfor name, desc in levels: print(f'{name:12s} {desc}')",
    quiz: [
      {
        questionAr: "كتلة أساسية تعريفها الدقيق:",
        questionEn: "A basic block is precisely:",
        optionsAr: [
          "أي مجموعة أسطر متجاورة",
          "جسم حلقة فقط",
          "دالة صغيرة",
          "دخول واحد وخروج واحد تُنفذ كلها أو لا شيء",
        ],
        optionsEn: [
          "Any adjacent line group",
          "Only a loop body",
          "A small function",
          "One entry, one exit, executed all or nothing",
        ],
        answer: 3,
        explanationAr: "الدخول والخروج الواحدان جوهر التعريف.",
        explanationEn: "Single entry and exit are the definition's core.",
      },
      {
        questionAr: "دالة فاي لازمة عندما:",
        questionEn: "A phi function is needed when:",
        optionsAr: [
          "مساران يدمجان بتعريفين مختلفين لمتغير يُستعمل بعدهما",
          "يوجد جمع بسيط",
          "توجد دالة خارجية",
          "يوجد تعليق",
        ],
        optionsEn: [
          "Two paths merge with different definitions of a variable used afterward",
          "There is simple addition",
          "There is an external function",
          "There is a comment",
        ],
        answer: 0,
        explanationAr: "الدمج المتعارض التعريفات موضع فاي.",
        explanationEn: "Conflicting-definition merges are phi's place.",
      },
      {
        questionAr: "كسب SSA الأساسي للتحسينات:",
        questionEn: "SSA's core gain for optimizations:",
        optionsAr: [
          "شيفرة أقصر نصيًا دائمًا",
          "كل استعمال يشير لتعريف وحيد معروف",
          "إلغاء الحلقات",
          "أنواع ديناميكية",
        ],
        optionsEn: [
          "Always shorter text code",
          "Every use references one known definition",
          "Eliminating loops",
          "Dynamic types",
        ],
        answer: 1,
        explanationAr: "تعريف وحيد لكل استعمال يجعل التحليل محليًا.",
        explanationEn: "One definition per use makes analysis local.",
      },
      {
        questionAr: "شيفرة بايت JVM وWebAssembly مصممة أساسًا لـ:",
        questionEn: "JVM bytecode and WebAssembly are designed mainly for:",
        optionsAr: [
          "سرعة معالج واحد",
          "إخفاء المصدر فقط",
          "نقل وأمان وتحقق قبل التنفيذ",
          "تحرير نصي",
        ],
        optionsEn: [
          "Single-processor speed",
          "Only hiding source",
          "Portability, safety, and pre-execution verification",
          "Text editing",
        ],
        answer: 2,
        explanationAr: "المكدسية المضغوطة القابلة للتحقق هدفها النقل الآمن.",
        explanationEn:
          "Compact verifiable stack form aims at safe portability.",
      },
    ],
  },
  {
    slug: "runtime-stack-frames-closures",
    titleAr:
      "بيئة التشغيل (Runtime): إطارات المكدس (Stack Frames) واتفاقيات النداء (Calling Conventions) والإغلاقات",
    titleEn: "Runtime: stack frames, calling conventions, and closures",
    summaryAr:
      "البرنامج المترجم يحتاج بيئة تشغيل (Runtime) تنظم الذاكرة والنداءات: إطار مكدس (Stack Frame) لكل نداء دالة بوسائطه ومحلياته وعنوان عودته، واتفاقية نداء (Calling Convention) تحدد سجلات الوسائط والإرجاع ومسؤوليات الحفظ، وكوْم (Heap) للكائنات طويلة العمر، وإغلاقات (Closures) تحمل بيئتها، واستثناءات تفك المكدس. نفهم ما يحدث فعلًا عند نداء دالة من تعليمة النداء حتى العودة.",
    summaryEn:
      "A compiled program needs a runtime organizing memory and calls: a stack frame per function call with arguments, locals, and return address; a calling convention fixing argument and return registers and save responsibilities; a heap for long-lived objects; closures carrying their environment; and exceptions unwinding the stack. We understand what actually happens from call instruction to return.",
    duration: "75 دقيقة",
    source: "https://refspecs.linuxfoundation.org/elf/x86_64-abi-0.99.pdf",
    prerequisitesAr: [
      "الدرس السابق: التمثيل الوسيط.",
      "نطاقات معجمية وإغلاقات مفاهيميًا من درس التحليل الدلالي.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Intermediate representation.",
      "Lexical scopes and closures conceptually from semantic analysis.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "رسم إطار مكدس بوسائط ومحليات وعنوان عودة ومؤشر إطار.",
      "شرح اتفاقية نداء x86-64 System V بسجلاتها ومسؤوليات حفظها.",
      "التمييز بين مكدس وكوْم ومتى يهرب متغير من إطاره إلى الكوْم.",
      "تمثيل إغلاق كزوج شيفرة وبيئة ملتقطة وتتبع عمرها.",
      "تتبع فك مكدس الاستثناءات وكلفة جداول الفك.",
    ],
    objectivesEn: [
      "Draw a stack frame with arguments, locals, return address, and frame pointer.",
      "Explain the x86-64 System V calling convention, registers, and save duties.",
      "Distinguish stack from heap and when a variable escapes its frame to the heap.",
      "Represent a closure as code plus captured environment and trace its lifetime.",
      "Trace exception stack unwinding and the cost of unwind tables.",
    ],
    explanationAr: [
      "كل نداء دالة ينشئ إطار مكدس (Stack Frame): عنوان عودة يدفعه المعالج، مؤشر إطار سابق، وسائط فائضة عن السجلات، متغيرات محلية، ومساحة حفظ سجلات. المكدس ينمو ويتقلص بانضباط النداء والعودة، فتخصيص المحليات وتحريرها مجرد تحريك مؤشر مكدس. لهذا المحليات رخيصة، ولهذا يفيض المكدس عند تكرار عميق بلا قاعدة.",
      "اتفاقية النداء (Calling Convention) عقد بين المنادي والمنادى: في x86-64 System V تمر الوسائط الستة الأولى الصحيحة في سجلات RDI وRSI وRDX وRCX وR8 وR9، والإرجاع في RAX، وبعض السجلات يحفظها المنادي إن أراد بقاءها وبعضها يحفظه المنادى إن استعملها. كسر الاتفاقية لا يرفضه المعالج؛ يفسد البرنامج صامتًا. لهذا هي جزء من واجهة ABI الثنائية لا تفصيل داخلي.",
      "ما يعيش أطول من ندائه لا يصلح للمكدس: كائن يُرجع أو يُخزن في بنية أو تلتقطه إغلاقة يهرب (Escape) إلى الكوْم (Heap) حيث يديره جامع قمامة أو تحرير صريح. تحليل الهروب (Escape Analysis) في المترجم يثبت أن كائنًا لا يهرب فيبقيه على المكدس أو يذيبه في سجلات، مكسب أداء صامت في Java وGo وغيرهما.",
      "الإغلاقة (Closure) زوج: مؤشر شيفرة الدالة وبيئة ملتقطة تحمل متغيرات مكان تعريفها. حين تُنادى لاحقًا من مكان آخر، تقرأ بيئتها المحمولة لا متغيرات المنادي، تجسيدًا للنطاق المعجمي. الاستثناءات تفك المكدس إطارًا إطارًا باحثة عن معالج، مستعينة بجداول فك (Unwind Tables) تصف كل إطار؛ كلفتها ذاكرة جداول لا زمن عند غياب الاستثناء في التصاميم الحديثة.",
    ],
    explanationEn: [
      "Each function call creates a stack frame: a return address pushed by the processor, saved frame pointer, arguments overflowing registers, local variables, and register save space. The stack grows and shrinks with call-return discipline, so allocating and freeing locals is just moving a stack pointer. That is why locals are cheap, and why the stack overflows on deep recursion without a base case.",
      "A calling convention is a contract between caller and callee: in x86-64 System V the first six integer arguments pass in RDI, RSI, RDX, RCX, R8, R9, return is in RAX, some registers the caller saves if it wants them preserved and others the callee saves if it uses them. Breaking the convention is not rejected by the processor; it silently corrupts the program. That is why it is part of the binary ABI, not an internal detail.",
      "What outlives its call cannot live on the stack: an object returned, stored in a structure, or captured by a closure escapes to the heap, managed by a garbage collector or explicit freeing. Escape analysis in the compiler proves an object does not escape, keeping it on the stack or dissolving it into registers, a silent performance win in Java, Go, and others.",
      "A closure is a pair: function code pointer and a captured environment holding definition-place variables. Called later from elsewhere, it reads its carried environment, not the caller's variables, embodying lexical scoping. Exceptions unwind the stack frame by frame seeking a handler, aided by unwind tables describing each frame; their cost is table memory, not time when no exception occurs in modern designs.",
    ],
    sections: [
      {
        title: {
          ar: "نداء دالة خطوة بخطوة",
          en: "A function call step by step",
        },
        paragraphs: {
          ar: [
            "منادي يضع الوسائط في سجلات الاتفاقية وينفذ تعليمة نداء تدفع عنوان العودة وتقفز. المنادى يبني إطاره: يحفظ مؤشر الإطار، يحجز محلياته، يحفظ السجلات الواجبة عليه. عند العودة يضع النتيجة في سجل الإرجاع، يفك إطاره، ويقفز لعنوان العودة. كل دالة تراها تخفي هذا الرقص نفسه.",
            "الدوال الورقية الصغيرة قد لا تبني إطارًا أصلًا وتعمل في السجلات فقط، والتضمين (Inlining) يلغي النداء كله بنسخ الجسم. فهم الإطار يشرح كلفة النداء ومتى تهم.",
          ],
          en: [
            "The caller places arguments in convention registers and executes a call instruction pushing the return address and jumping. The callee builds its frame: saves the frame pointer, reserves locals, saves its obligated registers. On return it places the result in the return register, tears down its frame, and jumps to the return address. Every function you see hides this same dance.",
            "Small leaf functions may build no frame at all, working only in registers, and inlining eliminates the call entirely by copying the body. Understanding frames explains call cost and when it matters.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "; x86-64 System V: add(a, b) called with 3, 4\nmov edi, 3          ; first argument register\nmov esi, 4          ; second argument register\ncall add            ; pushes return address, jumps\n; result now in eax\nadd:\n  lea eax, [rdi + rsi]   ; return value in rax/eax\n  ret                     ; pop return address, jump back",
          explanation: {
            ar: "وسائط في سجلات الاتفاقية ونتيجة في سجل الإرجاع.",
            en: "Arguments in convention registers, result in the return register.",
          },
          expectedOutput: "result in eax",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش هذا المتغير؟",
            en: "Decision: where does this variable live?",
          },
          headers: {
            ar: ["العمر", "المكان", "السبب"],
            en: ["Lifetime", "Place", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "داخل نداء واحد",
                "سجل أو مكدس",
                "يحرر تلقائيًا بالعودة",
              ],
              cellsEn: [
                "Within one call",
                "Register or stack",
                "Freed automatically on return",
              ],
            },
            {
              cellsAr: [
                "يُرجع للمنادي",
                "كوْم أو نسخ قيمة",
                "إطار المنشئ سيختفي",
              ],
              cellsEn: [
                "Returned to caller",
                "Heap or value copy",
                "Creator frame will vanish",
              ],
            },
            {
              cellsAr: [
                "تلتقطه إغلاقة",
                "بيئة كوْم ملتقطة",
                "يعيش ما عاشت الإغلاقة",
              ],
              cellsEn: [
                "Captured by closure",
                "Captured heap environment",
                "Lives as long as the closure",
              ],
            },
            {
              cellsAr: [
                "عام طوال البرنامج",
                "قسم بيانات ثابت",
                "عمر البرنامج كله",
              ],
              cellsEn: [
                "Program-wide global",
                "Static data section",
                "Whole program lifetime",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مؤشر الإطار اختياري في التحسين",
            en: "Note: the frame pointer is optional when optimizing",
          },
          body: {
            ar: "المترجمات المحسّنة تستغني عن مؤشر إطار وتحسب المواضع من مؤشر المكدس، مكسب سجل وسرعة وثمن أصعب للمصححات تعوضه جداول الفك.",
            en: "Optimizing compilers omit the frame pointer, computing positions from the stack pointer: a register and speed gain, harder debugging compensated by unwind tables.",
          },
        },
      },
      {
        title: {
          ar: "هروب إلى الكوْم وتحليله",
          en: "Escape to the heap and its analysis",
        },
        paragraphs: {
          ar: [
            "كائن يُنشأ ويُستعمل ويموت داخل دالة واحدة مرشح مكدس؛ كائن يُرجع أو يُمرر لدالة مجهولة أو يُخزن في حقل كائن آخر هارب. تحليل الهروب يتتبع تدفق المراجع عبر النداءات والتخزينات ليحكم لكل موقع تخصيص. الحكم الخاطئ محافظًا يكلف أداء، والخاطئ متفائلًا يفسد ذاكرة، فالتحليل محافظ دائمًا عند الشك.",
            "في Go يظهر الحكم بأدوات التشخيص فيقرر المبرمج إعادة هيكلة لتقليل تخصيصات الكوْم في مسارات ساخنة. معرفة الهروب مهارة أداء عملية لا نظرية مترجمات فقط.",
          ],
          en: [
            "An object created, used, and dying inside one function is a stack candidate; one returned, passed to an unknown function, or stored in another object's field escapes. Escape analysis tracks reference flow through calls and stores to judge each allocation site. A wrongly conservative verdict costs performance; a wrongly optimistic one corrupts memory, so analysis is always conservative under doubt.",
            "In Go the verdict surfaces in diagnostic tools, so programmers restructure to reduce heap allocations on hot paths. Knowing escape is a practical performance skill, not only compiler theory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Escape intuition: who can still reach this object after return?\ncases = {\n 'local temp list, summed and dropped': 'stack / registers',\n 'returned list': 'heap (escapes to caller)',\n 'captured by returned closure': 'heap environment',\n 'stored into a global registry': 'heap (global reach)',\n}\nfor case, place in cases.items():\n    print(f'{case:42s} -> {place}')",
          explanation: {
            ar: "سؤال الهروب: من يصل للكائن بعد عودة منشئه؟",
            en: "The escape question: who can reach the object after its creator returns?",
          },
          expectedOutput:
            "local temp list, summed and dropped        -> stack / registers\nreturned list                              -> heap (escapes to caller)\ncaptured by returned closure               -> heap environment\nstored into a global registry              -> heap (global reach)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قلّل الهروب في المسارات الساخنة",
            en: "Tip: reduce escape on hot paths",
          },
          body: {
            ar: "إعادة استعمال مخزن مؤقت وتمريره بدل إنشاء جديد كل مرة يخفف ضغط جامع القمامة ملحوظًا.",
            en: "Reusing a buffer passed in instead of allocating anew each time noticeably eases garbage-collector pressure.",
          },
        },
      },
      {
        title: {
          ar: "إغلاقة تحمل بيئتها",
          en: "A closure carrying its environment",
        },
        paragraphs: {
          ar: [
            "عداد يصنع دالة زيادة تحتفظ بعدّادها الخاص: كل نداء للصانع بيئة جديدة وعداد مستقل. التمثيل زوج شيفرة وبيئة؛ النداء يمرر البيئة وسيطًا خفيًا. هكذا تتحول دالة إلى كائن حالة بلا صنف مكتوب.",
            "التقاط بالمرجع مقابل بالقيمة قرار لغوي يظهر في حلقات: هل ترى كل الإغلاقات المتغير نفسه المتغير أم نسخة لكل تكرار؟ فهم البيئة الملتقطة يتنبأ بالسلوك قبل تشغيله.",
          ],
          en: [
            "A counter factory makes an increment function keeping its own count: each factory call is a new environment and independent counter. Representation is code plus environment; calling passes the environment as a hidden argument. That is how a function becomes a stateful object with no written class.",
            "Capture by reference versus by value is a language decision surfacing in loops: do all closures see the same changing variable or a copy per iteration? Understanding the captured environment predicts behavior before running it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def make_counter(start=0):\n    state = {'n': start}   # captured environment\n    def inc():\n        state['n'] += 1\n        return state['n']\n    return inc   # closure: code + environment\na, b = make_counter(), make_counter(100)\nprint(a(), a(), b())   # independent environments",
          explanation: {
            ar: "بيئتان مستقلتان لشيفرة واحدة.",
            en: "Two independent environments for one code body.",
          },
          expectedOutput: "1 2 101",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إغلاقة تلتقط أكثر مما تظن",
            en: "Warning: a closure may capture more than you think",
          },
          body: {
            ar: "التقاط متغير كبير أو كائن ضخم يبقيه حيًا ما عاشت الإغلاقة؛ تسريب ذاكرة صامت في خوادم طويلة العمر.",
            en: "Capturing a large variable or huge object keeps it alive as long as the closure lives; a silent memory leak in long-lived servers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "افتراض ترتيب وسائط بلا اتفاقية",
          en: "Assuming argument order without a convention",
        },
        body: {
          ar: "السجلات والمكدس بترتيب ABI محدد؛ تخمينه يفسد النداءات بين لغات ومكتبات.",
          en: "Registers and stack follow a defined ABI order; guessing corrupts calls across languages and libraries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إرجاع مرجع لمحلي مكدسي",
          en: "Returning a reference to a stack local",
        },
        body: {
          ar: "الإطار يختفي بالعودة فيشير المرجع لذاكرة معاد استعمالها؛ خطأ كلاسيكي في C وC++.",
          en: "The frame vanishes on return, leaving a reference to reused memory; a classic C and C++ bug.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاهل كلفة الاستثناءات في مسار ساخن",
          en: "Ignoring exception cost on a hot path",
        },
        body: {
          ar: "رمي استثناء لفك مكدس طويل أغلى بكثير من إرجاع خطأ؛ احصر الاستثناء للاستثنائي فعلًا.",
          en: "Throwing through a long stack costs far more than returning an error; reserve exceptions for the truly exceptional.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ارسم إطارات تكرار",
          en: "Draw recursion frames",
        },
        prompt: {
          ar: "ارسم إطارات مكدس لحساب مضروب 4 تكراريًا عند أعمق نقطة، بوسيط كل إطار وعنوان عودته الرمزي.",
          en: "Draw stack frames computing factorial of 4 recursively at the deepest point, with each frame's argument and symbolic return address.",
        },
        requirements: {
          ar: [
            "أربعة إطارات مرتبة من الأقدم للأحدث.",
            "قيمة كل إطار عند العودة المتسلسلة.",
          ],
          en: [
            "Four frames ordered oldest to newest.",
            "Each frame's value during the return cascade.",
          ],
        },
        hint: {
          ar: "كل إطار ينتظر نتيجة ابنه ليضربها في وسيطه.",
          en: "Each frame awaits its child's result to multiply by its argument.",
        },
        solution: {
          language: "python",
          code: "frames = [(4,'wait 3!'),(3,'wait 2!'),(2,'wait 1!'),(1,'return 1')]\nfor n, state in frames: print(f'fact({n}) {state}')\nprint('returns: 1, 2, 6, 24')",
          explanation: {
            ar: "المكدس ذاكرة الانتظار التكراري كلها.",
            en: "The stack is the recursion's whole waiting memory.",
          },
        },
      },
      {
        title: {
          ar: "صنّف هروب كائنات",
          en: "Classify object escape",
        },
        prompt: {
          ar: "صنّف: قائمة مؤقتة داخل دالة، كائن يُخزن في ذاكرة تخزين عامة، متغير تلتقطه إغلاقة مرجعة، عدد صحيح محلي.",
          en: "Classify: a temporary list inside a function, an object stored in a global cache, a variable captured by a returned closure, a local integer.",
        },
        requirements: {
          ar: [
            "مكان كل واحد: سجل/مكدس/كوْم مع تعليل عمر.",
            "أيها يستطيع تحليل الهروب إنقاذه من الكوْم؟",
          ],
          en: [
            "Place for each: register/stack/heap with lifetime justification.",
            "Which can escape analysis save from the heap?",
          ],
        },
        hint: {
          ar: "اسأل من يصل إليه بعد عودة منشئه.",
          en: "Ask who can reach it after its creator returns.",
        },
        solution: {
          language: "python",
          code: "answers = {\n 'temporary list': 'stack (dies in function)',\n 'global cache object': 'heap (global reach)',\n 'captured variable': 'heap environment',\n 'local int': 'register',\n}\nfor k,v in answers.items(): print(k,'->',v)",
          explanation: {
            ar: "العمر بعد العودة هو الحكم الوحيد.",
            en: "Lifetime after return is the sole judge.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إطار مكدس لكل نداء: عودة ووسائط ومحليات وحفظ سجلات.",
      "اتفاقية النداء عقد ABI بسجلات وسائط وإرجاع وحفظ.",
      "ما يعيش بعد ندائه يهرب للكوْم؛ تحليل الهروب ينقذ ما لا يهرب.",
      "الإغلاقة شيفرة زائد بيئة ملتقطة تحمل نطاق تعريفها.",
      "الاستثناءات تفك المكدس بجداول فك وكلفة عند الرمي.",
    ],
    takeawaysEn: [
      "A stack frame per call: return address, arguments, locals, saved registers.",
      "The calling convention is an ABI contract of argument, return, and save registers.",
      "What outlives its call escapes to the heap; escape analysis saves what does not.",
      "A closure is code plus captured environment carrying its definition scope.",
      "Exceptions unwind the stack via unwind tables, costing at throw time.",
    ],
    glossary: [
      {
        term: "إطار المكدس (Stack Frame)",
        definition: {
          ar: "مساحة نداء واحدة: عودة ووسائط ومحليات.",
          en: "One call's space: return address, arguments, locals.",
        },
      },
      {
        term: "اتفاقية النداء (Calling Convention)",
        definition: {
          ar: "عقد سجلات الوسائط والإرجاع والحفظ بين منادٍ ومنادى.",
          en: "Argument, return, and save register contract between caller and callee.",
        },
      },
      {
        term: "الهروب (Escape)",
        definition: {
          ar: "عيش كائن بعد نداء منشئه فيحتاج كوْمًا.",
          en: "An object outliving its creator call, needing the heap.",
        },
      },
      {
        term: "الإغلاقة (Closure)",
        definition: {
          ar: "شيفرة دالة زائد بيئة ملتقطة من مكان تعريفها.",
          en: "Function code plus environment captured from its definition place.",
        },
      },
      {
        term: "فك المكدس (Unwinding)",
        definition: {
          ar: "طي إطارات بحثًا عن معالج استثناء.",
          en: "Folding frames seeking an exception handler.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Where values live, by lifetime\nplaces = [\n ('register', 'one computation'),\n ('stack frame', 'one call'),\n ('heap', 'until collected or freed'),\n ('static data', 'whole program'),\n]\nfor place, life in places: print(f'{place:14s} {life}')",
    quiz: [
      {
        questionAr: "محليات دالة رخيصة التخصيص لأن:",
        questionEn: "Function locals are cheap to allocate because:",
        optionsAr: [
          "تحريك مؤشر مكدس عند النداء والعودة",
          "جامع قمامة فوري",
          "ذاكرة لا نهائية",
          "نسخ على الكوْم",
        ],
        optionsEn: [
          "Moving a stack pointer at call and return",
          "Instant garbage collection",
          "Infinite memory",
          "Copying to the heap",
        ],
        answer: 0,
        explanationAr: "انضباط النداء والعودة يجعل التحرير مجانيًا.",
        explanationEn: "Call-return discipline makes freeing free.",
      },
      {
        questionAr: "كسر اتفاقية نداء عند ربط مكتبة بلغة أخرى يسبب:",
        questionEn:
          "Breaking a calling convention when linking a library in another language causes:",
        optionsAr: [
          "خطأ ترجمة دائمًا",
          "فساد صامت لا رفض معالج",
          "بطئًا فقط",
          "لا شيء",
        ],
        optionsEn: [
          "Always a compile error",
          "Silent corruption, not processor rejection",
          "Only slowness",
          "Nothing",
        ],
        answer: 1,
        explanationAr: "المعالج ينفذ العقد الخاطئ بلا شكوى.",
        explanationEn:
          "The processor executes the wrong contract without complaint.",
      },
      {
        questionAr: "متغير تلتقطه إغلاقة مرجعة يعيش في:",
        questionEn: "A variable captured by a returned closure lives in:",
        optionsAr: [
          "إطار منشئه المختفي",
          "سجل عودة",
          "بيئة كوْم ملتقطة",
          "قسم شيفرة",
        ],
        optionsEn: [
          "Its vanished creator frame",
          "The return register",
          "A captured heap environment",
          "The code section",
        ],
        answer: 2,
        explanationAr: "عمره عمر الإغلاقة لا عمر النداء.",
        explanationEn: "Its lifetime is the closure's, not the call's.",
      },
      {
        questionAr: "تحليل الهروب محافظ عند الشك لأن الخطأ المتفائل:",
        questionEn:
          "Escape analysis is conservative under doubt because an optimistic error:",
        optionsAr: [
          "يبطئ فقط",
          "يكبر الملف",
          "يغير الأنواع",
          "يفسد ذاكرة بإبقاء هارب على مكدس ميت",
        ],
        optionsEn: [
          "Only slows down",
          "Enlarges the file",
          "Changes types",
          "Corrupts memory by keeping an escapee on a dead stack",
        ],
        answer: 3,
        explanationAr: "المحافظ يكلف أداء والمتفائل يكلف صحة.",
        explanationEn:
          "Conservative costs performance; optimistic costs correctness.",
      },
    ],
  },
  {
    slug: "dataflow-analysis-liveness",
    titleAr:
      "تحليل تدفق البيانات (Dataflow Analysis): التعريفات الواصلة (Reaching Definitions) وحياة المتغيرات (Liveness)",
    titleEn: "Dataflow analysis: reaching definitions and variable liveness",
    summaryAr:
      "قبل تحسين أي شيفرة يجب أن يعرف المترجم حقائق عنها عند كل نقطة: أي تعريف يصل هنا؟ أي متغير حي سيُستعمل لاحقًا؟ أي تعبير حُسب من قبل؟ تحليل تدفق البيانات (Dataflow Analysis) إطار عام بمعادلات على رسم تدفق التحكم تُحل بنقطة ثابتة (Fixed Point) وقوائم عمل (Worklist)، نبني به تحليلي التعريفات الواصلة وحياة المتغيرات يدويًا وبرمجيًا، ونفهم الشبكات (Lattices) واتجاه التحليل أماميًا وخلفيًا.",
    summaryEn:
      "Before optimizing any code, the compiler must know facts about it at every point: which definition reaches here? Which variable is live for later use? Which expression was already computed? Dataflow analysis is a general framework of equations over the control-flow graph solved by fixed point and worklists; we build reaching-definitions and liveness analyses by hand and in code, and understand lattices and forward versus backward direction.",
    duration: "80 دقيقة",
    source: "https://llvm.org/docs/Passes.html",
    prerequisitesAr: [
      "الدرس السابق: بيئة التشغيل.",
      "كتل أساسية ورسم تدفق تحكم من درس التمثيل الوسيط.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Runtime.",
      "Basic blocks and control-flow graphs from the IR lesson.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "صياغة معادلات تدفق بيانات لتحليل أمامي وآخر خلفي.",
      "حل معادلات بنقطة ثابتة وقائمة عمل على رسم صغير.",
      "حساب التعريفات الواصلة عند مدخل كل كتلة ومخرجها.",
      "حساب حياة المتغيرات واستعمالها لحذف إسناد ميت.",
      "شرح الشبكة والرتابة ولماذا ينتهي الحل دائمًا.",
    ],
    objectivesEn: [
      "Formulate dataflow equations for a forward and a backward analysis.",
      "Solve equations by fixed point and worklist on a small graph.",
      "Compute reaching definitions at each block's entry and exit.",
      "Compute variable liveness and use it to delete a dead assignment.",
      "Explain lattices and monotonicity and why solving always terminates.",
    ],
    explanationAr: [
      "كل تحليل تدفق بيانات أربع قطع: حقائق تتدفق (مجموعات تعريفات أو متغيرات حية)، اتجاه تدفق مع التنفيذ أو عكسه، دالة نقل (Transfer Function) تحسب حقائق مخرج كتلة من مدخلها، وعملية دمج (Meet/Join) تجمع حقائق الأسلاف أو الخلفاء عند نقاط الالتقاء. المعادلات دائرية بسبب الحلقات، فتُحل بتكرار التحديث حتى نقطة ثابتة لا تتغير عندها الحقائق.",
      "التعريفات الواصلة (Reaching Definitions) تحليل أمامي: تعريف متغير يصل نقطة إن وجد مسار من التعريف إليها بلا إعادة تعريف للمتغير. عند الدمج نجمع تعريفات الأسلاف اتحادًا، وداخل الكتلة نضيف تعريفاتها ونقتل تعريفات المتغيرات المعاد إسنادها. النتيجة تخبر كل استعمال بتعريفاته المحتملة، أساس انتشار الثوابت وكشف الاستعمال قبل التعريف.",
      "حياة المتغيرات (Liveness) تحليل خلفي: متغير حي عند نقطة إن وجد مسار منها لاستعماله قبل إعادة تعريفه. نبدأ من نهايات الكتل ونمشي عكس التنفيذ: استعمال يولّد حياة، وإسناد يقتلها. متغير يُسند ولا يحيا بعده إسناد ميت يُحذف، وحياة المتغيرات عند كل نقطة هي مدخل توزيع السجلات الحاسم: متغيران حيان معًا لا يشاركان سجلًا.",
      "لماذا ينتهي التكرار؟ الحقائق تعيش في شبكة (Lattice) منتهية الارتفاع، ودوال النقل رتيبة (Monotonic) لا تنقص الحقائق أبدًا في تحليلات الاتحاد، فكل تحديث يضيف حقيقة أو يستقر، وبعدد حقائق منتهٍ لا بد من نقطة ثابتة. قائمة العمل (Worklist) تسرّع الحل بإعادة معالجة الكتل المتغيرة فقط بدل الرسم كله كل جولة.",
    ],
    explanationEn: [
      "Every dataflow analysis is four pieces: flowing facts (sets of definitions or live variables), flow direction with or against execution, a transfer function computing a block's output facts from its input, and a meet/join operation combining predecessor or successor facts at merge points. Equations are circular due to loops, so they are solved by iterating updates to a fixed point where facts stop changing.",
      "Reaching definitions is a forward analysis: a variable definition reaches a point if a path exists from definition to point with no redefinition of the variable. At merges we union predecessors' definitions; inside a block we add its definitions and kill definitions of reassigned variables. The result tells each use its possible definitions, the basis of constant propagation and use-before-definition detection.",
      "Liveness is a backward analysis: a variable is live at a point if a path exists from there to its use before redefinition. We start at block ends and walk against execution: a use generates liveness, an assignment kills it. A variable assigned but never live afterward is a dead assignment to delete, and liveness at every point is the decisive input to register allocation: two simultaneously live variables cannot share a register.",
      "Why does iteration terminate? Facts live in a finite-height lattice, and transfer functions are monotonic, never removing facts in union analyses, so each update adds a fact or stabilizes, and with finitely many facts a fixed point must arrive. A worklist accelerates solving by reprocessing only changed blocks instead of the whole graph each round.",
    ],
    sections: [
      {
        title: {
          ar: "تعريفات واصلة على رسم صغير",
          en: "Reaching definitions on a small graph",
        },
        paragraphs: {
          ar: [
            "كتلة بداية تعرّف x وy، فرعان يعيدان تعريف x بقيمتين، دمج يستعمل x. عند الدمج يصل تعريفا الفرعين معًا اتحادًا، وتعريف البداية لـx مقتول في الفرعين فلا يصل. تعريف y من البداية يصل الدمج لأنه لم يُقتل في أي مسار.",
            "في SSA تختفي الحاجة لهذا التحليل جزئيًا لأن فاي تسمي التعريفات الواصلة صراحة؛ لهذا SSA تبسيط تحليلي لا مجرد صيغة.",
          ],
          en: [
            "An entry block defines x and y, two branches redefine x with different values, a merge uses x. At the merge both branch definitions reach by union; entry's x definition is killed in both branches so it does not reach. Entry's y definition reaches the merge because no path killed it.",
            "In SSA this analysis is partly unnecessary because phi names reaching definitions explicitly; that is why SSA is an analytical simplification, not just a form.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Reaching definitions: union at merges, kill on redefinition\n# entry: x1, y1 | then: x2 | else: x3 | merge: use x, y\nreach = {\n 'entry': {'x1','y1'},\n 'then':  {'x2','y1'},   # x1 killed by x2\n 'else':  {'x3','y1'},   # x1 killed by x3\n}\nmerge_in = reach['then'] | reach['else']\nprint('reaching merge:', sorted(merge_in))\nprint('x may come from x2 or x3; y only from y1')",
          explanation: {
            ar: "الاتحاد عند الدمج يجمع تعريفات المسارات.",
            en: "Union at the merge gathers path definitions.",
          },
          expectedOutput: "reaching merge: ['x2', 'x3', 'y1']\nx may come from x2 or x3; y only from y1",
        },
        table: {
          title: {
            ar: "قرار: أي تحليل لأي تحسين؟",
            en: "Decision: which analysis for which optimization?",
          },
          headers: {
            ar: ["التحسين", "التحليل اللازم", "الاتجاه"],
            en: ["Optimization", "Needed analysis", "Direction"],
          },
          rows: [
            {
              cellsAr: ["حذف إسناد ميت", "حياة متغيرات", "خلفي"],
              cellsEn: ["Dead assignment deletion", "Liveness", "Backward"],
            },
            {
              cellsAr: ["انتشار ثوابت", "تعريفات واصلة أو SSA", "أمامي"],
              cellsEn: [
                "Constant propagation",
                "Reaching definitions or SSA",
                "Forward",
              ],
            },
            {
              cellsAr: ["حذف تعبير مكرر", "تعابير متاحة", "أمامي تقاطعي"],
              cellsEn: [
                "Redundant expression removal",
                "Available expressions",
                "Forward, intersection",
              ],
            },
            {
              cellsAr: ["توزيع سجلات", "حياة متغيرات", "خلفي"],
              cellsEn: ["Register allocation", "Liveness", "Backward"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اتحاد أم تقاطع قرار سلامة",
            en: "Note: union versus intersection is a safety decision",
          },
          body: {
            ar: "تحليل «قد يحدث» يجمع اتحادًا محافظًا، وتحليل «يحدث حتمًا» يتقاطع؛ خلطهما تحسين غير آمن.",
            en: "A 'may happen' analysis unions conservatively; a 'must happen' analysis intersects; confusing them is an unsafe optimization.",
          },
        },
      },
      {
        title: {
          ar: "حياة متغيرات بقائمة عمل",
          en: "Liveness with a worklist",
        },
        paragraphs: {
          ar: [
            "ابدأ بمجموعات حية فارغة عند مخارج الكتل، وامشِ عكسيًا: حي عند مخرج كتلة هو اتحاد الحي عند مداخل خلفائها، وحي عند مدخلها هو استعمالاتها الصاعدة زائد الحي عند مخرجها ناقص المعرف فيها. كرر بقائمة عمل: كتلة تغيرت تعيد أسلافها للقائمة، حتى تستقر كل المجموعات.",
            "الحلقة تجعل الحياة تدور: متغير يُستعمل أول الحلقة ويُعرّف آخرها حي عبر السهم الراجع كله. النقطة الثابتة تلتقط هذا الدوران تلقائيًا دون حالات خاصة.",
          ],
          en: [
            "Start with empty live sets at block exits and walk backward: live at a block's exit is the union of live at successors' entries; live at its entry is its upward-exposed uses plus live at exit minus its definitions. Iterate with a worklist: a changed block requeues its predecessors, until all sets stabilize.",
            "Loops make liveness circulate: a variable used at loop top and defined at its bottom is live across the whole back edge. The fixed point captures this circulation automatically with no special cases.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Liveness by worklist on a loop CFG\n# entry: i=0,sum=0 | cond: use i,n | body: use sum,a,i; def sum,i | exit: use sum\nblocks = {\n 'entry': {'use': set(), 'def': {'i','sum'}, 'succ': ['cond']},\n 'cond':  {'use': {'i','n'}, 'def': set(), 'succ': ['body','exit']},\n 'body':  {'use': {'sum','a','i'}, 'def': {'sum','i'}, 'succ': ['cond']},\n 'exit':  {'use': {'sum'}, 'def': set(), 'succ': []},\n}\nlive_in = {b: set() for b in blocks}\nwork = list(blocks)\nwhile work:\n    b = work.pop()\n    live_out = set().union(*[live_in[s] for s in blocks[b]['succ']]) if blocks[b]['succ'] else set()\n    new_in = blocks[b]['use'] | (live_out - blocks[b]['def'])\n    if new_in != live_in[b]:\n        live_in[b] = new_in\n        work += [p for p in blocks if b in blocks[p]['succ']]\nfor b in blocks: print(b, 'live-in:', sorted(live_in[b]))",
          explanation: {
            ar: "قائمة العمل تعيد معالجة الأسلاف عند كل تغير حتى الاستقرار.",
            en: "The worklist reprocesses predecessors on each change until stable.",
          },
          expectedOutput: "entry live-in: ['a', 'n']\ncond live-in: ['a', 'i', 'n', 'sum']\nbody live-in: ['a', 'i', 'n', 'sum']\nexit live-in: ['sum']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق من تحليلك بمثال حلقة",
            en: "Tip: verify your analysis on a loop example",
          },
          body: {
            ar: "رسم بلا حلقات يخفي أخطاء النقطة الثابتة؛ حلقة واحدة بسهم راجع تكشفها كلها.",
            en: "A loopless graph hides fixed-point bugs; one loop with a back edge exposes them all.",
          },
        },
      },
      {
        title: {
          ar: "من حقائق إلى قرارات تحسين",
          en: "From facts to optimization decisions",
        },
        paragraphs: {
          ar: [
            "حقيقة بلا قرار لا قيمة لها: حياة فارغة بعد إسناد تعني احذفه، تعريف وحيد واصل بقيمة ثابتة يعني عوّض الاستعمال بالثابت، تعبير متاح عند نقطة يعني أعد استعمال نتيجته لا حسابه. كل تحسين في الدروس التالية زوج تحليل وتحويل، والتحليل يثبت أمان التحويل قبل تنفيذه.",
            "المحافظة فضيلة: تحليل قد يقول «ربما حي» لمتغير ميت فعلًا فيبقيه، خسارة صغيرة؛ لكن قول «ميت» لحي كارثة صحة. كل التحليلات تخطئ في اتجاه الأمان دائمًا.",
          ],
          en: [
            "A fact without a decision is worthless: empty liveness after an assignment means delete it; a single reaching definition with a constant value means replace the use with the constant; an available expression at a point means reuse its result, not recompute. Every optimization in coming lessons is an analysis-transform pair, the analysis proving the transform safe before applying it.",
            "Conservatism is a virtue: analysis may say 'maybe live' for a truly dead variable, keeping it at small loss; but saying 'dead' for a live one is a correctness catastrophe. All analyses err toward safety, always.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Facts -> decisions\nfacts = {\n 't = a * b  (t never used after)': 'delete: dead assignment',\n 'x = 5; y = x + 1  (only def reaches)': 'fold: y = 6',\n 'a*b computed, no writes since': 'reuse: available expression',\n 'var live across a call': 'keep in callee-saved register or spill',\n}\nfor fact, decision in facts.items():\n    print(f'{fact:42s} -> {decision}')",
          explanation: {
            ar: "كل تحسين زوج حقيقة مثبتة وقرار آمن.",
            en: "Every optimization is a proven fact plus a safe decision.",
          },
          expectedOutput:
            "t = a * b  (t never used after)            -> delete: dead assignment\nx = 5; y = x + 1  (only def reaches)       -> fold: y = 6\na*b computed, no writes since              -> reuse: available expression\nvar live across a call                     -> keep in callee-saved register or spill",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحسين بلا تحليل مقامرة",
            en: "Warning: optimization without analysis is gambling",
          },
          body: {
            ar: "نقل أو حذف شيفرة بحدس بشري يكسر حالات فروع وحلقات لا تراها؛ أثبت بالتحليل أولًا.",
            en: "Moving or deleting code by human intuition breaks branch and loop cases you cannot see; prove by analysis first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "دمج باتحاد حيث يلزم تقاطع",
          en: "Unioning where intersection is required",
        },
        body: {
          ar: "تعابير متاحة تحتاج حدوثًا في كل المسارات؛ اتحادها يحذف حسابًا لازمًا في مسار.",
          en: "Available expressions need occurrence on all paths; unioning deletes a computation needed on some path.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان قتل التعريفات عند إعادة الإسناد",
          en: "Forgetting to kill definitions on reassignment",
        },
        body: {
          ar: "تعريف قديم يصل وهميًا فيعوّض ثابتًا خاطئًا؛ القتل نصف دالة النقل.",
          en: "An old definition falsely reaches, substituting a wrong constant; killing is half the transfer function.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "جولة واحدة على رسم فيه حلقات",
          en: "One pass over a graph with loops",
        },
        body: {
          ar: "الحقائق تدور عبر الأسهم الراجعة؛ بلا نقطة ثابتة النتيجة ناقصة.",
          en: "Facts circulate through back edges; without a fixed point the result is incomplete.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حياة على شرط ودمج",
          en: "Liveness on branch and merge",
        },
        prompt: {
          ar: "احسب حياة المتغيرات عند مدخل كل كتلة لبرنامج: بداية تعرّف a وb، فرع يستعمل a، فرع آخر يستعمل b، دمج يستعمل c المعرف قبل الشرط.",
          en: "Compute liveness at each block entry for: entry defines a, b, c; one branch uses a; the other uses b; merge uses c defined before the branch.",
        },
        requirements: {
          ar: [
            "مجموعات حياة مدخل ومخرج لكل كتلة.",
            "أي متغير حي عبر الشرط كله ولماذا؟",
          ],
          en: [
            "Live-in and live-out sets per block.",
            "Which variable is live across the whole branch and why?",
          ],
        },
        hint: {
          ar: "c يُستعمل بعد الدمج فهو حي في الفرعين معًا رغم عدم استعماله فيهما.",
          en: "c is used after the merge, so it is live in both branches despite no use there.",
        },
        solution: {
          language: "python",
          code: "print('merge live-in: {c}')\nprint('then live-in: {a, c}   else live-in: {b, c}')\nprint('cond live-in: {a, b, c}  (union of branches)')\nprint('c live across branch: used after merge, defined before')",
          explanation: {
            ar: "الحياة تعبر كتلًا لا تستعمل المتغير إن كان استعماله بعدها.",
            en: "Liveness crosses blocks not using a variable if its use lies beyond them.",
          },
        },
      },
      {
        title: {
          ar: "نفّذ تعابير متاحة",
          en: "Implement available expressions",
        },
        prompt: {
          ar: "نفّذ تحليل تعابير متاحة بتقاطع عند الدمج على رسم صغير، وحدد تعبيرًا مكررًا آمن الحذف وآخر غير آمن بسبب كتابة وسيطة.",
          en: "Implement available-expressions analysis with intersection at merges on a small graph; identify one safely deletable redundant expression and one unsafe due to an intervening write.",
        },
        requirements: {
          ar: [
            "معادلات توليد وقتل لكل كتلة.",
            "مثال آمن ومثال غير آمن مع تعليل المسارات.",
          ],
          en: [
            "Generate and kill equations per block.",
            "Safe and unsafe examples with path justification.",
          ],
        },
        hint: {
          ar: "كتابة أحد طرفي التعبير تقتل توفره.",
          en: "Writing either operand kills the expression's availability.",
        },
        solution: {
          language: "python",
          code: "print('a*b available at merge if computed in both branches, no writes')\nprint('a*b NOT available if one branch writes a before merge')\nprint('intersection at merge enforces all-paths safety')",
          explanation: {
            ar: "التقاطع هو ضمان الحدوث في كل مسار.",
            en: "Intersection guarantees occurrence on every path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تحليل تدفق البيانات: حقائق واتجاه ودالة نقل ودمج ونقطة ثابتة.",
      "تعريفات واصلة أمامية باتحاد وقتل عند إعادة الإسناد.",
      "حياة متغيرات خلفية: استعمال يولد وإسناد يقتل.",
      "شبكة منتهية ورتابة يضمنان انتهاء الحل دائمًا.",
      "كل تحسين زوج تحليل يثبت وتحويل ينفذ بأمان.",
    ],
    takeawaysEn: [
      "Dataflow analysis: facts, direction, transfer function, merge, fixed point.",
      "Reaching definitions forward with union and kill on reassignment.",
      "Liveness backward: use generates, assignment kills.",
      "Finite lattice and monotonicity guarantee solving terminates.",
      "Every optimization is an analysis proving and a transform applying safely.",
    ],
    glossary: [
      {
        term: "تحليل تدفق البيانات (Dataflow Analysis)",
        definition: {
          ar: "حقائق على رسم تحكم بمعادلات ونقطة ثابتة.",
          en: "Facts over a control graph by equations and fixed point.",
        },
      },
      {
        term: "دالة النقل (Transfer Function)",
        definition: {
          ar: "حساب حقائق مخرج كتلة من مدخلها.",
          en: "Computing a block's output facts from its input.",
        },
      },
      {
        term: "النقطة الثابتة (Fixed Point)",
        definition: {
          ar: "استقرار الحقائق فلا يغيرها تكرار آخر.",
          en: "Facts stabilizing so another iteration changes nothing.",
        },
      },
      {
        term: "حياة المتغير (Liveness)",
        definition: {
          ar: "وجود مسار لاستعمال قبل إعادة تعريف.",
          en: "A path to a use before redefinition exists.",
        },
      },
      {
        term: "الشبكة (Lattice)",
        definition: {
          ar: "بنية حقائق مرتبة منتهية الارتفاع تضمن الانتهاء.",
          en: "An ordered finite-height fact structure guaranteeing termination.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Analysis directions\nanalyses = [\n ('reaching definitions', 'forward, union'),\n ('available expressions', 'forward, intersection'),\n ('liveness', 'backward, union'),\n ('very busy expressions', 'backward, intersection'),\n]\nfor name, kind in analyses: print(f'{name:26s} {kind}')",
    quiz: [
      {
        questionAr: "حياة المتغيرات تحليل خلفي لأن:",
        questionEn: "Liveness is a backward analysis because:",
        optionsAr: [
          "يبدأ من أول البرنامج",
          "حياة نقطة تعتمد على استعمالات مستقبلها",
          "يستعمل تقاطعًا دائمًا",
          "بلا معادلات",
        ],
        optionsEn: [
          "It starts at program beginning",
          "A point's liveness depends on its future uses",
          "It always intersects",
          "It has no equations",
        ],
        answer: 1,
        explanationAr: "المستقبل يقرر الحياة فالاتجاه عكس التنفيذ.",
        explanationEn:
          "The future decides liveness, so direction opposes execution.",
      },
      {
        questionAr: "عند دمج فرعين في التعريفات الواصلة العملية:",
        questionEn:
          "At a branch merge in reaching definitions the operation is:",
        optionsAr: ["تقاطعها", "طرحها", "اتحاد تعريفات الأسلاف", "تجاهلها"],
        optionsEn: [
          "Their intersection",
          "Their subtraction",
          "Union of predecessors' definitions",
          "Ignoring them",
        ],
        answer: 2,
        explanationAr: "قد يصل من أي مسار يعني اتحادًا محافظًا.",
        explanationEn: "May arrive from any path means conservative union.",
      },
      {
        questionAr: "ينتهي حل النقطة الثابتة دائمًا لأن:",
        questionEn: "Fixed-point solving always terminates because:",
        optionsAr: [
          "الرسوم بلا حلقات",
          "الحقائق لا نهائية",
          "التكرار محدود بعدد ثابت",
          "شبكة منتهية ودوال رتيبة تضيف حقائق فقط",
        ],
        optionsEn: [
          "Graphs have no loops",
          "Facts are infinite",
          "Iteration is capped at a fixed count",
          "Finite lattice and monotonic functions only add facts",
        ],
        answer: 3,
        explanationAr: "إضافة منتهية لا بد أن تستقر.",
        explanationEn: "Finite addition must stabilize.",
      },
      {
        questionAr: "إسناد متغير لا يحيا بعده حكمه:",
        questionEn: "An assignment whose variable is never live afterward is:",
        optionsAr: ["ميت يُحذف بأمان", "يُضاعف", "يُنقل للحلقة", "يُحفظ في سجل"],
        optionsEn: [
          "Dead, safely deletable",
          "Duplicated",
          "Moved into the loop",
          "Kept in a register",
        ],
        answer: 0,
        explanationAr: "لا استعمال مستقبلي يعني لا أثر ملاحظ.",
        explanationEn: "No future use means no observable effect.",
      },
    ],
  },
  {
    slug: "local-optimizations-constant-folding",
    titleAr:
      "التحسينات المحلية (Local Optimizations): طي الثوابت (Constant Folding) وحذف الميت والمشترك",
    titleEn:
      "Local optimizations: constant folding, dead-code and common-subexpression elimination",
    summaryAr:
      "أول تحسينات عملية: طي الثوابت (Constant Folding) يحسب 2*3 وقت الترجمة، وانتشار الثوابت والنسخ (Constant/Copy Propagation) يعوّض القيم المعروفة، وحذف الشيفرة الميتة (Dead Code Elimination) يزيل ما لا أثر له، وحذف التعبير المشترك (Common Subexpression Elimination) يعيد استعمال حساب مكرر، وتخفيض القوة (Strength Reduction) يستبدل ضربًا بجمع. نتعلم شروط أمان كل تحويل وحدوده مع الآثار الجانبية والفيض العددي.",
    summaryEn:
      "First practical optimizations: constant folding computes 2*3 at compile time, constant and copy propagation substitute known values, dead-code elimination removes what has no effect, common-subexpression elimination reuses repeated computation, and strength reduction replaces multiplication with addition. We learn each transform's safety conditions and limits with side effects and numeric overflow.",
    duration: "75 دقيقة",
    source: "https://llvm.org/docs/Passes.html",
    prerequisitesAr: [
      "الدرس السابق: تحليل تدفق البيانات.",
      "حياة متغيرات وتعريفات واصلة من درس تحليل تدفق البيانات.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Dataflow analysis.",
      "Liveness and reaching definitions from dataflow analysis.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "تطبيق طي وانتشار ثوابت ونسخ على كتلة أساسية بأمان.",
      "حذف شيفرة ميتة بلا آثار جانبية والتمييز عما له أثر.",
      "حذف تعبير مشترك مكرر بعد إثبات عدم كتابة وسيطة.",
      "تخفيض قوة عمليات مكلفة بما يكافئها دلاليًا تمامًا.",
      "تجنب تحسينات تكسر فيضًا أو أعدادًا عائمة أو آثارًا جانبية.",
    ],
    objectivesEn: [
      "Apply constant folding and constant/copy propagation on a basic block safely.",
      "Delete dead code without side effects, distinguishing what has effects.",
      "Eliminate a repeated common subexpression after proving no intervening writes.",
      "Strength-reduce costly operations to semantically exact equivalents.",
      "Avoid optimizations breaking overflow, floating point, or side effects.",
    ],
    explanationAr: [
      "طي الثوابت (Constant Folding) حساب تعبير ثابت الطرفين وقت الترجمة: 2*3 تصبح 6، وشرط ثابت يختار فرعًا واحدًا فيموت الآخر. انتشار الثوابت (Constant Propagation) يتتبع متغيرًا قيمته ثابتة معروفة فيعوّض استعمالاته، وانتشار النسخ (Copy Propagation) يعوّض نسخة بأصلها. تتسلسل التحسينات: انتشار يكشف طيًا، وطي يكشف فرعًا ميتًا، وحذف الميت يكشف نسخًا زائدة، فتعمل الممرات حتى استقرار.",
      "حذف الشيفرة الميتة (Dead Code Elimination) يزيل حسابًا نتيجته غير مستعملة ولا أثر جانبي له. الحذر في الأثر: نداء دالة قد يطبع أو يكتب ملفًا فلا يُحذف ولو ماتت نتيجته، وقسمة قد ترمي استثناء صفر فحذفها يغير سلوكًا ملاحظًا في لغات تعرّف ذلك. نقاء الدالة (Purity) معلومة تحليلية تفتح حذفًا أوسع حين تثبت.",
      "حذف التعبير المشترك (CSE) يعيد استعمال نتيجة a*b المحسوبة قبلًا إن لم يُكتب a أو b بين الحسابين. داخل كتلة أساسية الفحص سهل بجدول تعابير متاحة؛ عبر كتل يحتاج تحليل تعابير متاحة بتقاطع المسارات. القيمة المرقمة (Value Numbering) تعميم أنيق: كل حساب له رقم قيمة، وتساوي الأرقام يعني تساوي النتائج ولو اختلفت الصياغة مثل a+b وb+a.",
      "تخفيض القوة (Strength Reduction) استبدال عملية مكلفة بمكافئ أرخص: ضرب في قوة اثنين إزاحة، وضرب متغير حلقة في ثابت جمع متكرر. لكن المكافئ يجب أن يكون دقيقًا دلاليًا: فيض الأعداد الصحيحة المعرفة بالالتفاف يسمح بتحويلات تمنعها لغات تعرّف الفيض خطأ، وإعادة ترتيب جمع عائم تغير النتيجة بتقريب مختلف فلا تُفعل إلا بإذن صريح مثل fast-math.",
    ],
    explanationEn: [
      "Constant folding computes a both-constant expression at compile time: 2*3 becomes 6, and a constant condition selects one branch, killing the other. Constant propagation tracks a variable with a known constant value and substitutes its uses; copy propagation substitutes a copy with its original. Optimizations chain: propagation reveals folding, folding reveals a dead branch, dead deletion reveals redundant copies, so passes iterate to stability.",
      "Dead-code elimination removes computation whose result is unused and which has no side effect. Caution is in effects: a function call may print or write a file, so it is not deleted even if its result dies; division may throw a zero exception, so deleting it changes observable behavior in languages defining that. Function purity is analytical information opening wider deletion when proven.",
      "Common-subexpression elimination reuses a previously computed a*b result if neither a nor b was written between computations. Inside a basic block checking is easy with an available-expression table; across blocks it needs available-expressions analysis with path intersection. Value numbering is an elegant generalization: each computation gets a value number, and equal numbers mean equal results even if phrasing differs, like a+b and b+a.",
      "Strength reduction replaces a costly operation with a cheaper equivalent: multiplication by a power of two as a shift, loop-variable multiplication by a constant as repeated addition. But the equivalent must be semantically exact: wraparound-defined integer overflow allows transforms forbidden in languages defining overflow as error, and reassociating floating addition changes results by different rounding, done only with explicit permission like fast-math.",
    ],
    sections: [
      {
        title: {
          ar: "سلسلة تحسينات على كتلة واحدة",
          en: "An optimization chain on one block",
        },
        paragraphs: {
          ar: [
            "كتلة فيها x=2*3 ثم y=x+1 ثم z=y*2 ثم w=z+0 ونتيجة w وحدها مستعملة: الطي يجعل x=6، والانتشار يجعل y=7 وz=14، وهوية الجمع تجعل w=14، ثم تموت إسنادات x وy وz فتُحذف. خمس تعليمات تصبح واحدة بلا تغيير معنى.",
            "الممرات تتكرر حتى استقرار لأن كل تحويل يكشف فرصًا لغيره؛ مدير ممرات (Pass Manager) في LLVM يرتبها ويعيدها بحسب مستوى تحسين مطلوب وكلفة زمن ترجمة مقبولة.",
          ],
          en: [
            "A block with x=2*3, y=x+1, z=y*2, w=z+0 where only w is used: folding makes x=6, propagation makes y=7 and z=14, additive identity makes w=14, then x, y, z assignments die and delete. Five instructions become one with no meaning change.",
            "Passes repeat to stability because each transform reveals opportunities for others; LLVM's pass manager orders and repeats them by requested optimization level and acceptable compile-time cost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Constant folding + propagation + dead elimination, by hand\nblock = [('x','2*3'),('y','x+1'),('z','y*2'),('w','z+0')]\nconsts = {}\nfor name, expr in block:\n    value = eval(expr, {}, dict(consts))\n    consts[name] = value\n    print(f'{name} = {expr}  ->  {value}')\nprint('only w used: whole block folds to w =', consts['w'])",
          explanation: {
            ar: "سلسلة طي وانتشار تنهار بالكتلة كلها لثابت واحد.",
            en: "A folding and propagation chain collapses the whole block to one constant.",
          },
          expectedOutput: "x = 2*3  ->  6\ny = x+1  ->  7\nz = y*2  ->  14\nw = z+0  ->  14\nonly w used: whole block folds to w = 14",
        },
        table: {
          title: {
            ar: "قرار: هل هذا التحويل آمن؟",
            en: "Decision: is this transform safe?",
          },
          headers: {
            ar: ["التحويل", "شرط الأمان", "خطر خفي"],
            en: ["Transform", "Safety condition", "Hidden danger"],
          },
          rows: [
            {
              cellsAr: [
                "طي قسمة ثوابت",
                "مقسوم عليه غير صفر",
                "استثناء كان سيحدث وقت تشغيل",
              ],
              cellsEn: [
                "Fold constant division",
                "Nonzero divisor",
                "Exception that would occur at runtime",
              ],
            },
            {
              cellsAr: [
                "حذف نداء ميت النتيجة",
                "دالة نقية مثبتة",
                "طباعة أو كتابة أو حالة عالمية",
              ],
              cellsEn: [
                "Delete dead-result call",
                "Proven pure function",
                "Printing, writing, global state",
              ],
            },
            {
              cellsAr: [
                "إعادة ترتيب جمع عائم",
                "إذن fast-math صريح",
                "تقريب مختلف يغير النتيجة",
              ],
              cellsEn: [
                "Reassociate float addition",
                "Explicit fast-math permission",
                "Different rounding changes result",
              ],
            },
            {
              cellsAr: [
                "حذف تعبير مكرر",
                "لا كتابة لطرفيه بينهما",
                "مؤشر آخر يكتب الذاكرة نفسها",
              ],
              cellsEn: [
                "Delete repeated expression",
                "No writes to operands between",
                "Another pointer writes same memory",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مستوى التحسين مقايضة زمن ترجمة",
            en: "Note: optimization level is a compile-time tradeoff",
          },
          body: {
            ar: "O0 ترجمة سريعة بلا تحسين تقريبًا للتصحيح، وO2 توازن إنتاجي، وO3 عدواني قد يكبر الشيفرة؛ اختر بحسب دورة تطويرك.",
            en: "O0 compiles fast with almost no optimization for debugging, O2 is production balance, O3 aggressive may bloat code; choose by your development cycle.",
          },
        },
      },
      {
        title: {
          ar: "تعبير مشترك وقيمة مرقمة",
          en: "Common subexpression and value numbering",
        },
        paragraphs: {
          ar: [
            "حساب a*b مرتين بينهما استعمالات بلا كتابة لـa أو b: الثاني يستبدل بنتيجة الأول. جدول قيمة مرقمة يربط كل تعبير برقم ونتيجة، ويساوي a+b بـb+a تبادليًا، ويلتقط تكرارًا لا تراه مطابقة نصية ساذجة.",
            "الذاكرة عدو CSE: قراءة حقل كائن مرتين بينهما نداء دالة مجهول قد يكتب الحقل، فلا حذف إلا بإثبات عدم تداخل أو نقاء. تحليل الأسماء المستعارة (Alias Analysis) يحكم هذه الأسئلة.",
          ],
          en: [
            "Computing a*b twice with uses between and no writes to a or b: the second is replaced by the first's result. A value-numbering table maps each expression to a number and result, equating a+b with b+a commutatively, catching repetition naive text matching misses.",
            "Memory is CSE's enemy: reading an object field twice with an unknown function call between that may write the field forbids deletion unless non-aliasing or purity is proven. Alias analysis judges these questions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Value numbering catches commutative duplicates\ntable = {}\ndef value_number(op, a, b):\n    key = (op, tuple(sorted([a, b]))) if op in ('+','*') else (op, a, b)\n    if key not in table:\n        table[key] = f'v{len(table)+1}'\n    return table[key]\nprint('a+b ->', value_number('+','a','b'))\nprint('b+a ->', value_number('+','b','a'), '(same value: reuse)')\nprint('a-b ->', value_number('-','a','b'))\nprint('b-a ->', value_number('-','b','a'), '(different: subtraction not commutative)')",
          explanation: {
            ar: "أرقام القيمة تساوي التبادلي وتفرق غير التبادلي.",
            en: "Value numbers equate commutative forms and distinguish non-commutative ones.",
          },
          expectedOutput: "a+b -> v1\nb+a -> v1 (same value: reuse)\na-b -> v2\nb-a -> v3 (different: subtraction not commutative)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب تعبيرًا واحدًا وسمّه",
            en: "Tip: write an expression once and name it",
          },
          body: {
            ar: "متغير وسيط مسمى بوضوح يساعد المترجم والقارئ معًا؛ التكرار النصي عبء على الاثنين.",
            en: "A clearly named intermediate variable helps compiler and reader alike; textual repetition burdens both.",
          },
        },
      },
      {
        title: {
          ar: "حدود الأمان: فيض وعائم وآثار",
          en: "Safety limits: overflow, floats, effects",
        },
        paragraphs: {
          ar: [
            "في C فيض الصحيح المؤشر سلوك غير معرف يسمح للمترجم بافتراض عدم حدوثه فيحذف فحصًا كتبته بعده؛ في Rust الفيض يلتف أو يذعر بحسب وضع البناء. معرفة عقد لغتك العددي شرط قراءة تحسيناتها وفهم مفاجآتها.",
            "الأعداد العائمة ليست رياضيات حقيقية: جمعها غير ترابطي بالتقريب، وNaN يكسر مساواة الشيء بنفسه. تحويل x*0 إلى 0 خاطئ عند لانهاية أو NaN. المترجم المحافظ يحترم ذلك، وfast-math تنازل صريح منك عن الدقة مقابل سرعة.",
          ],
          en: [
            "In C signed integer overflow is undefined behavior letting the compiler assume it never happens and delete a check you wrote after it; in Rust overflow wraps or panics by build mode. Knowing your language's numeric contract is required to read its optimizations and understand its surprises.",
            "Floating numbers are not real mathematics: their addition is non-associative by rounding, and NaN breaks self-equality. Transforming x*0 to 0 is wrong at infinity or NaN. A conservative compiler respects that; fast-math is your explicit accuracy-for-speed waiver.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Floating point is not real math\nprint('(1e16 + 1) - 1e16 =', (1e16 + 1) - 1e16)\nprint('1e16 + (1 - 1e16) =', 1e16 + (1 - 1e16))\nprint('reassociation changes the result: no silent float reordering')\nprint('inf * 0 =', float('inf') * 0, '(x*0 -> 0 would be wrong)')",
          explanation: {
            ar: "حدود العائم تمنع تحويلات تبدو بديهية رياضيًا.",
            en: "Float limits forbid transforms that look mathematically obvious.",
          },
          expectedOutput: "(1e16 + 1) - 1e16 = 0.0\n1e16 + (1 - 1e16) = 0.0\nreassociation changes the result: no silent float reordering\ninf * 0 = nan (x*0 -> 0 would be wrong)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعتمد على فيض أو ترتيب عائم",
            en: "Warning: never rely on overflow or float ordering",
          },
          body: {
            ar: "شيفرة تعتمد سلوكًا غير معرف أو تقريبًا بعينه تنكسر بتغيير مترجم أو مستوى تحسين.",
            en: "Code relying on undefined behavior or specific rounding breaks when compiler or optimization level changes.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حذف نداء لميت نتيجة بلا نقاء",
          en: "Deleting a dead-result call without purity",
        },
        body: {
          ar: "النداء قد يطبع أو يكتب أو يغير حالة؛ النتيجة الميتة لا تعني أثرًا ميتًا.",
          en: "The call may print, write, or change state; a dead result does not mean a dead effect.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "طي قسمة على صفر وقت ترجمة",
          en: "Folding division by zero at compile time",
        },
        body: {
          ar: "استثناء وقت التشغيل سلوك ملاحظ؛ طيه يغير توقيت الخطأ أو يخفيه.",
          en: "A runtime exception is observable behavior; folding changes error timing or hides it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة ترتيب عائم صامتة",
          en: "Silent float reassociation",
        },
        body: {
          ar: "تقريب مختلف نتيجة مختلفة؛ بلا إذن صريح لا ترتيب.",
          en: "Different rounding, different result; no explicit permission, no reordering.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حسّن كتلة يدويًا",
          en: "Optimize a block by hand",
        },
        prompt: {
          ar: "حسّن: a=4*5; b=a+2; c=b*b; d=c-c; e=d+7 مع استعمال e فقط، وسمِّ كل تحويل وشرط أمانه.",
          en: "Optimize: a=4*5; b=a+2; c=b*b; d=c-c; e=d+7 with only e used, naming each transform and its safety condition.",
        },
        requirements: {
          ar: [
            "سلسلة طي وانتشار وحذف ميت خطوة بخطوة.",
            "نتيجة نهائية بتعليمة واحدة.",
          ],
          en: [
            "Folding, propagation, and dead-deletion chain step by step.",
            "Final single-instruction result.",
          ],
        },
        hint: {
          ar: "c-c صفر دائمًا للأعداد الصحيحة؛ احذر لو كانت عائمة NaN.",
          en: "c-c is always zero for integers; beware float NaN.",
        },
        solution: {
          language: "python",
          code: "a=4*5; b=a+2; c=b*b; d=c-c; e=d+7\nprint(a,b,c,d,e)\nprint('folded whole block: e = 7')",
          explanation: {
            ar: "كل خطوة ثابتة فانهارت الكتلة كلها لثابت.",
            en: "Every step constant, so the whole block collapsed to a constant.",
          },
        },
      },
      {
        title: {
          ar: "احكم على حذف تعبير مكرر",
          en: "Judge deleting a repeated expression",
        },
        prompt: {
          ar: "قراءة obj.total مرتين بينهما نداء save(obj) مجهول الأثر. هل حذف القراءة الثانية آمن؟ ماذا لو كان النداء نقيًا مثبتًا؟",
          en: "Reading obj.total twice with an unknown-effect save(obj) call between. Is deleting the second read safe? What if the call is proven pure?",
        },
        requirements: {
          ar: ["حكم مع تعليل تداخل ذاكرة محتمل.", "شرط يجعل الحذف آمنًا."],
          en: [
            "Verdict with possible memory-aliasing justification.",
            "A condition making deletion safe.",
          ],
        },
        hint: {
          ar: "النداء المجهول قد يكتب الحقل نفسه عبر مرجع آخر.",
          en: "The unknown call may write the same field through another reference.",
        },
        solution: {
          language: "python",
          code: "print('unsafe: save(obj) may mutate obj.total between reads')\nprint('safe if: save proven pure, or total is immutable, or no alias')",
          explanation: {
            ar: "الذاكرة والنداءات المجهولة حدود CSE العملية.",
            en: "Memory and unknown calls are CSE's practical limits.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طي وانتشار ثوابت ينهاران بسلاسل حتى استقرار الممرات.",
      "ميت النتيجة لا يعني ميت الأثر؛ النقاء شرط حذف النداءات.",
      "تعبير مشترك يُحذف بإثبات لا كتابة وسيطة لطرفيه.",
      "قيمة مرقمة تلتقط تكرارًا تبادليًا لا تراه المطابقة النصية.",
      "فيض وعائم وآثار جانبية حدود أمان كل تحويل.",
    ],
    takeawaysEn: [
      "Folding and propagation chain until passes stabilize.",
      "Dead result does not mean dead effect; purity gates call deletion.",
      "A common subexpression deletes on proof of no intervening operand writes.",
      "Value numbering catches commutative repetition text matching misses.",
      "Overflow, floats, and side effects bound every transform's safety.",
    ],
    glossary: [
      {
        term: "طي الثوابت (Constant Folding)",
        definition: {
          ar: "حساب تعبير ثابت وقت الترجمة.",
          en: "Computing a constant expression at compile time.",
        },
      },
      {
        term: "انتشار الثوابت (Constant Propagation)",
        definition: {
          ar: "تعويض استعمالات متغير ثابت القيمة.",
          en: "Substituting uses of a constant-valued variable.",
        },
      },
      {
        term: "الشيفرة الميتة (Dead Code)",
        definition: {
          ar: "حساب لا نتيجة مستعملة ولا أثر جانبي له.",
          en: "Computation with no used result and no side effect.",
        },
      },
      {
        term: "التعبير المشترك (Common Subexpression)",
        definition: {
          ar: "حساب مكرر بنفس الطرفين بلا كتابة وسيطة.",
          en: "Repeated computation with same operands and no intervening writes.",
        },
      },
      {
        term: "تخفيض القوة (Strength Reduction)",
        definition: {
          ar: "استبدال عملية مكلفة بمكافئ أرخص دقيق.",
          en: "Replacing a costly operation with an exact cheaper equivalent.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Optimization chain collapsing a block\nsteps = ['x=2*3 -> x=6 (fold)', 'y=x+1 -> y=7 (propagate+fold)',\n         'z=y*2 -> z=14', 'w=z+0 -> w=14 (identity)',\n         'delete dead x,y,z assignments']\nfor s in steps: print(s)",
    quiz: [
      {
        questionAr: "حذف نداء دالة نتيجته غير مستعملة آمن فقط إن:",
        questionEn:
          "Deleting a function call whose result is unused is safe only if:",
        optionsAr: [
          "الدالة قصيرة",
          "النداء داخل حلقة",
          "الدالة نقية مثبتة بلا آثار جانبية",
          "النتيجة عدد صحيح",
        ],
        optionsEn: [
          "The function is short",
          "The call is inside a loop",
          "The function is proven pure with no side effects",
          "The result is an integer",
        ],
        answer: 2,
        explanationAr: "الأثر الجانبي لا النتيجة هو الحكم.",
        explanationEn: "Side effect, not result, is the judge.",
      },
      {
        questionAr: "تعبير a*b مكرر بينهما كتابة لـa. حذف الثاني:",
        questionEn:
          "Repeated a*b with a write to a between. Deleting the second is:",
        optionsAr: [
          "آمن دائمًا",
          "آمن إن كان a عددًا",
          "آمن داخل كتلة",
          "غير آمن: القيمة قد تغيرت",
        ],
        optionsEn: [
          "Always safe",
          "Safe if a is a number",
          "Safe inside a block",
          "Unsafe: the value may have changed",
        ],
        answer: 3,
        explanationAr: "كتابة الطرف تقتل توفر التعبير.",
        explanationEn: "Operand write kills expression availability.",
      },
      {
        questionAr: "إعادة ترتيب جمع أعداد عائمة بلا إذن:",
        questionEn: "Reassociating floating addition without permission is:",
        optionsAr: [
          "ممنوعة: تقريب مختلف نتيجة مختلفة",
          "آمنة رياضيًا دائمًا",
          "مطلوبة للأداء",
          "بلا أثر",
        ],
        optionsEn: [
          "Forbidden: different rounding, different result",
          "Always mathematically safe",
          "Required for performance",
          "Without effect",
        ],
        answer: 0,
        explanationAr: "العائم ليس رياضيات حقيقية ترابطية.",
        explanationEn: "Floats are not associative real mathematics.",
      },
      {
        questionAr: "تسلسل الممرات حتى استقرار لأن:",
        questionEn: "Passes iterate to stability because:",
        optionsAr: [
          "المترجم بطيء",
          "كل تحويل يكشف فرصًا لتحويلات أخرى",
          "الشيفرة تكبر",
          "الأنواع تتغير",
        ],
        optionsEn: [
          "The compiler is slow",
          "Each transform reveals opportunities for others",
          "Code grows",
          "Types change",
        ],
        answer: 1,
        explanationAr: "انتشار يكشف طيًا وطي يكشف ميتًا وهكذا.",
        explanationEn:
          "Propagation reveals folding, folding reveals dead code, and so on.",
      },
    ],
  },
];
