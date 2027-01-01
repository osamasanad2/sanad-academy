import type { CourseLesson } from "@/data/course-types";

export const probabilityUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "probability-statistics-from-zero",
    titleAr:
      "الاحتمالات والإحصاء من الصفر (Probability and Statistics from Zero): تجربة عشوائية وفضاء عينة وحدث وأول احتمال",
    titleEn:
      "Probability and statistics from zero: random experiment, sample space, event, and your first probability",
    summaryAr:
      "بداية كورس الاحتمالات والإحصاء في عائلة الرياضيات بلا أي خلفية: ما البيانات ولماذا لا تكفي الحدس، التجربة العشوائية وفضاء العينة والحدث، واحتمال كلاسيكي محسوب بعدّ النتائج الملائمة، مع Python من أول سطر.",
    summaryEn:
      "Start of the Probability and Statistics course in the mathematics family with no background: what data is and why intuition is not enough, random experiment, sample space, and event, and classical probability computed by counting favorable outcomes, with Python from the first line.",
    duration: "90 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "لا متطلب سابق: كورس من الصفر بلا خلفية رياضية أو برمجية؛ الحساب الأساسي (جمع وضرب وكسور) يكفي، وPython تُشرح عند أول استخدام.",
      "موضع الكورس: عائلة الرياضيات، قبل تحليل البيانات وعلوم البيانات وتعلم الآلة.",
    ],
    prerequisitesEn: [
      "No prerequisite: a from-zero course with no mathematics or programming background; basic arithmetic (addition, multiplication, fractions) is enough, and Python is explained at first use.",
      "Course placement: mathematics family, before data analysis, data science, and machine learning.",
    ],
    objectivesAr: [
      "تمييز الإحصاء الوصفي من الاستدلالي وموضع الاحتمال بينهما.",
      "تعريف التجربة العشوائية وفضاء العينة والحدث والنتيجة بأمثلة يومية.",
      "حساب احتمال كلاسيكي: نتائج ملائمة ÷ كل النتائج عند تساوي الفرص.",
      "قراءة احتمال ككسر ونسبة مئوية وعدد بين 0 و1 وتفسيره.",
      "تشغيل أول برنامج Python لحساب احتمال وطباعته.",
    ],
    objectivesEn: [
      "Distinguish descriptive from inferential statistics and where probability sits between them.",
      "Define random experiment, sample space, event, and outcome with everyday examples.",
      "Compute classical probability: favorable outcomes divided by all outcomes when chances are equal.",
      "Read a probability as a fraction, a percentage, and a number between 0 and 1.",
      "Run a first Python program that computes and prints a probability.",
    ],
    explanationAr: [
      "الإحصاء (Statistics) علم جمع البيانات ووصفها واستنتاج ما وراءها. الوصفي (Descriptive) يلخص ما عندك: متوسط درجات فصل وانتشارها. الاستدلالي (Inferential) يعمم من عينة (Sample: جزء صغير) إلى مجتمع (Population: الكل) مع قياس عدم اليقين. الاحتمال (Probability) لغة عدم اليقين التي تربطهما: يصف كيف تتولد البيانات قبل رؤيتها.",
      "التجربة العشوائية (Random Experiment) عملية نعرف نتائجها الممكنة ولا نعرف أيها سيقع: رمي نرد، سحب كرة، قياس زمن استجابة خادم. فضاء العينة (Sample Space) مجموعة كل النتائج الممكنة، ونرمز له Ω أو S. النتيجة (Outcome) عنصر واحد، والحدث (Event) مجموعة جزئية نهتم بها مثل «عدد زوجي».",
      "عند تساوي فرص النتائج، الاحتمال الكلاسيكي P(A) = عدد نتائج الحدث ÷ عدد كل النتائج. نرد عادل: P(زوجي) = 3/6 = 0.5. الاحتمال دائمًا بين 0 (مستحيل) و1 (مؤكد)، ومجموع احتمالات كل النتائج = 1. إن خرج حسابك عن هذا المجال فالخطأ في العدّ لا في الطبيعة.",
      "لماذا Python؟ لأن العدّ اليدوي ينهار مع كبر الفضاء، والمحاكاة لاحقًا تتحقق من النظرية. لا تحتاج خبرة برمجة: كل سطر يُشرح، والبرامج قصيرة، وتشغّلها في أي محرر أو موقع تجريب. الرياضيات هنا هي البطل والكود آلة حاسبة شفافة.",
    ],
    explanationEn: [
      "Statistics is the science of collecting data, describing it, and inferring beyond it. Descriptive statistics summarizes what you have; inferential statistics generalizes from a sample (a small part) to a population (the whole) while measuring uncertainty. Probability is the language of uncertainty linking them: it describes how data is generated before you see it.",
      "A random experiment is a process whose possible outcomes are known but whose actual outcome is not: rolling a die, drawing a ball, measuring server response time. The sample space is the set of all possible outcomes, written Ω or S. An outcome is one element; an event is a subset we care about, such as 'even number'.",
      "When outcomes are equally likely, classical probability P(A) = favorable outcomes / all outcomes. Fair die: P(even) = 3/6 = 0.5. Probability always lies between 0 (impossible) and 1 (certain), and all outcome probabilities sum to 1. A result outside that range means the counting is wrong, not nature.",
      "Why Python? Hand counting collapses as spaces grow, and simulation later verifies theory. No programming experience is needed: every line is explained, programs are short, and they run in any editor or playground. Mathematics is the hero here; code is a transparent calculator.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — احتمال عدد زوجي في نرد",
          en: "Start here: an easy example first — probability of an even die roll",
        },
        paragraphs: {
          ar: [
            "نرد عادل وجوهه 1 إلى 6. الحدث «زوجي» نتائجه 2 و4 و6: ثلاث نتائج من ست، فالاحتمال 3/6 = 0.5 أي 50%. البرنامج التالي يحسبها بدل العدّ اليدوي.",
            "شرح سطرًا سطرًا: (1) outcomes قائمة (List: مجموعة مرتبة بين قوسين مربعين) بكل وجوه النرد، وعلامة = تخزن القيمة في الاسم. (2) even قائمة جديدة تُبنى بمرور على كل وجه واختيار ما باقي قسمته على 2 يساوي صفرًا؛ الرمز % يعني باقي القسمة، و== تعني «هل يساوي؟». (3) len تعدّ العناصر، والقسمة / تعطي كسرًا عشريًا. (4) print تعرض النتيجة، وf قبل النص تعني إدخال قيم المتغيرات داخل الأقواس المعقوفة.",
            "جرّب بنفسك: غيّر النرد إلى 20 وجهًا (range(1, 21)) وتوقع قبل التشغيل: هل يتغير احتمال الزوجي؟ ثم غيّر الشرط إلى أكبر من 4 واحسب يدويًا 2/6 قبل أن ترى الناتج.",
          ],
          en: [
            "A fair die has faces 1 to 6. The event 'even' has outcomes 2, 4, 6: three of six, so probability 3/6 = 0.5, i.e. 50%. The program computes it instead of hand counting.",
            "Line by line: (1) outcomes is a list (an ordered collection in square brackets) of all faces; = stores the value under the name. (2) even is a new list built by scanning each face and keeping those whose remainder on division by 2 is zero; % means remainder and == means 'is equal to?'. (3) len counts elements and / gives a decimal fraction. (4) print shows the result; the f before the text inserts variable values inside the braces.",
            "Try it: change the die to 20 faces (range(1, 21)) and predict before running: does P(even) change? Then change the condition to greater than 4 and hand-compute 2/6 before seeing the output.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'outcomes = [1, 2, 3, 4, 5, 6]\neven = [x for x in outcomes if x % 2 == 0]\np_even = len(even) / len(outcomes)\nprint(f"even outcomes: {even}")\nprint(f"P(even) = {len(even)}/{len(outcomes)} = {p_even}")',
          explanation: {
            ar: "فضاء عينة وحدث واحتمال كلاسيكي في خمسة أسطر.",
            en: "Sample space, event, and classical probability in five lines.",
          },
          expectedOutput: "even outcomes: [2, 4, 6]\nP(even) = 3/6 = 0.5",
        },
      },
      {
        title: {
          ar: "من الصفر: أدواتك وخريطة الكورس",
          en: "From zero: your tools and the course map",
        },
        paragraphs: {
          ar: [
            "تحتاج شيئين فقط: آلة حاسبة أو Python، ودفتر تكتب فيه توقعك قبل كل حساب. ثبّت Python من python.org أو استخدم بيئة متصفح، وافتح محررًا مثل VS Code. المتغير (Variable) اسم يخزن قيمة، والدالة (Function) أمر جاهز مثل print وlen. لا تحفظ صيغًا قبل فهم معناها؛ كل صيغة في الكورس تُبنى من مثال.",
            "خريطة الكورس: وحدة أولى أساس الاحتمال ووصف البيانات، ثانية متغيرات عشوائية وتوزيعات ومحاكاة، ثالثة استدلال: تقدير وفترات ثقة واختبار فرضيات وانحدار ومشروع ختامي. الترتيب مقصود: لا استدلال بلا توزيعات، ولا توزيعات بلا احتمال.",
          ],
          en: [
            "You need only two things: a calculator or Python, and a notebook where you write your prediction before each computation. Install Python from python.org or use a browser environment, and open an editor such as VS Code. A variable is a name storing a value; a function is a ready command such as print and len. Do not memorize formulas before understanding them; every formula in this course is built from an example.",
            "Course map: unit one, probability foundations and describing data; unit two, random variables, distributions, and simulation; unit three, inference: estimation, confidence intervals, hypothesis tests, regression, and a capstone. The order is deliberate: no inference without distributions, no distributions without probability.",
          ],
        },
      },
      {
        title: {
          ar: "فضاءات عينة أكبر: عملتان وكيس كرات",
          en: "Larger sample spaces: two coins and a bag of balls",
        },
        paragraphs: {
          ar: [
            "عملتان: الفضاء {HH, HT, TH, TT} أربع نتائج متساوية، وحدث «صورة واحدة بالضبط» نتيجتان فاحتماله 0.5، و«صورتان» 0.25. لاحظ أن HT وTH نتيجتان مختلفتان لأن الترتيب يهم في توليد الفضاء، ودمجهما خطأ شائع يجعل الفرص غير متساوية.",
            "كيس فيه 3 حمراء و2 زرقاء والسحب عشوائي: P(حمراء) = 3/5 = 0.6. هنا النتائج الأولية هي الكرات الخمس لا اللونان، لأن اللونين غير متساويين. القاعدة الذهبية: عدّ على مستوى تتساوى فيه الفرص، أو زن كل نتيجة باحتمالها.",
          ],
          en: [
            "Two coins: the space {HH, HT, TH, TT} has four equally likely outcomes; 'exactly one head' has two, probability 0.5; 'two heads' 0.25. HT and TH are different outcomes because order matters in generating the space; merging them is a common error that breaks equal likelihood.",
            "A bag with 3 red and 2 blue balls, drawn at random: P(red) = 3/5 = 0.6. The elementary outcomes are the five balls, not the two colors, because colors are not equally likely. Golden rule: count at a level where chances are equal, or weight each outcome by its probability.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from itertools import product\nspace = list(product("HT", repeat=2))\none_head = [s for s in space if s.count("H") == 1]\nprint(space)\nprint(f"P(exactly one head) = {len(one_head)}/{len(space)} = {len(one_head)/len(space)}")\nprint(f"P(red) = 3/5 = {3/5}")',
          explanation: {
            ar: "توليد فضاء عملتين وعدّ حدث، واحتمال كيس الكرات.",
            en: "Generating the two-coin space, counting an event, and the bag probability.",
          },
          expectedOutput:
            "[('H', 'H'), ('H', 'T'), ('T', 'H'), ('T', 'T')]\nP(exactly one head) = 2/4 = 0.5\nP(red) = 3/5 = 0.6",
        },
      },
      {
        title: {
          ar: "تفسير الاحتمال بصدق: تكرار طويل الأمد",
          en: "Interpreting probability honestly: long-run frequency",
        },
        paragraphs: {
          ar: [
            "احتمال 0.5 لا يعدك بصورة في رميتين ولا يمنع عشر صور متتالية؛ هو ادعاء عن التكرار الطويل: في آلاف الرميات تقترب نسبة الصور من 0.5. هذا قانون الأعداد الكبيرة الذي سنبرهنه عمليًا بالمحاكاة في الوحدة الثانية. الخلط بين «متوقع على المدى الطويل» و«مضمون قريبًا» أصل مغالطة المقامر.",
            "في البيانات الحقيقية لا نعرف الفرص مسبقًا: نقدّرها من تكرارات مشاهدة (احتمال تجريبي) أو من نموذج. الإحصاء كله فن الانتقال المنضبط بين النموذج الاحتمالي والبيانات، مع إعلان الافتراضات. كل درس قادم يضيف أداة لهذا الانتقال.",
          ],
          en: [
            "Probability 0.5 does not promise a head in two tosses nor forbid ten heads in a row; it is a long-run claim: over thousands of tosses the head proportion approaches 0.5. This is the law of large numbers, which we will demonstrate by simulation in unit two. Confusing 'expected in the long run' with 'guaranteed soon' is the gambler's fallacy.",
            "With real data we do not know chances in advance: we estimate them from observed frequencies (empirical probability) or from a model. All of statistics is the disciplined move between a probability model and data, with assumptions declared. Each coming lesson adds a tool for that move.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي نوع احتمال تستخدم؟",
            en: "Decision: which kind of probability?",
          },
          headers: {
            ar: ["الحالة", "النوع", "لماذا"],
            en: ["Situation", "Kind", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نرد وعملات وكرات متساوية الفرص",
                "كلاسيكي: ملائم ÷ الكل",
                "العدّ يكفي والفرص معروفة",
              ],
              cellsEn: [
                "Fair dice, coins, equal balls",
                "Classical: favorable / total",
                "Counting suffices, chances known",
              ],
            },
            {
              cellsAr: [
                "زمن استجابة خادم من سجلات شهر",
                "تجريبي: تكرار مشاهد",
                "لا فضاء متساوي الفرص جاهز",
              ],
              cellsEn: [
                "Server response time from a month of logs",
                "Empirical: observed frequency",
                "No ready equal-chance space",
              ],
            },
            {
              cellsAr: [
                "فوز فريقك غدًا برأي خبير",
                "ذاتي/نموذجي معلن الافتراضات",
                "لا تكرار ولا تساوي فرص",
              ],
              cellsEn: [
                "Your team wins tomorrow, expert view",
                "Subjective/model-based, assumptions declared",
                "No repetition, no equal chances",
              ],
            },
            {
              cellsAr: [
                "احتمال عطل قطعة من اختبارات مصنع",
                "تجريبي يتحول لنموذج تنبؤي",
                "بيانات كثيرة منتظمة",
              ],
              cellsEn: [
                "Part failure chance from factory tests",
                "Empirical becoming a predictive model",
                "Much regular data",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "المراجع وإصدار المنهج: أين ترجع كمهندس محترف",
          "en": "References and curriculum version: where to look things up like a professional"
        },
        "paragraphs": {
          "ar": [
            "لكل درس في هذا الكورس مرجع أساسي رسمي مرتبط بموضوعه مباشرة، تجده في رابط «المصدر الرسمي» أسفل الدرس. تعلّم الرجوع إليه عادة مهنية: حين يختلف سلوك أداة عما تتوقع، فالتوثيق الرسمي هو الحكم الأول قبل أي منتدى. والجدول التالي يجمع مرجع الكورس الأساسي وقراءة إضافية للمتقدمين والإصدار الذي يستهدفه المنهج، حتى تعرف حدود ما تتعلمه ومتى تحتاج تحديثًا.",
            "عند اختلاف رقم بين الدرس والكتاب، تحقق أولًا أنك تقارن المسألة نفسها بشروطها نفسها قبل الشك في فهمك."
          ],
          "en": [
            "Every lesson in this course has a primary official reference tied directly to its topic, in the 'official source' link at the lesson's end. Learning to consult it is a professional habit: when a tool behaves unexpectedly, official documentation is the first judge before any forum. The table below gathers the course's primary reference, further reading for advanced learners, and the version this curriculum targets, so you know the boundaries of what you are learning and when you need an update.",
            "When a number differs between lesson and book, first verify you are comparing the same problem with the same conditions before doubting your understanding."
          ]
        },
        "table": {
          "title": {
            "ar": "مراجع الكورس وإصداره المستهدف",
            "en": "Course references and target version"
          },
          "headers": {
            "ar": [
              "البند",
              "التفاصيل"
            ],
            "en": [
              "Item",
              "Details"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "المرجع الأساسي الرسمي",
                "كتاب OpenStax Introductory Statistics الطبعة الثانية، وكل درس مرتبط بموضوعه"
              ],
              "cellsEn": [
                "Primary official reference",
                "OpenStax Introductory Statistics, 2nd edition, each lesson linked to its topic"
              ]
            },
            {
              "cellsAr": [
                "قراءة إضافية للمتقدمين",
                "مسار Khan Academy في الإحصاء والاحتمالات للتدريب التفاعلي الإضافي"
              ],
              "cellsEn": [
                "Further reading",
                "Khan Academy's statistics and probability track for extra interactive practice"
              ]
            },
            {
              "cellsAr": [
                "الإصدار المستهدف",
                "الطبعة الثانية من كتاب OpenStax؛ المفاهيم ثابتة والأمثلة العددية قد تختلف بين الطبعات"
              ],
              "cellsEn": [
                "Target version",
                "OpenStax 2nd edition; concepts are stable while numeric examples may differ between editions"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دمج HT وTH في نتيجة واحدة",
          en: "Mistake: merging HT and TH into one outcome",
        },
        body: {
          ar: "يجعل النتائج غير متساوية الفرص فيفسد العدّ الكلاسيكي؛ أبقِ الترتيب في الفضاء ثم اجمع الحدث.",
          en: "It makes outcomes unequally likely and breaks classical counting; keep order in the space, then collect the event.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتمال أكبر من 1 أو سالب",
          en: "Mistake: probability above 1 or negative",
        },
        body: {
          ar: "مستحيل رياضيًا؛ راجع العدّ: غالبًا عددت الملائم أكثر من الكل أو نسيت نتائج.",
          en: "Mathematically impossible; recheck counting: usually favorable exceeded total or outcomes were missed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: «ظهرت صورة خمس مرات فالكتابة مستحقة»",
          en: "Mistake: 'five heads, so tails is due'",
        },
        body: {
          ar: "مغالطة المقامر: العملة العادلة بلا ذاكرة، واحتمال الصورة يبقى 0.5 كل رمية مستقلة.",
          en: "Gambler's fallacy: a fair coin has no memory; P(head) stays 0.5 on each independent toss.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نردان ومجموع سبعة",
          en: "Exercise: two dice summing to seven",
        },
        prompt: {
          ar: "ولّد فضاء نردين (36 نتيجة) واحسب احتمال أن يكون المجموع 7، واحتمال مجموع أكبر من 9.",
          en: "Generate the two-dice space (36 outcomes) and compute P(sum = 7) and P(sum > 9).",
        },
        requirements: {
          ar: ["استخدم product من itertools.", "اطبع الكسر والعشري معًا."],
          en: [
            "Use product from itertools.",
            "Print fraction and decimal together.",
          ],
        },
        hint: {
          ar: "المجموع 7 يتحقق بست طرق: (1,6) حتى (6,1).",
          en: "Sum 7 occurs six ways: (1,6) through (6,1).",
        },
        solution: {
          language: "python",
          code: "from itertools import product\nspace = list(product(range(1, 7), repeat=2))\nseven = [s for s in space if sum(s) == 7]\nbig = [s for s in space if sum(s) > 9]\nprint(len(space), len(seven), len(seven)/len(space))\nprint(len(big), len(big)/len(space))",
          explanation: {
            ar: "36 نتيجة، و6 للمجموع 7 فالاحتمال سدس، و6 أيضًا لأكبر من 9.",
            en: "36 outcomes, 6 for sum 7 so probability one sixth, and 6 for greater than 9.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كيس كرات ملونة",
          en: "Exercise: a bag of colored balls",
        },
        prompt: {
          ar: "كيس فيه 4 حمراء و3 خضراء و5 زرقاء. احسب احتمال كل لون وتحقق أن المجموع 1.",
          en: "A bag has 4 red, 3 green, 5 blue. Compute each color probability and verify the sum is 1.",
        },
        requirements: {
          ar: ["المجموع 12 كرة.", "تحقق برمجيًا من مجموع الاحتمالات."],
          en: ["Total is 12 balls.", "Verify the probability sum in code."],
        },
        hint: {
          ar: "اقسم كل عدد على 12.",
          en: "Divide each count by 12.",
        },
        solution: {
          language: "python",
          code: 'bag = {"red": 4, "green": 3, "blue": 5}\ntotal = sum(bag.values())\nfor color, n in bag.items():\n    print(color, n, round(n/total, 4))\nprint("sum =", sum(n/total for n in bag.values()))',
          explanation: {
            ar: "احتمالات الألوان تجمع إلى 1 كما يجب.",
            en: "Color probabilities sum to 1 as required.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإحصاء وصفي واستدلالي، والاحتمال لغة عدم اليقين بينهما.",
      "فضاء العينة كل النتائج، والحدث مجموعة جزئية نهتم بها.",
      "كلاسيكيًا: ملائم ÷ الكل عند تساوي الفرص فقط.",
      "الاحتمال بين 0 و1 ومجموع الكل 1.",
      "الاحتمال ادعاء تكرار طويل لا وعد قصير.",
    ],
    takeawaysEn: [
      "Statistics is descriptive and inferential; probability is the uncertainty language between them.",
      "Sample space is all outcomes; an event is the subset we care about.",
      "Classically: favorable / total only when chances are equal.",
      "Probability lies in [0, 1] and totals sum to 1.",
      "Probability is a long-run frequency claim, not a short-run promise.",
    ],
    glossary: [
      {
        term: "Random experiment",
        termAr: "تجربة عشوائية",
        definition: {
          ar: "عملية نعرف نتائجها الممكنة لا نتيجتها الفعلية.",
          en: "A process with known possible outcomes but unknown actual outcome.",
        },
      },
      {
        term: "Sample space",
        termAr: "فضاء العينة",
        definition: {
          ar: "مجموعة كل النتائج الممكنة للتجربة.",
          en: "The set of all possible outcomes.",
        },
      },
      {
        term: "Event",
        termAr: "حدث",
        definition: {
          ar: "مجموعة جزئية من فضاء العينة نهتم باحتمالها.",
          en: "A subset of the sample space whose probability we want.",
        },
      },
      {
        term: "Population / Sample",
        termAr: "مجتمع / عينة",
        definition: {
          ar: "المجتمع الكل المدروس والعينة جزء منه نلاحظه.",
          en: "Population is the whole studied; sample is the observed part.",
        },
      },
      {
        term: "Empirical probability",
        termAr: "احتمال تجريبي",
        definition: {
          ar: "نسبة تكرار مشاهدة في بيانات فعلية.",
          en: "Observed frequency proportion in real data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Probability demo: sample space and event\nfrom itertools import product\nspace = list(product(range(1, 7), repeat=2))  # two dice\ntarget = [s for s in space if sum(s) == 7]\nprint("outcomes:", len(space))\nprint("sum=7 ways:", target)\nprint("P(sum=7) =", len(target), "/", len(space), "=", round(len(target)/len(space), 4))',
    quiz: [
      {
        questionAr: "كيس فيه 2 حمراء و6 زرقاء، سحب عشوائي. احتمال حمراء؟",
        questionEn: "Bag: 2 red, 6 blue, random draw. P(red)?",
        optionsAr: [
          "2/8 = 0.25",
          "2/6 ≈ 0.33",
          "1/2 = 0.5 لأن لونين",
          "6/8 = 0.75",
        ],
        optionsEn: [
          "2/8 = 0.25",
          "2/6 ≈ 0.33",
          "1/2 = 0.5 because two colors",
          "6/8 = 0.75",
        ],
        answer: 0,
        explanationAr: "النتائج الأولية 8 كرات متساوية الفرص، الملائم 2.",
        explanationEn: "Elementary outcomes are 8 equal balls; favorable 2.",
      },
      {
        questionAr: "أي وصف يطابق فضاء العينة لعملتين؟",
        questionEn: "Which is the sample space for two coins?",
        optionsAr: [
          "{صورتان، صورة وكتابة، كتابتان} فقط",
          "{HH, HT, TH, TT}",
          "{H, T}",
          "عدد الصور فقط {0,1,2} بفرص متساوية",
        ],
        optionsEn: [
          "{two heads, mixed, two tails} only",
          "{HH, HT, TH, TT}",
          "{H, T}",
          "Head count {0,1,2} with equal chances",
        ],
        answer: 1,
        explanationAr: "الترتيب جزء من النتيجة، فأربع نتائج متساوية الفرص.",
        explanationEn:
          "Order is part of the outcome: four equally likely outcomes.",
      },
      {
        questionAr: "حسبت احتمالًا فخرج 1.4. الاستنتاج الصحيح؟",
        questionEn: "You computed a probability of 1.4. Correct conclusion?",
        optionsAr: [
          "حدث شبه مؤكد جدًا",
          "النرد منحاز بشدة",
          "خطأ في العدّ حتمًا؛ الاحتمال لا يتجاوز 1",
          "نحتاج عينة أكبر",
        ],
        optionsEn: [
          "A very almost-certain event",
          "The die is heavily biased",
          "Counting error for sure; probability never exceeds 1",
          "We need a larger sample",
        ],
        answer: 2,
        explanationAr: "المجال [0,1] قانون؛ الخروج عنه يكشف خطأ حسابيًا.",
        explanationEn:
          "The [0,1] range is a law; leaving it reveals an arithmetic error.",
      },
      {
        questionAr: "احتمال مطر غدًا 0.3 من نموذج طقس. التفسير الأدق؟",
        questionEn:
          "Rain probability tomorrow is 0.3 from a weather model. Best reading?",
        optionsAr: [
          "سيمطر 30% من اليوم حتمًا",
          "سيمطر على 30% من المدينة",
          "النموذج متأكد بنسبة 30% فقط فتجاهله",
          "في أيام مشابهة كثيرة يمطر نحو 30% منها؛ غدًا إما مطر أو لا",
        ],
        optionsEn: [
          "It will certainly rain 30% of the day",
          "It will rain on 30% of the city",
          "The model is only 30% sure, ignore it",
          "On many similar days about 30% see rain; tomorrow it either rains or not",
        ],
        answer: 3,
        explanationAr:
          "احتمال حدث وحيد يُفهم عبر تكرار حالات مشابهة ومعايرة النموذج.",
        explanationEn:
          "A single-event probability is read through similar cases and model calibration.",
      },
    ],
  },
  {
    slug: "counting-permutations-combinations",
    titleAr:
      "العدّ والتباديل والتوافيق (Counting, Permutations and Combinations): متى يهم الترتيب؟",
    titleEn:
      "Counting, permutations, and combinations: when does order matter?",
    summaryAr:
      "مبدأ الضرب والجمع، المضروب، التباديل عند أهمية الترتيب والتوافيق عند عدمها، مع قاعدة قرار واحدة تحسم أغلب مسائل العدّ وتطبيقات كلمات المرور واللجان واليانصيب.",
    summaryEn:
      "Multiplication and addition principles, factorial, permutations when order matters and combinations when it does not, with one decision rule settling most counting problems and applications to passwords, committees, and lotteries.",
    duration: "90 دقيقة",
    source: "https://www.khanacademy.org/math/statistics-probability",
    prerequisitesAr: [
      "الدرس السابق: الاحتمالات والإحصاء من الصفر (Probability and Statistics from Zero): تجربة عشوائية وفضاء عينة وحدث وأول احتمال.",
    ],
    prerequisitesEn: [
      "Previous lesson: Probability and statistics from zero: random experiment, sample space, event, and your first probability.",
    ],
    objectivesAr: [
      "تطبيق مبدأ الضرب لمراحل متتابعة ومبدأ الجمع لبدائل منفصلة.",
      "حساب المضروب n! وتفسيره كعدد ترتيبات.",
      "حساب التباديل P(n,r) عندما يهم الترتيب.",
      "حساب التوافيق C(n,r) عندما لا يهم الترتيب وربطها بمعامل ذات الحدين.",
      "ترجمة مسألة احتمال إلى عدّ صحيح بلا عدّ مزدوج.",
    ],
    objectivesEn: [
      "Apply the multiplication principle for stages and addition for disjoint alternatives.",
      "Compute factorial n! and interpret it as a number of orderings.",
      "Compute permutations P(n,r) when order matters.",
      "Compute combinations C(n,r) when order does not matter, linked to the binomial coefficient.",
      "Translate a probability problem into correct counting without double counting.",
    ],
    explanationAr: [
      "مبدأ الضرب (Multiplication Principle): قرار من مرحلتين، الأولى a طريقة والثانية b طريقة لكل أولى، فالمجموع a×b. قميص من 4 وبنطال من 3: 12 زيًا. مبدأ الجمع (Addition Principle) للبدائل المنفصلة التي لا تجتمع: اختيار وسيلة نقل من 3 حافلات أو قطارين: 5 طرق. أغلب العدّ تركيب من المبدأين.",
      "المضروب (Factorial) n! = n×(n−1)×...×1 عدد ترتيب n عنصرًا مختلفًا: 4 كتب على رف 24 ترتيبًا، و0! = 1 بالتعريف المفيد. ينمو بسرعة مرعبة: 20! أكبر من 2×10^18، لذلك العدّ الذكي يغلب المحاولة العشوائية.",
      "التباديل (Permutations) اختيار مرتب: P(n,r) = n!/(n−r)! . من 10 عدائين، منصات ذهب وفضة وبرونز: 10×9×8 = 720. الترتيب هنا جزء من النتيجة لأن الذهب غير البرونز.",
      "التوافيق (Combinations) اختيار غير مرتب: C(n,r) = n!/(r!(n−r)!)، نقسم على r! لأن كل مجموعة من r عناصر رُتبت r! مرة في التباديل. لجنة 3 من 10: 120 لا 720. سؤال الحسم واحد: لو بدّلت عنصرين، هل تحصل على نتيجة جديدة؟ نعم تباديل، لا توافيق.",
    ],
    explanationEn: [
      "Multiplication principle: a two-stage decision with a ways then b ways for each gives a×b total. Four shirts and three trousers: 12 outfits. Addition principle covers disjoint alternatives that cannot co-occur: 3 buses or 2 trains: 5 ways. Most counting combines both.",
      "Factorial n! = n×(n−1)×...×1 counts orderings of n distinct items: 4 books on a shelf, 24 orders; 0! = 1 by useful definition. It grows terrifyingly fast: 20! exceeds 2×10^18, so smart counting beats brute force.",
      "Permutations are ordered selections: P(n,r) = n!/(n−r)!. From 10 runners, gold/silver/bronze podiums: 10×9×8 = 720. Order is part of the outcome because gold differs from bronze.",
      "Combinations are unordered selections: C(n,r) = n!/(r!(n−r)!), dividing by r! because each r-set was ordered r! times among permutations. A committee of 3 from 10: 120, not 720. One deciding question: swap two items—new outcome? Yes permutations, no combinations.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "لجنة من 3 أشخاص تختارهم من 5 أصدقاء: الترتيب لا يهم، فالعدد C(5,3) = 10. البرنامج يحسبها بصيغة جاهزة ثم يعدّ المجموعات فعليًا للتحقق.",
            "شرح سطرًا سطرًا: (1) from math import comb يستورد دالة التوافيق من مكتبة الرياضيات؛ الاستيراد يعني جلب أداة جاهزة. (2) comb(5, 3) تحسب 5!/(3!2!). (3) combinations من itertools تولّد كل مجموعة ثلاثية من الأسماء، وlist تجمعها قائمة. (4) نطبع العددين؛ تطابقهما تحقق مستقل من الصيغة.",
            "غيّر الأصدقاء إلى 6 واللجنة إلى 2 وتوقع C(6,2)=15 قبل التشغيل، ثم جرّب لجنة 4 من 6 ولاحظ أنها تساوي لجنة 2: اختيار من يدخل كاختيار من يخرج.",
          ],
          en: [
            "A committee of 3 chosen from 5 friends: order does not matter, so C(5,3) = 10. The program computes it by formula, then actually lists the groups to verify.",
            "Line by line: (1) from math import comb imports the combination function from the math library; importing brings in a ready tool. (2) comb(5, 3) computes 5!/(3!2!). (3) combinations from itertools generates every triple of names; list collects them. (4) We print both counts; their agreement independently verifies the formula.",
            "Change to 6 friends and committee 2, predict C(6,2)=15 before running, then try committee 4 from 6 and notice it equals committee 2: choosing who enters equals choosing who leaves.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from math import comb\nfrom itertools import combinations\nprint("C(5,3) =", comb(5, 3))\ngroups = list(combinations(["A", "B", "C", "D", "E"], 3))\nprint(len(groups))\nprint(groups[:3])',
          explanation: {
            ar: "توافيق بالصيغة وبالتوليد الفعلي معًا.",
            en: "Combinations by formula and by actual generation.",
          },
          expectedOutput:
            "C(5,3) = 10\n10\n[('A', 'B', 'C'), ('A', 'B', 'D'), ('A', 'B', 'E')]",
        },
      },
      {
        title: {
          ar: "كلمات المرور وقوة العدّ",
          en: "Passwords and the power of counting",
        },
        paragraphs: {
          ar: [
            "رمز من 4 أرقام مع التكرار: 10^4 = 10000 احتمالًا، يُخترق بالتخمين الشامل سريعًا. كلمة من 8 أحرف صغيرة وكبيرة وأرقام (62 رمزًا): 62^8 ≈ 2.18×10^14، وكل حرف إضافي يضرب الفضاء في 62. لهذا الطول أهم من التعقيد الشكلي: مبدأ الضرب يعمل لصالحك أو ضدك.",
            "بدون تكرار يتغير العدّ: أرقام مختلفة لأربعة خانات 10×9×8×7 = 5040. سؤال «هل يُسمح بالتكرار؟» قبل أي صيغة، وهو شقيق سؤال الترتيب. مسائل العدّ تُحسم بسؤالين: ترتيب؟ تكرار؟",
          ],
          en: [
            "A 4-digit PIN with repetition: 10^4 = 10,000 possibilities, brute-forced quickly. An 8-character password from 62 symbols: 62^8 ≈ 2.18×10^14, and each extra character multiplies the space by 62. Length beats cosmetic complexity: the multiplication principle works for or against you.",
            "Without repetition counting changes: distinct digits in four places, 10×9×8×7 = 5,040. Ask 'is repetition allowed?' before any formula; it is the sibling of the order question. Counting problems are settled by two questions: order? repetition?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print("PIN 4 digits:", 10**4)\nprint("password 8 of 62:", 62**8)\nprint("password 12 of 62:", 62**12)\nprint("distinct 4 digits:", 10*9*8*7)',
          explanation: {
            ar: "فضاءات كلمات مرور بمبدأ الضرب.",
            en: "Password spaces by the multiplication principle.",
          },
          expectedOutput:
            "PIN 4 digits: 10000\npassword 8 of 62: 218340105584896\npassword 12 of 62: 3226266762397899821056\ndistinct 4 digits: 5040",
        },
      },
      {
        title: {
          ar: "احتمال بالعدّ: يانصيب وأوراق لعب",
          en: "Probability by counting: lottery and cards",
        },
        paragraphs: {
          ar: [
            "يانصيب تختار 6 أرقام من 49 بلا ترتيب: C(49,6) = 13,983,816 تركيبة، واحتمال الفوز بالجائزة 1 من نحو 14 مليونًا. العدّ هنا يحوّل وهم «قريب من الفوز» إلى رقم صادق: مطابقة 5 أرقام لا تقربك حسابيًا من الستة.",
            "من ورق 52، احتمال آسَين في سحبتين بلا إرجاع: C(4,2)/C(52,2) = 6/1326 ≈ 0.0045. لاحظ اتساق المستوى: بسط ومقام كلاهما توافيق غير مرتبة. خلط مستويين (مرتب فوق غير مرتب) خطأ كلاسيكي.",
          ],
          en: [
            "A lottery picking 6 numbers from 49 unordered: C(49,6) = 13,983,816 combinations; jackpot probability 1 in about 14 million. Counting turns the 'close to winning' illusion into an honest number: matching 5 is not arithmetically close to 6.",
            "From a 52-card deck, P(two aces in two draws without replacement) = C(4,2)/C(52,2) = 6/1326 ≈ 0.0045. Note level consistency: numerator and denominator are both unordered combinations. Mixing levels (ordered over unordered) is a classic error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from math import comb\nprint("C(49,6) =", comb(49, 6))\nprint("P(jackpot) =", 1/comb(49, 6))\nprint("P(two aces) =", comb(4, 2), "/", comb(52, 2), "=", comb(4, 2)/comb(52, 2))',
          explanation: {
            ar: "احتمالات يانصيب وآسَين بالتوافيق.",
            en: "Lottery and two-aces probabilities via combinations.",
          },
          expectedOutput:
            "C(49,6) = 13983816\nP(jackpot) = 7.151123842018516e-08\nP(two aces) = 6 / 1326 = 0.004524886877828055",
        },
      },
      {
        title: {
          ar: "عدّ مزدوج ومتممات ذكية",
          en: "Double counting and smart complements",
        },
        paragraphs: {
          ar: [
            "أخطر أخطاء العدّ عدّ النتيجة نفسها مرتين أو نسيان حالات. دفاعان: اختبار صغير تولّد فيه كل الحالات برمجيًا وتقارن بالصيغة، وحيلة المتمم: عدّ «على الأقل واحد» = الكل − «لا شيء». لجنة 3 من 5 رجال و5 نساء فيها امرأة على الأقل: C(10,3) − C(5,3) = 120 − 10 = 110.",
            "المتمم سيعود في الاحتمالات والتوزيعات باستمرار. قاعدة عملية: إذا رأيت «على الأقل» ففكر في المتمم أولًا، وإذا رأيت «بالضبط» فعدّ مباشرة.",
          ],
          en: [
            "The deadliest counting errors are double counting and missing cases. Two defenses: a small test generating all cases in code against the formula, and the complement trick: 'at least one' = total − 'none'. A committee of 3 from 5 men and 5 women with at least one woman: C(10,3) − C(5,3) = 120 − 10 = 110.",
            "Complements return constantly in probability and distributions. Practical rule: see 'at least', think complement first; see 'exactly', count directly.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي أداة عدّ؟",
            en: "Decision: which counting tool?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "مثال"],
            en: ["Situation", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "مراحل متتابعة مستقلة الخيارات",
                "مبدأ الضرب",
                "زي: 4×3=12",
              ],
              cellsEn: [
                "Sequential stages",
                "Multiplication principle",
                "Outfit: 4×3=12",
              ],
            },
            {
              cellsAr: ["ترتيب كل العناصر", "مضروب n!", "4 كتب: 24"],
              cellsEn: ["Ordering all items", "Factorial n!", "4 books: 24"],
            },
            {
              cellsAr: [
                "اختيار مرتب بلا تكرار",
                "تباديل P(n,r)",
                "منصة 3 من 10: 720",
              ],
              cellsEn: [
                "Ordered selection, no repetition",
                "Permutations P(n,r)",
                "Podium 3 of 10: 720",
              ],
            },
            {
              cellsAr: [
                "اختيار غير مرتب بلا تكرار",
                "توافيق C(n,r)",
                "لجنة 3 من 10: 120",
              ],
              cellsEn: [
                "Unordered selection, no repetition",
                "Combinations C(n,r)",
                "Committee 3 of 10: 120",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تباديل مكان توافيق",
          en: "Mistake: permutations instead of combinations",
        },
        body: {
          ar: "لجنة لا منصة: الترتيب داخل اللجنة لا يصنع لجنة جديدة؛ اسأل سؤال التبديل دائمًا.",
          en: "A committee is not a podium: internal order makes no new committee; always ask the swap question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان التكرار المسموح",
          en: "Mistake: forgetting allowed repetition",
        },
        body: {
          ar: "رمز PIN يسمح بتكرار الرقم فهو 10^4 لا 10×9×8×7؛ اقرأ شروط المسألة حرفيًا.",
          en: "A PIN allows repeated digits, so 10^4 not 10×9×8×7; read problem conditions literally.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع بدل ضرب المراحل",
          en: "Mistake: adding instead of multiplying stages",
        },
        body: {
          ar: "قميص وبنطال معًا ضرب، وسيلة بديلة جمع؛ «و» المتتابعة ضرب و«أو» المنفصلة جمع.",
          en: "Shirt and trousers together multiply; alternative transport adds. Sequential 'and' multiplies, disjoint 'or' adds.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منصة ولجنة من 8",
          en: "Exercise: podium and committee from 8",
        },
        prompt: {
          ar: "من 8 متسابقين احسب عدد منصات التتويج المرتبة وعدد لجان 3، وفسّر الفرق بعامل 6.",
          en: "From 8 contestants compute ordered podiums and committees of 3; explain the factor 6.",
        },
        requirements: {
          ar: ["استخدم perm وcomb من math.", "اطبع النسبة بينهما."],
          en: ["Use perm and comb from math.", "Print their ratio."],
        },
        hint: {
          ar: "كل لجنة تُرتب 3! = 6 مرات.",
          en: "Each committee orders 3! = 6 ways.",
        },
        solution: {
          language: "python",
          code: 'from math import perm, comb\nprint("podiums P(8,3) =", perm(8, 3))\nprint("committees C(8,3) =", comb(8, 3))\nprint("ratio =", perm(8, 3)/comb(8, 3))',
          explanation: {
            ar: "336 منصة مقابل 56 لجنة، والنسبة 6 = 3!.",
            en: "336 podiums vs 56 committees; ratio 6 = 3!.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احتمال لجنة مختلطة",
          en: "Exercise: mixed committee probability",
        },
        prompt: {
          ar: "لجنة 3 من 4 مهندسين و4 مصممين. احتمال أن تضم مهندسًا ومصممًا معًا (لا كلها من نوع واحد)؟",
          en: "Committee of 3 from 4 engineers and 4 designers. Probability it mixes both types?",
        },
        requirements: {
          ar: ["استخدم المتمم: الكل ناقص أحادي النوع.", "اطبع كسرًا وعشريًا."],
          en: [
            "Use complement: total minus single-type.",
            "Print fraction and decimal.",
          ],
        },
        hint: {
          ar: "أحادي النوع: C(4,3)+C(4,3).",
          en: "Single-type: C(4,3)+C(4,3).",
        },
        solution: {
          language: "python",
          code: "from math import comb\ntotal = comb(8, 3)\nsingle = comb(4, 3) + comb(4, 3)\nmixed = total - single\nprint(total, single, mixed, mixed/total)",
          explanation: {
            ar: "56 لجنة، 8 أحادية، فالمختلطة 48 واحتمالها نحو 0.857.",
            en: "56 committees, 8 single-type, so 48 mixed, probability about 0.857.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مراحل متتابعة تُضرب وبدائل منفصلة تُجمع.",
      "n! ترتيبات كل العناصر وينمو بسرعة.",
      "الترتيب يهم: تباديل؛ لا يهم: توافيق.",
      "سؤالا الحسم: ترتيب؟ تكرار؟",
      "«على الأقل» تنادي المتمم.",
    ],
    takeawaysEn: [
      "Sequential stages multiply; disjoint alternatives add.",
      "n! orders all items and grows fast.",
      "Order matters: permutations; not: combinations.",
      "Two deciding questions: order? repetition?",
      "'At least' calls for the complement.",
    ],
    glossary: [
      {
        term: "Factorial",
        termAr: "مضروب",
        definition: {
          ar: "حاصل ضرب الأعداد من n إلى 1 وعدد ترتيبات n عنصرًا.",
          en: "Product n down to 1; number of orderings of n items.",
        },
      },
      {
        term: "Permutation",
        termAr: "تبديل (ترتيب)",
        definition: {
          ar: "اختيار مرتب من عناصر بلا تكرار.",
          en: "Ordered selection without repetition.",
        },
      },
      {
        term: "Combination",
        termAr: "توفيق (اختيار)",
        definition: {
          ar: "اختيار غير مرتب من عناصر بلا تكرار.",
          en: "Unordered selection without repetition.",
        },
      },
      {
        term: "Multiplication principle",
        termAr: "مبدأ الضرب",
        definition: {
          ar: "ضرب طرق المراحل المتتابعة لحساب الكل.",
          en: "Multiplying stage ways to count the total.",
        },
      },
      {
        term: "Complement",
        termAr: "متمم",
        definition: {
          ar: "كل ما ليس الحدث؛ عدّه أحيانًا أسهل.",
          en: "Everything not the event; sometimes easier to count.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Counting demo: order or not?\nfrom math import perm, comb, factorial\nprint("5! =", factorial(5))\nprint("P(10,3) podium =", perm(10, 3))\nprint("C(10,3) committee =", comb(10, 3))\nprint("C(49,6) lottery =", comb(49, 6))',
    quiz: [
      {
        questionAr: "فريق قيادة: رئيس ونائب وأمين من 9 أشخاص. عدد الطرق؟",
        questionEn:
          "Leadership: president, deputy, secretary from 9 people. Ways?",
        optionsAr: ["C(9,3)=84", "P(9,3)=504", "9^3=729", "9!=362880"],
        optionsEn: ["C(9,3)=84", "P(9,3)=504", "9^3=729", "9!=362880"],
        answer: 1,
        explanationAr: "المناصب مختلفة فالترتيب يهم وبلا تكرار: 9×8×7.",
        explanationEn: "Distinct roles, order matters, no repetition: 9×8×7.",
      },
      {
        questionAr: "اختيار 4 كتب للقراءة من 7 دون ترتيب. العدد؟",
        questionEn: "Choosing 4 books to read from 7, unordered. Count?",
        optionsAr: ["P(7,4)=840", "7×4=28", "C(7,4)=35", "4!=24"],
        optionsEn: ["P(7,4)=840", "7×4=28", "C(7,4)=35", "4!=24"],
        answer: 2,
        explanationAr: "مجموعة قراءة لا ترتيب لها: توافيق.",
        explanationEn: "A reading set has no order: combinations.",
      },
      {
        questionAr: "رمز من 3 خانات، كل خانة حرف من 26 مع التكرار. الاحتمالات؟",
        questionEn:
          "Code of 3 slots, each a letter of 26 with repetition. Possibilities?",
        optionsAr: [
          "26×25×24=15600",
          "C(26,3)=2600",
          "26+26+26=78",
          "26^3=17576",
        ],
        optionsEn: [
          "26×25×24=15600",
          "C(26,3)=2600",
          "26+26+26=78",
          "26^3=17576",
        ],
        answer: 3,
        explanationAr: "تكرار مسموح ومراحل متتابعة: ضرب 26 ثلاث مرات.",
        explanationEn:
          "Repetition allowed, sequential stages: 26 multiplied thrice.",
      },
      {
        questionAr: "لجنة 2 من 6 فيها شخص محدد على الأقل... الأسهل حسابيًا؟",
        questionEn:
          "Committee of 2 from 6 containing a specified person; easiest route?",
        optionsAr: [
          "ثبّت الشخص واختر الثاني من 5: 5 لجان",
          "C(6,2)=15 كلها صالحة",
          "P(6,2)=30",
          "6!=720",
        ],
        optionsEn: [
          "Fix the person, choose the second from 5: 5 committees",
          "C(6,2)=15, all valid",
          "P(6,2)=30",
          "6!=720",
        ],
        answer: 0,
        explanationAr: "تثبيت المطلوب يختصر العدّ إلى اختيار واحد من الباقين.",
        explanationEn:
          "Fixing the required member reduces counting to one choice from the rest.",
      },
    ],
  },
  {
    slug: "probability-rules-conditional",
    titleAr:
      "قواعد الاحتمال والاحتمال الشرطي (Probability Rules and Conditional Probability): جمع وضرب ومتمم و«علما بأن»",
    titleEn:
      "Probability rules and conditional probability: addition, multiplication, complement, and 'given that'",
    summaryAr:
      "قاعدة الجمع مع التقاطع، المتمم، الاحتمال الشرطي كتضييق لفضاء العينة، قاعدة الضرب العامة، وجداول الاحتمال المشترك، بأمثلة بطاقات وطلاب وخوادم.",
    summaryEn:
      "Addition rule with intersection, complement, conditional probability as shrinking the sample space, the general multiplication rule, and joint probability tables, with cards, students, and servers examples.",
    duration: "90 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: العدّ والتباديل والتوافيق (Counting, Permutations and Combinations): متى يهم الترتيب؟.",
    ],
    prerequisitesEn: [
      "Previous lesson: Counting, permutations, and combinations: when does order matter?.",
    ],
    objectivesAr: [
      "حساب احتمال الاتحاد بطرح التقاطع مرة واحدة.",
      "استخدام المتمم لاحتمالات «على الأقل».",
      "تعريف الاحتمال الشرطي P(A|B) كفضاء مضيّق وحسابه.",
      "تطبيق قاعدة الضرب العامة P(A∩B)=P(B)P(A|B).",
      "قراءة جدول احتمال مشترك واستخراج هوامش وشروط.",
    ],
    objectivesEn: [
      "Compute union probability subtracting the intersection once.",
      "Use the complement for 'at least' probabilities.",
      "Define conditional probability P(A|B) as a shrunken space and compute it.",
      "Apply the general multiplication rule P(A∩B)=P(B)P(A|B).",
      "Read a joint probability table and extract margins and conditionals.",
    ],
    explanationAr: [
      "الاتحاد (Union) A∪B يعني A أو B أو كليهما، والتقاطع (Intersection) A∩B يعني كليهما معًا. قاعدة الجمع: P(A∪B) = P(A) + P(B) − P(A∩B)، لأن التقاطع حُسب مرتين. إن تنافى الحدثان (Mutually Exclusive: لا يجتمعان) فالتقاطع صفر وتصبح جمعًا بسيطًا. من ورق: P(آس أو قلب) = 4/52 + 13/52 − 1/52 = 16/52.",
      "المتمم (Complement) A' كل ما ليس A، وP(A') = 1 − P(A). «على الأقل صورة في 3 رميات» = 1 − P(لا صورة) = 1 − (1/2)^3 = 7/8. المتمم يحوّل مسائل متفرعة إلى حساب واحد.",
      "الاحتمال الشرطي (Conditional Probability) P(A|B) احتمال A علما بأن B وقع: نضيّق الفضاء إلى B فقط ونسأل نسبة A داخله. الصيغة P(A|B) = P(A∩B)/P(B) بشرط P(B)>0. معلومة جديدة تغيّر الاحتمال؛ هذا قلب التحديث المعرفي كله.",
      "قاعدة الضرب العامة تعيد ترتيب الشرطي: P(A∩B) = P(B) × P(A|B). سحب آس ثم ملك بلا إرجاع: (4/52)×(4/51). الجدول المشترك (Joint Table) ينظم كل هذا: خلايا تقاطعات، وهوامش (Margins) مجاميع صفوف وأعمدة، وكل شرطي نسبة خلية إلى هامش.",
    ],
    explanationEn: [
      "Union A∪B means A or B or both; intersection A∩B means both together. Addition rule: P(A∪B) = P(A) + P(B) − P(A∩B), because the intersection was counted twice. If events are mutually exclusive the intersection is zero and it is plain addition. Cards: P(ace or heart) = 4/52 + 13/52 − 1/52 = 16/52.",
      "Complement A' is everything not A, and P(A') = 1 − P(A). 'At least one head in 3 tosses' = 1 − P(no head) = 1 − (1/2)^3 = 7/8. The complement turns branching problems into one computation.",
      "Conditional probability P(A|B) is the probability of A given B occurred: shrink the space to B only and ask A's share inside it. Formula P(A|B) = P(A∩B)/P(B) for P(B)>0. New information changes probability; this is the heart of all knowledge updating.",
      "The general multiplication rule rearranges the conditional: P(A∩B) = P(B) × P(A|B). Ace then king without replacement: (4/52)×(4/51). A joint table organizes all this: cells are intersections, margins are row/column totals, and every conditional is a cell divided by a margin.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "فصل 30 طالبًا: 18 يدرسون Python و12 يدرسون SQL و7 يدرسون كليهما. احتمال أن يدرس طالب عشوائي Python علما بأنه يدرس SQL: نضيّق إلى 12 طالب SQL، منهم 7 Python، فالاحتمال 7/12 ≈ 0.583.",
            "شرح سطرًا سطرًا: (1) نخزن الأعداد الثلاثة في متغيرات بأسماء واضحة. (2) الاتحاد = 18+12−7 بطرح التقاطع مرة. (3) الشرطي = التقاطع ÷ عدد SQL لأن الفضاء المضيّق هو طلاب SQL. (4) نطبع النتيجتين مع تقريب ثلاث خانات بـround.",
            "غيّر التقاطع إلى 0 ولاحظ الاتحاد، ثم إلى 12 (كل SQL داخل Python) واحسب الشرطي بيدك قبل التشغيل: ماذا يعني 1 هنا؟",
          ],
          en: [
            "A class of 30: 18 study Python, 12 study SQL, 7 study both. P(Python given SQL): shrink to the 12 SQL students, 7 of whom study Python, so 7/12 ≈ 0.583.",
            "Line by line: (1) store the three counts in clearly named variables. (2) union = 18+12−7, subtracting the intersection once. (3) conditional = intersection / SQL count because the shrunken space is SQL students. (4) print both, rounding to three decimals with round.",
            "Set the intersection to 0 and watch the union, then to 12 (all SQL inside Python) and hand-compute the conditional before running: what does 1 mean here?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'python_n, sql_n, both = 18, 12, 7\nunion = python_n + sql_n - both\np_python_given_sql = both / sql_n\nprint("either:", union, "of 30 =", round(union/30, 3))\nprint("P(Python | SQL) =", round(p_python_given_sql, 3))',
          explanation: {
            ar: "اتحاد وشرطي من أعداد فصل واحد.",
            en: "Union and conditional from one class's counts.",
          },
          expectedOutput: "either: 23 of 30 = 0.767\nP(Python | SQL) = 0.583",
        },
      },
      {
        title: {
          ar: "جدول مشترك: جنس ونجاح بلا انحياز قراءة",
          en: "Joint table: group and success without reading bias",
        },
        paragraphs: {
          ar: [
            "جدول 200 متقدم لوظيفة: قسم أ قبل 40 من 80، وقسم ب قبل 30 من 120. الهوامش: مقبولون 70 ومرفوضون 130. P(قبول|أ) = 0.5 وP(قبول|ب) = 0.25. الشرطي يقارن داخل كل قسم، بينما P(أ|قبول) = 40/70 ≈ 0.571 سؤال مختلف تمامًا: عكس الشرط خطأ سنقابله في بايز.",
            "انتباه لمفارقة سيمبسون لاحقًا: تجميع جداول فرعية قد يعكس اتجاه العلاقة. الجدول المشترك ليس زخرفة؛ هو خريطة كل الأسئلة الممكنة وإجاباتها بنسب خلية إلى هامش.",
          ],
          en: [
            "A table of 200 applicants: department A accepted 40 of 80, B accepted 30 of 120. Margins: 70 accepted, 130 rejected. P(accept|A) = 0.5 and P(accept|B) = 0.25. Conditionals compare inside each department, while P(A|accept) = 40/70 ≈ 0.571 is a wholly different question: reversing the condition, an error Bayes will confront.",
            "Beware Simpson's paradox later: aggregating sub-tables can reverse a relationship's direction. The joint table is not decoration; it maps every possible question and answers each as cell over margin.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print("P(accept|A) =", 40/80)\nprint("P(accept|B) =", 30/120)\nprint("P(A|accept) =", round(40/70, 3))\nprint("P(accept) =", 70/200)',
          explanation: {
            ar: "شرطيان باتجاهين مختلفين من جدول واحد.",
            en: "Conditionals in two directions from one table.",
          },
          expectedOutput:
            "P(accept|A) = 0.5\nP(accept|B) = 0.25\nP(A|accept) = 0.571\nP(accept) = 0.35",
        },
      },
      {
        title: {
          ar: "ضرب متسلسل بلا إرجاع",
          en: "Sequential multiplication without replacement",
        },
        paragraphs: {
          ar: [
            "سحب كرتين حمراوين من كيس 5 حمراء و5 زرقاء بلا إرجاع: (5/10)×(4/9) = 20/90 ≈ 0.222. السحبة الثانية شرطية لأن الكيس تغير. مع الإرجاع يبقى (1/2)×(1/2) = 0.25. الفرق صغير هنا وكبير عندما تصغر المجموعة.",
            "نفس المنطق في جودة الإنتاج: احتمال عينتين معيبتين متتاليتين من دفعة صغيرة بلا إرجاع يختلف عن نموذج مستقل. اسأل دائمًا: هل تغير الفضاء بعد الخطوة الأولى؟",
          ],
          en: [
            "Drawing two red balls from 5 red and 5 blue without replacement: (5/10)×(4/9) = 20/90 ≈ 0.222. The second draw is conditional because the bag changed. With replacement it stays (1/2)×(1/2) = 0.25. The gap is small here, large when the pool is small.",
            "Same logic in production quality: two consecutive defectives from a small batch without replacement differ from an independent model. Always ask: did the space change after step one?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print("without replacement:", round((5/10)*(4/9), 3))\nprint("with replacement:", (5/10)*(5/10))',
          explanation: {
            ar: "إرجاع أو لا إرجاع يغير الاحتمال.",
            en: "Replacement or not changes the probability.",
          },
          expectedOutput: "without replacement: 0.222\nwith replacement: 0.25",
        },
      },
      {
        title: {
          ar: "«أو» في اللغة و«أو» في الرياضيات",
          en: "'Or' in language versus 'or' in mathematics",
        },
        paragraphs: {
          ar: [
            "في كلامنا اليومي «أو» قد تعني واحدًا فقط، وفي الاحتمال تعني واحدًا على الأقل شاملة كليهما. ترجمة المسألة نصف الحل: «آس أو قلب» يشمل آس القلب. و«و» تعني تقاطعًا، و«علما بأن» شرطيًا، و«على الأقل» متممًا غالبًا. احتفظ بقاموس الترجمة هذا طوال الكورس.",
            "عند الشك ارسم مخطط فن (Venn Diagram: دوائر متداخلة تمثل الأحداث) وعدّ المناطق. الرسم البطيء الصحيح يهزم الصيغة السريعة الخاطئة.",
          ],
          en: [
            "Everyday 'or' can mean exactly one; in probability it means at least one, including both. Translating the problem is half the solution: 'ace or heart' includes the ace of hearts. 'And' means intersection, 'given that' conditional, 'at least' usually complement. Keep this translation dictionary all course long.",
            "When in doubt draw a Venn diagram (overlapping circles for events) and count regions. A slow correct drawing beats a fast wrong formula.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي قاعدة لهذه العبارة؟",
            en: "Decision: which rule for this phrase?",
          },
          headers: {
            ar: ["العبارة", "القاعدة", "الصيغة"],
            en: ["Phrase", "Rule", "Formula"],
          },
          rows: [
            {
              cellsAr: ["A أو B", "الجمع", "P(A)+P(B)−P(A∩B)"],
              cellsEn: ["A or B", "Addition", "P(A)+P(B)−P(A∩B)"],
            },
            {
              cellsAr: ["A علما بأن B", "الشرطي", "P(A∩B)/P(B)"],
              cellsEn: ["A given B", "Conditional", "P(A∩B)/P(B)"],
            },
            {
              cellsAr: ["A وB معًا بتتابع", "الضرب العام", "P(B)×P(A|B)"],
              cellsEn: [
                "A and B in sequence",
                "General multiplication",
                "P(B)×P(A|B)",
              ],
            },
            {
              cellsAr: ["على الأقل مرة", "المتمم", "1−P(لا مرة)"],
              cellsEn: ["At least once", "Complement", "1−P(never)"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع بلا طرح تقاطع",
          en: "Mistake: adding without subtracting intersection",
        },
        body: {
          ar: "آس أو قلب ليست 17/52 لأن آس القلب عُد مرتين؛ ارسم فن عند أي «أو».",
          en: "Ace or heart is not 17/52 because the ace of hearts was counted twice; draw Venn for any 'or'.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عكس الشرط",
          en: "Mistake: reversing the condition",
        },
        body: {
          ar: "P(مريض|إيجابي) غير P(إيجابي|مريض)؛ اقرأ ما بعد الخط العمودي: هو الفضاء المضيّق.",
          en: "P(sick|positive) differs from P(positive|sick); read after the bar: that is the shrunken space.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضرب كأنه استقلال دائمًا",
          en: "Mistake: multiplying as if always independent",
        },
        body: {
          ar: "بلا إرجاع يتغير الاحتمال الثاني؛ الضرب العام يستخدم الشرطي لا الأصلي.",
          en: "Without replacement the second probability changes; general multiplication uses the conditional, not the original.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة آس أو ملك",
          en: "Exercise: ace or king card",
        },
        prompt: {
          ar: "احسب P(آس أو ملك) وP(قلب أو وجه) من ورق 52، موضحًا التقاطع في كل.",
          en: "Compute P(ace or king) and P(heart or face card) from 52 cards, showing each intersection.",
        },
        requirements: {
          ar: ["الوجوه J,Q,K اثنا عشر وجهًا.", "اطبع كسورًا مبسطة عبر Fraction."],
          en: [
            "Face cards J,Q,K are twelve.",
            "Print simplified fractions via Fraction.",
          ],
        },
        hint: {
          ar: "آس وملك متنافيان، وقلب ووجه يتقاطعان في 3.",
          en: "Ace and king are exclusive; heart and face intersect in 3.",
        },
        solution: {
          language: "python",
          code: 'from fractions import Fraction\nprint("ace or king:", Fraction(4+4, 52))\nprint("heart or face:", Fraction(13+12-3, 52))',
          explanation: {
            ar: "8/52 للمنفصلين و22/52 مع تقاطع 3.",
            en: "8/52 for exclusive, 22/52 with intersection 3.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: على الأقل ستة في رميتين",
          en: "Exercise: at least one six in two rolls",
        },
        prompt: {
          ar: "احسب بالمتمم احتمال ظهور 6 مرة على الأقل في رميتي نرد، وتحقق بالتوليد الكامل.",
          en: "By complement compute P(at least one 6 in two dice rolls) and verify by full generation.",
        },
        requirements: {
          ar: ["المتمم: لا ستة في أي رمية.", "قارن مع عدّ 36 نتيجة."],
          en: [
            "Complement: no six in either roll.",
            "Compare with counting 36 outcomes.",
          ],
        },
        hint: {
          ar: "P(لا ستة) = (5/6)^2.",
          en: "P(no six) = (5/6)^2.",
        },
        solution: {
          language: "python",
          code: "from itertools import product\np = 1 - (5/6)**2\nspace = list(product(range(1, 7), repeat=2))\nhits = [s for s in space if 6 in s]\nprint(round(p, 4), len(hits), len(hits)/36)",
          explanation: {
            ar: "11/36 ≈ 0.306 بالطريقتين.",
            en: "11/36 ≈ 0.306 both ways.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاتحاد يجمع ويطرح التقاطع مرة.",
      "المتمم يحسم «على الأقل».",
      "الشرطي تضييق فضاء: خلية ÷ هامش.",
      "الضرب العام: أول × ثانٍ بشرطه.",
      "عكس الشرط سؤال آخر.",
    ],
    takeawaysEn: [
      "Union adds and subtracts the intersection once.",
      "Complement settles 'at least'.",
      "Conditional shrinks the space: cell / margin.",
      "General multiplication: first × second given first.",
      "Reversing the condition is another question.",
    ],
    glossary: [
      {
        term: "Union",
        termAr: "اتحاد",
        definition: {
          ar: "وقوع A أو B أو كليهما.",
          en: "A or B or both occurring.",
        },
      },
      {
        term: "Intersection",
        termAr: "تقاطع",
        definition: {
          ar: "وقوع A وB معًا.",
          en: "A and B occurring together.",
        },
      },
      {
        term: "Mutually exclusive",
        termAr: "متنافيان",
        definition: {
          ar: "حدثان لا يجتمعان أبدًا.",
          en: "Events that never co-occur.",
        },
      },
      {
        term: "Conditional probability",
        termAr: "احتمال شرطي",
        definition: {
          ar: "احتمال A داخل عالم B فقط.",
          en: "Probability of A inside B's world only.",
        },
      },
      {
        term: "Joint table / Margin",
        termAr: "جدول مشترك / هامش",
        definition: {
          ar: "خلايا تقاطعات وهوامش مجاميع صفوف وأعمدة.",
          en: "Intersection cells with row/column total margins.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Rules demo: union, complement, conditional\nfrom fractions import Fraction\nprint("P(ace or heart) =", Fraction(4+13-1, 52))\nprint("P(at least one head in 3) =", 1 - Fraction(1, 2)**3)\nprint("P(Python | SQL) =", Fraction(7, 12))',
    quiz: [
      {
        questionAr: "P(A)=0.5 وP(B)=0.4 وP(A∩B)=0.2. P(A∪B)؟",
        questionEn: "P(A)=0.5, P(B)=0.4, P(A∩B)=0.2. P(A∪B)?",
        optionsAr: ["0.9", "0.2", "0.7", "1.1"],
        optionsEn: ["0.9", "0.2", "0.7", "1.1"],
        answer: 2,
        explanationAr: "0.5+0.4−0.2 بطرح التقاطع مرة.",
        explanationEn: "0.5+0.4−0.2, subtracting intersection once.",
      },
      {
        questionAr:
          "احتمال فشل محاولة 0.1. احتمال نجاح مرة على الأقل في 3 محاولات مستقلة؟",
        questionEn:
          "Failure chance per try 0.1. P(at least one success in 3 independent tries)?",
        optionsAr: ["0.9×3=2.7", "0.9^3=0.729", "0.3", "1−0.1^3=0.999"],
        optionsEn: ["0.9×3=2.7", "0.9^3=0.729", "0.3", "1−0.1^3=0.999"],
        answer: 3,
        explanationAr: "المتمم: فشل الكل 0.001.",
        explanationEn: "Complement: all fail, 0.001.",
      },
      {
        questionAr:
          "جدول: 60 ناجحًا منهم 45 ذكور، و100 طالب إجمالًا. P(ذكر|ناجح)؟",
        questionEn:
          "Table: 60 passed, 45 of them male, 100 students total. P(male|passed)?",
        optionsAr: ["45/60=0.75", "45/100=0.45", "60/100=0.6", "15/60=0.25"],
        optionsEn: ["45/60=0.75", "45/100=0.45", "60/100=0.6", "15/60=0.25"],
        answer: 0,
        explanationAr: "الفضاء المضيّق الناجحون الستون فقط.",
        explanationEn: "Shrunken space is the 60 who passed only.",
      },
      {
        questionAr: "سحب ورقتين بلا إرجاع، احتمال آس ثم ملك؟",
        questionEn: "Two cards without replacement, P(ace then king)?",
        optionsAr: ["(4/52)×(4/52)", "(4/52)×(4/51)", "8/52", "(4/52)+(4/51)"],
        optionsEn: ["(4/52)×(4/52)", "(4/52)×(4/51)", "8/52", "(4/52)+(4/51)"],
        answer: 1,
        explanationAr: "الثانية شرطية بعد نقص الورق إلى 51.",
        explanationEn: "Second is conditional after the deck drops to 51.",
      },
    ],
  },
  {
    slug: "independence-bayes-trees",
    titleAr:
      "الاستقلال وقاعدة بايز وشجرة الاحتمال (Independence, Bayes' Rule and Probability Trees): تحديث الاعتقاد بالدليل",
    titleEn:
      "Independence, Bayes' rule, and probability trees: updating belief with evidence",
    summaryAr:
      "الاستقلال كغياب معلومة، اختباره من جدول، شجرة الاحتمال للمراحل، وقاعدة بايز بمثال فحص طبي يكشف لماذا المعدل الأساسي يغيّر كل شيء، مع تطبيق مرشح بريد مزعج.",
    summaryEn:
      "Independence as absence of information, testing it from a table, probability trees for stages, and Bayes' rule with a medical test example showing why the base rate changes everything, plus a spam filter application.",
    duration: "95 دقيقة",
    source: "https://www.khanacademy.org/math/statistics-probability",
    prerequisitesAr: [
      "الدرس السابق: قواعد الاحتمال والاحتمال الشرطي (Probability Rules and Conditional Probability): جمع وضرب ومتمم و«علما بأن».",
    ],
    prerequisitesEn: [
      "Previous lesson: Probability rules and conditional probability: addition, multiplication, complement, and 'given that'.",
    ],
    objectivesAr: [
      "تعريف الاستقلال P(A|B)=P(A) واختباره عدديًا.",
      "بناء شجرة احتمال لمرحلتين وحساب مساراتها.",
      "اشتقاق بايز من تعريف الشرطي لا حفظها.",
      "حساب احتمال بعدي بفحص طبي مع معدل أساسي منخفض.",
      "تفسير الإيجابية الكاذبة وأثر انتشار المرض.",
    ],
    objectivesEn: [
      "Define independence P(A|B)=P(A) and test it numerically.",
      "Build a two-stage probability tree and compute its paths.",
      "Derive Bayes from the conditional definition, not memorize it.",
      "Compute a posterior for a medical test with a low base rate.",
      "Interpret false positives and the effect of disease prevalence.",
    ],
    explanationAr: [
      "الاستقلال (Independence) يعني أن معرفة B لا تغيّر احتمال A: P(A|B) = P(A)، ويكافئ P(A∩B) = P(A)P(B). رميتا عملة مستقلتان، وسحبتان بلا إرجاع ليستا. الاستقلال افتراض نموذجي يُختبر ولا يُفترض مجانًا؛ كثير من كوارث النماذج المالية افتراض استقلال عند الانهيار المشترك.",
      "شجرة الاحتمال (Probability Tree) ترسم المراحل فروعًا باحتمالات شرطية على كل فرع؛ احتمال مسار ضرب فروعه، واحتمال حدث مجموع مساراته. الشجرة تحوّل بايز من صيغة مخيفة إلى عدّ مسارات منظم.",
      "قاعدة بايز (Bayes' Rule): P(A|B) = P(B|A)P(A)/P(B). اشتقاقها سطر: P(A∩B) بطريقتين. P(A) قبلي (Prior: قبل الدليل)، وP(B|A) إمكان (Likelihood: توافق الدليل مع الفرضية)، وP(A|B) بعدي (Posterior: بعد الدليل). العلم كله تحديث قبلي بدليل إلى بعدي.",
      "فحص مرض انتشاره 1%، حساسيته 99% (إيجابي عند المرض) وإيجابيته الكاذبة 5% (إيجابي عند السلامة). نتيجتك إيجابية: احتمال مرضك ليس 99% بل نحو 17% فقط، لأن الأصحاء كثيرون و5% منهم عدد كبير. إهمال المعدل الأساسي (Base Rate) أشهر مغالطة إحصائية في الطب والقانون والأمن.",
    ],
    explanationEn: [
      "Independence means knowing B does not change A's probability: P(A|B) = P(A), equivalently P(A∩B) = P(A)P(B). Two coin tosses are independent; two draws without replacement are not. Independence is a modeling assumption to test, not assume free; many financial model disasters assumed independence amid joint collapse.",
      "A probability tree draws stages as branches with conditional probabilities on each; a path's probability multiplies its branches, an event's sums its paths. The tree turns Bayes from a scary formula into organized path counting.",
      "Bayes' rule: P(A|B) = P(B|A)P(A)/P(B). Derivation is one line: P(A∩B) two ways. P(A) is the prior (before evidence), P(B|A) the likelihood (evidence fit), P(A|B) the posterior (after evidence). All science updates prior with evidence into posterior.",
      "A disease with 1% prevalence, test sensitivity 99% (positive when sick), false-positive rate 5% (positive when healthy). Your result is positive: your disease probability is not 99% but about 17%, because healthy people are many and 5% of them is a large count. Base-rate neglect is statistics' most famous fallacy in medicine, law, and security.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب بايز للفحص الطبي بأعداد بشرية لا كسور: من 10000 شخص، 100 مريض يظهر 99 منهم إيجابيًا، و9900 سليم يظهر 5% منهم أي 495 إيجابيًا كاذبًا. الإيجابيون 594، المرضى بينهم 99، فالاحتمال 99/594 ≈ 16.7%.",
            "شرح سطرًا سطرًا: (1) people عدد افتراضي كبير يحوّل النسب إلى أعداد صحيحة مفهومة. (2) sick = 1% منهم، وtrue_pos = 99% من المرضى. (3) healthy الباقون، وfalse_pos = 5% منهم. (4) البعدي = الإيجابيون الحقيقيون ÷ كل الإيجابيين. هذه «الأعداد الطبيعية» أصدق طريقة لعرض بايز على غير المتخصص.",
            "غيّر الانتشار إلى 10% وتوقع: هل يقفز البعدي فوق 50%؟ احسب ذهنيًا بالأعداد قبل التشغيل، ولاحظ حساسية النتيجة للمعدل الأساسي.",
          ],
          en: [
            "Compute Bayes for the medical test in human counts, not fractions: of 10,000 people, 100 are sick and 99 test positive; 9,900 healthy, 5% = 495 false positives. Positives total 594, sick among them 99, so probability 99/594 ≈ 16.7%.",
            "Line by line: (1) people is a large hypothetical count turning rates into understandable integers. (2) sick = 1% of them, true_pos = 99% of the sick. (3) healthy is the rest, false_pos = 5% of them. (4) posterior = true positives / all positives. These natural frequencies are the most honest way to present Bayes to non-specialists.",
            "Change prevalence to 10% and predict: does the posterior jump above 50%? Hand-compute with counts before running, noting sensitivity to the base rate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'people = 10000\nsick = people * 0.01\ntrue_pos = sick * 0.99\nhealthy = people - sick\nfalse_pos = healthy * 0.05\nprint("true positives:", true_pos)\nprint("false positives:", false_pos)\nprint("P(sick | positive) =", round(true_pos/(true_pos+false_pos), 3))',
          explanation: {
            ar: "بايز بالأعداد الطبيعية: إيجابيون حقيقيون وكاذبون.",
            en: "Bayes in natural frequencies: true and false positives.",
          },
          expectedOutput:
            "true positives: 99.0\nfalse positives: 495.0\nP(sick | positive) = 0.167",
        },
      },
      {
        title: {
          ar: "اختبار الاستقلال من جدول",
          en: "Testing independence from a table",
        },
        paragraphs: {
          ar: [
            "200 طالب: 100 يدرسون ليلًا نجح منهم 70، و100 نهارًا نجح 50. P(نجاح)=0.6 وP(نجاح|ليل)=0.7، مختلفان فلا استقلال وصفيًا. لكن هل الفرق حقيقي أم ضجيج عينة؟ هذا سؤال اختبار فرضيات في الوحدة الثالثة؛ الآن نصف، ولاحقًا نستدل بحذر.",
            "الاستقلال التام نادر في بيانات بشرية؛ السؤال العملي حجم الارتباط لا وجوده المطلق. وارتباط لا يعني سببية: درس قادم كامل عن هذا الفخ.",
          ],
          en: [
            "200 students: 100 study at night, 70 passed; 100 by day, 50 passed. P(pass)=0.6 and P(pass|night)=0.7 differ, so descriptively not independent. But is the gap real or sample noise? That is hypothesis testing in unit three; now we describe, later we infer carefully.",
            "Perfect independence is rare in human data; the practical question is association size, not absolute existence. And association is not causation: a full later lesson on that trap.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print("P(pass) =", 120/200)\nprint("P(pass | night) =", 70/100)\nprint("P(pass | day) =", 50/100)',
          explanation: {
            ar: "مقارنة شرطي بهامشي لاختبار الاستقلال وصفيًا.",
            en: "Comparing conditional to marginal to test independence descriptively.",
          },
          expectedOutput:
            "P(pass) = 0.6\nP(pass | night) = 0.7\nP(pass | day) = 0.5",
        },
      },
      {
        title: {
          ar: "بايز في مرشح بريد مزعج",
          en: "Bayes in a spam filter",
        },
        paragraphs: {
          ar: [
            "رسالة فيها كلمة «مجاني»: تاريخيًا 80% من المزعج يحويها و10% من السليم، والمزعج 30% من البريد. P(مزعج|مجاني) = (0.8×0.3)/(0.8×0.3+0.1×0.7) = 0.24/0.31 ≈ 0.774. مرشحات بايز الساذجة (Naive Bayes) تعمم هذا على كلمات كثيرة بافتراض استقلالها شرطيًا، ونجحت عمليًا رغم سذاجة الافتراض.",
            "كل كلمة إضافية تحديث بايزي جديد: البعدي يصبح قبلي الخطوة التالية. تعلم الآلة الاحتمالي كله امتداد لهذه الفكرة.",
          ],
          en: [
            "A message containing 'free': historically 80% of spam contains it and 10% of legitimate mail; spam is 30% of mail. P(spam|free) = (0.8×0.3)/(0.8×0.3+0.1×0.7) = 0.24/0.31 ≈ 0.774. Naive Bayes filters generalize this over many words assuming conditional independence, and work in practice despite the naive assumption.",
            "Each extra word is a new Bayesian update: the posterior becomes the next prior. All probabilistic machine learning extends this idea.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "prior, like_spam, like_ok = 0.30, 0.80, 0.10\npost = like_spam*prior / (like_spam*prior + like_ok*(1-prior))\nprint(\"P(spam | 'free') =\", round(post, 3))",
          explanation: {
            ar: "تحديث بايزي واحد لمرشح بريد.",
            en: "One Bayesian update for a spam filter.",
          },
          expectedOutput: "P(spam | 'free') = 0.774",
        },
      },
      {
        title: {
          ar: "شجرة قرار: مصنعان وعيب",
          en: "Decision tree: two factories and a defect",
        },
        paragraphs: {
          ar: [
            "مصنع أ ينتج 60% بعيب 2%، ومصنع ب 40% بعيب 5%. قطعة معيبة عشوائية: من أين غالبًا؟ مسار أ: 0.6×0.02=0.012، ومسار ب: 0.4×0.05=0.02، فالمجموع 0.032 وP(ب|عيب)=0.02/0.032=0.625. المصنع الأصغر الأردأ يهيمن على العيوب؛ قرار الجودة يبدأ منه.",
            "ارسم الشجرة دائمًا قبل الصيغة: فروع أولى للمصدر، ثانية للنتيجة، ومسارات للتقاطعات. بايز قراءة الشجرة بالعكس.",
          ],
          en: [
            "Factory A makes 60% with 2% defects; B makes 40% with 5% defects. A random defective part: from where likely? Path A: 0.6×0.02=0.012; path B: 0.4×0.05=0.02; total 0.032 and P(B|defect)=0.02/0.032=0.625. The smaller, worse factory dominates defects; quality action starts there.",
            "Always draw the tree before the formula: first branches for source, second for outcome, paths for intersections. Bayes reads the tree backwards.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'path_a = 0.60 * 0.02\npath_b = 0.40 * 0.05\nprint("P(defect) =", path_a + path_b)\nprint("P(B | defect) =", round(path_b/(path_a+path_b), 3))',
          explanation: {
            ar: "مسارا شجرة وبايز بالعكس.",
            en: "Two tree paths and Bayes backwards.",
          },
          expectedOutput: "P(defect) = 0.032\nP(B | defect) = 0.625",
        },
        table: {
          title: {
            ar: "قرار: استقلال أم شرطي أم بايز؟",
            en: "Decision: independence, conditional, or Bayes?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "علامته"],
            en: ["Question", "Tool", "Signal"],
          },
          rows: [
            {
              cellsAr: [
                "هل تغيّر المعلومة الاحتمال؟",
                "مقارنة شرطي بهامشي",
                "P(A|B) مقابل P(A)",
              ],
              cellsEn: [
                "Does information change probability?",
                "Conditional vs marginal",
                "P(A|B) vs P(A)",
              ],
            },
            {
              cellsAr: [
                "احتمال مرحلتين متتابعتين",
                "شجرة وضرب مسارات",
                "فروع شرطية",
              ],
              cellsEn: [
                "Two sequential stages",
                "Tree and path products",
                "Conditional branches",
              ],
            },
            {
              cellsAr: ["عكس اتجاه الشرط بدليل", "بايز", "قبلي وإمكان وبعدي"],
              cellsEn: [
                "Reversing condition with evidence",
                "Bayes",
                "Prior, likelihood, posterior",
              ],
            },
            {
              cellsAr: [
                "فحص إيجابي ومرض نادر",
                "بايز بالأعداد الطبيعية",
                "معدل أساسي منخفض",
              ],
              cellsEn: [
                "Positive test, rare disease",
                "Bayes in natural frequencies",
                "Low base rate",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساسية الفحص = احتمال المرض",
          en: "Mistake: sensitivity equals disease probability",
        },
        body: {
          ar: "99% هي P(إيجابي|مريض) لا P(مريض|إيجابي)؛ عكس الشرط مع إهمال المعدل الأساسي.",
          en: "99% is P(positive|sick), not P(sick|positive); reversed condition plus base-rate neglect.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استقلال مفترض بلا اختبار",
          en: "Mistake: assumed independence untested",
        },
        body: {
          ar: "أعطال خوادم في مركز واحد مترابطة بالكهرباء والشبكة؛ الاستقلال ادعاء يحتاج دليلًا.",
          en: "Server failures in one center correlate via power and network; independence is a claim needing evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قبلي صفر لا يتحدث أبدًا",
          en: "Mistake: zero prior never updates",
        },
        body: {
          ar: "بايز بقبلي 0 يبقى 0 مهما كان الدليل؛ لا تمنح يقينًا مطلقًا لفرضية تجريبية.",
          en: "Bayes with prior 0 stays 0 whatever the evidence; never grant absolute certainty to an empirical hypothesis.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحص ثانٍ مستقل",
          en: "Exercise: a second independent test",
        },
        prompt: {
          ar: "بعد إيجابية أولى (بعدي 16.7%) أعد الفحص نفسه مستقلًا فجاء إيجابيًا. احسب البعدي الجديد بالأعداد أو الصيغة.",
          en: "After a first positive (posterior 16.7%), repeat the same independent test, positive again. Compute the new posterior.",
        },
        requirements: {
          ar: [
            "البعدي الأول قبلي الثاني.",
            "افترض استقلال الفحصين شرطيًا واذكر الافتراض.",
          ],
          en: [
            "First posterior is the second prior.",
            "Assume conditional independence and state it.",
          ],
        },
        hint: {
          ar: "طبق بايز بقبلي 0.167 وحساسية 0.99 وكاذبة 0.05.",
          en: "Apply Bayes with prior 0.167, sensitivity 0.99, false 0.05.",
        },
        solution: {
          language: "python",
          code: "prior = 99/594\npost = 0.99*prior / (0.99*prior + 0.05*(1-prior))\nprint(round(prior, 3), round(post, 3))",
          explanation: {
            ar: "يقفز البعدي إلى نحو 0.80؛ تكرار الدليل المستقل قوي.",
            en: "Posterior jumps to about 0.80; repeated independent evidence is powerful.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استقلال نردين",
          en: "Exercise: independence of two dice",
        },
        prompt: {
          ar: "تحقق عدديًا أن حدثي «الأول زوجي» و«المجموع 7» مستقلان أم لا بتوليد 36 نتيجة.",
          en: "Numerically check whether 'first even' and 'sum 7' are independent by generating 36 outcomes.",
        },
        requirements: {
          ar: ["قارن P(مجموع7|أول زوجي) بـP(مجموع7).", "فسّر النتيجة."],
          en: [
            "Compare P(sum7|first even) with P(sum7).",
            "Interpret the result.",
          ],
        },
        hint: {
          ar: "المجموع 7 يتحقق مع أول زوجي في 3 من 18.",
          en: "Sum 7 with first even occurs 3 of 18.",
        },
        solution: {
          language: "python",
          code: "from itertools import product\nspace = list(product(range(1, 7), repeat=2))\nseven = [s for s in space if sum(s) == 7]\neven_first = [s for s in space if s[0] % 2 == 0]\nboth = [s for s in space if sum(s) == 7 and s[0] % 2 == 0]\nprint(len(seven)/36, len(both)/len(even_first))",
          explanation: {
            ar: "كلاهما 1/6 فالحدثان مستقلان رغم ارتباط ظاهري.",
            en: "Both 1/6: independent despite apparent connection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستقلال: المعلومة لا تغيّر الاحتمال.",
      "الشجرة تنظم الشرطيات والمسارات.",
      "بايز: بعدي ∝ إمكان × قبلي.",
      "المعدل الأساسي يهيمن عند الندرة.",
      "الأعداد الطبيعية أصدق عرض لبايز.",
    ],
    takeawaysEn: [
      "Independence: information does not change probability.",
      "Trees organize conditionals and paths.",
      "Bayes: posterior ∝ likelihood × prior.",
      "Base rate dominates under rarity.",
      "Natural frequencies present Bayes most honestly.",
    ],
    glossary: [
      {
        term: "Independence",
        termAr: "استقلال",
        definition: {
          ar: "معرفة حدث لا تغيّر احتمال الآخر.",
          en: "Knowing one event does not change the other's probability.",
        },
      },
      {
        term: "Prior / Posterior",
        termAr: "قبلي / بعدي",
        definition: {
          ar: "الاحتمال قبل الدليل وبعده.",
          en: "Probability before and after evidence.",
        },
      },
      {
        term: "Likelihood",
        termAr: "إمكان",
        definition: {
          ar: "احتمال الدليل بافتراض الفرضية.",
          en: "Probability of evidence assuming the hypothesis.",
        },
      },
      {
        term: "Base rate",
        termAr: "معدل أساسي",
        definition: {
          ar: "انتشار الظاهرة قبل أي فحص.",
          en: "Prevalence before any test.",
        },
      },
      {
        term: "False positive",
        termAr: "إيجابية كاذبة",
        definition: {
          ar: "فحص إيجابي رغم غياب الحالة.",
          en: "Positive test despite absence of the condition.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Bayes demo: medical test in natural frequencies\npeople = 10000\nsick, healthy = 100, 9900\ntp, fp = sick*0.99, healthy*0.05\nprint("positives:", tp+fp, " sick among them:", tp)\nprint("P(sick|positive) =", round(tp/(tp+fp), 3))',
    quiz: [
      {
        questionAr: "P(A)=0.3 وP(B)=0.5 وP(A∩B)=0.15. العلاقة؟",
        questionEn: "P(A)=0.3, P(B)=0.5, P(A∩B)=0.15. Relationship?",
        optionsAr: [
          "متنافيان",
          "A يسبب B",
          "مستحيلان معًا",
          "مستقلان لأن 0.3×0.5=0.15",
        ],
        optionsEn: [
          "Mutually exclusive",
          "A causes B",
          "Impossible together",
          "Independent since 0.3×0.5=0.15",
        ],
        answer: 3,
        explanationAr: "تحقق شرط الاستقلال الضربي تمامًا.",
        explanationEn:
          "The multiplicative independence condition holds exactly.",
      },
      {
        questionAr:
          "مرض انتشاره 0.1% وفحص دقته 99% حساسية وكاذبة 1%. إيجابي يعني غالبًا؟",
        questionEn:
          "Disease prevalence 0.1%, sensitivity 99%, false-positive 1%. A positive most likely means?",
        optionsAr: [
          "غالبًا إيجابية كاذبة رغم دقة الفحص",
          "مرض مؤكد 99%",
          "مرض باحتمال 50% تمامًا",
          "لا معلومة إطلاقًا",
        ],
        optionsEn: [
          "Most likely a false positive despite test accuracy",
          "Disease certain at 99%",
          "Disease at exactly 50%",
          "No information at all",
        ],
        answer: 0,
        explanationAr: "الأصحاء 999 ضعف المرضى، وكاذبتهم تطغى.",
        explanationEn:
          "Healthy outnumber sick 999 to 1; their false positives dominate.",
      },
      {
        questionAr: "في بايز، P(B|A) اسمها؟",
        questionEn: "In Bayes, P(B|A) is called?",
        optionsAr: [
          "القبلي",
          "الإمكان: توافق الدليل مع الفرضية",
          "البعدي",
          "الهامش",
        ],
        optionsEn: [
          "Prior",
          "Likelihood: evidence fit under hypothesis",
          "Posterior",
          "Margin",
        ],
        answer: 1,
        explanationAr: "احتمال رؤية الدليل لو صحت الفرضية.",
        explanationEn: "Probability of seeing evidence if hypothesis holds.",
      },
      {
        questionAr: "مصنعان كما في الدرس وقطعة معيبة. P(من ب|عيب)؟",
        questionEn:
          "Two factories as in lesson, defective part. P(from B|defect)?",
        optionsAr: ["0.4", "0.05", "0.625", "0.032"],
        optionsEn: ["0.4", "0.05", "0.625", "0.032"],
        answer: 2,
        explanationAr: "مسار ب 0.02 من مجموع عيوب 0.032.",
        explanationEn: "Path B 0.02 of total defects 0.032.",
      },
    ],
  },
];
