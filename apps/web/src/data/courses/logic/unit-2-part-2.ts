import type { CourseLesson } from "@/data/course-types";

export const logicUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "proof-methods",
    titleAr: "طرق البرهان: مباشر وعكس نقيض وتناقض وحالات (Proof Methods)",
    titleEn: "Proof Methods: Direct, Contrapositive, Contradiction, Cases",
    summaryAr:
      "أربع طرق برهان رئيسية تختار بحسب بنية دعوى: مباشر من فرض لنتيجة، وعكس نقيض، وتناقض بافتراض نفي، وحالات شاملة. ستبرهن نتائج عددية حقيقية.",
    summaryEn:
      "Four main proof methods chosen by claim structure: direct from hypothesis to conclusion, contrapositive, contradiction by assuming negation, and exhaustive cases. You will prove real number results.",
    duration: "100 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["قواعد استدلال ومكممات ونفيها من الدروس السابقة."],
    prerequisitesEn: [
      "Inference rules, quantifiers, and their negation from previous lessons.",
    ],
    objectivesAr: [
      "اختيار طريقة برهان بحسب بنية دعوى.",
      "كتابة برهان مباشر بتعريفات وخطوات مبررة.",
      "برهان بعكس نقيض حين نفي أسهل تناولًا.",
      "برهان بتناقض بافتراض نفي واشتقاق استحالة.",
      "برهان بحالات شاملة بلا فجوة.",
    ],
    objectivesEn: [
      "Choose a proof method by claim structure.",
      "Write a direct proof with definitions and justified steps.",
      "Prove by contrapositive when negation is easier to handle.",
      "Prove by contradiction assuming negation and deriving impossibility.",
      "Prove by exhaustive cases without gaps.",
    ],
    explanationAr: [
      "برهان مباشر (Direct Proof) لدعوى P→Q يفترض P ويشتق Q بتعريفات وقواعد: زوجي زائد زوجي زوجي بتعريف 2a و2b مجموعهما 2(a+b). وضوح تعريفات أول خطوة؛ كثير براهين عالقة تعريف غير مفتوح.",
      "عكس نقيض يبرهن ¬Q→¬P مكافئ الأصل حين نفي نتيجة يعطي بنية أسهل: إن لم يكن n² زوجيًا فـn فردي أصعب مباشرة، وعكسه إن n فردي فمربعه فردي حساب مباشر. تناقض (Contradiction) يفترض نفي دعوى ويشتق استحالة: جذر 2 غير نسبي كلاسيكي بزوجية متناقضة.",
      "حالات (Cases) تقسم مجالًا شاملًا: عدد صحيح زوجي أو فردي، إشارة موجبة أو سالبة أو صفر، وبرهان كل حالة. فجوة حالة واحدة تهدم برهانًا كاملًا، فشمول تقسيم يثبت أولًا.",
    ],
    explanationEn: [
      "A direct proof of P→Q assumes P and derives Q by definitions and rules: even plus even is even by definitions 2a and 2b summing to 2(a+b). Unfolding definitions is the first step; many stuck proofs are unopened definitions.",
      "Contrapositive proves ¬Q→¬P equivalent to the original when negated conclusion gives easier structure: if n² is not even then n is odd is hard directly; its contrapositive, if n odd then n² odd, is direct computation. Contradiction assumes a claim's negation and derives impossibility: sqrt(2) irrational classically by contradictory evenness.",
      "Cases split an exhaustive domain: an integer even or odd; sign positive, negative, or zero; prove each case. One missing case destroys a whole proof, so exhaustiveness is established first.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) جرّب قيمًا عددية للتحقق حدسيًا أولًا. (2) كل مجموع زوجيين زوجي في عينات. (3) برهان عام بتعريف زوجي لا بعينات وحدها.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Try numeric values for intuition first. (2) Every even-plus-even sum is even in samples. (3) General proof by even definition, not samples alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for a in range(5):\n    for b in range(5):\n        assert (2 * a + 2 * b) % 2 == 0\nprint('even + even = even, checked on samples; proof: 2a+2b=2(a+b)')",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "even + even = even, checked on samples; proof: 2a+2b=2(a+b)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "مباشر بفتح تعريفات",
          en: "Direct by unfolding definitions",
        },
        paragraphs: {
          ar: [
            "دعوى: حاصل ضرب عددين فرديين فردي. افتح تعريف فردي 2a+1 و2b+1، اضرب: 4ab+2a+2b+1 = 2(2ab+a+b)+1 صورة فردي. كل خطوة جبر مبرر وتعريف مفتوح ومغلق بنتيجة.",
            "كتابة برهان: افترض، عرّف، اشتق، اختم بصيغة دعوى. قارئ يجب ألا يخمن خطوة.",
          ],
          en: [
            "Claim: product of two odd numbers is odd. Unfold odd definition 2a+1 and 2b+1, multiply: 4ab+2a+2b+1 = 2(2ab+a+b)+1, odd form. Every step justified algebra, definitions opened and closed with the claim.",
            "Proof writing: assume, define, derive, conclude in the claim's form. A reader should never guess a step.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for a in range(5):\n    for b in range(5):\n        assert ((2*a+1) * (2*b+1)) % 2 == 1\nprint('odd*odd=odd samples pass; algebra proves all')",
          explanation: {
            ar: "عينات تؤكد حدسًا وجبر يبرهن عمومًا.",
            en: "Samples confirm intuition; algebra proves generally.",
          },
          expectedOutput: "odd*odd=odd samples pass; algebra proves all",
        },
      },
      {
        title: {
          ar: "عكس نقيض وتناقض",
          en: "Contrapositive and contradiction",
        },
        paragraphs: {
          ar: [
            "إن n² زوجي فـn زوجي: عكس نقيض إن n فردي فـn² فردي برهان مباشر سابق. اختيار طريقة ببنية نفي أسهل تناولًا مهارة برهان ناضجة لا حفظ قالب.",
            "جذر 2 غير نسبي: افترض كسرًا مختصرًا p/q مربعه 2، فـp زوجي ثم q زوجي يناقض اختصارًا. تناقض يهدم افتراض نفي فيثبت دعوى، قوي حين دعوى نفي بلا بنية مباشرة.",
          ],
          en: [
            "If n² even then n even: contrapositive, if n odd then n² odd, is the previous direct proof. Choosing method by easier negation structure is mature proof skill, not template memorization.",
            "Sqrt(2) irrational: assume reduced fraction p/q squaring to 2; then p even and then q even, contradicting reducedness. Contradiction destroys the negated assumption, proving the claim—powerful when the claim is a negation without direct structure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nprint('sqrt2 approx', math.sqrt(2))\nprint('no reduced fraction squares to 2: contradiction proof')",
          explanation: {
            ar: "تقريب عددي لا يبرهن لانسبية؛ تناقض زوجية يبرهنها.",
            en: "Numeric approximation does not prove irrationality; evenness contradiction does.",
          },
          expectedOutput:
            "sqrt2 approx 1.4142135623730951\nno reduced fraction squares to 2: contradiction proof",
        },
        table: {
          title: {
            ar: "قرار: أي طريقة برهان؟",
            en: "Decision: which proof method?",
          },
          headers: {
            ar: ["بنية دعوى", "الطريقة", "إشارة اختيار"],
            en: ["Claim structure", "Method", "Choosing signal"],
          },
          rows: [
            {
              cellsAr: [
                "فرض يعطي بنية حسابية",
                "مباشر",
                "تعريفات تفتح وتشتق نتيجة",
              ],
              cellsEn: [
                "Hypothesis gives computational structure",
                "Direct",
                "Definitions unfold and derive conclusion",
              ],
            },
            {
              cellsAr: [
                "نفي نتيجة أسهل بنية",
                "عكس نقيض",
                "فردي أسهل من غير زوجي",
              ],
              cellsEn: [
                "Negated conclusion easier structure",
                "Contrapositive",
                "Odd easier than not-even",
              ],
            },
            {
              cellsAr: [
                "دعوى نفي أو استحالة",
                "تناقض",
                "افتراض عكس يولد استحالة",
              ],
              cellsEn: [
                "Negation or impossibility claim",
                "Contradiction",
                "Opposite assumption generates impossibility",
              ],
            },
            {
              cellsAr: [
                "مجال ينقسم طبيعيًا",
                "حالات",
                "زوجي/فردي أو إشارة شاملة",
              ],
              cellsEn: [
                "Domain splits naturally",
                "Cases",
                "Even/odd or exhaustive sign",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حالات شاملة بلا فجوة",
          en: "Exhaustive cases without gaps",
        },
        paragraphs: {
          ar: [
            "مربع أي عدد صحيح لا يقل عن نفسه؟ حالات: n≤0 مربع غير سالب أكبر، n=1 مساواة، n≥2 ضرب أكبر. تقسيم شامل وكل حالة برهان قصير. حالات إشارة وقيمة مطلقة وباقي قسمة أدوات عددية متكررة.",
            "حالات كثيرة جدًا علامة تعميم مفقود؛ ابحث بنية توحدها قبل تعداد مرهق.",
          ],
          en: [
            "Square of any integer at least itself? Cases: n≤0 square nonnegative and larger; n=1 equality; n≥2 multiplication larger. Exhaustive split, each case a short proof. Sign, absolute value, and division remainder cases are recurring number tools.",
            "Too many cases signal a missing generalization; seek unifying structure before exhausting enumeration.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for n in range(-5, 10):\n    assert n * n >= n\nprint('samples pass; cases n<=0, n=1, n>=2 prove all integers')",
          explanation: {
            ar: "عينات وحالات شاملة تبرهن كل الأعداد الصحيحة.",
            en: "Samples plus exhaustive cases prove all integers.",
          },
          expectedOutput:
            "samples pass; cases n<=0, n=1, n>=2 prove all integers",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أمثلة لا تبرهن عمومًا",
            en: "Note: examples do not prove generality",
          },
          body: {
            ar: "عينات تؤكد حدسًا وتصيد خطأ، وبرهان يغطي كل حالات مجال بلا استثناء.",
            en: "Samples confirm intuition and catch error; proof covers every domain case without exception.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: برهان بمثال واحد",
          en: "Pitfall: proof by one example",
        },
        body: {
          ar: "دعوى كلية تحتاج تغطية مجال كامل لا شاهدًا واحدًا.",
          en: "A universal claim needs whole-domain coverage, not one witness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض نتيجة في برهانها",
          en: "Pitfall: assuming conclusion in its proof",
        },
        body: {
          ar: "دور منطقي يخفي فجوة بخطوات تبدو مقنعة.",
          en: "Circular reasoning hides a gap in persuasive-looking steps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة ناقصة في تقسيم",
          en: "Pitfall: missing case in a split",
        },
        body: {
          ar: "فجوة واحدة تهدم برهان حالات كاملًا.",
          en: "One gap destroys a whole case proof.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: برهان مباشر مكتوب",
          en: "Exercise 1: written direct proof",
        },
        prompt: {
          ar: "اكتب برهانًا مباشرًا: مجموع عددين فرديين زوجي، بتعريفات وخطوات مبررة وتحقق عينات.",
          en: "Write a direct proof: sum of two odd numbers is even, with definitions, justified steps, and sample check.",
        },
        requirements: {
          ar: ["فتح تعريف فردي وزوجي.", "ختم بصيغة دعوى."],
          en: ["Unfold odd and even definitions.", "Conclude in claim form."],
        },
        solution: {
          language: "python",
          code: "for a in range(5):\n    for b in range(5):\n        assert ((2*a+1) + (2*b+1)) % 2 == 0\nprint('(2a+1)+(2b+1)=2(a+b+1), even by definition')",
          explanation: {
            ar: "جبر تعريفات يبرهن عمومًا وعينات تؤكد حدسًا.",
            en: "Definition algebra proves generally; samples confirm intuition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختر طريقة وبرر",
          en: "Exercise 2: choose method and justify",
        },
        prompt: {
          ar: "اختر طريقة برهان لدعاوى: مربع فردي فردي، لا أكبر عدد طبيعي، كل صحيح زوجي أو فردي أثره، مع تعليل بنية.",
          en: "Choose proof methods for: odd square is odd; no largest natural; every integer's parity effect, justifying by structure.",
        },
        requirements: {
          ar: ["طريقة لكل دعوى بتعليل.", "إشارة بنية حاسمة لكل اختيار."],
          en: [
            "Method per claim with justification.",
            "Decisive structure signal per choice.",
          ],
        },
        solution: {
          language: "python",
          code: "print('odd square: direct by definition')\nprint('no largest natural: contradiction, assume largest then +1')\nprint('parity effect: exhaustive even/odd cases')",
          explanation: {
            ar: "بنية دعوى تختار طريقة قبل كتابة خطوات.",
            en: "Claim structure chooses method before writing steps.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مباشر يفتح تعريفات ويشتق نتيجة من فرض.",
      "عكس نقيض حين نفي نتيجة أسهل بنية.",
      "تناقض يفترض نفيًا ويشتق استحالة.",
      "حالات شاملة بلا فجوة أو لا برهان.",
    ],
    takeawaysEn: [
      "Direct unfolds definitions and derives conclusion from hypothesis.",
      "Contrapositive when negated conclusion has easier structure.",
      "Contradiction assumes negation and derives impossibility.",
      "Exhaustive cases without gaps, or no proof.",
    ],
    glossary: [
      {
        term: "Direct Proof",
        termAr: "برهان مباشر",
        definition: {
          ar: "اشتقاق نتيجة من فرض بتعريفات وقواعد.",
          en: "Deriving conclusion from hypothesis by definitions and rules.",
        },
      },
      {
        term: "Proof by Contradiction",
        termAr: "برهان بالتناقض",
        definition: {
          ar: "افتراض نفي دعوى واشتقاق استحالة.",
          en: "Assuming claim negation and deriving impossibility.",
        },
      },
      {
        term: "Proof by Cases",
        termAr: "برهان بالحالات",
        definition: {
          ar: "تقسيم مجال شامل وبرهان كل حالة.",
          en: "Splitting exhaustive domain and proving each case.",
        },
      },
      {
        term: "Contrapositive Proof",
        termAr: "برهان عكس نقيض",
        definition: {
          ar: "برهان ¬Q→¬P مكافئ P→Q.",
          en: "Proving ¬Q→¬P equivalent to P→Q.",
        },
      },
      {
        term: "Circular Reasoning",
        termAr: "استدلال دائري",
        definition: {
          ar: "افتراض نتيجة ضمن خطوات برهانها.",
          en: "Assuming conclusion within its own proof steps.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "for a in range(5):\n    for b in range(5):\n        assert (2 * a + 2 * b) % 2 == 0\nprint('even + even = even, checked on samples; proof: 2a+2b=2(a+b)')",
    quiz: [
      {
        questionAr: "دعوى لانسبية جذر 2 طريقتها الكلاسيكية؟",
        questionEn: "Classic sqrt(2) irrationality method?",
        optionsAr: [
          "مثال عددي واحد",
          "تناقض بافتراض كسر مختصر",
          "حالات إشارة فقط",
          "جدول حقيقة",
        ],
        optionsEn: [
          "One numeric example",
          "Contradiction assuming a reduced fraction",
          "Sign cases only",
          "Truth table",
        ],
        answer: 1,
        explanationAr: "زوجية متناقضة تهدم افتراض نسبية.",
        explanationEn:
          "Contradictory evenness destroys rationality assumption.",
      },
      {
        questionAr: "برهان حالات يهدمه؟",
        questionEn: "Case proof is destroyed by?",
        optionsAr: [
          "حالات مرتبة",
          "تعريفات واضحة",
          "حالة مجال ناقصة غير مبرهنة",
          "ختم صريح",
        ],
        optionsEn: [
          "Ordered cases",
          "Clear definitions",
          "A missing unproven domain case",
          "Explicit conclusion",
        ],
        answer: 2,
        explanationAr: "شمول تقسيم شرط صحة أساسي.",
        explanationEn: "Split exhaustiveness is a core validity condition.",
      },
      {
        questionAr: "عكس نقيض يختار حين؟",
        questionEn: "Contrapositive is chosen when?",
        optionsAr: [
          "دعوى بلا شرط",
          "مجال فارغ فقط",
          "نتيجة صادقة دائمًا",
          "نفي نتيجة يعطي بنية أسهل تناولًا",
        ],
        optionsEn: [
          "Claim without implication",
          "Empty domain only",
          "Conclusion always true",
          "Negated conclusion gives easier structure to handle",
        ],
        answer: 3,
        explanationAr: "مكافئ أصل ببنية برهان ألطف.",
        explanationEn:
          "Equivalent to original with friendlier proof structure.",
      },
      {
        questionAr: "عينات عددية ناجحة تعني؟",
        questionEn: "Successful numeric samples mean?",
        optionsAr: [
          "حدس مؤكد لا برهان عموم",
          "برهانًا كاملًا",
          "استحالة خطأ",
          "إلغاء تعريفات",
        ],
        optionsEn: [
          "Confirmed intuition, not general proof",
          "Complete proof",
          "Error impossible",
          "Definitions cancelled",
        ],
        answer: 0,
        explanationAr: "برهان يغطي كل مجال بلا استثناء.",
        explanationEn: "Proof covers whole domain without exception.",
      },
    ],
  },
  {
    slug: "mathematical-induction",
    titleAr: "الاستقراء الرياضي: ضعيف وقوي وبنيوي (Mathematical Induction)",
    titleEn: "Mathematical Induction: Weak, Strong, and Structural",
    summaryAr:
      "برهان لا نهائي بخطوتين: قاعدة وانتقال، كدومينو يسقط كله. ستبرهن صيغ مجموع وقابلية قسمة وصحة خوارزميات عودية باستقراء ضعيف وقوي وبنيوي.",
    summaryEn:
      "Infinite proof in two steps: base and step, like falling dominoes. You will prove sum formulas, divisibility, and recursive algorithm correctness by weak, strong, and structural induction.",
    duration: "100 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["طرق برهان ومكممات من الدروس السابقة."],
    prerequisitesEn: ["Proof methods and quantifiers from previous lessons."],
    objectivesAr: [
      "بناء استقراء ضعيف بقاعدة وفرض وانتقال.",
      "التمييز بين استقراء رياضي وتجريبي.",
      "استخدام استقراء قوي حين يحتاج تاريخًا كاملًا.",
      "برهان صحة خوارزمية عودية بثابت حلقة.",
      "تطبيق استقراء بنيوي على أشجار وقوائم.",
    ],
    objectivesEn: [
      "Build weak induction with base, hypothesis, and step.",
      "Distinguish mathematical from empirical induction.",
      "Use strong induction when full history is needed.",
      "Prove recursive algorithm correctness by loop invariant.",
      "Apply structural induction to trees and lists.",
    ],
    explanationAr: [
      "استقراء رياضي (Mathematical Induction) برهان دعوى P(n) لكل طبيعي n: قاعدة P(0) أو P(1)، وانتقال P(k)→P(k+1) لأي k. دومينو: أول يسقط وكل ساقط يسقط تاليه فيسقط الكل، بلا فحص لا نهائي. فرض استقراء P(k) افتراض مؤقت لاشتقاق تالٍ لا دعوى مبرهنة وحدها.",
      "قوي (Strong Induction) يفترض P حتى k كلها لاشتقاق P(k+1)، لازم حين خطوة تحتاج تاريخًا كتحليل عدد لعوامل أولية أو عودية فيبوناتشي. بنيوي (Structural) يعمم على بنى معرفة عوديًا: قائمة فارغة أو رأس وذيل، شجرة ورقة أو عقدة وفروع، برهان كل مكوّن أصغر.",
      "استقراء تجريبي ملاحظة نمط من أمثلة يخمن ولا يبرهن؛ رياضي استنتاج كامل بقاعدة وانتقال. خلطهما مصدر يقين زائف بأنماط تنكسر متأخرًا.",
    ],
    explanationEn: [
      "Mathematical induction proves P(n) for all naturals n: base P(0) or P(1), and step P(k)→P(k+1) for any k. Dominoes: first falls and each falling topples the next, so all fall without infinite checking. Induction hypothesis P(k) is a temporary assumption to derive the next, not a standalone proven claim.",
      "Strong induction assumes all P up to k to derive P(k+1), needed when a step needs history like prime factorization or Fibonacci recursion. Structural induction generalizes to recursively defined structures: list empty or head and tail, tree leaf or node and branches, proving each smaller component.",
      "Empirical induction observes pattern from examples, guessing without proving; mathematical induction is complete deduction by base and step. Confusing them sources false certainty in patterns breaking late.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) صيغة مجموع أول n عددًا طبيعيًا. (2) تحقق عينات من 1 إلى 7 حدسيًا. (3) كل عينة تطابق صيغة مغلقة. (4) استقراء بقاعدة وانتقال يبرهن كل n لا عينات فقط.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Sum formula for first n naturals. (2) Check samples 1 to 7 intuitively. (3) Each sample matches the closed formula. (4) Induction by base and step proves all n, not samples only.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def sum_to(n):\n    return n * (n + 1) // 2\nfor n in range(1, 8):\n    assert sum(range(1, n + 1)) == sum_to(n)\nprint('formula holds on samples; induction proves all n')",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "formula holds on samples; induction proves all n",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة وفرض وانتقال بصيغة مجموع",
          en: "Base, hypothesis, step in a sum formula",
        },
        paragraphs: {
          ar: [
            "دعوى مجموع 1..n يساوي n(n+1)/2. قاعدة n=1: طرفان 1. افترض صحة عند k، أضف k+1 للطرفين: k(k+1)/2+(k+1)=(k+1)(k+2)/2 صيغة عند k+1. انتقال مكتمل فيسقط دومينو كله.",
            "خطأ شائع: إثبات انتقال بافتراض نتيجة عند k+1 نفسها دوريًا. فرض عند k فقط واشتقاق تالٍ بلا لمس نتيجته.",
          ],
          en: [
            "Claim sum 1..n equals n(n+1)/2. Base n=1: both sides 1. Assume true at k, add k+1 to both sides: k(k+1)/2+(k+1)=(k+1)(k+2)/2, the formula at k+1. Step complete, all dominoes fall.",
            "Common error: proving the step by assuming the result at k+1 itself circularly. Hypothesis at k only, deriving next without touching its result.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "k = 5\nlhs = k * (k + 1) // 2 + (k + 1)\nrhs = (k + 1) * (k + 2) // 2\nprint(lhs, rhs, lhs == rhs)",
          explanation: {
            ar: "خطوة انتقال جبرية عند قيمة توضيحية.",
            en: "Algebraic induction step at an illustrative value.",
          },
          expectedOutput: "21 21 True",
        },
      },
      {
        title: {
          ar: "قوي وبنيوي وصحة عودية",
          en: "Strong, structural, and recursive correctness",
        },
        paragraphs: {
          ar: [
            "كل عدد أكبر من 1 له عامل أولي: إن أوليًا تم، وإن مركبًا عاملاه أصغر منه ففرض قوي يعطي عاملًا أوليًا لكل منهما. ضعيف بفرض سابق مباشر فقط لا يكفي لأن عاملًا قد يبعد كثيرًا.",
            "صحة عودية مضروب أو بحث ثنائي استقراء على حجم مدخل: قاعدة أصغر وانتقال يفترض صحة استدعاءات أصغر. ثابت حلقة (Loop Invariant) استقراء مقنع لبرامج تكرارية: يصدق قبل حلقة ويحفظ كل دورة ويعطي نتيجة عند خروج.",
          ],
          en: [
            "Every number above 1 has a prime factor: if prime done; if composite its factors are smaller, so strong hypothesis gives each a prime factor. Weak induction with only immediate predecessor is insufficient because a factor may be far smaller.",
            "Recursive factorial or binary-search correctness is induction on input size: smallest base and step assuming smaller calls correct. A loop invariant is disguised induction for iterative programs: true before loop, preserved each iteration, yielding result at exit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def factorial(n):\n    return 1 if n == 0 else n * factorial(n - 1)\nprint([factorial(n) for n in range(6)])",
          explanation: {
            ar: "عودية مضروب قاعدتها صفر وانتقالها استدعاء أصغر.",
            en: "Factorial recursion: zero base, smaller-call step.",
          },
          expectedOutput: "[1, 1, 2, 6, 24, 120]",
        },
        table: {
          title: {
            ar: "قرار: أي استقراء؟",
            en: "Decision: which induction?",
          },
          headers: {
            ar: ["بنية دعوى", "النوع", "إشارة"],
            en: ["Claim structure", "Type", "Signal"],
          },
          rows: [
            {
              cellsAr: ["انتقال من سابق مباشر", "ضعيف", "صيغ مجموع متتالية"],
              cellsEn: [
                "Step from immediate predecessor",
                "Weak",
                "Sequential sum formulas",
              ],
            },
            {
              cellsAr: [
                "خطوة تحتاج تاريخًا كاملًا",
                "قوي",
                "عوامل أولية وعودية متفرعة",
              ],
              cellsEn: [
                "Step needs full history",
                "Strong",
                "Prime factors and branching recursion",
              ],
            },
            {
              cellsAr: ["بنية معرفة عوديًا", "بنيوي", "قوائم وأشجار وتعبيرات"],
              cellsEn: [
                "Recursively defined structure",
                "Structural",
                "Lists, trees, expressions",
              ],
            },
            {
              cellsAr: [
                "حلقة تكرارية",
                "ثابت حلقة",
                "يصدق قبل ويحفظ ويختم بنتيجة",
              ],
              cellsEn: [
                "Iterative loop",
                "Loop invariant",
                "True before, preserved, concludes at exit",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استقراء تجريبي يخدع",
          en: "Empirical induction deceives",
        },
        paragraphs: {
          ar: [
            "نمط يصدق ألف مثال وينكسر عند مليون، كصيغ أولية تخدع طويلًا. ملاحظة تولد تخمينًا وبرهان استقرائي أو غيره يحسمه. علم تجريبي يعمم بحذر احتمالي، ورياضيات تطلب يقينًا استنتاجيًا كاملًا.",
            "في اختبار برامج، عينات ناجحة ثقة لا برهان صحة؛ ثابت واستقراء وتحقق رسمي مستويات يقين أعلى لمواصفات حرجة.",
          ],
          en: [
            "A pattern can hold for a thousand examples and break at a million, like prime formulas deceiving long. Observation generates conjecture; inductive or other proof settles it. Empirical science generalizes with probabilistic caution; mathematics demands complete deductive certainty.",
            "In program testing, passing samples are confidence, not correctness proof; invariants, induction, and formal verification are higher certainty levels for critical specifications.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def f(n):\n    return n * n + n + 41\ndef is_prime(x):\n    return all(x % d for d in range(2, int(x ** 0.5) + 1))\nprint([is_prime(f(n)) for n in range(10)])\nprint('n=40 gives', f(40), 'divisible by 41')",
          explanation: {
            ar: "صيغة أولية تخدع أمثلة كثيرة وتنكسر متأخرًا.",
            en: "A prime formula deceiving many examples and breaking late.",
          },
          expectedOutput:
            "[True, True, True, True, True, True, True, True, True, True]\nn=40 gives 1681 divisible by 41",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فرض استقراء ليس نتيجة مبرهنة",
            en: "Note: induction hypothesis is not a proven result",
          },
          body: {
            ar: "افتراض مؤقت عند k لاشتقاق k+1، وقاعدة وانتقال معًا يبرهنان الكل.",
            en: "Temporary assumption at k to derive k+1; base and step together prove all.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتقال بلا قاعدة",
          en: "Pitfall: step without base",
        },
        body: {
          ar: "دومينو ينتقل ولا يبدأ فلا يسقط شيء.",
          en: "Dominoes transition but never start, nothing falls.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض نتيجة انتقال",
          en: "Pitfall: assuming step result",
        },
        body: {
          ar: "دور منطقي يفترض P(k+1) لإثباتها.",
          en: "Circularity assuming P(k+1) to prove it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نمط أمثلة برهانًا",
          en: "Pitfall: example pattern as proof",
        },
        body: {
          ar: "استقراء تجريبي تخمين لا يقين رياضي.",
          en: "Empirical induction is conjecture, not mathematical certainty.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صيغة مجموع فرديات",
          en: "Exercise 1: odd-sum formula",
        },
        prompt: {
          ar: "برهن باستقراء أن مجموع أول n فرديات يساوي n²، بكتابة قاعدة وفرض وانتقال وتحقق عينات.",
          en: "Prove by induction that sum of first n odds equals n², writing base, hypothesis, step, and sample check.",
        },
        requirements: {
          ar: ["انتقال جبري صريح.", "عينات مؤكدة لا بديلة عن برهان."],
          en: [
            "Explicit algebraic step.",
            "Confirming samples, not proof substitute.",
          ],
        },
        solution: {
          language: "python",
          code: "for n in range(1, 8):\n    assert sum(2 * i - 1 for i in range(1, n + 1)) == n * n\nprint('samples pass; step: k^2 + (2k+1) = (k+1)^2')",
          explanation: {
            ar: "انتقال يضيف فرديًا تاليًا لمربع فيعطي مربعًا تاليًا.",
            en: "Step adds next odd to a square giving next square.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ثابت حلقة",
          en: "Exercise 2: loop invariant",
        },
        prompt: {
          ar: "حدد ثابت حلقة جمع مصفوفة وبرهن حفظه وختمه بنتيجة صحيحة.",
          en: "State an array-sum loop invariant and prove preservation and correct conclusion.",
        },
        requirements: {
          ar: ["ثابت قبل كل دورة بصيغة دقيقة.", "خروج يعطي مجموعًا كاملًا."],
          en: [
            "Precise invariant before each iteration.",
            "Exit yields full sum.",
          ],
        },
        solution: {
          language: "python",
          code: "data = [3, 1, 4, 1, 5]\ntotal = 0\nfor i, x in enumerate(data):\n    assert total == sum(data[:i])\n    total += x\nprint('invariant held, total', total)",
          explanation: {
            ar: "ثابت مجموع عناصر معالجة يصدق كل دورة.",
            en: "Processed-elements sum invariant holds every iteration.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استقراء قاعدة وانتقال دومينو لا نهائي.",
      "قوي لتاريخ كامل وبنيوي لبنى عودية.",
      "ثابت حلقة استقراء برامج تكرارية.",
      "أمثلة تخمن واستقراء رياضي يبرهن.",
    ],
    takeawaysEn: [
      "Induction is base and step, infinite dominoes.",
      "Strong for full history, structural for recursive structures.",
      "Loop invariant is iterative-program induction.",
      "Examples conjecture; mathematical induction proves.",
    ],
    glossary: [
      {
        term: "Mathematical Induction",
        termAr: "استقراء رياضي",
        definition: {
          ar: "برهان قاعدة وانتقال لكل طبيعي.",
          en: "Base-and-step proof for all naturals.",
        },
      },
      {
        term: "Induction Hypothesis",
        termAr: "فرض استقراء",
        definition: {
          ar: "افتراض مؤقت دعوى عند k لاشتقاق تالٍ.",
          en: "Temporary assumption of claim at k to derive next.",
        },
      },
      {
        term: "Strong Induction",
        termAr: "استقراء قوي",
        definition: {
          ar: "افتراض دعوى حتى k كلها لاشتقاق تالٍ.",
          en: "Assuming claim up to all k to derive next.",
        },
      },
      {
        term: "Structural Induction",
        termAr: "استقراء بنيوي",
        definition: {
          ar: "برهان على بنى معرفة عوديًا بمكونات أصغر.",
          en: "Proof over recursively defined structures by smaller components.",
        },
      },
      {
        term: "Loop Invariant",
        termAr: "ثابت حلقة",
        definition: {
          ar: "خاصية تصدق قبل حلقة وتحفظ كل دورة.",
          en: "Property true before loop and preserved each iteration.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def sum_to(n):\n    return n * (n + 1) // 2\nfor n in range(1, 8):\n    assert sum(range(1, n + 1)) == sum_to(n)\nprint('formula holds on samples; induction proves all n')",
    quiz: [
      {
        questionAr: "استقراء يحتاج أساسًا؟",
        questionEn: "Induction fundamentally needs?",
        optionsAr: [
          "أمثلة كثيرة فقط",
          "انتقالًا بلا بداية",
          "قاعدة وانتقالًا معًا",
          "قاعدة بلا انتقال",
        ],
        optionsEn: [
          "Many examples only",
          "Step without start",
          "Base and step together",
          "Base without step",
        ],
        answer: 2,
        explanationAr: "دومينو يبدأ وينتقل فيسقط كله.",
        explanationEn: "Dominoes start and transition, all fall.",
      },
      {
        questionAr: "استقراء قوي يفترض؟",
        questionEn: "Strong induction assumes?",
        optionsAr: [
          "دعوى عند k+1 نفسها",
          "لا شيء",
          "قاعدة فقط",
          "دعوى لكل قيم حتى k",
        ],
        optionsEn: [
          "Claim at k+1 itself",
          "Nothing",
          "Base only",
          "Claim for all values up to k",
        ],
        answer: 3,
        explanationAr: "تاريخ كامل لخطوة تحتاجه.",
        explanationEn: "Full history for a step needing it.",
      },
      {
        questionAr: "ثابت حلقة يفيد في؟",
        questionEn: "Loop invariant serves?",
        optionsAr: [
          "برهان صحة برنامج تكراري باستقراء مقنع",
          "تسريع شاشة",
          "حذف حلقة",
          "زيادة ذاكرة",
        ],
        optionsEn: [
          "Proving iterative program correctness by disguised induction",
          "Speeding screen",
          "Deleting loop",
          "Adding memory",
        ],
        answer: 0,
        explanationAr: "يصدق قبل ويحفظ ويختم بنتيجة.",
        explanationEn: "True before, preserved, concludes with result.",
      },
      {
        questionAr: "نمط ألف مثال ناجح يعني؟",
        questionEn: "Pattern of a thousand successful examples means?",
        optionsAr: [
          "يقينًا رياضيًا كاملًا",
          "تخمين قوي لا برهان عموم",
          "استحالة كسر لاحق",
          "إلغاء قاعدة",
        ],
        optionsEn: [
          "Complete mathematical certainty",
          "Strong conjecture, not general proof",
          "Later break impossible",
          "Base cancelled",
        ],
        answer: 1,
        explanationAr: "أنماط تنكسر متأخرًا بلا برهان.",
        explanationEn: "Patterns break late without proof.",
      },
    ],
  },
  {
    slug: "natural-deduction-formal-proof",
    titleAr:
      "الاستنتاج الطبيعي والبرهان الصوري ومشروع الوحدة (Natural Deduction)",
    titleEn: "Natural Deduction, Formal Proof, and Unit Project",
    summaryAr:
      "برهان كحساب قواعد إدخال وإزالة لكل رابط، وافتراضات مؤقتة تُفرَّغ. مشروع الوحدة: مدقق براهين صوري مصغر يتحقق خطوة خطوة.",
    summaryEn:
      "Proof as a calculus of introduction and elimination rules per connective, with temporary assumptions discharged. Unit project: a miniature formal proof checker verifying step by step.",
    duration: "100 دقيقة",
    source: "https://forallx.openlogicproject.org/",
    prerequisitesAr: ["قواعد استدلال وطرق برهان واستقراء من دروس الوحدة."],
    prerequisitesEn: [
      "Inference rules, proof methods, and induction from this unit.",
    ],
    objectivesAr: [
      "تطبيق قواعد إدخال وإزالة روابط أساسية.",
      "بناء برهان بافتراض مؤقت وتفريغه شرطًا.",
      "التمييز بين اشتقاق صوري وصدق دلالي.",
      "كتابة برهان كامل مرقم قابل تدقيق آلي.",
      "بناء مدقق براهين مصغر لمشروع الوحدة.",
    ],
    objectivesEn: [
      "Apply introduction and elimination rules for core connectives.",
      "Build proof with temporary assumption discharged as implication.",
      "Distinguish formal derivation from semantic truth.",
      "Write a complete numbered machine-auditable proof.",
      "Build a miniature proof checker for the unit project.",
    ],
    explanationAr: [
      "استنتاج طبيعي (Natural Deduction) نظام برهان بقاعدتين لكل رابط: إدخال يبني رابطًا وإزالة تستخدمه. إدخال عطف من P وQ إلى P∧Q وإزالته لاستخراج أيهما، إدخال شرط بافتراض P مؤقتًا واشتقاق Q ثم تفريغ افتراض لنتيجة P→Q، وإزالته وضع مقدم.",
      "برهان صوري (Formal Proof) سلسلة صيغ كل منها مقدمة أو افتراض أو بقاعدة من سابقات، فيتحقق منه مدقق آلي بلا فهم معنى. سلامة نظام: كل مشتق لازم دلاليًا، واكتماله: كل لازم قابل اشتقاق، نتيجتان عميقتان لمنطق قضايا ومحمولات أولي.",
      "مشروع الوحدة مدقق براهين مصغر: يمثل خطوات بقاعدة ومقدمات مرجعية ويتحقق كل انتقال، ويرفض مغالطة إثبات تالٍ. برهان يصبح بيانات قابلة فحص لا نصًا مقنعًا فقط.",
    ],
    explanationEn: [
      "Natural deduction is a proof system with two rules per connective: introduction builds a connective, elimination uses it. Conjunction introduction from P and Q to P∧Q, elimination extracting either; implication introduction assumes P temporarily, derives Q, then discharges the assumption to P→Q; its elimination is modus ponens.",
      "A formal proof is a formula sequence each a premise, assumption, or rule consequence of earlier ones, so an automatic checker verifies it without understanding meaning. System soundness: every derived claim is semantically entailed; completeness: every entailed claim is derivable—deep results for propositional and first-order logic.",
      "Unit project: a miniature proof checker representing steps by rule and referenced premises, verifying each transition and rejecting affirming-the-consequent. Proof becomes checkable data, not merely persuasive text.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) برهان صوري ثلاث خطوات بصيغة وقاعدة. (2) رقّم كل خطوة للمراجعة والتدقيق. (3) خطوة أخيرة نتيجة بقاعدة ومقدمتين مرجعيتين.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Three-step formal proof with formula and rule. (2) Number each step for review and audit. (3) Final step is conclusion by rule and referenced premises.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "proof = [('P->Q', 'premise'), ('P', 'premise'), ('Q', 'modus ponens 1,2')]\nfor i, (formula, rule) in enumerate(proof, 1):\n    print(i, formula, '-', rule)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "1 P->Q - premise\n2 P - premise\n3 Q - modus ponens 1,2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "إدخال وإزالة لكل رابط",
          en: "Introduction and elimination per connective",
        },
        paragraphs: {
          ar: [
            "فصل إدخاله من أي طرف وإزالته حالات: من P∨Q واشتقاق R من كل طرف نستنتج R. نفي إدخاله افتراض P واشتقاق تناقض، وإزالته من P و¬P اشتقاق أي شيء مبدأ انفجار يبرز كلفة مقدمات متناقضة.",
            "تناظر قواعد يجعل نظامًا أنيقًا قابل تعلم وبرمجة مدقق، وكل رابط معنى بقاعدتيه لا بجدول فقط.",
          ],
          en: [
            "Disjunction introduction from either side; elimination by cases: from P∨Q and deriving R from each side conclude R. Negation introduction assumes P and derives contradiction; elimination from P and ¬P derives anything—explosion principle highlighting contradictory premises' cost.",
            "Rule symmetry makes an elegant system learnable and checker-programmable; each connective's meaning is its two rules, not only a table.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "rules = {'and_intro': 'P, Q |- P and Q', 'and_elim': 'P and Q |- P', 'imp_intro': 'assume P derive Q |- P->Q', 'imp_elim': 'P->Q, P |- Q'}\nfor name, form in rules.items():\n    print(name, form)",
          explanation: {
            ar: "قواعد إدخال وإزالة عطف وشرط بصيغها الصورية.",
            en: "Conjunction and implication introduction/elimination in formal shape.",
          },
          expectedOutput:
            "and_intro P, Q |- P and Q\nand_elim P and Q |- P\nimp_intro assume P derive Q |- P->Q\nimp_elim P->Q, P |- Q",
        },
      },
      {
        title: {
          ar: "افتراض مؤقت وتفريغ",
          en: "Temporary assumption and discharge",
        },
        paragraphs: {
          ar: [
            "لبرهان P→(Q→P): افترض P، افترض Q، النتيجة P موجودة، فرّغ Q تحصل Q→P، فرّغ P تحصل دعوى كاملة بلا مقدمات. افتراضات مؤقتة أداة برهان شرط وبرهان غير مباشر، وتفريغها انضباط نطاق كمتغيرات مقيدة.",
            "خطأ تفريغ أو استخدام افتراض خارج نطاقه يبطل برهانًا صوريًا ويصيده مدقق آلي فورًا.",
          ],
          en: [
            "To prove P→(Q→P): assume P, assume Q, result P is present, discharge Q obtaining Q→P, discharge P obtaining the full claim with no premises. Temporary assumptions are the tool of conditional and indirect proof; discharging them is scope discipline like bound variables.",
            "Discharge errors or using an assumption outside its scope invalidate a formal proof, caught instantly by an automatic checker.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "proof = ['assume P', 'assume Q', 'P (from line 1)', 'Q->P (discharge Q)', 'P->(Q->P) (discharge P)']\nfor i, step in enumerate(proof, 1):\n    print(i, step)",
          explanation: {
            ar: "برهان شرط متداخل بافتراضين مفرغين بترتيب صحيح.",
            en: "Nested implication proof with two assumptions discharged in correct order.",
          },
          expectedOutput:
            "1 assume P\n2 assume Q\n3 P (from line 1)\n4 Q->P (discharge Q)\n5 P->(Q->P) (discharge P)",
        },
        table: {
          title: {
            ar: "قرار: أي قاعدة برهان صوري؟",
            en: "Decision: which formal proof rule?",
          },
          headers: {
            ar: ["هدف خطوة", "القاعدة", "شكلها"],
            en: ["Step goal", "Rule", "Form"],
          },
          rows: [
            {
              cellsAr: ["بناء عطف", "إدخال عطف", "P وQ إلى P∧Q"],
              cellsEn: [
                "Build conjunction",
                "Conjunction introduction",
                "P and Q to P∧Q",
              ],
            },
            {
              cellsAr: ["استخدام شرط", "إزالة شرط", "P→Q وP إلى Q"],
              cellsEn: [
                "Use implication",
                "Implication elimination",
                "P→Q and P to Q",
              ],
            },
            {
              cellsAr: ["بناء شرط", "إدخال شرط", "افتراض P واشتقاق Q وتفريغ"],
              cellsEn: [
                "Build implication",
                "Implication introduction",
                "Assume P, derive Q, discharge",
              ],
            },
            {
              cellsAr: ["استخدام فصل", "إزالة فصل بحالات", "R من كل طرف فصل"],
              cellsEn: [
                "Use disjunction",
                "Disjunction elimination by cases",
                "R from each disjunct",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سلامة واكتمال ومدقق آلي",
          en: "Soundness, completeness, and automatic checking",
        },
        paragraphs: {
          ar: [
            "سلامة تعني مدققًا لا يقبل برهان نتيجة غير لازمة، واكتمال يعني كل لازمة لها برهان في نظام. منطق قضايا ومحمولات أولي سليم وكامل، وحدود أعمق تظهر في حساب وغودل وحدة قادمة.",
            "مدقق براهين نواة صغيرة موثوقة في أنظمة تحقق كبرى: منتج معقد يقترح برهانًا ونواة بسيطة تتحقق، فثقة بنظام صغير لا بكل أدواته.",
          ],
          en: [
            "Soundness means a checker never accepts proof of a non-entailed conclusion; completeness means every entailed claim has a proof in the system. Propositional and first-order logic are sound and complete; deeper limits appear with arithmetic and Gödel next unit.",
            "A proof checker is a small trusted kernel in large verification systems: a complex producer proposes proof and a simple kernel verifies, so trust rests in a small system, not all its tools.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def check_modus_ponens(impl, antecedent, conclusion):\n    return impl == (antecedent, conclusion)\nprint(check_modus_ponens(('P', 'Q'), 'P', 'Q'))\nprint(check_modus_ponens(('P', 'Q'), 'Q', 'P'))",
          explanation: {
            ar: "مدقق وضع مقدم يقبل صحيحًا ويرفض إثبات تالٍ.",
            en: "Modus-ponens checker accepting valid and rejecting affirming consequent.",
          },
          expectedOutput: "True\nFalse",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: صوري لا يعني بلا معنى",
            en: "Note: formal does not mean meaningless",
          },
          body: {
            ar: "شكل قابل تدقيق آلي يحمل معنى دلاليًا بسلامة نظام واكتماله.",
            en: "Machine-auditable form carries semantic meaning by system soundness and completeness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض خارج نطاقه",
          en: "Pitfall: assumption outside its scope",
        },
        body: {
          ar: "استخدام افتراض مفرغ يبطل برهانًا صوريًا كاملًا.",
          en: "Using a discharged assumption invalidates a whole formal proof.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة بلا مقدمات مرجعية",
          en: "Pitfall: rule without referenced premises",
        },
        body: {
          ar: "خطوة غير قابلة تدقيق تخفي قفزة أو مغالطة.",
          en: "Unauditable step hides a leap or fallacy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلامة تعني اكتمالًا",
          en: "Pitfall: soundness means completeness",
        },
        body: {
          ar: "اتجاهان مختلفان: لا خطأ مقبول وكل صواب قابل اشتقاق.",
          en: "Different directions: no false accepted, every truth derivable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: برهان صوري كامل",
          en: "Exercise 1: complete formal proof",
        },
        prompt: {
          ar: "اكتب برهانًا مرقمًا: من P→Q وQ→R وP استنتج R بقواعد مسماة ومراجع خطوات.",
          en: "Write a numbered proof: from P→Q, Q→R, and P conclude R with named rules and step references.",
        },
        requirements: {
          ar: ["كل خطوة قاعدة ومراجع.", "نتيجة أخيرة صريحة."],
          en: ["Rule and references per step.", "Explicit final conclusion."],
        },
        solution: {
          language: "python",
          code: "proof = ['1 P->Q premise', '2 Q->R premise', '3 P premise', '4 Q modus ponens 1,3', '5 R modus ponens 2,4']\nfor step in proof:\n    print(step)",
          explanation: {
            ar: "سلسلة وضع مقدم مرتين برهان صوري كامل.",
            en: "Two modus-ponens applications, a complete formal proof.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مشروع الوحدة مدقق براهين",
          en: "Exercise 2: unit project proof checker",
        },
        prompt: {
          ar: "ابنِ مدققًا مصغرًا لقواعد وضع مقدم ورفع تالٍ وقياس افتراضي يرفض مغالطة إثبات تالٍ باختبارات.",
          en: "Build a miniature checker for modus ponens, modus tollens, and hypothetical syllogism rejecting affirming-the-consequent, with tests.",
        },
        requirements: {
          ar: ["تمثيل خطوات ببيانات منظمة.", "اختبار قبول ورفض لكل قاعدة."],
          en: [
            "Steps represented as structured data.",
            "Accept and reject test per rule.",
          ],
        },
        solution: {
          language: "python",
          code: "def valid_rule(name, premises, conclusion):\n    if name == 'ponens':\n        return premises == [('P','Q'), 'P'] and conclusion == 'Q'\n    if name == 'tollens':\n        return premises == [('P','Q'), 'notQ'] and conclusion == 'notP'\n    return False\nprint(valid_rule('ponens', [('P','Q'), 'P'], 'Q'))\nprint(valid_rule('ponens', [('P','Q'), 'Q'], 'P'))",
          explanation: {
            ar: "مدقق مصغر يقبل قاعدة صحيحة ويرفض مغالطة مشابهة.",
            en: "Miniature checker accepting a valid rule and rejecting a resembling fallacy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استنتاج طبيعي إدخال وإزالة لكل رابط.",
      "افتراض مؤقت يفرغ شرطًا بانضباط نطاق.",
      "برهان صوري بيانات قابلة تدقيق آلي.",
      "سلامة واكتمال جسر شكل ودلالة.",
    ],
    takeawaysEn: [
      "Natural deduction: introduction and elimination per connective.",
      "Temporary assumption discharges as implication with scope discipline.",
      "Formal proof is machine-auditable data.",
      "Soundness and completeness bridge form and semantics.",
    ],
    glossary: [
      {
        term: "Natural Deduction",
        termAr: "استنتاج طبيعي",
        definition: {
          ar: "نظام برهان قواعد إدخال وإزالة لكل رابط.",
          en: "Proof system of introduction and elimination rules per connective.",
        },
      },
      {
        term: "Formal Proof",
        termAr: "برهان صوري",
        definition: {
          ar: "سلسلة صيغ بقواعد من سابقات قابلة تدقيق آلي.",
          en: "Formula sequence by rules from earlier ones, machine-auditable.",
        },
      },
      {
        term: "Discharge",
        termAr: "تفريغ افتراض",
        definition: {
          ar: "إغلاق افتراض مؤقت وتحويله لشرط.",
          en: "Closing a temporary assumption into an implication.",
        },
      },
      {
        term: "Soundness",
        termAr: "سلامة نظام",
        definition: {
          ar: "كل مشتق صوري لازم دلاليًا فعلًا.",
          en: "Every formally derived claim is semantically entailed.",
        },
      },
      {
        term: "Completeness",
        termAr: "اكتمال نظام",
        definition: {
          ar: "كل لازم دلاليًا قابل اشتقاق صوريًا.",
          en: "Every semantically entailed claim is formally derivable.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "proof = [('P->Q', 'premise'), ('P', 'premise'), ('Q', 'modus ponens 1,2')]\nfor i, (formula, rule) in enumerate(proof, 1):\n    print(i, formula, '-', rule)",
    quiz: [
      {
        questionAr: "إدخال شرط يتم بـ؟",
        questionEn: "Implication introduction is done by?",
        optionsAr: [
          "حذف مقدمات",
          "جدول حقيقة فقط",
          "عكس شرط",
          "افتراض مقدم واشتقاق تالٍ وتفريغ افتراض",
        ],
        optionsEn: [
          "Deleting premises",
          "Truth table only",
          "Reversing implication",
          "Assuming antecedent, deriving consequent, discharging assumption",
        ],
        answer: 3,
        explanationAr: "افتراض مؤقت يصبح شرطًا عند تفريغه.",
        explanationEn: "Temporary assumption becomes implication on discharge.",
      },
      {
        questionAr: "سلامة نظام برهان تعني؟",
        questionEn: "Proof system soundness means?",
        optionsAr: [
          "لا مشتق غير لازم دلاليًا",
          "كل لازم مشتق",
          "براهين قصيرة دائمًا",
          "لا افتراضات",
        ],
        optionsEn: [
          "No derived claim is semantically unentailed",
          "Every entailed claim derived",
          "Proofs always short",
          "No assumptions",
        ],
        answer: 0,
        explanationAr: "اتجاه شكل إلى دلالة بلا خطأ مقبول.",
        explanationEn: "Form-to-semantics direction with no false accepted.",
      },
      {
        questionAr: "مدقق براهين آلي يتحقق من؟",
        questionEn: "Automatic proof checker verifies?",
        optionsAr: [
          "نية مؤلف برهان",
          "كل خطوة قاعدة صحيحة من مقدمات مرجعية",
          "جمال خط",
          "سرعة كتابة",
        ],
        optionsEn: [
          "Proof author's intent",
          "Each step is a valid rule from referenced premises",
          "Handwriting beauty",
          "Writing speed",
        ],
        answer: 1,
        explanationAr: "شكل صوري قابل فحص بلا فهم معنى.",
        explanationEn: "Formal shape checkable without understanding meaning.",
      },
      {
        questionAr: "استخدام افتراض مفرغ؟",
        questionEn: "Using a discharged assumption?",
        optionsAr: [
          "يقوي برهانًا",
          "يختصر خطوات بأمان",
          "يبطل برهانًا صوريًا لخروج عن نطاق",
          "لا أثر له",
        ],
        optionsEn: [
          "Strengthens proof",
          "Safely shortens steps",
          "Invalidates formal proof as out of scope",
          "No effect",
        ],
        answer: 2,
        explanationAr: "انضباط نطاق كمتغيرات مقيدة تمامًا.",
        explanationEn: "Scope discipline exactly like bound variables.",
      },
    ],
  },
];
