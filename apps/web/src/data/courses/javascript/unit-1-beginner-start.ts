/**
 * بداية لطيفة مقسّمة من الدرس الأول الضخم القديم (js-basics):
 * ثلاثة دروس قصيرة بقالب خطاف، أول نتيجة، شرح سطر بسطر، جرّب
 * بيدك، أخطاء شائعة، تحقق سريع. الدرس العميق الأصلي لم يُحذف؛
 * انتقل إلى نهاية الوحدة باسم js-basics-deep-dive.
 */
import type { CourseLesson } from "@/data/course-types";

export const jsBeginnerStartLessons: CourseLesson[] = [
  {
    slug: "js-basics",
    titleAr: "أول سطر لك: اجعل المتصفح يقول مرحبًا",
    titleEn: "Your first line: make the browser say hello",
    summaryAr:
      "درس قصير ودافئ: سطر واحد في محرر الأكاديمية فيظهر كلامك فورًا في وحدة التحكم، ثم تفهم كل جزء وتغيّر الرسالة بنفسك.",
    summaryEn:
      "A short, warm lesson: one line in the academy editor and your words appear at once in the console; then you understand each part and change the message yourself.",
    duration: "15 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types",
    objectivesAr: [
      "تشغيل أول سطر ورؤية نتيجته فورًا.",
      "معرفة أين تظهر رسائل وحدة التحكم.",
      "تغيير الرسالة وإعادة التشغيل بثقة.",
    ],
    objectivesEn: [
      "Run your first line and see its result immediately.",
      "Know where console messages appear.",
      "Change the message and run again with confidence.",
    ],
    explanationAr: [
      "كل صفحة ويب تتفاعل معك، من زر يعجبك إلى نموذج يتحقق من بياناتك، خلفها تعليمات تنفّذها اللغة داخل متصفحك. اليوم تعليمة واحدة: رسالة ترحيب.",
    ],
    explanationEn: [
      "Every web page that reacts to you, from a like button to a form checking your data, has instructions this language runs inside your browser. Today one instruction: a greeting.",
    ],
    sections: [
      {
        title: {
          ar: "لوحة إعلانات خلف زجاج المتصفح",
          en: "A notice board behind the browser glass",
        },
        paragraphs: {
          ar: [
            "تخيّل متصفحك مبنى فيه واجهة يراها الزوار، وخلفها غرفة صغيرة فيها لوحة إعلانات للعاملين. الزائر لا يرى اللوحة، لكن العاملين يكتبون عليها ملاحظات: وصل طلب جديد، حدث خطأ هنا، كل شيء سليم. حين تبني صفحة، تكتب ملاحظاتك على تلك اللوحة لتراها أنت أثناء العمل.",
            "اليوم لن نبني صفحة كاملة ولا نحفظ مصطلحات كثيرة. سنكتب ملاحظة واحدة على اللوحة ونراها تظهر، لأن أول نجاح صغير تراه بعينك يجعل كل خطوة بعدها أسهل. سطر واحد، تشغيل واحد، ثم نفكّك السطر بهدوء.",
          ],
          en: [
            "Imagine your browser as a building with a front visitors see, and behind it a small room with a notice board for the staff. Visitors never see the board, but staff write notes on it: a new request arrived, an error happened here, all is well. When you build a page, you write your notes on that board to see while you work.",
            "Today we will not build a whole page or memorize many terms. We will write one note on the board and watch it appear, because a first small success you can see makes every later step easier. One line, one run, then we take the line apart calmly.",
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
            "انسخ السطر التالي في محرر الأكاديمية أسفل الدرس واضغط التشغيل، دون تغيير في المحاولة الأولى. ستظهر الرسالة في منطقة المخرجات، وهي لوحة الإعلانات التي تحدثنا عنها. ظهورها يعني أن المتصفح قرأ تعليمتك ونفّذها بنجاح.",
          ],
          en: [
            "Copy the line below into the academy editor under this lesson and press run, unchanged on the first try. The message appears in the output area, the notice board we described. Its appearance means the browser read your instruction and carried it out successfully.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// اكتب رسالة ترحيب على لوحة الإعلانات\nconsole.log("أهلًا بك في أكاديمية سند");',
          expectedOutput: "أهلًا بك في أكاديمية سند",
          explanation: {
            ar: "السطر الأول تعليق للبشر، والثاني هو التعليمة التي كتبت الرسالة.",
            en: "The first line is a comment for humans; the second is the instruction that wrote the message.",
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
            "في السطر ثلاثة أجزاء. الأول اسم اللوحة نفسها، ويُكتب كما هو دائمًا. والثاني كلمة تعني: سجّل هذا عندك، وتفصلها نقطة عن اسم اللوحة كما يفصل اسم الشارع عن رقم البيت. والثالث هو رسالتك بين علامتي تنصيص، وتظهر حرفيًا كما كتبتها، أما الفاصلة المنقوطة في النهاية فهي نقطة نهاية الجملة.",
            "علامتا التنصيص لا تظهران في الرسالة؛ هما علامتان تقولان للمتصفح إن ما بينهما نصّ حرفي لا تعليمات. المصطلحات الجديدة ثلاثة فقط: وحدة التحكم وهي اللوحة، والتسجيل وهو كتابة الملاحظة، والنص وهو ما بين التنصيص.",
          ],
          en: [
            "The line has three parts. The first is the board's own name, always written the same way. The second is a word meaning: record this, separated from the board's name by a dot, like a street name from a house number. The third is your message between quotation marks, shown literally as written, and the semicolon at the end is the sentence's full stop.",
            "The quotation marks do not appear in the message; they tell the browser that what is between them is literal text, not instructions. Only three new terms: the console is the board, logging is writing the note, and text is what sits between the quotes.",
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
            "غيّر الرسالة داخل التنصيص إلى اسمك أو جملة تحبها، ثم شغّل من جديد. تغيير واحد في كل مرة عادة المحترفين: غيّر، شغّل، لاحظ. هكذا تعرف دائمًا سبب أي فرق تراه، ولا تتراكم الأخطاء فوق بعضها.",
            "ثم أضف سطرًا ثانيًا مشابهًا برسالة أخرى، ولاحظ أن الرسالتين تظهران بالترتيب من الأعلى إلى الأسفل. في الدرس التالي نحفظ الاسم وعدد الدروس في صناديق لها أسماء، بدل كتابتهما كل مرة.",
          ],
          en: [
            "Change the message inside the quotes to your name or a sentence you like, then run again. One change at a time is the professional habit: change, run, observe. That way you always know the cause of any difference, and errors never pile up.",
            "Then add a second similar line with another message, and notice both appear in order from top to bottom. Next lesson we keep your name and lesson count in labeled boxes instead of writing them every time.",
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
          ar: "سجّل سطرين: اسمك في الأول، وهدفك من التعلم في الثاني.",
          en: "Log two lines: your name first, then your learning goal.",
        },
        hint: {
          ar: "انسخ سطر الدرس وغيّر النص بين التنصيص فقط، مرتين.",
          en: "Copy the lesson line and change only the quoted text, twice.",
        },
        solution: {
          language: "javascript",
          code: 'console.log("أنا سارة");\nconsole.log("هدفي أن أبني موقعي الأول");',
          explanation: {
            ar: "تظهر الرسالتان في وحدة التحكم بالترتيب نفسه.",
            en: "Both messages appear in the console in the same order.",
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
          ar: "بلا تنصيص يظن المتصفح كلماتك أسماء أشياء يبحث عنها فلا يجدها.",
          en: "Without quotes the browser thinks your words are names of things to look up, and finds none.",
        },
        fix: {
          ar: "ضع النص بين تنصيص دائمًا، واقرأ رسالة الخطأ: فهي تسمّي الاسم المفقود.",
          en: "Always quote text, and read the error message: it names the missing name.",
        },
        errorMessage: "ReferenceError: أهلا is not defined",
      },
      {
        title: {
          ar: "كتابة اسم اللوحة بحرف كبير",
          en: "Capitalizing the board's name",
        },
        mistake: {
          ar: "المتصفح حسّاس لحالة الحروف، فالاسم بحرف كبير شيء آخر لا يعرفه.",
          en: "The browser is case-sensitive, so a capitalized name is something else it does not know.",
        },
        fix: {
          ar: "اكتب الأسماء كما هي في الدرس تمامًا، بحروف صغيرة.",
          en: "Write names exactly as in the lesson, in lowercase.",
        },
        errorMessage: "ReferenceError: Console is not defined",
      },
      {
        title: {
          ar: "نسيان قوس الإغلاق",
          en: "Forgetting the closing parenthesis",
        },
        mistake: {
          ar: "فتحت قوسًا ولم تغلقه، فتوقّف المتصفح منتظرًا بقية التعليمة.",
          en: "You opened a parenthesis and never closed it, so the browser stopped waiting for the rest.",
        },
        fix: {
          ar: "كل قوس يُفتح يُغلق؛ عدّ الأقواس قبل التشغيل.",
          en: "Every opened parenthesis must close; count them before running.",
        },
        errorMessage: "SyntaxError: Unexpected end of input",
      },
    ],
    microCheck: {
      question: {
        ar: "أين تظهر رسالة سطر التسجيل؟",
        en: "Where does a logging line's message appear?",
      },
      options: {
        ar: [
          "في وحدة التحكم، لا على الصفحة نفسها",
          "كعنوان كبير على الصفحة",
          "في شريط عنوان المتصفح",
        ],
        en: [
          "In the console, not on the page itself",
          "As a big heading on the page",
          "In the browser address bar",
        ],
      },
      answer: 0,
      hint: {
        ar: "تذكّر لوحة الإعلانات خلف الزجاج: للعاملين لا للزوار.",
        en: "Remember the notice board behind the glass: for staff, not visitors.",
      },
      explanation: {
        ar: "وحدة التحكم لوحة المطوّر؛ الزائر يرى الصفحة فقط.",
        en: "The console is the developer's board; visitors see only the page.",
      },
    },
    takeawaysAr: [
      "وحدة التحكم لوحة ملاحظات المطوّر.",
      "النص الحرفي يوضع بين تنصيص.",
      "غيّر شيئًا واحدًا ثم شغّل ولاحظ.",
    ],
    takeawaysEn: [
      "The console is the developer's notice board.",
      "Literal text goes between quotes.",
      "Change one thing, run, and observe.",
    ],
    glossary: [
      {
        term: "console",
        termAr: "وحدة التحكم",
        definition: {
          ar: "لوحة ملاحظات المطوّر داخل المتصفح.",
          en: "The developer's notice board inside the browser.",
        },
      },
      {
        term: "log",
        termAr: "التسجيل",
        definition: {
          ar: "كتابة رسالة على وحدة التحكم.",
          en: "Writing a message to the console.",
        },
      },
      {
        term: "string",
        termAr: "النص",
        definition: {
          ar: "حروف بين تنصيص تظهر كما هي.",
          en: "Characters in quotes, shown as written.",
        },
      },
    ],
    code: 'console.log("أهلًا بك في أكاديمية سند");',
    quiz: [
      {
        questionAr: "لماذا لا تظهر علامتا التنصيص في الرسالة؟",
        questionEn: "Why do the quotation marks not appear in the message?",
        optionsAr: [
          "لأنهما علامتان للمتصفح لا جزء من النص",
          "لأنهما مخفيتان دائمًا",
          "لأن الرسالة قصيرة",
        ],
        optionsEn: [
          "They are markers for the browser, not part of the text",
          "They are always hidden",
          "Because the message is short",
        ],
        answer: 0,
        explanationAr: "التنصيص يحدد بداية النص ونهايته فقط.",
        explanationEn: "Quotes only mark where text starts and ends.",
      },
      {
        questionAr: "بأي ترتيب تظهر الرسائل؟",
        questionEn: "In what order do messages appear?",
        optionsAr: [
          "من الأعلى إلى الأسفل",
          "من الأسفل إلى الأعلى",
          "حسب طول الرسالة",
        ],
        optionsEn: [
          "From top to bottom",
          "From bottom to top",
          "By message length",
        ],
        answer: 0,
        explanationAr: "الأسطر تُنفَّذ سطرًا بعد سطر من الأعلى.",
        explanationEn: "Lines run one after another from the top.",
      },
    ],
    playgroundMode: "javascript",
  },
  {
    slug: "js-variables-first-steps",
    titleAr: "صناديق بأسماء: احفظ اسمك وعدد دروسك",
    titleEn: "Labeled boxes: keep your name and lesson count",
    summaryAr:
      "نحفظ القيم في صناديق لها أسماء، ونتعرف الفرق البسيط بين صندوق يتغير محتواه وصندوق ثابت، ثم نعرضهما في رسالة واحدة.",
    summaryEn:
      "We keep values in labeled boxes, meet the simple difference between a box whose contents change and a fixed one, then show both in one message.",
    duration: "18 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types",
    objectivesAr: [
      "إنشاء متغيرين وعرض قيمتيهما.",
      "التمييز بين الصندوق المتغير والثابت.",
      "تغيير قيمة وملاحظة أثرها.",
    ],
    objectivesEn: [
      "Create two variables and show their values.",
      "Tell a changeable box from a fixed one.",
      "Change a value and observe its effect.",
    ],
    explanationAr: [
      "حين يتكرر الاسم أو الرقم في صفحتك، احفظه مرة واحدة في صندوق له اسم، ثم نادِ الصندوق باسمه متى احتجته بدل إعادة كتابته.",
    ],
    explanationEn: [
      "When a name or number repeats on your page, keep it once in a labeled box, then call the box by name whenever needed instead of rewriting it.",
    ],
    sections: [
      {
        title: {
          ar: "ملصقان على صندوقين في ورشتك",
          en: "Two labels on two boxes in your workshop",
        },
        paragraphs: {
          ar: [
            "تخيّل ورشة فيها صندوقان متشابهان، على الأول ملصق باسمك وعلى الثاني ملصق بعدد دروسك. حين تحتاج أيًا منهما لا تفتح كل الصناديق؛ تقرأ الملصق وتأخذ الصحيح فورًا. وبعض الصناديق تفتحها كل يوم وتغيّر محتواها، وبعضها تلصقه مرة واحدة ولا تغيّره أبدًا لأنه ثابت.",
            "اليوم صندوقان فقط بهذا الفرق البسيط: اسمك ثابت لا يتغير أثناء الدرس، وعدد دروسك يزيد كلما تقدمت. سنحفظهما ونعرضهما معًا، وسترى أن الرسالة تتحدث وحدها حين يتغير العدد.",
          ],
          en: [
            "Imagine a workshop with two identical boxes, one labeled with your name and the other with your lesson count. When you need either, you do not open every box; you read the label and take the right one at once. Some boxes you open daily and change their contents, and some you seal once and never change because they are fixed.",
            "Today there are only two boxes with this simple difference: your name is fixed during the lesson, and your lesson count grows as you progress. We will keep both and show them together, and you will see the message update itself when the count changes.",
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
            "شغّل الأسطر التالية كما هي في محرر الأكاديمية. ستظهر رسالة واحدة فيها الاسم والعدد، مع أنك لم تكتب الرسالة كاملة؛ المتصفح جمعها من الصندوقين. هذه أول مرة يركّب فيها برنامجك نتيجة بنفسه.",
          ],
          en: [
            "Run the lines below exactly as they are in the academy editor. One message appears with the name and the count, even though you never wrote the full message; the browser assembled it from the two boxes. This is the first time your program builds a result by itself.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// صندوق ثابت للاسم، وصندوق متغير للعدد\nconst name = "سارة";\nlet lessons = 3;\nconsole.log("أهلًا", name, "أكملت", lessons, "دروس");',
          expectedOutput: "أهلًا سارة أكملت 3 دروس",
          explanation: {
            ar: "حفظنا قيمتين ثم جمعتهما رسالة واحدة بفواصل بين أجزائها.",
            en: "We kept two values, then one message combined them with commas between its parts.",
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
            "السطر الأول ينشئ صندوقًا ثابتًا للاسم؛ كلمة الإنشاء الأولى تعني أن المحتوى لن يتغير بعد وضعه، فلو حاولت تغييره لاحقًا لاشتكى المتصفح حمايةً لك من خطأ صامت. والسطر الثاني ينشئ صندوقًا متغيرًا للعدد، لأن عدد دروسك سيزيد، وعلامة التساوي في السطرين تعني: ضع ما على اليمين داخل الصندوق الذي على اليسار.",
            "في سطر العرض، الفواصل تفصل أجزاء الرسالة فيطبعها المتصفح متتالية بمسافة بينها. لاحظ أن الاسم بين تنصيص لأنه نصّ، والعدد بلا تنصيص لأنه رقم. مصطلحاتك ثلاثة: متغير وهو الصندوق، وثابت لا يتغير محتواه، ومتغير قابل للتغيير يزيد وينقص.",
          ],
          en: [
            "The first line creates a fixed box for the name; its creation word means the contents will not change after being placed, and if you later try to change them the browser complains, protecting you from a silent mistake. The second line creates a changeable box for the count, because your lesson count will grow, and the equals sign in both lines means: put what is on the right into the box on the left.",
            "In the display line, commas separate the message parts and the browser prints them in sequence with a space between. Notice the name is in quotes because it is text, and the count is not because it is a number. Your three terms: a variable is the box, a constant never changes its contents, and a changeable variable grows and shrinks.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: زد العدد واحدًا",
          en: "Try it yourself: increase the count by one",
        },
        paragraphs: {
          ar: [
            "أضف سطرًا قبل سطر العرض يزيد عدد الدروس واحدًا، ثم شغّل ولاحظ أن الرسالة تعرض العدد الجديد دون أن تلمسها. ثم غيّر الاسم الثابت إلى اسمك من سطر إنشائه نفسه، لا بسطر لاحق، وشغّل من جديد. تغيير واحد في كل مرة كما اتفقنا.",
            "جرّب أيضًا أن تحاول تغيير الاسم الثابت بسطر جديد بعد إنشائه، واقرأ رسالة الخطأ بهدوء؛ فهي تحميك وتخبرك أن هذا الصندوق ملصق لا يُفتح. في الدرس التالي نتعرف أنواع القيم وأدواتك، أما النطاق والإغلاقات فلهما دروسهما القادمة في الوحدة.",
          ],
          en: [
            "Add a line before the display line that increases the lesson count by one, then run and notice the message shows the new count without you touching it. Then change the fixed name to your own name in its creation line itself, not in a later line, and run again. One change at a time, as agreed.",
            "Also try changing the fixed name with a new line after its creation, and read the error calmly; it protects you and tells you this box is sealed. Next lesson we meet value types and your tools; scope and closures have their own coming lessons in this unit.",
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
          ar: "احفظ اسمك ثابتًا وعدد دروسك متغيرًا، ثم اعرض كم درسًا تبقّى من عشرة.",
          en: "Keep your name fixed and your lesson count changeable, then show how many of ten lessons remain.",
        },
        hint: {
          ar: "المتبقي عشرة ناقص عدد دروسك؛ ضع العملية جزءًا من أجزاء الرسالة.",
          en: "The remainder is ten minus your count; put the calculation as one message part.",
        },
        solution: {
          language: "javascript",
          code: 'const name = "سارة";\nlet lessons = 3;\nconsole.log(name, "تبقّى لك", 10 - lessons, "دروس");',
          explanation: {
            ar: "حسب المتصفح المتبقي بنفسه ثم عرضه داخل الرسالة.",
            en: "The browser calculated the remainder itself, then showed it in the message.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "تغيير صندوق ثابت",
          en: "Changing a fixed box",
        },
        mistake: {
          ar: "حاولت وضع قيمة جديدة في صندوق ثابت، فرفض المتصفح حمايةً لثباته.",
          en: "You tried to put a new value in a fixed box, and the browser refused to protect its constancy.",
        },
        fix: {
          ar: "غيّر القيمة من سطر الإنشاء نفسه، أو اجعل الصندوق متغيرًا إن كان سيتغير فعلًا.",
          en: "Change the value in the creation line itself, or make the box changeable if it truly will change.",
        },
        errorMessage: "TypeError: Assignment to constant variable.",
      },
      {
        title: {
          ar: "استخدام صندوق لم يُنشأ",
          en: "Using a box never created",
        },
        mistake: {
          ar: "ناديت اسمًا لم تنشئه، فبحث المتصفح ولم يجد الصندوق.",
          en: "You called a name you never created, so the browser searched and found no box.",
        },
        fix: {
          ar: "أنشئ المتغير قبل استخدامه، وطابق الاسم حرفًا حرفًا بحالة حروفه.",
          en: "Create the variable before using it, and match the name letter for letter including case.",
        },
        errorMessage: "ReferenceError: lessons is not defined",
      },
      {
        title: {
          ar: "إنشاء الصندوق نفسه مرتين",
          en: "Creating the same box twice",
        },
        mistake: {
          ar: "أنشأت متغيرين بالاسم نفسه في المكان نفسه، فاعترض المتصفح على التكرار.",
          en: "You created two variables with the same name in the same place, and the browser objected to the repetition.",
        },
        fix: {
          ar: "أنشئ الصندوق مرة واحدة، وبعدها غيّر قيمته فقط دون كلمة الإنشاء.",
          en: "Create the box once; afterwards change only its value without the creation word.",
        },
        errorMessage:
          "SyntaxError: Identifier 'lessons' has already been declared",
      },
    ],
    microCheck: {
      question: {
        ar: "أي صندوق تختار لعدد دروس يزيد كل يوم؟",
        en: "Which box do you choose for a lesson count that grows daily?",
      },
      options: {
        ar: [
          "صندوقًا متغيرًا يقبل قيمة جديدة",
          "صندوقًا ثابتًا لا يتغير",
          "لا صندوق، أكتب الرقم كل مرة",
        ],
        en: [
          "A changeable box that accepts a new value",
          "A fixed box that never changes",
          "No box; write the number every time",
        ],
      },
      answer: 0,
      hint: {
        ar: "اسأل نفسك: هل ستتغير القيمة لاحقًا؟ إن نعم فالصندوق متغير.",
        en: "Ask yourself: will the value change later? If yes, the box is changeable.",
      },
      explanation: {
        ar: "العدد يزيد، فيحتاج صندوقًا متغيرًا؛ الثابت لما لا يتغير كالاسم هنا.",
        en: "The count grows, so it needs a changeable box; fixed is for what never changes, like the name here.",
      },
    },
    takeawaysAr: [
      "المتغير صندوق له اسم يحفظ قيمة.",
      "الثابت لا يتغير، والمتغير يقبل الجديد.",
      "الفواصل تجمع أجزاء الرسالة الواحدة.",
    ],
    takeawaysEn: [
      "A variable is a labeled box holding a value.",
      "Fixed never changes; changeable accepts new values.",
      "Commas combine the parts of one message.",
    ],
    glossary: [
      {
        term: "variable",
        termAr: "المتغير",
        definition: {
          ar: "اسم يشير إلى قيمة محفوظة.",
          en: "A name referring to a stored value.",
        },
      },
      {
        term: "const",
        termAr: "الثابت",
        definition: {
          ar: "صندوق لا يتغير محتواه بعد إنشائه.",
          en: "A box whose contents never change after creation.",
        },
      },
      {
        term: "let",
        termAr: "المتغير القابل للتغيير",
        definition: {
          ar: "صندوق يقبل قيمة جديدة لاحقًا.",
          en: "A box that accepts a new value later.",
        },
      },
    ],
    code: 'const name = "سارة";\nlet lessons = 3;\nconsole.log("أهلًا", name, "أكملت", lessons, "دروس");',
    quiz: [
      {
        questionAr: "ماذا يحدث لو غيّرت صندوقًا ثابتًا؟",
        questionEn: "What happens if you change a fixed box?",
        optionsAr: ["يرفض المتصفح ويظهر خطأ", "يتغير بصمت", "يُحذف الصندوق"],
        optionsEn: [
          "The browser refuses and shows an error",
          "It changes silently",
          "The box is deleted",
        ],
        answer: 0,
        explanationAr: "الثبات حماية مقصودة من التغيير العرضي.",
        explanationEn:
          "Constancy is deliberate protection from accidental change.",
      },
      {
        questionAr: "لماذا العدد بلا تنصيص؟",
        questionEn: "Why is the count without quotes?",
        optionsAr: [
          "ليبقى رقمًا يمكن الحساب به",
          "ليظهر أصغر",
          "لأن التنصيص للنصوص القصيرة فقط",
        ],
        optionsEn: [
          "So it stays a number for calculation",
          "So it appears smaller",
          "Because quotes are only for short text",
        ],
        answer: 0,
        explanationAr: "بين التنصيص يصبح نصًا ويفقد الحساب.",
        explanationEn: "In quotes it becomes text and loses calculation.",
      },
    ],
    playgroundMode: "javascript",
  },
  {
    slug: "js-types-and-tools",
    titleAr: "أنواع القيم وأدواتك: اسأل المتصفح فيجيب",
    titleEn: "Value types and your tools: ask the browser",
    summaryAr:
      "نتعرف ثلاثة أنواع من القيم وكيف تسأل المتصفح عن نوع أي قيمة، ونجهّز محررك ولوحة تحكمك دون استعجال.",
    summaryEn:
      "We meet three kinds of values and how to ask the browser for any value's type, and set up your editor and console without hurry.",
    duration: "20 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types",
    objectivesAr: [
      "تمييز النص والعدد والقيمة المنطقية.",
      "سؤال المتصفح عن نوع قيمة.",
      "فتح وحدة تحكم المتصفح وتجربتها.",
    ],
    objectivesEn: [
      "Tell text, numbers, and logical values apart.",
      "Ask the browser for a value's type.",
      "Open the browser console and try it.",
    ],
    explanationAr: [
      "نوع القيمة يخبر المتصفح كيف يتعامل معها: نصًا يعرضه، أو عددًا يحسب به، أو جوابًا بنعم أو لا يبني عليه قرارًا.",
    ],
    explanationEn: [
      "A value's type tells the browser how to treat it: text to show, a number to calculate with, or a yes-or-no answer to decide on.",
    ],
    sections: [
      {
        title: {
          ar: "بطاقات تعريف على أشياء مختلفة",
          en: "Name tags on different things",
        },
        paragraphs: {
          ar: [
            "تخيّل مكتبًا عليه كتاب وكوب ومفتاح إضاءة. الكتاب تقرأه، والكوب تشرب منه، والمفتاح إما مضيء أو مطفأ. لو عاملت الكوب ككتاب لانسكب الماء على الصفحات. لكل شيء طبيعة، والتعامل الصحيح يبدأ من معرفة طبيعته قبل استخدامه.",
            "قيم برنامجك كذلك: نصّ تعرضه، وعدد تحسب به، وقيمة منطقية تجيب بنعم أو لا. والجميل أنك لا تحتاج إلى تخمين طبيعة أي قيمة؛ تستطيع سؤال المتصفح نفسه فيجيبك فورًا. اليوم ثلاثة أنواع فقط، وأداة سؤال واحدة.",
          ],
          en: [
            "Imagine a desk with a book, a cup, and a light switch. You read the book, drink from the cup, and the switch is either on or off. Treat the cup as a book and water spills on the pages. Everything has a nature, and handling it correctly starts with knowing that nature before use.",
            "Your program's values are the same: text you show, a number you calculate with, and a logical value answering yes or no. The nice part is you never guess a value's nature; you can ask the browser itself and it answers at once. Today only three types, and one asking tool.",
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
            "شغّل الأسطر التالية في محرر الأكاديمية، ولاحظ الأجوبة الثلاثة: الأول نصّ، والثاني عدد، والثالث قيمة منطقية. أنت الآن تسأل المتصفح عن طبيعة كل قيمة بدل أن تخمّن، وهذه عادة سترافقك في كل درس قادم.",
          ],
          en: [
            "Run the lines below in the academy editor and notice the three answers: the first is text, the second a number, the third a logical value. You are now asking the browser about each value's nature instead of guessing, a habit that will accompany you in every coming lesson.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// اسأل عن نوع كل قيمة\nconsole.log(typeof "مرحبًا");\nconsole.log(typeof 42);\nconsole.log(typeof true);',
          expectedOutput: "string\nnumber\nboolean",
          explanation: {
            ar: "ثلاثة أجوبة لثلاثة أنواع: نص، وعدد، وقيمة منطقية.",
            en: "Three answers for three types: text, number, and logical value.",
          },
        },
      },
      {
        title: {
          ar: "أدواتك بهدوء، وثلاثة أنواع فقط",
          en: "Your tools calmly, and only three types",
        },
        paragraphs: {
          ar: [
            "أدواتك جاهزة أصلًا: متصفحك ينفّذ هذه اللغة دون تثبيت، ومحرر الأكاديمية يكفي للتعلم كله. وإن أردت التجربة بنفسك، افتح أدوات المطور في متصفحك من قائمته أو بلوحة المفاتيح، واختر تبويب وحدة التحكم، واكتب سطر التسجيل من الدرس الأول هناك. وثبّت محررًا مريحًا حين تبدأ ملفاتك الخاصة، لا قبل ذلك.",
            "الأنواع الثلاثة: النص بين تنصيص ويُعرض كما هو، والعدد بلا تنصيص ويشمل الصحيح والعشري معًا، والقيمة المنطقية وتكون صحيحة أو خاطئة فقط. وكلمة السؤال عن النوع تعطيك الجواب نصًا صغيرًا. مصطلحاتك ثلاثة: النوع، والقيمة المنطقية، وأدوات المطور.",
          ],
          en: [
            "Your tools are already ready: your browser runs this language with no installation, and the academy editor suffices for all learning. To experiment yourself, open your browser's developer tools from its menu or keyboard, choose the console tab, and type the logging line from the first lesson there. Install a comfortable editor when you start your own files, not before.",
            "The three types: text in quotes, shown as written; a number without quotes, covering whole and decimal together; and a logical value that is only true or false. The type-asking word gives you the answer as a small text. Your three terms: type, logical value, and developer tools.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: خمّن ثم تحقق",
          en: "Try it yourself: guess, then verify",
        },
        paragraphs: {
          ar: [
            "قبل التشغيل، خمّن نوع كل قيمة: اسمك، وعمرك، وجواب سؤال هل أكملت الدرس. ثم اسأل المتصفح عن الأنواع الثلاثة وقارن تخمينك بالجواب. التخمين قبل التحقق يجعل الجواب يثبت في ذهنك، وهذه طريقة تعلّم قوية جرّبها دائمًا.",
            "وإن ظهرت رسالة خطأ أثناء تجربتك فلا تغلق الصفحة ولا تخف؛ اقرأ أول كلمة فيها فهي تصنّف المشكلة، ثم اقرأ بقيتها فهي تسمّي الاسم أو الموضع المقصود غالبًا. رسائل الخطأ في وحدة التحكم صديقة المطوّر اليومية، وكلما قرأتها بهدوء صارت إصلاحاتك أسرع وأدق.",
            "جرّب أيضًا قيمة خادعة: العدد مكتوبًا بين تنصيص، ولاحظ أن الجواب نصّ رغم شكله الرقمي. في نهاية الوحدة درس غوص عميق يشرح كيف ينفّذ المحرك شيفرتك من الداخل، وهو اختياري الآن. أما التحويل بين الأنواع وغرائبه فهو درسك التالي مباشرة.",
          ],
          en: [
            "Before running, guess each value's type: your name, your age, and the answer to whether you finished the lesson. Then ask the browser for the three types and compare with your guess. Guessing before verifying makes the answer stick; it is a powerful learning method, use it always.",
            "If an error message appears while you experiment, do not close the page or panic; read its first word, which classifies the problem, then the rest, which usually names the intended name or place. Console errors are the developer's daily friend, and the calmer you read them, the faster and more precise your fixes become.",
            "Also try a tricky value: a number written in quotes, and notice the answer is text despite its numeric look. At the unit's end, a deep-dive lesson explains how the engine runs your code inside; it is optional now. Conversion between types and its quirks is your very next lesson.",
          ],
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خمّن ثم تحقق",
          en: "Guess, then verify",
        },
        prompt: {
          ar: "اطبع نوع اسمك وعمرك وقيمة منطقية خاطئة، بعد تخمين الأجوبة.",
          en: "Print the type of your name, age, and a false logical value, after guessing the answers.",
        },
        hint: {
          ar: "استخدم كلمة السؤال عن النوع داخل كل سطر تسجيل.",
          en: "Use the type-asking word inside each logging line.",
        },
        solution: {
          language: "javascript",
          code: 'console.log(typeof "سارة");\nconsole.log(typeof 25);\nconsole.log(typeof false);',
          explanation: {
            ar: "الأجوبة: نص، وعدد، وقيمة منطقية.",
            en: "The answers: text, number, and logical value.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "العدد بين تنصيص يظل عددًا",
          en: "A quoted number stays a number",
        },
        mistake: {
          ar: "ظننت أن العدد بين تنصيص يُحسب كرقم، لكنه نصّ فيجمع الحروف لا القيم.",
          en: "You thought a quoted number calculates as a number, but it is text, joining characters not values.",
        },
        fix: {
          ar: "اسأل عن النوع عند الشك، واكتب الأعداد بلا تنصيص حين تحسب بها.",
          en: "Ask for the type when in doubt, and write numbers without quotes when calculating.",
        },
        errorMessage: '"42" + 1  // "421" لا 43',
      },
      {
        title: {
          ar: "كتابة القيمة المنطقية بحرف كبير",
          en: "Capitalizing the logical value",
        },
        mistake: {
          ar: "كتبتها بحرف كبير فظنها المتصفح اسم صندوق لا يعرفه.",
          en: "You capitalized it, so the browser thought it was a box name it does not know.",
        },
        fix: {
          ar: "القيمتان المنطقيتان تُكتبان بحروف صغيرة دائمًا.",
          en: "The two logical values are always written in lowercase.",
        },
        errorMessage: "ReferenceError: True is not defined",
      },
      {
        title: {
          ar: "البحث عن الرسالة على الصفحة",
          en: "Looking for the message on the page",
        },
        mistake: {
          ar: "سجّلت رسالة ثم بحثت عنها على الصفحة نفسها فلم تجدها.",
          en: "You logged a message then looked for it on the page itself and did not find it.",
        },
        fix: {
          ar: "الرسائل في وحدة التحكم؛ افتح أدوات المطور واختر تبويبها.",
          en: "Messages live in the console; open developer tools and choose its tab.",
        },
      },
    ],
    microCheck: {
      question: {
        ar: 'ما نوع القيمة التالية؟ `"42"`',
        en: 'What is the type of this value? `"42"`',
      },
      options: {
        ar: ["نص، لأنها بين تنصيص", "عدد، لأنها أرقام", "قيمة منطقية"],
        en: [
          "Text, because it is in quotes",
          "A number, because it is digits",
          "A logical value",
        ],
      },
      answer: 0,
      hint: {
        ar: "انظر إلى التنصيص لا إلى شكل المحتوى.",
        en: "Look at the quotes, not the content's shape.",
      },
      explanation: {
        ar: "بين التنصيص تصبح القيمة نصًا مهما بدا محتواها رقميًا.",
        en: "In quotes the value becomes text, however numeric it looks.",
      },
    },
    takeawaysAr: [
      "النص بين تنصيص والعدد بلا تنصيص.",
      "القيمة المنطقية صحيحة أو خاطئة فقط.",
      "اسأل المتصفح عن النوع بدل التخمين.",
    ],
    takeawaysEn: [
      "Text in quotes; numbers without.",
      "A logical value is only true or false.",
      "Ask the browser for the type instead of guessing.",
    ],
    glossary: [
      {
        term: "type",
        termAr: "النوع",
        definition: {
          ar: "طبيعة القيمة وكيف يتعامل معها المتصفح.",
          en: "A value's nature and how the browser treats it.",
        },
      },
      {
        term: "boolean",
        termAr: "القيمة المنطقية",
        definition: {
          ar: "جواب صحيح أو خاطئ فقط.",
          en: "An answer that is only true or false.",
        },
      },
      {
        term: "DevTools",
        termAr: "أدوات المطور",
        definition: {
          ar: "لوحات داخل المتصفح لفحص الصفحة ووحدة تحكمها.",
          en: "Panels inside the browser for inspecting the page and its console.",
        },
      },
    ],
    code: 'console.log(typeof "مرحبًا");\nconsole.log(typeof 42);\nconsole.log(typeof true);',
    quiz: [
      {
        questionAr: "أي قيمة عدد؟",
        questionEn: "Which value is a number?",
        optionsAr: ["42 بلا تنصيص", '"42" بين تنصيص', '"أربعة" بين تنصيص'],
        optionsEn: ["42 without quotes", '"42" in quotes', '"four" in quotes'],
        answer: 0,
        explanationAr: "بلا تنصيص يبقى رقمًا للحساب.",
        explanationEn: "Without quotes it stays a number for calculation.",
      },
      {
        questionAr: "أين تجرب سطر التسجيل بنفسك؟",
        questionEn: "Where do you try a logging line yourself?",
        optionsAr: [
          "في وحدة تحكم أدوات المطور",
          "في شريط العنوان",
          "في اسم الملف",
        ],
        optionsEn: [
          "In the developer tools console",
          "In the address bar",
          "In the file name",
        ],
        answer: 0,
        explanationAr: "وحدة التحكم هي لوحة تجاربك المباشرة.",
        explanationEn: "The console is your live experiment board.",
      },
    ],
    playgroundMode: "javascript",
  },
];
