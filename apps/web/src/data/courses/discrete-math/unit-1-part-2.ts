import type { CourseLesson } from "@/data/course-types";

export const discreteUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "functions-injective-surjective",
    titleAr:
      "الدوال (Functions): حقن (Injective) وشمول (Surjective) وتقابل (Bijective) وتركيب (Composition)",
    titleEn: "Functions: injective, surjective, bijective, and composition",
    summaryAr:
      "الدالة (Function) قاعدة تعطي لكل مدخل مخرجًا واحدًا بالضبط، وهي نموذج كل دالة برمجية نقية. تتعلّم المجال (Domain) والمجال المقابل (Codomain) والمدى (Range) والحقن والشمول والتقابل والمعكوس (Inverse) والتركيب، ولماذا التجزئة (Hashing) دالة غير قابلة للعكس عمليًا.",
    summaryEn:
      "A function is a rule giving each input exactly one output, the model of every pure program function. You learn domain, codomain, range, injectivity, surjectivity, bijectivity, inverse, and composition, and why hashing is practically irreversible.",
    duration: "80 دقيقة",
    source: "https://discrete.openmathbooks.org/dmoi3.html",
    prerequisitesAr: [
      "الدرس السابق: المجموعات وعملياتها.",
      "دوال بسيطة مثل f(x)=2x+1.",
    ],
    prerequisitesEn: [
      "Previous lesson: sets and operations.",
      "Simple functions such as f(x)=2x+1.",
    ],
    objectivesAr: [
      "التحقق أن علاقة ما دالة (Function) بمجال ومجال مقابل محددين.",
      "اختبار الحقن (Injective) والشمول (Surjective) والتقابل (Bijective).",
      "حساب تركيب دالتين (Composition) وملاحظة عدم تبديله عمومًا.",
      "إيجاد معكوس (Inverse) دالة متقابلة والتحقق منه.",
      "ربط الدوال بالتجزئة (Hashing) والتشفير والمفاتيح في قواعد البيانات.",
    ],
    objectivesEn: [
      "Verify a relation is a function with stated domain and codomain.",
      "Test injectivity, surjectivity, and bijectivity.",
      "Compute a composition of two functions and note non-commutativity.",
      "Find and verify the inverse of a bijective function.",
      "Connect functions to hashing, encryption, and database keys.",
    ],
    explanationAr: [
      "الدالة (Function) f من المجال (Domain) A إلى المجال المقابل (Codomain) B قاعدة تربط كل عنصر في A بعنصر واحد بالضبط في B. المدى (Range) هو المخرجات الفعلية، جزء من المجال المقابل قد لا يُبلغ كله. الدالة البرمجية النقية (Pure Function) صورتها: مدخل واحد النوع ومخرج حتمي بلا آثار جانبية، أما دالة تعيد قيمة مختلفة كل مرة فليست دالة رياضية بالمدخل وحده.",
      "الحقن (Injective / One-to-One) يعني مخرجات مختلفة لمدخلات مختلفة: لا تصادم (Collision). والشمول (Surjective / Onto) يعني بلوغ كل عنصر في المجال المقابل: المدى يساوي المجال المقابل. والتقابل (Bijective) اجتماعهما: اقتران كامل واحد لواحد، وعنده فقط يوجد معكوس (Inverse Function) f⁻¹ يعيد كل مخرج إلى مدخله الوحيد. لمجموعتين منتهيتين متساويتي الحجم، الحقن يكافئ الشمول يكافئ التقابل.",
      "التركيب (Composition) g∘f يعني طبّق f ثم g، ويشترط أن يقع مدى f داخل مجال g. التركيب تجميعي لكنه غير تبديلي عمومًا: ارتداء الجورب ثم الحذاء لا يساوي عكسه. خطوط معالجة البيانات (Pipelines) تركيب دوال متسلسل، وترتيب المراحل قرار تصميمي.",
      "في الحوسبة: دالة التجزئة (Hash Function) تربط بيانات كثيرة بمخرجات قصيرة، فهي غير حاقنة حتمًا بتصادمات ممكنة، وغير قابلة للعكس عمليًا، ولهذا تحفظ كلمات المرور مجزأة. المفتاح الأساسي (Primary Key) في قاعدة البيانات دالة حاقنة من الصفوف إلى المعرفات. والتشفير الجيد تقابل بمفتاح: كل نص واضح له مشفر وحيد وبالعكس.",
    ],
    explanationEn: [
      "A function f from domain A to codomain B assigns each element of A exactly one element of B. The range is the actual outputs, possibly part of the codomain. A pure program function mirrors this: typed input, deterministic output, no side effects; a function returning different values each call is not a mathematical function of its input alone.",
      "Injective (one-to-one) means different inputs give different outputs: no collision. Surjective (onto) means every codomain element is hit: range equals codomain. Bijective is both: a complete one-to-one pairing, and only then does an inverse function f⁻¹ exist returning each output to its unique input. For two finite sets of equal size, injective, surjective, and bijective coincide.",
      "Composition g∘f means apply f then g, requiring f's range to lie inside g's domain. Composition is associative but generally not commutative: socks then shoes is not shoes then socks. Data pipelines are chained function compositions, and stage order is a design decision.",
      "In computing: a hash function maps much data to short outputs, necessarily non-injective with possible collisions and practically irreversible, which is why passwords are stored hashed. A database primary key is an injective function from rows to identifiers. Good encryption is a keyed bijection: each plaintext has a unique ciphertext and back.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "دالة صغيرة تضاعف العدد وتضيف واحدًا، ونطبّقها على مدخلين.",
            "(1) تعريف الدالة f بقاعدة 2x+1. (2) f(3) تعني عوّض x=3 فينتج 7. (3) f(5) تنتج 11. (4) مدخلان مختلفان أعطيا مخرجين مختلفين، إشارة أولى على الحقن. جرّب f(x)=x² ولاحظ أن 3 و-3 يعطيان المخرج نفسه.",
          ],
          en: [
            "A small function doubling the number and adding one, applied to two inputs.",
            "(1) Define f by the rule 2x+1. (2) f(3) substitutes x=3 giving 7. (3) f(5) gives 11. (4) Different inputs gave different outputs, a first hint of injectivity. Try f(x)=x² and notice 3 and -3 give the same output.",
          ],
        },
        code: {
          language: "python",
          snippet: "def f(x):\n    return 2 * x + 1\nprint(f(3), f(5))",
          explanation: {
            ar: "دالة خطية حاقنة على الأعداد.",
            en: "An injective linear function on numbers.",
          },
          expectedOutput: "7 11",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر التصادم",
            en: "Tip: test for collisions",
          },
          body: {
            ar: "لدحض الحقن ابحث عن مدخلين مختلفين بمخرج واحد، مثل 2 و-2 مع التربيع.",
            en: "To refute injectivity find two different inputs with one output, like 2 and -2 under squaring.",
          },
        },
      },
      {
        title: {
          ar: "حقن وشمول وتقابل على مجموعات منتهية",
          en: "Injective, surjective, bijective on finite sets",
        },
        paragraphs: {
          ar: [
            "على مجموعات منتهية نفحص بالعدّ: الحاقنة لا تكرر مخرجًا، والشاملة تغطي المجال المقابل كله. إذا تساوى الحجمان فإحدى الخاصيتين تكفي للأخرى.",
            "دالة من 4 طلاب إلى 3 مقاعد لا يمكن أن تكون حاقنة بمبدأ برج الحمام القادم: تصادم حتمي. ودالة من 3 إلى 5 لا يمكن أن تكون شاملة: مخرجان على الأقل لا يُبلغان. الحجم وحده يحسم أحيانًا قبل النظر للقاعدة.",
          ],
          en: [
            "On finite sets we check by counting: injective never repeats an output; surjective covers the whole codomain. With equal sizes, either property implies the other.",
            "A function from 4 students to 3 seats cannot be injective by the coming pigeonhole principle: collision is forced. From 3 to 5 it cannot be surjective: at least two outputs are missed. Size alone sometimes decides before looking at the rule.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "f = {'a': 1, 'b': 2, 'c': 3}\nprint(len(set(f.values())) == len(f))\nprint(set(f.values()) == {1, 2, 3})",
          explanation: {
            ar: "فحص الحقن والشمول بعدّ المخرجات.",
            en: "Checking injectivity and surjectivity by counting outputs.",
          },
          expectedOutput: "True\nTrue",
        },
        table: {
          title: {
            ar: "قرار: ما نوع هذه الدالة؟",
            en: "Decision: what kind is this function?",
          },
          headers: {
            ar: ["الدالة", "حاقنة؟", "شاملة؟"],
            en: ["Function", "Injective?", "Surjective?"],
          },
          rows: [
            {
              cellsAr: ["f(x)=2x+1 على ℝ", "نعم", "نعم، متقابلة"],
              cellsEn: ["f(x)=2x+1 on ℝ", "Yes", "Yes, bijective"],
            },
            {
              cellsAr: ["f(x)=x² على ℝ", "لا، 2 و-2", "لا، السالب لا يُبلغ"],
              cellsEn: ["f(x)=x² on ℝ", "No, 2 and -2", "No, negatives missed"],
            },
            {
              cellsAr: ["f(x)=eˣ إلى ℝ", "نعم", "لا، الصفر والسالب"],
              cellsEn: ["f(x)=eˣ to ℝ", "Yes", "No, zero and negatives"],
            },
            {
              cellsAr: ["تجزئة كلمات مرور", "لا، تصادمات ممكنة", "ليس هدفها"],
              cellsEn: [
                "Password hashing",
                "No, collisions possible",
                "Not its goal",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المجال المقابل جزء من الحكم",
            en: "Note: codomain is part of the verdict",
          },
          body: {
            ar: "x² من ℝ إلى ℝ ليست شاملة، ومن ℝ إلى [0,∞) شاملة؛ غيّر المجال المقابل يتغير الحكم.",
            en: "x² from ℝ to ℝ is not surjective; from ℝ to [0,∞) it is. Change the codomain, change the verdict.",
          },
        },
      },
      {
        title: {
          ar: "التركيب والمعكوس",
          en: "Composition and inverse",
        },
        paragraphs: {
          ar: [
            "إذا f(x)=2x+1 وg(x)=x² فالتركيب g∘f يعني (2x+1)²، بينما f∘g يعني 2x²+1، نتائج مختلفة عند x=3: 49 مقابل 19. ترتيب خط المعالجة يغيّر الناتج.",
            "معكوس f(x)=2x+1 هو f⁻¹(y)=(y−1)/2: اطرح ثم اقسم، عكس العمليات بترتيب معكوس. التحقق دائمًا بالتركيبين: f⁻¹(f(x))=x وf(f⁻¹(y))=y.",
          ],
          en: [
            "If f(x)=2x+1 and g(x)=x² then g∘f is (2x+1)² while f∘g is 2x²+1, differing at x=3: 49 versus 19. Pipeline order changes the result.",
            "The inverse of f(x)=2x+1 is f⁻¹(y)=(y−1)/2: subtract then divide, undoing operations in reverse order. Always verify both compositions: f⁻¹(f(x))=x and f(f⁻¹(y))=y.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "f = lambda x: 2 * x + 1\ng = lambda x: x * x\nprint(g(f(3)), f(g(3)))\nprint((f(10) - 1) / 2)",
          explanation: {
            ar: "تركيبان مختلفان ومعكوس يعيد المدخل.",
            en: "Two different compositions and an inverse returning the input.",
          },
          expectedOutput: "49 19\n10.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا معكوس بلا تقابل",
            en: "Warning: no inverse without bijection",
          },
          body: {
            ar: "إن لم تكن الدالة متقابلة فمعكوسها علاقة لا دالة، كالجذر التربيعي بإشارتين.",
            en: "If a function is not bijective its inverse is a relation, not a function, like square root with two signs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحكم دون مجال ومقابل",
          en: "Mistake: judging without domain and codomain",
        },
        body: {
          ar: "الحقن والشمول يتوقفان على المجال والمجال المقابل المعلنين.",
          en: "Injectivity and surjectivity depend on the declared domain and codomain.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض تبديل التركيب",
          en: "Mistake: assuming composition commutes",
        },
        body: {
          ar: "g∘f لا تساوي f∘g عمومًا؛ الترتيب جزء من المعنى.",
          en: "g∘f generally differs from f∘g; order is part of the meaning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مدى يساوي مقابلًا دائمًا",
          en: "Mistake: range always equals codomain",
        },
        body: {
          ar: "المدى المخرجات الفعلية، والمقابل المعلن قد يكون أكبر.",
          en: "Range is actual outputs; the declared codomain may be larger.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف دوال",
          en: "Exercise: classify functions",
        },
        prompt: {
          ar: "صنّف على ℝ: f(x)=x³، g(x)=|x|، h(x)=x+5 من حيث الحقن والشمول، مع تعليل أو مثال مضاد.",
          en: "Classify on ℝ: f(x)=x³, g(x)=|x|, h(x)=x+5 for injectivity and surjectivity, with reasoning or counterexamples.",
        },
        requirements: {
          ar: ["حكم لكل خاصية.", "مثال مضاد عند النفي."],
          en: ["A verdict per property.", "Counterexample when negating."],
        },
        hint: {
          ar: "|−3|=|3| يدحض حقن القيمة المطلقة.",
          en: "|−3|=|3| refutes injectivity of absolute value.",
        },
        solution: {
          language: "python",
          code: "print((-3) ** 3, 3 ** 3)\nprint(abs(-3), abs(3))",
          explanation: {
            ar: "التكعيب حاقن، والقيمة المطلقة تصادم عند 3 و-3.",
            en: "Cubing is injective; absolute value collides at 3 and -3.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: معكوس وتركيب",
          en: "Exercise: inverse and composition",
        },
        prompt: {
          ar: "أوجد معكوس f(x)=3x−6 وتحقق بالتركيب، ثم احسب g∘f عند x=4 إذا g(x)=x/2.",
          en: "Find the inverse of f(x)=3x−6, verify by composition, then compute g∘f at x=4 for g(x)=x/2.",
        },
        requirements: {
          ar: ["معكوس صريح.", "تحقق عددي بالتركيبين."],
          en: [
            "Explicit inverse.",
            "Numeric verification of both compositions.",
          ],
        },
        hint: {
          ar: "المعكوس (y+6)/3.",
          en: "The inverse is (y+6)/3.",
        },
        solution: {
          language: "python",
          code: "f = lambda x: 3 * x - 6\ninv = lambda y: (y + 6) / 3\ng = lambda x: x / 2\nprint(inv(f(4)), f(inv(9)), g(f(4)))",
          explanation: {
            ar: "المعكوس يعيد المدخل، والتركيب عند 4 يساوي 3.",
            en: "Inverse returns the input; composition at 4 equals 3.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الدالة مخرج واحد بالضبط لكل مدخل.",
      "الحقن لا تصادم، والشمول تغطية كاملة للمقابل.",
      "التقابل وحده يعطي معكوسًا دالة.",
      "التركيب غير تبديلي عمومًا.",
      "التجزئة غير حاقنة والمفتاح الأساسي حاقن.",
    ],
    takeawaysEn: [
      "A function gives exactly one output per input.",
      "Injective means no collision; surjective means full codomain coverage.",
      "Only bijection yields an inverse function.",
      "Composition is generally non-commutative.",
      "Hashing is non-injective; a primary key is injective.",
    ],
    glossary: [
      {
        term: "Function",
        termAr: "الدالة",
        definition: {
          ar: "قاعدة بمخرج واحد لكل مدخل.",
          en: "Rule with one output per input.",
        },
      },
      {
        term: "Domain",
        termAr: "المجال",
        definition: {
          ar: "مجموعة المدخلات المعلنة.",
          en: "The declared input set.",
        },
      },
      {
        term: "Injective",
        termAr: "الحقن",
        definition: {
          ar: "مدخلات مختلفة لمخرجات مختلفة.",
          en: "Different inputs, different outputs.",
        },
      },
      {
        term: "Surjective",
        termAr: "الشمول",
        definition: {
          ar: "بلوغ كل عنصر في المجال المقابل.",
          en: "Hitting every codomain element.",
        },
      },
      {
        term: "Bijective",
        termAr: "التقابل",
        definition: {
          ar: "حقن وشمول معًا، وله معكوس.",
          en: "Injective and surjective, with an inverse.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "f = lambda x: 2 * x + 1\nprint([f(x) for x in range(4)])",
    quiz: [
      {
        questionAr: "أي علاقة ليست دالة من {1,2} إلى {a,b}؟",
        questionEn: "Which relation is not a function from {1,2} to {a,b}?",
        optionsAr: ["1→a و1→b و2→a", "1→a و2→a", "1→a و2→b", "1→b و2→b"],
        optionsEn: ["1→a, 1→b, 2→a", "1→a, 2→a", "1→a, 2→b", "1→b, 2→b"],
        answer: 0,
        explanationAr: "المدخل 1 له مخرجان، فيسقط شرط الوحدانية.",
        explanationEn: "Input 1 has two outputs, breaking uniqueness.",
      },
      {
        questionAr: "دالة من 5 عناصر إلى 4 عناصر: ماذا يستحيل؟",
        questionEn: "A function from 5 elements to 4: what is impossible?",
        optionsAr: [
          "أن تكون شاملة",
          "أن تكون حاقنة",
          "أن توجد أصلًا",
          "أن تكون ثابتة",
        ],
        optionsEn: [
          "Being surjective",
          "Being injective",
          "Existing at all",
          "Being constant",
        ],
        answer: 1,
        explanationAr: "مدخلات أكثر من المخرجات تعني تصادمًا حتميًا.",
        explanationEn: "More inputs than outputs forces a collision.",
      },
      {
        questionAr: "معكوس f(x)=x/3+2 هو؟",
        questionEn: "Inverse of f(x)=x/3+2 is?",
        optionsAr: ["(y−2)/3", "3y+2", "3(y−2)", "y/3−2"],
        optionsEn: ["(y−2)/3", "3y+2", "3(y−2)", "y/3−2"],
        answer: 2,
        explanationAr: "اطرح 2 ثم اضرب في 3، عكس العمليات.",
        explanationEn: "Subtract 2 then multiply by 3, undoing operations.",
      },
      {
        questionAr: "لماذا لا تُعكس تجزئة كلمة المرور لاستعادتها؟",
        questionEn: "Why can't a password hash be inverted to recover it?",
        optionsAr: [
          "لأنها دالة ثابتة",
          "لأن مجالها فارغ",
          "لأنها شاملة دائمًا",
          "غير حاقنة ومصممة أحادية الاتجاه عمليًا",
        ],
        optionsEn: [
          "Because it is constant",
          "Because its domain is empty",
          "Because it is always surjective",
          "Non-injective and designed one-way in practice",
        ],
        answer: 3,
        explanationAr: "مدخلات كثيرة لمخرجات قصيرة، والعكس غير عملي حسابيًا.",
        explanationEn:
          "Many inputs to short outputs; inversion is computationally impractical.",
      },
    ],
  },
  {
    slug: "relations-equivalence-partial-order",
    titleAr:
      "العلاقات (Relations): تكافؤ (Equivalence Relation) وترتيب جزئي (Partial Order) وإغلاق (Closure)",
    titleEn: "Relations: equivalence relations, partial orders, and closure",
    summaryAr:
      "العلاقة (Relation) مجموعة أزواج مرتبة تربط عناصر ببعضها، والدالة حالة خاصة منها. تتعلّم الانعكاس (Reflexive) والتماثل (Symmetric) والتعدي (Transitive)، وعلاقات التكافؤ وفئاتها (Equivalence Classes)، والترتيب الجزئي ورسم هاسه (Hasse Diagram)، والإغلاق المتعدي (Transitive Closure) أساس الوصولية في الرسوم.",
    summaryEn:
      "A relation is a set of ordered pairs linking elements, and a function is a special case. You learn reflexivity, symmetry, and transitivity, equivalence relations and their classes, partial orders with Hasse diagrams, and transitive closure, the basis of reachability in graphs.",
    duration: "80 دقيقة",
    source: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "الدرس السابق: الدوال والحقن والشمول.",
      "المجموعات والاحتواء.",
    ],
    prerequisitesEn: [
      "Previous lesson: functions, injectivity, surjectivity.",
      "Sets and subsets.",
    ],
    objectivesAr: [
      "تمثيل علاقة بأزواج مرتبة ومصفوفة (Matrix) ورسم موجه (Digraph).",
      "اختبار الانعكاس والتماثل وضد التماثل والتعدي.",
      "التعرف على علاقة التكافؤ وفئات التكافؤ (Equivalence Classes) وتقسيمها للمجموعة.",
      "قراءة ترتيب جزئي (Partial Order) ورسم هاسه (Hasse Diagram).",
      "حساب الإغلاق المتعدي (Transitive Closure) لعلاقة صغيرة.",
    ],
    objectivesEn: [
      "Represent a relation by ordered pairs, matrix, and digraph.",
      "Test reflexivity, symmetry, antisymmetry, and transitivity.",
      "Recognize equivalence relations, their classes, and the induced partition.",
      "Read a partial order and its Hasse diagram.",
      "Compute the transitive closure of a small relation.",
    ],
    explanationAr: [
      "العلاقة الثنائية (Binary Relation) R على مجموعة A مجموعة جزئية من الجداء الديكارتي (Cartesian Product) A×A: أزواج مرتبة (a,b) تعني a مرتبط بـb. الدالة علاقة خاصة يظهر فيها كل مدخل مرة واحدة بالضبط. تُمثَّل العلاقة بقائمة أزواج، أو مصفوفة (Relation Matrix) صفوفها وأعمدتها العناصر، أو رسم موجه (Directed Graph) أسهمه الأزواج، وكل تمثيل يبرز خاصية مختلفة.",
      "أربع خصائص تحكم التصنيف: الانعكاس (Reflexive) كل عنصر مرتبط بنفسه، والتماثل (Symmetric) إذا ارتبط a بـb ارتبط b بـa، وضد التماثل (Antisymmetric) إذا ارتبطا بالاتجاهين تساويا، والتعدي (Transitive) إذا ارتبط a بـb وb بـc ارتبط a بـc. «أكبر من أو يساوي» انعكاسية وضد تماثل ومتعدية، و«صديق» في شبكة اجتماعية متماثلة غالبًا غير متعدية.",
      "علاقة التكافؤ (Equivalence Relation) انعكاسية ومتماثلة ومتعدية معًا، كالتساوي وباقي القسمة على عدد: a∼b إذا تساوى باقياهما عند القسمة على 3. تقسّم المجموعة إلى فئات تكافؤ (Equivalence Classes) منفصلة تغطي الكل، وهو تقسيم (Partition) رياضي دقيق: كل عنصر في فئة واحدة بالضبط. تجميع السجلات بمفتاح في البيانات تطبيق مباشر.",
      "الترتيب الجزئي (Partial Order) انعكاسي وضد تماثل ومتعدٍّ، كالاحتواء بين المجموعات والقسمة بين الأعداد وتبعيات المهام. «جزئي» لأن عنصرين قد لا يقارنان. رسم هاسه (Hasse Diagram) يرسمه بلا أسهم انعكاسية أو متعدية زائدة. والإغلاق المتعدي (Transitive Closure) أصغر علاقة متعدية تحتوي R، ويجيب: من يصل إلى من عبر أي عدد من الخطوات؟",
    ],
    explanationEn: [
      "A binary relation R on a set A is a subset of the Cartesian product A×A: ordered pairs (a,b) meaning a is related to b. A function is a special relation where each input appears exactly once. Represent a relation as pair list, relation matrix, or directed graph whose arrows are the pairs; each representation highlights different properties.",
      "Four properties drive classification: reflexive, every element related to itself; symmetric, if a relates to b then b relates to a; antisymmetric, if both directions hold the elements are equal; transitive, if a relates to b and b to c then a relates to c. 'Greater than or equal' is reflexive, antisymmetric, transitive; 'friend' in a social network is usually symmetric, not transitive.",
      "An equivalence relation is reflexive, symmetric, and transitive together, like equality or congruence modulo a number: a∼b if remainders mod 3 match. It partitions the set into disjoint equivalence classes covering everything: each element in exactly one class. Grouping records by a key in data work is a direct application.",
      "A partial order is reflexive, antisymmetric, and transitive, like subset among sets, divisibility among numbers, and task dependencies. 'Partial' because two elements may be incomparable. A Hasse diagram draws it without redundant reflexive or transitive arrows. The transitive closure is the smallest transitive relation containing R, answering: who reaches whom in any number of steps?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "علاقة «يقسم» على أعداد صغيرة: من يقسم من؟",
            "(1) قائمة الأعداد. (2) نبني أزواج (a,b) حيث a يقسم b بلا باقٍ، وباقي القسمة في بايثون %. (3) الطباعة تعرض الأزواج. لاحظ أن كل عدد يقسم نفسه (انعكاس)، وأن 2 يقسم 4 و4 يقسم 8 و2 يقسم 8 (تعدٍّ).",
          ],
          en: [
            "The 'divides' relation on small numbers: who divides whom?",
            "(1) The number list. (2) Build pairs (a,b) where a divides b with no remainder; Python remainder is %. (3) Print the pairs. Notice every number divides itself (reflexive), and 2 divides 4, 4 divides 8, 2 divides 8 (transitive).",
          ],
        },
        code: {
          language: "python",
          snippet:
            "nums = [1, 2, 4, 8]\npairs = [(a, b) for a in nums for b in nums if b % a == 0]\nprint(pairs)",
          explanation: {
            ar: "أزواج علاقة القسمة على {1,2,4,8}.",
            en: "Pairs of the divides relation on {1,2,4,8}.",
          },
          expectedOutput:
            "[(1, 1), (1, 2), (1, 4), (1, 8), (2, 2), (2, 4), (2, 8), (4, 4), (4, 8), (8, 8)]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الخصائص بأمثلة مضادة",
            en: "Tip: test properties by counterexample",
          },
          body: {
            ar: "لدحض التعدي ابحث عن سلسلة a-b-c بلا زوج a-c واحد فقط.",
            en: "To refute transitivity find one chain a-b-c with no a-c pair.",
          },
        },
      },
      {
        title: {
          ar: "فئات التكافؤ: تقسيم بلا تداخل",
          en: "Equivalence classes: partition without overlap",
        },
        paragraphs: {
          ar: [
            "باقي القسمة على 3 يقسّم الأعداد 0..8 إلى ثلاث فئات: باقي 0 وباقي 1 وباقي 2. كل عدد في فئة واحدة، والفئات منفصلة وتغطي الكل، فهو تقسيم (Partition) كامل.",
            "هذه بنية التجزئة والتجميع: مفتاح واحد يضع كل سجل في مجموعة واحدة. إن تداخلت الفئات أو بقي عنصر خارجها فالعلاقة ليست تكافؤًا أو المفتاح معيب.",
          ],
          en: [
            "Remainder modulo 3 partitions numbers 0..8 into three classes: remainder 0, 1, and 2. Each number lies in one class, classes are disjoint and cover all: a complete partition.",
            "This is the structure of hashing and grouping: one key places each record in exactly one group. Overlapping classes or a leftover element means the relation is not an equivalence or the key is flawed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "classes = {r: [n for n in range(9) if n % 3 == r] for r in range(3)}\nprint(classes)",
          explanation: {
            ar: "ثلاث فئات تكافؤ لباقي القسمة على 3.",
            en: "Three equivalence classes for remainder modulo 3.",
          },
          expectedOutput: "{0: [0, 3, 6], 1: [1, 4, 7], 2: [2, 5, 8]}",
        },
        table: {
          title: {
            ar: "قرار: ما نوع هذه العلاقة؟",
            en: "Decision: what kind of relation is this?",
          },
          headers: {
            ar: ["العلاقة", "الخصائص", "النوع"],
            en: ["Relation", "Properties", "Type"],
          },
          rows: [
            {
              cellsAr: ["باقٍ متساوٍ mod 3", "انعكاس وتماثل وتعدٍّ", "تكافؤ"],
              cellsEn: [
                "Same remainder mod 3",
                "Reflexive, symmetric, transitive",
                "Equivalence",
              ],
            },
            {
              cellsAr: [
                "يقسم على الطبيعية",
                "انعكاس وضد تماثل وتعدٍّ",
                "ترتيب جزئي",
              ],
              cellsEn: [
                "Divides on naturals",
                "Reflexive, antisymmetric, transitive",
                "Partial order",
              ],
            },
            {
              cellsAr: ["أصغر من <", "ضد انعكاس وتعدٍّ", "ترتيب صارم"],
              cellsEn: [
                "Less than <",
                "Irreflexive, transitive",
                "Strict order",
              ],
            },
            {
              cellsAr: [
                "صديق في شبكة",
                "تماثل غالبًا بلا تعدٍّ",
                "لا تكافؤ ولا ترتيب",
              ],
              cellsEn: [
                "Friend in a network",
                "Symmetric, not transitive",
                "Neither",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التكافؤ يعمّم التساوي",
            en: "Note: equivalence generalizes equality",
          },
          body: {
            ar: "داخل الفئة الواحدة العناصر «متساوية» من وجهة نظر العلاقة وإن اختلفت قيمها.",
            en: "Inside one class elements are 'equal' from the relation's viewpoint though values differ.",
          },
        },
      },
      {
        title: {
          ar: "الإغلاق المتعدي والوصولية",
          en: "Transitive closure and reachability",
        },
        paragraphs: {
          ar: [
            "إذا كانت الأسهم a→b وb→c وc→d فالوصولية تشمل a→c وa→d وb→d ولو لم تكن أسهمًا مباشرة. الإغلاق المتعدي يضيف كل زوج يربطه مسار (Path) بأي طول.",
            "حسابه على علاقة صغيرة بتكرار إضافة الأزواج حتى الثبات، وعلى رسوم كبيرة بخوارزميات بحث أو وارشال (Warshall). سؤال «هل تعتمد المهمة س على ص مباشرة أو عبر وسطاء؟» سؤال إغلاق متعدٍّ.",
          ],
          en: [
            "With arrows a→b, b→c, c→d, reachability includes a→c, a→d, b→d even without direct arrows. Transitive closure adds every pair joined by a path of any length.",
            "Compute it on a small relation by repeatedly adding pairs until stable; on large graphs by search algorithms or Warshall's. 'Does task X depend on Y directly or through intermediaries?' is a transitive-closure question.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "reach = {('a','b'), ('b','c'), ('c','d')}\nchanged = True\nwhile changed:\n    changed = False\n    for a, b in list(reach):\n        for c, d in list(reach):\n            if b == c and (a, d) not in reach:\n                reach.add((a, d)); changed = True\nprint(sorted(reach))",
          explanation: {
            ar: "إغلاق متعدٍّ بتكرار الإضافة حتى الثبات.",
            en: "Transitive closure by repeated addition until stable.",
          },
          expectedOutput:
            "[('a', 'b'), ('a', 'c'), ('a', 'd'), ('b', 'c'), ('b', 'd'), ('c', 'd')]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ضد التماثل ليس غياب التماثل",
            en: "Warning: antisymmetric is not 'not symmetric'",
          },
          body: {
            ar: "ضد التماثل يسمح بالزوجين المتعاكسين فقط عند التساوي؛ علاقة قد لا تكون متماثلة ولا ضد تماثل.",
            en: "Antisymmetry allows both directions only for equal elements; a relation may be neither symmetric nor antisymmetric.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض تعدي الصداقة",
          en: "Mistake: assuming friendship is transitive",
        },
        body: {
          ar: "صديق صديقك ليس صديقك بالضرورة؛ التعدي خاصية تُفحص.",
          en: "Your friend's friend need not be your friend; transitivity must be checked.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فئات متداخلة في تقسيم",
          en: "Mistake: overlapping classes in a partition",
        },
        body: {
          ar: "فئات التكافؤ منفصلة حتمًا؛ التداخل ينفي التكافؤ.",
          en: "Equivalence classes are necessarily disjoint; overlap refutes equivalence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين ضد التماثل وعدمه",
          en: "Mistake: confusing antisymmetric with asymmetric",
        },
        body: {
          ar: "الانعكاسية مع ضد التماثل ممكنة كـ≥، أما عدم التماثل فيمنع الزوج المعاكس مطلقًا.",
          en: "Reflexive plus antisymmetric is possible, as ≥; asymmetry forbids the reverse pair entirely.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبر خصائص",
          en: "Exercise: test properties",
        },
        prompt: {
          ar: "على {1,2,3} علاقة R={(1,1),(2,2),(3,3),(1,2),(2,1)}. اختبر الانعكاس والتماثل والتعدي وحدّد نوعها.",
          en: "On {1,2,3}, R={(1,1),(2,2),(3,3),(1,2),(2,1)}. Test reflexivity, symmetry, transitivity and classify it.",
        },
        requirements: {
          ar: ["حكم معلل لكل خاصية.", "فئات التكافؤ إن وجدت."],
          en: [
            "Justified verdict per property.",
            "Equivalence classes if any.",
          ],
        },
        hint: {
          ar: "الفئات {1,2} و{3}.",
          en: "Classes are {1,2} and {3}.",
        },
        solution: {
          language: "python",
          code: "R = {(1,1),(2,2),(3,3),(1,2),(2,1)}\nprint(all((x,x) in R for x in [1,2,3]))\nprint(all((b,a) in R for a,b in R))",
          explanation: {
            ar: "انعكاسية ومتماثلة، والتعدي يتحقق فهي تكافؤ.",
            en: "Reflexive and symmetric; transitivity holds, so equivalence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترتيب جزئي بالاحتواء",
          en: "Exercise: partial order by inclusion",
        },
        prompt: {
          ar: "رتّب جزئيات {a,b} بالاحتواء وارسم هاسه وصفيًا: ما العناصر القصوى والدنيا؟",
          en: "Order subsets of {a,b} by inclusion and describe the Hasse diagram: maximal and minimal elements?",
        },
        requirements: {
          ar: ["أربع جزئيات مرتبة.", "عنصر أدنى وأعلى وحيدان."],
          en: ["Four subsets ordered.", "Unique least and greatest elements."],
        },
        hint: {
          ar: "الفارغة أسفل، و{a,b} أعلى، والمفردتان وسطًا بلا مقارنة.",
          en: "Empty at bottom, {a,b} at top, singletons incomparable in the middle.",
        },
        solution: {
          language: "python",
          code: "subs = [set(), {'a'}, {'b'}, {'a','b'}]\nprint([(sorted(a), sorted(b)) for a in subs for b in subs if a < b])",
          explanation: {
            ar: "أزواج الاحتواء الصارم التي ترسم هاسه.",
            en: "Strict inclusion pairs drawing the Hasse diagram.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العلاقة مجموعة أزواج مرتبة، والدالة حالة خاصة.",
      "التكافؤ: انعكاس وتماثل وتعدٍّ، ويقسّم المجموعة فئات.",
      "الترتيب الجزئي: انعكاس وضد تماثل وتعدٍّ.",
      "الإغلاق المتعدي يجيب عن الوصولية عبر المسارات.",
      "الخصائص تُدحض بمثال مضاد واحد.",
    ],
    takeawaysEn: [
      "A relation is a set of ordered pairs; a function is a special case.",
      "Equivalence: reflexive, symmetric, transitive; it partitions into classes.",
      "Partial order: reflexive, antisymmetric, transitive.",
      "Transitive closure answers reachability through paths.",
      "Properties are refuted by a single counterexample.",
    ],
    glossary: [
      {
        term: "Relation",
        termAr: "العلاقة",
        definition: {
          ar: "مجموعة أزواج مرتبة تربط عناصر.",
          en: "Set of ordered pairs linking elements.",
        },
      },
      {
        term: "Reflexive",
        termAr: "الانعكاس",
        definition: {
          ar: "كل عنصر مرتبط بنفسه.",
          en: "Every element related to itself.",
        },
      },
      {
        term: "Transitive",
        termAr: "التعدي",
        definition: {
          ar: "سلسلة الارتباط تنقل الارتباط.",
          en: "Chains of relation carry the relation across.",
        },
      },
      {
        term: "Equivalence class",
        termAr: "فئة التكافؤ",
        definition: {
          ar: "عناصر مرتبطة بعنصر واحد وكلها متكافئة.",
          en: "Elements related to one element, all equivalent.",
        },
      },
      {
        term: "Partial order",
        termAr: "الترتيب الجزئي",
        definition: {
          ar: "انعكاس وضد تماثل وتعدٍّ معًا.",
          en: "Reflexive, antisymmetric, and transitive together.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "R = {(1,1),(2,2),(1,2),(2,1)}\nprint(sorted(R))",
    quiz: [
      {
        questionAr: "أي علاقة على الأعداد الصحيحة تكافؤ؟",
        questionEn: "Which relation on integers is an equivalence?",
        optionsAr: [
          "الأول أصغر من الثاني",
          "لهما الباقي نفسه عند القسمة على 5",
          "مجموعهما زوجي دائمًا؟ لا: علاقة «المجموع فردي»",
          "الأول يقسم الثاني",
        ],
        optionsEn: [
          "First is less than second",
          "Same remainder modulo 5",
          "Sum is odd",
          "First divides second",
        ],
        answer: 1,
        explanationAr: "باقي القسمة انعكاسي ومتماثل ومتعدٍّ.",
        explanationEn: "Same remainder is reflexive, symmetric, transitive.",
      },
      {
        questionAr: "علاقة «أكبر من أو يساوي» على ℝ خصائصها؟",
        questionEn: "Properties of 'greater than or equal' on ℝ?",
        optionsAr: [
          "تماثل وتعدٍّ: تكافؤ",
          "انعكاس وتماثل فقط",
          "انعكاس وضد تماثل وتعدٍّ: ترتيب جزئي",
          "لا خاصية منها",
        ],
        optionsEn: [
          "Symmetric, transitive: equivalence",
          "Reflexive and symmetric only",
          "Reflexive, antisymmetric, transitive: partial order",
          "None of them",
        ],
        answer: 2,
        explanationAr: "تعريف الترتيب الجزئي ينطبق تمامًا.",
        explanationEn: "The partial-order definition applies exactly.",
      },
      {
        questionAr: "فئات تكافؤ باقي القسمة على 4 عددها؟",
        questionEn: "How many equivalence classes for remainder modulo 4?",
        optionsAr: ["عدد لا نهائي", "فئتان", "فئة واحدة", "4 فئات"],
        optionsEn: ["Infinitely many", "2 classes", "1 class", "4 classes"],
        answer: 3,
        explanationAr: "البواقي الممكنة 0 و1 و2 و3.",
        explanationEn: "Possible remainders are 0, 1, 2, 3.",
      },
      {
        questionAr: "أسهم a→b وb→c فقط. الإغلاق المتعدي يضيف؟",
        questionEn: "Arrows a→b and b→c only. Transitive closure adds?",
        optionsAr: ["الزوج a→c", "الزوج c→a", "لا شيء", "كل الأزواج الممكنة"],
        optionsEn: [
          "The pair a→c",
          "The pair c→a",
          "Nothing",
          "All possible pairs",
        ],
        answer: 0,
        explanationAr: "مسار من خطوتين يعني وصولية a إلى c.",
        explanationEn: "A two-step path means a reaches c.",
      },
    ],
  },
  {
    slug: "proof-techniques",
    titleAr:
      "تقنيات البرهان (Proof Techniques): مباشر (Direct) ونقيض (Contrapositive) وتناقض (Contradiction)",
    titleEn: "Proof techniques: direct, contrapositive, and contradiction",
    summaryAr:
      "البرهان (Proof) حجة محكمة من مقدمات إلى نتيجة بلا قفزات. تتعلّم البرهان المباشر، وبرهان النقيض، والبرهان بالتناقض، ودحض الكلي بمثال مضاد، وبنية البرهان الجيد: ما المعطى؟ ما المطلوب؟ ما التعريفات؟ وهي مهارة التحقق من صحة البرامج والخوارزميات.",
    summaryEn:
      "A proof is a tight argument from premises to conclusion with no jumps. You learn direct proof, proof by contrapositive, proof by contradiction, refuting universals by counterexample, and the structure of a good proof: given what, prove what, which definitions? The skill behind verifying programs and algorithms.",
    duration: "85 دقيقة",
    source: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "الدرس السابق: العلاقات وخصائصها.",
      "الاستلزام ونقيضه والمكمّمات.",
    ],
    prerequisitesEn: [
      "Previous lesson: relations and their properties.",
      "Implication, contrapositive, and quantifiers.",
    ],
    objectivesAr: [
      "بناء برهان مباشر (Direct Proof) لعبارة شرطية من التعريفات.",
      "استخدام برهان النقيض (Contrapositive) حين يكون أسهل.",
      "استخدام البرهان بالتناقض (Proof by Contradiction) بفرض نفي المطلوب.",
      "دحض عبارة كلية بمثال مضاد (Counterexample) واحد موثّق.",
      "كتابة برهان مقروء: معطيات وهدف وخطوات معللة وخاتمة.",
    ],
    objectivesEn: [
      "Build a direct proof of a conditional from definitions.",
      "Use proof by contrapositive when it is easier.",
      "Use proof by contradiction by assuming the negation.",
      "Refute a universal statement with one documented counterexample.",
      "Write a readable proof: givens, goal, justified steps, conclusion.",
    ],
    explanationAr: [
      "البرهان المباشر (Direct Proof) لعبارة p → q: افترض p، واعمل بالتعريفات والحقائق المعروفة خطوة معللة بعد خطوة حتى تصل q. مثال: مجموع عددين زوجيين زوجي؛ اكتب الأول 2a والثاني 2b فالمجموع 2(a+b) زوجي بالتعريف. قوة البرهان أنه يعمّم على كل الحالات دفعة واحدة، بخلاف فحص أمثلة مهما كثرت.",
      "برهان النقيض (Proof by Contrapositive) يثبت ¬q → ¬p بدل p → q، وهما متكافئتان كما رأيت. يناسب عبارات يصعب العمل من مقدمتها ويسهل من نفي نتيجتها: «إذا كان n² زوجيًا فـn زوجي» نقيضها «إذا كان n فرديًا فـn² فردي» وبرهانها مباشر بضرب (2k+1) في نفسه.",
      "البرهان بالتناقض (Proof by Contradiction): افترض نفي المطلوب، واشتق تناقضًا (Contradiction) مع حقيقة معروفة أو مع الفرض نفسه، فيستحيل النفي ويصدق المطلوب. به أثبت إقليدس لا نهائية الأعداد الأولية: افترض قائمة منتهية كاملة، واضربها كلها وأضف 1، فالعدد الجديد له عامل أولي خارج القائمة، تناقض.",
      "ليست كل عبارة للبرهان: الكلية الكاذبة تُدحض بمثال مضاد (Counterexample) واحد، والوجودية الصادقة تُثبت بشاهد. قبل الكتابة اسأل: ما نوع العبارة؟ ما التعريفات؟ هل جرّبت أمثلة لتشعر بالبنية؟ البرهان الجيد يُقرأ كقصة: معطيات معلنة، هدف واضح، كل خطوة معللة، وخاتمة تربط بالنتيجة.",
    ],
    explanationEn: [
      "A direct proof of p → q: assume p, then work with definitions and known facts, each step justified, until reaching q. Example: the sum of two even numbers is even; write them 2a and 2b, sum 2(a+b), even by definition. A proof covers all cases at once, unlike checking examples however many.",
      "Proof by contrapositive proves ¬q → ¬p instead of p → q, equivalent as you saw. It suits statements hard from the premise, easy from the negated conclusion: 'if n² is even then n is even' has contrapositive 'if n is odd then n² is odd', proved directly by squaring (2k+1).",
      "Proof by contradiction: assume the negation of the goal and derive a contradiction with a known fact or the assumption itself; the negation is impossible, so the goal holds. Euclid proved infinitely many primes this way: assume a complete finite list, multiply all and add 1; the new number has a prime factor outside the list, contradiction.",
      "Not every statement is for proving: a false universal is refuted by one counterexample; a true existential is proved by a witness. Before writing ask: what type is the statement? Which definitions? Did examples reveal the structure? A good proof reads like a story: declared givens, clear goal, justified steps, closing link to the conclusion.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نشعر بالبرهان أولًا بأمثلة عددية: مجموع زوجيين دائمًا زوجي؟",
            "(1) أزواج أعداد زوجية للتجربة. (2) نجمع كل زوج ونفحص باقي القسمة على 2. (3) الطباعة تؤكد الأمثلة، لكن الأمثلة لا تبرهن الكل. البرهان: 2a+2b=2(a+b) فالمجموع مضاعف للعدد 2 دائمًا، مهما كان a وb.",
          ],
          en: [
            "Feel the proof first with numeric examples: is the sum of two evens always even?",
            "(1) Pairs of even numbers to try. (2) Add each pair and check remainder mod 2. (3) Printing confirms examples, but examples do not prove the universal. The proof: 2a+2b=2(a+b), so the sum is always a multiple of 2, whatever a and b are.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "pairs = [(2, 4), (6, 10), (100, 58)]\nprint(all((a + b) % 2 == 0 for a, b in pairs))",
          explanation: {
            ar: "أمثلة تؤيد، والبرهان الجبري يعمّم.",
            en: "Examples support; the algebraic proof generalizes.",
          },
          expectedOutput: "True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بالتعريفات",
            en: "Tip: start from definitions",
          },
          body: {
            ar: "اكتب تعريف كل مصطلح في المطلوب؛ نصف البرهان يخرج من التعريف مباشرة.",
            en: "Write the definition of each term in the goal; half the proof falls out of definitions.",
          },
        },
      },
      {
        title: {
          ar: "اختيار التقنية المناسبة",
          en: "Choosing the right technique",
        },
        paragraphs: {
          ar: [
            "إذا قادتك المقدمة بسلاسة إلى النتيجة فالمباشر يكفي. إذا علقت، جرّب النقيض خاصة حين يكون نفي النتيجة معلومة ملموسة كالفردية. وإذا كان المطلوب نفيًا أو لا نهائية أو استحالة، فالتناقض غالبًا الطريق.",
            "قبل الالتزام بتقنية، جرّب أمثلة وابحث عن مثال مضاد: إن وجدته وفّرت برهانًا مستحيلًا، وإن فشل البحث فهمت لماذا العبارة صادقة وأين مفتاحها.",
          ],
          en: [
            "If the premise leads smoothly to the conclusion, direct proof suffices. If stuck, try the contrapositive, especially when the negated conclusion is concrete like oddness. If the goal is a negation, infinitude, or impossibility, contradiction is usually the road.",
            "Before committing to a technique, try examples and hunt a counterexample: finding one saves an impossible proof; failing to find one teaches why the statement is true and where its key lies.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def is_prime(n):\n    return n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))\nprimes = [n for n in range(2, 50) if is_prime(n)]\nimport math\nprint(primes[:8], math.prod(primes[:4]) + 1)",
          explanation: {
            ar: "فكرة إقليدس: حاصل ضرب الأوليات زائد واحد.",
            en: "Euclid's idea: product of primes plus one.",
          },
          expectedOutput: "[2, 3, 5, 7, 11, 13, 17, 19] 211",
        },
        table: {
          title: {
            ar: "قرار: أي تقنية لهذه العبارة؟",
            en: "Decision: which technique for this statement?",
          },
          headers: {
            ar: ["شكل العبارة", "التقنية", "المفتاح"],
            en: ["Statement shape", "Technique", "Key"],
          },
          rows: [
            {
              cellsAr: ["p → q والمقدمة غنية", "مباشر", "اعمل من p بالتعريفات"],
              cellsEn: [
                "p → q, rich premise",
                "Direct",
                "Work from p by definitions",
              ],
            },
            {
              cellsAr: ["نفي النتيجة ملموس", "النقيض", "أثبت ¬q → ¬p"],
              cellsEn: [
                "Negated conclusion concrete",
                "Contrapositive",
                "Prove ¬q → ¬p",
              ],
            },
            {
              cellsAr: [
                "استحالة أو لا نهائية",
                "التناقض",
                "افترض النفي واشتق محالًا",
              ],
              cellsEn: [
                "Impossibility or infinitude",
                "Contradiction",
                "Assume negation, derive absurdity",
              ],
            },
            {
              cellsAr: ["كلية مشكوك فيها", "مثال مضاد", "شاهد واحد يدحض"],
              cellsEn: [
                "Doubtful universal",
                "Counterexample",
                "One witness refutes",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التناقض يحتاج فرضًا واضحًا",
            en: "Note: contradiction needs a clear assumption",
          },
          body: {
            ar: "اكتب «افترض عكس المطلوب» صراحة، وحدّد التناقض الذي وصلت إليه بدقة.",
            en: "Write 'assume the opposite' explicitly and name the exact contradiction reached.",
          },
        },
      },
      {
        title: {
          ar: "برهان كامل مكتوب بعناية",
          en: "A complete, carefully written proof",
        },
        paragraphs: {
          ar: [
            "العبارة: إذا كان n² زوجيًا فـn زوجي. بالنقيض يكفي: إذا كان n فرديًا فـn² فردي. اكتب n=2k+1، فيكون n²=4k²+4k+1=2(2k²+2k)+1، وهو فردي بالتعريف لأنه ضعف عدد زائد واحد. انتهى البرهان.",
            "لاحظ البنية: أعلنا التقنية، وعرّفنا الفردي جبريًا، وحسبنا، وربطنا النتيجة بالتعريف، وختمنا. كل خطوة معللة ولا قفزة مخفية، وهذا ما يجعل البرهان قابلًا للمراجعة كشيفرة نظيفة.",
          ],
          en: [
            "Statement: if n² is even then n is even. By contrapositive it suffices: if n is odd then n² is odd. Write n=2k+1; then n²=4k²+4k+1=2(2k²+2k)+1, odd by definition as twice a number plus one. Done.",
            "Notice the structure: technique announced, oddness defined algebraically, computation, link back to the definition, close. Every step justified, no hidden jump, making the proof reviewable like clean code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for k in range(5):\n    n = 2 * k + 1\n    print(n, n * n, (n * n) % 2)",
          explanation: {
            ar: "مربعات فردية باقيها 1 دائمًا في الأمثلة.",
            en: "Odd squares always leave remainder 1 in examples.",
          },
          expectedOutput: "1 1 1\n3 9 1\n5 25 1\n7 49 1\n9 81 1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الأمثلة ليست برهانًا",
            en: "Warning: examples are not a proof",
          },
          body: {
            ar: "مليون مثال مؤيد لا يثبت كلية؛ برهان واحد عام أو مثال مضاد واحد يحسم.",
            en: "A million supporting examples do not prove a universal; one general proof or one counterexample decides.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض المطلوب إثباته",
          en: "Mistake: assuming what must be proved",
        },
        body: {
          ar: "البرهان الدائري يخفي المطلوب في المقدمات؛ راجع كل خطوة: من أين جاءت؟",
          en: "Circular proof hides the goal in the premises; audit each step: where did it come from?",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: برهان بالعكس",
          en: "Mistake: proving the converse",
        },
        body: {
          ar: "إثبات q → p لا يثبت p → q؛ النقيض وحده البديل المشروع.",
          en: "Proving q → p does not prove p → q; only the contrapositive is a valid substitute.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفزات بلا تعليل",
          en: "Mistake: unjustified jumps",
        },
        body: {
          ar: "«واضح أن» تخفي غالبًا خطوة غير صحيحة؛ علّل أو احذف.",
          en: "'Clearly' often hides a false step; justify it or remove it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: برهان مباشر",
          en: "Exercise: direct proof",
        },
        prompt: {
          ar: "أثبت أن حاصل ضرب عدد فردي في عدد زوجي زوجي، بتعريف جبري لكل منهما.",
          en: "Prove the product of an odd and an even number is even, with algebraic definitions of each.",
        },
        requirements: {
          ar: ["كتابة العددين بصيغة 2a و2b+1.", "ربط الناتج بتعريف الزوجي."],
          en: [
            "Write numbers as 2a and 2b+1.",
            "Link the result to the definition of even.",
          ],
        },
        hint: {
          ar: "2a(2b+1)=2(a(2b+1)).",
          en: "2a(2b+1)=2(a(2b+1)).",
        },
        solution: {
          language: "python",
          code: "for a in range(4):\n    for b in range(4):\n        print((2*a) * (2*b+1) % 2, end=' ')\nprint()",
          explanation: {
            ar: "فحص عددي يرافق البرهان الجبري العام.",
            en: "Numeric check accompanying the general algebraic proof.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: برهان بالتناقض",
          en: "Exercise: proof by contradiction",
        },
        prompt: {
          ar: "أثبت أنه لا يوجد أكبر عدد طبيعي، بفرض وجوده واشتقاق تناقض.",
          en: "Prove there is no largest natural number by assuming one exists and deriving a contradiction.",
        },
        requirements: {
          ar: ["فرض صريح للعكس.", "بناء عدد أكبر من المفترض."],
          en: ["Explicit opposite assumption.", "Construct a larger number."],
        },
        hint: {
          ar: "إذا كان N الأكبر فـN+1 طبيعي وأكبر.",
          en: "If N is largest, N+1 is natural and larger.",
        },
        solution: {
          language: "python",
          code: "N = 10 ** 6\nprint(N + 1 > N)",
          explanation: {
            ar: "مهما كان المرشح، تاليه أكبر منه.",
            en: "Whatever the candidate, its successor is larger.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المباشر: من المقدمة بالتعريفات إلى النتيجة.",
      "النقيض بديل مكافئ قد يكون أسهل.",
      "التناقض: افترض النفي واشتق محالًا.",
      "الكلية الكاذبة يدحضها مثال مضاد واحد.",
      "الأمثلة للإحساس، والبرهان للتعميم.",
    ],
    takeawaysEn: [
      "Direct: from premise by definitions to conclusion.",
      "Contrapositive is an equivalent, sometimes easier, substitute.",
      "Contradiction: assume negation, derive absurdity.",
      "One counterexample refutes a false universal.",
      "Examples give intuition; proof gives generality.",
    ],
    glossary: [
      {
        term: "Proof",
        termAr: "البرهان",
        definition: {
          ar: "حجة معللة الخطوات من مقدمات إلى نتيجة.",
          en: "Step-justified argument from premises to conclusion.",
        },
      },
      {
        term: "Direct proof",
        termAr: "البرهان المباشر",
        definition: {
          ar: "افتراض المقدمة والوصول للنتيجة.",
          en: "Assume premise, reach conclusion.",
        },
      },
      {
        term: "Proof by contradiction",
        termAr: "البرهان بالتناقض",
        definition: {
          ar: "افتراض النفي واشتقاق محال.",
          en: "Assume negation, derive absurdity.",
        },
      },
      {
        term: "Counterexample",
        termAr: "المثال المضاد",
        definition: {
          ar: "شاهد واحد يدحض عبارة كلية.",
          en: "One witness refuting a universal.",
        },
      },
      {
        term: "Theorem",
        termAr: "المبرهنة",
        definition: {
          ar: "عبارة مهمة مثبتة ببرهان.",
          en: "An important statement established by proof.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(all((2*a + 2*b) % 2 == 0 for a in range(5) for b in range(5)))",
    quiz: [
      {
        questionAr: "لإثبات «إذا كان n³ فرديًا فـn فردي» الأنسب غالبًا؟",
        questionEn: "To prove 'if n³ is odd then n is odd', usually best?",
        optionsAr: [
          "مثال مضاد",
          "فحص أعداد كثيرة",
          "النقيض: n زوجي يعني n³ زوجي",
          "إثبات العكس",
        ],
        optionsEn: [
          "Counterexample",
          "Checking many numbers",
          "Contrapositive: n even implies n³ even",
          "Proving the converse",
        ],
        answer: 2,
        explanationAr: "نفي النتيجة معلومة ملموسة تقود مباشرة.",
        explanationEn: "Negated conclusion is concrete and leads directly.",
      },
      {
        questionAr: "برهان بالتناقض يبدأ بـ؟",
        questionEn: "Proof by contradiction begins by?",
        optionsAr: [
          "افتراض المطلوب نفسه",
          "عرض مثال مؤيد",
          "كتابة النقيض",
          "افتراض نفي المطلوب إثباته",
        ],
        optionsEn: [
          "Assuming the goal itself",
          "Showing a supporting example",
          "Writing the contrapositive",
          "Assuming the negation of the goal",
        ],
        answer: 3,
        explanationAr: "من النفي نشتق محالًا فيسقط النفي.",
        explanationEn: "From the negation we derive absurdity, so it falls.",
      },
      {
        questionAr: "عبارة «كل عدد أولي فردي» تُدحض بـ؟",
        questionEn: "'Every prime is odd' is refuted by?",
        optionsAr: [
          "المثال المضاد 2",
          "برهان مباشر",
          "نقيضها",
          "فحص أوليات كثيرة",
        ],
        optionsEn: [
          "The counterexample 2",
          "A direct proof",
          "Its contrapositive",
          "Checking many primes",
        ],
        answer: 0,
        explanationAr: "2 أولي وزوجي، شاهد واحد يكفي.",
        explanationEn: "2 is prime and even; one witness suffices.",
      },
      {
        questionAr: "فحصتَ مليون حالة مؤيدة لعبارة كلية. موقفها؟",
        questionEn:
          "You checked a million supporting cases of a universal. Its status?",
        optionsAr: [
          "مثبتة بالتجربة",
          "غير مثبتة بعد؛ تحتاج برهانًا عامًا",
          "كاذبة حتمًا",
          "تحصيل حاصل",
        ],
        optionsEn: [
          "Proved by experiment",
          "Still unproved; needs a general proof",
          "Certainly false",
          "A tautology",
        ],
        answer: 1,
        explanationAr: "الأمثلة لا تغطي مجالًا لا نهائيًا.",
        explanationEn: "Examples cannot cover an infinite domain.",
      },
    ],
  },
];
