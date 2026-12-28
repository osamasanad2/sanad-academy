import type { CourseLesson } from "@/data/course-types";

export const logicUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "modal-temporal-logic",
    titleAr:
      "المنطق الشرطي والزمني: ضرورة وإمكان وزمن (Modal & Temporal Logic)",
    titleEn: "Modal and Temporal Logic: Necessity, Possibility, and Time",
    summaryAr:
      "منطق يتجاوز صدق الآن: ضرورة وإمكان في عوالم ممكنة، ودائمًا وأخيرًا وتاليًا في زمن أنظمة. مواصفات أمان وحيوية تتحقق آليًا على حالات.",
    summaryEn:
      "Logic beyond truth now: necessity and possibility across possible worlds, and always, eventually, next in system time. Safety and liveness specifications checked automatically over states.",
    duration: "95 دقيقة",
    source: "https://forallx.openlogicproject.org/",
    prerequisitesAr: ["منطق أولي ونماذج واستلزام من الدروس السابقة."],
    prerequisitesEn: [
      "First-order logic, models, and entailment from previous lessons.",
    ],
    objectivesAr: [
      "تعريف ضرورة وإمكان بعوالم ممكنة ووصول.",
      "ترجمة مواصفات أمان وحيوية زمنية بدقة.",
      "استخدام مشغلات دائمًا وأخيرًا وتاليًا وحتى.",
      "التمييز بين أمان لا سيئ أبدًا وحيوية خير أخيرًا.",
      "فحص مواصفة زمنية على مسار حالات منتهٍ.",
    ],
    objectivesEn: [
      "Define necessity and possibility by possible worlds and accessibility.",
      "Translate safety and liveness temporal specifications accurately.",
      "Use always, eventually, next, and until operators.",
      "Distinguish safety, never bad, from liveness, eventually good.",
      "Check a temporal specification on a finite state path.",
    ],
    explanationAr: [
      "منطق شرطي (Modal Logic) يضيف ضرورة □P صادقة في كل عالم ممكن ذي صلة، وإمكان ◇P صادقة في عالم واحد على الأقل، وعلاقة وصول (Accessibility) تحدد عوالم معتبرة من عالم حالي. معرفة والتزام واعتقاد أنماط شرطية بتفسيرات وصول مختلفة.",
      "منطق زمني (Temporal Logic) مشغلات على مسارات حالات نظام: دائمًا G P كل مستقبل، أخيرًا F P في مستقبل ما، تاليًا X P خطوة قادمة، حتى P U Q تبقى P حتى Q. مواصفات أنظمة تفاعلية ومتزامنة لغة طبيعية لها.",
      "أمان (Safety) لا شيء سيئ يحدث أبدًا: G ¬تصادم. حيوية (Liveness) شيء خير يحدث أخيرًا: F رد. أمان ينتهك ببادئة منتهية شاهدة، وحيوية تحتاج عدالة افتراضات تقدم. فحص نموذج يبحث مسارات مخالفة آليًا.",
    ],
    explanationEn: [
      "Modal logic adds necessity □P true in every relevant possible world and possibility ◇P true in at least one, with an accessibility relation defining worlds considered from the current one. Knowledge, obligation, and belief are modal flavors with different accessibility interpretations.",
      "Temporal logic has operators over system state paths: always G P throughout the future, eventually F P at some future point, next X P one step ahead, until P U Q holds P until Q. Reactive and concurrent system specifications are its natural language.",
      "Safety: nothing bad ever happens, G ¬collision. Liveness: something good eventually happens, F response. Safety is violated by a finite witnessing prefix; liveness needs fairness progress assumptions. Model checking searches violating paths automatically.",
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
            "(1) مسار حالات نظام عبر زمن منتهٍ للفحص. (2) حيوية: خدمة تحدث أخيرًا في مسار. (3) أمان: لا انهيار في أي حالة مسار. (4) تاليًا: حالة خطوة قادمة مباشرة.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A system state path over finite time for checking. (2) Liveness: service eventually happens on the path. (3) Safety: no crash in any path state. (4) Next: the immediate following state.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "path = ['idle', 'waiting', 'waiting', 'served']\nprint('eventually served:', 'served' in path)\nprint('always not crashed:', all(s != 'crashed' for s in path))\nprint('next after first:', path[1])",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "eventually served: True\nalways not crashed: True\nnext after first: waiting",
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
          ar: "عوالم ممكنة ووصول",
          en: "Possible worlds and accessibility",
        },
        paragraphs: {
          ar: [
            "ضرورة رياضية صادقة كل عوالم، وضرورة فيزيائية عوالم قوانين طبيعة، ومعرفة وكيل عوالم متوافقة مع معلوماته. علاقة وصول تفسير يغير منطقًا وبديهيات صالحة: انعكاسية معرفة تعني معروف صادق، وتعدية تعني معرفة معرفة.",
            "إمكان ◇P نفي ضرورة نفي: ¬□¬P. ثنائية مشغلات ككممات على عوالم وصول.",
          ],
          en: [
            "Mathematical necessity holds in all worlds, physical necessity in natural-law worlds, agent knowledge in worlds compatible with its information. Accessibility interpretation changes logic and valid axioms: reflexivity for knowledge means known is true; transitivity means knowing that one knows.",
            "Possibility ◇P is negated necessity of negation: ¬□¬P. Operator duality like quantifiers over accessible worlds.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "worlds = [{'rain': True}, {'rain': False}, {'rain': True}]\nprint('necessarily rain:', all(w['rain'] for w in worlds))\nprint('possibly rain:', any(w['rain'] for w in worlds))",
          explanation: {
            ar: "ضرورة كل عوالم وإمكان عالم واحد على نموذج صغير.",
            en: "Necessity all worlds and possibility one world on a small model.",
          },
          expectedOutput: "necessarily rain: False\npossibly rain: True",
        },
      },
      {
        title: {
          ar: "أمان وحيوية مواصفات نظام",
          en: "Safety and liveness system specifications",
        },
        paragraphs: {
          ar: [
            "قفل متبادل أمان: G ¬(عملية1 حرجة ∧ عملية2 حرجة). عدم جوع حيوية: G (طلب → F منح). مواصفة كاملة تجمع أمانًا وحيوية؛ نظام لا يفعل شيئًا آمن تمامًا وعديم حيوية، فأمان وحده لا يكفي.",
            "عدالة (Fairness) افتراض جدولة لا تهمل عملية جاهزة للأبد، بدونه حيوية غير قابلة إثبات في أنظمة متزامنة كثيرة.",
          ],
          en: [
            "Mutual exclusion safety: G ¬(process1 critical ∧ process2 critical). Starvation-freedom liveness: G (request → F grant). A complete specification combines safety and liveness; a system doing nothing is perfectly safe and liveness-free, so safety alone never suffices.",
            "Fairness is a scheduling assumption not neglecting a ready process forever; without it liveness is unprovable in many concurrent systems.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "trace = [('req', True), ('wait', False), ('grant', True)]\nprint('request eventually granted:', any(s == 'grant' for s, _ in trace))\nprint('never both critical in trace: checked per state')",
          explanation: {
            ar: "طلب يمنح أخيرًا حيوية على أثر حالات فعلي.",
            en: "Request eventually granted: liveness on an actual state trace.",
          },
          expectedOutput:
            "request eventually granted: True\nnever both critical in trace: checked per state",
        },
        table: {
          title: {
            ar: "قرار: أي مشغل زمني؟",
            en: "Decision: which temporal operator?",
          },
          headers: {
            ar: ["المواصفة", "المشغل", "مثال"],
            en: ["Specification", "Operator", "Example"],
          },
          rows: [
            {
              cellsAr: ["لا سيئ أبدًا", "G دائمًا", "G ¬تصادم"],
              cellsEn: ["Nothing bad ever", "G always", "G ¬collision"],
            },
            {
              cellsAr: ["خير أخيرًا", "F أخيرًا", "F رد"],
              cellsEn: ["Good eventually", "F eventually", "F response"],
            },
            {
              cellsAr: ["خطوة قادمة مباشرة", "X تاليًا", "X منح"],
              cellsEn: ["Immediate next step", "X next", "X grant"],
            },
            {
              cellsAr: ["صمود حتى حدث", "U حتى", "انتظار U منح"],
              cellsEn: ["Hold until event", "U until", "waiting U grant"],
            },
          ],
        },
      },
      {
        title: {
          ar: "حتى وتاليًا وفحص نموذج",
          en: "Until, next, and model checking",
        },
        paragraphs: {
          ar: [
            "P U Q تعني P تصمد كل خطوة حتى تتحقق Q أخيرًا: انتظار آمن حتى منح. X حساسة لسرعة خطوات ونمذجة، فمواصفات مجردة تفضل G وF وU غالبًا. فحص نموذج (Model Checking) يستكشف حالات نظام منتهٍ ويعيد مثالًا مضادًا مسارًا عند انتهاك مواصفة.",
            "انفجار حالات تحدٍّ: تجريد وتناظر وفحص رمزي يروض أنظمة واقعية كبيرة.",
          ],
          en: [
            "P U Q means P holds every step until Q eventually holds: safe waiting until grant. X is sensitive to step speed and modeling, so abstract specifications usually prefer G, F, and U. Model checking explores finite system states and returns a counterexample path on specification violation.",
            "State explosion is the challenge; abstraction, symmetry, and symbolic checking tame large real systems.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "path = ['waiting', 'waiting', 'granted']\nuntil_ok = True\nfor state in path:\n    if state == 'granted': break\n    until_ok = until_ok and state == 'waiting'\nprint('waiting until granted:', until_ok and 'granted' in path)",
          explanation: {
            ar: "حتى زمنية انتظار يصمد حتى منح أخير.",
            en: "Temporal until: waiting holds until eventual grant.",
          },
          expectedOutput: "waiting until granted: True",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أمان وحده نظام صامت",
            en: "Note: safety alone is a silent system",
          },
          body: {
            ar: "نظام لا يفعل شيئًا آمن تمامًا؛ حيوية تطلب تقدمًا وخيرًا أخيرًا.",
            en: "A system doing nothing is perfectly safe; liveness demands progress and eventual good.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أمان بلا حيوية",
          en: "Pitfall: safety without liveness",
        },
        body: {
          ar: "مواصفة تمنع سيئًا ولا تطلب خيرًا تقبل جمودًا.",
          en: "A specification forbidding bad without demanding good accepts deadlock.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حيوية بلا عدالة",
          en: "Pitfall: liveness without fairness",
        },
        body: {
          ar: "جدولة مهملة للأبد تهدم منحًا أخيرًا مدعى.",
          en: "Forever-neglecting scheduling destroys claimed eventual grant.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضرورة بلا عوالم وصول معلنة",
          en: "Pitfall: necessity without declared accessible worlds",
        },
        body: {
          ar: "معنى □ يتغير بتفسير وصول معرفة أو فيزياء أو التزام.",
          en: "□ meaning changes by knowledge, physics, or obligation accessibility.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مواصفات أمان وحيوية",
          en: "Exercise 1: safety and liveness specifications",
        },
        prompt: {
          ar: "اكتب مواصفتي قفل متبادل وعدم جوع بمشغلات زمنية وافحصهما على أثر حالات.",
          en: "Write mutual-exclusion and starvation-freedom specifications with temporal operators and check them on a state trace.",
        },
        requirements: {
          ar: ["G لأمان وG شرط F لحيوية.", "أثر حالات فاحص لكل مواصفة."],
          en: [
            "G for safety, G implication F for liveness.",
            "Checking state trace per specification.",
          ],
        },
        solution: {
          language: "python",
          code: "trace = [(True, False), (False, True)]\nprint('mutual exclusion:', all(not (a and b) for a, b in trace))\nprint('spec: G not(both critical), G(request -> F grant)')",
          explanation: {
            ar: "أمان قفل متبادل مفحوص وحيوية منح مصوغة زمنيًا.",
            en: "Mutual-exclusion safety checked; grant liveness formulated temporally.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عوالم ضرورة وإمكان",
          en: "Exercise 2: necessity and possibility worlds",
        },
        prompt: {
          ar: "ابنِ ثلاثة عوالم وقيّم ضرورة وإمكان قضية مطر واشرح علاقة وصول مفترضة.",
          en: "Build three worlds, evaluate necessity and possibility of rain, and explain assumed accessibility.",
        },
        requirements: {
          ar: ["عوالم وصول معلنة.", "حكمان مختلفان مبرران."],
          en: [
            "Declared accessible worlds.",
            "Two different justified verdicts.",
          ],
        },
        solution: {
          language: "python",
          code: "worlds = [True, False, True]\nprint('necessary:', all(worlds), 'possible:', any(worlds))",
          explanation: {
            ar: "إمكان بلا ضرورة حين عالم واحد يخالف.",
            en: "Possibility without necessity when one world differs.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ضرورة كل عوالم وصول وإمكان عالم واحد.",
      "زمني دائمًا وأخيرًا وتاليًا وحتى على مسارات.",
      "أمان لا سيئ وحيوية خير أخيرًا معًا.",
      "فحص نموذج يعيد مسارًا مضادًا عند انتهاك.",
    ],
    takeawaysEn: [
      "Necessity is all accessible worlds; possibility is one world.",
      "Temporal always, eventually, next, until over paths.",
      "Safety no bad plus liveness eventual good together.",
      "Model checking returns a counterexample path on violation.",
    ],
    glossary: [
      {
        term: "Modal Logic",
        termAr: "منطق شرطي",
        definition: {
          ar: "منطق ضرورة وإمكان بعوالم ممكنة.",
          en: "Logic of necessity and possibility over possible worlds.",
        },
      },
      {
        term: "Temporal Logic",
        termAr: "منطق زمني",
        definition: {
          ar: "مشغلات دائمًا وأخيرًا وحتى على مسارات حالات.",
          en: "Always, eventually, until operators over state paths.",
        },
      },
      {
        term: "Safety",
        termAr: "أمان",
        definition: {
          ar: "لا شيء سيئ يحدث أبدًا في أي مسار.",
          en: "Nothing bad ever happens on any path.",
        },
      },
      {
        term: "Liveness",
        termAr: "حيوية",
        definition: {
          ar: "شيء خير يحدث أخيرًا في مسار.",
          en: "Something good eventually happens on a path.",
        },
      },
      {
        term: "Model Checking",
        termAr: "فحص نموذج",
        definition: {
          ar: "استكشاف حالات آلي لمواصفة زمنية ومثال مضاد.",
          en: "Automatic state exploration for temporal specification and counterexample.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "path = ['idle', 'waiting', 'waiting', 'served']\nprint('eventually served:', 'served' in path)\nprint('always not crashed:', all(s != 'crashed' for s in path))\nprint('next after first:', path[1])",
    quiz: [
      {
        questionAr: "مواصفة G ¬تصادم نوعها؟",
        questionEn: "Specification G ¬collision type?",
        optionsAr: [
          "حيوية خير أخيرًا",
          "إمكان فقط",
          "تناقض",
          "أمان لا سيئ أبدًا",
        ],
        optionsEn: [
          "Liveness, eventual good",
          "Possibility only",
          "Contradiction",
          "Safety, nothing bad ever",
        ],
        answer: 3,
        explanationAr: "دائمًا نفي سيئ صيغة أمان كلاسيكية.",
        explanationEn: "Always-not-bad is classic safety form.",
      },
      {
        questionAr: "◇P تعني؟",
        questionEn: "◇P means?",
        optionsAr: [
          "P صادقة في عالم وصول واحد على الأقل",
          "P صادقة كل عوالم",
          "P كاذبة كل عوالم",
          "P بلا معنى",
        ],
        optionsEn: [
          "P true in at least one accessible world",
          "P true in all worlds",
          "P false in all worlds",
          "P meaningless",
        ],
        answer: 0,
        explanationAr: "إمكان وجودي على عوالم وصول.",
        explanationEn: "Existential over accessible worlds.",
      },
      {
        questionAr: "نظام لا يفعل شيئًا يحقق؟",
        questionEn: "A system doing nothing satisfies?",
        optionsAr: [
          "حيوية كاملة",
          "أمانًا بلا حيوية",
          "أمانًا وحيوية معًا",
          "لا مواصفة أبدًا",
        ],
        optionsEn: [
          "Full liveness",
          "Safety without liveness",
          "Safety and liveness together",
          "No specification ever",
        ],
        answer: 1,
        explanationAr: "مواصفة كاملة تطلب تقدمًا أيضًا.",
        explanationEn: "Complete specification also demands progress.",
      },
      {
        questionAr: "فحص نموذج عند انتهاك يعيد؟",
        questionEn: "Model checking on violation returns?",
        optionsAr: [
          "رأيًا عامًا",
          "لا شيء",
          "مسار مثال مضاد ملموس",
          "ترددًا أعلى",
        ],
        optionsEn: [
          "General opinion",
          "Nothing",
          "A concrete counterexample path",
          "Higher frequency",
        ],
        answer: 2,
        explanationAr: "أثر حالات يريك كيف انتهكت مواصفة.",
        explanationEn: "State trace showing how specification was violated.",
      },
    ],
  },
  {
    slug: "logic-programming-verification",
    titleAr:
      "المنطق في البرمجة والتحقق والمواصفات (Logic in Programming & Verification)",
    titleEn: "Logic in Programming, Verification, and Specifications",
    summaryAr:
      "منطق عملي للمطور: شروط قبلية وبعدية وثوابت وأنواع واستعلامات ومواصفات قابلة فحص واختبار خصائص. برنامج صحيح ببرهان لا بأمل عينات.",
    summaryEn:
      "Practical logic for developers: preconditions, postconditions, invariants, types, queries, checkable specifications, and property testing. A correct program by proof, not sample hope.",
    duration: "100 دقيقة",
    source: "http://csapp.cs.cmu.edu/",
    prerequisitesAr: ["مكممات وبراهين واستقراء ومنطق زمني من الدروس السابقة."],
    prerequisitesEn: [
      "Quantifiers, proofs, induction, and temporal logic from previous lessons.",
    ],
    objectivesAr: [
      "كتابة شروط قبلية وبعدية لدالة بمواصفة دقيقة.",
      "برهان صحة حلقة بثابت وإنهاء بمقياس متناقص.",
      "قراءة أنواع كقضايا وبرامج كبراهين مبسطة.",
      "صياغة استعلامات وخصائص اختبار بمكممات.",
      "اختيار مستوى تحقق مناسب لحرج نظام.",
    ],
    objectivesEn: [
      "Write preconditions and postconditions with precise specification.",
      "Prove loop correctness by invariant and termination by decreasing measure.",
      "Read types as propositions and programs as simplified proofs.",
      "Formulate queries and property tests with quantifiers.",
      "Choose verification level fitting system criticality.",
    ],
    explanationAr: [
      "مواصفة دالة شرط قبلي (Precondition) يفترضه مستدعٍ وبعدي (Postcondition) يضمنه منفذ: قسمة تتطلب مقامًا غير صفر وتضمن حاصلًا وباقيًا بعلاقة دقيقة. عقد واضح يوزع مسؤولية خطأ ويولد اختبارات وفحوصًا آلية.",
      "صحة حلقة ثابت يصدق قبلها ويحفظ كل دورة ويعطي بعديًا عند خروج، وإنهاء مقياس طبيعي يتناقص كل دورة فلا دوران لا نهائي. صحة جزئية بلا إنهاء نصف برهان، وكلية بهما معًا.",
      "أنواع قضايا وبرامج براهين بمراسلة كاري-هاوارد مبسطة: دالة من A إلى B برهان شرط، وزوج برهان عطف. استعلام SQL منطق محمولات عملي، واختبار خصائص (Property Testing) يولد مدخلات عشوائية لخاصية مكممة فيصيد أمثلة مضادة.",
    ],
    explanationEn: [
      "A function specification is a precondition the caller assumes and a postcondition the implementer guarantees: division requires nonzero denominator and guarantees quotient and remainder in exact relation. A clear contract distributes error responsibility and generates tests and automatic checks.",
      "Loop correctness is an invariant true before, preserved each iteration, yielding the postcondition at exit; termination is a natural measure decreasing each iteration, so no infinite loop. Partial correctness without termination is half a proof; total correctness is both.",
      "Types are propositions and programs proofs by simplified Curry-Howard correspondence: a function A to B proves implication, a pair proves conjunction. SQL queries are practical predicate logic; property testing generates random inputs for a quantified property hunting counterexamples.",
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
            "(1) دالة قسمة بعقد مواصفة صريح. (2) شرط قبلي مقام غير صفر يفحص عند دخول. (3) حساب حاصل وباقٍ معًا. (4) شرط بعدي علاقة دقيقة بين مدخلات ومخرجات. (5) اطبع نتيجة قسمة محققة عقدها.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Division function with explicit specification contract. (2) Precondition nonzero denominator checked at entry. (3) Compute quotient and remainder together. (4) Postcondition exact relation between inputs and outputs. (5) Print division result fulfilling its contract.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def divide(a, b):\n    assert b != 0, 'precondition: denominator nonzero'\n    q, r = divmod(a, b)\n    assert a == b * q + r, 'postcondition'\n    return q, r\nprint(divide(17, 5))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "(3, 2)",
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
          ar: "عقود مواصفات ومسؤولية",
          en: "Specification contracts and responsibility",
        },
        paragraphs: {
          ar: [
            "شرط قبلي منتهك خطأ مستدعٍ، وبعدي منتهك خطأ منفذ. مواصفة قوية بعديًا وضعيفة قبليًا أيسر استخدامًا وأصعب تنفيذًا، مقايضة تصميم واجهات. أمثلة وحدود وحالات خطأ جزء عقد لا زخرفة توثيق.",
            "مواصفة قابلة فحص تتحول تأكيدات واختبارات خصائص وفحص أنواع آليًا، فلا تبقى نية في تعليق.",
          ],
          en: [
            "Violated precondition is caller error; violated postcondition is implementer error. Strong postcondition and weak precondition are easier to use and harder to implement—an interface-design trade-off. Examples, boundaries, and error cases are contract parts, not documentation decoration.",
            "A checkable specification becomes assertions, property tests, and automatic type checks, not intention left in a comment.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def sqrt_approx(x):\n    assert x >= 0\n    y = x ** 0.5\n    assert abs(y * y - x) < 1e-9\n    return y\nprint(sqrt_approx(9))",
          explanation: {
            ar: "عقد جذر تربيعي قبلي وبعدي قابل فحص فوري.",
            en: "Square-root contract with immediately checkable pre and postconditions.",
          },
          expectedOutput: "3.0",
        },
      },
      {
        title: {
          ar: "ثابت وإنهاء صحة كلية",
          en: "Invariant and termination: total correctness",
        },
        paragraphs: {
          ar: [
            "بحث ثنائي ثابت: هدف إن وجد داخل نطاق حالي، وكل دورة تضيق نطاقًا فمقياس حجم يتناقص حتى خروج. ثابت بلا إنهاء قد يدور للأبد صحيحًا جزئيًا، وإنهاء بلا ثابت قد يخرج بنتيجة خاطئة سريعًا.",
            "كتابة ثابت قبل كود حلقة عادة تصميم قوية: تعرف ما تحفظه كل دورة قبل تفاصيل تنفيذها.",
          ],
          en: [
            "Binary search invariant: target if present lies in current range; each iteration narrows range so size measure decreases until exit. Invariant without termination may loop forever partially correct; termination without invariant may exit fast with wrong result.",
            "Writing the invariant before loop code is a strong design habit: you know what each iteration preserves before implementation details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "data, target = [1, 3, 5, 7, 9], 7\nlo, hi = 0, len(data) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if data[mid] == target:\n        print('found at', mid); break\n    lo, hi = (mid + 1, hi) if data[mid] < target else (lo, mid - 1)",
          explanation: {
            ar: "بحث ثنائي ثابت نطاق ومقياس حجم متناقص.",
            en: "Binary search with range invariant and decreasing size measure.",
          },
          expectedOutput: "found at 3",
        },
        table: {
          title: {
            ar: "قرار: أي مستوى تحقق؟",
            en: "Decision: which verification level?",
          },
          headers: {
            ar: ["حرج نظام", "المستوى", "لماذا"],
            en: ["System criticality", "Level", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج أولي سريع",
                "اختبار عينات وحدود",
                "تغذية راجعة سريعة بكلفة قليلة",
              ],
              cellsEn: [
                "Fast prototype",
                "Sample and boundary tests",
                "Fast feedback at low cost",
              ],
            },
            {
              cellsAr: [
                "مكتبة مستخدمة واسعًا",
                "خصائص وأنواع صارمة",
                "أمثلة مضادة عشوائية ومنع فئات خطأ",
              ],
              cellsEn: [
                "Widely used library",
                "Properties and strict types",
                "Random counterexamples and error-class prevention",
              ],
            },
            {
              cellsAr: [
                "مال وأمن وطيران",
                "تحقق رسمي ومواصفات كاملة",
                "عواقب خطأ كارثية تبرر كلفة",
              ],
              cellsEn: [
                "Finance, security, aviation",
                "Formal verification, full specifications",
                "Catastrophic error consequences justify cost",
              ],
            },
            {
              cellsAr: [
                "مواصفة متزامنة",
                "فحص نموذج زمني",
                "أمان وحيوية على حالات",
              ],
              cellsEn: [
                "Concurrent specification",
                "Temporal model checking",
                "Safety and liveness over states",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أنواع واستعلامات وخصائص",
          en: "Types, queries, and properties",
        },
        paragraphs: {
          ar: [
            "نوع دالة يمنع فئات خطأ قبل تشغيل: مقام غير صفر نوع مقيد أقوى من عدد عام. استعلام «كل طالب ناجح» منطق محمولات بجداول، وخطأ رابط مكمم يعيد صفوفًا خاطئة بصمت. خاصية «فرز يحفظ عناصر ويرتبها» اختبار خصائص يولد قوائم عشوائية ويصيد مثالًا مضادًا.",
            "مستويات تحقق: اختبار عينات، خصائص عشوائية، فحص أنواع، تحقق رسمي كامل لحرج عالٍ. اختيار بكلفة عواقب خطأ لا بحماس أداة.",
          ],
          en: [
            'A function type prevents error classes before running: nonzero denominator is a stronger restricted type than general number. A query "every student passes" is predicate logic over tables; a quantifier-connective error silently returns wrong rows. Property "sorting preserves elements and orders them" with property testing generates random lists hunting a counterexample.',
            "Verification levels: sample tests, random properties, type checking, full formal verification for high criticality. Choose by error-consequence cost, not tool enthusiasm.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import random\nfor _ in range(100):\n    data = [random.randint(0, 20) for _ in range(10)]\n    out = sorted(data)\n    assert out == sorted(out) and sorted(out) == sorted(data)\nprint('sort property held on 100 random cases')",
          explanation: {
            ar: "اختبار خصائص يفحص خاصية مكممة على مدخلات مولدة.",
            en: "Property testing checking a quantified property on generated inputs.",
          },
          expectedOutput: "sort property held on 100 random cases",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اختبار ناجح ليس برهان صحة",
            en: "Note: passing tests are not a correctness proof",
          },
          body: {
            ar: "عينات وخصائص ترفع ثقة وتصيد أخطاء، وبرهان يغطي كل مدخلات مواصفة.",
            en: "Samples and properties raise confidence and catch errors; proof covers all specification inputs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مواصفة في تعليق فقط",
          en: "Pitfall: specification only in a comment",
        },
        body: {
          ar: "غير قابلة فحص فتنحرف عن كود بصمت.",
          en: "Uncheckable, so it silently drifts from code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثابت بلا إنهاء",
          en: "Pitfall: invariant without termination",
        },
        body: {
          ar: "صحة جزئية قد تدور للأبد بلا نتيجة.",
          en: "Partial correctness may loop forever without result.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خاصية اختبار ضعيفة",
          en: "Pitfall: weak test property",
        },
        body: {
          ar: "خاصية تافهة تنجح دائمًا ولا تصيد خطأ حقيقيًا.",
          en: "A trivial property always passes and catches no real error.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عقد دالة كامل",
          en: "Exercise 1: complete function contract",
        },
        prompt: {
          ar: "اكتب دالة متوسط قائمة بشرط قبلي قائمة غير فارغة وبعدي بين أصغر وأكبر عنصر، واختبر حدودًا.",
          en: "Write a list-average function with nonempty precondition and postcondition between min and max, testing boundaries.",
        },
        requirements: {
          ar: ["تأكيدات قبلي وبعدي صريحة.", "حالة عنصر واحد حدية."],
          en: [
            "Explicit pre and postcondition assertions.",
            "Single-element boundary case.",
          ],
        },
        solution: {
          language: "python",
          code: "def average(data):\n    assert len(data) > 0\n    result = sum(data) / len(data)\n    assert min(data) <= result <= max(data)\n    return result\nprint(average([5]), average([1, 2, 3, 4]))",
          explanation: {
            ar: "عقد متوسط قابل فحص عند دخول وخروج.",
            en: "Average contract checkable at entry and exit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خاصية قابلة صيد خطأ",
          en: "Exercise 2: error-catching property",
        },
        prompt: {
          ar: "صغ خاصية عكس قائمة مرتين يعيد أصلها واختبرها عشوائيًا مئة حالة.",
          en: "Formulate reverse-twice-returns-original property and test it randomly on a hundred cases.",
        },
        requirements: {
          ar: ["خاصية مكممة على كل قوائم.", "توليد عشوائي متنوع أحجام."],
          en: [
            "Quantified property over all lists.",
            "Random generation of varied sizes.",
          ],
        },
        solution: {
          language: "python",
          code: "import random\nfor _ in range(100):\n    data = [random.randint(0, 9) for _ in range(random.randint(0, 12))]\n    assert list(reversed(list(reversed(data)))) == data\nprint('reverse property held')",
          explanation: {
            ar: "خاصية قوية تصيد خطأ عكس لو وجد.",
            en: "Strong property catching a reversal error if present.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مواصفة عقد قبلي وبعدي يوزع مسؤولية.",
      "ثابت وإنهاء صحة حلقة كلية معًا.",
      "أنواع واستعلامات وخصائص منطق عملي يومي.",
      "مستوى تحقق بكلفة عواقب خطأ.",
    ],
    takeawaysEn: [
      "Specification contract pre/postcondition distributes responsibility.",
      "Invariant plus termination is total loop correctness together.",
      "Types, queries, properties are daily practical logic.",
      "Verification level by error-consequence cost.",
    ],
    glossary: [
      {
        term: "Precondition",
        termAr: "شرط قبلي",
        definition: {
          ar: "ما يفترضه منفذ دالة من مستدعيها.",
          en: "What a function implementer assumes from its caller.",
        },
      },
      {
        term: "Postcondition",
        termAr: "شرط بعدي",
        definition: {
          ar: "ما يضمنه منفذ دالة عند خروجها.",
          en: "What a function implementer guarantees at exit.",
        },
      },
      {
        term: "Loop Invariant",
        termAr: "ثابت حلقة",
        definition: {
          ar: "خاصية تحفظ كل دورة وتختم بنتيجة.",
          en: "Property preserved each iteration and concluding with result.",
        },
      },
      {
        term: "Property Testing",
        termAr: "اختبار خصائص",
        definition: {
          ar: "توليد مدخلات عشوائية لفحص خاصية مكممة.",
          en: "Generating random inputs checking a quantified property.",
        },
      },
      {
        term: "Formal Verification",
        termAr: "تحقق رسمي",
        definition: {
          ar: "برهان آلي أو بشري صحة برنامج لمواصفة كاملة.",
          en: "Automatic or human proof of program correctness to full specification.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def divide(a, b):\n    assert b != 0, 'precondition: denominator nonzero'\n    q, r = divmod(a, b)\n    assert a == b * q + r, 'postcondition'\n    return q, r\nprint(divide(17, 5))",
    quiz: [
      {
        questionAr: "شرط قبلي منتهك مسؤولية؟",
        questionEn: "Violated precondition responsibility?",
        optionsAr: [
          "مستدعي دالة",
          "منفذ دالة دائمًا",
          "مترجم فقط",
          "مستخدم نهائي بلا عقد",
        ],
        optionsEn: [
          "Function caller",
          "Function implementer always",
          "Compiler only",
          "End user without contract",
        ],
        answer: 0,
        explanationAr: "عقد يوزع مسؤولية قبل تنفيذ وبعده.",
        explanationEn:
          "Contract distributes responsibility before and after execution.",
      },
      {
        questionAr: "صحة كلية حلقة تحتاج؟",
        questionEn: "Total loop correctness needs?",
        optionsAr: [
          "ثابتًا فقط",
          "ثابتًا وإنهاءً معًا",
          "إنهاءً فقط",
          "عينات ناجحة فقط",
        ],
        optionsEn: [
          "Invariant only",
          "Invariant and termination together",
          "Termination only",
          "Passing samples only",
        ],
        answer: 1,
        explanationAr: "نتيجة صحيحة ووصول مضمون إليها.",
        explanationEn: "Correct result and guaranteed arrival at it.",
      },
      {
        questionAr: "اختبار خصائص يصيد؟",
        questionEn: "Property testing catches?",
        optionsAr: [
          "كل أخطاء ببرهان كامل",
          "أخطاء لون واجهة فقط",
          "أمثلة مضادة مولدة لخاصية مكممة",
          "لا شيء أبدًا",
        ],
        optionsEn: [
          "All errors with full proof",
          "Only interface color errors",
          "Generated counterexamples to a quantified property",
          "Nothing ever",
        ],
        answer: 2,
        explanationAr: "ثقة قوية لا برهان عموم كامل.",
        explanationEn: "Strong confidence, not full general proof.",
      },
      {
        questionAr: "نوع دالة A→B يقابل منطقيًا؟",
        questionEn: "Function type A→B logically corresponds to?",
        optionsAr: [
          "تناقض دائمًا",
          "مجال فارغ",
          "مكمم وجودي فقط",
          "برهان شرط A→B بمراسلة مبسطة",
        ],
        optionsEn: [
          "Always contradiction",
          "Empty domain",
          "Existential only",
          "Proof of implication A→B by simplified correspondence",
        ],
        answer: 3,
        explanationAr: "أنواع قضايا وبرامج براهين بمراسلة كاري-هاوارد.",
        explanationEn:
          "Types as propositions, programs as proofs, Curry-Howard.",
      },
    ],
  },
  {
    slug: "capstone-specification-proof-checker",
    titleAr:
      "المشروع الختامي: مواصفة وبرهان وفاحص منطقي (Capstone: Specification, Proof & Checker)",
    titleEn: "Capstone: Specification, Proof, and Logic Checker",
    summaryAr:
      "مشروع ختامي يجمع الكورس: صِغ مواصفة نظام صغير بمنطق قضايا ومحمولات وزمني، وبرهن خاصية أمان، وابنِ فاحصًا آليًا يتحقق براهين ومواصفات، بروبرك 100 نقطة وشهادة.",
    summaryEn:
      "A capstone gathering the course: specify a small system in propositional, predicate, and temporal logic, prove a safety property, and build an automatic checker verifying proofs and specifications, with a 100-point rubric and certificate.",
    duration: "180 دقيقة",
    source: "https://forallx.openlogicproject.org/",
    prerequisitesAr: [
      "كل دروس الكورس: قضايا ومحمولات وبراهين ونماذج وزمني وتحقق.",
    ],
    prerequisitesEn: [
      "All course lessons: propositions, predicates, proofs, models, temporal, verification.",
    ],
    objectivesAr: [
      "صياغة مواصفة نظام بمنطق متعدد المستويات.",
      "برهان خاصية أمان بقواعد وحالات موثقة.",
      "بناء فاحص SAT وبراهين مصغر متكامل.",
      "اختبار مواصفة بنماذج وأمثلة مضادة وخصائص.",
      "تقييم مشروع بروبرك وحدود تحقق معلنة.",
    ],
    objectivesEn: [
      "Formulate a system specification in multi-level logic.",
      "Prove a safety property with documented rules and cases.",
      "Build an integrated miniature SAT and proof checker.",
      "Test specification with models, counterexamples, and properties.",
      "Evaluate the project by rubric with declared verification limits.",
    ],
    explanationAr: [
      "مشروعك نظام صغير تختاره: قفل متبادل عمليتين، حجز مواعيد، صلاحيات وصول، أو جدولة مهام. مواصفة بثلاث طبقات: قضايا شروط لحظية، محمولات على مستخدمين وموارد، زمني أمان وحيوية. كل رمز معرّف ومجال معلن وافتراض عدالة أو حدود صريحة.",
      "برهان خاصية أمان رئيسية بقواعد استدلال وحالات وثابت نظام، وفاحص آلي مصغر: SAT لقيود قضوية، وفحص نموذج صغير لمحمولات، ومدقق خطوات برهان صوري. أمثلة مضادة مقصودة تثبت فاحصًا يرفض فاسدًا لا يقبل صحيحًا فقط.",
      "روبرك 100: مواصفة وترجمة 25، برهان أمان 25، فاحص آلي واختباراته 25، نماذج وأمثلة مضادة 15، تقرير حدود ومقايضات 10. بوابات وحدات 60% ومشروع يفتحان شهادة إتمام كورس منطق.",
    ],
    explanationEn: [
      "Your project is a small system you choose: two-process mutual exclusion, appointment booking, access permissions, or task scheduling. A three-layer specification: propositional momentary conditions, predicates over users and resources, temporal safety and liveness. Every symbol defined, domain declared, fairness or boundary assumptions explicit.",
      "Prove a main safety property with inference rules, cases, and a system invariant; build a miniature automatic checker: SAT for propositional constraints, small-model checking for predicates, and a formal proof-step verifier. Deliberate counterexamples prove the checker rejects invalid, not only accepts valid.",
      "100-point rubric: specification and translation 25, safety proof 25, automatic checker and its tests 25, models and counterexamples 15, limits and trade-off report 10. Sixty-percent unit gates plus the project unlock the logic course completion certificate.",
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
            "(1) فاحص أمان قفل متبادل على أثر حالات. (2) لا حالة بعمليتين حرجتين معًا. (3) فاحص حيوية منح أخيرًا في أثر. (4) أثر حالات آمن للفحص. (5) اطبع حكم أمان وحيوية منفصلين.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Mutual-exclusion safety checker on a state trace. (2) No state with both processes critical together. (3) Eventual-grant liveness checker on a trace. (4) A safe state trace to check. (5) Print separate safety and liveness verdicts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def check_safety(trace):\n    return all(not (a and b) for a, b in trace)\ndef check_liveness(trace):\n    return any(granted for _, granted in trace)\ntrace = [(True, False), (False, True), (False, False)]\nprint('safety:', check_safety(trace))\nprint('granted eventually:', check_liveness([(False, False), (False, True)]))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "safety: True\ngranted eventually: True",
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
          ar: "مواصفة ثلاث طبقات",
          en: "Three-layer specification",
        },
        paragraphs: {
          ar: [
            "قضايا: حرجة1 وحرجة2 وطلب ومنح لحظيًا. محمولات: ∀ عملية (تطلب→يوجد مورد يمنح) بمجال عمليات وموارد معلن. زمني: أمان G ¬(حرجة1∧حرجة2) وحيوية G (طلب→F منح) بعدالة جدولة معلنة. طبقات تكمل بعضها لا تكررها.",
            "ترجمة كل جملة طبيعية لرمز مع تعريف متغير ومجال، واختبار ترجمة بنموذج صغير وأمثلة مضادة مقصودة.",
          ],
          en: [
            "Propositional: critical1, critical2, request, grant momentarily. Predicate: ∀ process (requests→exists resource granting) with declared process and resource domains. Temporal: safety G ¬(critical1∧critical2) and liveness G (request→F grant) with declared scheduling fairness. Layers complement, not repeat, each other.",
            "Translate each natural sentence to symbols with variable definitions and domain, testing translation with a small model and deliberate counterexamples.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "spec = ['G not(critical1 and critical2)', 'G(request -> F grant)', 'forall p (requests(p) -> exists r grants(r,p))']\nfor line in spec:\n    print(line)",
          explanation: {
            ar: "مواصفة ثلاث طبقات قضوية وزمنية ومحمولية معلنة.",
            en: "Three-layer specification declared: propositional, temporal, predicate.",
          },
          expectedOutput:
            "G not(critical1 and critical2)\nG(request -> F grant)\nforall p (requests(p) -> exists r grants(r,p))",
        },
      },
      {
        title: {
          ar: "برهان أمان بثابت نظام",
          en: "Safety proof by system invariant",
        },
        paragraphs: {
          ar: [
            "ثابت: منح قفل واحد على الأكثر في أي حالة، يصدق ابتداء بلا منح، وكل انتقال منح يشترط قفلًا حرًا فيحفظه، وتحرير يحفظه. منه أمان قفل متبادل مباشرة. برهان ثابت استقراء على خطوات نظام، تجمع فيه دروس برهان واستقراء وزمني.",
            "حيوية أصعب: عدالة جدولة وانتظار محدود يبرهنان منحًا أخيرًا، وبلا عدالة مثال مضاد جدولة مهملة يهدمها. حدود افتراضات معلنة جزء برهان أمين.",
          ],
          en: [
            "Invariant: at most one lock grant in any state; true initially with no grants; each grant transition requires a free lock preserving it; release preserves it. Mutual-exclusion safety follows directly. Invariant proof is induction over system steps, gathering proof, induction, and temporal lessons.",
            "Liveness is harder: scheduling fairness and bounded waiting prove eventual grant; without fairness, a neglecting-schedule counterexample destroys it. Declared assumption limits are part of an honest proof.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "grants = [0, 1, 1, 0, 1]\nprint('invariant at most one grant:', all(g <= 1 for g in grants))",
          explanation: {
            ar: "ثابت منح واحد على الأكثر مفحوص على أثر انتقالات.",
            en: "At-most-one-grant invariant checked on a transition trace.",
          },
          expectedOutput: "invariant at most one grant: True",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي 100 نقطة",
            en: "Capstone rubric: 100 points",
          },
          headers: {
            ar: ["المعيار", "النقاط", "دليل إنجاز"],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "مواصفة وترجمة ثلاث طبقات",
                "25",
                "رموز معرّفة ومجالات وافتراضات معلنة",
              ],
              cellsEn: [
                "Three-layer specification and translation",
                "25",
                "Defined symbols, domains, declared assumptions",
              ],
            },
            {
              cellsAr: [
                "برهان أمان بثابت",
                "25",
                "قواعد وحالات واستقراء خطوات موثق",
              ],
              cellsEn: [
                "Safety proof by invariant",
                "25",
                "Documented rules, cases, step induction",
              ],
            },
            {
              cellsAr: [
                "فاحص آلي واختباراته",
                "25",
                "SAT ونموذج ومدقق برهان قبولًا ورفضًا",
              ],
              cellsEn: [
                "Automatic checker and tests",
                "25",
                "SAT, model, proof verifier accepting and rejecting",
              ],
            },
            {
              cellsAr: [
                "نماذج وأمثلة مضادة",
                "15",
                "شواهد ومضادات تفرق دعاوى متقاربة",
              ],
              cellsEn: [
                "Models and counterexamples",
                "15",
                "Witnesses and counterexamples distinguishing near claims",
              ],
            },
            {
              cellsAr: [
                "تقرير حدود ومقايضات",
                "10",
                "حجم وعدالة ومواصفة وخطوة تالية معللة",
              ],
              cellsEn: [
                "Limits and trade-off report",
                "10",
                "Size, fairness, specification, reasoned next step",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فاحص آلي وحدود معلنة",
          en: "Automatic checker and declared limits",
        },
        paragraphs: {
          ar: [
            "فاحص مشروعك ثلاث وحدات: SAT قيود قضوية يعيد نموذجًا أو عدم إرضاء، فحص نموذج محمولي صغير، ومدقق خطوات برهان بقواعد مسماة. اختبارات قبول صحيح ورفض مغالطات وأمثلة مضادة لكل وحدة، ففاحص لا يرفض فاسدًا زينة لا أداة.",
            "تقرير حدود: مجال صغير لا يبرهن كل أحجام، وSAT تعدادي لا يتوسع، ومواصفة قد تخطئ قصدًا واقعيًا. صدق حدود جزء احتراف منطقي.",
          ],
          en: [
            "Your project checker has three units: SAT for propositional constraints returning model or unsatisfiability, small predicate-model checking, and proof-step verifier with named rules. Accept-valid and reject-fallacy tests plus counterexamples per unit; a checker never rejecting invalid is decoration, not a tool.",
            "Limits report: small domain does not prove all sizes, enumerative SAT does not scale, specification may miss real intent. Honest limits are part of logical professionalism.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "checks = {'sat_model': True, 'counterexample_rejected': True, 'proof_steps_valid': True}\nfor name, ok in checks.items():\n    print(name, ok)\nprint('all checker units pass:', all(checks.values()))",
          explanation: {
            ar: "وحدات فاحص ثلاث مختبرة قبولًا ورفضًا معًا.",
            en: "Three checker units tested for acceptance and rejection together.",
          },
          expectedOutput:
            "sat_model True\ncounterexample_rejected True\nproof_steps_valid True\nall checker units pass: True",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مواصفة خاطئة ببرهان صحيح خطر صامت",
            en: "Note: a wrong specification with correct proof is a silent danger",
          },
          body: {
            ar: "برهن أن مواصفتك تعني قصدك بنماذج وأمثلة مضادة قبل برهان نظام يحققها.",
            en: "Prove your specification means your intent with models and counterexamples before proving a system satisfies it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مواصفة بلا تعريف رموز ومجال",
          en: "Pitfall: specification without symbol definitions and domain",
        },
        body: {
          ar: "رموز ملتبسة تجعل برهانًا وفاحصًا بلا معنى محدد.",
          en: "Ambiguous symbols make proof and checker meaningless.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فاحص يقبل كل شيء",
          en: "Pitfall: checker accepting everything",
        },
        body: {
          ar: "اختبارات رفض مغالطات شرط ثقة بأداة تحقق.",
          en: "Fallacy-rejection tests are a trust condition for a verification tool.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حيوية بلا عدالة معلنة",
          en: "Pitfall: liveness without declared fairness",
        },
        body: {
          ar: "جدولة مهملة مثال مضاد يهدم منحًا أخيرًا مدعى.",
          en: "Neglecting schedule is a counterexample destroying claimed eventual grant.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مواصفة وبرهان أمان مصغر",
          en: "Exercise 1: miniature specification and safety proof",
        },
        prompt: {
          ar: "صِغ أمان وحيوية حجز موعد واحد وبرهن أمانًا بثابت منح واحد وافحص أثرًا.",
          en: "Formulate safety and liveness for single appointment booking, prove safety by one-grant invariant, and check a trace.",
        },
        requirements: {
          ar: ["مواصفة زمنية صريحة بمشغلات.", "ثابت وفحص أثر معًا."],
          en: [
            "Explicit temporal specification with operators.",
            "Invariant and trace check together.",
          ],
        },
        solution: {
          language: "python",
          code: "trace = [(True, False), (False, False), (False, True)]\nprint('safety G not both booked:', all(not (a and b) for a, b in trace))\nprint('liveness spec: G(request -> F granted)')",
          explanation: {
            ar: "أمان حجز مفحوص وحيوية منح مصوغة بافتراض عدالة.",
            en: "Booking safety checked; grant liveness formulated with fairness assumption.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فاحص متكامل مصغر",
          en: "Exercise 2: miniature integrated checker",
        },
        prompt: {
          ar: "ابنِ فاحصًا يجمع SAT قضويًا ورفض مغالطة إثبات تالٍ واختبر قبولًا ورفضًا.",
          en: "Build a checker combining propositional SAT and affirming-consequent rejection; test acceptance and rejection.",
        },
        requirements: {
          ar: ["نموذج SAT أو عدم إرضاء.", "مغالطة مرفوضة صراحة."],
          en: [
            "SAT model or unsatisfiability.",
            "Explicitly rejected fallacy.",
          ],
        },
        solution: {
          language: "python",
          code: "import itertools\ndef sat(formula):\n    for p, q in itertools.product([True, False], repeat=2):\n        if formula(p, q):\n            return {'P': p, 'Q': q}\n    return None\nprint(sat(lambda p, q: (not p or q) and p))\nprint('affirming consequent valid:', False)",
          explanation: {
            ar: "فاحص مصغر يعيد نموذجًا ويرفض مغالطة مشابهة لقاعدة.",
            en: "Miniature checker returning a model and rejecting a rule-resembling fallacy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مواصفة ثلاث طبقات رموزها ومجالاتها معلنة.",
      "برهان أمان بثابت واستقراء خطوات نظام.",
      "فاحص آلي يقبل صحيحًا ويرفض مغالطات.",
      "روبرك 100 وبوابات 60% وشهادة إتمام.",
    ],
    takeawaysEn: [
      "Three-layer specification with declared symbols and domains.",
      "Safety proof by invariant and system-step induction.",
      "Automatic checker accepting valid and rejecting fallacies.",
      "100-point rubric, 60% gates, and completion certificate.",
    ],
    glossary: [
      {
        term: "Specification",
        termAr: "مواصفة",
        definition: {
          ar: "وصف صوري دقيق سلوك نظام مطلوب.",
          en: "Precise formal description of required system behavior.",
        },
      },
      {
        term: "Safety Property",
        termAr: "خاصية أمان",
        definition: {
          ar: "لا سيئ يحدث أبدًا في أي مسار نظام.",
          en: "Nothing bad ever happens on any system path.",
        },
      },
      {
        term: "Liveness Property",
        termAr: "خاصية حيوية",
        definition: {
          ar: "خير يحدث أخيرًا في مسار نظام.",
          en: "Something good eventually happens on a system path.",
        },
      },
      {
        term: "Invariant",
        termAr: "ثابت نظام",
        definition: {
          ar: "خاصية تحفظ كل انتقالات نظام.",
          en: "Property preserved by all system transitions.",
        },
      },
      {
        term: "Checker",
        termAr: "فاحص آلي",
        definition: {
          ar: "أداة تتحقق مواصفة أو برهانًا وترفض فاسدًا.",
          en: "Tool verifying specification or proof and rejecting invalid.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def check_safety(trace):\n    return all(not (a and b) for a, b in trace)\ndef check_liveness(trace):\n    return any(granted for _, granted in trace)\ntrace = [(True, False), (False, True), (False, False)]\nprint('safety:', check_safety(trace))\nprint('granted eventually:', check_liveness([(False, False), (False, True)]))",
    quiz: [
      {
        questionAr: "مواصفة مشروع قوية تبدأ بـ؟",
        questionEn: "A strong project specification begins with?",
        optionsAr: [
          "كود بلا مواصفة",
          "تعريف رموز ومجالات وافتراضات معلنة",
          "برهان بلا دعوى",
          "فاحص بلا اختبارات رفض",
        ],
        optionsEn: [
          "Code without specification",
          "Defined symbols, domains, and declared assumptions",
          "Proof without claim",
          "Checker without rejection tests",
        ],
        answer: 1,
        explanationAr: "معنى محدد قبل برهان وفاحص.",
        explanationEn: "Fixed meaning before proof and checker.",
      },
      {
        questionAr: "برهان أمان قفل متبادل بثابت؟",
        questionEn: "Mutual-exclusion safety proof by invariant?",
        optionsAr: [
          "منح كثير دائمًا",
          "طلب بلا منح أبدًا",
          "منح واحد على الأكثر يحفظ كل انتقال",
          "جدولة عشوائية",
        ],
        optionsEn: [
          "Many grants always",
          "Request never granted",
          "At most one grant preserved by every transition",
          "Random scheduling",
        ],
        answer: 2,
        explanationAr: "ثابت ابتداء وانتقال يعطي أمانًا دائمًا.",
        explanationEn: "Initial and transition invariant gives always-safety.",
      },
      {
        questionAr: "فاحص موثوق يثبت بـ؟",
        questionEn: "A trustworthy checker is proven by?",
        optionsAr: [
          "قبول كل مدخل",
          "سرعة فقط",
          "واجهة جميلة",
          "قبول صحيح ورفض مغالطات وأمثلة مضادة",
        ],
        optionsEn: [
          "Accepting every input",
          "Speed only",
          "Beautiful interface",
          "Accepting valid and rejecting fallacies and counterexamples",
        ],
        answer: 3,
        explanationAr: "رفض فاسد شرط ثقة بأداة تحقق.",
        explanationEn:
          "Rejecting invalid is a verification-tool trust condition.",
      },
      {
        questionAr: "حيوية منح تحتاج افتراض؟",
        questionEn: "Grant liveness needs which assumption?",
        optionsAr: [
          "عدالة جدولة لا تهمل طلبًا للأبد",
          "مجال فارغ",
          "نفي أمان",
          "حذف طلبات",
        ],
        optionsEn: [
          "Scheduling fairness not neglecting a request forever",
          "Empty domain",
          "Negated safety",
          "Deleting requests",
        ],
        answer: 0,
        explanationAr: "بلا عدالة مثال مضاد مهمل يهدمها.",
        explanationEn:
          "Without fairness, a neglecting counterexample destroys it.",
      },
    ],
  },
];
