/**
 * بداية لطيفة مقسّمة من الدرس الأول الضخم القديم (python-basics):
 * ثلاثة دروس قصيرة بقالب خطاف، أول نتيجة، شرح سطر بسطر، جرّب
 * بيدك، أخطاء شائعة، تحقق سريع. الدرس العميق الأصلي لم يُحذف؛
 * انتقل إلى نهاية الوحدة باسم python-basics-deep-dive.
 */
import type { CourseLesson } from "@/data/course-types";

export const pythonBeginnerStartLessons: CourseLesson[] = [
  {
    slug: "python-basics",
    titleAr: "أول سطر لك: اجعل الحاسوب يقول مرحبًا",
    titleEn: "Your first line: make the computer say hello",
    summaryAr:
      "درس قصير ودافئ: سطر واحد تكتبه في محرر الأكاديمية فيظهر كلامك فورًا، ثم تفهم كل جزء فيه بهدوء، وتغيّر الرسالة بنفسك.",
    summaryEn:
      "A short, warm lesson: one line in the academy editor and your words appear at once; then you understand each part calmly and change the message yourself.",
    duration: "15 دقيقة",
    source: "https://docs.python.org/3.12/tutorial/introduction.html",
    objectivesAr: [
      "تشغيل أول سطر ورؤية نتيجته فورًا.",
      "تمييز الأمر من النص الذي بين علامتي التنصيص.",
      "تغيير الرسالة وإعادة التشغيل بثقة.",
    ],
    objectivesEn: [
      "Run your first line and see its result immediately.",
      "Tell the instruction apart from the quoted text.",
      "Change the message and run again with confidence.",
    ],
    explanationAr: [
      "البرمجة أن تعطي الحاسوب تعليمات دقيقة خطوة خطوة، وهو ينفّذها كما كتبتها تمامًا. اليوم خطوة واحدة فقط: أن يطبع رسالة ترحيب من اختيارك.",
    ],
    explanationEn: [
      "Programming means giving the computer precise instructions step by step, and it follows them exactly as written. Today there is one step only: printing a greeting you choose.",
    ],
    sections: [
      {
        title: {
          ar: "تخيّل طبّاخًا ينفّذ وصفتك حرفيًا",
          en: "Imagine a cook following your recipe literally",
        },
        paragraphs: {
          ar: [
            "تخيّل أنك كتبت وصفة طبخ لروبوت مطيع جدًا. الروبوت لا يخمّن قصدك ولا يضيف من عنده؛ ينفّذ كل خطوة كما كتبتها، بالترتيب نفسه. إن كتبت خطوة واضحة نجح الطبق، وإن نسيت خطوة توقّف وسألك: ماذا تقصد؟ هكذا يعمل الحاسوب مع تعليماتك تمامًا.",
            "لا تحتاج اليوم إلى حفظ مصطلحات كثيرة ولا إلى فهم كل شيء دفعة واحدة. تحتاج فقط إلى أول نجاح صغير تراه بعينك، لأن أول نجاح هو ما يجعل الخطوة التالية سهلة وممتعة. سنكتب سطرًا واحدًا، نشغّله، ثم نفكّكه جزءًا جزءًا.",
          ],
          en: [
            "Imagine you wrote a cooking recipe for a very obedient robot. The robot never guesses your intent and never adds anything of its own; it follows each step exactly as written, in the same order. A clear step makes the dish succeed, and a missing step makes it stop and ask what you mean. That is exactly how a computer treats your instructions.",
            "You do not need to memorize many terms today or understand everything at once. You only need one small success you can see with your own eyes, because the first success makes the next step easy and enjoyable. We will write one line, run it, then take it apart piece by piece.",
          ],
        },
      },
      {
        title: {
          ar: "أول نتيجة خلال ستين ثانية",
          en: "Your first result within sixty seconds",
        },
        paragraphs: {
          ar: [
            "انسخ السطر التالي في محرر الأكاديمية أسفل الدرس، ثم اضغط زر التشغيل. لا تغيّر شيئًا في المحاولة الأولى؛ الهدف أن ترى النتيجة كما هي، ثم نلعب بها بعد ذلك. سترى الرسالة تظهر في منطقة المخرجات، وهذا يعني أن الحاسوب قرأ تعليمتك ونفّذها بنجاح.",
          ],
          en: [
            "Copy the line below into the academy editor under this lesson, then press run. Change nothing on the first try; the goal is to see the result as it is, then play with it. The message will appear in the output area, which means the computer read your instruction and carried it out successfully.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# اطبع رسالة ترحيب على الشاشة\nprint("أهلًا بك في أكاديمية سند")',
          expectedOutput: "أهلًا بك في أكاديمية سند",
          explanation: {
            ar: "السطر الأول تعليق للبشر يتجاهله الحاسوب، والسطر الثاني هو التعليمة التي طبعت الرسالة.",
            en: "The first line is a comment for humans that the computer ignores; the second line is the instruction that printed the message.",
          },
        },
      },
      {
        title: {
          ar: "نفكّك السطر جزءًا جزءًا",
          en: "Taking the line apart piece by piece",
        },
        paragraphs: {
          ar: [
            "في السطر ثلاثة أجزاء فقط. الأول هو اسم الأمر `print`، ومعناه: اعرض ما سأعطيك إياه على الشاشة. الثاني هو القوسان، وهما مثل يدين تحملان الشيء المطلوب عرضه. الثالث هو النص بين علامتي التنصيص، وهو كلام حرفي يظهر كما كتبته تمامًا، بحروفه ومسافاته.",
            "لاحظ أن علامتي التنصيص ليستا جزءًا من الرسالة الظاهرة؛ هما فقط علامتان تقولان للحاسوب: ما بيننا نصّ وليس أمرًا. ولو حذفتهما لظنّ الحاسوب أن كلماتك أسماء أشياء يبحث عنها، فتوقّف واشتكى. هذه هي المصطلحات الثلاثة الوحيدة اليوم: أمر، وقوسان، ونصّ.",
          ],
          en: [
            "The line has only three parts. The first is the instruction name `print`, meaning: show what I give you on the screen. The second is the pair of parentheses, like two hands holding the thing to show. The third is the text between the quotation marks, literal words that appear exactly as you wrote them, letters and spaces included.",
            "Notice that the quotation marks are not part of the displayed message; they only tell the computer: what is between us is text, not an instruction. Remove them and the computer would think your words are names of things to look up, so it would stop and complain. Those are today's only three terms: instruction, parentheses, and text.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: غيّر شيئًا واحدًا",
          en: "Try it yourself: change one thing",
        },
        paragraphs: {
          ar: [
            "الآن دورك. غيّر الرسالة داخل علامتي التنصيص إلى اسمك أو إلى جملة تحبها، ثم شغّل من جديد. غيّر شيئًا واحدًا فقط في كل مرة، فهذه عادة المحترفين: تغيير واحد، تشغيل، ملاحظة النتيجة. هكذا تعرف دائمًا ما الذي سبّب أي فرق تراه.",
            "بعد أن تنجح، جرّب أن تضيف سطرًا ثانيًا مشابهًا برسالة أخرى، ولاحظ أن كل سطر يُنفَّذ بالترتيب من الأعلى إلى الأسفل، مثل خطوات الوصفة. في الدرس التالي سنتعلّم كيف نحفظ الاسم في صندوق له اسم، بدل كتابته كل مرة.",
          ],
          en: [
            "Now it is your turn. Change the message inside the quotation marks to your name or a sentence you like, then run again. Change only one thing at a time; that is the professional habit: one change, one run, observe the result. That way you always know what caused any difference you see.",
            "After that works, add a second similar line with another message, and notice that each line runs in order from top to bottom, like recipe steps. In the next lesson we will learn how to keep a name in a labeled box instead of writing it every time.",
          ],
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "رسالتك الخاصة",
          en: "Your own message",
        },
        prompt: {
          ar: "اطبع سطرين: اسمك في الأول، وهدفك من تعلّم البرمجة في الثاني.",
          en: "Print two lines: your name first, then your goal for learning programming.",
        },
        hint: {
          ar: "انسخ سطر الدرس وغيّر النص بين علامتي التنصيص فقط، مرتين.",
          en: "Copy the lesson line and change only the text between the quotes, twice.",
        },
        solution: {
          language: "python",
          code: 'print("أنا سارة")\nprint("هدفي أن أبني تطبيقي الأول")',
          explanation: {
            ar: "كل سطر يطبع رسالته، وتظهر الرسالتان بالترتيب نفسه.",
            en: "Each line prints its message, and the two messages appear in the same order.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "نسيان علامتي التنصيص",
          en: "Forgetting the quotation marks",
        },
        mistake: {
          ar: "كتبت الرسالة بلا تنصيص، فبحث الحاسوب عن أسماء لا يعرفها وتوقّف.",
          en: "You wrote the message without quotes, so the computer looked for names it does not know and stopped.",
        },
        fix: {
          ar: "ضع النص دائمًا بين علامتي تنصيص، واقرأ آخر سطر في رسالة الخطأ أولًا؛ فهو يسمّي المشكلة.",
          en: "Always put text between quotation marks, and read the last line of the error first; it names the problem.",
        },
        errorMessage: "NameError: name 'أهلا' is not defined",
      },
      {
        title: {
          ar: "نسيان قوس الإغلاق",
          en: "Forgetting the closing parenthesis",
        },
        mistake: {
          ar: "فتحت قوسًا ولم تغلقه، فظلّ الحاسوب ينتظر بقية التعليمة.",
          en: "You opened a parenthesis and never closed it, so the computer kept waiting for the rest.",
        },
        fix: {
          ar: "كل قوس يُفتح يُغلق. عدّ الأقواس في السطر قبل التشغيل.",
          en: "Every opened parenthesis must close. Count them in the line before running.",
        },
        errorMessage: "SyntaxError: '(' was never closed",
      },
      {
        title: {
          ar: "كتابة الأمر بحروف كبيرة",
          en: "Writing the instruction in capital letters",
        },
        mistake: {
          ar: "كتبت الأمر بحرف كبير، والحاسوب حسّاس لحالة الحروف فيظنّه أمرًا آخر.",
          en: "You capitalized the instruction, and the computer is case-sensitive, so it thinks it is a different instruction.",
        },
        fix: {
          ar: "اكتب الأوامر كما هي في الدرس تمامًا، بحروف صغيرة.",
          en: "Write instructions exactly as in the lesson, in lowercase.",
        },
        errorMessage: "NameError: name 'Print' is not defined",
      },
    ],
    microCheck: {
      question: {
        ar: 'ماذا سيظهر عند تشغيل السطر التالي؟ `print("مرحبًا")`',
        en: 'What appears when this line runs? `print("مرحبًا")`',
      },
      options: {
        ar: [
          "كلمة مرحبًا دون علامتي تنصيص",
          "كلمة مرحبًا مع علامتي التنصيص",
          "لا شيء، لأن السطر تعليق",
        ],
        en: [
          "The word مرحبًا without quotation marks",
          "The word مرحبًا with quotation marks",
          "Nothing, because the line is a comment",
        ],
      },
      answer: 0,
      hint: {
        ar: "علامتا التنصيص علامتان للحاسوب فقط، وليستا جزءًا من الرسالة.",
        en: "The quotation marks are only markers for the computer, not part of the message.",
      },
      explanation: {
        ar: "يُطبع النص نفسه فقط؛ علامتا التنصيص تخبران الحاسوب أن ما بينهما نصّ حرفي.",
        en: "Only the text itself is printed; the quotes tell the computer that what is between them is literal text.",
      },
    },
    takeawaysAr: [
      "أمر الطباعة يعرض ما بين قوسيه على الشاشة.",
      "النص الحرفي يوضع بين علامتي تنصيص.",
      "غيّر شيئًا واحدًا ثم شغّل ولاحظ.",
    ],
    takeawaysEn: [
      "The print instruction shows what is inside its parentheses.",
      "Literal text goes between quotation marks.",
      "Change one thing, run, and observe.",
    ],
    glossary: [
      {
        term: "print",
        termAr: "أمر الطباعة",
        definition: {
          ar: "أمر يعرض قيمة أو نصًا على الشاشة.",
          en: "An instruction that shows a value or text on screen.",
        },
      },
      {
        term: "string",
        termAr: "النص",
        definition: {
          ar: "حروف محفوظة بين علامتي تنصيص وتظهر كما هي.",
          en: "Characters kept between quotation marks, shown as written.",
        },
      },
      {
        term: "comment",
        termAr: "التعليق",
        definition: {
          ar: "سطر يبدأ بعلامة الشباك، يقرأه البشر ويتجاهله الحاسوب.",
          en: "A line starting with a hash sign, read by humans and ignored by the computer.",
        },
      },
    ],
    code: 'print("أهلًا بك في أكاديمية سند")',
    quiz: [
      {
        questionAr: "ما وظيفة علامتي التنصيص حول النص؟",
        questionEn: "What do the quotation marks around text do?",
        optionsAr: [
          "تخبران الحاسوب أن ما بينهما نص حرفي",
          "تطبعان مع النص دائمًا",
          "تجعلان النص أكبر",
        ],
        optionsEn: [
          "Tell the computer that what is between them is literal text",
          "Always print with the text",
          "Make the text bigger",
        ],
        answer: 0,
        explanationAr: "التنصيص علامة للحاسوب، ولا يظهر في المخرجات.",
        explanationEn:
          "Quotes are a marker for the computer and never appear in the output.",
      },
      {
        questionAr: "بأي ترتيب تُنفَّذ الأسطر؟",
        questionEn: "In what order do lines run?",
        optionsAr: [
          "من الأعلى إلى الأسفل",
          "من الأسفل إلى الأعلى",
          "بترتيب عشوائي",
        ],
        optionsEn: [
          "From top to bottom",
          "From bottom to top",
          "In random order",
        ],
        answer: 0,
        explanationAr: "مثل خطوات الوصفة: سطرًا بعد سطر من الأعلى.",
        explanationEn: "Like recipe steps: line after line from the top.",
      },
    ],
    playgroundMode: "python",
  },
  {
    slug: "python-variables-first-steps",
    titleAr: "صناديق بأسماء: احفظ اسمك وعدد دروسك",
    titleEn: "Labeled boxes: keep your name and lesson count",
    summaryAr:
      "بعد أول رسالة، نتعلّم حفظ القيم في صناديق لها أسماء، واستخدامها في جملة واحدة جميلة، دون مصطلحات كثيرة.",
    summaryEn:
      "After your first message, learn to keep values in labeled boxes and use them in one friendly sentence, without many new terms.",
    duration: "18 دقيقة",
    source: "https://docs.python.org/3.12/tutorial/introduction.html",
    objectivesAr: [
      "حفظ نص وعدد في متغيرين.",
      "استخدام القيم المحفوظة داخل رسالة.",
      "تغيير قيمة الصندوق وملاحظة الفرق.",
    ],
    objectivesEn: [
      "Keep text and a number in two variables.",
      "Use the kept values inside a message.",
      "Change a box's value and notice the difference.",
    ],
    explanationAr: [
      "حين يتكرر الاسم أو الرقم في برنامجك، لا تكتبه كل مرة؛ احفظه مرة واحدة في صندوق له اسم، ثم نادِ الصندوق باسمه متى احتجته.",
    ],
    explanationEn: [
      "When a name or number repeats in your program, do not write it every time; keep it once in a labeled box, then call the box by its name whenever you need it.",
    ],
    sections: [
      {
        title: {
          ar: "ملصق على صندوق في مطبخك",
          en: "A label on a box in your kitchen",
        },
        paragraphs: {
          ar: [
            "تخيّل مطبخًا فيه صناديق متشابهة، وعلى كل صندوق ملصق: سكر، أرز، شاي. حين تحتاج السكر لا تفتح كل الصناديق؛ تقرأ الملصق وتأخذ الصندوق الصحيح فورًا. وإن فرغ الصندوق ووضعت فيه شيئًا آخر، بقي الملصق نفسه وتغيّر المحتوى.",
            "في البرمجة نفعل الشيء نفسه تمامًا. نضع قيمة داخل صندوق، ونلصق عليه اسمًا واضحًا، ثم نستخدم الاسم بدل القيمة. اليوم صندوقان فقط: واحد لاسمك، وواحد لعدد الدروس التي أكملتها. لا أكثر من ذلك.",
          ],
          en: [
            "Imagine a kitchen with identical boxes, each with a label: sugar, rice, tea. When you need sugar you do not open every box; you read the label and take the right one at once. And if a box empties and you put something else in it, the label stays while the contents change.",
            "In programming we do exactly the same. We put a value in a box, stick a clear name on it, then use the name instead of the value. Today there are only two boxes: one for your name, and one for how many lessons you finished. Nothing more.",
          ],
        },
      },
      {
        title: {
          ar: "أول نتيجة خلال ستين ثانية",
          en: "Your first result within sixty seconds",
        },
        paragraphs: {
          ar: [
            "شغّل الأسطر التالية كما هي في محرر الأكاديمية. سترى جملة واحدة تجمع الاسم والعدد، مع أنك لم تكتب الجملة كاملة في أي مكان؛ الحاسوب جمعها لك من الصندوقين. هذه لحظة مهمة: برنامجك بدأ يركّب النتائج بنفسه.",
          ],
          en: [
            "Run the lines below exactly as they are in the academy editor. You will see one sentence combining the name and the number, even though you never wrote the full sentence anywhere; the computer assembled it from the two boxes. This is an important moment: your program has started building results by itself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# صندوقان: الاسم وعدد الدروس\nname = "سارة"\nlessons = 3\nprint(f"أهلًا {name}، أكملت {lessons} دروس")',
          expectedOutput: "أهلًا سارة، أكملت 3 دروس",
          explanation: {
            ar: "حفظنا قيمتين في صندوقين، ثم جمعتهما الرسالة الأخيرة في جملة واحدة.",
            en: "We kept two values in two boxes, then the last message combined them into one sentence.",
          },
        },
      },
      {
        title: {
          ar: "نقرأ الأسطر سطرًا سطرًا",
          en: "Reading the lines one by one",
        },
        paragraphs: {
          ar: [
            "السطر الأول يضع النص سارة في صندوق اسمه `name`، وعلامة التساوي هنا لا تعني أن الطرفين متساويان كما في الرياضيات؛ تعني: ضع ما على اليمين داخل الصندوق الذي على اليسار. والسطر الثاني يضع العدد ثلاثة في صندوق اسمه `lessons`، ولاحظ أن العدد بلا علامتي تنصيص لأنه رقم لا نصّ.",
            "في سطر الطباعة، الحرف الصغير قبل علامة التنصيص يسمح بوضع أسماء الصناديق داخل الجملة بين قوسين معقوفين، فيستبدل الحاسوب كل اسم بقيمته وقت التشغيل. المصطلحات الجديدة ثلاثة فقط: متغير وهو الصندوق، وإسناد وهو وضع القيمة فيه، ونص منسّق وهو الجملة التي تستقبل القيم.",
          ],
          en: [
            "The first line puts the text Sara in a box named `name`, and the equals sign here does not mean the two sides are equal as in mathematics; it means: put what is on the right into the box on the left. The second line puts the number three in a box named `lessons`, and notice the number has no quotation marks because it is a number, not text.",
            "In the print line, the small letter before the quote lets you place box names inside the sentence between curly braces, so the computer replaces each name with its value at run time. There are only three new terms: a variable is the box, assignment is putting the value in, and a formatted string is the sentence that receives values.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: غيّر قيمة واحدة",
          en: "Try it yourself: change one value",
        },
        paragraphs: {
          ar: [
            "غيّر عدد الدروس من ثلاثة إلى سبعة، وشغّل من جديد. الجملة ستتحدث وحدها لأنها تقرأ من الصندوق، لا من رقم مكتوب داخلها. ثم غيّر الاسم إلى اسمك، وشغّل مرة أخرى. تغيير واحد في كل مرة، كما اتفقنا، حتى ترى أثر كل تغيير بوضوح.",
            "جرّب أيضًا عملية حسابية صغيرة: اطبع حاصل ضرب سعر في عدد، ولاحظ أن الحاسوب يحسب قبل أن يعرض. في الدرس التالي نثبّت الأدوات على جهازك ونعرّف أنواع القيم بهدوء، أما كيف يعمل المحرك من الداخل فله درس غوص عميق لاحق في هذه الوحدة.",
          ],
          en: [
            "Change the lesson count from three to seven and run again. The sentence updates by itself because it reads from the box, not from a number written inside it. Then change the name to your own name and run once more. One change at a time, as we agreed, so you see each effect clearly.",
            "Also try a small calculation: print a price multiplied by a count, and notice the computer calculates before it shows. Next lesson we install the tools on your machine and meet value types calmly; how the engine works inside has its own deep-dive lesson later in this unit.",
          ],
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بطاقة تقدمك",
          en: "Your progress card",
        },
        prompt: {
          ar: "احفظ اسمك وعدد دروسك، ثم اطبع جملة تخبر كم درسًا تبقّى من عشرة.",
          en: "Keep your name and lesson count, then print a sentence saying how many of ten lessons remain.",
        },
        hint: {
          ar: "المتبقي هو عشرة ناقص عدد دروسك؛ ضع العملية داخل القوسين المعقوفين.",
          en: "The remainder is ten minus your lesson count; put the calculation inside the curly braces.",
        },
        solution: {
          language: "python",
          code: 'name = "سارة"\nlessons = 3\nprint(f"{name}، تبقّى لك {10 - lessons} دروس")',
          explanation: {
            ar: "الحاسوب حسب المتبقي بنفسه ثم وضعه داخل الجملة.",
            en: "The computer calculated the remainder itself, then placed it inside the sentence.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "استخدام صندوق لم يُنشأ بعد",
          en: "Using a box that was never created",
        },
        mistake: {
          ar: "ناديت اسمًا لم تحفظ فيه شيئًا، فبحث الحاسوب ولم يجد الصندوق.",
          en: "You called a name you never stored anything in, so the computer searched and found no box.",
        },
        fix: {
          ar: "أنشئ المتغير بسطر إسناد قبل استخدامه، وطابق الاسم حرفًا حرفًا.",
          en: "Create the variable with an assignment line before using it, and match the name letter for letter.",
        },
        errorMessage: "NameError: name 'lessons' is not defined",
      },
      {
        title: {
          ar: "وضع العدد بين تنصيص",
          en: "Putting the number in quotes",
        },
        mistake: {
          ar: "العدد بين تنصيص يصبح نصًا، فلا تستطيع جمعه أو طرحه كرقم.",
          en: "A number in quotes becomes text, so you cannot add or subtract it as a number.",
        },
        fix: {
          ar: "الأرقام التي ستحسب بها تُكتب بلا تنصيص، والنصوص وحدها بين تنصيص.",
          en: "Numbers you will calculate with are written without quotes; only text goes in quotes.",
        },
        errorMessage:
          "TypeError: unsupported operand type(s) for -: 'int' and 'str'",
      },
      {
        title: {
          ar: "نسيان حرف التنسيق قبل الجملة",
          en: "Forgetting the format letter before the sentence",
        },
        mistake: {
          ar: "بلا الحرف الصغير قبل التنصيص، تُطبع أسماء الصناديق حرفيًا كما هي.",
          en: "Without the small letter before the quote, box names print literally as written.",
        },
        fix: {
          ar: "ضع الحرف قبل علامة التنصيص مباشرة حين تريد إدخال قيم داخل الجملة.",
          en: "Put the letter directly before the quote when you want values inside the sentence.",
        },
      },
    ],
    microCheck: {
      question: {
        ar: "بعد تنفيذ السطرين، ماذا يُطبع؟ `lessons = 3` ثم `print(lessons + 1)`",
        en: "After these two lines, what prints? `lessons = 3` then `print(lessons + 1)`",
      },
      options: {
        ar: ["العدد أربعة", "النص lessons + 1", "العدد ثلاثة"],
        en: ["The number four", "The text lessons + 1", "The number three"],
      },
      answer: 0,
      hint: {
        ar: "الصندوق يحمل ثلاثة، والحاسوب يجمع واحدًا قبل الطباعة.",
        en: "The box holds three, and the computer adds one before printing.",
      },
      explanation: {
        ar: "قيمة الصندوق ثلاثة، وجمع واحد يعطي أربعة، فتُطبع أربعة.",
        en: "The box value is three, adding one gives four, so four is printed.",
      },
    },
    takeawaysAr: [
      "المتغير صندوق له اسم يحفظ قيمة.",
      "علامة التساوي تضع القيمة داخل الصندوق.",
      "الجملة المنسقة تستقبل القيم بين قوسين معقوفين.",
    ],
    takeawaysEn: [
      "A variable is a labeled box holding a value.",
      "The equals sign puts the value into the box.",
      "A formatted string receives values between curly braces.",
    ],
    glossary: [
      {
        term: "variable",
        termAr: "المتغير",
        definition: {
          ar: "اسم يشير إلى قيمة محفوظة يمكن تغييرها.",
          en: "A name referring to a stored value that can change.",
        },
      },
      {
        term: "assignment",
        termAr: "الإسناد",
        definition: {
          ar: "وضع قيمة داخل متغير بعلامة التساوي.",
          en: "Putting a value into a variable with the equals sign.",
        },
      },
      {
        term: "f-string",
        termAr: "النص المنسق",
        definition: {
          ar: "جملة تستقبل قيم المتغيرات داخل قوسين معقوفين.",
          en: "A sentence that receives variable values inside curly braces.",
        },
      },
    ],
    code: 'name = "سارة"\nlessons = 3\nprint(f"أهلًا {name}، أكملت {lessons} دروس")',
    quiz: [
      {
        questionAr: "ماذا تعني علامة التساوي في سطر الإسناد؟",
        questionEn: "What does the equals sign mean in an assignment line?",
        optionsAr: [
          "ضع القيمة اليمنى داخل الصندوق الأيسر",
          "الطرفان متساويان دائمًا",
          "اطبع النتيجة",
        ],
        optionsEn: [
          "Put the right value into the left box",
          "Both sides are always equal",
          "Print the result",
        ],
        answer: 0,
        explanationAr: "الإسناد وضعٌ في صندوق، وليس مقارنة رياضية.",
        explanationEn:
          "Assignment puts into a box; it is not a math comparison.",
      },
      {
        questionAr: "لماذا لا يوضع العدد بين تنصيص؟",
        questionEn: "Why is a number not put in quotes?",
        optionsAr: [
          "حتى يبقى رقمًا يمكن الحساب به",
          "حتى يظهر أكبر",
          "لأن التنصيص ممنوع",
        ],
        optionsEn: [
          "So it stays a number you can calculate with",
          "So it appears bigger",
          "Because quotes are forbidden",
        ],
        answer: 0,
        explanationAr: "بين التنصيص يصبح نصًا ويفقد الحساب.",
        explanationEn: "In quotes it becomes text and loses calculation.",
      },
    ],
    playgroundMode: "python",
  },
  {
    slug: "python-setup-and-types",
    titleAr: "ثبّت أدواتك وتعرّف أنواع القيم بهدوء",
    titleEn: "Install your tools and meet value types calmly",
    summaryAr:
      "الآن بعد نجاحين صغيرين، نجهّز جهازك خطوة خطوة، ونتعرف ثلاثة أنواع من القيم وكيف تسأل الحاسوب عن نوع أي قيمة.",
    summaryEn:
      "After two small wins, we set up your machine step by step and meet three kinds of values and how to ask the computer for any value's type.",
    duration: "20 دقيقة",
    source: "https://docs.python.org/3.12/tutorial/introduction.html",
    objectivesAr: [
      "تثبيت الأدوات والتحقق منها بأمر واحد.",
      "تمييز النص والعدد الصحيح والقيمة المنطقية.",
      "سؤال الحاسوب عن نوع قيمة وملاحظة النتيجة.",
    ],
    objectivesEn: [
      "Install the tools and verify them with one command.",
      "Tell text, whole numbers, and true/false values apart.",
      "Ask the computer for a value's type and observe.",
    ],
    explanationAr: [
      "أدواتك بسيطة: محرر تكتب فيه، ومفسّر ينفّذ ما كتبت. وأنواع القيم تخبر الحاسوب كيف يتعامل مع كل قيمة: نصًا يعرضه، أو عددًا يحسب به.",
    ],
    explanationEn: [
      "Your tools are simple: an editor to write in, and an interpreter that runs what you wrote. Value types tell the computer how to treat each value: text to show, or a number to calculate with.",
    ],
    sections: [
      {
        title: {
          ar: "ورشة صغيرة قبل أول مشروع",
          en: "A small workshop before your first project",
        },
        paragraphs: {
          ar: [
            "تخيّل أنك تعلّمت قيادة دراجة في ساحة آمنة، والآن تجهّز دراجتك الخاصة: عجلات سليمة، ومقعد مضبوط، وخوذة جاهزة. التجهيز لا يعلّمك القيادة، لكنه يجعل كل رحلة بعدها مريحة. هكذا تثبيت الأدوات: خطوة واحدة هادئة تجعل كل درس بعدها أسهل.",
            "حتى الآن كتبت داخل محرر الأكاديمية، وهو يكفي للتعلم كله. لكن حين تريد بناء ملفاتك الخاصة على جهازك، تحتاج أداتين فقط: محررًا مريحًا للكتابة، ونسخة حديثة من اللغة نفسها لتشغيل ملفاتك. سنثبّتهما ونتحقق منهما، دون استعجال.",
          ],
          en: [
            "Imagine you learned to ride a bicycle in a safe yard, and now you prepare your own bike: sound wheels, adjusted seat, helmet ready. Preparation does not teach riding, but it makes every later trip comfortable. Installing tools is the same: one calm step that makes every later lesson easier.",
            "So far you wrote inside the academy editor, which is enough for all learning. But when you want your own files on your machine, you need only two tools: a comfortable editor for writing, and a recent version of the language itself to run your files. We will install and verify them, without hurry.",
          ],
        },
      },
      {
        title: {
          ar: "أول نتيجة خلال ستين ثانية",
          en: "Your first result within sixty seconds",
        },
        paragraphs: {
          ar: [
            "قبل التثبيت، جرّب في محرر الأكاديمية أن تسأل الحاسوب عن نوع قيمتين. شغّل السطرين التاليين ولاحظ الجوابين: الأول يقول إن القيمة نصّ، والثاني يقول إنها عدد صحيح. أنت الآن لا تخمّن؛ تسأل الحاسوب نفسه فيجيبك بدقة.",
          ],
          en: [
            "Before installing, try asking the computer about the type of two values in the academy editor. Run the two lines below and notice the answers: the first says the value is text, the second says it is a whole number. You are not guessing now; you ask the computer itself and it answers precisely.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# اسأل عن نوع كل قيمة\nprint(type("مرحبًا"))\nprint(type(42))',
          expectedOutput: "<class 'str'>\n<class 'int'>",
          explanation: {
            ar: "الجواب الأول يعني نصًا، والثاني يعني عددًا صحيحًا.",
            en: "The first answer means text, and the second means a whole number.",
          },
        },
      },
      {
        title: {
          ar: "التثبيت خطوة خطوة، وثلاثة أنواع فقط",
          en: "Installing step by step, and only three types",
        },
        paragraphs: {
          ar: [
            "للتثبيت: نزّل النسخة الحديثة من الموقع الرسمي للغة، وعند التثبيت على ويندوز فعّل خيار إضافتها إلى مسار النظام إن ظهر لك، ثم ثبّت محررًا مثل المحرر الشهير المجاني الذي تستخدمه الأكاديمية في أمثلتها. بعدها افتح الطرفية واكتب أمر التحقق من النسخة؛ إن ظهر رقم النسخة فقد نجح التثبيت، وإن ظهرت رسالة أن الأمر غير معروف فأعد تشغيل الطرفية أولًا ثم راجع خيار المسار.",
            "أما الأنواع الثلاثة اليوم فهي: النص بين تنصيص ويُعرض كما هو، والعدد الصحيح بلا تنصيص ويُحسب به، والقيمة المنطقية التي تكون صحيحة أو خاطئة وتفيد في القرارات لاحقًا. مصطلحاتك الجديدة ثلاثة: المفسّر وهو من ينفّذ ملفك، والنوع وهو طبيعة القيمة، والطرفية وهي نافذة الأوامر النصية.",
          ],
          en: [
            "To install: download the recent version from the language's official site, and on Windows enable the option to add it to the system path if it appears, then install an editor such as the free popular one the academy uses in its examples. Then open the terminal and type the version-check command; if a version number appears, installation succeeded, and if you see that the command is unknown, restart the terminal first, then recheck the path option.",
            "Today's three types are: text in quotes, shown as written; a whole number without quotes, used in calculation; and a logical value that is true or false, useful for decisions later. Your three new terms: the interpreter runs your file, the type is a value's nature, and the terminal is the text-command window.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: ملفك الأول على جهازك",
          en: "Try it yourself: your first file on your machine",
        },
        paragraphs: {
          ar: [
            "أنشئ ملفًا جديدًا بامتداد اللغة، واكتب فيه سطر الترحيب من الدرس الأول، واحفظه، ثم شغّله من الطرفية. إن ظهرت الرسالة فقد أكملت الدورة كاملة: كتبت، حفظت، نفّذت. غيّر الرسالة مرة واحدة وأعد التشغيل لتتأكد أنك تقرأ أحدث نسخة من ملفك.",
            "تذكّر أن محرر الأكاديمية يبقى متاحًا دائمًا إن تعثّر التثبيت؛ لا تدع خطوة تجهيز توقف تعلّمك. وفي نهاية هذه الوحدة ستجد درس الغوص العميق الذي يشرح كيف يحوّل المفسّر ملفك إلى تعليمات داخلية، وهو اختياري الآن وممتع لاحقًا.",
          ],
          en: [
            "Create a new file with the language's extension, write the greeting line from the first lesson in it, save it, then run it from the terminal. If the message appears, you completed the full cycle: wrote, saved, ran. Change the message once and run again to confirm you are reading the newest version of your file.",
            "Remember the academy editor stays available if installation stumbles; never let a setup step stop your learning. At the end of this unit you will find the deep-dive lesson explaining how the interpreter turns your file into internal instructions; it is optional now and enjoyable later.",
          ],
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اسأل عن ثلاثة أنواع",
          en: "Ask about three types",
        },
        prompt: {
          ar: "اطبع نوع اسمك، ونوع عمرك، ونوع قيمة منطقية صحيحة.",
          en: "Print the type of your name, your age, and a true logical value.",
        },
        hint: {
          ar: "استخدم أمر السؤال عن النوع ثلاث مرات، مرة لكل قيمة.",
          en: "Use the type-asking instruction three times, once per value.",
        },
        solution: {
          language: "python",
          code: 'print(type("سارة"))\nprint(type(25))\nprint(type(True))',
          explanation: {
            ar: "سترى ثلاثة أجوبة: نص، وعدد صحيح، وقيمة منطقية.",
            en: "You will see three answers: text, whole number, and logical value.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "أمر النسخة غير معروف",
          en: "The version command is unknown",
        },
        mistake: {
          ar: "الطرفية لا تعرف الأمر لأن التثبيت لم يصل إلى مسار النظام، أو الطرفية قديمة مفتوحة قبل التثبيت.",
          en: "The terminal does not know the command because the install did not reach the system path, or the terminal was open before installing.",
        },
        fix: {
          ar: "أغلق الطرفية وافتحها من جديد أولًا، فإن بقيت الرسالة فأعد التثبيت مفعّلًا خيار المسار.",
          en: "Close and reopen the terminal first; if the message remains, reinstall with the path option enabled.",
        },
        errorMessage:
          "'python' is not recognized as an internal or external command",
      },
      {
        title: {
          ar: "حفظ الملف بامتداد خاطئ",
          en: "Saving the file with the wrong extension",
        },
        mistake: {
          ar: "حفظت الملف كنص عادي، فلا يعرف المفسّر أنه ملف برمجي.",
          en: "You saved the file as plain text, so the interpreter does not know it is a program file.",
        },
        fix: {
          ar: "تأكد أن اسم الملف ينتهي بامتداد اللغة الصحيح، وأظهر الامتدادات في مدير الملفات.",
          en: "Make sure the file name ends with the language's correct extension, and show extensions in your file manager.",
        },
        errorMessage:
          "can't open file 'hello.txt': [Errno 2] No such file or directory",
      },
      {
        title: {
          ar: "الخلط بين النص والعدد عند الجمع",
          en: "Mixing text and number when adding",
        },
        mistake: {
          ar: "حاولت جمع نص وعدد مباشرة، فرفض الحاسوب لأنه لا يعرف قصدك.",
          en: "You tried to add text and a number directly, and the computer refused because it cannot know your intent.",
        },
        fix: {
          ar: "حوّل العدد إلى نص عند العرض، أو استخدم الجملة المنسقة من الدرس السابق.",
          en: "Convert the number to text when showing it, or use the formatted string from the previous lesson.",
        },
        errorMessage: 'TypeError: can only concatenate str (not "int") to str',
      },
    ],
    microCheck: {
      question: {
        ar: 'ما نوع القيمة التالية؟ `"42"`',
        en: 'What is the type of this value? `"42"`',
      },
      options: {
        ar: ["نص، لأنها بين تنصيص", "عدد صحيح، لأنها أرقام", "قيمة منطقية"],
        en: [
          "Text, because it is in quotes",
          "A whole number, because it is digits",
          "A logical value",
        ],
      },
      answer: 0,
      hint: {
        ar: "انظر إلى علامتي التنصيص لا إلى شكل المحتوى.",
        en: "Look at the quotation marks, not the shape of the content.",
      },
      explanation: {
        ar: "بين التنصيص تصبح القيمة نصًا مهما بدا محتواها رقميًا.",
        en: "In quotes the value becomes text, however numeric its content looks.",
      },
    },
    takeawaysAr: [
      "المحرر للكتابة والمفسّر للتنفيذ.",
      "النص بين تنصيص والعدد بلا تنصيص.",
      "اسأل الحاسوب عن النوع بدل التخمين.",
    ],
    takeawaysEn: [
      "The editor is for writing, the interpreter for running.",
      "Text goes in quotes; numbers do not.",
      "Ask the computer for the type instead of guessing.",
    ],
    glossary: [
      {
        term: "interpreter",
        termAr: "المفسّر",
        definition: {
          ar: "برنامج ينفّذ ملفك سطرًا سطرًا.",
          en: "A program that runs your file line by line.",
        },
      },
      {
        term: "type",
        termAr: "النوع",
        definition: {
          ar: "طبيعة القيمة: نص أو عدد أو قيمة منطقية.",
          en: "A value's nature: text, number, or logical value.",
        },
      },
      {
        term: "terminal",
        termAr: "الطرفية",
        definition: {
          ar: "نافذة تكتب فيها أوامر نصية للحاسوب.",
          en: "A window where you type text commands to the computer.",
        },
      },
    ],
    code: 'print(type("مرحبًا"))\nprint(type(42))\nprint(type(True))',
    quiz: [
      {
        questionAr: "ظهر رقم النسخة بعد أمر التحقق، ماذا يعني؟",
        questionEn:
          "A version number appeared after the check command. What does it mean?",
        optionsAr: [
          "التثبيت نجح والطرفية تعرف الأمر",
          "الملف حُفظ تلقائيًا",
          "البرنامج اشتغل كاملًا",
        ],
        optionsEn: [
          "Installation succeeded and the terminal knows the command",
          "The file saved itself",
          "The whole program ran",
        ],
        answer: 0,
        explanationAr: "رقم النسخة دليل أن الأداة موجودة ومعروفة للطرفية.",
        explanationEn:
          "A version number proves the tool exists and the terminal knows it.",
      },
      {
        questionAr: "أي قيمة عدد صحيح؟",
        questionEn: "Which value is a whole number?",
        optionsAr: ["42 بلا تنصيص", '"42" بين تنصيص', '"أربعة" بين تنصيص'],
        optionsEn: ["42 without quotes", '"42" in quotes', '"four" in quotes'],
        answer: 0,
        explanationAr: "بلا تنصيص يبقى العدد رقمًا للحساب.",
        explanationEn:
          "Without quotes the number stays a number for calculation.",
      },
    ],
    playgroundMode: "python",
  },
];
