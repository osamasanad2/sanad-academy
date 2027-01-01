/**
 * بداية لطيفة مقسّمة من الدرس الأول الضخم القديم
 * (relational-model-and-sqlite): ثلاثة دروس قصيرة بقالب خطاف،
 * أول نتيجة، شرح سطر بسطر، جرّب بيدك، أخطاء شائعة، تحقق سريع.
 * الدرس العميق الأصلي لم يُحذف؛ انتقل إلى نهاية الوحدة باسم
 * relational-model-and-sqlite-deep-dive.
 */
import type { CourseLesson } from "@/data/course-types";

export const sqlBeginnerStartLessons: CourseLesson[] = [
  {
    slug: "relational-model-and-sqlite",
    titleAr: "اسأل جدول المنتجات سؤالًا حقيقيًا",
    titleEn: "Ask the products table a real question",
    summaryAr:
      "درس قصير ودافئ: استعلام واحد في محرر الأكاديمية يعرض منتجات متجر حقيقي فورًا، ثم تفهم كل كلمة فيه وتغيّر سؤالك بنفسك.",
    summaryEn:
      "A short, warm lesson: one query in the academy editor shows a real store's products at once; then you understand each word and change your question yourself.",
    duration: "15 دقيقة",
    source: "https://www.sqlite.org/lang_createtable.html",
    objectivesAr: [
      "تشغيل أول استعلام ورؤية نتيجته فورًا.",
      "تمييز ما تختاره ممن تسأله.",
      "تغيير الأعمدة المطلوبة وإعادة التشغيل.",
    ],
    objectivesEn: [
      "Run your first query and see its result immediately.",
      "Tell what you choose from whom you ask.",
      "Change the requested columns and run again.",
    ],
    explanationAr: [
      "خلف كل متجر تتصفحه جداول منظمة تحفظ المنتجات والعملاء والطلبات. اليوم تسأل أحد هذه الجداول سؤالك الأول وترى جوابه.",
    ],
    explanationEn: [
      "Behind every store you browse are organized tables keeping products, customers, and orders. Today you ask one of these tables your first question and see its answer.",
    ],
    sections: [
      {
        title: {
          ar: "أمين مكتبة يعرف كل رف",
          en: "A librarian who knows every shelf",
        },
        paragraphs: {
          ar: [
            "تخيّل مكتبة ضخمة فيها أمين يعرف مكان كل كتاب. أنت لا تتجول بين الرفوف بنفسك ولا تحفظ أرقامها؛ تقف عند المكتب وتقول: أريد أسماء كتب الطبخ وأسعارها. يذهب الأمين ويعود بالقائمة مرتبة كما طلبت. عملك أن تصف ما تريد بدقة، وعمله أن يعرف الطريق.",
            "جداول البيانات مكتبة من هذا النوع، ولغة الأسئلة فيها هي ما نتعلمه اليوم. لا تكتب خطوات البحث ولا تتجول بين الصفوف؛ تصف النتيجة التي تريدها، ويتولى المحرك الباقي. سؤال واحد قصير، وجواب تراه بعينك فورًا.",
          ],
          en: [
            "Imagine a huge library with a librarian who knows every book's place. You do not wander the shelves yourself or memorize their numbers; you stand at the desk and say: I want the names of cookbooks and their prices. The librarian goes and returns with the list arranged as you asked. Your job is to describe what you want precisely; his job is to know the way.",
            "Data tables are a library of this kind, and the language of questions in it is what we learn today. You do not write search steps or wander between rows; you describe the result you want, and the engine handles the rest. One short question, and an answer you see with your own eyes at once.",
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
            "انسخ الاستعلام التالي في محرر الأكاديمية أسفل الدرس واضغط التشغيل. قاعدة متجر تعليمية جاهزة تنتظرك هناك بمنتجات حقيقية. سترى جدولًا صغيرًا فيه اسم كل منتج وسعره. هذا جواب أمين المكتبة عن سؤالك الأول.",
          ],
          en: [
            "Copy the query below into the academy editor under this lesson and press run. A ready teaching store database awaits you there with real products. You will see a small table with each product's name and price. That is the librarian's answer to your first question.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- اختر اسم كل منتج وسعره\nSELECT name, price\nFROM products;",
          expectedOutput:
            "name                | price\n--------------------+------\nPython Book         | 39.0\nSQL Book            | 45.0\nMechanical Keyboard | 89.0\nMouse               | 25.0\nDesk Lamp           | 27.5",
          explanation: {
            ar: "خمسة منتجات ظهرت بأسمائها وأسعارها، وهي كل ما في جدول المنتجات.",
            en: "Five products appeared with names and prices, everything in the products table.",
          },
        },
      },
      {
        title: {
          ar: "نقرأ الاستعلام كلمة كلمة",
          en: "Reading the query word by word",
        },
        paragraphs: {
          ar: [
            "الاستعلام جملة من جزأين. الجزء الأول كلمة تعني اختر، وبعدها قائمة ما تريد رؤيته: اسم المنتج وسعره، تفصل بينهما فاصلة. والجزء الثاني كلمة تعني من، وبعدها اسم الجدول الذي تسأله: جدول المنتجات. والفاصلة المنقوطة في النهاية نقطة نهاية الجملة، تقول للمحرك إن سؤالك اكتمل.",
            "لاحظ أنك لم تخبر المحرك كيف يبحث ولا بأي ترتيب يقرأ الصفوف؛ وصفت النتيجة فقط. هذه روح اللغة كلها: ماذا تريد، لا كيف يصل إليه. مصطلحاتك ثلاثة: الاستعلام وهو سؤالك، والعمود وهو صفة مثل الاسم والسعر، والجدول وهو مجموعة الصفوف التي تسألها.",
          ],
          en: [
            "The query is a sentence of two parts. The first part is a word meaning choose, followed by the list of what you want to see: the product name and its price, separated by a comma. The second part is a word meaning from, followed by the name of the table you ask: the products table. The semicolon at the end is the sentence's full stop, telling the engine your question is complete.",
            "Notice you never told the engine how to search or in what order to read rows; you described only the result. That is the spirit of the whole language: what you want, not how to reach it. Your three terms: a query is your question, a column is an attribute like name and price, and a table is the set of rows you ask.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: اسأل عن أعمدة أخرى",
          en: "Try it yourself: ask for other columns",
        },
        paragraphs: {
          ar: [
            "غيّر قائمة الأعمدة: اطلب الاسم وحده مرة، ثم الاسم والسعر وكمية المخزون مرة أخرى، وشغّل بعد كل تغيير. تغيير واحد في كل مرة عادة المحترفين، حتى ترى أثر كل عمود تضيفه أو تحذفه في شكل الجواب.",
            "وإن ظهرت رسالة خطأ في أول محاولاتك فاقرأها بهدوء ولا تخف؛ فهي غالبًا تسمّي الاسم الذي لم يجده المحرك، جدولًا كان أو عمودًا، فتصحح حرفًا واحدًا ويعمل سؤالك. كل من سأل قبلك أخطأ في اسم مرة على الأقل، والرسالة صديقة تختصر عليك التخمين.",
            "جرّب أيضًا سؤال جدول العملاء عن أسمائهم ومدنهم، ولاحظ أن الجملة نفسها تعمل على جدول آخر بتغيير اسم الجدول والأعمدة فقط. الدرس التالي يرسم خريطة الجداول والصفوف والمفاتيح، ودرس الغوص العميق نهاية الوحدة يبني قاعدة المتجر كاملة.",
          ],
          en: [
            "Change the column list: ask for the name alone once, then name, price, and stock quantity, running after each change. One change at a time is the professional habit, so you see the effect of each column you add or remove on the answer's shape.",
            "If an error message appears in your first tries, read it calmly and do not panic; it usually names what the engine could not find, table or column, so you fix one letter and your question works. Everyone who asked before you mistyped a name at least once, and the message is a friend saving you from guessing.",
            "Also ask the customers table for their names and cities, and notice the same sentence works on another table by changing only the table name and columns. The next lesson maps tables, rows, and keys, and the deep-dive lesson at the unit's end builds the complete store database.",
          ],
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "سؤالك الثاني",
          en: "Your second question",
        },
        prompt: {
          ar: "اعرض أسماء العملاء ومدنهم من جدول العملاء.",
          en: "Show customer names and cities from the customers table.",
        },
        hint: {
          ar: "الهيكل نفسه: اختر عمودين من جدول، وغيّر الأسماء فقط.",
          en: "Same structure: choose two columns from a table, changing only the names.",
        },
        solution: {
          language: "sql",
          code: "SELECT name, city\nFROM customers;",
          explanation: {
            ar: "أربعة عملاء بأسمائهم ومدنهم، وأحدهم مدينته فارغة وستتعرف قصتها لاحقًا.",
            en: "Four customers with names and cities; one's city is empty, and you will learn its story later.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "خطأ في اسم الجدول",
          en: "A mistake in the table name",
        },
        mistake: {
          ar: "كتبت اسم الجدول مفردًا وهو جمع، فقال المحرك إن لا جدول بهذا الاسم.",
          en: "You wrote the table name singular while it is plural, so the engine said no table has that name.",
        },
        fix: {
          ar: "اقرأ رسالة الخطأ: فهي تسمّي الاسم غير الموجود، وطابقه مع أسماء جداول المتجر.",
          en: "Read the error message: it names the missing name; match it against the store's table names.",
        },
        errorMessage: "Error: no such table: product",
      },
      {
        title: {
          ar: "خطأ في اسم العمود",
          en: "A mistake in the column name",
        },
        mistake: {
          ar: "طلبت عمودًا غير موجود في الجدول، فاعترض المحرك وسمّى العمود المفقود.",
          en: "You asked for a column that does not exist in the table, so the engine objected and named the missing column.",
        },
        fix: {
          ar: "تحقق من أعمدة الجدول أولًا، واكتب الاسم كما هو تمامًا.",
          en: "Check the table's columns first, and write the name exactly as it is.",
        },
        errorMessage: "Error: no such column: titel",
      },
      {
        title: {
          ar: "نسيان الفاصلة بين الأعمدة",
          en: "Forgetting the comma between columns",
        },
        mistake: {
          ar: "كتبت عمودين متجاورين بلا فاصلة، فلم يفهم المحرك أين ينتهي الأول.",
          en: "You wrote two columns side by side without a comma, so the engine could not tell where the first ends.",
        },
        fix: {
          ar: "فاصلة بين كل عمودين في قائمة الاختيار، دائمًا.",
          en: "A comma between every two columns in the choose list, always.",
        },
        errorMessage: 'Error: near "price": syntax error',
      },
    ],
    microCheck: {
      question: {
        ar: "في استعلامنا، ماذا تعني قائمة الاسم والسعر؟",
        en: "In our query, what does the name-and-price list mean?",
      },
      options: {
        ar: [
          "الأعمدة التي نريد رؤيتها في الجواب",
          "الجداول التي نسألها",
          "شروط تصفية الصفوف",
        ],
        en: [
          "The columns we want to see in the answer",
          "The tables we ask",
          "Row filtering conditions",
        ],
      },
      answer: 0,
      hint: {
        ar: "بعد كلمة الاختيار تأتي قائمة ما تريد رؤيته.",
        en: "After the choose word comes the list of what you want to see.",
      },
      explanation: {
        ar: "قائمة الاختيار تحدد أعمدة الجواب، واسم الجدول يأتي بعد كلمة من.",
        en: "The choose list defines the answer's columns; the table name comes after the from word.",
      },
    },
    takeawaysAr: [
      "تصف النتيجة ولا تكتب خطوات البحث.",
      "الاختيار للأعمدة ومن للجدول.",
      "رسالة الخطأ تسمّي الاسم المفقود.",
    ],
    takeawaysEn: [
      "Describe the result; never write search steps.",
      "Choose for columns, from for the table.",
      "The error message names the missing name.",
    ],
    glossary: [
      {
        term: "query",
        termAr: "الاستعلام",
        definition: {
          ar: "سؤال تصف فيه النتيجة التي تريدها.",
          en: "A question describing the result you want.",
        },
      },
      {
        term: "column",
        termAr: "العمود",
        definition: {
          ar: "صفة واحدة مثل الاسم أو السعر.",
          en: "One attribute like name or price.",
        },
      },
      {
        term: "table",
        termAr: "الجدول",
        definition: {
          ar: "مجموعة صفوف تصف شيئًا واحدًا.",
          en: "A set of rows describing one thing.",
        },
      },
    ],
    code: "SELECT name, price\nFROM products;",
    quiz: [
      {
        questionAr: "ما دور الفاصلة المنقوطة؟",
        questionEn: "What is the semicolon's role?",
        optionsAr: ["إنهاء جملة الاستعلام", "فصل الأعمدة", "ترتيب النتائج"],
        optionsEn: [
          "Ending the query sentence",
          "Separating columns",
          "Ordering results",
        ],
        answer: 0,
        explanationAr: "هي نقطة نهاية سؤالك.",
        explanationEn: "It is your question's full stop.",
      },
      {
        questionAr: "كيف يعرف المحرك طريق البحث؟",
        questionEn: "How does the engine know the search path?",
        optionsAr: [
          "يختاره بنفسه بعد وصفك النتيجة",
          "تكتبه أنت خطوة خطوة",
          "يسألك قبل التنفيذ",
        ],
        optionsEn: [
          "It chooses itself after you describe the result",
          "You write it step by step",
          "It asks you before running",
        ],
        answer: 0,
        explanationAr: "أنت تصف ماذا، وهو يختار كيف.",
        explanationEn: "You describe what; it chooses how.",
      },
    ],
    playgroundMode: "sql",
  },
  {
    slug: "sql-tables-rows-keys-first-steps",
    titleAr: "جداول وصفوف ومفاتيح: خريطة المتجر",
    titleEn: "Tables, rows, and keys: the store map",
    summaryAr:
      "نرسم خريطة متجرك التعليمي: كل جدول لشيء واحد، وكل صف لحالة واحدة، ومفاتيح تربط الطلبات بأصحابها دون تكرار.",
    summaryEn:
      "We map your teaching store: each table for one thing, each row for one case, and keys linking orders to their owners without repetition.",
    duration: "18 دقيقة",
    source: "https://www.sqlite.org/lang_createtable.html",
    objectivesAr: [
      "تمييز الجدول والصف والعمود في مثال حقيقي.",
      "شرح المفتاح الأساسي بتشبيه الرقم الوطني.",
      "شرح كيف يربط مفتاح خارجي طلبًا بعميله.",
    ],
    objectivesEn: [
      "Tell table, row, and column apart in a real example.",
      "Explain the primary key with a national-number analogy.",
      "Explain how a foreign key links an order to its customer.",
    ],
    explanationAr: [
      "البيانات المنظمة لا تسكن جدولًا واحدًا عملاقًا، بل جداول صغيرة مترابطة، كل جدول لشيء واحد، والمفاتيح خيوط تصل بينها.",
    ],
    explanationEn: [
      "Organized data does not live in one giant table, but in small linked tables, each for one thing, with keys as threads connecting them.",
    ],
    sections: [
      {
        title: {
          ar: "دفاتر منفصلة في متجر حيّك",
          en: "Separate notebooks in your neighborhood store",
        },
        paragraphs: {
          ar: [
            "تخيّل صاحب متجر صغير يحتفظ بثلاثة دفاتر: دفتر للعملاء فيه أسماؤهم وعناوينهم، ودفتر للمنتجات فيه أسعارها، ودفتر للطلبات يكتب فيه من اشترى ماذا. لا يكتب عنوان العميل في كل طلب من جديد؛ يكتب رقم العميل فقط، ويرجع إلى دفتر العملاء عند الحاجة.",
            "لو كتب كل شيء في دفتر واحد عملاق، لتكرر عنوان العميل في مئة طلب، ولو غيّر عنوانه لاحتاج تصحيح مئة مكان وربما نسي بعضها. الدفاتر المنفصلة المترابطة بأرقام هي فكرة قواعد البيانات كلها، وسنراها الآن في متجرك التعليمي.",
          ],
          en: [
            "Imagine a small store owner keeping three notebooks: one for customers with names and addresses, one for products with prices, and one for orders writing who bought what. He does not rewrite the customer's address in every order; he writes only the customer's number, and refers back to the customers notebook when needed.",
            "If he wrote everything in one giant notebook, a customer's address would repeat in a hundred orders, and changing it would need fixing a hundred places, perhaps forgetting some. Separate notebooks linked by numbers are the whole idea of databases, and we will see it now in your teaching store.",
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
            "اسأل جدول الطلبات عن رقم كل طلب ورقم عميله وحالته. ستلاحظ أن الطلب لا يحمل اسم العميل ولا عنوانه، بل رقمًا صغيرًا فقط. هذا الرقم خيط يصل الطلب بصاحبه في دفتر العملاء، وهو بطل درس اليوم.",
          ],
          en: [
            "Ask the orders table for each order's number, its customer number, and its status. You will notice the order carries neither the customer's name nor address, only a small number. That number is a thread connecting the order to its owner in the customers notebook, and it is today's hero.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- كل طلب يحمل رقم عميله فقط\nSELECT id, customer_id, status\nFROM orders;",
          expectedOutput:
            "id | customer_id | status\n---+-------------+--------\n1  | 1           | paid\n2  | 2           | paid\n3  | 1           | pending",
          explanation: {
            ar: "ثلاثة طلبات، وعميل واحد ظهر مرتين برقمه دون تكرار اسمه أو عنوانه.",
            en: "Three orders, and one customer appeared twice by number without repeating name or address.",
          },
        },
      },
      {
        title: {
          ar: "نسمّي أجزاء الخريطة",
          en: "Naming the map's parts",
        },
        paragraphs: {
          ar: [
            "كل دفتر جدول لشيء واحد: العملاء جدول، والمنتجات جدول، والطلبات جدول. وكل سطر في الدفتر صفّ لحالة واحدة: عميل واحد أو طلب واحد. وكل خانة في السطر عمود لصفة: الاسم أو السعر أو الحالة. بهذه الثلاثة تقرأ أي قاعدة بيانات في العالم.",
            "رقم العميل في دفتره مفتاح أساسي، مثل الرقم الوطني: يميّز كل عميل ولا يتكرر ولا يفرغ أبدًا. ونسخته داخل دفتر الطلبات مفتاح خارجي، خيط يشير إلى صاحبه. مصطلحاتك ثلاثة: الصف، والمفتاح الأساسي، والمفتاح الخارجي، وهي خريطة المتجر كاملة.",
          ],
          en: [
            "Each notebook is a table for one thing: customers a table, products a table, orders a table. Each line in the notebook is a row for one case: one customer or one order. Each cell in the line is a column for an attribute: name, price, or status. With these three you can read any database in the world.",
            "The customer's number in his notebook is a primary key, like a national number: it distinguishes each customer, never repeats, and is never empty. Its copy inside the orders notebook is a foreign key, a thread pointing to its owner. Your three terms: row, primary key, and foreign key, the complete store map.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: تتبّع خيطًا واحدًا",
          en: "Try it yourself: trace one thread",
        },
        paragraphs: {
          ar: [
            "اختر طلبًا من الجواب السابق واقرأ رقم عميله، ثم اسأل جدول العملاء عن أرقامهم وأسمائهم وابحث عن الرقم نفسه لتعرف صاحب الطلب. أنت الآن تتبّع خيطًا بيدك كما سيفعل المحرك لاحقًا في درس الربط، لكن بلا أي تعقيد اليوم.",
            "كرر التتبع مع طلب آخر ولاحظ أن عميلًا واحدًا قد يملك طلبات كثيرة، بينما كل طلب لعميل واحد. هذه العلاقة اسمها واحد لكثير، وهي أشهر علاقات المتاجر. الدرس التالي تبني فيه جدولك الأول بنفسك، ودرس الغوص العميق يبني مخطط المتجر كاملًا.",
          ],
          en: [
            "Choose an order from the previous answer and read its customer number, then ask the customers table for their numbers and names and find the same number to learn the order's owner. You are now tracing a thread by hand as the engine will later in the joining lesson, but with no complexity today.",
            "Repeat the tracing with another order and notice one customer may own many orders, while each order belongs to one customer. This relation is called one-to-many, the most famous store relation. Next lesson you build your first table yourself, and the deep-dive lesson builds the complete store schema.",
          ],
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "من صاحب الطلب؟",
          en: "Who owns the order?",
        },
        prompt: {
          ar: "اعرض أرقام العملاء وأسماءهم، وحدّد صاحب الطلب الثاني من الدرس.",
          en: "Show customer numbers and names, and identify the second order's owner from the lesson.",
        },
        hint: {
          ar: "رقم العميل في الطلب هو الخيط؛ ابحث عن الرقم نفسه في دفتر العملاء.",
          en: "The customer number in the order is the thread; find the same number in the customers notebook.",
        },
        solution: {
          language: "sql",
          code: "SELECT id, name\nFROM customers;",
          explanation: {
            ar: "الطلب الثاني لعميل رقمه اثنان، وستجد اسمه في الجواب.",
            en: "The second order belongs to customer number two; you will find his name in the answer.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "جدول واحد عملاق لكل شيء",
          en: "One giant table for everything",
        },
        mistake: {
          ar: "وضعت العملاء والمنتجات والطلبات في جدول واحد، فتكررت البيانات واختلطت.",
          en: "You put customers, products, and orders in one table, so data repeated and mixed.",
        },
        fix: {
          ar: "جدول لكل شيء واحد، وخيوط مفاتيح تصل بين الجداول عند الحاجة.",
          en: "A table for each one thing, and key threads connecting tables when needed.",
        },
      },
      {
        title: {
          ar: "مفتاح أساسي يتغير معناه",
          en: "A primary key whose meaning changes",
        },
        mistake: {
          ar: "استخدمت رقم الهاتف مفتاحًا، فإذا غيّر العميل رقمه انكسرت خيوط طلباته.",
          en: "You used the phone number as a key, so if the customer changes it, his orders' threads break.",
        },
        fix: {
          ar: "المفتاح الأساسي رقم ثابت لا معنى له سوى التمييز، كالرقم الوطني.",
          en: "The primary key is a fixed number with no meaning but distinction, like a national number.",
        },
      },
      {
        title: {
          ar: "نسخ اسم العميل في كل طلب",
          en: "Copying the customer name into every order",
        },
        mistake: {
          ar: "نسخت الاسم والعنوان في كل طلب، فصار تصحيح خطأ واحد يحتاج مئة مكان.",
          en: "You copied name and address into every order, so fixing one mistake needs a hundred places.",
        },
        fix: {
          ar: "اكتب رقم العميل فقط في الطلب، وارجع لدفتر العملاء عند الحاجة.",
          en: "Write only the customer number in the order, and refer to the customers notebook when needed.",
        },
      },
    ],
    microCheck: {
      question: {
        ar: "طلب يحمل رقم عميله فقط. ماذا يسمى هذا الرقم داخل الطلب؟",
        en: "An order carries only its customer number. What is that number called inside the order?",
      },
      options: {
        ar: [
          "مفتاحًا خارجيًا يشير إلى صاحبه",
          "مفتاحًا أساسيًا للطلب نفسه",
          "عمود حالة الطلب",
        ],
        en: [
          "A foreign key pointing to its owner",
          "A primary key of the order itself",
          "The order status column",
        ],
      },
      answer: 0,
      hint: {
        ar: "الرقم نسخة من مفتاح دفتر آخر، فهو خيط يشير إليه.",
        en: "The number is a copy of another notebook's key, so it is a thread pointing to it.",
      },
      explanation: {
        ar: "داخل الطلب هو مفتاح خارجي، وفي دفتر العملاء هو المفتاح الأساسي نفسه.",
        en: "Inside the order it is a foreign key; in the customers notebook it is the primary key itself.",
      },
    },
    takeawaysAr: [
      "جدول لشيء وصف لحالة وعمود لصفة.",
      "المفتاح الأساسي يميّز ولا يتكرر.",
      "المفتاح الخارجي خيط إلى جدول آخر.",
    ],
    takeawaysEn: [
      "A table for a thing, a row for a case, a column for an attribute.",
      "The primary key distinguishes and never repeats.",
      "The foreign key is a thread to another table.",
    ],
    glossary: [
      {
        term: "row",
        termAr: "الصف",
        definition: {
          ar: "سطر واحد لحالة واحدة في الجدول.",
          en: "One line for one case in the table.",
        },
      },
      {
        term: "primary key",
        termAr: "المفتاح الأساسي",
        definition: {
          ar: "رقم يميّز كل صف ولا يتكرر ولا يفرغ.",
          en: "A number distinguishing each row, never repeating or empty.",
        },
      },
      {
        term: "foreign key",
        termAr: "المفتاح الخارجي",
        definition: {
          ar: "نسخة مفتاح جدول آخر تصل الصف بصاحبه.",
          en: "A copy of another table's key connecting the row to its owner.",
        },
      },
    ],
    code: "SELECT id, customer_id, status\nFROM orders;",
    quiz: [
      {
        questionAr: "عميل واحد وطلبات كثيرة علاقة اسمها؟",
        questionEn: "One customer and many orders is called?",
        optionsAr: ["واحد لكثير", "كثير لكثير", "واحد لواحد"],
        optionsEn: ["One-to-many", "Many-to-many", "One-to-one"],
        answer: 0,
        explanationAr: "الخيط في جهة الكثير، أي في الطلبات.",
        explanationEn: "The thread sits on the many side, the orders.",
      },
      {
        questionAr: "لماذا لا ننسخ عنوان العميل في كل طلب؟",
        questionEn: "Why not copy the customer address into every order?",
        optionsAr: [
          "حتى يصحح مرة واحدة فينعكس في كل مكان",
          "لأن العنوان طويل",
          "لأن الطلبات لا تحتاج عناوين",
        ],
        optionsEn: [
          "So it is fixed once and reflects everywhere",
          "Because addresses are long",
          "Because orders never need addresses",
        ],
        answer: 0,
        explanationAr: "منع التكرار جوهر التصميم الجيد.",
        explanationEn: "Preventing repetition is the essence of good design.",
      },
    ],
    playgroundMode: "sql",
  },
  {
    slug: "sql-create-first-table",
    titleAr: "ابنِ جدولك الأول بنفسك خطوة خطوة",
    titleEn: "Build your first table yourself, step by step",
    summaryAr:
      "بعد أن سألت جداول جاهزة، تبني اليوم جدول طلاب صغيرًا بنفسك: تنشئه، وتضيف صفين، وتسأله، وترى جوابه فورًا.",
    summaryEn:
      "After asking ready tables, today you build a small students table yourself: create it, add two rows, ask it, and see its answer at once.",
    duration: "20 دقيقة",
    source: "https://www.sqlite.org/lang_createtable.html",
    objectivesAr: [
      "إنشاء جدول بأعمدة ومفتاح أساسي.",
      "إضافة صفين إلى جدولك الجديد.",
      "سؤال جدولك والتحقق من جوابه.",
    ],
    objectivesEn: [
      "Create a table with columns and a primary key.",
      "Add two rows to your new table.",
      "Ask your table and verify its answer.",
    ],
    explanationAr: [
      "بناء الجدول قرار تصميم قبل أن يكون كتابة: ما الشيء الواحد الذي يصفه؟ وما صفاته؟ وما رقمه المميز؟ ثم تأتي الكتابة سهلة.",
    ],
    explanationEn: [
      "Building a table is a design decision before writing: what one thing does it describe? What are its attributes? What is its distinguishing number? Then writing comes easily.",
    ],
    sections: [
      {
        title: {
          ar: "استمارة تسجيل قبل فتح الدفتر",
          en: "A registration form before opening the notebook",
        },
        paragraphs: {
          ar: [
            "تخيّل أنك تفتح دفترًا جديدًا لطلاب فصلّك. قبل كتابة أول اسم، ترسم أعمدة الاستمارة: رقم الطالب، واسمه، ومدينته. رسم الأعمدة قرار تتخذه مرة واحدة، ثم تمتلئ الصفوف بعده بسهولة كل يوم. وإن نسيت عمودًا مهمًا، صعب إضافته بعد امتلاء الدفتر.",
            "جدولك الجديد كذلك: تعرّف أعمدته وأنواعها أولًا، وتختار رقمه المميز، ثم تضيف الصفوف. اليوم جدول طلاب صغير بثلاثة أعمدة وصفين فقط، تبنيه كاملًا بيدك من أول سطر إلى جواب السؤال.",
          ],
          en: [
            "Imagine opening a new notebook for your class students. Before writing the first name, you draw the form's columns: student number, name, and city. Drawing columns is a decision you make once, then rows fill easily every day after. Forget an important column, and adding it after the notebook fills is hard.",
            "Your new table is the same: you define its columns and their types first, choose its distinguishing number, then add rows. Today a small students table with three columns and only two rows, built completely by your hand from first line to the question's answer.",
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
            "انسخ الأسطر التالية في محرر الأكاديمية وشغّلها. ستنشئ جدول الطلاب، وتضيف طالبين، ثم تسأل الجدول فيعرضهما. ثلاث خطوات في تشغيل واحد: بناء، وملء، وسؤال. ظهور الطالبين يعني أن جدولك وُلد وعمل.",
          ],
          en: [
            "Copy the lines below into the academy editor and run them. You create the students table, add two students, then ask the table and it shows them. Three steps in one run: build, fill, and ask. Seeing both students means your table was born and works.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- أنشئ جدول الطلاب بأعمدته الثلاثة\nCREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT,\n  city TEXT\n);\n-- أضف طالبين إلى الجدول\nINSERT INTO students (name, city) VALUES\n  ('سارة', 'القاهرة'),\n  ('عمر', 'الرياض');\n-- اسأل جدولك الجديد\nSELECT name, city FROM students;",
          expectedOutput:
            "name | city\n-----+--------\nسارة | القاهرة\nعمر  | الرياض",
          explanation: {
            ar: "طالبان ظهرا من جدول بنيته بنفسك قبل ثوانٍ.",
            en: "Two students appeared from a table you built yourself seconds ago.",
          },
        },
      },
      {
        title: {
          ar: "نقرأ الأسطر جزءًا جزءًا",
          en: "Reading the lines part by part",
        },
        paragraphs: {
          ar: [
            "كتلة الإنشاء تعرّف الجدول: اسمه، ثم أعمدته بين قوسين، كل عمود بسطر فيه اسمه ونوعه. عمود الرقم نوعه عدد صحيح وهو المفتاح الأساسي، فيولّد المحرك رقمًا جديدًا لكل طالب تلقائيًا ولا تحتاج كتابته. وعمودا الاسم والمدينة نوعهما نصّ، لأنهما حروف لا حساب.",
            "وكتلة الإضافة تضع صفين دفعة واحدة: تسمّي الأعمدة التي ستملؤها، ثم تعطي قيم كل صف بين قوسين، والنصوص بين علامتي تنصيص مفردة كما ترى. ثم يأتي سؤالك المألوف من الدرس الأول. مصطلحاتك ثلاثة: الإنشاء وهو رسم الاستمارة، والإضافة وهي ملء الصفوف، والنوع وهو طبيعة العمود.",
          ],
          en: [
            "The creation block defines the table: its name, then its columns in parentheses, each column on a line with its name and type. The number column's type is a whole number and it is the primary key, so the engine generates a new number for each student automatically and you never write it. The name and city columns are text type, because they are letters, not calculation.",
            "The addition block puts two rows at once: you name the columns you will fill, then give each row's values in parentheses, with texts in single quotation marks as you see. Then comes your familiar question from the first lesson. Your three terms: creation is drawing the form, insertion is filling rows, and type is a column's nature.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: طالب ثالث وعمود جديد",
          en: "Try it yourself: a third student and a new column",
        },
        paragraphs: {
          ar: [
            "أضف طالبًا ثالثًا باسمك ومدينتك بسطر إضافة جديد، ثم اسأل الجدول من جديد ولاحظ الصفوف الثلاثة وأرقامها المتسلسلة. تغيير واحد في كل مرة: الإضافة أولًا، ثم السؤال للتحقق. أنت الآن تدير دفترك بنفسك.",
            "تخيّل بعدها عمودًا رابعًا لدرجة الطالب، وفكّر في نوعه قبل كتابته: عدد لأنه يُحسب ويُرتّب. دروس الوحدة التالية تعمّق الأسئلة والتصفية والفرز، ودرس الغوص العميق يبني مخطط المتجر كاملًا بأنواع وقيود أغنى.",
          ],
          en: [
            "Add a third student with your name and city in a new insertion line, then ask the table again and notice the three rows and their sequential numbers. One change at a time: insertion first, then the question to verify. You are now managing your own notebook.",
            "Then imagine a fourth column for the student's score, and think about its type before writing it: a number, because it is calculated and ordered. Coming unit lessons deepen questions, filtering, and sorting, and the deep-dive lesson builds the complete store schema with richer types and constraints.",
          ],
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "دفتر فصلك",
          en: "Your class notebook",
        },
        prompt: {
          ar: "أنشئ جدول طلاب فيه الاسم والمدينة، وأضف ثلاثة طلاب، واعرضهم.",
          en: "Create a students table with name and city, add three students, and show them.",
        },
        hint: {
          ar: "ثلاث كتل بالترتيب: إنشاء، ثم إضافة، ثم سؤال.",
          en: "Three blocks in order: create, then insert, then ask.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT,\n  city TEXT\n);\nINSERT INTO students (name, city) VALUES\n  ('سارة', 'القاهرة'),\n  ('عمر', 'الرياض'),\n  ('ليلى', 'عمّان');\nSELECT name, city FROM students;",
          explanation: {
            ar: "ثلاثة طلاب من جدولك، بأرقام ولّدها المحرك تلقائيًا.",
            en: "Three students from your table, with numbers the engine generated automatically.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "إنشاء الجدول نفسه مرتين",
          en: "Creating the same table twice",
        },
        mistake: {
          ar: "شغّلت كتلة الإنشاء مرتين في القاعدة نفسها، فقال المحرك إن الجدول موجود أصلًا.",
          en: "You ran the creation block twice in the same database, so the engine said the table already exists.",
        },
        fix: {
          ar: "في محرر الأكاديمية كل تشغيل يبدأ من جديد؛ وعلى جهازك أنشئ مرة واحدة ثم أضف واسأل.",
          en: "In the academy editor each run starts fresh; on your machine create once, then insert and ask.",
        },
        errorMessage: "Error: table students already exists",
      },
      {
        title: {
          ar: "نص بلا تنصيص مفرد",
          en: "Text without single quotes",
        },
        mistake: {
          ar: "كتبت اسم المدينة بلا تنصيص، فظنه المحرك اسم عمود يبحث عنه فلم يجده.",
          en: "You wrote the city name without quotes, so the engine thought it was a column name to look up and did not find it.",
        },
        fix: {
          ar: "النصوص في الإضافة والأسئلة بين تنصيص مفرد دائمًا.",
          en: "Texts in insertions and questions always go in single quotes.",
        },
        errorMessage: "Error: no such column: Cairo",
      },
      {
        title: {
          ar: "عدد الأعمدة لا يطابق القيم",
          en: "Column count does not match values",
        },
        mistake: {
          ar: "سمّيت عمودين وأعطيت ثلاث قيم، فاعترض المحرك على عدم التطابق.",
          en: "You named two columns and gave three values, so the engine objected to the mismatch.",
        },
        fix: {
          ar: "عدّ الأعمدة المسماة وقيم كل صف؛ يجب أن يتساوى العددان.",
          en: "Count the named columns and each row's values; the counts must match.",
        },
        errorMessage: "Error: 2 values for 3 columns",
      },
    ],
    microCheck: {
      question: {
        ar: "لماذا لا نكتب رقم الطالب عند الإضافة؟",
        en: "Why do we not write the student number when inserting?",
      },
      options: {
        ar: [
          "لأن المحرك يولّده تلقائيًا للمفتاح الأساسي",
          "لأن الرقم غير مهم أبدًا",
          "لأن الجدول بلا أرقام",
        ],
        en: [
          "Because the engine generates it automatically for the primary key",
          "Because the number never matters",
          "Because the table has no numbers",
        ],
      },
      answer: 0,
      hint: {
        ar: "المفتاح الأساسي العددي يولّد رقمًا جديدًا لكل صف وحده.",
        en: "The numeric primary key generates a new number for each row by itself.",
      },
      explanation: {
        ar: "عرّفنا الرقم مفتاحًا أساسيًا عدديًا، فيولّده المحرك متسلسلًا دون كتابتك.",
        en: "We defined the number as a numeric primary key, so the engine generates it sequentially without your writing.",
      },
    },
    takeawaysAr: [
      "عرّف الأعمدة وأنواعها قبل ملء الصفوف.",
      "النص بين تنصيص مفرد والعدد بلا تنصيص.",
      "المفتاح العددي يولّد أرقامه تلقائيًا.",
    ],
    takeawaysEn: [
      "Define columns and types before filling rows.",
      "Text in single quotes; numbers without.",
      "The numeric key generates its numbers automatically.",
    ],
    glossary: [
      {
        term: "CREATE TABLE",
        termAr: "إنشاء الجدول",
        definition: {
          ar: "تعريف جدول جديد بأعمدته وأنواعها.",
          en: "Defining a new table with its columns and types.",
        },
      },
      {
        term: "INSERT",
        termAr: "الإضافة",
        definition: {
          ar: "وضع صفوف جديدة داخل جدول موجود.",
          en: "Putting new rows into an existing table.",
        },
      },
      {
        term: "type",
        termAr: "النوع",
        definition: {
          ar: "طبيعة العمود: نص أو عدد أو غيرهما.",
          en: "A column's nature: text, number, or other.",
        },
      },
    ],
    code: "CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT,\n  city TEXT\n);\nINSERT INTO students (name, city) VALUES ('سارة', 'القاهرة');\nSELECT name, city FROM students;",
    quiz: [
      {
        questionAr: "متى تعرّف أعمدة الجدول؟",
        questionEn: "When do you define a table's columns?",
        optionsAr: ["قبل إضافة أي صف", "بعد امتلاء الجدول", "عند حذف الجدول"],
        optionsEn: [
          "Before adding any row",
          "After the table fills",
          "When deleting the table",
        ],
        answer: 0,
        explanationAr: "رسم الاستمارة قبل كتابة أول اسم.",
        explanationEn: "Draw the form before writing the first name.",
      },
      {
        questionAr: "أي قيمة نصية صحيحة؟",
        questionEn: "Which text value is correct?",
        optionsAr: [
          "'القاهرة' بتنصيص مفرد",
          "القاهرة بلا تنصيص",
          '"القاهرة" بتنصيص مزدوج للاسم',
        ],
        optionsEn: [
          "'Cairo' in single quotes",
          "Cairo without quotes",
          '"Cairo" in double quotes for the name',
        ],
        answer: 0,
        explanationAr: "النصوص بين تنصيص مفرد في هذه اللغة.",
        explanationEn: "Texts go in single quotes in this language.",
      },
    ],
    playgroundMode: "sql",
  },
];
