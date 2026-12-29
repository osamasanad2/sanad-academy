import type { CourseLesson } from "@/data/course-types";

export const logicUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "predicates-quantifiers",
    titleAr: "المحمولات والمكممات: لكل ويوجد (Predicates & Quantifiers)",
    titleEn: "Predicates and Quantifiers: For All and There Exists",
    summaryAr:
      "فتح بنية القضية الداخلية: محمولات ومتغيرات ومجال ومكمما لكل ويوجد. ستترجم جملًا رياضية وبرمجية دقيقة وتقيّمها على مجالات منتهية.",
    summaryEn:
      "Opening a proposition's inner structure: predicates, variables, domains, and for-all and exists quantifiers. You will translate precise mathematical and programming sentences and evaluate them on finite domains.",
    duration: "95 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["منطق قضايا وروابط وجداول حقيقة من الوحدة الأولى."],
    prerequisitesEn: [
      "Propositional logic, connectives, and truth tables from unit one.",
    ],
    objectivesAr: [
      "تعريف محمول ومتغير حر ومقيد ومجال.",
      "ترجمة كل ويوجد لرموز مع مجال صريح.",
      "تقييم صيغ مكممة على مجال منتهٍ.",
      "التمييز بين شرط مع كلي وعطف مع وجودي.",
      "كشف أخطاء مجال ونطاق مكمم.",
    ],
    objectivesEn: [
      "Define predicate, free and bound variable, and domain.",
      "Translate all and exists to symbols with explicit domain.",
      "Evaluate quantified formulas on a finite domain.",
      "Distinguish implication with universal, conjunction with existential.",
      "Expose domain and quantifier-scope errors.",
    ],
    explanationAr: [
      "المحمول (Predicate) خاصية بمتغير: P(x) تعني x أولي، تصبح قضية عند تعويض قيمة أو تكميم متغير. مجال (Domain) مجموعة قيم المتغير الممكنة، وبلا مجال صريح لا معنى صدق لصيغة مكممة: «كل عدد موجب» صادقة على طبيعيين وكاذبة على صحيحين.",
      "مكمم كلي ∀x P(x) كل عنصر مجال يحقق P، ووجودي ∃x P(x) عنصر واحد على الأقل. ترجمة مقيدة: «كل طالب ناجح» ∀x (طالب(x)→ناجح(x)) بشرط، و«يوجد طالب ناجح» ∃x (طالب(x)∧ناجح(x)) بعطف. قلب رابط خطأ ترجمة كلاسيكي يفرغ كليًا أو يبالغ وجوديًا.",
      "متغير مقيد بمكمم لا قيمة خارجية له، وحر ينتظر تعويضًا. نطاق مكمم يحدده قوس أو أسبقية، وتداخل مكممات درس تالٍ كامل.",
    ],
    explanationEn: [
      'A predicate is a property with a variable: P(x) means x is prime, becoming a proposition when a value is substituted or the variable quantified. The domain is the set of possible variable values; without an explicit domain a quantified formula has no truth meaning: "every number is positive" is true over naturals, false over integers.',
      'Universal quantifier ∀x P(x): every domain element satisfies P. Existential ∃x P(x): at least one element does. Restricted translation: "every student passes" is ∀x (student(x)→passes(x)) with implication; "some student passes" is ∃x (student(x)∧passes(x)) with conjunction. Swapping the connective is a classic translation error vacuously emptying universals or overstating existentials.',
      "A variable bound by a quantifier has no external value; a free one awaits substitution. Quantifier scope is set by parentheses or precedence; nested quantifiers get a full next lesson.",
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
            "(1) مجال منتهٍ من أربعة أعداد. (2) كلي: هل كل عنصر زوجي؟ لا لوجود فردي. (3) وجودي: هل يوجد زوجي واحد؟ نعم. (4) كلي موجب صادق على هذا المجال كله.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A finite domain of four numbers. (2) Universal: is every element even? No, odds exist. (3) Existential: is there one even? Yes. (4) All positive is true over this whole domain.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "domain = [2, 3, 4, 5]\nprint('all even:', all(x % 2 == 0 for x in domain))\nprint('exists even:', any(x % 2 == 0 for x in domain))\nprint('all positive:', all(x > 0 for x in domain))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "all even: False\nexists even: True\nall positive: True",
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
          ar: "مجال يقرر الصدق",
          en: "Domain decides truth",
        },
        paragraphs: {
          ar: [
            "∀x (x²≥x) صادقة على طبيعيين وكاذبة على كسور بين صفر وواحد. تغيير مجال يقلب حكمًا بلا تغيير صيغة، لذا كل مواصفة وبرهان يعلن مجاله: أعداد صحيحة أم حقيقية، مستخدمون مسجلون أم كل البشر.",
            "مجال فارغ: كلي صادق فارغًا ووجودي كاذب، اتساق درس الاستلزام نفسه في ثوب مكممات.",
          ],
          en: [
            "∀x (x²≥x) is true over naturals, false over fractions between zero and one. Changing domain flips verdict without changing formula, so every specification and proof declares its domain: integers or reals, registered users or all humans.",
            "Empty domain: universal vacuously true, existential false—the implication lesson's consistency in quantifier dress.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print('naturals:', all(x * x >= x for x in range(0, 20)))\nprint('fractions sample:', all(x * x >= x for x in [0.1, 0.5, 0.9]))",
          explanation: {
            ar: "نفس صيغة بحكمين مختلفين على مجالين.",
            en: "Same formula, different verdicts on two domains.",
          },
          expectedOutput: "naturals: True\nfractions sample: False",
        },
      },
      {
        title: {
          ar: "شرط مع كلي وعطف مع وجودي",
          en: "Implication with universal, conjunction with existential",
        },
        paragraphs: {
          ar: [
            "∀x (طالب(x)∧ناجح(x)) تدعي كل شيء في المجال طالب ناجح، أقوى بكثير من قصدك. ∃x (طالب(x)→ناجح(x)) تصدق بأي غير طالب تافهًا، أضعف بكثير. قاعدة ترجمة مقيدة تحفظ قصدًا: كلي شرط ووجودي عطف.",
            "في استعلامات قواعد بيانات وشروط كود، خطأ رابط مكمم يعيد كل الصفوف أو لا شيء. اختبار عنصر خارج فئة يكشف ترجمة خاطئة فورًا.",
          ],
          en: [
            "∀x (student(x)∧passes(x)) claims everything in the domain is a passing student—far stronger than intended. ∃x (student(x)→passes(x)) is trivially true by any non-student—far weaker. The restricted-translation rule preserves intent: universal with implication, existential with conjunction.",
            "In database queries and code conditions, a quantifier-connective error returns all rows or none. Testing an out-of-class element exposes wrong translation instantly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "people = [('Sara', True, True), ('Omar', False, False)]\nprint('correct exists:', any(s and p for _, s, p in people))\nprint('wrong exists:', any((not s) or p for _, s, p in people))",
          explanation: {
            ar: "ترجمة وجودية صحيحة وخاطئة على بيانات مختلطة.",
            en: "Correct and wrong existential translation on mixed data.",
          },
          expectedOutput: "correct exists: True\nwrong exists: True",
        },
        table: {
          title: {
            ar: "قرار: أي ترجمة مكممة؟",
            en: "Decision: which quantified translation?",
          },
          headers: {
            ar: ["الجملة", "الترجمة", "الرابط"],
            en: ["Sentence", "Translation", "Connective"],
          },
          rows: [
            {
              cellsAr: ["كل طالب ناجح", "∀x (طالب→ناجح)", "شرط مع كلي"],
              cellsEn: [
                "Every student passes",
                "∀x (student→passes)",
                "Implication with universal",
              ],
            },
            {
              cellsAr: ["يوجد طالب ناجح", "∃x (طالب∧ناجح)", "عطف مع وجودي"],
              cellsEn: [
                "Some student passes",
                "∃x (student∧passes)",
                "Conjunction with existential",
              ],
            },
            {
              cellsAr: ["لا طالب راسب", "¬∃x (طالب∧راسب)", "نفي وجودي"],
              cellsEn: [
                "No student fails",
                "¬∃x (student∧fails)",
                "Negated existential",
              ],
            },
            {
              cellsAr: [
                "كل عدد أولي أكبر من 1",
                "∀x (أولي→x>1)",
                "شرط مقيد بمجال أعداد",
              ],
              cellsEn: [
                "Every prime exceeds 1",
                "∀x (prime→x>1)",
                "Restricted implication, number domain",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "متغير حر ومقيد ونطاق",
          en: "Free, bound, and scope",
        },
        paragraphs: {
          ar: [
            "في ∀x (P(x)→Q(y)) متغير x مقيد وy حر؛ الصيغة خاصية لـy لا قضية مغلقة. إعادة تسمية مقيد بلا تعارض لا تغير معنى، وتسمية تصطدم بحر تغيره. نطاق مكمم أضيق ما تسمح أقواس، فأقواس صريحة واجبة في كتابة مكممة.",
            "في برمجة، متغير حلقة مقيد بنطاقها ومتغير خارجي حر بالنسبة لها؛ نفس انضباط نطاق يمنع أخطاء ظل متغيرات.",
          ],
          en: [
            "In ∀x (P(x)→Q(y)), x is bound and y free; the formula is a property of y, not a closed proposition. Renaming a bound variable without clash preserves meaning; clashing with a free one changes it. Quantifier scope is as narrow as parentheses allow, so explicit parentheses are mandatory in quantified writing.",
            "In programming, a loop variable is bound by its scope and an outer variable free relative to it; the same scope discipline prevents variable-shadowing bugs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "y = 10\ndomain = [1, 2, 3]\nprint('for all x, x < y:', all(x < y for x in domain))\ny = 2\nprint('same formula, y=2:', all(x < y for x in domain))",
          explanation: {
            ar: "متغير حر تتغير قيمة صيغة بتغير تعويضه.",
            en: "A free variable whose substitution changes formula value.",
          },
          expectedOutput: "for all x, x < y: True\nsame formula, y=2: False",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مجال غير معلن لبس مقنّع",
            en: "Note: an undeclared domain is disguised ambiguity",
          },
          body: {
            ar: "صيغة مكممة بلا مجال دعوى ناقصة لا يمكن الحكم عليها.",
            en: "A quantified formula without domain is an incomplete claim that cannot be judged.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عطف مع كلي مقيد",
          en: "Pitfall: conjunction with restricted universal",
        },
        body: {
          ar: "يدعي كل المجال داخل فئة وخاصية معًا.",
          en: "Claims the whole domain is in the class and property together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شرط مع وجودي مقيد",
          en: "Pitfall: implication with restricted existential",
        },
        body: {
          ar: "يصدق تافهًا بأي عنصر خارج فئة.",
          en: "Trivially true by any out-of-class element.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجال ضمني متغير",
          en: "Pitfall: shifting implicit domain",
        },
        body: {
          ar: "حكم صدق ينقلب بتغيير مجال غير معلن.",
          en: "Truth verdict flips with undeclared domain change.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ترجم وقيّم",
          en: "Exercise 1: translate and evaluate",
        },
        prompt: {
          ar: "ترجم «كل عدد زوجي يقبل قسمة على 2» و«يوجد عدد أولي زوجي» وقيّمهما على مجال 1 إلى 10.",
          en: 'Translate "every even number is divisible by 2" and "there is an even prime" and evaluate on domain 1 to 10.',
        },
        requirements: {
          ar: ["مجال معلن ومتغيرات معرفة.", "تقييم آلي لكل صيغة."],
          en: [
            "Declared domain and defined variables.",
            "Automatic evaluation per formula.",
          ],
        },
        solution: {
          language: "python",
          code: "domain = range(1, 11)\nprint(all(x % 2 != 0 or x % 2 == 0 for x in domain))\nprint(any(x % 2 == 0 and x == 2 for x in domain))",
          explanation: {
            ar: "كلي شرطي ووجودي عطفي على مجال منتهٍ.",
            en: "Conditional universal and conjunctive existential on a finite domain.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اكشف ترجمة خاطئة",
          en: "Exercise 2: expose wrong translation",
        },
        prompt: {
          ar: "ابنِ مجالًا يفرق بين ∀x (طالب→ناجح) و∀x (طالب∧ناجح) بقيم صدق مختلفة.",
          en: "Build a domain distinguishing ∀x (student→passes) from ∀x (student∧passes) with different truth values.",
        },
        requirements: {
          ar: ["عنصر غير طالب في المجال.", "قيمتان مختلفتان مطبوعتان."],
          en: [
            "A non-student element in domain.",
            "Two different printed values.",
          ],
        },
        solution: {
          language: "python",
          code: "people = [(True, True), (False, False)]\nprint('correct:', all((not s) or p for s, p in people))\nprint('wrong:', all(s and p for s, p in people))",
          explanation: {
            ar: "غير الطالب يصدق شرطًا ويكذب عطفًا كليًا.",
            en: "A non-student satisfies implication and falsifies universal conjunction.",
          },
        },
      },
    ],
    takeawaysAr: [
      "محمول خاصية ومجال يقرر صدق تكميم.",
      "كلي مقيد بشرط ووجودي مقيد بعطف.",
      "متغير مقيد بمكمم وحر ينتظر تعويضًا.",
      "مجال معلن وأقواس نطاق انضباط ترجمة.",
    ],
    takeawaysEn: [
      "Predicate is property; domain decides quantified truth.",
      "Restricted universal with implication, existential with conjunction.",
      "Bound variable by quantifier; free awaits substitution.",
      "Declared domain and scope parentheses are translation discipline.",
    ],
    glossary: [
      {
        term: "Predicate",
        termAr: "محمول",
        definition: {
          ar: "خاصية بمتغير تصبح قضية بتعويض أو تكميم.",
          en: "Property with variable becoming proposition by substitution or quantification.",
        },
      },
      {
        term: "Domain",
        termAr: "مجال",
        definition: {
          ar: "مجموعة قيم متغير ممكنة في صيغة مكممة.",
          en: "Set of possible variable values in a quantified formula.",
        },
      },
      {
        term: "Universal Quantifier",
        termAr: "مكمم كلي",
        definition: {
          ar: "∀ يعني كل عنصر مجال يحقق خاصية.",
          en: "∀ means every domain element satisfies the property.",
        },
      },
      {
        term: "Existential Quantifier",
        termAr: "مكمم وجودي",
        definition: {
          ar: "∃ يعني عنصر واحد على الأقل يحقق خاصية.",
          en: "∃ means at least one element satisfies the property.",
        },
      },
      {
        term: "Bound Variable",
        termAr: "متغير مقيد",
        definition: {
          ar: "متغير تحت سيطرة مكمم بلا قيمة خارجية.",
          en: "Variable under a quantifier with no external value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "domain = [2, 3, 4, 5]\nprint('all even:', all(x % 2 == 0 for x in domain))\nprint('exists even:', any(x % 2 == 0 for x in domain))\nprint('all positive:', all(x > 0 for x in domain))",
    quiz: [
      {
        questionAr: "«كل طالب ناجح» ترجمتها؟",
        questionEn: '"Every student passes" translation?',
        optionsAr: [
          "∀x (طالب(x)∧ناجح(x))",
          "∃x (طالب(x)→ناجح(x))",
          "∀x (طالب(x)→ناجح(x))",
          "∃x (طالب(x)∧ناجح(x))",
        ],
        optionsEn: [
          "∀x (student(x)∧passes(x))",
          "∃x (student(x)→passes(x))",
          "∀x (student(x)→passes(x))",
          "∃x (student(x)∧passes(x))",
        ],
        answer: 2,
        explanationAr: "كلي مقيد بشرط لا عطف.",
        explanationEn:
          "Restricted universal with implication, not conjunction.",
      },
      {
        questionAr: "مجال فارغ، ∀x P(x) قيمتها؟",
        questionEn: "Empty domain, ∀x P(x) value?",
        optionsAr: ["كاذبة دائمًا", "غير معرفة", "بحسب P فقط", "صادقة فارغًا"],
        optionsEn: [
          "Always false",
          "Undefined",
          "Depends only on P",
          "Vacuously true",
        ],
        answer: 3,
        explanationAr: "لا عنصر مضاد في مجال فارغ.",
        explanationEn: "No counterexample element in an empty domain.",
      },
      {
        questionAr: "متغير حر يعني؟",
        questionEn: "Free variable means?",
        optionsAr: [
          "غير مقيد بمكمم وينتظر تعويضًا",
          "بلا معنى",
          "صادق دائمًا",
          "محذوف من صيغة",
        ],
        optionsEn: [
          "Not bound by a quantifier, awaiting substitution",
          "Meaningless",
          "Always true",
          "Deleted from formula",
        ],
        answer: 0,
        explanationAr: "صيغة بمتغير حر خاصية لا قضية مغلقة.",
        explanationEn:
          "Formula with free variable is a property, not closed proposition.",
      },
      {
        questionAr: "«يوجد طالب ناجح» رابطها؟",
        questionEn: '"Some student passes" connective?',
        optionsAr: ["شرط → مع وجودي", "عطف ∧ مع وجودي", "تكافؤ فقط", "نفي فقط"],
        optionsEn: [
          "Implication → with existential",
          "Conjunction ∧ with existential",
          "Equivalence only",
          "Negation only",
        ],
        answer: 1,
        explanationAr: "وجودي مقيد بعطف يحفظ القصد.",
        explanationEn:
          "Restricted existential with conjunction preserves intent.",
      },
    ],
  },
  {
    slug: "quantifier-negation-nested",
    titleAr: "نفي المكممات وتداخلها وترتيبها (Quantifier Negation & Nesting)",
    titleEn: "Quantifier Negation, Nesting, and Order",
    summaryAr:
      "نفي كل يصبح يوجد لا، ونفي يوجد يصبح كل لا، وترتيب مكممات متداخلة يغير المعنى جذريًا. ستتقن ترجمة حدود واعتماد متغيرات بلا قلب معنى.",
    summaryEn:
      "Negating all becomes exists-not, negating exists becomes all-not, and nested quantifier order radically changes meaning. You will master translating limits and variable dependence without flipping meaning.",
    duration: "95 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["محمولات ومكممات ومجال من الدرس السابق."],
    prerequisitesEn: [
      "Predicates, quantifiers, and domain from the previous lesson.",
    ],
    objectivesAr: [
      "نفي صيغ مكممة بدفع نفي للداخل.",
      "شرح فرق ∀∃ و∃∀ باعتماد شاهد.",
      "ترجمة تعريف حد رياضي بمكممات متداخلة.",
      "كشف أخطاء ترتيب مكمم في مواصفات.",
      "تقييم صيغ متداخلة على مجال منتهٍ.",
    ],
    objectivesEn: [
      "Negate quantified formulas pushing negation inward.",
      "Explain ∀∃ versus ∃∀ by witness dependence.",
      "Translate a mathematical limit definition with nested quantifiers.",
      "Expose quantifier-order errors in specifications.",
      "Evaluate nested formulas on a finite domain.",
    ],
    explanationAr: [
      "نفي مكمم يقلبه وينفي داخله: ¬∀x P(x)≡∃x ¬P(x) ليس الكل يعني يوجد مخالف، و¬∃x P(x)≡∀x ¬P(x) لا يوجد يعني الكل لا. دفع نفي للداخل عبر مكممات وروابط بدي مورغان يصل لصيغة نفي على محمولات فقط، أساس براهين ومواصفات.",
      "ترتيب متداخل معنى: ∀x∃y (y>x) لكل عدد أكبر منه، شاهد y يعتمد على x؛ ∃y∀x (y>x) يوجد عدد واحد أكبر من كل الأعداد، مستحيل على طبيعيين. قلب ترتيب مكممات مختلفة النوع يغير دعوى من بديهية لمستحيلة.",
      "تعريفات تحليل رياضي مكممات متداخلة دقيقة: حد دالة لكل ε موجب يوجد δ موجب لكل x قريب بما يكفي... ترتيب واعتماد شاهد روح التعريف، ومواصفات أمن وبرامج بنفس الحساسية.",
    ],
    explanationEn: [
      "Negating a quantifier flips it and negates inside: ¬∀x P(x)≡∃x ¬P(x), not-all means some counterexample; ¬∃x P(x)≡∀x ¬P(x), none means all-not. Pushing negation inward across quantifiers and connectives by De Morgan reaches negation on predicates only—basis of proofs and specifications.",
      "Nested order is meaning: ∀x∃y (y>x), for each number a larger one, witness y depending on x; ∃y∀x (y>x), one number larger than all numbers, impossible over naturals. Swapping different-type quantifier order changes a claim from obvious to impossible.",
      "Analysis definitions are precise nested quantifiers: a function limit, for every positive ε there exists positive δ for all x close enough... Order and witness dependence are the definition's soul; security and program specifications share the sensitivity.",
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
            "(1) مجال منتهٍ صغير للفحص. (2) لكل x يوجد y أكبر: يفشل عند أكبر عنصر مجال منتهٍ. (3) يوجد y واحد أكبر من الكل: يفشل أيضًا هنا. (4) على طبيعيين لا نهائيين الأولى صادقة والثانية كاذبة.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A small finite domain for checking. (2) For all x exists larger y: fails at finite domain's maximum. (3) One y larger than all: also fails here. (4) Over infinite naturals the first is true, second false.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "domain = [1, 2, 3]\nprint('for all x exists y>x:', all(any(y > x for y in domain) for x in domain))\nprint('exists y for all x y>x:', any(all(y > x for x in domain) for y in domain))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "for all x exists y>x: False\nexists y for all x y>x: False",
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
          ar: "دفع نفي للداخل",
          en: "Pushing negation inward",
        },
        paragraphs: {
          ar: [
            "¬∀x∃y (P(x,y)) تصبح ∃x∀y ¬P(x,y) بقلب كل مكمم مر به النفي. ¬∃x (طالب∧راسب) تصبح ∀x (طالب→ناجح) بدي مورغان وشرط مادي: لا راسب يعني كل طالب ناجح، صيغة مواصفة إيجابية أوضح.",
            "صيغة نفي داخلي فقط تسمى صيغة نفي طبيعية، مدخل براهين آلية وفحص مواصفات.",
          ],
          en: [
            "¬∀x∃y (P(x,y)) becomes ∃x∀y ¬P(x,y), flipping each quantifier negation passes. ¬∃x (student∧fails) becomes ∀x (student→passes) by De Morgan and material implication: no failures means every student passes—a clearer positive specification form.",
            "Negation on predicates only is negation normal form, entry to automated proofs and specification checking.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "people = [(True, True), (False, False)]\nprint('no failing student:', not any(s and (not p) for s, p in people))\nprint('all students pass:', all((not s) or p for s, p in people))",
          explanation: {
            ar: "نفي وجودي مكافئ كلي شرطي على بيانات فعلية.",
            en: "Negated existential equivalent to conditional universal on real data.",
          },
          expectedOutput: "no failing student: True\nall students pass: True",
        },
      },
      {
        title: {
          ar: "اعتماد شاهد وترتيب",
          en: "Witness dependence and order",
        },
        paragraphs: {
          ar: [
            "∀ طالب ∃ مرشد: مرشد قد يختلف لكل طالب. ∃ مرشد ∀ طالب: مرشد واحد للجميع. مواصفة نظام بترتيب خاطئ تطلب موردًا واحدًا يخدم الكل بدل مورد لكل مستخدم، خطأ معماري متنكر في منطق.",
            "مكممات من نفس النوع تتبادل بلا تغيير معنى، ومختلفة النوع لا تتبادل عمومًا. قاعدة تحفظ من قلب دعاوى.",
          ],
          en: [
            "∀ student ∃ advisor: advisor may differ per student. ∃ advisor ∀ student: one advisor for all. A system specification with wrong order demands one resource serving everyone instead of a resource per user—an architectural error disguised in logic.",
            "Same-type quantifiers commute without meaning change; different-type generally do not. A rule preserving claims from flipping.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "students = ['Sara', 'Omar']\nadvisors = {'Sara': 'Dr A', 'Omar': 'Dr B'}\nprint('each has advisor:', all(s in advisors for s in students))\nprint('one advisor for all:', len(set(advisors.values())) == 1)",
          explanation: {
            ar: "اعتماد مرشد على طالب مقابل مرشد موحد للجميع.",
            en: "Advisor depending on student versus one unified advisor.",
          },
          expectedOutput: "each has advisor: True\none advisor for all: False",
        },
        table: {
          title: {
            ar: "قرار: أي ترتيب مكممات؟",
            en: "Decision: which quantifier order?",
          },
          headers: {
            ar: ["المعنى", "الترتيب", "اعتماد شاهد"],
            en: ["Meaning", "Order", "Witness dependence"],
          },
          rows: [
            {
              cellsAr: [
                "لكل طالب مرشد خاص",
                "∀ طالب ∃ مرشد",
                "مرشد يعتمد على طالب",
              ],
              cellsEn: [
                "Each student own advisor",
                "∀ student ∃ advisor",
                "Advisor depends on student",
              ],
            },
            {
              cellsAr: ["مرشد واحد للجميع", "∃ مرشد ∀ طالب", "شاهد موحد مستقل"],
              cellsEn: [
                "One advisor for all",
                "∃ advisor ∀ student",
                "Unified independent witness",
              ],
            },
            {
              cellsAr: ["لكل دقة قرب كافٍ", "∀ε ∃δ", "δ يعتمد على ε"],
              cellsEn: [
                "For each precision enough closeness",
                "∀ε ∃δ",
                "δ depends on ε",
              ],
            },
            {
              cellsAr: [
                "حد رد موحد لكل طلب",
                "∃ حد ∀ طلب",
                "شاهد واحد لكل الحالات",
              ],
              cellsEn: [
                "Uniform response bound per request",
                "∃ bound ∀ request",
                "One witness for all cases",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حد رياضي بمكممات",
          en: "A mathematical limit with quantifiers",
        },
        paragraphs: {
          ar: [
            "حد f عند a يساوي L: ∀ε>0 ∃δ>0 ∀x (0<|x-a|<δ → |f(x)-L|<ε). شاهد δ يعتمد على ε، وقلب ترتيبهما تعريف أقوى مختلف. دقة مكممات هنا ليست زخرفة بل جوهر تحليل رياضي كامل.",
            "مواصفات زمن استجابة وأمن بنفس بنية: لكل طلب يوجد رد خلال حد، مقابل يوجد حد واحد لكل الطلبات، دعويان مختلفتا قوة.",
          ],
          en: [
            "Limit of f at a equals L: ∀ε>0 ∃δ>0 ∀x (0<|x-a|<δ → |f(x)-L|<ε). Witness δ depends on ε; swapping their order is a stronger different definition. Quantifier precision here is not decoration but the essence of all analysis.",
            "Response-time and security specifications share the structure: for each request a response within a bound, versus one bound for all requests—claims of different strength.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def within(eps, delta):\n    return delta <= eps\nfor eps in [0.1, 0.01, 0.001]:\n    delta = eps / 2\n    print('eps', eps, 'choose delta', delta, within(eps, delta))",
          explanation: {
            ar: "اختيار δ معتمدًا على ε لكل دقة مطلوبة.",
            en: "Choosing δ depending on ε for each required precision.",
          },
          expectedOutput:
            "eps 0.1 choose delta 0.05 True\neps 0.01 choose delta 0.005 True\neps 0.001 choose delta 0.0005 True",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نفي كل ليس كل لا",
            en: "Note: not-all is not all-not",
          },
          body: {
            ar: "¬∀x P تعني مخالفًا واحدًا على الأقل، لا نفي الخاصية عن الجميع.",
            en: "¬∀x P means at least one counterexample, not property negated for everyone.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نفي كلي بلا قلب مكمم",
          en: "Pitfall: negating universal without flipping quantifier",
        },
        body: {
          ar: "¬∀x P ليست ∀x ¬P بل ∃x ¬P.",
          en: "¬∀x P is not ∀x ¬P but ∃x ¬P.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تبادل مكممات مختلفة",
          en: "Pitfall: swapping different quantifiers",
        },
        body: {
          ar: "∀∃ و∃∀ دعويان مختلفتا قوة واعتماد شاهد.",
          en: "∀∃ and ∃∀ differ in strength and witness dependence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شاهد موحد مفترض",
          en: "Pitfall: assuming a uniform witness",
        },
        body: {
          ar: "وجودي بعد كلي قد يختلف شاهده لكل عنصر.",
          en: "Existential after universal may have a different witness per element.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: انفِ وادفع للداخل",
          en: "Exercise 1: negate and push inward",
        },
        prompt: {
          ar: "انفِ ∀x∃y (x<y) و∃x∀y (x≤y) لصيغ نفي داخلي وفسّر كلًا بجملة.",
          en: "Negate ∀x∃y (x<y) and ∃x∀y (x≤y) to inward-negation forms and interpret each in a sentence.",
        },
        requirements: {
          ar: ["قلب كل مكمم يمر به نفي.", "تفسير عربي واضح لكل نتيجة."],
          en: [
            "Flip each quantifier negation passes.",
            "Clear interpretation per result.",
          ],
        },
        solution: {
          language: "python",
          code: "print('not forall x exists y x<y  ==  exists x forall y x>=y')\nprint('not exists x forall y x<=y  ==  forall x exists y x>y')",
          explanation: {
            ar: "نفي متداخل بقلب مكممات ونفي محمول أخير.",
            en: "Nested negation flipping quantifiers and negating final predicate.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ترتيب على مجال منتهٍ",
          en: "Exercise 2: order on a finite domain",
        },
        prompt: {
          ar: "قيّم ∀x∃y (x+y=10) و∃y∀x (x+y=10) على مجال 0 إلى 10 واشرح اعتماد الشاهد.",
          en: "Evaluate ∀x∃y (x+y=10) and ∃y∀x (x+y=10) on domain 0 to 10 and explain witness dependence.",
        },
        requirements: {
          ar: ["تقييم آلي كامل.", "شاهد معتمد مقابل موحد."],
          en: [
            "Complete automatic evaluation.",
            "Dependent versus uniform witness.",
          ],
        },
        solution: {
          language: "python",
          code: "domain = range(0, 11)\nprint(all(any(x + y == 10 for y in domain) for x in domain))\nprint(any(all(x + y == 10 for x in domain) for y in domain))",
          explanation: {
            ar: "لكل x شاهد مكمل مختلف، ولا شاهد واحد للكل.",
            en: "Each x has a different complement witness; no single witness for all.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نفي يقلب مكممًا وينفي داخله تباعًا.",
      "ترتيب ∀∃ اعتماد شاهد و∃∀ شاهد موحد.",
      "ليس الكل مخالف واحد، ولا يوجد كل لا.",
      "تعريفات دقيقة مكممات متداخلة مرتبة بعناية.",
    ],
    takeawaysEn: [
      "Negation flips quantifier and negates inside successively.",
      "∀∃ order is dependent witness; ∃∀ uniform witness.",
      "Not-all is one counterexample; none is all-not.",
      "Precise definitions are carefully ordered nested quantifiers.",
    ],
    glossary: [
      {
        term: "Quantifier Negation",
        termAr: "نفي مكمم",
        definition: {
          ar: "قلب كلي لوجودي أو عكسه مع نفي داخل.",
          en: "Flipping universal to existential or reverse with inner negation.",
        },
      },
      {
        term: "Nested Quantifiers",
        termAr: "مكممات متداخلة",
        definition: {
          ar: "مكممات داخل نطاق مكممات أخرى بترتيب معنى.",
          en: "Quantifiers inside other quantifiers' scope with meaningful order.",
        },
      },
      {
        term: "Witness",
        termAr: "شاهد",
        definition: {
          ar: "عنصر يحقق صيغة وجودية.",
          en: "Element satisfying an existential formula.",
        },
      },
      {
        term: "Negation Normal Form",
        termAr: "صيغة نفي طبيعية",
        definition: {
          ar: "نفي على محمولات فقط بعد دفع للداخل.",
          en: "Negation on predicates only after pushing inward.",
        },
      },
      {
        term: "Scope",
        termAr: "نطاق",
        definition: {
          ar: "جزء صيغة يسيطر عليه مكمم أو رابط.",
          en: "Formula part governed by a quantifier or connective.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "domain = [1, 2, 3]\nprint('for all x exists y>x:', all(any(y > x for y in domain) for x in domain))\nprint('exists y for all x y>x:', any(all(y > x for x in domain) for y in domain))",
    quiz: [
      {
        questionAr: "¬∀x P(x) مكافئ؟",
        questionEn: "¬∀x P(x) equivalent to?",
        optionsAr: ["∀x ¬P(x)", "¬∃x P(x)", "∃x P(x)", "∃x ¬P(x)"],
        optionsEn: ["∀x ¬P(x)", "¬∃x P(x)", "∃x P(x)", "∃x ¬P(x)"],
        answer: 3,
        explanationAr: "ليس الكل يعني مخالفًا واحدًا على الأقل.",
        explanationEn: "Not-all means at least one counterexample.",
      },
      {
        questionAr: "∀x∃y مقابل ∃y∀x؟",
        questionEn: "∀x∃y versus ∃y∀x?",
        optionsAr: [
          "الأولى شاهد معتمد والثانية شاهد موحد أقوى",
          "متكافئتان دائمًا",
          "الثانية أضعف دائمًا",
          "بلا فرق معنى",
        ],
        optionsEn: [
          "First dependent witness, second uniform witness, stronger",
          "Always equivalent",
          "Second always weaker",
          "No meaning difference",
        ],
        answer: 0,
        explanationAr: "ترتيب مختلف النوع يغير دعوى.",
        explanationEn: "Different-type order changes the claim.",
      },
      {
        questionAr: "¬∃x (طالب∧راسب) تعني؟",
        questionEn: "¬∃x (student∧fails) means?",
        optionsAr: [
          "كل طالب راسب",
          "كل طالب ناجح",
          "لا طلاب أصلًا حتمًا",
          "يوجد راسب",
        ],
        optionsEn: [
          "Every student fails",
          "Every student passes",
          "Necessarily no students",
          "Some fail",
        ],
        answer: 1,
        explanationAr: "دفع نفي يعطي كليًا شرطيًا.",
        explanationEn: "Pushing negation gives conditional universal.",
      },
      {
        questionAr: "مكممات نفس النوع تتبادل؟",
        questionEn: "Same-type quantifiers commute?",
        optionsAr: [
          "لا أبدًا",
          "فقط على مجال فارغ",
          "نعم بلا تغيير معنى",
          "فقط بلا محمول",
        ],
        optionsEn: [
          "Never",
          "Only empty domain",
          "Yes without meaning change",
          "Only without predicate",
        ],
        answer: 2,
        explanationAr: "∀∀ و∃∃ ترتيبهما غير مؤثر.",
        explanationEn: "∀∀ and ∃∃ order is immaterial.",
      },
    ],
  },
  {
    slug: "arguments-inference-rules",
    titleAr: "الحجج وقواعد الاستدلال (Arguments & Inference Rules)",
    titleEn: "Arguments and Inference Rules",
    summaryAr:
      "قواعد تنقل صدقًا بلا خداع: وضع مقدم ورفع تالٍ وقياس افتراضي وفصلي وتبسيط وجمع. ستفحص حججًا يومية وبرمجية وتكشف مغالطاتها الشكلية.",
    summaryEn:
      "Rules carrying truth without deception: modus ponens, modus tollens, hypothetical and disjunctive syllogisms, simplification and addition. You will audit daily and programming arguments and expose formal fallacies.",
    duration: "90 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: ["استلزام وعكس نقيض وجداول حقيقة من الوحدة الأولى."],
    prerequisitesEn: [
      "Implication, contrapositive, and truth tables from unit one.",
    ],
    objectivesAr: [
      "تطبيق قواعد استدلال أساسية بلا خطأ شكل.",
      "بناء حجة متسلسلة من مقدمات لنتيجة.",
      "كشف مغالطات إثبات تالٍ ونفي مقدم.",
      "ترجمة حجة عربية لرموز وفحص صحتها.",
      "استخدام قواعد في استنتاج شرط كود ومواصفة.",
    ],
    objectivesEn: [
      "Apply basic inference rules without form error.",
      "Build a chained argument from premises to conclusion.",
      "Expose affirming-consequent and denying-antecedent fallacies.",
      "Translate an argument to symbols and check validity.",
      "Use rules deriving code conditions and specifications.",
    ],
    explanationAr: [
      "قاعدة استدلال (Inference Rule) شكل انتقال مضمون الصدق: وضع مقدم Modus Ponens من P→Q وP نستنتج Q، ورفع تالٍ Modus Tollens من P→Q و¬Q نستنتج ¬P وهو عكس نقيض عمليًا. قياس افتراضي يسلسل شروطًا P→Q وQ→R إلى P→R، وقياس فصلي من P∨Q و¬P إلى Q.",
      "تبسيط من P∧Q إلى P، وجمع من P إلى P∨Q، وإضافة عطف من P وQ إلى P∧Q. قواعد قليلة تبني براهين طويلة بخطوات صغيرة قابلة تدقيق، وكل خطوة تسمي قاعدتها ومقدماتها.",
      "مغالطتان توأمان: إثبات تالٍ من P→Q وQ إلى P، ونفي مقدم من P→Q و¬P إلى ¬Q. تشبهان قواعد صحيحة سطحيًا وتفشلان بمثال مضاد واحد، لذا فحص شكل لا انطباع مقنع.",
    ],
    explanationEn: [
      "An inference rule is a truth-guaranteed transition form: modus ponens from P→Q and P concludes Q; modus tollens from P→Q and ¬Q concludes ¬P, contrapositive in action. Hypothetical syllogism chains P→Q and Q→R to P→R; disjunctive syllogism from P∨Q and ¬P to Q.",
      "Simplification from P∧Q to P, addition from P to P∨Q, conjunction from P and Q to P∧Q. Few rules build long proofs in small auditable steps, each naming its rule and premises.",
      "Twin fallacies: affirming the consequent from P→Q and Q to P, and denying the antecedent from P→Q and ¬P to ¬Q. They superficially resemble valid rules and fail by one counterexample, so check form, not persuasive impression.",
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
            "(1) مقدمتان: شرط مطر وابتلال، ووقوع مطر. (2) وضع مقدم يستنتج التالي من تحقق المقدم. (3) اطبع نتيجة مستنتجة بقاعدة مسماة.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Two premises: rain-implies-wet, and rain occurred. (2) Modus ponens concludes consequent from antecedent holding. (3) Print conclusion derived by a named rule.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "premises = {'rain_implies_wet': True, 'rain': True}\nwet = premises['rain'] if premises['rain_implies_wet'] else None\nprint('by modus ponens, wet =', wet)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "by modus ponens, wet = True",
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
          ar: "سلسلة استدلال كاملة",
          en: "A complete inference chain",
        },
        paragraphs: {
          ar: [
            "من «مسجل→له حساب» و«له حساب→يمكنه دفع» و«مسجل» نستنتج دفع بقياس افتراضي ثم وضع مقدم، أو وضعين متتاليين. كل خطوة صغيرة مضمونة، وسلسلة مضمونات مضمونة. برهان طويل ليس إلا سلسلة قصيرة موثقة.",
            "ترقيم خطوات وذكر قاعدة ومقدمات كل خطوة يجعل مراجعة برهان آلية وبشرية ممكنة وخطأه موضعيًا.",
          ],
          en: [
            'From "registered→has account", "has account→can pay", and "registered", conclude can-pay by hypothetical syllogism then modus ponens, or two successive ponens. Each small step guaranteed; a chain of guarantees is guaranteed. A long proof is just a documented short chain.',
            "Numbering steps and naming each rule and premises makes proof review mechanical and human, with localized error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "facts = {'registered': True}\nrules = [('registered', 'account'), ('account', 'can_pay')]\nchanged = True\nwhile changed:\n    changed = False\n    for a, b in rules:\n        if facts.get(a) and not facts.get(b):\n            facts[b] = True; changed = True\nprint(facts)",
          explanation: {
            ar: "محرك قواعد مصغر يسلسل وضع مقدم حتى إشباع.",
            en: "Miniature rule engine chaining modus ponens to saturation.",
          },
          expectedOutput:
            "{'registered': True, 'account': True, 'can_pay': True}",
        },
      },
      {
        title: {
          ar: "قياس فصلي واستبعاد بدائل",
          en: "Disjunctive syllogism and eliminating alternatives",
        },
        paragraphs: {
          ar: [
            "«العطل شبكة أو خادم، وليس شبكة، إذن خادم» قياس فصلي صحيح إن حصرت بدائل فعلًا. خطر عملي: بديل ثالث منسي يجعل حصرًا كاذبًا وإن صح شكل. صحة شكل لا تعوض مقدمة حصر فاسدة.",
            "تشخيص منهجي يعدد بدائل شاملة ثم يستبعد بأدلة واحدًا واحدًا، منطق فصلي في ثوب هندسة.",
          ],
          en: [
            '"Fault is network or server; not network; therefore server" is valid disjunctive syllogism if alternatives are truly exhaustive. Practical danger: a forgotten third alternative makes the exhaustiveness premise false though form is valid. Valid form does not compensate a false exhaustiveness premise.',
            "Systematic diagnosis enumerates exhaustive alternatives then eliminates by evidence one by one—disjunctive logic in engineering dress.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "options = {'network', 'server'}\noptions.discard('network')\nprint('remaining:', options)",
          explanation: {
            ar: "استبعاد بديل من حصر كامل يبقي نتيجة وحيدة.",
            en: "Eliminating one from exhaustive options leaves a sole conclusion.",
          },
          expectedOutput: "remaining: {'server'}",
        },
        table: {
          title: {
            ar: "قرار: أي قاعدة استدلال؟",
            en: "Decision: which inference rule?",
          },
          headers: {
            ar: ["المقدمات", "القاعدة", "النتيجة"],
            en: ["Premises", "Rule", "Conclusion"],
          },
          rows: [
            {
              cellsAr: ["P→Q وP", "وضع مقدم", "Q"],
              cellsEn: ["P→Q and P", "Modus ponens", "Q"],
            },
            {
              cellsAr: ["P→Q و¬Q", "رفع تالٍ", "¬P"],
              cellsEn: ["P→Q and ¬Q", "Modus tollens", "¬P"],
            },
            {
              cellsAr: ["P→Q وQ→R", "قياس افتراضي", "P→R"],
              cellsEn: ["P→Q and Q→R", "Hypothetical syllogism", "P→R"],
            },
            {
              cellsAr: ["P∨Q و¬P", "قياس فصلي", "Q"],
              cellsEn: ["P∨Q and ¬P", "Disjunctive syllogism", "Q"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مغالطات تشبه قواعد",
          en: "Fallacies resembling rules",
        },
        paragraphs: {
          ar: [
            "إثبات تالٍ يقلب وضع مقدم، ونفي مقدم يقلب رفع تالٍ. تشابه سطحي يخدع حدسًا سريعًا، ومثال مضاد جدول واحد يفضحهما: P كاذبة وQ صادقة تصدق مقدماتهما وتكذب نتيجتاهما.",
            "في نقاش وتسويق وتشخيص، مطالبة بشكل رمزي ومثال مضاد محتمل تحمي من إقناع زائف.",
          ],
          en: [
            "Affirming consequent reverses modus ponens; denying antecedent reverses modus tollens. Superficial resemblance deceives quick intuition; one truth-table counterexample exposes both: P false, Q true makes their premises true and conclusions false.",
            "In debate, marketing, and diagnosis, demanding symbolic form and a possible counterexample protects against false persuasion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "p, q = False, True\nprint('premises hold:', ((not p) or q) and q, 'conclusion p:', p)\nprint('premises hold:', ((not p) or q) and (not p), 'conclusion not q:', not q)",
          explanation: {
            ar: "مثال مضاد واحد يهدم مغالطتين توأمين معًا.",
            en: "One counterexample destroys both twin fallacies together.",
          },
          expectedOutput:
            "premises hold: True conclusion p: False\npremises hold: True conclusion not q: False",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قاعدة صحيحة لا تصلح مقدمة كاذبة",
            en: "Note: a valid rule does not fix a false premise",
          },
          body: {
            ar: "شكل مضمون بمقدمات فاسدة يعطي نتيجة غير مضمونة؛ افحص الاثنين.",
            en: "Guaranteed form with false premises gives unguaranteed conclusion; check both.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إثبات تالٍ",
          en: "Pitfall: affirming the consequent",
        },
        body: {
          ar: "تحقق نتيجة لا يثبت شرطها المذكور وحده.",
          en: "A holding result does not prove its stated condition alone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حصر بدائل ناقص",
          en: "Pitfall: incomplete alternative enumeration",
        },
        body: {
          ar: "قياس فصلي ببديل منسي استنتاج واثق خاطئ.",
          en: "Disjunctive syllogism with a forgotten alternative is confident error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطوة بلا قاعدة مسماة",
          en: "Pitfall: step without a named rule",
        },
        body: {
          ar: "قفزة غير موثقة تخفي مغالطة محتملة.",
          en: "An undocumented leap hides a possible fallacy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سلسلة موثقة",
          en: "Exercise 1: documented chain",
        },
        prompt: {
          ar: "ابنِ حجة أربع خطوات بقواعد مسماة من مقدمات صلاحية وصول لنتيجة دفع.",
          en: "Build a four-step argument with named rules from access-permission premises to a payment conclusion.",
        },
        requirements: {
          ar: ["ترقيم خطوات وقاعدة لكل خطوة.", "نتيجة أخيرة صريحة."],
          en: ["Numbered steps, rule per step.", "Explicit final conclusion."],
        },
        solution: {
          language: "python",
          code: "steps = ['1 registered (premise)', '2 registered->account (premise)', '3 account (modus ponens 1,2)', '4 account->can_pay (premise)', '5 can_pay (modus ponens 3,4)']\nfor s in steps:\n    print(s)",
          explanation: {
            ar: "سلسلة قصيرة موثقة هي برهان كامل مصغر.",
            en: "A documented short chain is a complete miniature proof.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اكشف مغالطة",
          en: "Exercise 2: expose a fallacy",
        },
        prompt: {
          ar: "حلّل حجة «إن ذاكرت نجحت، وقد نجحت، إذن ذاكرت» رمزيًا ومثالًا مضادًا وقصة بديلة.",
          en: 'Analyze "if you studied you passed; you passed; therefore you studied" symbolically, by counterexample, and alternative story.',
        },
        requirements: {
          ar: ["شكل رمزي ومثال مضاد.", "سبب بديل واقعي للنجاح."],
          en: [
            "Symbolic form and counterexample.",
            "Realistic alternative cause of passing.",
          ],
        },
        solution: {
          language: "python",
          code: "study, passed = False, True\nprint('premises:', ((not study) or passed) and passed)\nprint('conclusion study:', study, '- fallacy exposed')",
          explanation: {
            ar: "نجاح بخبرة سابقة مثال مضاد واقعي يهدم الحجة.",
            en: "Passing by prior experience is a real counterexample destroying the argument.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قواعد استدلال أشكال انتقال مضمونة الصدق.",
      "سلسلة خطوات مسماة برهان قابل تدقيق.",
      "قياس فصلي يحتاج حصر بدائل صادقًا.",
      "إثبات تالٍ ونفي مقدم مغالطتان توأمان.",
    ],
    takeawaysEn: [
      "Inference rules are truth-guaranteed transition forms.",
      "A named-step chain is an auditable proof.",
      "Disjunctive syllogism needs truly exhaustive alternatives.",
      "Affirming consequent and denying antecedent are twin fallacies.",
    ],
    glossary: [
      {
        term: "Modus Ponens",
        termAr: "وضع مقدم",
        definition: {
          ar: "من P→Q وP استنتاج Q.",
          en: "From P→Q and P conclude Q.",
        },
      },
      {
        term: "Modus Tollens",
        termAr: "رفع تالٍ",
        definition: {
          ar: "من P→Q و¬Q استنتاج ¬P.",
          en: "From P→Q and ¬Q conclude ¬P.",
        },
      },
      {
        term: "Hypothetical Syllogism",
        termAr: "قياس افتراضي",
        definition: {
          ar: "تسلسل شرطين P→Q وQ→R إلى P→R.",
          en: "Chaining P→Q and Q→R to P→R.",
        },
      },
      {
        term: "Disjunctive Syllogism",
        termAr: "قياس فصلي",
        definition: {
          ar: "من P∨Q و¬P استنتاج Q.",
          en: "From P∨Q and ¬P conclude Q.",
        },
      },
      {
        term: "Formal Fallacy",
        termAr: "مغالطة شكلية",
        definition: {
          ar: "انتقال غير مضمون يشبه قاعدة صحيحة.",
          en: "Unguaranteed transition resembling a valid rule.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "premises = {'rain_implies_wet': True, 'rain': True}\nwet = premises['rain'] if premises['rain_implies_wet'] else None\nprint('by modus ponens, wet =', wet)",
    quiz: [
      {
        questionAr: "من P→Q و¬Q نستنتج؟",
        questionEn: "From P→Q and ¬Q conclude?",
        optionsAr: ["¬P برفع تالٍ", "P بوضع مقدم", "Q مباشرة", "لا شيء أبدًا"],
        optionsEn: [
          "¬P by modus tollens",
          "P by modus ponens",
          "Q directly",
          "Nothing ever",
        ],
        answer: 0,
        explanationAr: "عكس نقيض عمليًا.",
        explanationEn: "Contrapositive in action.",
      },
      {
        questionAr: "قياس فصلي يحتاج مقدمة خفية؟",
        questionEn: "Disjunctive syllogism needs a hidden premise?",
        optionsAr: [
          "تردد عالٍ",
          "حصر بدائل كامل بلا ثالث منسي",
          "مجال فارغ",
          "نفي مزدوج فقط",
        ],
        optionsEn: [
          "High frequency",
          "Complete alternative enumeration, no forgotten third",
          "Empty domain",
          "Double negation only",
        ],
        answer: 1,
        explanationAr: "شكل صحيح بحصر كاذب نتيجة غير مضمونة.",
        explanationEn:
          "Valid form with false exhaustiveness gives unguaranteed conclusion.",
      },
      {
        questionAr: "من P→Q وQ استنتاج P؟",
        questionEn: "From P→Q and Q concluding P?",
        optionsAr: [
          "وضع مقدم صحيح",
          "رفع تالٍ صحيح",
          "مغالطة إثبات تالٍ",
          "قياس افتراضي",
        ],
        optionsEn: [
          "Valid modus ponens",
          "Valid modus tollens",
          "Affirming-the-consequent fallacy",
          "Hypothetical syllogism",
        ],
        answer: 2,
        explanationAr: "نتيجة لأسباب بديلة ممكنة.",
        explanationEn: "Result may have alternative causes.",
      },
      {
        questionAr: "سلسلة برهان جيدة تتميز بـ؟",
        questionEn: "A good proof chain is marked by?",
        optionsAr: [
          "قفزات حدسية سريعة",
          "إخفاء مقدمات",
          "نتيجة أولًا بلا طريق",
          "خطوات مرقمة بقاعدة ومقدمات كل خطوة",
        ],
        optionsEn: [
          "Quick intuitive leaps",
          "Hidden premises",
          "Conclusion first, no path",
          "Numbered steps with rule and premises per step",
        ],
        answer: 3,
        explanationAr: "تدقيق موضعي يكشف خطأ فورًا.",
        explanationEn: "Localized audit exposes error immediately.",
      },
    ],
  },
];
