/**
 * بداية لطيفة مقسّمة من الدرس الأول الضخم القديم
 * (basic-html-syntax): ثلاثة دروس قصيرة بقالب خطاف، أول نتيجة،
 * شرح سطر بسطر، جرّب بيدك، أخطاء شائعة، تحقق سريع. الدرس
 * العميق الأصلي لم يُحذف؛ انتقل إلى نهاية الوحدة باسم
 * basic-html-syntax-deep-dive.
 */
import type { HtmlLesson } from "@/data/courses/html/types";

export const htmlBeginnerStartLessons: HtmlLesson[] = [
  {
    slug: "basic-html-syntax",
    title: {
      ar: "أول صفحة لك: عنوان وفقرة تراهما بعينك",
      en: "Your first page: a heading and a paragraph you can see",
    },
    description: {
      ar: "درس قصير ودافئ: سطران تكتبهما في محرر الأكاديمية فتظهر صفحتك الأولى فورًا، ثم تفهم كل جزء وتغيّر النص بنفسك.",
      en: "A short, warm lesson: two lines in the academy editor and your first page appears at once; then you understand each part and change the text yourself.",
    },
    duration: "15 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax",
    objectives: {
      ar: [
        "كتابة عنوان وفقرة ورؤيتهما في المعاينة.",
        "تمييز وسم الفتح من وسم الإغلاق.",
        "تغيير النص وإعادة المعاينة بثقة.",
      ],
      en: [
        "Write a heading and a paragraph and see them in preview.",
        "Tell an opening tag from a closing tag.",
        "Change the text and preview again with confidence.",
      ],
    },
    sections: [
      {
        title: {
          ar: "هيكل البيت قبل الدهان والأثاث",
          en: "The house frame before paint and furniture",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "تخيّل أنك تبني بيتًا صغيرًا. قبل الدهان الجميل والأثاث المريح، تحتاج جدرانًا تقف في أماكنها الصحيحة: هنا غرفة، وهنا باب، وهنا نافذة. إن وقف الهيكل صحيحًا صار كل ما بعده سهلًا، وإن مال الجدار صعب إصلاح كل شيء فوقه.",
            "صفحة الويب بيتٌ من هذا النوع. اليوم نبني جدارين فقط: عنوانًا كبيرًا وفقرة تحته، ونراهما يقفان في المعاينة. لا ألوان ولا حركات بعد؛ الهيكل أولًا، وهو أجمل بداية لأن نتيجته تظهر فورًا أمام عينيك.",
          ],
          en: [
            "Imagine building a small house. Before pretty paint and comfortable furniture, you need walls standing in their right places: a room here, a door there, a window there. If the frame stands correctly, everything after it becomes easy; if a wall leans, everything above it is hard to fix.",
            "A web page is a house of this kind. Today we build only two walls: a big heading and a paragraph under it, and watch them stand in the preview. No colors or movement yet; structure first, and it is the loveliest start because its result appears immediately before your eyes.",
          ],
        },
      },
      {
        title: {
          ar: "أول نتيجة خلال ستين ثانية",
          en: "Your first result within sixty seconds",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "انسخ السطرين التاليين في محرر الأكاديمية أسفل الدرس، ولاحظ المعاينة بجانبه. سيظهر عنوان كبير وتحته فقرة صغيرة. هذا كل شيء، وقد بنيت أول صفحة لك. لا تغيّر شيئًا في المحاولة الأولى؛ انظر إلى النتيجة كما هي ثم نلعب بها.",
          ],
          en: [
            "Copy the two lines below into the academy editor under this lesson and watch the preview beside it. A big heading appears with a small paragraph under it. That is all, and you have built your first page. Change nothing on the first try; look at the result as it is, then we play with it.",
          ],
        },
        code: "<!-- عنوان كبير يفتح الصفحة -->\n<h1>أهلًا بك في أكاديمية سند</h1>\n<!-- فقرة صغيرة تحت العنوان -->\n<p>هذه أول صفحة أكتبها بنفسي.</p>",
        expectedOutput:
          "أهلًا بك في أكاديمية سند (عنوان كبير)\nهذه أول صفحة أكتبها بنفسي.",
        codeExplanation: {
          ar: "ظهر العنوان كبيرًا والفقرة أصغر، لأن كل عنصر له دوره وحجمه الافتراضي.",
          en: "The heading appeared big and the paragraph smaller, because each element has its role and default size.",
        },
      },
      {
        title: {
          ar: "نفكّك السطرين جزءًا جزءًا",
          en: "Taking the two lines apart piece by piece",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "كل سطر فيه ثلاثة أجزاء: علامة فتح في البداية تقول للمتصفح ابدأ عنوانًا هنا، ثم نصّك الذي يراه الزائر، ثم علامة إغلاق فيها شرطة مائلة تقول انتهى العنوان هنا. ما بين العلامتين هو المحتوى، والعلامتان نفسهما لا تظهران للزائر؛ هما تعليمات بناء للعاملين خلف الجدار.",
            "الحرف والرقم في علامة العنوان يعنيان أكبر عنوان في الصفحة، وهناك عناوين أصغر بأرقام أكبر سنتعرفها في درس العناوين. أما علامة الفقرة فحرف واحد يعني فقرة نصية. مصطلحاتك ثلاثة: العنصر وهو السطر كله، والوسم وهو علامة الفتح أو الإغلاق، والمحتوى وهو نصّك بينهما.",
          ],
          en: [
            "Each line has three parts: an opening marker at the start telling the browser to begin a heading here, then your text that visitors see, then a closing marker with a slash saying the heading ends here. What sits between the markers is the content, and the markers themselves never show to visitors; they are building instructions for the workers behind the wall.",
            "The letter and number in the heading marker mean the biggest heading on the page, and smaller headings with bigger numbers come in the headings lesson. The paragraph marker is one letter meaning a text paragraph. Your three terms: the element is the whole line, the tag is the opening or closing marker, and the content is your text between them.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: غيّر شيئًا واحدًا",
          en: "Try it yourself: change one thing",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "غيّر نص العنوان إلى اسمك أو عنوان مشروعك، ولاحظ المعاينة تتحدث. ثم غيّر نص الفقرة إلى جملة عن هدفك. تغيير واحد في كل مرة عادة المحترفين: غيّر، لاحظ، ثم غيّر التالي. هكذا تعرف سبب كل فرق تراه ولا تتراكم الأخطاء.",
            "جرّب أيضًا إضافة فقرة ثانية تحت الأولى بنسخ سطر الفقرة وتغيير نصه، ولاحظ أن كل فقرة تبدأ سطرًا جديدًا وحدها. في الدرس التالي نضع هذين الجدارين داخل هيكل صفحة كامل، أما كيف يحوّل المتصفح ملفك إلى شجرة داخلية فله درس غوص عميق في نهاية الوحدة.",
          ],
          en: [
            "Change the heading text to your name or your project's title and watch the preview update. Then change the paragraph text to a sentence about your goal. One change at a time is the professional habit: change, observe, then change the next. That way you know the cause of every difference and errors never pile up.",
            "Also add a second paragraph under the first by copying the paragraph line and changing its text, and notice each paragraph starts a new line by itself. Next lesson we place these two walls inside a complete page frame; how the browser turns your file into an internal tree has a deep-dive lesson at the unit's end.",
          ],
        },
      },
    ],
    exercise: {
      ar: "اكتب عنوانًا باسمك وفقرة عن هدفك، ثم أضف فقرة ثانية عن أول مهارة تريد تعلمها.",
      en: "Write a heading with your name and a paragraph about your goal, then add a second paragraph about the first skill you want to learn.",
    },
    exercises: [
      {
        title: {
          ar: "صفحتك التعريفية الأولى",
          en: "Your first intro page",
        },
        prompt: {
          ar: "عنوان باسمك، وفقرة هدف، وفقرة مهارة، بالترتيب نفسه.",
          en: "A heading with your name, a goal paragraph, and a skill paragraph, in that order.",
        },
        hint: {
          ar: "انسخ سطر العنوان مرة وسطر الفقرة مرتين، وغيّر النصوص فقط.",
          en: "Copy the heading line once and the paragraph line twice, changing only the texts.",
        },
        solution: {
          language: "html",
          code: "<h1>أنا سارة</h1>\n<p>هدفي أن أبني موقعي الأول.</p>\n<p>أول مهارة أتعلمها هي بناء الصفحات.</p>",
          explanation: {
            ar: "ثلاثة عناصر مرتبة: عنوان ثم فقرتان، وكل فقرة في سطرها.",
            en: "Three ordered elements: a heading then two paragraphs, each paragraph on its own line.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "نسيان وسم الإغلاق",
          en: "Forgetting the closing tag",
        },
        mistake: {
          ar: "فتحت عنوانًا ولم تغلقه، فظن المتصفح أن كل ما بعده جزء من العنوان فكبر كل شيء.",
          en: "You opened a heading and never closed it, so the browser thought everything after it was part of the heading and everything grew.",
        },
        fix: {
          ar: "كل وسم فتح له وسم إغلاق بشرطة مائلة؛ اكتبهما معًا ثم املأ بينهما.",
          en: "Every opening tag has a closing tag with a slash; write both together, then fill between them.",
        },
      },
      {
        title: {
          ar: "كتابة الوسم بمسافة زائدة",
          en: "Writing the tag with an extra space",
        },
        mistake: {
          ar: "وضعت مسافة داخل العلامة فلم يعرفها المتصفح وعرضها كنص عادي.",
          en: "You put a space inside the marker, so the browser did not recognize it and showed it as plain text.",
        },
        fix: {
          ar: "اكتب الوسم كما هو في الدرس تمامًا، بلا مسافات داخل القوسين.",
          en: "Write the tag exactly as in the lesson, with no spaces inside the brackets.",
        },
      },
      {
        title: {
          ar: "توقع أن تظهر الوسوم للزائر",
          en: "Expecting tags to show to visitors",
        },
        mistake: {
          ar: "بحثت عن الوسوم في المعاينة فلم تجدها وظننت أن شيئًا لم يعمل.",
          en: "You looked for the tags in the preview, did not find them, and thought something failed.",
        },
        fix: {
          ar: "الوسوم تعليمات بناء لا تظهر؛ الذي يظهر هو المحتوى بينها فقط.",
          en: "Tags are building instructions and never show; only the content between them appears.",
        },
      },
    ],
    microCheck: {
      question: {
        ar: "في السطر التالي، ما المحتوى الذي يراه الزائر؟ `<p>مرحبًا</p>`",
        en: "In this line, what content does the visitor see? `<p>مرحبًا</p>`",
      },
      options: {
        ar: ["كلمة مرحبًا فقط", "السطر كله بوسميه", "لا شيء حتى نضيف ألوانًا"],
        en: [
          "Only the word مرحبًا",
          "The whole line with its tags",
          "Nothing until we add colors",
        ],
      },
      answer: 0,
      hint: {
        ar: "الوسمان تعليمات بناء، والمحتوى بينهما هو الظاهر.",
        en: "The tags are building instructions; the content between them is what shows.",
      },
      explanation: {
        ar: "يرى الزائر النص بين وسمي الفتح والإغلاق فقط.",
        en: "The visitor sees only the text between the opening and closing tags.",
      },
    },
    takeaways: {
      ar: [
        "العنصر وسم فتح ومحتوى ووسم إغلاق.",
        "الوسوم لا تظهر، والمحتوى يظهر.",
        "غيّر شيئًا واحدًا ولاحظ المعاينة.",
      ],
      en: [
        "An element is an opening tag, content, and a closing tag.",
        "Tags never show; content does.",
        "Change one thing and watch the preview.",
      ],
    },
    glossary: [
      {
        term: "element",
        termAr: "العنصر",
        definition: {
          ar: "وسم فتح ومحتوى ووسم إغلاق معًا.",
          en: "An opening tag, content, and a closing tag together.",
        },
      },
      {
        term: "tag",
        termAr: "الوسم",
        definition: {
          ar: "علامة بين قوسين تخبر المتصفح بنوع المحتوى.",
          en: "A marker in brackets telling the browser the content kind.",
        },
      },
      {
        term: "heading",
        termAr: "العنوان",
        definition: {
          ar: "نص كبير يقدّم قسمًا من الصفحة.",
          en: "Big text introducing a page section.",
        },
      },
    ],
    playgroundCode:
      "<h1>أهلًا بك في أكاديمية سند</h1>\n<p>هذه أول صفحة أكتبها بنفسي.</p>",
    quiz: [
      {
        questionAr: "ما الذي يميز وسم الإغلاق؟",
        questionEn: "What distinguishes a closing tag?",
        optionsAr: ["شرطة مائلة قبل الاسم", "حرف أكبر", "نقطة في النهاية"],
        optionsEn: [
          "A slash before the name",
          "A bigger letter",
          "A dot at the end",
        ],
        answer: 0,
        explanationAr: "الشرطة المائلة تعني انتهاء العنصر.",
        explanationEn: "The slash means the element ends.",
      },
      {
        questionAr: "لماذا تبدأ كل فقرة سطرًا جديدًا؟",
        questionEn: "Why does each paragraph start a new line?",
        optionsAr: [
          "لأن الفقرة عنصر كتلي يأخذ سطرًا كاملًا",
          "لأن النص طويل",
          "لأن المعاينة ضيقة",
        ],
        optionsEn: [
          "Because a paragraph is a block element taking a full line",
          "Because the text is long",
          "Because the preview is narrow",
        ],
        answer: 0,
        explanationAr: "الفقرات تتكدس عموديًا بطبيعتها.",
        explanationEn: "Paragraphs stack vertically by nature.",
      },
    ],
  },
  {
    slug: "html-document-structure-first-steps",
    title: {
      ar: "هيكل الصفحة الكامل بهدوء: رأس وجسم",
      en: "The complete page frame, calmly: head and body",
    },
    description: {
      ar: "نضع عنوانك وفقرتك داخل هيكل صفحة كامل: سطر يعرّف نوع المستند، وقسم معلومات خفي، وقسم يراه الزائر، مع لغة عربية واتجاه صحيح.",
      en: "We place your heading and paragraph inside a complete page frame: a line naming the document type, a hidden information section, and a section visitors see, with Arabic language and correct direction.",
    },
    duration: "18 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax",
    objectives: {
      ar: [
        "كتابة هيكل مستند كامل من الذاكرة.",
        "التمييز بين قسم المعلومات وقسم العرض.",
        "ضبط لغة الصفحة واتجاهها للعربية.",
      ],
      en: [
        "Write a complete document frame from memory.",
        "Tell the information section from the display section.",
        "Set the page language and direction for Arabic.",
      ],
    },
    sections: [
      {
        title: {
          ar: "ظرف الرسالة وعنوانها من الخارج",
          en: "The envelope and its address on the outside",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "تخيّل أنك ترسل رسالة ورقية. على الظرف من الخارج تكتب اسم المستلم وعنوانه، وداخل الظرف تضع الرسالة نفسها. ساعي البريد يقرأ الظرف ولا يفتح الرسالة، والقارئ يقرأ الرسالة ولا يحتاج الظرف بعد وصولها. لكل جزء قارئ مختلف ووظيفة مختلفة.",
            "صفحتك كذلك: جزء خارجي يقرأه المتصفح ومحركات البحث فيه عنوان الصفحة ولغتها، وجزء داخلي يقرأه الزائر فيه عناوينك وفقراتك. اليوم نرتب الجزأين بهدوء، وسترى أن الهيكل الكامل أقصر مما تظن.",
          ],
          en: [
            "Imagine sending a paper letter. On the envelope outside you write the recipient's name and address, and inside you put the letter itself. The mail carrier reads the envelope and never opens the letter, and the reader reads the letter and no longer needs the envelope. Each part has a different reader and a different job.",
            "Your page is the same: an outer part the browser and search engines read, holding the page title and language, and an inner part visitors read, holding your headings and paragraphs. Today we arrange both parts calmly, and you will see the complete frame is shorter than you think.",
          ],
        },
      },
      {
        title: {
          ar: "أول نتيجة خلال ستين ثانية",
          en: "Your first result within sixty seconds",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "انسخ الهيكل التالي في محرر الأكاديمية ولاحظ المعاينة وتبويب الصفحة. العنوان والفقرة ظاهران كما قبل، لكن الصفحة الآن كاملة البنية: تعرف لغتها واتجاهها وعنوان تبويبها. لم يتغير ما يراه الزائر، وتغيّر كل ما يفهمه المتصفح.",
          ],
          en: [
            "Copy the frame below into the academy editor and watch the preview and the page tab. The heading and paragraph show as before, but the page is now completely structured: it knows its language, direction, and tab title. What visitors see did not change; everything the browser understands did.",
          ],
        },
        code: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n  <title>صفحتي الأولى</title>\n</head>\n<body>\n  <h1>أهلًا بك في أكاديمية سند</h1>\n  <p>هذه أول صفحة كاملة أكتبها بنفسي.</p>\n</body>\n</html>',
        expectedOutput:
          "صفحتي الأولى (عنوان التبويب)\nأهلًا بك في أكاديمية سند (عنوان كبير)\nهذه أول صفحة كاملة أكتبها بنفسي.",
        codeExplanation: {
          ar: "العنوان في التبويب من قسم المعلومات، والعنوان الكبير والفقرة من قسم العرض.",
          en: "The tab title comes from the information section; the big heading and paragraph come from the display section.",
        },
      },
      {
        title: {
          ar: "نقرأ الهيكل سطرًا سطرًا",
          en: "Reading the frame line by line",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "السطر الأول إعلان قصير يقول للمتصفح: هذا مستند حديث، عامله بقواعد اليوم لا بقواعد الأمس. والسطر الثاني يفتح الصفحة كلها ويخبر المتصفح أن لغتها العربية وأن اتجاهها من اليمين إلى اليسار، فتترتب النصوص والعناصر كما يليق بقارئ عربي. ثم يأتي قسم المعلومات وفيه عنوان التبويب، وهو ما يظهر في تبويب المتصفح ونتائج البحث لا داخل الصفحة.",
            "بعد إغلاق قسم المعلومات يفتح قسم العرض، وفيه كل ما يراه الزائر: عنوانك وفقرتك وكل ما ستضيفه لاحقًا من صور وروابط. ثم تُغلق الأقسام بالترتيب العكسي لفتحها، كصناديق داخل صناديق. مصطلحاتك ثلاثة: المستند وهو الملف كله، وقسم المعلومات، وقسم العرض.",
          ],
          en: [
            "The first line is a short declaration telling the browser: this is a modern document, treat it by today's rules, not yesterday's. The second line opens the whole page and tells the browser its language is Arabic and its direction right-to-left, so text and elements arrange as an Arabic reader expects. Then comes the information section holding the tab title, shown in the browser tab and search results, not inside the page.",
            "After the information section closes, the display section opens, holding everything visitors see: your heading, paragraph, and all you will add later of images and links. Then sections close in reverse order of opening, like boxes inside boxes. Your three terms: the document is the whole file, the information section, and the display section.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: غيّر عنوان التبويب",
          en: "Try it yourself: change the tab title",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "غيّر عنوان التبويب إلى اسم مشروعك، ولاحظ أن المعاينة لا تتغير لكن عنوان التبويب يتغير. هذا دليلك العملي على أن قسم المعلومات لا يُعرض داخل الصفحة. ثم غيّر اتجاه الصفحة مؤقتًا إلى اليسار ولاحظ انقلاب الترتيب، ثم أعده يمينًا كما كان.",
            "اكتب الهيكل مرة من ذاكرتك في ملف جديد دون النظر، وقارن. إن نسيت سطرًا فهذا طبيعي في أول مرات؛ الهيكل يُحفظ بالممارسة لا بالحفظ النظري. الدرس التالي عن السمات التي تمنح العناصر معلومات إضافية، ودرس البيانات الوصفية بعدها يعمّق قسم المعلومات.",
          ],
          en: [
            "Change the tab title to your project's name and notice the preview does not change but the tab title does. That is your practical proof that the information section is not displayed inside the page. Then temporarily switch the page direction to left and notice the order flip, then restore it to right as it was.",
            "Write the frame once from memory in a new file without looking, and compare. Forgetting a line is normal the first times; the frame is learned by practice, not by theoretical memorization. The next lesson covers attributes that give elements extra information, and the metadata lesson after it deepens the information section.",
          ],
        },
      },
    ],
    exercise: {
      ar: "اكتب هيكلًا كاملًا من ذاكرتك: عنوان تبويب باسمك، وعنوان كبير، وفقرتان.",
      en: "Write a complete frame from memory: a tab title with your name, a big heading, and two paragraphs.",
    },
    exercises: [
      {
        title: {
          ar: "هيكل من الذاكرة",
          en: "A frame from memory",
        },
        prompt: {
          ar: "مستند كامل بلغة عربية واتجاه يمين، فيه عنوان تبويب وعنوان وفقرتان.",
          en: "A complete document in Arabic, right-to-left, with a tab title, heading, and two paragraphs.",
        },
        hint: {
          ar: "ابدأ بسطر الإعلان، ثم الصفحة، ثم المعلومات، ثم العرض، وأغلق بالعكس.",
          en: "Start with the declaration line, then the page, information, display, and close in reverse.",
        },
        solution: {
          language: "html",
          code: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n  <title>صفحة سارة</title>\n</head>\n<body>\n  <h1>أنا سارة</h1>\n  <p>هدفي أن أبني موقعي الأول.</p>\n  <p>أتعلم خطوة خطوة كل يوم.</p>\n</body>\n</html>',
          explanation: {
            ar: "هيكل كامل صحيح الترتيب من الإعلان إلى آخر إغلاق.",
            en: "A complete frame in correct order from declaration to final closing.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "وضع المحتوى داخل قسم المعلومات",
          en: "Putting content in the information section",
        },
        mistake: {
          ar: "وضعت فقرة داخل قسم المعلومات فاختفت من المعاينة، لأن ذلك القسم لا يُعرض.",
          en: "You put a paragraph in the information section and it vanished from preview, because that section is not displayed.",
        },
        fix: {
          ar: "كل ما يراه الزائر داخل قسم العرض، وقسم المعلومات للعنوان والبيانات فقط.",
          en: "Everything visitors see goes in the display section; the information section is for title and data only.",
        },
      },
      {
        title: {
          ar: "نسيان لغة الصفحة واتجاهها",
          en: "Forgetting page language and direction",
        },
        mistake: {
          ar: "بلا لغة واتجاه قد تترتب العربية بغرابة وتقرأها أدوات المساعدة بلغة خاطئة.",
          en: "Without language and direction, Arabic may arrange strangely and assistive tools may read it in the wrong language.",
        },
        fix: {
          ar: "اكتب اللغة والاتجاه في سطر فتح الصفحة دائمًا للصفحات العربية.",
          en: "Always write language and direction in the page opening line for Arabic pages.",
        },
      },
      {
        title: {
          ar: "إغلاق الأقسام بترتيب خاطئ",
          en: "Closing sections in the wrong order",
        },
        mistake: {
          ar: "أغلقت الصفحة قبل قسم العرض، فاختلطت الصناديق المتداخلة على المتصفح.",
          en: "You closed the page before the display section, tangling the nested boxes for the browser.",
        },
        fix: {
          ar: "أغلق بترتيب عكسي للفتح: آخر ما فُتح أول ما يُغلق.",
          en: "Close in reverse order of opening: last opened, first closed.",
        },
      },
    ],
    microCheck: {
      question: {
        ar: "أين يظهر عنوان التبويب؟",
        en: "Where does the tab title appear?",
      },
      options: {
        ar: [
          "في تبويب المتصفح ونتائج البحث",
          "كعنوان كبير داخل الصفحة",
          "أسفل الفقرة الأخيرة",
        ],
        en: [
          "In the browser tab and search results",
          "As a big heading inside the page",
          "Under the last paragraph",
        ],
      },
      answer: 0,
      hint: {
        ar: "عنوان التبويب في قسم المعلومات، وقسم المعلومات لا يُعرض داخل الصفحة.",
        en: "The tab title is in the information section, which is not displayed inside the page.",
      },
      explanation: {
        ar: "عنوان التبويب من قسم المعلومات، فيظهر في التبويب والبحث لا في متن الصفحة.",
        en: "The tab title comes from the information section, so it shows in the tab and search, not in the page body.",
      },
    },
    takeaways: {
      ar: [
        "الإعلان أول سطر، ثم الصفحة بلغتها واتجاهها.",
        "المعلومات للتبويب، والعرض للزائر.",
        "الإغلاق بترتيب عكسي للفتح.",
      ],
      en: [
        "Declaration first, then the page with language and direction.",
        "Information for the tab, display for visitors.",
        "Close in reverse order of opening.",
      ],
    },
    glossary: [
      {
        term: "document",
        termAr: "المستند",
        definition: {
          ar: "ملف الصفحة كله من أول سطر لآخره.",
          en: "The whole page file from first line to last.",
        },
      },
      {
        term: "head",
        termAr: "قسم المعلومات",
        definition: {
          ar: "جزء خفي فيه عنوان التبويب وبيانات الصفحة.",
          en: "A hidden part holding the tab title and page data.",
        },
      },
      {
        term: "body",
        termAr: "قسم العرض",
        definition: {
          ar: "جزء ظاهر فيه كل ما يراه الزائر.",
          en: "The visible part holding everything visitors see.",
        },
      },
    ],
    playgroundCode:
      '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n  <title>صفحتي الأولى</title>\n</head>\n<body>\n  <h1>أهلًا بك في أكاديمية سند</h1>\n  <p>هذه أول صفحة كاملة أكتبها بنفسي.</p>\n</body>\n</html>',
    quiz: [
      {
        questionAr: "ما وظيفة سطر الإعلان الأول؟",
        questionEn: "What is the first declaration line for?",
        optionsAr: [
          "إخبار المتصفح أن المستند حديث",
          "عرض عنوان كبير",
          "تلوين الصفحة",
        ],
        optionsEn: [
          "Telling the browser the document is modern",
          "Showing a big heading",
          "Coloring the page",
        ],
        answer: 0,
        explanationAr: "به يعامل المتصفح الصفحة بقواعد اليوم.",
        explanationEn: "With it the browser treats the page by today's rules.",
      },
      {
        questionAr: "أين تضع صورة يراها الزائر؟",
        questionEn: "Where do you put an image visitors see?",
        optionsAr: ["داخل قسم العرض", "داخل قسم المعلومات", "قبل سطر الإعلان"],
        optionsEn: [
          "Inside the display section",
          "Inside the information section",
          "Before the declaration line",
        ],
        answer: 0,
        explanationAr: "كل ما يُرى مكانه قسم العرض.",
        explanationEn: "Everything seen belongs in the display section.",
      },
    ],
  },
  {
    slug: "html-attributes-first-steps",
    title: {
      ar: "سمات تمنح العنصر معلومات إضافية",
      en: "Attributes that give an element extra information",
    },
    description: {
      ar: "نتعرف كيف تضيف للعنصر معلومات إضافية داخل وسم فتحه: رابط يذهب بمكان، وصنف يجمع عناصر، ومعرّف يميز عنصرًا واحدًا.",
      en: "We learn how to add extra information to an element inside its opening tag: a link that goes somewhere, a class that groups elements, and an identifier for one element.",
    },
    duration: "18 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax",
    objectives: {
      ar: [
        "كتابة سمة بقيمتها داخل وسم الفتح.",
        "إنشاء رابط يعمل بعنوان وجهته.",
        "التمييز بين الصنف المتكرر والمعرّف الوحيد.",
      ],
      en: [
        "Write an attribute with its value inside an opening tag.",
        "Create a working link with its destination address.",
        "Tell a repeated class from a unique identifier.",
      ],
    },
    sections: [
      {
        title: {
          ar: "ملصق إضافي على صندوق معروف",
          en: "An extra label on a known box",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "تخيّل صندوقًا تعرف نوعه من شكله، لكنك تحتاج معلومة إضافية عنه: إلى أين يذهب؟ ما لونه؟ لأي مجموعة ينتمي؟ تلصق عليه بطاقة صغيرة فيها المعلومة، فيقرأها عامل التوصيل ويتصرف على أساسها، دون أن يتغير شكل الصندوق نفسه.",
            "عناصر صفحتك كذلك: العنوان عنوان، والرابط رابط، لكن الرابط يحتاج معلومة إضافية هي وجهته، والفقرة قد تحتاج بطاقة تقول إنها من مجموعة المقدمات. هذه البطاقات الصغيرة داخل وسم الفتح هي درس اليوم، وهي سرّ قوة الصفحات الحقيقية.",
          ],
          en: [
            "Imagine a box whose kind you know from its shape, but you need extra information about it: where is it going? What color is it? Which group does it belong to? You stick a small card on it with the information, and the delivery worker reads it and acts on it, without the box's shape changing.",
            "Your page elements are the same: a heading is a heading and a link is a link, but a link needs extra information, its destination, and a paragraph may need a card saying it belongs to the introductions group. These small cards inside the opening tag are today's lesson, and they are the secret power of real pages.",
          ],
        },
      },
      {
        title: {
          ar: "أول نتيجة خلال ستين ثانية",
          en: "Your first result within sixty seconds",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "انسخ الأسطر التالية في محرر الأكاديمية ولاحظ المعاينة: فقرتان متشابهتان تحملان البطاقة نفسها، وداخل إحداهما رابط قابل للنقر يذهب إلى عنوان البداية أسفل الصفحة. انقر الرابط ولاحظ أن الصفحة تقفز إلى العنوان المقصود.",
          ],
          en: [
            "Copy the lines below into the academy editor and watch the preview: two similar paragraphs carrying the same card, and inside one a clickable link going to the start heading below. Click the link and notice the page jumps to the intended heading.",
          ],
        },
        code: '<!-- فقرة تحمل بطاقة مجموعة المقدمات -->\n<p class="intro">أهلًا بك في أكاديمية سند</p>\n<!-- فقرة ثانية بالبطاقة نفسها وفيها رابط -->\n<p class="intro">تعلّم <a href="#start">من هنا</a> خطوة خطوة</p>\n<!-- عنوان وحيد يصل إليه الرابط -->\n<h2 id="start">البداية</h2>',
        expectedOutput:
          "أهلًا بك في أكاديمية سند\nتعلّم من هنا خطوة خطوة (رابط)\nالبداية (عنوان)",
        codeExplanation: {
          ar: "الرابط قفز إلى العنوان الوحيد، والفقرتان تشتركان في بطاقة المجموعة نفسها.",
          en: "The link jumped to the unique heading, and both paragraphs share the same group card.",
        },
      },
      {
        title: {
          ar: "نقرأ البطاقات سطرًا سطرًا",
          en: "Reading the cards line by line",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "كل بطاقة لها اسم وقيمة بين علامتي تنصيص، وتُكتب داخل وسم الفتح بعد اسم العنصر بمسافة واحدة. بطاقة المجموعة في الفقرتين قيمتها واحدة، فهي تصنّف عناصر كثيرة معًا لتنسيقها لاحقًا دفعة واحدة. أما بطاقة الوجهة في الرابط فقيمتها عنوان المكان المقصود، وبدونها يكون الرابط نصًا لا يذهب إلى أي مكان.",
            "وبطاقة المعرّف في العنوان الأخير تسمّي عنصرًا واحدًا فريدًا في الصفحة كلها، ولهذا وصل إليه الرابط بدقة. القاعدة العملية: بطاقة المجموعة تتكرر بحرية، وبطاقة المعرّف لا تتكرر أبدًا في الصفحة نفسها. مصطلحاتك ثلاثة: السمة وهي البطاقة، وقيمتها، والرابط الذي ينقلك.",
          ],
          en: [
            "Each card has a name and a value in quotation marks, written inside the opening tag after the element name with one space. The group card on both paragraphs has the same value, classifying many elements together to style them later at once. The destination card on the link holds the intended place's address, and without it the link is text going nowhere.",
            "The identifier card on the last heading names one unique element in the whole page, which is why the link reached it precisely. The practical rule: the group card repeats freely, and the identifier card never repeats on the same page. Your three terms: the attribute is the card, its value, and the link that takes you.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: رابط إلى موقعك المفضل",
          en: "Try it yourself: a link to your favorite site",
        },
        body: {
          ar: "خطوة صغيرة واضحة.",
          en: "One small clear step.",
        },
        paragraphs: {
          ar: [
            "غيّر وجهة الرابط إلى عنوان موقع تحبه، وغيّر نصه إلى اسم الموقع، ثم انقر في المعاينة وتأكد أنك وصلت. تغيير واحد في كل مرة: الوجهة أولًا، ثم النص. ولاحظ أن نص الرابط ما يراه الزائر، أما الوجهة فبطاقة خفية تقرأها الآلة.",
            "أضف بطاقة مجموعة جديدة لفقرة ثالثة بقيمة مختلفة، وتخيّل أن دروس التنسيق القادمة ستلوّن كل مجموعة بلونها. درس الروابط في هذه الوحدة يعمّق الوجهات وأمنها، ودرس الغوص العميق في نهاية الوحدة يشرح كيف يبني المتصفح شجرته الداخلية من عناصر وسمانك.",
          ],
          en: [
            "Change the link's destination to a site you love, change its text to the site's name, then click in the preview and confirm you arrived. One change at a time: destination first, then text. Notice the link text is what visitors see, while the destination is a hidden card the machine reads.",
            "Add a new group card to a third paragraph with a different value, and imagine coming styling lessons coloring each group its own color. The links lesson in this unit deepens destinations and their safety, and the deep-dive lesson at the unit's end explains how the browser builds its internal tree from your elements and tags.",
          ],
        },
      },
    ],
    exercise: {
      ar: "اصنع فقرتين ببطاقة مجموعة واحدة، ورابطًا إلى موقعك المفضل، وعنوانًا بمعرّف وحيد.",
      en: "Make two paragraphs with one group card, a link to your favorite site, and a heading with a unique identifier.",
    },
    exercises: [
      {
        title: {
          ar: "بطاقاتك الأولى",
          en: "Your first cards",
        },
        prompt: {
          ar: "فقرتان بالمجموعة نفسها، ورابط خارجي، وعنوان بمعرّف وحيد.",
          en: "Two paragraphs in the same group, an external link, and a heading with a unique identifier.",
        },
        hint: {
          ar: "البطاقة داخل وسم الفتح: اسم، ثم تساوي، ثم قيمة بين تنصيص.",
          en: "The card goes inside the opening tag: name, equals, then a quoted value.",
        },
        solution: {
          language: "html",
          code: '<p class="intro">أنا سارة وأتعلم بناء الصفحات.</p>\n<p class="intro">موقعي المفضل <a href="https://example.com">من هنا</a></p>\n<h2 id="goal">هدفي</h2>',
          explanation: {
            ar: "مجموعة واحدة لفقرتين، ورابط يعمل، ومعرّف وحيد للعنوان.",
            en: "One group for two paragraphs, a working link, and a unique identifier for the heading.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "تكرار المعرّف الوحيد",
          en: "Repeating the unique identifier",
        },
        mistake: {
          ar: "سمّيت عنصرين بالمعرّف نفسه، فاحتار الرابط أيهما يقصد وقفز لغير مقصودك.",
          en: "You named two elements with the same identifier, so the link was confused about which you meant and jumped wrongly.",
        },
        fix: {
          ar: "المعرّف لعنصر واحد فقط في الصفحة؛ وللمجموعات استخدم بطاقة الصنف.",
          en: "An identifier is for one element only per page; for groups use the class card.",
        },
      },
      {
        title: {
          ar: "نسيان علامتي تنصيص القيمة",
          en: "Forgetting quotes around the value",
        },
        mistake: {
          ar: "كتبت قيمة البطاقة بلا تنصيص فاختلطت على المتصفح حدودها خاصة مع المسافات.",
          en: "You wrote the card value without quotes, so its boundaries confused the browser, especially with spaces.",
        },
        fix: {
          ar: "قيمة كل سمة بين علامتي تنصيص دائمًا، مهما بدت بسيطة.",
          en: "Every attribute value goes in quotation marks, however simple it looks.",
        },
      },
      {
        title: {
          ar: "وضع السمة في وسم الإغلاق",
          en: "Putting the attribute in the closing tag",
        },
        mistake: {
          ar: "وضعت البطاقة في وسم الإغلاق فتجاهلها المتصفح كأنها غير موجودة.",
          en: "You put the card in the closing tag, so the browser ignored it as if it did not exist.",
        },
        fix: {
          ar: "السمات داخل وسم الفتح فقط، بعد اسم العنصر مباشرة.",
          en: "Attributes go inside the opening tag only, right after the element name.",
        },
      },
    ],
    microCheck: {
      question: {
        ar: "أي بطاقة تختار لتلوين خمس فقرات معًا لاحقًا؟",
        en: "Which card do you choose to color five paragraphs together later?",
      },
      options: {
        ar: [
          "بطاقة المجموعة بقيمة واحدة على الخمس",
          "بطاقة المعرّف نفسها على الخمس",
          "لا بطاقة، ألوّن كل واحدة وحدها",
        ],
        en: [
          "The group card with one value on all five",
          "The same identifier card on all five",
          "No card; color each one alone",
        ],
      },
      answer: 0,
      hint: {
        ar: "المجموعة تتكرر بحرية، والمعرّف لعنصر واحد فقط.",
        en: "The group repeats freely; the identifier is for one element only.",
      },
      explanation: {
        ar: "بطاقة المجموعة تصنّف عناصر كثيرة معًا، فتُنسَّق دفعة واحدة.",
        en: "The group card classifies many elements together, so they are styled at once.",
      },
    },
    takeaways: {
      ar: [
        "السمة بطاقة داخل وسم الفتح بقيمة بين تنصيص.",
        "الصنف للمجموعة والمعرّف للواحد الفريد.",
        "وجهة الرابط بطاقة خفية ونصه ظاهر.",
      ],
      en: [
        "An attribute is a card in the opening tag with a quoted value.",
        "Class for the group, identifier for the unique one.",
        "A link's destination is hidden; its text shows.",
      ],
    },
    glossary: [
      {
        term: "attribute",
        termAr: "السمة",
        definition: {
          ar: "معلومة إضافية داخل وسم الفتح.",
          en: "Extra information inside the opening tag.",
        },
      },
      {
        term: "class",
        termAr: "الصنف",
        definition: {
          ar: "بطاقة مجموعة تتكرر على عناصر كثيرة.",
          en: "A group card repeated on many elements.",
        },
      },
      {
        term: "id",
        termAr: "المعرّف",
        definition: {
          ar: "بطاقة اسم فريد لعنصر واحد في الصفحة.",
          en: "A unique name card for one element on the page.",
        },
      },
    ],
    playgroundCode:
      '<p class="intro">أهلًا بك في أكاديمية سند</p>\n<p class="intro">تعلّم <a href="#start">من هنا</a> خطوة خطوة</p>\n<h2 id="start">البداية</h2>',
    quiz: [
      {
        questionAr: "أين تُكتب السمة؟",
        questionEn: "Where is an attribute written?",
        optionsAr: [
          "داخل وسم الفتح بعد اسم العنصر",
          "داخل وسم الإغلاق",
          "بعد نهاية العنصر",
        ],
        optionsEn: [
          "Inside the opening tag after the element name",
          "Inside the closing tag",
          "After the element ends",
        ],
        answer: 0,
        explanationAr: "البطاقة تلصق عند الفتح لا عند الإغلاق.",
        explanationEn: "The card sticks at opening, not closing.",
      },
      {
        questionAr: "لماذا لا يتكرر المعرّف؟",
        questionEn: "Why must an identifier not repeat?",
        optionsAr: [
          "لأنه يسمّي عنصرًا واحدًا بعينه",
          "لأنه طويل",
          "لأنه يلوّن العنصر",
        ],
        optionsEn: [
          "Because it names one specific element",
          "Because it is long",
          "Because it colors the element",
        ],
        answer: 0,
        explanationAr: "التكرار يجعل الوصول إليه غامضًا.",
        explanationEn: "Repetition makes reaching it ambiguous.",
      },
    ],
  },
];
