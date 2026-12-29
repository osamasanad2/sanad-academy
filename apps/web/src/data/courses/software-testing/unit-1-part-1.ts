import type { CourseLesson } from "@/data/course-types";

export const softwareTestingUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-a-bug-what-is-a-test",
    titleAr: "ما الخطأ البرمجي (Bug) وما الاختبار (Test)؟ من الصفر تمامًا",
    titleEn: "What is a bug and what is a test? From absolute zero",
    summaryAr:
      "أول درس في اختبار البرمجيات وضمان الجودة (Software Testing & QA) لمن لم يختبر شيئًا من قبل: الخطأ البرمجي (Bug) هو أن يفعل البرنامج شيئًا غير ما اتفقنا أنه يجب أن يفعله، والاختبار (Test) هو أن نجرّب البرنامج بخطوات واضحة ونقارن ما حدث فعلًا بما كان يجب أن يحدث. نبدأ بمثال متجر صغير يعمل أمامك، ثم نفرّق بين الخطأ البشري والعيب والفشل، وبين ضمان الجودة ومراقبة الجودة، ولماذا لا يستطيع الاختبار إثبات غياب كل الأخطاء.",
    summaryEn:
      "The first lesson in Software Testing & QA for someone who has never tested anything: a bug is the program doing something other than what we agreed it should do, and a test is trying the program with clear steps and comparing what actually happened with what should have happened. We start with a small store example that runs in front of you, then separate human error, defect, and failure, quality assurance from quality control, and why testing can never prove there are no bugs.",
    duration: "70 دقيقة",
    source: "https://glossary.istqb.org/en_US/search",
    prerequisitesAr: [
      "لا متطلبات سابقة: هذا الكورس يبدأ من الصفر، ولا يفترض أنك كتبت كودًا من قبل؛ كل مصطلح يُشرح عند أول ذكر.",
      "مثالنا الجاري طوال الكورس: «متجر سند» (Sanad Store)، متجر إلكتروني صغير فيه تسجيل دخول وسلة وخصم ودفع.",
    ],
    prerequisitesEn: [
      "No prerequisites: this course starts from zero and assumes no prior coding; every term is explained at first use.",
      "Our running example throughout the course: Sanad Store, a small online shop with login, cart, discount, and checkout.",
    ],
    objectivesAr: [
      "تعريف الخطأ البرمجي (Bug) والاختبار (Test) بلغة بسيطة دون مصطلحات غامضة.",
      "التمييز بين الخطأ البشري (Error) والعيب في الكود (Defect) والفشل الظاهر للمستخدم (Failure).",
      "التمييز بين ضمان الجودة (Quality Assurance) ومراقبة الجودة (Quality Control) والاختبار نفسه.",
      "تنفيذ أول فحص يدوي صغير: خطوات، نتيجة متوقعة، نتيجة فعلية، وحكم ناجح أو فاشل.",
      "شرح لماذا الاختبار يقلل الخطر ولا يثبت أن البرنامج خالٍ من الأخطاء تمامًا.",
    ],
    objectivesEn: [
      "Define bug and test in plain language with no jargon.",
      "Distinguish human error, defect in code, and failure seen by the user.",
      "Distinguish quality assurance, quality control, and testing itself.",
      "Run a first small manual check: steps, expected result, actual result, pass/fail verdict.",
      "Explain why testing reduces risk but cannot prove a program is completely bug-free.",
    ],
    explanationAr: [
      "تخيّل آلة حاسبة في متجر: طلبتَ خصمًا قدره عشرة بالمئة على منتج سعره مئة، فأظهرت تسعين. هذا صحيح. ولو أظهرت مئة وعشرة، فهذا خطأ برمجي (Bug): البرنامج فعل غير ما اتفقنا عليه. لاحظ أن كلمة «اتفقنا» مهمة؛ فلا يوجد خطأ بلا توقع واضح: متطلب مكتوب، أو تصميم، أو منطق بديهي مثل أن الخصم ينقص السعر لا يزيده. أول مهارة للمختبر ليست الضغط على الأزرار، بل سؤال: ما الذي كان يجب أن يحدث بالضبط؟",
      "الاختبار (Test) إذن مقارنة منظمة: نجهّز حالة معروفة، ننفّذ خطوات محددة، ثم نقارن النتيجة الفعلية (Actual Result) بالنتيجة المتوقعة (Expected Result). إن تطابقتا فالاختبار ناجح (Pass)، وإن اختلفتا فهو فاشل (Fail) ووجدنا مرشحًا لخطأ. كلمة «منظمة» تعني أن شخصًا آخر يستطيع إعادة الخطوات نفسها ويصل إلى النتيجة نفسها؛ أما التجول العشوائي في التطبيق فقد يكشف أخطاء، لكنه لا يثبت ما غطّيناه ولا ما فاتنا.",
      "ثلاث كلمات يخلط بينها المبتدئون: الخطأ البشري (Error) هو أن يغلط إنسان، كأن يكتب المبرمج علامة جمع بدل طرح. العيب (Defect) هو الخلل المستقر في الكود أو التصميم نتيجة ذلك. الفشل (Failure) هو ما يراه المستخدم حين يعمل البرنامج بالعيب فيظهر سعر خاطئ. قد يوجد عيب لا يفشل أبدًا إن لم يُنفَّذ مساره، وقد يفشل البرنامج لسبب خارجي كقطع الشبكة دون عيب فيه. هذا التفريق يوجّه الإصلاح: نصلح العيب، ونمنع تكرار الخطأ البشري بمراجعة أو قائمة تحقق.",
      "ضمان الجودة (QA) أوسع من الاختبار: هو كل ما يمنع الأخطاء قبل وقوعها، كوضوح المتطلبات ومراجعة التصميم وقوائم التحقق. مراقبة الجودة (QC) هي فحص المنتج نفسه لاكتشاف العيوب، والاختبار جزء منها. وأخيرًا قاعدة ذهبية من مبادئ الاختبار السبعة لدى ISTQB: الاختبار يُظهر وجود الأخطاء ولا يثبت غيابها؛ فعدد المدخلات الممكنة هائل، ونحن نختار عينة ذكية تخفض الخطر إلى مستوى مقبول، لا عينة تعد بالكمال.",
    ],
    explanationEn: [
      "Imagine a store calculator: you asked for a ten percent discount on a product priced at one hundred, and it showed ninety. Correct. If it showed one hundred and ten, that is a bug: the program did something other than what we agreed. Notice 'agreed' matters; there is no bug without a clear expectation: a written requirement, a design, or obvious logic such as a discount lowering the price, not raising it. A tester's first skill is not pressing buttons, but asking: exactly what should have happened?",
      "A test is therefore an organized comparison: prepare a known state, perform defined steps, then compare the actual result with the expected result. If they match, the test passes; if they differ, it fails and we have a bug candidate. 'Organized' means another person can repeat the same steps and reach the same result; random wandering through an app may reveal bugs, but it proves neither what we covered nor what we missed.",
      "Three words beginners mix up: an error is a human mistake, such as a programmer writing plus instead of minus. A defect is the flaw settled in code or design as a result. A failure is what the user sees when the program runs with the defect and shows a wrong price. A defect may never cause a failure if its path never runs, and a program may fail from an external cause like a network cut with no defect in it. This distinction directs the fix: repair the defect, and prevent the human error recurring with reviews or checklists.",
      "Quality assurance (QA) is wider than testing: everything that prevents bugs before they happen, such as clear requirements, design reviews, and checklists. Quality control (QC) inspects the product itself to find defects, and testing is part of it. Finally, a golden rule from ISTQB's seven testing principles: testing shows the presence of defects, not their absence; possible inputs are vast, and we choose a smart sample that lowers risk to an acceptable level, not one that promises perfection.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خصم متجر سند",
          en: "Start here: an easy example first — the Sanad Store discount",
        },
        paragraphs: {
          ar: [
            "قبل أي نظرية، جرّب بنفسك. المتطلب المتفق عليه: «خصم عشرة بالمئة على سعر مئة يعطي تسعين». الكود التالي يحسب الخصم بطريقة خاطئة عمدًا: يجمع بدل أن يطرح. مهمتك كمختبر ليست إصلاحه الآن، بل ملاحظة الفرق بين المتوقع والفعلي وتسميته بدقة.",
            "شرح سطرًا سطرًا: (1) price = 100 يعني خزّن السعر مئة في متغير اسمه price، وعلامة = هنا تعني «خزّن» لا «يساوي» رياضيًا. (2) discount_rate = 0.10 يعني نسبة الخصم عشرة بالمئة مكتوبة كسرًا عشريًا. (3) final_price = price + price * discount_rate يحسب السعر زائد قيمة الخصم، وعلامة * تعني ضربًا؛ هنا العيب: كان يجب الطرح بعلامة -. (4) print تطبع النتيجة الفعلية لتقارنها بالمتوقعة تسعين. غيّر + إلى - وشغّل مجددًا ولاحظ أن النتيجة تصبح 90.0، فتتحول الحالة من فشل إلى نجاح.",
          ],
          en: [
            "Before any theory, try it yourself. The agreed requirement: 'a ten percent discount on a price of one hundred gives ninety.' The code below computes the discount wrongly on purpose: it adds instead of subtracting. Your job as tester is not to fix it yet, but to notice the gap between expected and actual and name it precisely.",
            "Line by line: (1) price = 100 stores the price one hundred in a variable named price; = here means 'store', not mathematical equality. (2) discount_rate = 0.10 stores ten percent as a decimal fraction. (3) final_price = price + price * discount_rate computes price plus the discount amount, where * means multiply; here is the defect: it should subtract with -. (4) print shows the actual result to compare with the expected ninety. Change + to -, run again, and the result becomes 90.0, turning failure into pass.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "price = 100\ndiscount_rate = 0.10\nfinal_price = price + price * discount_rate\nprint(final_price)",
          explanation: {
            ar: "مثال الخصم الخاطئ: المتوقع 90 والفعلي 110، فالحكم فشل ووجدنا عيبًا.",
            en: "The wrong discount: expected 90, actual 110, verdict fail, defect found.",
          },
          expectedOutput: "110.0",
        },
        table: {
          title: {
            ar: "قرار: أي كلمة أستخدم؟",
            en: "Decision: which word do I use?",
          },
          headers: {
            ar: ["الموقف", "الكلمة الصحيحة", "مثال متجر سند"],
            en: ["Situation", "Correct word", "Sanad Store example"],
          },
          rows: [
            {
              cellsAr: [
                "إنسان غلط أثناء العمل",
                "خطأ بشري (Error)",
                "المبرمج كتب + بدل -",
              ],
              cellsEn: [
                "A human slipped while working",
                "Error",
                "Programmer wrote + instead of -",
              ],
            },
            {
              cellsAr: [
                "خلل مستقر في الكود",
                "عيب (Defect/Bug)",
                "معادلة الخصم تجمع ولا تطرح",
              ],
              cellsEn: [
                "A flaw settled in code",
                "Defect/Bug",
                "Discount formula adds, not subtracts",
              ],
            },
            {
              cellsAr: [
                "المستخدم رأى نتيجة خاطئة",
                "فشل (Failure)",
                "السعر ظهر 110 بدل 90",
              ],
              cellsEn: [
                "User saw a wrong result",
                "Failure",
                "Price showed 110 instead of 90",
              ],
            },
            {
              cellsAr: [
                "منع قبل الوقوع",
                "ضمان جودة (QA)",
                "مراجعة متطلب الخصم قبل البرمجة",
              ],
              cellsEn: [
                "Prevention before it happens",
                "Quality assurance (QA)",
                "Reviewing the discount requirement before coding",
              ],
            },
            {
              cellsAr: [
                "فحص المنتج لاكتشاف عيب",
                "مراقبة جودة/اختبار (QC/Test)",
                "تنفيذ حالة الخصم ومقارنة النتيجة",
              ],
              cellsEn: [
                "Inspecting product to find defects",
                "Quality control / test",
                "Running the discount case and comparing",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا توقع واضح، لا حكم",
            en: "Note: no clear expectation, no verdict",
          },
          body: {
            ar: "إن لم تعرف ما يجب أن يحدث، فأنت تستكشف لا تختبر. اسأل عن المتطلب أولًا، أو وثّق افتراضك صراحة قبل إعلان وجود خطأ.",
            en: "If you do not know what should happen, you are exploring, not testing. Ask for the requirement first, or document your assumption before declaring a bug.",
          },
        },
      },
      {
        title: {
          ar: "التحقق والتصديق: هل بنينا المنتج صح، وهل بنينا المنتج الصحيح؟",
          en: "Verification and validation: did we build it right, and did we build the right thing?",
        },
        paragraphs: {
          ar: [
            "سؤالان مختلفان يلخصان الجودة: التحقق (Verification) يسأل «هل بنينا المنتج وفق المواصفات؟» كأن يعمل الخصم كما في المستند. التصديق (Validation) يسأل «هل بنينا المنتج الصحيح للمستخدم؟» كأن يفهم المتسوق الخصم أصلًا ويجده في مكانه المتوقع. قد ينجح الأول ويفشل الثاني: خصم محسوب بدقة لكنه مخفي في صفحة لا يصلها أحد.",
            "لهذا يشارك المختبر مبكرًا: يراجع المتطلبات قبل البرمجة فيكتشف الغموض رخيصًا، ويختبر المنتج بعد بنائه فيكتشف العيوب، ويجرب رحلة المستخدم كاملة فيكتشف مشاكل القيمة والاستخدام. كلفة إصلاح غموض في مستند دقائق، وكلفة إصلاحه بعد الإطلاق قد تشمل بيانات خاطئة واعتذارات واستردادات.",
          ],
          en: [
            "Two different questions summarize quality: verification asks 'did we build the product according to specifications?' such as the discount working as documented. Validation asks 'did we build the right product for the user?' such as shoppers understanding the discount and finding it where expected. The first can pass while the second fails: a precisely computed discount hidden on a page nobody reaches.",
            "That is why testers join early: they review requirements before coding and catch ambiguity cheaply, test the product after it is built and catch defects, and walk the full user journey to catch value and usability problems. Fixing ambiguity in a document costs minutes; fixing it after release can include wrong data, apologies, and refunds.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحصان مختلفان على الخصم نفسه\ncomputed = 100 - 100 * 0.10\nprint("verification:", computed == 90)\nprint("validation: discount visible before payment?", True)',
          explanation: {
            ar: "التحقق يقارن بالمواصفة، والتصديق يسأل عن فائدة المستخدم وتجربته.",
            en: "Verification compares with the spec; validation asks about user value and experience.",
          },
          expectedOutput:
            "verification: True\nvalidation: discount visible before payment? True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل «لماذا» قبل «كيف»",
            en: "Tip: ask why before how",
          },
          body: {
            ar: "حين يصلك متطلب غامض، اسأل عن هدف المستخدم ومثال عددي واحد؛ مثال واحد واضح يمنع عيوبًا كثيرة لاحقًا.",
            en: "When a requirement is vague, ask for the user goal and one numeric example; one clear example prevents many later defects.",
          },
        },
      },
      {
        title: {
          ar: "لماذا لا نختبر كل شيء؟ مبادئ الاختبار السبعة باختصار عملي",
          en: "Why not test everything? The seven testing principles in practical short form",
        },
        paragraphs: {
          ar: [
            "عدد الاحتمالات ينفجر بسرعة: حقل سعر واحد يقبل قيمًا لا نهائية عمليًا، وتركيبات السلة والخصم والدفع والشحن أضعاف ذلك. الاختبار الشامل مستحيل إلا في أبسط البرامج، فنختار حالات بحسب الخطر: ما الأكثر استخدامًا؟ ما الأشد ضررًا إن فشل، كالدفع؟ ما الذي تغيّر أخيرًا؟ هذه هي بذرة التفكير بالمخاطر (Risk-Based Testing) الذي سنعمقه لاحقًا.",
            "بقية المبادئ باختصار: الأخطاء تتجمع في أماكن معقدة أو متغيرة؛ تكرار الاختبارات نفسها يفقدها قدرتها على كشف الجديد (مفارقة المبيد) فننوّعها؛ الاختبار مرتبط بالسياق فتطبيق مصرفي غير لعبة؛ وغياب الأخطاء الظاهرة لا يعني منتجًا ناجحًا إن كان لا يلبي حاجة. احفظ الفكرة لا القائمة: عينة ذكية، متنوعة، بحسب الخطر والسياق.",
          ],
          en: [
            "Possibilities explode fast: one price field accepts practically endless values, and combinations of cart, discount, payment, and shipping multiply that. Exhaustive testing is impossible except in the simplest programs, so we choose cases by risk: what is used most? What harms most if it fails, like payment? What changed recently? This is the seed of risk-based testing, which we deepen later.",
            "The other principles briefly: defects cluster in complex or changing areas; repeating the same tests loses their power to find new bugs (the pesticide paradox), so vary them; testing is context-dependent, a banking app is not a game; and absence of visible errors does not mean a successful product if it misses the need. Keep the idea, not the list: a smart, varied sample, chosen by risk and context.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# انفجار التركيبات: لماذا الاختبار الشامل مستحيل؟\nprices = 1000      # قيم سعر محتملة\ncoupons = 20       # قسائم محتملة\npayments = 5       # طرق دفع\nprint(prices * coupons * payments)",
          explanation: {
            ar: "مئة ألف تركيبة من ثلاثة عوامل فقط، قبل الشحن والعناوين واللغات.",
            en: "One hundred thousand combinations from three factors alone, before shipping, addresses, and languages.",
          },
          expectedOutput: "100000",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: «اختبرنا كل شيء» ادعاء خطير",
            en: "Warning: 'we tested everything' is a dangerous claim",
          },
          body: {
            ar: "الأصدق والأقوى مهنيًا: «غطينا المخاطر الأعلى بهذه الحالات، وبقيت هذه المخاطر موثقة». الصدق عن التغطية جزء من الجودة.",
            en: "More honest and professionally stronger: 'we covered the highest risks with these cases, and these risks remain documented.' Honesty about coverage is part of quality.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسمية كل ما لا يعجبك خطأً برمجيًا",
          en: "Mistake: calling everything you dislike a bug",
        },
        body: {
          ar: "الذوق الشخصي ليس متطلبًا. اربط كل بلاغ بتوقع موثق أو منطق بديهي، وإن كان اقتراح تحسين فسمّه تحسينًا لا عيبًا.",
          en: "Personal taste is not a requirement. Tie every report to a documented expectation or obvious logic; if it is an improvement idea, call it an enhancement, not a defect.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاختبار بلا نتيجة متوقعة مكتوبة قبل التنفيذ",
          en: "Mistake: testing without writing the expected result first",
        },
        body: {
          ar: "إن كتبت المتوقع بعد رؤية الفعلي، سيقنعك عقلك أن ما حدث هو ما كان يجب أن يحدث. اكتب المتوقع أولًا دائمًا.",
          en: "If you write expected after seeing actual, your mind will convince you that what happened is what should have happened. Always write expected first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: اعتبار نجاح اختباراتك دليل كمال المنتج",
          en: "Mistake: treating your passing tests as proof of perfection",
        },
        body: {
          ar: "نجاح عينة يعني أن تلك الحالات سليمة، لا أن كل الحالات سليمة. وثّق ما لم تغطه والمخاطر المتبقية.",
          en: "A passing sample means those cases are fine, not all cases. Document what you did not cover and the remaining risks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف المواقف الثلاثة",
          en: "Exercise: classify the three situations",
        },
        prompt: {
          ar: "في متجر سند: (أ) كتب المبرمج معادلة شحن خاطئة، (ب) ظهرت رسوم شحن مضاعفة لعميل، (ج) راجع الفريق متطلب الشحن قبل البرمجة فاكتشف غموضًا. صنّف كل موقف: خطأ بشري، عيب، فشل، أم ضمان جودة؟",
          en: "At Sanad Store: (a) the programmer wrote a wrong shipping formula, (b) a customer saw doubled shipping fees, (c) the team reviewed the shipping requirement before coding and found ambiguity. Classify each: error, defect, failure, or QA?",
        },
        requirements: {
          ar: [
            "تصنيف لكل موقف مع تعليل بجملة واحدة.",
            "ذكر أين يقع الإصلاح أو المنع في كل حالة.",
          ],
          en: [
            "A classification per situation with one-sentence reasoning.",
            "State where the fix or prevention sits in each case.",
          ],
        },
        hint: {
          ar: "اسأل: هل حدث في إنسان، أم استقر في كود، أم رآه مستخدم، أم منع قبل الوقوع؟",
          en: "Ask: did it happen in a human, settle in code, reach a user, or prevent before happening?",
        },
        solution: {
          language: "text",
          code: "a) Error -> defect in shipping formula; fix code, add review.\nb) Failure seen by customer; refund + fix defect + regression test.\nc) QA prevention; clarify requirement before coding, cheapest fix.",
          explanation: {
            ar: "التصنيف الصحيح يوجّه الإجراء: إصلاح كود، تعويض مستخدم، أو توضيح متطلب.",
            en: "Correct classification directs action: fix code, compensate user, or clarify requirement.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أول فحص يدوي لك",
          en: "Exercise: your first manual check",
        },
        prompt: {
          ar: "اكتب فحصًا يدويًا لزر «إضافة إلى السلة» في متجر سند: حالة البداية، ثلاث خطوات، نتيجة متوقعة، وكيف تحكم بالنجاح أو الفشل. نفّذه على أي متجر حقيقي أو تخيّله بدقة.",
          en: "Write a manual check for the 'Add to cart' button at Sanad Store: starting state, three steps, expected result, and how you judge pass or fail. Run it on any real store or imagine it precisely.",
        },
        requirements: {
          ar: [
            "نتيجة متوقعة مكتوبة قبل التنفيذ.",
            "حكم واضح: ناجح أو فاشل مع دليل (عدد السلة أو رسالة).",
          ],
          en: [
            "Expected result written before execution.",
            "Clear verdict: pass or fail with evidence (cart count or message).",
          ],
        },
        hint: {
          ar: "ابدأ بسلة فارغة معروفة العدد، فالحالة المعروفة تجعل المقارنة ممكنة.",
          en: "Start with an empty cart of known count; a known state makes comparison possible.",
        },
        solution: {
          language: "text",
          code: "Precondition: cart empty (0), product page open.\nSteps: 1) click Add to cart 2) open cart 3) read quantity.\nExpected: quantity = 1, total = product price.\nActual: quantity = 1 -> PASS (evidence: cart badge shows 1).",
          explanation: {
            ar: "فحص صغير كامل: حالة معروفة وخطوات ومتوقع وفعلي وحكم بدليل.",
            en: "A small complete check: known state, steps, expected, actual, verdict with evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخطأ البرمجي (Bug) اختلاف بين ما حدث وما اتفقنا أنه يجب أن يحدث.",
      "الاختبار مقارنة منظمة: حالة معروفة وخطوات ومتوقع وفعلي وحكم.",
      "الخطأ البشري يولّد عيبًا، والعيب قد يسبب فشلًا يراه المستخدم.",
      "ضمان الجودة يمنع، ومراقبة الجودة والاختبار يكتشفان.",
      "الاختبار يخفض الخطر بعينة ذكية ولا يثبت غياب كل الأخطاء.",
    ],
    takeawaysEn: [
      "A bug is a gap between what happened and what we agreed should happen.",
      "A test is an organized comparison: known state, steps, expected, actual, verdict.",
      "A human error creates a defect, and a defect may cause a user-visible failure.",
      "QA prevents; QC and testing detect.",
      "Testing lowers risk with a smart sample; it never proves zero bugs.",
    ],
    glossary: [
      {
        term: "الخطأ البرمجي (Bug/Defect)",
        definition: {
          ar: "خلل في الكود أو التصميم يجعل البرنامج يخالف المتفق عليه.",
          en: "A flaw in code or design making the program break the agreement.",
        },
      },
      {
        term: "الاختبار (Test)",
        definition: {
          ar: "مقارنة منظمة بين النتيجة الفعلية والمتوقعة بخطوات قابلة للإعادة.",
          en: "An organized, repeatable comparison of actual vs expected results.",
        },
      },
      {
        term: "النتيجة المتوقعة (Expected Result)",
        definition: {
          ar: "ما يجب أن يحدث وفق المتطلب، يُكتب قبل التنفيذ.",
          en: "What should happen per the requirement, written before execution.",
        },
      },
      {
        term: "ضمان الجودة (Quality Assurance)",
        definition: {
          ar: "أنشطة منع الأخطاء قبل وقوعها في العملية كلها.",
          en: "Activities preventing bugs across the whole process.",
        },
      },
      {
        term: "الفشل (Failure)",
        definition: {
          ar: "نتيجة خاطئة يراها المستخدم أثناء تشغيل البرنامج.",
          en: "A wrong result the user sees while the program runs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "price = 100\ndiscount_rate = 0.10\nfinal_price = price + price * discount_rate\nprint(final_price)",
    quiz: [
      {
        questionAr:
          "خصم عشرة بالمئة على مئة أظهر 110، والمتطلب يقول 90. ما الوصف الأدق؟",
        questionEn:
          "A ten percent discount on 100 showed 110; the requirement says 90. Most precise description?",
        optionsAr: [
          "فشل ظاهر سببه عيب في معادلة الخصم",
          "ضمان جودة ناجح",
          "لا مشكلة ما دام الرقم ظهر بسرعة",
          "خطأ المستخدم لأنه توقع 90",
        ],
        optionsEn: [
          "A visible failure caused by a defect in the discount formula",
          "Successful quality assurance",
          "No problem as long as the number appeared fast",
          "User error for expecting 90",
        ],
        answer: 0,
        explanationAr: "المستخدم رأى فشلًا، وسببه عيب مستقر في المعادلة.",
        explanationEn:
          "The user saw a failure caused by a settled defect in the formula.",
      },
      {
        questionAr: "ما أول ما يفعله المختبر قبل تنفيذ أي فحص؟",
        questionEn: "What does a tester do first before running any check?",
        optionsAr: [
          "يضغط كل الأزرار بسرعة",
          "يكتب النتيجة المتوقعة من متطلب واضح",
          "يصلح الكود بنفسه فورًا",
          "يعلن المنتج جاهزًا للإطلاق",
        ],
        optionsEn: [
          "Presses every button quickly",
          "Writes the expected result from a clear requirement",
          "Fixes the code personally at once",
          "Declares the product ready to launch",
        ],
        answer: 1,
        explanationAr: "بلا متوقع مكتوب لا توجد مقارنة ولا حكم موثوق.",
        explanationEn:
          "Without a written expectation there is no comparison or trustworthy verdict.",
      },
      {
        questionAr: "مراجعة متطلبات الدفع قبل كتابة أي كود مثال على ماذا؟",
        questionEn:
          "Reviewing payment requirements before any code is an example of what?",
        optionsAr: [
          "اختبار أداء تحت الحمل",
          "فشل إنتاجي",
          "ضمان الجودة: منع مبكر رخيص",
          "أتمتة واجهة مستخدم",
        ],
        optionsEn: [
          "Performance testing under load",
          "A production failure",
          "Quality assurance: cheap early prevention",
          "UI automation",
        ],
        answer: 2,
        explanationAr:
          "اكتشاف الغموض في المستند أرخص بكثير من اكتشافه بعد الإطلاق.",
        explanationEn:
          "Finding ambiguity in a document is far cheaper than after release.",
      },
      {
        questionAr: "نجحت كل اختباراتك الخمسون. ما الاستنتاج الصحيح؟",
        questionEn: "All fifty of your tests passed. Correct conclusion?",
        optionsAr: [
          "المنتج خالٍ من الأخطاء قطعًا",
          "لا حاجة لاختبار بعد أي تغيير",
          "المستخدمون لن يجدوا أي مشكلة",
          "الحالات المغطاة سليمة، وبقيت مخاطر غير مغطاة موثقة",
        ],
        optionsEn: [
          "The product is certainly bug-free",
          "No testing needed after any change",
          "Users will find no problem at all",
          "Covered cases are fine; uncovered risks remain documented",
        ],
        answer: 3,
        explanationAr:
          "الاختبار يظهر وجود العيوب في العينة ولا يثبت غيابها خارجها.",
        explanationEn:
          "Testing shows defects in the sample; it cannot prove absence outside it.",
      },
    ],
  },
  {
    slug: "quality-sdlc-stlc-shift-left",
    titleAr:
      "الجودة في دورة حياة البرمجيات (SDLC/STLC): الاختبار المبكر (Shift-Left)",
    titleEn:
      "Quality in the software lifecycle (SDLC/STLC): shift-left testing",
    summaryAr:
      "البرنامج لا يولد دفعة واحدة؛ يمر بفكرة ومتطلبات وتصميم وبرمجة واختبار وإطلاق وصيانة، وهي دورة حياة تطوير البرمجيات (SDLC). للاختبار دورته الموازية (STLC) من التخطيط إلى الإغلاق. فكرة هذا الدرس المركزية: كلما اكتشفنا المشكلة أبكر كانت أرخص، لذلك «نزيح الاختبار يسارًا» (Shift-Left) نحو المتطلبات والتصميم، ونبني قابلية الاختبار (Testability) منذ أول سطر.",
    summaryEn:
      "Software is not born at once; it passes through idea, requirements, design, coding, testing, release, and maintenance—the software development lifecycle (SDLC). Testing has its parallel lifecycle (STLC) from planning to closure. This lesson's central idea: the earlier we find a problem, the cheaper it is, so we shift testing left toward requirements and design, and build testability from the first line.",
    duration: "75 دقيقة",
    source:
      "https://www.istqb.org/certifications/certified-tester-foundation-level",
    prerequisitesAr: [
      "الدرس السابق: معنى الخطأ والاختبار والفرق بين ضمان الجودة ومراقبتها.",
      "مثالنا الجاري: متجر سند من فكرة الخصم حتى إطلاقه وصيانته.",
    ],
    prerequisitesEn: [
      "Previous lesson: bug, test, and QA vs QC.",
      "Running example: Sanad Store from the discount idea to release and maintenance.",
    ],
    objectivesAr: [
      "رسم مراحل دورة حياة تطوير البرمجيات (SDLC) وموضع الجودة في كل مرحلة.",
      "رسم مراحل دورة حياة الاختبار (STLC): تخطيط وتصميم وتنفيذ وتقرير وإغلاق.",
      "شرح الاختبار المبكر (Shift-Left) بأمثلة كلفة حقيقية الاتجاه.",
      "تقييم قابلية اختبار متطلب (Testability) وإعادة صياغة الغامض منه.",
      "التمييز بين نماذج شلالية ورشيقة (Agile) وأثرها في توقيت الاختبار.",
    ],
    objectivesEn: [
      "Map SDLC phases and where quality sits in each.",
      "Map STLC phases: planning, design, execution, reporting, closure.",
      "Explain shift-left with realistic cost-direction examples.",
      "Assess a requirement's testability and rewrite a vague one.",
      "Distinguish waterfall and agile models and their effect on test timing.",
    ],
    explanationAr: [
      "دورة حياة تطوير البرمجيات (SDLC) هي رحلة المنتج: فهم الحاجة وكتابة المتطلبات، ثم التصميم، ثم البرمجة، ثم الاختبار، ثم الإطلاق، ثم الصيانة والتطوير المستمر. في النموذج الشلالي (Waterfall) تنتهي كل مرحلة قبل التالية، فيصل الاختبار متأخرًا دفعة واحدة. في النماذج الرشيقة (Agile) تُبنى شرائح صغيرة في دورات قصيرة (Sprints)، فيُختبر كل جزء فور بنائه وتتكرر الدورة. النموذج يغيّر توقيت الاختبار لا أهميته.",
      "دورة حياة الاختبار (STLC) توازي ذلك: تحليل المتطلبات وتخطيط الاختبار، تصميم حالات الاختبار، تجهيز البيئة والبيانات، تنفيذ الحالات وتسجيل النتائج، تتبع العيوب حتى إغلاقها، ثم تقرير وإغلاق يلخص ما غُطي وما بقي. لاحظ أن التنفيذ مرحلة واحدة من ست؛ من يبدأ بالتنفيذ مباشرة بلا تخطيط وتصميم يختبر عشوائيًا ويكتشف متأخرًا أنه لم يجهز بيانات أو بيئة.",
      "الاختبار المبكر (Shift-Left) يعني نقل أنشطة الجودة إلى مراحل أبكر: مراجعة المتطلبات قبل البرمجة، مراجعة التصميم قبل البناء، اختبارات وحدة أثناء البرمجة، وأتمتة تعمل مع كل تغيير. السبب اقتصادي بسيط: إصلاح جملة غامضة في مستند دقائق، وإصلاح العيب نفسه في كود ساعات، وبعد الإطلاق أيام مع بيانات ملوثة واعتذارات. الأرقام الدقيقة تختلف، لكن اتجاه الكلفة ثابت في كل دراسة.",
      "قابلية الاختبار (Testability) هي سهولة اختبار الشيء: متطلب قابل للاختبار له نتيجة قابلة للملاحظة والقياس، كـ«يظهر الخصم قبل الدفع وينقص الإجمالي عشرة بالمئة». أما «يكون المتجر سريعًا ومريحًا» فغير قابل للاختبار حتى نحدد: سريع كم ثانية؟ على أي جهاز وشبكة؟ ومريح لمن وبأي مقياس؟ إعادة صياغة الغامض إلى قابل للقياس هي أول عمل احترافي للمختبر، وتحدث قبل أي كود.",
    ],
    explanationEn: [
      "The SDLC is the product's journey: understanding the need and writing requirements, then design, coding, testing, release, and ongoing maintenance. In waterfall, each phase finishes before the next, so testing arrives late in one batch. In agile, small slices are built in short sprints, each part tested as soon as it is built, and the cycle repeats. The model changes test timing, not its importance.",
      "The STLC parallels it: requirement analysis and test planning, test case design, environment and data setup, execution and result recording, defect tracking to closure, then reporting and closure summarizing coverage and leftovers. Note execution is one phase of six; starting with execution, no planning or design, means random testing and discovering late that data or environment is missing.",
      "Shift-left means moving quality activities earlier: reviewing requirements before coding, reviewing design before building, unit tests during coding, automation running on every change. The reason is simple economics: fixing a vague sentence in a document takes minutes, the same defect in code hours, and after release days with polluted data and apologies. Exact numbers vary, but the cost direction is constant in every study.",
      "Testability is how easily something can be tested: a testable requirement has an observable, measurable outcome, like 'the discount appears before payment and reduces the total by ten percent.' But 'the store is fast and pleasant' is untestable until we define: fast in how many seconds, on what device and network, pleasant for whom by what measure? Rewriting vague into measurable is the tester's first professional act, before any code.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — متطلب غامض يصبح قابلًا للاختبار",
          en: "Start here: an easy example first — a vague requirement becomes testable",
        },
        paragraphs: {
          ar: [
            "المتطلب الغامض: «خصم سريع وواضح». لا يستطيع مختبران الاتفاق على نجاحه. نعيد صياغته بثلاثة أرقام قابلة للقياس: النسبة، ومكان الظهور، وزمن الاستجابة. عندها يصبح الفحص مقارنة بسيطة بين رقم متوقع ورقم فعلي.",
            "شرح سطرًا سطرًا: (1) requirement قاموس (Dictionary) يخزن المتطلب القابل للقياس: نسبة 0.10، ويظهر قبل الدفع True أي نعم، وزمن أقصى ثانيتان. (2) actual قاموس النتيجة الفعلية المقاسة من المتجر. (3) print تقارن القاموسين بعلامة == التي تعني «هل يتساويان؟» وتطبع True أو False. جرّب تغيير زمن الفعلي إلى 3.5 ولاحظ أن الحكم ينقلب إلى False، فالسرعة جزء من المتطلب لا انطباع.",
          ],
          en: [
            "The vague requirement: 'a fast, clear discount.' Two testers cannot agree on its pass. We rewrite it with three measurable numbers: the rate, where it appears, and response time. Then checking becomes a simple comparison of expected vs actual numbers.",
            "Line by line: (1) requirement is a dictionary storing the measurable requirement: rate 0.10, shown before payment True meaning yes, max time two seconds. (2) actual is the measured result dictionary from the store. (3) print compares the dictionaries with == meaning 'are they equal?' and prints True or False. Change actual time to 3.5 and watch the verdict flip to False; speed is part of the requirement, not an impression.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'requirement = {"rate": 0.10, "before_payment": True, "max_seconds": 2.0}\nactual = {"rate": 0.10, "before_payment": True, "max_seconds": 1.2}\nprint(actual["rate"] == requirement["rate"] and actual["max_seconds"] <= requirement["max_seconds"])',
          explanation: {
            ar: "متطلب قابل للقياس يقارن برقم فعلي فيعطي حكمًا لا يقبل الجدل.",
            en: "A measurable requirement compared with actual numbers gives an indisputable verdict.",
          },
          expectedOutput: "True",
        },
        table: {
          title: {
            ar: "قرار: أين أتدخل بجودة في كل مرحلة؟",
            en: "Decision: where do I intervene with quality in each phase?",
          },
          headers: {
            ar: ["المرحلة", "نشاط الجودة", "عيب يُمنع أو يُكشف"],
            en: ["Phase", "Quality activity", "Defect prevented or found"],
          },
          rows: [
            {
              cellsAr: [
                "المتطلبات",
                "مراجعة وقابلية اختبار وأمثلة عددية",
                "غموض الخصم: على أي سعر؟",
              ],
              cellsEn: [
                "Requirements",
                "Review, testability, numeric examples",
                "Discount ambiguity: on which price?",
              ],
            },
            {
              cellsAr: [
                "التصميم",
                "مراجعة رحلة المستخدم وحالات الخطأ",
                "خصم مخفي بعد الدفع",
              ],
              cellsEn: [
                "Design",
                "Review user journey and error states",
                "Discount hidden after payment",
              ],
            },
            {
              cellsAr: [
                "البرمجة",
                "اختبارات وحدة ومراجعة كود",
                "معادلة تجمع بدل أن تطرح",
              ],
              cellsEn: [
                "Coding",
                "Unit tests and code review",
                "Formula adds instead of subtracting",
              ],
            },
            {
              cellsAr: [
                "الاختبار",
                "حالات نظام ورحلات كاملة",
                "خصم مزدوج عند إعادة المحاولة",
              ],
              cellsEn: [
                "Testing",
                "System cases and full journeys",
                "Double discount on retry",
              ],
            },
            {
              cellsAr: [
                "الإطلاق والصيانة",
                "مراقبة وبلاغات واختبار تراجع",
                "كسر الخصم بتحديث لاحق",
              ],
              cellsEn: [
                "Release & maintenance",
                "Monitoring, reports, regression testing",
                "Later update breaks the discount",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاختبار نشاط لا مرحلة أخيرة",
            en: "Note: testing is an activity, not a final phase",
          },
          body: {
            ar: "حين يُحبس الاختبار في نهاية المشروع، تصل العيوب متأخرة ومجمعة. وزّعه على المراحل كلها.",
            en: "When testing is locked at the project's end, defects arrive late and in bulk. Spread it across all phases.",
          },
        },
      },
      {
        title: {
          ar: "دورة حياة الاختبار (STLC) على خصم متجر سند",
          en: "The test lifecycle (STLC) on the Sanad Store discount",
        },
        paragraphs: {
          ar: [
            "نطبق المراحل الست على ميزة الخصم: نخطط ما سنغطيه والمخاطر، نصمم حالات (خصم صحيح، قسيمة منتهية، خصم فوق الحد)، نجهز بيئة اختبار وبيانات منتجات وقسائم، ننفذ ونسجل، نتتبع العيوب حتى إصلاحها وإعادة اختبارها، ثم نغلق بتقرير: ما نجح وما بقي وما الخطر المتبقي عند الإطلاق.",
            "معايير الدخول والخروج (Entry/Exit Criteria) تحمي المراحل: لا نبدأ التنفيذ قبل بيئة مستقرة وبناء قابل للاختبار، ولا نغلق قبل نجاح الحالات الحرجة أو قبول موثق للمخاطر المتبقية. بلا معايير يصبح «انتهينا» رأيًا، وبها يصبح قرارًا قابلًا للدفاع أمام إدارة تريد الإطلاق غدًا.",
          ],
          en: [
            "Apply the six phases to the discount feature: plan coverage and risks, design cases (valid discount, expired coupon, over-limit discount), prepare a test environment with product and coupon data, execute and record, track defects to fix and retest, then close with a report: what passed, what remains, and the residual risk at release.",
            "Entry and exit criteria protect the phases: we do not start execution before a stable environment and testable build, and we do not close before critical cases pass or residual risks are formally accepted. Without criteria 'we are done' is an opinion; with them it is a defensible decision before management wanting release tomorrow.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stlc = ["plan", "design", "setup", "execute", "track defects", "report"]\nfor i, phase in enumerate(stlc, 1):\n    print(i, phase)',
          explanation: {
            ar: "مراحل الاختبار الست بترتيبها؛ التنفيذ رابعها لا أولها.",
            en: "The six test phases in order; execution is fourth, not first.",
          },
          expectedOutput:
            "1 plan\n2 design\n3 setup\n4 execute\n5 track defects\n6 report",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب معايير الخروج قبل بدء التنفيذ",
            en: "Tip: write exit criteria before execution starts",
          },
          body: {
            ar: "الاتفاق المبكر على «متى ننتهي» يمنع ضغط نهاية المشروع من تحويل الجودة إلى مساومة.",
            en: "Agreeing early on 'when are we done' stops end-of-project pressure turning quality into bargaining.",
          },
        },
      },
      {
        title: {
          ar: "شلالي أم رشيق؟ توقيت الاختبار يتغير والمبدأ ثابت",
          en: "Waterfall or agile? Test timing changes, the principle stays",
        },
        paragraphs: {
          ar: [
            "في الشلالي تُكتب متطلبات المتجر كلها، ثم يُصمم كله، ثم يُبرمج كله، ثم يُختبر كله؛ فتكتشف في الشهر السادس أن فهم الخصم كان خاطئًا منذ الأول. في الرشيق نبني شريحة: سلة وخصم فقط، نختبرها مع مستخدمين، ثم نضيف الدفع والشحن شرائح لاحقة. التغذية الراجعة المبكرة تصحح الفهم وهو رخيص.",
            "في الحالتين يبقى المبدأ: كل مرحلة تنتج مخرجًا قابلًا للفحص، وفحصه فورًا أرخص من فحصه بعد تراكم مراحل فوقه. حتى في الشلالي يستطيع المختبر مراجعة المتطلبات والتصميم مبكرًا. اسأل دائمًا: ما أبكر لحظة يمكنني فيها فحص هذا الافتراض؟",
          ],
          en: [
            "In waterfall, all store requirements are written, then all designed, then all coded, then all tested; in month six you discover the discount understanding was wrong since month one. In agile we build a slice: cart and discount only, test it with users, then add payment and shipping in later slices. Early feedback corrects understanding while it is cheap.",
            "In both, the principle holds: every phase produces an inspectable output, and inspecting it immediately is cheaper than after phases pile on top. Even in waterfall, testers can review requirements and design early. Always ask: what is the earliest moment I can check this assumption?",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# كلفة الإصلاح تنمو كلما تأخر الاكتشاف (اتجاه توضيحي)\ncost = {"requirement": 1, "design": 5, "code": 10, "production": 100}\nfor phase, value in cost.items():\n    print(phase, value)',
          explanation: {
            ar: "أرقام توضيحية لاتجاه معروف: التأخر يضاعف الكلفة مرات.",
            en: "Illustrative numbers for a known direction: delay multiplies cost many times over.",
          },
          expectedOutput: "requirement 1\ndesign 5\ncode 10\nproduction 100",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: «سنختبر في النهاية» أغلى جملة في المشروع",
            en: "Warning: 'we will test at the end' is the project's most expensive sentence",
          },
          body: {
            ar: "العيوب المكتشفة مجمعة في النهاية تتنافس على وقت الإصلاح نفسه، فيُطلق المنتج بعيوب معروفة أو يتأخر.",
            en: "Defects found in bulk at the end compete for the same fix time, so the product ships with known bugs or slips.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حضور المختبر بعد اكتمال البرمجة فقط",
          en: "Mistake: tester arrives only after coding completes",
        },
        body: {
          ar: "عندها تكون المتطلبات الغامضة قد تحولت إلى كود وبيانات. ادخل من مراجعة المتطلبات.",
          en: "By then vague requirements have become code and data. Join from requirement review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متطلبات انطباعية غير قابلة للقياس",
          en: "Mistake: impressionistic, unmeasurable requirements",
        },
        body: {
          ar: "«سريع ومريح وجميل» لا تُختبر. حوّلها إلى أرقام وحدود وظروف قبل قبولها.",
          en: "'Fast, pleasant, beautiful' cannot be tested. Turn them into numbers, limits, and conditions before accepting.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بدء التنفيذ بلا بيئة وبيانات جاهزة",
          en: "Mistake: starting execution without environment and data ready",
        },
        body: {
          ar: "ستضيع أيامًا في أعطال إعداد تُحسب على الاختبار. معايير الدخول تحمي وقتك ومصداقيتك.",
          en: "You will lose days to setup failures blamed on testing. Entry criteria protect your time and credibility.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اجعل المتطلب قابلًا للاختبار",
          en: "Exercise: make the requirement testable",
        },
        prompt: {
          ar: "أعد صياغة: «يجب أن يكون دفع متجر سند آمنًا وسريعًا» إلى ثلاثة متطلبات قابلة للقياس، كل منها بنتيجة قابلة للملاحظة.",
          en: "Rewrite 'Sanad Store checkout must be secure and fast' into three measurable requirements, each with an observable outcome.",
        },
        requirements: {
          ar: [
            "رقم أو حد واضح في كل متطلب.",
            "ظرف القياس: جهاز أو شبكة أو نوع مستخدم.",
          ],
          en: [
            "A clear number or limit in each requirement.",
            "Measurement context: device, network, or user type.",
          ],
        },
        hint: {
          ar: "اسأل عن كل صفة: كم؟ على ماذا؟ وكيف ألاحظ النجاح؟",
          en: "For each adjective ask: how much, on what, and how do I observe success?",
        },
        solution: {
          language: "text",
          code: "1) Payment page loads in <= 2s on 4G mid-range Android.\n2) Card data never stored; only token id in database.\n3) Failed payment shows reason + retry within 1 click.",
          explanation: {
            ar: "ثلاثة متطلبات يمكن لمختبرين الاتفاق على نجاحها أو فشلها.",
            en: "Three requirements two testers can agree pass or fail.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة جودة لميزة قسائم",
          en: "Exercise: quality map for a coupons feature",
        },
        prompt: {
          ar: "لميزة قسائم خصم جديدة، اكتب نشاط جودة واحدًا لكل مرحلة: متطلبات، تصميم، برمجة، اختبار، إطلاق.",
          en: "For a new discount-coupon feature, write one quality activity per phase: requirements, design, coding, testing, release.",
        },
        requirements: {
          ar: [
            "نشاط محدد لا شعار عام في كل مرحلة.",
            "ذكر العيب الذي يمنعه أو يكشفه كل نشاط.",
          ],
          en: [
            "A concrete activity, not a slogan, per phase.",
            "Name the defect each activity prevents or finds.",
          ],
        },
        hint: {
          ar: "ابدأ من أبكر فحص ممكن لكل افتراض في الميزة.",
          en: "Start from the earliest possible check of each assumption in the feature.",
        },
        solution: {
          language: "text",
          code: "Requirements: numeric examples for stacking rules.\nDesign: expired-coupon error state review.\nCoding: unit tests for coupon math.\nTesting: full cart+coupon+payment journeys.\nRelease: monitor coupon error rate, regression suite.",
          explanation: {
            ar: "جودة موزعة على المراحل لا محبوسة في النهاية.",
            en: "Quality spread across phases, not locked at the end.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دورة حياة التطوير (SDLC) رحلة المنتج، ودورة الاختبار (STLC) رحلته الموازية.",
      "التنفيذ مرحلة رابعة في الاختبار، قبله تخطيط وتصميم وتجهيز.",
      "الاختبار المبكر (Shift-Left) ينقل الفحص إلى حيث الإصلاح أرخص.",
      "المتطلب القابل للاختبار له نتيجة قابلة للملاحظة والقياس.",
      "النموذج الشلالي أو الرشيق يغير التوقيت لا مبدأ الفحص المبكر.",
    ],
    takeawaysEn: [
      "SDLC is the product journey; STLC is its parallel test journey.",
      "Execution is the fourth test phase; planning, design, and setup precede it.",
      "Shift-left moves checking to where fixing is cheapest.",
      "A testable requirement has an observable, measurable outcome.",
      "Waterfall or agile changes timing, not the early-checking principle.",
    ],
    glossary: [
      {
        term: "دورة حياة تطوير البرمجيات (SDLC)",
        definition: {
          ar: "مراحل المنتج من الفكرة إلى الصيانة.",
          en: "Product phases from idea to maintenance.",
        },
      },
      {
        term: "دورة حياة الاختبار (STLC)",
        definition: {
          ar: "مراحل الاختبار من التخطيط إلى الإغلاق والتقرير.",
          en: "Test phases from planning to closure and reporting.",
        },
      },
      {
        term: "الاختبار المبكر (Shift-Left)",
        definition: {
          ar: "نقل أنشطة الجودة إلى مراحل أبكر أرخص إصلاحًا.",
          en: "Moving quality activities earlier where fixes are cheaper.",
        },
      },
      {
        term: "قابلية الاختبار (Testability)",
        definition: {
          ar: "سهولة ملاحظة نتيجة الشيء وقياسها والحكم عليها.",
          en: "How easily an outcome can be observed, measured, and judged.",
        },
      },
      {
        term: "معايير الدخول والخروج (Entry/Exit Criteria)",
        definition: {
          ar: "شروط متفق عليها لبدء مرحلة وإنهائها.",
          en: "Agreed conditions to start and finish a phase.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'requirement = {"rate": 0.10, "before_payment": True, "max_seconds": 2.0}\nactual = {"rate": 0.10, "before_payment": True, "max_seconds": 1.2}\nprint(actual["rate"] == requirement["rate"] and actual["max_seconds"] <= requirement["max_seconds"])',
    quiz: [
      {
        questionAr:
          "فريق يكتشف في شهر الإطلاق أن قاعدة الخصم فُهمت خطأ منذ المتطلبات. ما الدرس؟",
        questionEn:
          "At release month a team discovers the discount rule was misunderstood since requirements. Lesson?",
        optionsAr: [
          "الاختبار في النهاية يكفي دائمًا",
          "غياب مراجعة مبكرة للمتطلبات جعل الإصلاح الأغلى",
          "المستخدمون سبب المشكلة",
          "الخصومات لا تُختبر",
        ],
        optionsEn: [
          "End testing always suffices",
          "No early requirement review made the fix most expensive",
          "Users caused the problem",
          "Discounts cannot be tested",
        ],
        answer: 1,
        explanationAr: "الفحص المبكر للافتراض كان سيصححه بكلفة دقائق.",
        explanationEn:
          "Checking the assumption early would have corrected it in minutes.",
      },
      {
        questionAr: "أي متطلب قابل للاختبار؟",
        questionEn: "Which requirement is testable?",
        optionsAr: [
          "المتجر سريع ومريح",
          "التصميم جميل جدًا",
          "تظهر صفحة الدفع خلال ثانيتين على شبكة 4G",
          "المستخدمون سيحبونه",
        ],
        optionsEn: [
          "The store is fast and pleasant",
          "The design is very beautiful",
          "Checkout page appears within two seconds on 4G",
          "Users will love it",
        ],
        answer: 2,
        explanationAr: "فيه رقم وظرف قياس ونتيجة قابلة للملاحظة.",
        explanationEn:
          "It has a number, measurement context, and observable outcome.",
      },
      {
        questionAr: "ما ترتيب مراحل الاختبار الصحيح؟",
        questionEn: "Correct order of test phases?",
        optionsAr: [
          "تنفيذ، تخطيط، تقرير، تصميم",
          "تقرير أولًا ثم تنفيذ",
          "تنفيذ فقط بلا مراحل",
          "تخطيط، تصميم، تجهيز، تنفيذ، تتبع عيوب، تقرير",
        ],
        optionsEn: [
          "Execute, plan, report, design",
          "Report first, then execute",
          "Execution only, no phases",
          "Plan, design, setup, execute, track defects, report",
        ],
        answer: 3,
        explanationAr: "التنفيذ يحتاج خطة وحالات وبيئة وبيانات قبله.",
        explanationEn:
          "Execution needs a plan, cases, environment, and data before it.",
      },
      {
        questionAr: "في النموذج الرشيق (Agile) متى يُختبر؟",
        questionEn: "In agile, when is testing done?",
        optionsAr: [
          "كل شريحة فور بنائها في دورات قصيرة متكررة",
          "مرة واحدة بعد سنة",
          "قبل كتابة أي متطلب فقط",
          "لا يُختبر لأن السرعة أهم",
        ],
        optionsEn: [
          "Each slice as soon as built, in short repeated cycles",
          "Once after a year",
          "Only before any requirement",
          "Never, speed matters more",
        ],
        answer: 0,
        explanationAr: "الشرائح الصغيرة تجعل التغذية الراجعة مبكرة ورخيصة.",
        explanationEn: "Small slices make feedback early and cheap.",
      },
    ],
  },
  {
    slug: "tester-tools-setup-environment",
    titleAr: "أدوات المختبر وإعداد بيئته (Tools & Setup): ماذا تثبّت ولماذا؟",
    titleEn: "Tester tools and setup: what to install and why",
    summaryAr:
      "قبل أول حالة اختبار رسمية، جهّز صندوق أدواتك: متصفح بأدوات مطور (DevTools) لفحص الصفحات والشبكة، محرر كود (VS Code)، لغة Python وإطار pytest للاختبارات الآلية الصغيرة، Playwright لأتمتة المتصفح، Postman لاختبار واجهات API، وGit لحفظ عملك، وأداة تتبع عيوب مثل Jira. الدرس يشرح دور كل أداة بلغة بسيطة، ويثبّت الحد الأدنى، ويتحقق منه بأول اختبار يعمل.",
    summaryEn:
      "Before your first formal test case, prepare your toolbox: a browser with DevTools to inspect pages and network, a code editor (VS Code), Python with the pytest framework for small automated tests, Playwright for browser automation, Postman for API testing, Git to save your work, and a defect tracker like Jira. This lesson explains each tool's role in plain language, installs the minimum, and verifies it with a first working test.",
    duration: "80 دقيقة",
    source: "https://docs.pytest.org/en/stable/getting-started.html",
    prerequisitesAr: [
      "الدرسان السابقان: معنى الخطأ والاختبار، ودورة الحياة والاختبار المبكر.",
      "حاسوب تستطيع تثبيت برامج عليه واتصال إنترنت؛ كل الأدوات هنا مجانية أو لها طبقة مجانية.",
    ],
    prerequisitesEn: [
      "Previous lessons: bug/test meaning, lifecycle and shift-left.",
      "A computer you can install software on and internet access; every tool here is free or has a free tier.",
    ],
    objectivesAr: [
      "تسمية أداة مناسبة لكل مهمة: فحص صفحة، API، أتمتة متصفح، تتبع عيب.",
      "تثبيت Python وpytest والتحقق من الإصدارات بأوامر واضحة.",
      "إنشاء مجلد مشروع اختبار منظم وحفظه بـGit منذ اليوم الأول.",
      "تشغيل أول اختبار آلي صغير وقراءة نتيجته ناجحًا وفاشلًا.",
      "التمييز بين بيئة الاختبار (Test Environment) وبيئة الإنتاج ولماذا لا نختبر على الإنتاج.",
    ],
    objectivesEn: [
      "Name the right tool per task: page inspection, API, browser automation, defect tracking.",
      "Install Python and pytest and verify versions with clear commands.",
      "Create an organized test project folder and version it with Git from day one.",
      "Run a first small automated test and read its pass and fail output.",
      "Distinguish test environment from production and why we never test on production.",
    ],
    explanationAr: [
      "الأداة لا تصنع المختبر، لكنها توسع عينيه ويديه. أدوات المطور في المتصفح (DevTools) تريك ما لا يراه المستخدم: طلبات الشبكة (Network)، أخطاء وحدة التحكم (Console)، وعناصر الصفحة. بها تجيب: هل أرسل المتصفح الطلب أصلًا؟ ماذا رد الخادم؟ هل الخطأ في الواجهة أم الخادم؟ نصف تشخيص العيوب يبدأ من هنا، وهي مثبتة أصلًا في متصفحك بلا تثبيت.",
      "لأتمتة الفحوص المتكررة نحتاج لغة وإطار اختبار. اخترنا Python لبساطتها، وإطار pytest لأنه يحوّل دالة صغيرة اسمها يبدأ بـtest_ إلى اختبار يُشغَّل ويُحكم عليه تلقائيًا بعبارة assert أي «تأكد أن». ولأتمتة المتصفح نفسه، أي فتح الصفحات والضغط والكتابة كالمستخدم، نستخدم Playwright لاحقًا في الكورس. ولاختبار واجهات البرمجة (API) دون واجهة نستخدم Postman. كل أداة لطبقة مختلفة، وسنصل إليها بالترتيب.",
      "بيئة الاختبار (Test Environment) نسخة آمنة من النظام ببيانات وهمية، نكسر فيها بحرية دون إيذاء عميل حقيقي. الاختبار على الإنتاج (Production) ببيانات حقيقية خطر: قد تحذف طلبًا أو ترسل بريدًا أو تلوث تقارير. القاعدة: جرّب في بيئة اختبار، وراقب الإنتاج فقط بأدوات مراقبة آمنة وبلا تجارب. وإن لم توجد بيئة اختبار في مشروعك، فالمطالبة بها أول مهمة جودة.",
      "أخيرًا أدوات العمل الجماعي: Git يحفظ نسخ ملفات اختبارك وتاريخها فلا يضيع عمل ولا يتعارض فريق، وأداة تتبع مثل Jira أو GitHub Issues تسجل العيوب بحالتها وأولويتها ومسؤولها. المختبر المحترف لا يحتفظ بنتائجه في رأسه أو ملف وحيد على جهازه؛ عمله مرئي وقابل للإعادة والمشاركة. هذا الدرس يثبّت الحد الأدنى فقط: متصفح وPython وpytest ومحرر وGit، والباقي عند الحاجة في دروسه.",
    ],
    explanationEn: [
      "Tools do not make the tester, but they widen eyes and hands. Browser DevTools show what users cannot see: network requests, console errors, and page elements. With them you answer: did the browser even send the request? What did the server reply? Is the fault in UI or server? Half of defect diagnosis starts here, and they are already installed in your browser.",
      "To automate repeated checks we need a language and test framework. We chose Python for simplicity, and pytest because it turns a small function whose name starts with test_ into a test that runs and is judged automatically via assert, meaning 'verify that'. To automate the browser itself—opening pages, clicking, typing like a user—we use Playwright later in the course. To test APIs without a UI we use Postman. Each tool serves a different layer, and we reach them in order.",
      "A test environment is a safe copy of the system with fake data, where we break things freely without harming real customers. Testing on production with real data is dangerous: you may delete an order, send mail, or pollute reports. The rule: experiment in a test environment, and only observe production with safe monitoring, no experiments. If your project has no test environment, demanding one is your first quality task.",
      "Finally, teamwork tools: Git saves versions and history of your test files so work is not lost and teams do not clash, and a tracker like Jira or GitHub Issues records defects with status, priority, and owner. A professional tester does not keep results in their head or a lone file on their machine; their work is visible, repeatable, and shareable. This lesson installs only the minimum: browser, Python, pytest, editor, and Git; the rest arrives when needed in its lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أول اختبار آلي يعمل",
          en: "Start here: an easy example first — your first working automated test",
        },
        paragraphs: {
          ar: [
            "ثبّت Python من python.org ثم في الطرفية (Terminal) نفّذ pip install pytest. أنشئ ملفًا اسمه test_discount.py فيه الكود التالي، ثم شغّل pytest -q. سترى نقطة وعبارة نجاح. هذا أول اختبار آلي في حياتك: دالة صغيرة تتأكد أن خصم متجر سند يعطي تسعين.",
            "شرح سطرًا سطرًا: (1) def discount(price): تعرّف دالة اسمها discount تستقبل سعرًا، وكلمة def تعني «عرّف». (2) return price * 0.9 تعيد السعر بعد خصم عشرة بالمئة، أي تسعين بالمئة منه. (3) def test_discount(): تعرّف اختبارًا، وpytest يكتشف أي دالة تبدأ بـtest_ تلقائيًا. (4) assert discount(100) == 90 تعني «تأكد أن خصم مئة يساوي تسعين»؛ إن صحّت نجح الاختبار، وإن كذبت فشل وطبع pytest القيمتين. غيّر 0.9 إلى 1.1 وشغّل مجددًا لترى الفشل بعينيك، فقراءة الفشل مهارة أساسية.",
          ],
          en: [
            "Install Python from python.org, then in the terminal run pip install pytest. Create a file named test_discount.py with the code below, then run pytest -q. You will see a dot and a passed message. This is your first automated test: a small function verifying the Sanad Store discount gives ninety.",
            "Line by line: (1) def discount(price): defines a function named discount receiving a price; def means 'define'. (2) return price * 0.9 returns the price after ten percent off, i.e. ninety percent of it. (3) def test_discount(): defines a test; pytest auto-discovers any function starting with test_. (4) assert discount(100) == 90 means 'verify discount of 100 equals 90'; if true the test passes, if false it fails and pytest prints both values. Change 0.9 to 1.1 and run again to see failure with your own eyes; reading failure is a core skill.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def discount(price):\n    return price * 0.9\n\ndef test_discount():\n    assert discount(100) == 90",
          explanation: {
            ar: "أول اختبار آلي: دالة خصم ودالة اختبار تتأكد من نتيجتها بـassert.",
            en: "First automated test: a discount function and a test function asserting its result.",
          },
          expectedOutput:
            ".                                                                        [100%]\n1 passed",
        },
        table: {
          title: {
            ar: "قرار: أي أداة لأي مهمة؟",
            en: "Decision: which tool for which task?",
          },
          headers: {
            ar: ["المهمة", "الأداة", "متى في الكورس"],
            en: ["Task", "Tool", "When in the course"],
          },
          rows: [
            {
              cellsAr: [
                "فحص صفحة وشبكة وأخطاء متصفح",
                "DevTools في المتصفح",
                "من الآن، وتعمق مع واجهة المستخدم",
              ],
              cellsEn: [
                "Inspect page, network, browser errors",
                "Browser DevTools",
                "From now, deeper with UI testing",
              ],
            },
            {
              cellsAr: [
                "فحوص آلية صغيرة على دوال ومنطق",
                "Python + pytest",
                "من الآن، وتعمق في اختبار الوحدة",
              ],
              cellsEn: [
                "Small automated checks on functions/logic",
                "Python + pytest",
                "From now, deeper in unit testing",
              ],
            },
            {
              cellsAr: [
                "اختبار واجهة برمجة API بلا واجهة",
                "Postman ثم pytest",
                "درس اختبار API",
              ],
              cellsEn: [
                "Test an API with no UI",
                "Postman then pytest",
                "API testing lesson",
              ],
            },
            {
              cellsAr: [
                "أتمتة متصفح كالمستخدم",
                "Playwright",
                "درس واجهة المستخدم E2E",
              ],
              cellsEn: [
                "Automate browser like a user",
                "Playwright",
                "UI end-to-end lesson",
              ],
            },
            {
              cellsAr: ["قياس حمل وسرعة تحت ضغط", "k6", "درس الأداء"],
              cellsEn: [
                "Measure load and speed under pressure",
                "k6",
                "Performance lesson",
              ],
            },
            {
              cellsAr: [
                "تتبع عيوب وحالاتها",
                "Jira / GitHub Issues",
                "درس تقارير العيوب",
              ],
              cellsEn: [
                "Track defects and statuses",
                "Jira / GitHub Issues",
                "Defect reporting lesson",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا تثبّت كل شيء اليوم",
            en: "Note: do not install everything today",
          },
          body: {
            ar: "الأداة تُتعلم عند حاجتها في درسها. اليوم يكفي متصفح وPython وpytest ومحرر وGit.",
            en: "A tool is learned when needed in its lesson. Today browser, Python, pytest, editor, and Git suffice.",
          },
        },
      },
      {
        title: {
          ar: "التحقق من الإعداد: إصدارات ومجلد منظم وGit",
          en: "Verifying setup: versions, organized folder, and Git",
        },
        paragraphs: {
          ar: [
            "الإعداد الجيد يُتحقق منه لا يُفترض. ثلاثة أوامر تخبرك أن كل شيء يعمل: python --version وpytest --version وgit --version. ثم أنشئ مجلد مشروع فيه مجلد tests لملفات الاختبار وملف README يشرح كيف تُشغَّل. التنظيم المبكر البسيط يوفر فوضى لاحقة حين تكبر الاختبارات من ملف إلى مئات.",
            "ابدأ Git من أول يوم: git init داخل المجلد، ثم احفظ نسخة أولى. كل تغيير لاحق في اختباراتك سيكون له تاريخ: ماذا تغير ومتى ولماذا. وحين تعمل مع فريق، يعرف كل شخص نسخة الاختبارات التي شغّلها. اختبارات بلا تاريخ نسخ نتائجها لا تُقارن ولا تُوثق.",
          ],
          en: [
            "Good setup is verified, not assumed. Three commands tell you everything works: python --version, pytest --version, and git --version. Then create a project folder with a tests folder for test files and a README explaining how to run them. Simple early organization prevents later chaos when tests grow from one file to hundreds.",
            "Start Git from day one: git init inside the folder, then save a first version. Every later change to your tests will have history: what changed, when, and why. With a team, everyone knows which test version they ran. Tests without version history produce results that cannot be compared or trusted.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "python --version\npytest --version\ngit --version\nmkdir -p sanad-store-tests/tests\ncd sanad-store-tests && git init",
          explanation: {
            ar: "التحقق من الإصدارات وإنشاء مجلد مشروع وبدء Git.",
            en: "Verify versions, create the project folder, and start Git.",
          },
          expectedOutput:
            "Python 3.12.x\npytest 8.x\ngit version 2.x\nInitialized empty Git repository",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق إعدادك في README",
            en: "Tip: document your setup in a README",
          },
          body: {
            ar: "اكتب أوامر التثبيت والتشغيل في README المشروع؛ زميلك بعد شهر، أو أنت بعد شهر، سيشكرك.",
            en: "Write install and run commands in the project README; your teammate in a month, or you in a month, will thank you.",
          },
        },
      },
      {
        title: {
          ar: "بيئات الاختبار: أين تجرّب دون أن تؤذي أحدًا؟",
          en: "Test environments: where do you experiment without harming anyone?",
        },
        paragraphs: {
          ar: [
            "البيئات المعتادة: بيئة تطوير على جهاز المبرمج، بيئة اختبار (Test/QA) مشتركة ببيانات وهمية مستقرة، بيئة تجهيز (Staging) تشبه الإنتاج قدر الإمكان للفحص الأخير، ثم الإنتاج الحقيقي للعملاء. كلما صعدت اقتربت من الحقيقة وقلّت حريتك في الكسر. بيانات الاختبار وهمية دائمًا: أسماء وبطاقات تجريبية لا بيانات عملاء حقيقيين أبدًا.",
            "اختلاف البيئة عن الإنتاج مصدر عيوب «يعمل عندي»: إصدار مختلف، بيانات مختلفة، إعدادات مختلفة. لذلك نسجل في كل بلاغ عيب: أي بيئة؟ أي إصدار بناء (Build)؟ أي متصفح وجهاز؟ بلاغ بلا بيئة وإصدار يضيع وقت الجميع في إعادة إنتاج قد لا تنجح لأنهم على نسخة أخرى.",
          ],
          en: [
            "Typical environments: development on the programmer's machine, a shared test/QA environment with stable fake data, staging resembling production as closely as possible for final checks, then real production for customers. The higher you go, the closer to reality and the less freedom to break. Test data is always fake: test names and cards, never real customer data.",
            "Environment differences from production cause 'works on my machine' bugs: different version, data, settings. So every defect report records: which environment, which build version, which browser and device? A report without environment and version wastes everyone's time reproducing on possibly another version.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'env = {"name": "qa", "build": "1.4.2", "data": "fake", "browser": "Chrome"}\nfor key, value in env.items():\n    print(key, "=", value)',
          explanation: {
            ar: "بطاقة بيئة تُرفق بكل نتيجة وبلاغ عيب.",
            en: "An environment card attached to every result and defect report.",
          },
          expectedOutput:
            "name = qa\nbuild = 1.4.2\ndata = fake\nbrowser = Chrome",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تجارب على الإنتاج",
            en: "Warning: no experiments on production",
          },
          body: {
            ar: "لا تنشئ طلبات وهمية ولا تحذف ولا تدفع ببطاقات حقيقية في الإنتاج. راقب فقط، وجرّب في بيئة الاختبار.",
            en: "Do not create fake orders, delete, or pay with real cards in production. Only observe; experiment in the test environment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تثبيت عشر أدوات قبل فهم أي مهمة",
          en: "Mistake: installing ten tools before understanding any task",
        },
        body: {
          ar: "الأدوات بلا مهمة عبء. ابدأ بالحد الأدنى وأضف أداة حين تصل درسها وحاجتها.",
          en: "Tools without a task are burden. Start minimal and add a tool when its lesson and need arrive.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدم التحقق من الإصدارات",
          en: "Mistake: not verifying versions",
        },
        body: {
          ar: "اختلاف إصدار Python أو pytest يسبب أخطاء غامضة. وثّق الإصدارات في README من اليوم الأول.",
          en: "Python or pytest version differences cause mysterious errors. Document versions in the README from day one.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: الاختبار ببيانات عملاء حقيقيين",
          en: "Mistake: testing with real customer data",
        },
        body: {
          ar: "خطر خصوصية وقانوني وأخلاقي. بيانات وهمية مولّدة دائمًا، حتى في بيئة الاختبار.",
          en: "A privacy, legal, and ethical risk. Always generated fake data, even in the test environment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جهّز وتحقق",
          en: "Exercise: set up and verify",
        },
        prompt: {
          ar: "ثبّت Python وpytest، أنشئ مجلد sanad-store-tests فيه tests وREADME، شغّل اختبار الخصم، ووثّق الإصدارات والأوامر في README.",
          en: "Install Python and pytest, create sanad-store-tests with tests and README, run the discount test, and document versions and commands in the README.",
        },
        requirements: {
          ar: [
            "نتيجة pytest ناجحة موثقة بلقطة أو نص.",
            "README فيه أوامر التثبيت والتشغيل من الصفر.",
          ],
          en: [
            "Passing pytest result documented as screenshot or text.",
            "README with install and run commands from scratch.",
          ],
        },
        hint: {
          ar: "إن فشل أمر، اقرأ رسالة الخطأ كاملة قبل البحث؛ غالبًا تسمي المشكلة بدقة.",
          en: "If a command fails, read the full error before searching; it usually names the problem precisely.",
        },
        solution: {
          language: "bash",
          code: "mkdir -p sanad-store-tests/tests && cd sanad-store-tests\npip install pytest\n# put test_discount.py in tests/, then:\npytest -q\n# record: python --version / pytest --version in README.md",
          explanation: {
            ar: "إعداد صغير موثق يستطيع أي زميل إعادة بنائه من الصفر.",
            en: "Small documented setup any teammate can rebuild from scratch.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكسر الاختبار واقرأ الفشل",
          en: "Exercise: break the test and read the failure",
        },
        prompt: {
          ar: "غيّر معامل الخصم من 0.9 إلى 1.1، شغّل pytest، وانسخ رسالة الفشل واشرح بجملتين: ما المتوقع وما الفعلي وأين العيب؟ ثم أعد الإصلاح.",
          en: "Change the discount factor from 0.9 to 1.1, run pytest, copy the failure message, and explain in two sentences: expected, actual, and where the defect is. Then fix it back.",
        },
        requirements: {
          ar: [
            "رسالة فشل حقيقية من تشغيلك.",
            "شرح يسمي المتوقع والفعلي ومكان العيب.",
          ],
          en: [
            "A real failure message from your run.",
            "Explanation naming expected, actual, and defect location.",
          ],
        },
        hint: {
          ar: "pytest يطبع assert والقيمتين؛ قارنهما بمتطلب الخصم.",
          en: "pytest prints the assert and both values; compare them with the discount requirement.",
        },
        solution: {
          language: "text",
          code: "FAILED test_discount - assert 110.0 == 90\nExpected 90 (10% off 100), actual 110.0.\nDefect: factor 1.1 adds 10% instead of subtracting.",
          explanation: {
            ar: "قراءة الفشل مهارة يومية: متوقع وفعلي ومكان عيب في سطرين.",
            en: "Reading failure is a daily skill: expected, actual, defect location in two lines.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لكل طبقة أداتها: DevTools للصفحة، pytest للمنطق، Postman للAPI، Playwright للمتصفح.",
      "ابدأ بالحد الأدنى: متصفح وPython وpytest ومحرر وGit، وتحقق من الإصدارات.",
      "assert تعني «تأكد أن»؛ بها يحكم pytest على اختبارك ناجحًا أو فاشلًا.",
      "بيئة الاختبار آمنة ببيانات وهمية؛ الإنتاج للمراقبة لا للتجارب.",
      "وثّق البيئة والإصدار والمتصفح في كل نتيجة وبلاغ.",
    ],
    takeawaysEn: [
      "Each layer has its tool: DevTools for page, pytest for logic, Postman for API, Playwright for browser.",
      "Start minimal: browser, Python, pytest, editor, Git; verify versions.",
      "assert means 'verify that'; with it pytest judges your test pass or fail.",
      "Test environment is safe with fake data; production is for observing, not experimenting.",
      "Document environment, build, and browser in every result and report.",
    ],
    glossary: [
      {
        term: "أدوات المطور (DevTools)",
        definition: {
          ar: "أدوات داخل المتصفح لفحص الصفحة والشبكة والأخطاء.",
          en: "In-browser tools to inspect page, network, and errors.",
        },
      },
      {
        term: "إطار اختبار (Test Framework)",
        definition: {
          ar: "مكتبة تكتشف الاختبارات وتشغلها وتحكم على نتائجها، مثل pytest.",
          en: "A library that discovers, runs, and judges tests, like pytest.",
        },
      },
      {
        term: "بيئة الاختبار (Test Environment)",
        definition: {
          ar: "نسخة آمنة من النظام ببيانات وهمية للتجربة دون إيذاء عملاء.",
          en: "A safe system copy with fake data for experimenting without harming customers.",
        },
      },
      {
        term: "واجهة برمجة التطبيقات (API)",
        definition: {
          ar: "طريقة تواصل البرامج فيما بينها بطلبات وردود دون واجهة بشرية.",
          en: "How programs talk via requests and responses without a human UI.",
        },
      },
      {
        term: "التأكيد (Assert)",
        definition: {
          ar: "عبارة «تأكد أن» التي يفشل الاختبار إن كذبت.",
          en: "The 'verify that' statement that fails the test if false.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def discount(price):\n    return price * 0.9\n\ndef test_discount():\n    assert discount(100) == 90",
    quiz: [
      {
        questionAr: "الصفحة لا ترسل طلب الدفع أصلًا. أين تنظر أولًا؟",
        questionEn:
          "The page never sends the payment request. Where do you look first?",
        optionsAr: [
          "قاعدة بيانات الإنتاج مباشرة",
          "أداة قياس الحمل k6",
          "تبويب الشبكة ووحدة التحكم في DevTools",
          "إعدادات الطابعة",
        ],
        optionsEn: [
          "Production database directly",
          "The k6 load tool",
          "Network tab and console in DevTools",
          "Printer settings",
        ],
        answer: 2,
        explanationAr: "DevTools تريك الطلبات والأخطاء كما حدثت في المتصفح.",
        explanationEn:
          "DevTools shows requests and errors as they happened in the browser.",
      },
      {
        questionAr: "ما عمل عبارة assert في pytest؟",
        questionEn: "What does assert do in pytest?",
        optionsAr: [
          "تطبع رسالة فقط",
          "تصلح العيب تلقائيًا",
          "تنشئ بيئة اختبار",
          "تتحقق من شرط ويفشل الاختبار إن كان كاذبًا",
        ],
        optionsEn: [
          "Only prints a message",
          "Fixes the defect automatically",
          "Creates a test environment",
          "Checks a condition; the test fails if it is false",
        ],
        answer: 3,
        explanationAr: "هي الحكم الآلي بين المتوقع والفعلي داخل الاختبار.",
        explanationEn:
          "It is the automated verdict between expected and actual inside the test.",
      },
      {
        questionAr: "لماذا لا نختبر على بيئة الإنتاج؟",
        questionEn: "Why not test on production?",
        optionsAr: [
          "قد نؤذي عملاء وبيانات حقيقيين ونلوث التقارير",
          "لأنها أسرع من اللازم",
          "لأن الاختبار ممنوع قانونيًا هناك دائمًا",
          "لا سبب، الإنتاج أفضل دائمًا",
        ],
        optionsEn: [
          "We may harm real customers and data and pollute reports",
          "Because it is too fast",
          "Because testing there is always illegal",
          "No reason, production is always better",
        ],
        answer: 0,
        explanationAr: "التجارب في بيئة آمنة وهمية، والإنتاج للمراقبة فقط.",
        explanationEn:
          "Experiments belong in a safe fake environment; production is observe-only.",
      },
      {
        questionAr: "بلاغ عيب بلا بيئة ولا إصدار بناء مشكلته؟",
        questionEn:
          "A defect report without environment or build version: problem?",
        optionsAr: [
          "يصبح أسرع إصلاحًا",
          "قد لا يُعاد إنتاجه لأن الفريق على نسخة أخرى",
          "لا مشكلة إطلاقًا",
          "يتحول إلى اختبار آلي",
        ],
        optionsEn: [
          "It gets fixed faster",
          "It may not reproduce because the team is on another version",
          "No problem at all",
          "It becomes an automated test",
        ],
        answer: 1,
        explanationAr:
          "البيئة والإصدار جزء من دليل العيب وقابلية إعادة إنتاجه.",
        explanationEn:
          "Environment and build are part of defect evidence and reproducibility.",
      },
    ],
  },
  {
    slug: "first-test-case-anatomy",
    titleAr: "أول حالة اختبار (Test Case): تشريحها وكتابتها وتنفيذها",
    titleEn: "Your first test case: anatomy, writing, and execution",
    summaryAr:
      "حالة الاختبار (Test Case) وثيقة صغيرة قابلة للإعادة: هدف، شروط مسبقة، خطوات، بيانات، نتيجة متوقعة، وحكم. في هذا الدرس تكتب أول حالة رسمية لتسجيل دخول متجر سند وخصمه، وتنفذها يدويًا، وتسجل النتيجة الفعلية بدليل، وتتعلم حالات الحكم الأربع: ناجح وفاشل ومحظور وغير منفذ، وكيف تجعل حالتك واضحة لزميل لم ير المتجر من قبل.",
    summaryEn:
      "A test case is a small repeatable document: objective, preconditions, steps, data, expected result, and verdict. In this lesson you write your first formal case for Sanad Store login and discount, execute it manually, record the actual result with evidence, and learn the four verdicts—pass, fail, blocked, not run—and how to make your case clear to a teammate who has never seen the store.",
    duration: "75 دقيقة",
    source: "https://glossary.istqb.org/en_US/search",
    prerequisitesAr: [
      "الدروس السابقة: معنى الاختبار، والأدوات، وأول اختبار آلي صغير.",
      "مثالنا الجاري: تسجيل دخول متجر سند وخصم عشرة بالمئة.",
    ],
    prerequisitesEn: [
      "Previous lessons: test meaning, tools, and a first small automated test.",
      "Running example: Sanad Store login and ten percent discount.",
    ],
    objectivesAr: [
      "تسمية أجزاء حالة الاختبار: معرف وهدف وشروط وخطوات وبيانات ومتوقع وحكم.",
      "كتابة حالة إيجابية وأخرى سلبية لتسجيل الدخول ببيانات محددة.",
      "تنفيذ حالة يدويًا وتسجيل الفعلي بدليل لا بانطباع.",
      "التمييز بين ناجح وفاشل ومحظور وغير منفذ ومتى يستخدم كل حكم.",
      "مراجعة حالة زميل بمعايير وضوح وقابلية إعادة واكتمال.",
    ],
    objectivesEn: [
      "Name test case parts: ID, objective, preconditions, steps, data, expected, verdict.",
      "Write a positive and a negative login case with concrete data.",
      "Execute a case manually and record actual with evidence, not impression.",
      "Distinguish pass, fail, blocked, not run and when each applies.",
      "Review a teammate's case for clarity, repeatability, and completeness.",
    ],
    explanationAr: [
      "حالة الاختبار (Test Case) ليست انطباعًا ولا قائمة أمنيات؛ هي وصفة دقيقة: من أين نبدأ (الشروط المسبقة Preconditions)، ماذا نفعل خطوة خطوة، بأي بيانات، وما الذي يجب أن نراه (النتيجة المتوقعة). قيمتها أن أي مختبر آخر ينفذها فيصل للحكم نفسه، وأنها تُعاد بعد كل إصلاح وتغيير لتتأكد أن السلوك لم ينكسر. بلا حالة مكتوبة، كل تنفيذ مغامرة جديدة لا تُقارن بسابقتها.",
      "الحالة الجيدة محددة البيانات: لا «سجل دخولًا ببيانات صحيحة» بل بريد وكلمة مرور تجريبيان مذكوران، ومنتج وسعر وقسيمة بأسمائها. التحديد يجعل الفشل قابلًا للتشخيص: إن فشلت الحالة عرفنا أي بيانات وأي خطوة. أما الغموض فيجعل كل فشل جدلًا: هل البيانات؟ هل الخطوة؟ هل البيئة؟ الدقة في الكتابة توفر ساعات في التشخيص.",
      "لكل حالة اتجاهان: إيجابية (Positive) تتحقق أن الصحيح يعمل، كدخول ببيانات صحيحة، وسلبية (Negative) تتحقق أن الخاطئ يُرفض بأمان، ككلمة مرور خاطئة لا تفتح الحساب ولا تسرب معلومة. المبتدئ يختبر الإيجابي فقط فيمرر نظامًا يعمل للصادق ويفتح للمهاجم. القاعدة: كل باب له حالة فتح وحالة إغلاق.",
      "أحكام التنفيذ أربعة: ناجح (Pass) طابق الفعلي المتوقع، فاشل (Fail) خالفه ووجدنا عيبًا مرشحًا، محظور (Blocked) لم نستطع التنفيذ لعائق كبيئة ساقطة أو عيب مانع، وغير منفذ (Not Run) لم يحن دوره بعد. الخلط بين فاشل ومحظور يشوه التقارير: المحظور مشكلة بيئة أو اعتماد، والفاشل مشكلة منتج. سجل الحكم مع دليل: لقطة، رقم طلب، رسالة، أو قيمة مقاسة.",
    ],
    explanationEn: [
      "A test case is not an impression or wish list; it is a precise recipe: where we start (preconditions), what we do step by step, with what data, and what we must see (expected result). Its value is that any other tester executes it and reaches the same verdict, and it reruns after every fix and change to confirm behavior did not break. Without a written case, every execution is a new adventure incomparable with the last.",
      "A good case has concrete data: not 'log in with valid data' but named test email and password, product, price, and coupon. Concreteness makes failure diagnosable: if the case fails we know which data and step. Vagueness turns every failure into debate: was it data, step, environment? Precision in writing saves hours in diagnosis.",
      "Every case has two directions: positive verifies the right thing works, like login with correct data; negative verifies the wrong thing is safely rejected, like a wrong password not opening the account or leaking information. Beginners test only positive and pass a system that works for the honest and opens for the attacker. Rule: every door has an open case and a closed case.",
      "Execution verdicts are four: pass (actual matched expected), fail (it differed; defect candidate), blocked (could not execute due to an obstacle like a down environment or blocking defect), and not run (its turn has not come). Mixing fail and blocked distorts reports: blocked is an environment or dependency problem, fail is a product problem. Record the verdict with evidence: screenshot, order number, message, or measured value.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حالة دخول مكتوبة كاملة",
          en: "Start here: an easy example first — a complete written login case",
        },
        paragraphs: {
          ar: [
            "اقرأ الحالة التالية كما لو كنت زميلًا جديدًا: هل تستطيع تنفيذها دون سؤال واحد؟ هذا هو اختبار جودة الحالة. لاحظ المعرف TC-LOGIN-01 الذي يميزها في التقارير، والشروط المسبقة التي تثبت نقطة البداية، والبيانات المحددة، والمتوقع القابل للملاحظة.",
            "شرح سطرًا سطرًا: (1) id معرف فريد يشار إليه في البلاغات والتقارير. (2) precondition حالة البداية: حساب تجريبي موجود وسلة فارغة وبيئة QA. (3) steps خطوات مرقمة بفعل واحد في كل خطوة. (4) expected ما يجب رؤيته بالضبط: اسم المستخدم وعدد سلة صفر. الكود يطبع الحالة منظمة، لكن الحالة تعيش عادة في أداة إدارة اختبار أو ملف مشروعك؛ الشكل يتغير والأجزاء ثابتة.",
          ],
          en: [
            "Read the case below as a new teammate: can you execute it without one question? That is the case quality test. Notice ID TC-LOGIN-01 identifying it in reports, preconditions fixing the start point, concrete data, and observable expected result.",
            "Line by line: (1) id is a unique identifier referenced in reports. (2) precondition is the start state: test account exists, cart empty, QA environment. (3) steps are numbered, one action per step. (4) expected is exactly what must be seen: user name and cart count zero. The code prints the case organized, but cases usually live in a test management tool or project file; format changes, parts stay.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'case = {\n    "id": "TC-LOGIN-01",\n    "precondition": "QA env, user sara@test.example exists, cart empty",\n    "steps": ["open /login", "enter email + password", "click Sign in"],\n    "expected": "home page shows \'Sara\' and cart count 0",\n}\nfor key, value in case.items():\n    print(key, ":", value)',
          explanation: {
            ar: "حالة اختبار كاملة الأجزاء قابلة للتنفيذ من زميل جديد دون أسئلة.",
            en: "A complete test case a new teammate can execute without questions.",
          },
          expectedOutput:
            "id : TC-LOGIN-01\nprecondition : QA env, user sara@test.example exists, cart empty\nsteps : ['open /login', 'enter email + password', 'click Sign in']\nexpected : home page shows 'Sara' and cart count 0",
        },
        table: {
          title: {
            ar: "قرار: أي حكم أسجل؟",
            en: "Decision: which verdict do I record?",
          },
          headers: {
            ar: ["ما حدث", "الحكم", "الإجراء التالي"],
            en: ["What happened", "Verdict", "Next action"],
          },
          rows: [
            {
              cellsAr: [
                "الفعلي طابق المتوقع بدليل",
                "ناجح (Pass)",
                "توثيق الدليل والانتقال للتالية",
              ],
              cellsEn: [
                "Actual matched expected with evidence",
                "Pass",
                "Document evidence, move on",
              ],
            },
            {
              cellsAr: [
                "الفعلي خالف المتوقع",
                "فاشل (Fail)",
                "بلاغ عيب بخطوات وبيانات ودليل",
              ],
              cellsEn: [
                "Actual differed from expected",
                "Fail",
                "Defect report with steps, data, evidence",
              ],
            },
            {
              cellsAr: [
                "بيئة ساقطة أو عيب مانع منع التنفيذ",
                "محظور (Blocked)",
                "تصعيد العائق وتسجيل سببه",
              ],
              cellsEn: [
                "Environment down or blocking defect prevented execution",
                "Blocked",
                "Escalate obstacle, record cause",
              ],
            },
            {
              cellsAr: [
                "لم يحن دور الحالة بعد",
                "غير منفذ (Not Run)",
                "يبقى في خطة التنفيذ بلا حكم",
              ],
              cellsEn: [
                "Case turn has not come yet",
                "Not Run",
                "Stays in execution plan, no verdict",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خطوة واحدة، فعل واحد",
            en: "Note: one step, one action",
          },
          body: {
            ar: "«سجل الدخول وأضف منتجًا وادفع» ثلاث خطوات في سطر؛ إن فشلت لم تعرف أين. فصّلها مرقمة.",
            en: "'Log in, add a product, and pay' is three steps in one line; if it fails you do not know where. Split and number them.",
          },
        },
      },
      {
        title: {
          ar: "الحالة السلبية: الباب يجب أن يبقى مغلقًا",
          en: "The negative case: the door must stay closed",
        },
        paragraphs: {
          ar: [
            "حالة TC-LOGIN-02: كلمة مرور خاطئة لحساب موجود. المتوقع ليس مجرد «لا يدخل» بل تفاصيل أمان: رسالة عامة لا تكشف هل البريد موجود أصلًا، وبقاء في صفحة الدخول، ولا جلسة مفتوحة. الرسالة التي تقول «كلمة المرور خاطئة لهذا الحساب» تسرب معلومة للمهاجم أن الحساب موجود؛ الرسالة الآمنة: «بيانات الدخول غير صحيحة».",
            "أضف حالات سلبية أخرى بعقلية «ماذا لو أساء الاستخدام؟»: حقول فارغة، بريد بلا @، محاولات متكررة سريعة يجب أن تُبطأ أو تُقفل مؤقتًا، ونسخ كلمة المرور في حقل ظاهر. كل حالة سلبية تحمي بابًا؛ وكل باب بلا حالة سلبية افتراض أمان غير مختبر.",
          ],
          en: [
            "Case TC-LOGIN-02: wrong password for an existing account. Expected is not just 'does not enter' but security details: a generic message not revealing whether the email exists, staying on the login page, and no open session. A message saying 'wrong password for this account' leaks to an attacker that the account exists; the safe message: 'Invalid credentials.'",
            "Add more negative cases with a 'what if misused?' mindset: empty fields, email without @, rapid repeated attempts that must slow or temporarily lock, password pasted into a visible field. Each negative case guards a door; every door without a negative case is an untested security assumption.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def login(email, password):\n    users = {"sara@test.example": "correct-horse"}\n    if users.get(email) == password:\n        return "welcome"\n    return "invalid credentials"\n\nprint(login("sara@test.example", "wrong"))\nprint(login("nobody@test.example", "wrong"))',
          explanation: {
            ar: "رسالة عامة واحدة للحالتين لا تسرب وجود الحساب من عدمه.",
            en: "One generic message for both cases leaks nothing about account existence.",
          },
          expectedOutput: "invalid credentials\ninvalid credentials",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب المتوقع السلبي بتفاصيل الأمان",
            en: "Tip: write negative expected with security details",
          },
          body: {
            ar: "«يُرفض» لا تكفي؛ حدد الرسالة والحالة والجلسة وما يجب ألا يحدث.",
            en: "'Rejected' is not enough; specify message, state, session, and what must not happen.",
          },
        },
      },
      {
        title: {
          ar: "تنفيذ وتسجيل: الدليل يفصل بين الرأي والحقيقة",
          en: "Execution and recording: evidence separates opinion from fact",
        },
        paragraphs: {
          ar: [
            "عند التنفيذ سجل: من نفذ، متى، على أي بيئة وبناء ومتصفح، الحكم، والدليل. الدليل قد يكون لقطة شاشة، أو رقم طلب، أو رسالة خطأ منسوخة، أو قيمة مقاسة. بعد شهر، حين يسأل مدير «هل اختبرنا الدخول في إصدار 1.4؟» تجيب السجلات لا الذاكرة. الاختبار بلا سجل عمل لا يمكن إثباته ولا البناء عليه.",
            "راجع حالتك قبل اعتمادها بقائمة سريعة: هل الهدف واضح؟ الشروط كاملة؟ البيانات محددة ووهمية؟ الخطوات مرقمة بفعل واحد؟ المتوقع قابل للملاحظة؟ هل توجد حالة سلبية مقابلة؟ إن نعم كلها، فحالتك جاهزة لزميل ولأتمتة لاحقة؛ فالأتمتة الجيدة تبدأ من حالة يدوية واضحة، لا من فوضى تُسرَّع.",
          ],
          en: [
            "On execution record: who ran it, when, on which environment, build, and browser, the verdict, and evidence. Evidence may be a screenshot, order number, copied error message, or measured value. A month later, when a manager asks 'did we test login in release 1.4?' records answer, not memory. Testing without records is work that cannot be proven or built upon.",
            "Review your case before approving it with a quick list: objective clear? Preconditions complete? Data concrete and fake? Steps numbered, one action each? Expected observable? Matching negative case exists? If all yes, your case is ready for a teammate and later automation; good automation starts from a clear manual case, not accelerated chaos.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'result = {"case": "TC-LOGIN-01", "env": "qa", "build": "1.4.2",\n          "verdict": "PASS", "evidence": "cart badge = 0, name = Sara"}\nprint(result["case"], result["verdict"], "-", result["evidence"])',
          explanation: {
            ar: "سجل تنفيذ كامل: حالة وبيئة وبناء وحكم ودليل.",
            en: "Complete execution record: case, environment, build, verdict, evidence.",
          },
          expectedOutput: "TC-LOGIN-01 PASS - cart badge = 0, name = Sara",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: «يعمل عندي» ليست نتيجة",
            en: "Warning: 'works for me' is not a result",
          },
          body: {
            ar: "بلا بيئة وبناء وبيانات ودليل، لا يستطيع أحد إعادة نتيجتك أو الوثوق بها.",
            en: "Without environment, build, data, and evidence, nobody can repeat or trust your result.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات غامضة مثل «بيانات صحيحة»",
          en: "Mistake: vague data like 'valid data'",
        },
        body: {
          ar: "سمِّ الحساب والمنتج والسعر والقسيمة؛ الغموض يجعل الفشل غير قابل للتشخيص.",
          en: "Name the account, product, price, and coupon; vagueness makes failure undiagnosable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالات إيجابية فقط",
          en: "Mistake: positive cases only",
        },
        body: {
          ar: "كل باب يحتاج حالة إغلاق سلبية، وإلا اختبرت الصادق وتركت المهاجم.",
          en: "Every door needs a negative closed case, or you tested the honest and left the attacker.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تسجيل فاشل لما هو محظور",
          en: "Mistake: recording blocked as fail",
        },
        body: {
          ar: "البيئة الساقطة ليست عيب منتج. الحكم الدقيق يوجه الإصلاح لصاحبه الصحيح.",
          en: "A down environment is not a product defect. Precise verdicts route fixes to the right owner.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حالة خصم إيجابية وسلبية",
          en: "Exercise: positive and negative discount cases",
        },
        prompt: {
          ar: "اكتب حالتين لخصم متجر سند: قسيمة صالحة SAVE10 على منتج بمئة، وقسيمة منتهية OLD5. لكل حالة: معرف وشروط وخطوات وبيانات ومتوقع.",
          en: "Write two Sanad Store discount cases: valid coupon SAVE10 on a 100 product, and expired coupon OLD5. For each: ID, preconditions, steps, data, expected.",
        },
        requirements: {
          ar: [
            "متوقع عددي دقيق في الإيجابية ورسالة دقيقة في السلبية.",
            "بيانات وهمية محددة وبيئة مذكورة.",
          ],
          en: [
            "Exact numeric expected in positive, exact message in negative.",
            "Concrete fake data and named environment.",
          ],
        },
        hint: {
          ar: "احسب الإجمالي بعد الخصم بيدك قبل كتابة المتوقع.",
          en: "Compute the total after discount by hand before writing expected.",
        },
        solution: {
          language: "text",
          code: "TC-DISC-01 QA, cart=100, coupon SAVE10 valid.\nSteps: open cart, enter SAVE10, apply. Expected total 90.\nTC-DISC-02 QA, cart=100, coupon OLD5 expired.\nSteps: open cart, enter OLD5, apply.\nExpected: 'coupon expired', total stays 100.",
          explanation: {
            ar: "حالتان متقابلتان: باب يفتح للصالح ويغلق للمنتهي.",
            en: "Two paired cases: door opens for valid, closes for expired.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نفّذ وسجّل بدليل",
          en: "Exercise: execute and record with evidence",
        },
        prompt: {
          ar: "نفّذ إحدى حالتيك على متجر حقيقي أو نموذج، وسجل البيئة والحكم والدليل، وإن تعذر التنفيذ سجل محظورًا مع السبب.",
          en: "Execute one of your cases on a real store or mock, record environment, verdict, and evidence; if execution is impossible, record blocked with the cause.",
        },
        requirements: {
          ar: [
            "سجل فيه بيئة وحكم ودليل قابل للفحص.",
            "حكم دقيق من الأربعة لا انطباع.",
          ],
          en: [
            "Record with environment, verdict, and checkable evidence.",
            "Precise verdict of the four, not an impression.",
          ],
        },
        hint: {
          ar: "الدليل رقم أو رسالة أو لقطة، لا كلمة «تمام».",
          en: "Evidence is a number, message, or screenshot, not the word 'fine'.",
        },
        solution: {
          language: "text",
          code: "TC-DISC-01 | env: qa build 1.4.2 Chrome | PASS\nEvidence: total shown 90.00, coupon line -10.00.",
          explanation: {
            ar: "سجل قصير يثبت ماذا اختُبر وأين وبأي دليل.",
            en: "Short record proving what was tested, where, with what evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حالة الاختبار وصفة قابلة للإعادة: شروط وخطوات وبيانات ومتوقع وحكم.",
      "البيانات المحددة الوهمية تجعل الفشل قابلًا للتشخيص وإعادة الإنتاج.",
      "كل حالة إيجابية تحتاج مقابلة سلبية تحرس الباب.",
      "الأحكام أربعة: ناجح وفاشل ومحظور وغير منفذ، ولكل منها إجراء.",
      "سجل التنفيذ بالبيئة والدليل يحوّل العمل إلى حقيقة قابلة للإثبات.",
    ],
    takeawaysEn: [
      "A test case is a repeatable recipe: preconditions, steps, data, expected, verdict.",
      "Concrete fake data makes failure diagnosable and reproducible.",
      "Every positive case needs a negative counterpart guarding the door.",
      "Verdicts are four: pass, fail, blocked, not run, each with an action.",
      "Execution records with environment and evidence turn work into provable fact.",
    ],
    glossary: [
      {
        term: "حالة الاختبار (Test Case)",
        definition: {
          ar: "وثيقة خطوات وبيانات ومتوقع قابلة للإعادة والحكم.",
          en: "A repeatable document of steps, data, and expected result.",
        },
      },
      {
        term: "الشروط المسبقة (Preconditions)",
        definition: {
          ar: "حالة البداية المعروفة قبل تنفيذ الخطوات.",
          en: "The known start state before executing steps.",
        },
      },
      {
        term: "الحالة السلبية (Negative Test)",
        definition: {
          ar: "فحص أن المدخل الخاطئ يُرفض بأمان دون تسريب.",
          en: "Checking wrong input is safely rejected without leakage.",
        },
      },
      {
        term: "محظور (Blocked)",
        definition: {
          ar: "تعذر التنفيذ لعائق بيئة أو عيب مانع، لا فشل منتج.",
          en: "Execution prevented by environment or blocking defect, not product failure.",
        },
      },
      {
        term: "الدليل (Evidence)",
        definition: {
          ar: "لقطة أو رقم أو رسالة تثبت الحكم المسجل.",
          en: "Screenshot, number, or message proving the recorded verdict.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'case = {\n    "id": "TC-LOGIN-01",\n    "precondition": "QA env, user sara@test.example exists, cart empty",\n    "steps": ["open /login", "enter email + password", "click Sign in"],\n    "expected": "home page shows \'Sara\' and cart count 0",\n}\nfor key, value in case.items():\n    print(key, ":", value)',
    quiz: [
      {
        questionAr:
          "حالة تقول «سجل دخولًا ببيانات صحيحة وتأكد أنه يعمل». عيبها الأكبر؟",
        questionEn:
          "A case says 'log in with valid data and verify it works.' Biggest flaw?",
        optionsAr: [
          "قصيرة أكثر من اللازم فقط",
          "لا تحتاج معرفًا",
          "مكتوبة بالعربية",
          "بيانات ومتوقع غامضان لا يعاد تنفيذهما بحكم واحد",
        ],
        optionsEn: [
          "Only too short",
          "It needs no ID",
          "It is written in Arabic",
          "Vague data and expected cannot be rerun to one verdict",
        ],
        answer: 3,
        explanationAr:
          "بلا بيانات محددة ومتوقع قابل للملاحظة يختلف الحكم باختلاف المنفذ.",
        explanationEn:
          "Without concrete data and observable expected, verdict varies by executor.",
      },
      {
        questionAr: "بيئة QA ساقطة فلم تستطع تنفيذ حالة الدخول. الحكم؟",
        questionEn:
          "QA environment is down so you cannot run the login case. Verdict?",
        optionsAr: [
          "محظور مع تسجيل السبب",
          "فاشل لأن الدخول لم يعمل",
          "ناجح لأن الكود لم يتغير",
          "احذف الحالة",
        ],
        optionsEn: [
          "Blocked, with cause recorded",
          "Fail because login did not work",
          "Pass because code did not change",
          "Delete the case",
        ],
        answer: 0,
        explanationAr:
          "المحظور مشكلة عائق، والفاشل مشكلة منتج؛ الخلط يشوه التقرير.",
        explanationEn:
          "Blocked is an obstacle problem, fail a product problem; mixing distorts reports.",
      },
      {
        questionAr:
          "كلمة مرور خاطئة أعادت رسالة «كلمة المرور خاطئة لهذا الحساب». المشكلة؟",
        questionEn:
          "Wrong password returned 'wrong password for this account.' Problem?",
        optionsAr: [
          "الرسالة طويلة",
          "تسرب أن الحساب موجود، والآمن رسالة عامة",
          "لا مشكلة، الدقة فضيلة دائمًا",
          "يجب إظهار كلمة المرور الصحيحة",
        ],
        optionsEn: [
          "The message is long",
          "It leaks the account exists; safe is a generic message",
          "No problem, precision is always a virtue",
          "It should show the correct password",
        ],
        answer: 1,
        explanationAr: "الحالة السلبية الجيدة تحدد ما يجب ألا يحدث أيضًا.",
        explanationEn:
          "A good negative case specifies what must not happen too.",
      },
      {
        questionAr: "لماذا نكتب حالة مقابلة سلبية لكل إيجابية؟",
        questionEn: "Why write a negative counterpart for each positive case?",
        optionsAr: [
          "لزيادة عدد الحالات فقط",
          "لأن الأدوات تطلب ذلك",
          "لنتأكد أن الباب يغلق في وجه الخاطئ كما يفتح للصحيح",
          "لا حاجة لها أبدًا",
        ],
        optionsEn: [
          "Only to increase case count",
          "Because tools demand it",
          "To verify the door closes to wrong input as it opens to right",
          "It is never needed",
        ],
        answer: 2,
        explanationAr: "اختبار الإيجابي وحده يمرر نظامًا مفتوحًا للمهاجم.",
        explanationEn:
          "Positive-only testing passes a system open to attackers.",
      },
    ],
  },
];
