import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "projection-sort-pagination-cursor",
    titleAr:
      "الإسقاط والترتيب والترقيم (Projection, Sort & Pagination) والمؤشر",
    titleEn: "Projection, sorting, pagination, and cursors",
    summaryAr:
      "تختار الحقول العائدة، ترتّب النتائج، وتقسّمها صفحات بلا تكرار أو فقدان، وتفهم مؤشر find.",
    summaryEn:
      "Choose returned fields, sort results, page through them without duplicates or loss, and understand the find cursor.",
    duration: "85 دقيقة",
    source:
      "https://www.mongodb.com/docs/manual/tutorial/project-fields-from-query-results/",
    prerequisitesAr: ["شروط استعلام بالعوامل."],
    prerequisitesEn: ["Operator query filters."],
    objectivesAr: [
      "إسقاط حقول مطلوبة واستبعاد _id عند الحاجة.",
      "ترتيب تصاعدي وتنازلي بحقل أو أكثر.",
      "استخدام limit وskip وحدودهما.",
      "ترقيم ثابت بمؤشر على آخر قيمة وهوية.",
      "قراءة مؤشر بـtoArray وforEach وcount.",
    ],
    objectivesEn: [
      "Project needed fields and exclude _id when needed.",
      "Sort ascending/descending by one or more fields.",
      "Use limit and skip and know limits.",
      "Stable paging by last value plus identity cursor.",
      "Read cursors with toArray, forEach, count.",
    ],
    explanationAr: [
      "الإسقاط (Projection) اختيار الحقول العائدة: 1 يعني أظهر و0 أخفِ. _id يظهر افتراضيًا حتى تخفيه صراحة. إرجاع ما تحتاجه فقط يوفر شبكة وذاكرة ويقلل تسريب حقول داخلية.",
      "الترتيب sort: { price: 1 } تصاعدي و-1 تنازلي. الترتيب بلا فهرس على مجموعة كبيرة مكلف، والترتيب بقيم متساوية غير ثابت ما لم تضف مفتاحًا فريدًا ثانيًا مثل _id.",
      "limit يحدّ العدد وskip يتجاوز أول نتائج؛ صفحات skip العميقة بطيئة لأن الخادم يعدّ المتجاوز. الترقيم بالمؤشر (Cursor Pagination) يطلب ما بعد آخر قيمة وهوية رأيتها، أسرع وأثبت مع إدخالات جديدة.",
      "find يعيد مؤشرًا لا مصفوفة جاهزة؛ mongosh يعرض أول دفعة. في التطبيق toArray يجلب الكل دفعة واحدة بحذر، والتصفح التدريجي أرحم بالذاكرة.",
    ],
    explanationEn: [
      "Projection chooses returned fields: 1 show, 0 hide. _id shows by default unless explicitly hidden. Returning only needed fields saves network and memory and reduces leaking internal fields.",
      "sort { price: 1 } ascending, -1 descending. Sorting large collections without an index is costly, and equal values order unstably unless you add a unique tiebreaker such as _id.",
      "limit caps count, skip bypasses first results; deep skip pages are slow because the server counts skipped docs. Cursor pagination asks for after the last value and identity seen, faster and stabler with new inserts.",
      "find returns a cursor, not a ready array; mongosh shows the first batch. In apps toArray fetches all at once carefully; gradual iteration is kinder to memory.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أرخص كتابين",
          en: "Start here: easy example first — two cheapest books",
        },
        paragraphs: {
          ar: ["ترتيب بالسعر وحدّ وإسقاط في سطر واحد."],
          en: ["Sort by price, limit, and project in one line."],
        },
        code: {
          language: "javascript",
          snippet:
            "db.books.find({}, { title: 1, price: 1, _id: 0 }).sort({ price: 1 }).limit(2)",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) find بشرط فارغ يعني كل الكتب، والإسقاط يعرض title وprice ويخفي _id بصفر. sort price: 1 تصاعدي من الأرخص، وlimit(2) يوقف عند أول نتيجتين.",
            en: "Line by line: (1) find empty filter means all books, projection shows title and price hiding _id with 0. sort price: 1 ascending cheapest first, limit(2) stops at first two.",
          },
          expectedOutput:
            "[ { title: 'Python Data', price: 39 }, { title: 'MongoDB Basics', price: 49 } ]",
        },
        table: {
          title: {
            ar: "قرار: أي ترقيم؟",
            en: "Decision: which pagination?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Case", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صفحات قليلة وإدارة بسيطة",
                "skip وlimit",
                "بساطة مقبولة بحجم صغير",
              ],
              cellsEn: [
                "Few pages, simple admin",
                "skip and limit",
                "Simplicity fine at small size",
              ],
            },
            {
              cellsAr: [
                "قائمة طويلة متدفقة",
                "مؤشر آخر قيمة",
                "سرعة وثبات مع إدخال جديد",
              ],
              cellsEn: [
                "Long scrolling list",
                "Last-value cursor",
                "Speed and stability with inserts",
              ],
            },
            {
              cellsAr: [
                "قفز لصفحة رقم 50",
                "skip مع عدّ كلي",
                "المؤشر لا يعرف أرقام صفحات",
              ],
              cellsEn: [
                "Jump to page 50",
                "skip with total count",
                "Cursor knows no page numbers",
              ],
            },
            {
              cellsAr: [
                "تصدير كل النتائج",
                "مؤشر تدريجي",
                "ذاكرة ثابتة بلا toArray ضخم",
              ],
              cellsEn: [
                "Export all results",
                "Gradual cursor",
                "Constant memory, no huge toArray",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: 1 أظهر و0 أخفِ",
            en: "Tip: 1 show, 0 hide",
          },
          body: {
            ar: "لا تخلط إظهارًا وإخفاءً في إسقاط واحد عدا _id؛ اختر أسلوبًا واحدًا واضحًا.",
            en: "Do not mix show and hide in one projection except _id; pick one clear style.",
          },
        },
      },
      {
        title: {
          ar: "صفحات skip وحدودها",
          en: "Skip pages and their limits",
        },
        paragraphs: {
          ar: [
            "الصفحة الثانية بحجم كتابين: تجاوز كتابين وخذ كتابين، مع ترتيب ثابت بالسعر ثم الهوية.",
          ],
          en: [
            "Second page size two: skip two take two, stable sort by price then identity.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "db.books.find({}, { title: 1, price: 1 }).sort({ price: 1, _id: 1 }).skip(2).limit(2)",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) كل الكتب بعنوان وسعر. sort بالسعر تصاعديًا ثم _id لكسر التساوي بثبات. skip(2) يتجاوز أرخص كتابين وlimit(2) يعرض التاليين؛ ببذرتنا كتاب واحد أخير.",
            en: "Line by line: (1) All books title and price. Sort by price then _id tiebreak stably. skip(2) bypasses two cheapest, limit(2) shows next; in our seed one last book.",
          },
          expectedOutput:
            "[ { _id: 'book-11', title: 'Node APIs', price: 59 } ]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: skip العميق بطيء",
            en: "Warning: deep skip is slow",
          },
          body: {
            ar: "الصفحة الألف بـskip تعدّ كل ما قبلها؛ المؤشر يقفز مباشرة بعد آخر قيمة.",
            en: "Page thousand with skip counts everything before; cursor jumps after last value.",
          },
        },
      },
      {
        title: {
          ar: "ترقيم بالمؤشر على آخر قيمة",
          en: "Cursor paging by last value",
        },
        paragraphs: {
          ar: [
            "رأيت أرخص كتابين وآخرهما سعر 49 هوية book-10؛ الصفحة التالية ما بعد هذا الزوج.",
          ],
          en: [
            "You saw two cheapest, last price 49 id book-10; next page is after this pair.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.find(\n  { $or: [{ price: { $gt: 49 } }, { price: 49, _id: { $gt: "book-10" } }] },\n  { title: 1, price: 1 }\n).sort({ price: 1, _id: 1 }).limit(2)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) find بشرط $or: سعر أكبر من 49، أو سعر يساوي 49 وهوية أكبر من book-10 لكسر التساوي. (2) إسقاط عنوان وسعر. (3) نفس ترتيب الصفحة الأولى وحدّ كتابين.",
            en: "Line by line: (1) find $or: price above 49, or price 49 with identity above book-10 as tiebreak. (2) Project title and price. (3) Same sort as page one, limit two.",
          },
          expectedOutput:
            "[ { _id: 'book-11', title: 'Node APIs', price: 59 } ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فهرس يخدم الترتيب",
            en: "Note: an index serves sorting",
          },
          body: {
            ar: "فهرس على price ثم _id يجعل هذا الترقيم سريعًا؛ درس الفهارس قادم.",
            en: "An index on price then _id makes this paging fast; indexes lesson comes.",
          },
        },
      },
      {
        title: {
          ar: "ترقيم عميق بلا skip: مؤشر آخر قيمة",
          en: "Deep pagination without skip: last-value cursor",
        },
        paragraphs: {
          ar: [
            "skip يزداد بطئًا مع العمق لأن الخادم يعدّ ويتجاوز كل ما قبل الصفحة المطلوبة؛ صفحة ألف تعني تجاوز عشرين ألف مستند لرميها. ترقيم المؤشر يطلب ما بعد آخر قيمة رأيتها بمفتاح فرز فريد كـ_id أو مركب سعر ومعرّف، فيقفز بالفهرس مباشرة. في الكود صفحتان متتاليتان بمؤشر؛ لاحظ شرط أكبر من آخر معرّف وفرز ثابت وحدّ صفحة زائد واحد لمعرفة وجود تالية دون عدّ كلي مكلف.",
            "وفرز بلا فهرس على مجموعة كبيرة فرز ذاكرة مكلف قد يفشل بحد ذاكرة؛ فهرس على مفتاح الفرز والشرط معًا يجعل الصفحات رخيصة. وإسقاط حقول ثقيلة كنص كامل من قائمة نتائج يوفر شبكة وذاكرة؛ صفحة قائمة تحتاج عنوانًا وسعرًا لا وصفًا من ألف كلمة. وترتيب غير حتمي بقيم متساوية بلا مفتاح كسر تعادل يكرر عناصر بين صفحات أو يخفيها؛ أضف _id آخر مفتاح فرز دائمًا.",
          ],
          en: [
            "Skip grows slower with depth because the server counts and passes everything before the requested page; page one thousand means passing twenty thousand documents to discard them. Cursor pagination requests what comes after the last value you saw by a unique sort key like _id or composite price and id, jumping by index directly. In the code, two consecutive cursor pages; notice the greater-than-last-id condition, stable sort, and page limit plus one to know a next page exists without costly total counting.",
            "Sorting without an index on a large collection is costly memory sorting that may fail at a memory limit; an index on sort key and condition together makes pages cheap. Projecting away heavy fields like full text from a results list saves network and memory; a list page needs title and price, not a thousand-word description. Non-deterministic order with equal values and no tiebreaker repeats items across pages or hides them; always add _id as the last sort key.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh: cursor pagination by _id\nlet page = db.books.find({}, { title: 1 }).sort({ _id: 1 }).limit(2).toArray()\nprint(page.map(b => b.title))\nlet lastId = page[page.length - 1]._id\npage = db.books.find({ _id: { $gt: lastId } }, { title: 1 })\n  .sort({ _id: 1 }).limit(2).toArray()\nprint(page.map(b => b.title))",
          explanation: {
            ar: "الصفحة الثانية تطلب ما بعد آخر معرّف رأيناه فتقفز بالفهرس، بلا عدّ وتجاوز كل الصفحات السابقة كما يفعل skip.",
            en: "The second page requests what follows the last id seen, jumping by index, without counting and passing all previous pages as skip does.",
          },
          expectedOutput: "[ 'Clean Code', 'Refactoring' ]\n[ 'Trap', 'A' ]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترقيم بلا ترتيب ثابت",
          en: "Mistake: paging without stable sort",
        },
        body: {
          ar: "بلا sort أو بمفتاح متساوٍ تتكرر نتائج وتختفي أخرى بين الصفحات.",
          en: "Without sort or with equal keys, results repeat and vanish between pages.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إرجاع كل الحقول للواجهة",
          en: "Mistake: returning all fields to UI",
        },
        body: {
          ar: "حقول داخلية تتسرب وشبكة تثقل؛ أسقط ما تحتاجه فقط.",
          en: "Internal fields leak and network bloats; project only needed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: toArray على ملايين",
          en: "Mistake: toArray on millions",
        },
        body: {
          ar: "يجلب الكل في الذاكرة دفعة واحدة؛ تصفح تدريجيًا أو حدّد.",
          en: "Fetches all into memory at once; iterate or limit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أغلى كتابين",
          en: "Exercise: two most expensive",
        },
        prompt: {
          ar: "اعرض أغلى كتابين عنوانًا وسعرًا بلا هوية.",
          en: "Show two most expensive books title and price without identity.",
        },
        requirements: {
          ar: ["sort تنازلي وlimit.", "_id: 0."],
          en: ["Descending sort and limit.", "_id: 0."],
        },
        hint: {
          ar: "price: -1 تنازلي.",
          en: "price: -1 descending.",
        },
        solution: {
          language: "javascript",
          code: "db.books.find({}, { title: 1, price: 1, _id: 0 }).sort({ price: -1 }).limit(2)",
          explanation: {
            ar: "ترتيب من الأغلى وحدّ اثنين وإخفاء هوية.",
            en: "Sort priciest first, limit two, hide identity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صفحة مؤشر",
          en: "Exercise: cursor page",
        },
        prompt: {
          ar: "بعد كتاب سعر 39 هوية book-12، اعرض التاليين بنفس ترتيب السعر والهوية.",
          en: "After book price 39 id book-12, show next two in price/identity order.",
        },
        requirements: {
          ar: ["شرط $or كدرس المؤشر.", "limit 2."],
          en: ["$or filter as in lesson.", "limit 2."],
        },
        hint: {
          ar: "سعر أكبر أو مساوٍ بهوية أكبر.",
          en: "Greater price, or equal with greater identity.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.find(\n  { $or: [{ price: { $gt: 39 } }, { price: 39, _id: { $gt: "book-12" } }] },\n  { title: 1, price: 1 }\n).sort({ price: 1, _id: 1 }).limit(2)',
          explanation: {
            ar: "زوج آخر قيمة وهوية يحدد نقطة الاستئناف بلا تكرار.",
            en: "Last value/identity pair defines resume point without repeats.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإسقاط 1 إظهار و0 إخفاء و_id افتراضي.",
      "sort 1 تصاعدي و-1 تنازلي مع كاسر تساوٍ.",
      "skip بسيط وبطيء عميقًا.",
      "المؤشر بآخر قيمة وهوية أثبت وأسرع.",
      "find مؤشر يتصفح تدريجيًا.",
    ],
    takeawaysEn: [
      "Projection 1 show, 0 hide, _id default.",
      "sort 1 ascending, -1 descending, with tiebreaker.",
      "skip simple but slow deep.",
      "Last-value cursor stabler and faster.",
      "find is a gradually iterated cursor.",
    ],
    glossary: [
      {
        term: "Projection",
        definition: {
          ar: "إسقاط: اختيار الحقول العائدة.",
          en: "Choosing returned fields.",
        },
      },
      {
        term: "Sort",
        definition: {
          ar: "ترتيب النتائج بحقل واتجاه.",
          en: "Ordering results by field/direction.",
        },
      },
      {
        term: "Pagination",
        definition: {
          ar: "ترقيم النتائج صفحات.",
          en: "Paging results.",
        },
      },
      {
        term: "Cursor",
        definition: {
          ar: "مؤشر تصفح نتائج find.",
          en: "Iterator over find results.",
        },
      },
      {
        term: "Tiebreaker",
        definition: {
          ar: "مفتاح فريد يكسر تساوي الترتيب.",
          en: "Unique key breaking sort ties.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// Sanad Academy — MongoDB demo: sort and limit\ndb.books.find({}, { title: 1, price: 1, _id: 0 }).sort({ price: 1 }).limit(2)",
    quiz: [
      {
        questionAr: "إخفاء _id مع إظهار العنوان؟",
        questionEn: "Hide _id showing title?",
        optionsAr: [
          "{ title: 1, _id: 0 }",
          "{ title: 0, _id: 1 }",
          "{ title: 1, _id: 1 } فقط",
          "لا يمكن",
        ],
        optionsEn: [
          "{ title: 1, _id: 0 }",
          "{ title: 0, _id: 1 }",
          "{ title: 1, _id: 1 } only",
          "Impossible",
        ],
        answer: 0,
        explanationAr: "_id استثناء يجوز إخفاؤه مع الإظهار.",
        explanationEn: "_id may be hidden alongside shows.",
      },
      {
        questionAr: "قائمة متدفقة بملايين وإدخالات جديدة. الترقيم؟",
        questionEn: "Scrolling millions with new inserts. Paging?",
        optionsAr: [
          "skip عميق دائمًا",
          "مؤشر آخر قيمة وهوية",
          "بلا ترتيب",
          "toArray للكل",
        ],
        optionsEn: [
          "Always deep skip",
          "Last-value plus identity cursor",
          "No sort",
          "toArray everything",
        ],
        answer: 1,
        explanationAr: "المؤشر سريع وثابت مع النمو.",
        explanationEn: "Cursor is fast and stable as data grows.",
      },
      {
        questionAr: "نتائج تتكرر بين الصفحات. السبب الأرجح؟",
        questionEn: "Results repeat between pages. Likeliest cause?",
        optionsAr: [
          "الإسقاط",
          "countDocuments",
          "ترتيب غير ثابت أو بلا كاسر تساوٍ",
          "الهوية فريدة",
        ],
        optionsEn: [
          "Projection",
          "countDocuments",
          "Unstable sort or no tiebreaker",
          "Unique identity",
        ],
        answer: 2,
        explanationAr: "الثبات يحتاج ترتيبًا كليًا فريدًا.",
        explanationEn: "Stability needs a total unique order.",
      },
      {
        questionAr: "sort { price: -1 } يعني؟",
        questionEn: "sort { price: -1 } means?",
        optionsAr: ["تصاعدي", "حذف السعر", "ترتيب عشوائي", "تنازلي من الأغلى"],
        optionsEn: [
          "Ascending",
          "Delete price",
          "Random order",
          "Descending, priciest first",
        ],
        answer: 3,
        explanationAr: "-1 تنازلي و1 تصاعدي.",
        explanationEn: "-1 descending, 1 ascending.",
      },
    ],
  },
  {
    slug: "update-operators-upsert",
    titleAr:
      "التحديث (Update) بعوامل $set و$inc و$push والإدخال عند الغياب Upsert",
    titleEn: "Updates with $set, $inc, $push, and upsert",
    summaryAr:
      "تعدّل حقولًا دون استبدال المستند كله، تزيد مخزونًا ذريًا، تضيف وسمًا، وتنشئ عند الغياب بـupsert.",
    summaryEn:
      "Modify fields without replacing the whole document, atomically increment stock, add a tag, and create-if-absent with upsert.",
    duration: "90 دقيقة",
    source: "https://www.mongodb.com/docs/manual/tutorial/update-documents/",
    prerequisitesAr: ["استعلام وترتيب وإسقاط."],
    prerequisitesEn: ["Querying, sorting, projection."],
    objectivesAr: [
      "استخدام updateOne وupdateMany بشرط دقيق.",
      "تعديل بـ$set وحذف حقل بـ$unset وزيادة بـ$inc.",
      "إضافة مصفوفة بـ$push و$addToSet وسحب بـ$pull.",
      "استبدال كامل بـreplaceOne ومتى يخطر.",
      "upsert و$setOnInsert وقراءة أعداد النتيجة.",
    ],
    objectivesEn: [
      "Use updateOne and updateMany with precise filters.",
      "Modify with $set, remove with $unset, increment with $inc.",
      "Add to arrays with $push/$addToSet, remove with $pull.",
      "Full replace with replaceOne and its risks.",
      "Upsert, $setOnInsert, and reading result counts.",
    ],
    explanationAr: [
      "التحديث الجزئي بعوامل يغيّر حقولًا محددة ويترك الباقي، وهو الأسلوب اليومي الآمن. $set يكتب قيمة، و$unset يحذف حقلًا، و$inc يزيد رقمًا بمقدار ذريًا داخل الخادم فلا يضيع تحديث متزامن.",
      "للمصفوفات $push يضيف ولو مكررًا، و$addToSet يضيف إن غاب فقط، و$pull يسحب المطابق. اختيار العامل يعبّر عن قصدك: وسوم بلا تكرار تعني $addToSet.",
      "replaceOne يستبدل المستند كله عدا _id؛ نسيان حقل فيه يمحوه. وupsert يعني حدّث إن وجد وأدخل إن غاب، مع $setOnInsert لقيم الإنشاء فقط مثل createdAt.",
      "نتيجة التحديث matchedCount كم طابق وmodifiedCount كم تغيّر فعلًا وupsertedCount. قراءتها تمنع وهم النجاح حين الشرط لا يطابق شيئًا.",
    ],
    explanationEn: [
      "Partial update with operators changes named fields leaving the rest, the safe daily style. $set writes a value, $unset removes a field, $inc atomically increments inside the server so concurrent updates are not lost.",
      "For arrays $push appends even duplicates, $addToSet adds only if absent, $pull removes matches. Operator choice expresses intent: tags without duplicates means $addToSet.",
      "replaceOne replaces the whole document except _id; forgetting a field erases it. Upsert means update if present, insert if absent, with $setOnInsert for creation-only values like createdAt.",
      "Update results report matchedCount, modifiedCount actually changed, and upsertedCount. Reading them prevents false success when the filter matches nothing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — غيّر سعر كتاب",
          en: "Start here: easy example first — change a book price",
        },
        paragraphs: {
          ar: ["تحديث حقل واحد ثم قراءة للتحقق."],
          en: ["Update one field then read to verify."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.updateOne({ _id: "book-10" }, { $set: { price: 45 } })\ndb.books.findOne({ _id: "book-10" }, { title: 1, price: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) updateOne يطابق هوية book-10 وحدها، و$set يكتب price جديدًا 45 ويترك العنوان والمخزون. (2) findOne يتحقق بالعنوان والسعر الجديد.",
            en: "Line by line: (1) updateOne matches only book-10, $set writes new price 45 leaving title and stock. (2) findOne verifies title and new price.",
          },
          expectedOutput:
            "{ _id: 'book-10', title: 'MongoDB Basics', price: 45 }",
        },
        table: {
          title: {
            ar: "قرار: أي عامل تحديث؟",
            en: "Decision: which update operator?",
          },
          headers: {
            ar: ["الحاجة", "العامل", "لماذا"],
            en: ["Need", "Operator", "Why"],
          },
          rows: [
            {
              cellsAr: ["كتابة قيمة حقل", "$set", "جزئي آمن"],
              cellsEn: ["Write field value", "$set", "Safe partial"],
            },
            {
              cellsAr: ["زيادة عداد متزامن", "$inc", "ذري داخل الخادم"],
              cellsEn: ["Concurrent counter", "$inc", "Atomic in server"],
            },
            {
              cellsAr: ["وسم بلا تكرار", "$addToSet", "يضيف إن غاب"],
              cellsEn: [
                "Tag without duplicates",
                "$addToSet",
                "Adds if absent",
              ],
            },
            {
              cellsAr: ["حذف حقل اختياري", "$unset", "يزيل الحقل لا المستند"],
              cellsEn: [
                "Remove optional field",
                "$unset",
                "Removes field, not document",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: شرط بالهوية للتعديل الفردي",
            en: "Tip: identity filter for single edits",
          },
          body: {
            ar: "شرط واسع مع updateOne يعدّل أول مطابق فقط وقد لا يكون مقصودك.",
            en: "A broad filter with updateOne edits only first match, maybe not your target.",
          },
        },
      },
      {
        title: {
          ar: "مخزون ذري ووسم بلا تكرار",
          en: "Atomic stock and duplicate-free tag",
        },
        paragraphs: {
          ar: ["بيع كتاب ينقص المخزون بـ$inc، ووسم يضاف بـ$addToSet."],
          en: [
            "Selling a book decrements stock with $inc, tag added with $addToSet.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.updateOne({ _id: "book-11", stock: { $gt: 0 } }, { $inc: { stock: -1 } })\ndb.books.updateOne({ _id: "book-11" }, { $addToSet: { tags: "api" } })\ndb.books.findOne({ _id: "book-11" }, { stock: 1, tags: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) شرط هوية ومخزون أكبر من صفر معًا، و$inc ينقص واحدًا ذريًا؛ إن نفد المخزون لا مطابقة ولا بيع. (2) $addToSet يضيف api إن غابت. (3) قراءة المخزون والوسوم للتحقق.",
            en: "Line by line: (1) Identity plus stock above zero together, $inc decrements atomically; if sold out, no match and no sale. (2) $addToSet adds api if absent. (3) Read stock and tags to verify.",
          },
          expectedOutput: "{ _id: 'book-11', stock: 4, tags: [ 'api' ] }",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن وسلامة: الشرط حارس المخزون",
            en: "Safety: filter guards stock",
          },
          body: {
            ar: "فحص المخزون ثم إنقاصه خطوتين يفتح سباقًا؛ شرط وتحديث في عملية واحدة يغلقه.",
            en: "Checking stock then decrementing in two steps opens a race; filter plus update in one operation closes it.",
          },
        },
      },
      {
        title: {
          ar: "upsert: حدّث أو أنشئ",
          en: "Upsert: update or create",
        },
        paragraphs: {
          ar: ["إعدادات متجر واحدة: أنشئها أول مرة وحدّثها بعد ذلك بأمر واحد."],
          en: [
            "Single store settings: create first time, update later, one command.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.settings.updateOne(\n  { _id: "store" },\n  { $set: { currency: "EGP" }, $setOnInsert: { createdAt: new Date("2026-12-28T12:00:00Z") } },\n  { upsert: true }\n)\ndb.settings.findOne({ _id: "store" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) updateOne على settings. (2) شرط هوية store. (3) $set عملة دائمًا و$setOnInsert تاريخ إنشاء عند الإدخال فقط. (4) upsert: true يسمح بالإنشاء عند الغياب. (5) قراءة للتحقق.",
            en: "Line by line: (1) updateOne on settings. (2) Identity store filter. (3) $set currency always, $setOnInsert creation date only on insert. (4) upsert: true allows creation if absent. (5) Read to verify.",
          },
          expectedOutput:
            "{ _id: 'store', currency: 'EGP', createdAt: ISODate('2026-12-28T12:00:00.000Z') }",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: findOneAndUpdate يعيد المستند",
            en: "Note: findOneAndUpdate returns document",
          },
          body: {
            ar: "حين تحتاج القيمة قبل التعديل أو بعده في عملية واحدة استخدم findOneAndUpdate مع returnDocument.",
            en: "When you need before/after value in one operation use findOneAndUpdate with returnDocument.",
          },
        },
      },
      {
        title: {
          ar: "تحديث ذري يمنع بيع آخر نسخة مرتين",
          en: "Atomic update preventing selling the last copy twice",
        },
        paragraphs: {
          ar: [
            "مخزون نسخة واحدة وطلبان متزامنان: قراءة ثم كتابة منفصلتان تبيعانها مرتين لأن كليهما رأى واحدًا. تحديث ذري بشرط مخزون أكبر من صفر وإنقاص بـ$inc في عملية واحدة يجعل الخادم حكمًا: الأول ينجح ويصفر المخزون، والثاني لا يطابق شرطه فيفشل بأمان. في الكود نمط findOneAndUpdate بشرط وعودة بالمستند بعد التحديث؛ هذا قلب حجز مخزون ومحافظ ونقاط في أنظمة حقيقية، وذرية مستند واحد تكفي هنا بلا معاملة متعددة.",
            "وعوامل تحديث بحسب قصد: $set لحقول محددة دون مسح المستند، و$inc لعدادات، و$push لمصفوفة و$addToSet لمنع تكرار وسم، و$pull لحذف عنصر. واستبدال مستند كامل بلا عوامل يمسح حقولًا لم تذكرها، خطأ كلاسيكي. وupsert يحدّث أو ينشئ بمفتاح فريد، مفيد لمزامنة وإحصاءات، لكنه بلا فهرس فريد على مفتاحه قد ينشئ مكررات تحت تزامن؛ الفهرس الفريد شريك upsert الإلزامي.",
          ],
          en: [
            "One copy in stock and two concurrent orders: separate read then write sells it twice because both saw one. An atomic update conditioned on stock greater than zero with $inc decrement in one operation makes the server the judge: the first succeeds zeroing stock, the second matches no condition and fails safely. The code shows findOneAndUpdate with condition returning the document after update; this is the heart of stock reservation, wallets, and points in real systems, and single-document atomicity suffices here without a multi-document transaction.",
            "Update operators by intent: $set for specific fields without wiping the document, $inc for counters, $push for arrays and $addToSet to prevent tag duplication, $pull to remove an element. Replacing a whole document without operators wipes fields you did not mention, a classic error. Upsert updates or creates by a unique key, useful for sync and statistics, but without a unique index on its key it may create duplicates under concurrency; the unique index is upsert's mandatory partner.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh: atomic stock reservation\ndb.books.updateOne({ title: \"Clean Code\" }, { $set: { stock: 1 } })\nfunction reserve() {\n  const r = db.books.findOneAndUpdate(\n    { title: \"Clean Code\", stock: { $gt: 0 } },\n    { $inc: { stock: -1 } }, { returnDocument: \"after\" })\n  return r ? \"reserved, stock now \" + r.stock : \"sold out\"\n}\nprint(reserve())\nprint(reserve())",
          explanation: {
            ar: "شرط مخزون موجب وإنقاص ذري في عملية واحدة يجعل الحجز الأول ينجح والثاني يفشل بأمان، فلا تباع النسخة مرتين.",
            en: "A positive-stock condition with atomic decrement in one operation makes the first reservation succeed and the second fail safely, so the copy is not sold twice.",
          },
          expectedOutput: "reserved, stock now 0\nsold out",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحديث بلا عامل",
          en: "Mistake: update without operator",
        },
        body: {
          ar: "مستند تحديث بلا $ قد يستبدل أو يرفض بحسب العملية؛ اكتب قصدك عاملًا.",
          en: "Operator-less update may replace or be rejected; state intent as operator.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة ثم كتابة للعداد",
          en: "Mistake: read-then-write counters",
        },
        body: {
          ar: "تزامن يضيّع زيادات؛ $inc ذري في الخادم.",
          en: "Concurrency loses increments; $inc is atomic server-side.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل matchedCount صفر",
          en: "Mistake: ignoring matchedCount zero",
        },
        body: {
          ar: "صفر يعني شرطًا خاطئًا أو غيابًا؛ لا تعلن نجاحًا.",
          en: "Zero means wrong filter or absence; do not claim success.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تخفيض جماعي",
          en: "Exercise: bulk discount",
        },
        prompt: {
          ar: "اخفض سعر كتب Sara بمقدار 5 بـupdateMany و$inc وتحقق.",
          en: "Reduce Sara books price by 5 with updateMany and $inc, verify.",
        },
        requirements: {
          ar: ["شرط مؤلف.", "قراءة بعد التحديث."],
          en: ["Author filter.", "Read after update."],
        },
        hint: {
          ar: "$inc بقيمة سالبة.",
          en: "$inc with negative value.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.updateMany({ author: "Sara" }, { $inc: { price: -5 } })\ndb.books.find({ author: "Sara" }, { title: 1, price: 1 })',
          explanation: {
            ar: "كل مطابق ينقص سعره ذريًا ثم يُعرض للتحقق.",
            en: "Every match decrements atomically then displays.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسم وإزالة حقل",
          en: "Exercise: tag and remove field",
        },
        prompt: {
          ar: "أضف وسم sale إلى book-12 بلا تكرار واحذف حقلًا تجريبيًا temp إن وجد.",
          en: "Add sale tag to book-12 without duplicates and remove trial temp field if present.",
        },
        requirements: {
          ar: ["$addToSet و$unset في تحديث واحد أو اثنين."],
          en: ["$addToSet and $unset in one or two updates."],
        },
        hint: {
          ar: "عوامل مختلفة تجتمع في مستند تحديث واحد.",
          en: "Different operators combine in one update document.",
        },
        solution: {
          language: "javascript",
          code: 'db.books.updateOne({ _id: "book-12" }, { $addToSet: { tags: "sale" }, $unset: { temp: "" } })\ndb.books.findOne({ _id: "book-12" }, { tags: 1 })',
          explanation: {
            ar: "وسم يضاف مرة واحدة وحقل تجريبي يزول.",
            en: "Tag added once, trial field removed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "$set جزئي و$inc ذري و$unset حذف حقل.",
      "$addToSet وسم بلا تكرار و$pull سحب.",
      "replaceOne يمحو المنسي؛ احذر.",
      "upsert ينشئ عند الغياب و$setOnInsert للإنشاء.",
      "اقرأ matched وmodified دائمًا.",
    ],
    takeawaysEn: [
      "$set partial, $inc atomic, $unset removes field.",
      "$addToSet duplicate-free tag, $pull removes.",
      "replaceOne erases forgotten fields; beware.",
      "Upsert creates if absent, $setOnInsert creation-only.",
      "Always read matched and modified.",
    ],
    glossary: [
      {
        term: "Atomic",
        definition: {
          ar: "ذري: عملية لا تتجزأ ولا تتداخل.",
          en: "Indivisible, non-interleaving operation.",
        },
      },
      {
        term: "Upsert",
        definition: {
          ar: "تحديث إن وجد وإدخال إن غاب.",
          en: "Update if present, insert if absent.",
        },
      },
      {
        term: "$inc",
        definition: {
          ar: "زيادة رقم بمقدار ذريًا.",
          en: "Atomically increment a number.",
        },
      },
      {
        term: "$addToSet",
        definition: {
          ar: "إضافة مصفوفة إن غابت.",
          en: "Add to array if absent.",
        },
      },
      {
        term: "matchedCount",
        definition: {
          ar: "عدد ما طابق شرط التحديث.",
          en: "How many matched update filter.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: update one field\ndb.books.updateOne({ _id: "book-10" }, { $set: { price: 45 } })\ndb.books.findOne({ _id: "book-10" }, { title: 1, price: 1 })',
    quiz: [
      {
        questionAr: "عداد زيارات متزامن. العامل؟",
        questionEn: "Concurrent visit counter. Operator?",
        optionsAr: ["قراءة ثم $set", "$inc", "replaceOne", "$unset"],
        optionsEn: ["Read then $set", "$inc", "replaceOne", "$unset"],
        answer: 1,
        explanationAr: "$inc ذري فلا تضيع زيادات.",
        explanationEn: "$inc atomic, no lost increments.",
      },
      {
        questionAr: "وسم قد يوجد ولا تريد تكراره. العامل؟",
        questionEn: "Tag may exist, no duplicates. Operator?",
        optionsAr: ["$push دائمًا", "$pull", "$addToSet", "$set للمصفوفة كلها"],
        optionsEn: ["Always $push", "$pull", "$addToSet", "$set whole array"],
        answer: 2,
        explanationAr: "$addToSet يضيف إن غاب فقط.",
        explanationEn: "$addToSet adds only if absent.",
      },
      {
        questionAr: "matchedCount صفر بعد تحديث. المعنى؟",
        questionEn: "matchedCount zero after update. Meaning?",
        optionsAr: [
          "نجاح كامل",
          "حُذف المستند",
          "أُنشئ upsert حتمًا",
          "لا مستند طابق الشرط",
        ],
        optionsEn: [
          "Full success",
          "Document deleted",
          "Upsert surely created",
          "No document matched filter",
        ],
        answer: 3,
        explanationAr: "صفر مطابقة تنبيه شرط أو غياب.",
        explanationEn: "Zero matches warns filter or absence.",
      },
      {
        questionAr: "إعدادات تنشأ أول مرة وتتحدث بعدها. الأسلوب؟",
        questionEn: "Settings created first, updated later. Style?",
        optionsAr: [
          "upsert مع $setOnInsert",
          "حذف ثم إدخال دائمًا",
          "find بلا شرط",
          "replaceOne بلا هوية",
        ],
        optionsEn: [
          "Upsert with $setOnInsert",
          "Always delete then insert",
          "Unfiltered find",
          "replaceOne without identity",
        ],
        answer: 0,
        explanationAr: "upsert يجمع الحالتين بأمر واحد.",
        explanationEn: "Upsert combines both in one command.",
      },
    ],
  },
  {
    slug: "delete-bulkwrite-crud-project",
    titleAr: "الحذف (Delete) والكتابة الجماعية BulkWrite ومشروع CRUD",
    titleEn: "Delete, bulk writes, and a CRUD project",
    summaryAr:
      "تكمل CRUD بالحذف الآمن المفرد والجماعي، وتجمع عمليات كثيرة في bulkWrite، وتبني مشروع متجر صغيرًا كاملًا.",
    summaryEn:
      "Complete CRUD with safe single/bulk delete, combine many operations in bulkWrite, and build a complete small store project.",
    duration: "90 دقيقة",
    source: "https://www.mongodb.com/docs/manual/tutorial/remove-documents/",
    prerequisitesAr: ["إدخال وقراءة وتحديث."],
    prerequisitesEn: ["Insert, read, update."],
    objectivesAr: [
      "حذف واحد بـdeleteOne وكثير بـdeleteMany بشرط.",
      "معاينة قبل الحذف بعدّ وقراءة نفس الشرط.",
      "حذف ناعم بعلم deletedAt ومتى يناسب.",
      "تجميع عمليات بـbulkWrite وقراءة نتيجتها.",
      "بناء مشروع CRUD متجر بتحقق كامل.",
    ],
    objectivesEn: [
      "Delete one with deleteOne, many with deleteMany by filter.",
      "Preview before delete by counting/reading same filter.",
      "Soft delete with deletedAt flag and when it fits.",
      "Batch operations with bulkWrite and read results.",
      "Build a verified store CRUD project.",
    ],
    explanationAr: [
      "deleteOne يحذف أول مطابق وdeleteMany كل مطابق، وكلاهما يعيد deletedCount. الحذف لا زر تراجع فيه؛ عاين بنفس الشرط قراءة وعدًّا قبل التنفيذ، خاصة في الإنتاج.",
      "الحذف الناعم (Soft Delete) علم deletedAt يخفي السجل عن الاستعلامات العادية ويبقيه للتدقيق والاستعادة، مقابل تعقيد شرط في كل استعلام وفهارس. الحذف الصلب لما يجب محوه قانونًا أو تجريبيًا.",
      "bulkWrite يرسل عمليات إدخال وتحديث وحذف كثيرة في طلب واحد، أسرع من رحلات منفصلة. ordered يتوقف عند خطأ وunordered يكمل ويجمع، واختر بوعي لا افتراضًا.",
      "مشروع الوحدة: متجر كتب بعميلات وكتب وطلبات، عمليات CRUD كاملة بشروط آمنة وتحقق بعد كل كتابة. هذا أساس بوابة الوحدة الأولى.",
    ],
    explanationEn: [
      "deleteOne deletes first match, deleteMany all matches, both return deletedCount. Delete has no undo; preview with same filter by reading and counting first, especially in production.",
      "Soft delete is a deletedAt flag hiding records from normal queries while keeping audit/recovery, at cost of filter complexity everywhere. Hard delete for legally erased or trial data.",
      "bulkWrite sends many insert/update/delete operations in one request, faster than separate trips. Ordered stops on error, unordered continues collecting; choose consciously.",
      "Unit project: book store with customers, books, orders, full CRUD with safe filters and verification after each write. This grounds the first unit gate.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عاين ثم احذف واحدًا",
          en: "Start here: easy example first — preview then delete one",
        },
        paragraphs: {
          ar: ["كتاب تجريبي يُعاين ثم يُحذف ثم يُتحقق من غيابه."],
          en: ["Trial book previewed, deleted, verified absent."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.insertOne({ _id: "book-temp", title: "Trial", price: 1 })\ndb.books.find({ _id: "book-temp" })\ndb.books.deleteOne({ _id: "book-temp" })\ndb.books.findOne({ _id: "book-temp" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) إدخال كتاب تجريبي. (2) معاينة بنفس شرط الحذف لترى ما سيزول. (3) deleteOne يحذف المطابق الوحيد. (4) findOne يعيد null إثباتًا للغياب.",
            en: "Line by line: (1) Insert trial book. (2) Preview with same delete filter to see what will go. (3) deleteOne deletes sole match. (4) findOne returns null proving absence.",
          },
          expectedOutput: "null",
        },
        table: {
          title: {
            ar: "قرار: حذف صلب أم ناعم؟",
            en: "Decision: hard or soft delete?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Case", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: ["بيانات تجريبية", "صلب بشرط", "لا قيمة للاحتفاظ"],
              cellsEn: ["Trial data", "Hard by filter", "No retention value"],
            },
            {
              cellsAr: [
                "عميلة لها طلبات وتدقيق",
                "ناعم بعلم",
                "استعادة وتاريخ",
              ],
              cellsEn: [
                "Customer with orders/audit",
                "Soft flag",
                "Recovery and history",
              ],
            },
            {
              cellsAr: ["طلب محو قانوني", "صلب موثق", "الاحتفاظ نفسه خطر"],
              cellsEn: [
                "Legal erasure request",
                "Documented hard",
                "Retention itself is risk",
              ],
            },
            {
              cellsAr: ["سلة مهجورة قديمة", "صلب مجدول", "تنظيف دوري آمن"],
              cellsEn: [
                "Old abandoned carts",
                "Scheduled hard",
                "Safe periodic cleanup",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شرط فارغ يحذف الكل",
            en: "Warning: empty filter deletes all",
          },
          body: {
            ar: "deleteMany({}) يفرغ المجموعة؛ لا تكتبه إلا قصدًا كاملًا وبعد نسخة احتياطية.",
            en: "deleteMany({}) empties the collection; write it only intentionally after backup.",
          },
        },
      },
      {
        title: {
          ar: "حذف جماعي وحذف ناعم",
          en: "Bulk delete and soft delete",
        },
        paragraphs: {
          ar: ["تنظيف تجريبي بشرط، وإخفاء عميلة بعلم بدل محوها."],
          en: [
            "Trial cleanup by filter, hiding a customer with a flag instead of erasing.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.countDocuments({ price: { $lt: 5 } })\ndb.books.deleteMany({ price: { $lt: 5 } })\ndb.customers.updateOne({ _id: "cust-2" }, { $set: { deletedAt: new Date("2026-12-28T13:00:00Z") } })\ndb.customers.find({ deletedAt: { $exists: false } }, { name: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) عدّ ما سعره أقل من 5 معاينة. (2) deleteMany يحذف المطابقين فقط. (3) حذف ناعم لعميلة بعلم deletedAt. (4) استعلام عادي يستبعد المحذوف ناعمًا بشرط غياب العلم.",
            en: "Line by line: (1) Count price under 5 as preview. (2) deleteMany deletes only matches. (3) Soft-delete a customer with deletedAt. (4) Normal query excludes soft-deleted by flag absence.",
          },
          expectedOutput:
            "[ { _id: 'cust-1', name: 'Sara Ahmed' }, { _id: 'cust-3', name: 'Lina Samy' } ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الحذف الناعم التزام",
            en: "Note: soft delete is a commitment",
          },
          body: {
            ar: "كل استعلام وفهرس فريد يجب أن يعرف العلم، وإلا تسرب المحذوف أو منع إعادة استخدام بريد.",
            en: "Every query and unique index must know the flag, or deleted leaks or blocks email reuse.",
          },
        },
      },
      {
        title: {
          ar: "bulkWrite ومشروع المتجر",
          en: "bulkWrite and the store project",
        },
        paragraphs: {
          ar: ["ثلاث عمليات مختلفة في طلب واحد: إدخال وتحديث وحذف تجريبي."],
          en: [
            "Three different operations in one request: insert, update, trial delete.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.books.bulkWrite([\n  { insertOne: { document: { _id: "book-20", title: "Data Modeling", author: "Sara", price: 69, stock: 8 } } },\n  { updateOne: { filter: { _id: "book-12" }, update: { $inc: { stock: 5 } } } },\n  { deleteOne: { filter: { _id: "book-temp" } } }\n])\ndb.books.countDocuments()',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) bulkWrite يفتح مصفوفة عمليات. (2) insertOne بمستند كتاب جديد. (3) updateOne بشرط هوية و$inc مخزون. (4) deleteOne بشرط هوية تجريبية. (5) إغلاق المصفوفة. (6) عدّ كلي للتحقق بعد الدفعة.",
            en: "Line by line: (1) bulkWrite opens operations array. (2) insertOne new book document. (3) updateOne identity filter with stock $inc. (4) deleteOne trial identity filter. (5) Close array. (6) Total count verifies after batch.",
          },
          expectedOutput: "4",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: دفعات بحجم معقول",
            en: "Tip: reasonably sized batches",
          },
          body: {
            ar: "آلاف العمليات دفعة واحدة توازن سرعة وذاكرة وأخطاء؛ لا ملايين في طلب واحد.",
            en: "Thousands per batch balance speed, memory, errors; not millions in one request.",
          },
        },
      },
      {
        title: {
          ar: "حذف لا يندم: عاين وانسخ واحذف ناعمًا",
          en: "Deletion without regret: preview, back up, soft-delete",
        },
        paragraphs: {
          ar: [
            "حذف جماعي بشرط خاطئ كارثة لا تراجع فيها بلا نسخة احتياطية. إجراء آمن بترتيب: عدّ ما سيطابق الشرط واعرض عينة، وانسخ المطابق لمجموعة أرشيف أو ملف، ثم احذف، ثم تحقق من العدد المتبقي. في الكود معاينة بعدّ قبل حذف؛ رقم مفاجئ أكبر من المتوقع يوقفك قبل الكارثة. وحذف ناعم بعلم deletedAt يحتفظ بسجل للتدقيق والاسترجاع، مع فهرس جزئي يستبعد المحذوف من استعلامات حية، وهو اختيار منتجات حقيقية غالبًا.",
            "وكتابة جماعية bulkWrite تجمع إدخالات وتحديثات وحذوفًا في رحلة واحدة، مرتبة تتوقف عند خطأ أو غير مرتبة تكمل وتجمع أخطاء. مشروع CRUD متجر يثبت كل شيء معًا: إدخال كتب، قراءة بشرط وترقيم، تحديث مخزون ذري، حذف ناعم، وتقرير تجميع. اختبره بسيناريوهات فشل: مفتاح مكرر، ومخزون صفر، وحذف غير موجود؛ مشروع يعمل في المسار السعيد فقط تمرين، ومن يصمد للحواف منتج.",
          ],
          en: [
            "Bulk deletion with a wrong condition is an irreversible disaster without backup. Safe procedure in order: count what matches the condition and show a sample, copy matches to an archive collection or file, then delete, then verify remaining count. The code previews by counting before deleting; a surprisingly large number stops you before catastrophe. Soft deletion with a deletedAt flag keeps a record for audit and recovery, with a partial index excluding deleted from live queries, the usual choice of real products.",
            "BulkWrite combines inserts, updates, and deletes in one trip, ordered stopping at error or unordered continuing and collecting errors. A store CRUD project proves everything together: inserting books, conditional paginated reading, atomic stock update, soft deletion, and an aggregation report. Test it with failure scenarios: duplicate key, zero stock, deleting nonexistent; a project working only on the happy path is an exercise, and one surviving edges is a product.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh: preview before delete\nconst filter = { price: { $lt: 10 } }\nprint(\"would delete:\", db.books.countDocuments(filter))\nprint(db.books.find(filter, { title: 1, price: 1 }).limit(3).toArray())\n// only after eyeballing the preview:\n// db.books.deleteMany(filter)",
          explanation: {
            ar: "عدّ وعينة قبل حذف جماعي يكشفان شرطًا أوسع من القصد قبل وقوع كارثة لا تراجع فيها.",
            en: "Counting and sampling before bulk deletion expose a condition wider than intended before an irreversible disaster occurs.",
          },
          expectedOutput: "would delete: 0\n[]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف بلا معاينة",
          en: "Mistake: delete without preview",
        },
        body: {
          ar: "شرط خاطئ يمحو إنتاجًا؛ اقرأ وعدّ بنفس الشرط أولًا.",
          en: "Wrong filter erases production; read and count same filter first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: deleteOne بشرط واسع",
          en: "Mistake: deleteOne with broad filter",
        },
        body: {
          ar: "يحذف أول مطابق غير مقصود؛ الهوية للحذف الفردي.",
          en: "Deletes unintended first match; identity for single delete.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان علم الحذف الناعم",
          en: "Mistake: forgetting soft-delete flag",
        },
        body: {
          ar: "المحذوف يظهر في استعلامات لم تستبعده.",
          en: "Deleted appears in queries not excluding it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مشروع CRUD مصغر",
          en: "Exercise: mini CRUD project",
        },
        prompt: {
          ar: "أنشئ طلبًا لعميلة وكتاب، اقرأه، حدّث حالته إلى shipped، ثم احذف طلبًا تجريبيًا وتحقق.",
          en: "Create an order for customer and book, read it, update status to shipped, delete a trial order, verify.",
        },
        requirements: {
          ar: ["هويات ثابتة.", "تحقق بعد كل كتابة."],
          en: ["Fixed identities.", "Verify after each write."],
        },
        hint: {
          ar: "رتب: إدخال، قراءة، تحديث، حذف تجريبي.",
          en: "Order: insert, read, update, trial delete.",
        },
        solution: {
          language: "javascript",
          code: 'db.orders.insertOne({ _id: "order-2", customerId: "cust-1", items: [{ sku: "book-10", qty: 1 }], status: "new", total: 45 })\ndb.orders.findOne({ _id: "order-2" })\ndb.orders.updateOne({ _id: "order-2" }, { $set: { status: "shipped" } })\ndb.orders.deleteOne({ _id: "order-temp" })\ndb.orders.findOne({ _id: "order-2" }, { status: 1 })',
          explanation: {
            ar: "دورة CRUD كاملة على طلب حقيقي وتجريبي مع تحقق أخير.",
            en: "Full CRUD cycle on real and trial orders with final verification.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنظيف آمن",
          en: "Exercise: safe cleanup",
        },
        prompt: {
          ar: "عاين كتبًا سعرها صفر أو أقل بعدّ وقراءة ثم احذفها وعدّ الباقي.",
          en: "Preview books priced zero or less by count and read, delete them, count remainder.",
        },
        requirements: {
          ar: ["نفس الشرط ثلاث مرات."],
          en: ["Same filter three times."],
        },
        hint: {
          ar: "انسخ الشرط حرفيًا.",
          en: "Copy filter literally.",
        },
        solution: {
          language: "javascript",
          code: "db.books.countDocuments({ price: { $lte: 0 } })\ndb.books.find({ price: { $lte: 0 } }, { title: 1, price: 1 })\ndb.books.deleteMany({ price: { $lte: 0 } })\ndb.books.countDocuments()",
          explanation: {
            ar: "معاينة ثم حذف مشروط ثم عدّ باقٍ.",
            en: "Preview, filtered delete, remaining count.",
          },
        },
      },
    ],
    takeawaysAr: [
      "deleteOne لواحد وdeleteMany لمطابقين.",
      "عاين بنفس الشرط قبل أي حذف.",
      "الحذف الناعم علم والتزام في كل استعلام.",
      "bulkWrite عمليات كثيرة بطلب واحد.",
      "CRUD اكتملت بمشروع متجر متحقق.",
    ],
    takeawaysEn: [
      "deleteOne for one, deleteMany for matches.",
      "Preview with same filter before deleting.",
      "Soft delete is a flag commitment in every query.",
      "bulkWrite many operations one request.",
      "CRUD complete with verified store project.",
    ],
    glossary: [
      {
        term: "Soft delete",
        definition: {
          ar: "حذف ناعم بعلم إخفاء.",
          en: "Flag-based hiding delete.",
        },
      },
      {
        term: "bulkWrite",
        definition: {
          ar: "كتابة جماعية بعمليات مختلطة.",
          en: "Mixed bulk operations.",
        },
      },
      {
        term: "deletedCount",
        definition: {
          ar: "عدد المحذوف فعلًا.",
          en: "Actually deleted count.",
        },
      },
      {
        term: "Preview",
        definition: {
          ar: "معاينة بنفس شرط الحذف.",
          en: "Same-filter preview.",
        },
      },
      {
        term: "Hard delete",
        definition: {
          ar: "محو فعلي من المجموعة.",
          en: "Actual removal from collection.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: safe delete\ndb.books.find({ _id: "book-temp" })\ndb.books.deleteOne({ _id: "book-temp" })\ndb.books.findOne({ _id: "book-temp" })',
    quiz: [
      {
        questionAr: "قبل deleteMany في الإنتاج. الخطوة الأولى؟",
        questionEn: "Before deleteMany in production. First step?",
        optionsAr: [
          "حذف ثم فحص",
          "شرط فارغ",
          "معاينة وعدّ بنفس الشرط",
          "إيقاف الخادم",
        ],
        optionsEn: [
          "Delete then check",
          "Empty filter",
          "Preview and count with same filter",
          "Stop server",
        ],
        answer: 2,
        explanationAr: "نفس الشرط معاينة يمنع محوًا خاطئًا.",
        explanationEn: "Same-filter preview prevents wrong erasure.",
      },
      {
        questionAr: "عميلة لها طلبات وتدقيق طلبت إغلاق حسابها مؤقتًا. الأسلوب؟",
        questionEn:
          "Customer with orders/audit closes account temporarily. Style?",
        optionsAr: [
          "محو صلب فوري",
          "تغيير هويتها",
          "حذف طلباتها",
          "حذف ناعم بعلم",
        ],
        optionsEn: [
          "Immediate hard erase",
          "Change identity",
          "Delete her orders",
          "Soft delete flag",
        ],
        answer: 3,
        explanationAr: "الناعم يخفي ويبقي التاريخ والاستعادة.",
        explanationEn: "Soft hides keeping history and recovery.",
      },
      {
        questionAr: "10000 تحديث أسعار. الأسرع غالبًا؟",
        questionEn: "10000 price updates. Usually fastest?",
        optionsAr: [
          "bulkWrite بدفعات",
          "رحلة منفصلة لكل تحديث",
          "حذف وإعادة إدخال",
          "find بلا شرط",
        ],
        optionsEn: [
          "bulkWrite in batches",
          "Separate trip each",
          "Delete and reinsert",
          "Unfiltered find",
        ],
        answer: 0,
        explanationAr: "طلبات أقل ودفعات معقولة أسرع.",
        explanationEn: "Fewer requests, reasonable batches, faster.",
      },
      {
        questionAr: "deleteMany({}) يعني؟",
        questionEn: "deleteMany({}) means?",
        optionsAr: [
          "حذف لا شيء",
          "حذف كل مستندات المجموعة",
          "حذف واحد",
          "حذف القاعدة كلها",
        ],
        optionsEn: [
          "Delete nothing",
          "Delete every document in collection",
          "Delete one",
          "Delete whole database",
        ],
        answer: 1,
        explanationAr: "شرط فارغ يطابق الكل.",
        explanationEn: "Empty filter matches all.",
      },
    ],
  },
];
