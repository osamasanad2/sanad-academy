import type { CourseLesson } from "@/data/course-types";

export const tableauUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "tableau-what-is-first-chart",
    titleAr: "ما Tableau؟ الإصدارات وأول رسم بياني (First Chart) من الصفر",
    titleEn: "What is Tableau? Editions and your first chart from zero",
    summaryAr:
      "مدخل الكورس من الصفر: ما Tableau ولماذا يستخدمه محللو البيانات، الفرق الصادق بين Tableau Public المجاني وDesktop وCloud/Server المدفوعين، تثبيت الأداة الحقيقية وفتحها، وبناء أول رسم أعمدة لمبيعات مناطق بأرقام تتحقق منها بنفسك.",
    summaryEn:
      "Course entry from zero: what Tableau is and why analysts use it, the honest difference between free Tableau Public and paid Desktop and Cloud/Server, installing and opening the real tool, and building your first regional sales bar chart with numbers you verify yourself.",
    duration: "75 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/gettingstarted_overview.htm",
    prerequisitesAr: [
      "من الصفر بلا خلفية: لا يفترض الكورس معرفة سابقة بـTableau؛ كل مصطلح يشرح عند أول ظهوره.",
      "يفيدك جدول بيانات بسيط وحساب نسب مئوية أساسي، وسيبنى الباقي خطوة بخطوة.",
    ],
    prerequisitesEn: [
      "From zero: the course assumes no prior Tableau knowledge; every term is explained at first use.",
      "A simple spreadsheet and basic percentages help; everything else builds step by step.",
    ],
    objectivesAr: [
      "شرح ما Tableau ومشكلة العمل التي يحلها بلغة بسيطة.",
      "التمييز بين Public وDesktop وCloud وServer من حيث الكلفة والخصوصية.",
      "تثبيت Tableau Public أو Desktop وفتح واجهة العمل والتعرف على أجزائها.",
      "بناء أول رسم أعمدة بالسحب والإفلات وقراءة نتيجته الحرفية.",
      "الحكم متى يكفي المجاني ومتى يلزم المدفوع أو بديل آخر.",
    ],
    objectivesEn: [
      "Explain what Tableau is and the business problem it solves, simply.",
      "Distinguish Public, Desktop, Cloud, and Server by cost and privacy.",
      "Install Tableau Public or Desktop, open the workspace, and name its parts.",
      "Build a first bar chart by drag-and-drop and read its literal result.",
      "Judge when free suffices and when paid or an alternative is needed.",
    ],
    explanationAr: [
      "Tableau أداة ذكاء أعمال (Business Intelligence) وتصور بيانات (Data Visualization): تصلها بجدول أو قاعدة بيانات، فتسحب الحقول إلى رفوف (Shelves) مثل الأعمدة والصفوف واللون، فيرسم لك رسمًا تفاعليًا فورًا دون كتابة كود رسم. قوتها أن سؤال العمل «أي منطقة تبيع أكثر؟» يصبح رسمًا في دقائق، ثم لوحة مؤشرات (Dashboard) يتفاعل معها المدير بالفلاتر والنقر.",
      "الإصدارات بصدق: Tableau Public مجاني لكن كل ما تنشره عليه علني تمامًا يستطيع أي شخص رؤيته وتنزيل بياناته، فلا يصلح أبدًا لبيانات شركة أو عملاء حقيقية، ويصلح للتعلم ومعرض الأعمال ببيانات عامة أو وهمية. Tableau Desktop مدفوع باشتراك وهو أداة التأليف الكاملة على جهازك، وTableau Cloud وServer مدفوعان للنشر المؤسسي الخاص بصلاحيات. توجد تجربة مجانية مؤقتة وبرامج ترخيص للطلاب والمعلمين بشروطها الرسمية؛ تحقق دائمًا من صفحة التسعير الرسمية لأن الأسعار والخطط تتغير، ولن نثبّت رقمًا قد يقدُم.",
      "واجهة العمل: على اليسار جزء البيانات (Data Pane) فيه الحقول، وفي الأعلى رفوف الأعمدة (Columns) والصفوف (Rows) وبطاقات العلامات (Marks) للون والحجم والتسمية، وفي الوسط لوحة الرسم (Canvas). كل سحب يولّد استعلامًا خلف الكواليس ويعيد الرسم؛ أنت تصف «ماذا» تريد وTableau يقرر «كيف» يرسمه، وهذا هو جوهر التصور البصري التفاعلي.",
    ],
    explanationEn: [
      "Tableau is a business intelligence and data visualization tool: connect it to a table or database, drag fields onto shelves such as Columns, Rows, and Color, and it draws an interactive chart instantly with no chart code. Its power is turning the business question 'which region sells most?' into a chart in minutes, then a dashboard managers filter and click.",
      "Editions, honestly: Tableau Public is free but everything published there is fully public—anyone can view and download its data—so it never suits real company or customer data; it suits learning and portfolios with public or invented data. Tableau Desktop is a paid subscription and the full authoring tool on your machine; Tableau Cloud and Server are paid for private enterprise publishing with permissions. A time-limited trial and student/teacher licensing programs exist under official terms; always check the official pricing page because plans change, so we fix no price that could age.",
      "The workspace: the Data pane on the left holds fields, Columns and Rows shelves and the Marks card (color, size, label) sit on top, and the canvas is in the middle. Every drag generates a query behind the scenes and redraws; you describe 'what' and Tableau decides 'how'—the essence of interactive visual analytics.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أعمدة مبيعات المناطق",
          en: "Start here: easy example first—regional sales bars",
        },
        paragraphs: {
          ar: [
            "(1) أنشئ ملف sales.csv بالأعمدة Region,Sales والصفوف: Cairo,120 وGiza,90 وAlexandria,60 وMansoura,30 (المبيعات بألف جنيه).",
            "(2) افتح Tableau واختر Connect ثم Text File واختر الملف، ثم انتقل إلى ورقة عمل (Worksheet) جديدة.",
            "(3) اسحب Region إلى رف Columns واسحب Sales إلى رف Rows؛ يرسم Tableau أعمدة تلقائيًا لأن بُعدًا مع مقياس يعني مقارنة فئات.",
            "(4) اسحب Sales أيضًا إلى Label على بطاقة Marks لتظهر القيم فوق الأعمدة، ثم انقر أيقونة الفرز التنازلي.",
            "(5) غيّر قيمة واحدة في الملف (Mansoura إلى 130) وحدّث المصدر ولاحظ أن عمودها يقفز للأول؛ هكذا تتحقق أن الرسم حي لا صورة.",
          ],
          en: [
            "(1) Create sales.csv with columns Region,Sales and rows Cairo,120, Giza,90, Alexandria,60, Mansoura,30 (sales in thousand EGP).",
            "(2) Open Tableau, choose Connect then Text File, pick the file, then go to a new worksheet.",
            "(3) Drag Region to the Columns shelf and Sales to Rows; Tableau draws bars automatically because a dimension with a measure means comparing categories.",
            "(4) Drag Sales also to Label on the Marks card so values show above bars, then click descending sort.",
            "(5) Change one value in the file (Mansoura to 130), refresh the source, and watch its bar jump first—proof the chart is live, not a picture.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "Region,Sales\nCairo,120\nGiza,90\nAlexandria,60\nMansoura,30",
          explanation: {
            ar: "ملف صغير من 4 صفوف؛ كل صف منطقة وقيمة مبيعاتها، والنتيجة أعمدة بأطوال متناسبة مع القيم.",
            en: "A tiny 4-row file; each row is a region and its sales, and the result is bars proportional to values.",
          },
          expectedOutput:
            "أعمدة مرتبة تنازليًا: Cairo=120، Giza=90، Alexandria=60، Mansoura=30 (المجموع 300 ألف جنيه)",
        },
      },
      {
        title: {
          ar: "من رسم إلى سؤال عمل: النسب والترتيب",
          en: "From chart to business question: shares and ranking",
        },
        paragraphs: {
          ar: [
            "المجموع 300، فحصص المناطق 40% و30% و20% و10% على الترتيب. القاهرة والجيزة معًا 70% من المبيعات، فقرار التوسع يبدأ منهما، بينما المنصورة 10% قد تعني سوقًا صغيرًا أو ضعف توزيع؛ الرسم يطرح السؤال ولا يجيب عن السبب وحده، وهذه حدود أي أداة تصور يجب أن تعيها من اليوم الأول.",
            "لاحظ أنك لم تكتب كودًا: السحب وصفٌ بصري، لكن خلفه تجميع SUM(Sales) لكل Region. فهم هذا التجميع هو مفتاح الكورس كله؛ كل درس لاحق يضيف طبقة: اتصال أنظف، حساب أدق، تفاعل أذكى، نشر آمن.",
          ],
          en: [
            "The total is 300, so shares are 40%, 30%, 20%, and 10%. Cairo plus Giza are 70% of sales, so expansion starts there, while Mansoura at 10% may mean a small market or weak distribution; the chart raises the question and alone cannot answer why—a limit of every visualization tool to grasp from day one.",
            "Notice you wrote no code: dragging is a visual description, but behind it is SUM(Sales) per Region. Understanding that aggregation is the key to the whole course; each later lesson adds a layer: cleaner connection, sharper calculation, smarter interaction, safe publishing.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "SUM(Sales) by Region  ->  Cairo 120 | Giza 90 | Alexandria 60 | Mansoura 30\nShare: 120/300=40%  90/300=30%  60/300=20%  30/300=10%",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "Cairo 40%، Giza 30%، Alexandria 20%، Mansoura 10%",
        },
        table: {
          title: {
            ar: "جدول قرار: أي إصدار تبدأ به؟",
            en: "Decision table: which edition to start with?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تعلّم ومعرض أعمال ببيانات عامة",
                "Tableau Public المجاني",
                "مجاني وكامل التأليف تقريبًا، لكن النشر علني",
              ],
              cellsEn: [
                "Learning and portfolio with public data",
                "Free Tableau Public",
                "Free, near-full authoring, but publishing is public",
              ],
            },
            {
              cellsAr: [
                "بيانات شركة حساسة على جهازك",
                "Desktop المدفوع (أو تجربته)",
                "خصوصية محلية وتأليف كامل بلا نشر علني",
              ],
              cellsEn: [
                "Sensitive company data on your machine",
                "Paid Desktop (or its trial)",
                "Local privacy and full authoring, no public publish",
              ],
            },
            {
              cellsAr: [
                "فريق يحتاج لوحات خاصة بصلاحيات",
                "Cloud أو Server المدفوع",
                "نشر خاص وتحديث مجدول وحوكمة",
              ],
              cellsEn: [
                "Team needs private dashboards with permissions",
                "Paid Cloud or Server",
                "Private publishing, scheduled refresh, governance",
              ],
            },
            {
              cellsAr: [
                "لا ميزانية ولا نشر علني مقبول",
                "بدائل مجانية: Looker Studio أو Metabase أو Superset",
                "قدرات أقل أو استضافة ذاتية مقابل صفر كلفة ترخيص",
              ],
              cellsEn: [
                "No budget and public publishing unacceptable",
                "Free alternatives: Looker Studio, Metabase, Superset",
                "Fewer features or self-hosting for zero license cost",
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
          ar: "خطأ: نشر بيانات عملاء على Public",
          en: "Mistake: publishing customer data to Public",
        },
        body: {
          ar: "Public علني بالكامل وقابل للتنزيل؛ أي بيانات حقيقية حساسة هناك تسريب لا خطأ بسيط.",
          en: "Public is fully public and downloadable; real sensitive data there is a leak, not a small slip.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار الرسم صورة ثابتة",
          en: "Mistake: treating the chart as a static picture",
        },
        body: {
          ar: "الرسم استعلام حي على المصدر؛ غيّر البيانات أو الفلاتر وستتغير النتيجة، فتحقق من المصدر قبل تصديق الرقم.",
          en: "The chart is a live query on the source; change data or filters and results change, so check the source before trusting a number.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء بلوحة معقدة",
          en: "Mistake: starting with a complex dashboard",
        },
        body: {
          ar: "ابدأ بسؤال واحد ورسم واحد صحيح، ثم أضف؛ اللوحات المزدحمة تخفي الخطأ والرسالة معًا.",
          en: "Start with one question and one correct chart, then add; crowded dashboards hide both errors and the message.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أول رسم بيدك",
          en: "Exercise: your first chart by hand",
        },
        prompt: {
          ar: "ابنِ ملف مبيعات 5 مدن من اختيارك وارسم أعمدة مرتبة مع تسميات قيم، واكتب جملة قرار واحدة من الرسم.",
          en: "Build a 5-city sales file of your choice, draw sorted labeled bars, and write one decision sentence from the chart.",
        },
        requirements: {
          ar: [
            "ترتيب تنازلي وتسميات قيم ظاهرة.",
            "جملة قرار تذكر الرقم والمقارنة.",
          ],
          en: [
            "Descending sort and visible value labels.",
            "Decision sentence citing number and comparison.",
          ],
        },
        hint: {
          ar: "اسحب الحقل نفسه إلى Label.",
          en: "Drag the same field to Label.",
        },
        solution: {
          language: "csv",
          code: "City,Sales\nA,50\nB,80\nC,35\nD,65\nE,20\n-- Bars sorted: B=80, D=65, A=50, C=35, E=20; total=250",
          explanation: {
            ar: "أعمدة مرتبة ومجموع 250 يتحقق منه يدويًا.",
            en: "Sorted bars with a hand-verifiable total of 250.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار الإصدار",
          en: "Exercise: edition decision",
        },
        prompt: {
          ar: "شركة صغيرة تريد لوحة مبيعات داخلية لمديرين فقط بلا ميزانية كبيرة. قارن Public وCloud وبديلًا مجانيًا واختر مع تعليل الخصوصية والكلفة.",
          en: "A small company wants an internal sales dashboard for two managers on a small budget. Compare Public, Cloud, and a free alternative; choose with privacy and cost reasoning.",
        },
        requirements: {
          ar: [
            "استبعاد Public بسبب العلنية صراحة.",
            "ذكر كلفة الاشتراك لكل مستخدم أو كلفة الاستضافة.",
          ],
          en: [
            "Explicitly rule out Public for being public.",
            "Mention per-user subscription or hosting cost.",
          ],
        },
        hint: {
          ar: "الخصوصية شرط صلب لا ميزة قابلة للمقايضة.",
          en: "Privacy is a hard constraint, not a tradeable feature.",
        },
        solution: {
          language: "text",
          code: "Public: مرفوض (علني)\nTableau Cloud: خاص لكن اشتراك لكل مستخدم\nMetabase ذاتي الاستضافة: خاص ومجاني الترخيص، يحتاج خادمًا وإدارة\nالقرار: ابدأ ببديل خاص مجاني، وانتقل لCloud عند نمو الفريق",
          explanation: {
            ar: "قرار مبرر بالخصوصية أولًا ثم الكلفة.",
            en: "A decision justified by privacy first, then cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Tableau يحوّل سؤال العمل إلى رسم تفاعلي بالسحب والإفلات.",
      "Public مجاني لكنه علني تمامًا؛ لا بيانات حساسة عليه أبدًا.",
      "Desktop للتأليف المدفوع وCloud/Server للنشر المؤسسي الخاص.",
      "خلف كل رسم تجميع مثل SUM لكل فئة يجب أن تفهمه وتتحقق منه.",
      "ابدأ بسؤال واحد ورسم واحد صحيح ثم وسّع.",
    ],
    takeawaysEn: [
      "Tableau turns a business question into an interactive chart by drag-and-drop.",
      "Public is free but fully public; never put sensitive data on it.",
      "Desktop is paid authoring; Cloud/Server are private enterprise publishing.",
      "Behind every chart is an aggregation like SUM per category to understand and verify.",
      "Start with one question and one correct chart, then expand.",
    ],
    glossary: [
      {
        term: "Business Intelligence",
        termAr: "ذكاء الأعمال",
        definition: {
          ar: "ذكاء الأعمال: تحويل البيانات إلى قرارات.",
          en: "Turning data into decisions.",
        },
      },
      {
        term: "Dashboard",
        termAr: "لوحة مؤشرات",
        definition: {
          ar: "لوحة مؤشرات: رسوم مجمعة متفاعلة في صفحة.",
          en: "Grouped interactive charts on one page.",
        },
      },
      {
        term: "Shelf",
        termAr: "رف",
        definition: {
          ar: "رف: منطقة إفلات تحدد موضع الحقل في الرسم.",
          en: "Drop area deciding a field's place in the chart.",
        },
      },
      {
        term: "Tableau Public",
        termAr: "Tableau Public",
        definition: {
          ar: "إصدار مجاني بنشر علني كامل.",
          en: "Free edition with fully public publishing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Region,Sales\nCairo,120\nGiza,90\nAlexandria,60\nMansoura,30",
    quiz: [
      {
        questionAr:
          "تريد التدرب ونشر لوحة ببيانات مبيعات شركتك الحقيقية مجانًا. الصواب؟",
        questionEn:
          "You want to practice and publish a dashboard with your company's real sales for free. Correct move?",
        optionsAr: [
          "لا تنشرها على Public لأنه علني؛ استخدم بيانات وهمية للتدرب أو أداة خاصة",
          "انشرها على Public فهو مجاني وآمن",
          "انشرها مع إخفاء اسم الشركة فقط",
          "انشرها ليلًا ثم احذفها صباحًا",
        ],
        optionsEn: [
          "Do not publish to Public because it is public; use invented data or a private tool",
          "Publish to Public; it is free and safe",
          "Publish hiding only the company name",
          "Publish at night and delete in the morning",
        ],
        answer: 0,
        explanationAr:
          "علنية Public تشمل البيانات القابلة للتنزيل، وإخفاء الاسم لا يحمي الأرقام.",
        explanationEn:
          "Public exposure includes downloadable data; hiding the name does not protect numbers.",
      },
      {
        questionAr:
          "سحبت Region إلى Columns وSales إلى Rows فظهرت أعمدة. ماذا حدث خلف الكواليس؟",
        questionEn:
          "You dragged Region to Columns and Sales to Rows and bars appeared. What happened behind the scenes?",
        optionsAr: [
          "نسخ صورة جاهزة من الإنترنت",
          "تجميع SUM(Sales) لكل Region ورسمه",
          "حذف الصفوف المكررة تلقائيًا",
          "تحويل الملف إلى قاعدة بيانات",
        ],
        optionsEn: [
          "A ready image was copied from the internet",
          "SUM(Sales) aggregated per Region and drawn",
          "Duplicate rows were auto-deleted",
          "The file became a database",
        ],
        answer: 1,
        explanationAr:
          "السحب وصف بصري لاستعلام تجميعي ينفذه Tableau على المصدر.",
        explanationEn:
          "Dragging is a visual description of an aggregation query Tableau runs on the source.",
      },
      {
        questionAr:
          "فريق من 30 مديرًا يحتاج لوحات خاصة محدثة يوميًا بصلاحيات مختلفة. الأنسب؟",
        questionEn:
          "Thirty managers need private daily-refreshed dashboards with different permissions. Best fit?",
        optionsAr: [
          "Tableau Public برابط سري",
          "ملف Excel يرسل بالبريد",
          "Tableau Cloud أو Server باشتراكات وصلاحيات",
          "رسم واحد مطبوع شهريًا",
        ],
        optionsEn: [
          "Tableau Public with a secret link",
          "An Excel file emailed around",
          "Tableau Cloud or Server with subscriptions and permissions",
          "One printed chart monthly",
        ],
        answer: 2,
        explanationAr:
          "النشر المؤسسي الخاص والتحديث والصلاحيات وظيفة Cloud/Server المدفوعة.",
        explanationEn:
          "Private enterprise publishing, refresh, and permissions are the paid Cloud/Server job.",
      },
      {
        questionAr: "مبيعات المناطق 120 و90 و60 و30. حصة أكبر منطقة؟",
        questionEn:
          "Regional sales are 120, 90, 60, 30. Largest region's share?",
        optionsAr: ["120%", "25% بالتساوي", "70%", "40% لأن المجموع 300"],
        optionsEn: [
          "120%",
          "25% equally",
          "70%",
          "40% because the total is 300",
        ],
        answer: 3,
        explanationAr: "120 مقسومة على 300 تساوي 0.4 أي 40%.",
        explanationEn: "120 divided by 300 equals 0.4, i.e. 40%.",
      },
    ],
  },
  {
    slug: "tableau-connect-data-sources-prep",
    titleAr:
      "الاتصال بمصادر البيانات (Data Sources) وتنظيفها الأولي: ملفات وقواعد وData Interpreter وPivot",
    titleEn:
      "Connecting data sources and first cleanup: files, databases, Data Interpreter, and pivot",
    summaryAr:
      "تصل Tableau بملفات Excel وCSV وقواعد بيانات حقيقية، تقرأ صفحة مصدر البيانات، تستخدم Data Interpreter وPivot لتحويل جدول عريض فوضوي إلى جدول مرتب قابل للتحليل، وتتحقق من الأنواع والصفوف قبل أي رسم.",
    summaryEn:
      "Connect Tableau to Excel, CSV, and real databases, read the data source page, use Data Interpreter and pivot to turn a messy wide table into tidy analyzable data, and verify types and rows before any chart.",
    duration: "80 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/connecting_to_data.htm",
    prerequisitesAr: [
      "من الصفر بلا خلفية: لا يفترض الكورس معرفة سابقة بـTableau؛ كل مصطلح يشرح عند أول ظهوره.",
      "يفيدك جدول بيانات بسيط وحساب نسب مئوية أساسي، وسيبنى الباقي خطوة بخطوة.",
    ],
    prerequisitesEn: [
      "From zero: the course assumes no prior Tableau knowledge; every term is explained at first use.",
      "A simple spreadsheet and basic percentages help; everything else builds step by step.",
    ],
    objectivesAr: [
      "الاتصال بملف Excel/CSV وقاعدة بيانات من واجهة Connect.",
      "قراءة صفحة مصدر البيانات: الجداول والحقول والأنواع والمعاينة.",
      "تنظيف جدول Excel فوضوي بـData Interpreter.",
      "تحويل أعمدة أشهر عريضة إلى صفوف بـPivot وفهم الفرق.",
      "التحقق من عدد الصفوف والمجاميع قبل التحليل وكشف التكرار.",
    ],
    objectivesEn: [
      "Connect to Excel/CSV files and a database from the Connect pane.",
      "Read the data source page: tables, fields, types, and preview.",
      "Clean a messy Excel table with Data Interpreter.",
      "Pivot wide month columns into rows and understand the difference.",
      "Verify row counts and totals before analysis and spot duplicates.",
    ],
    explanationAr: [
      "مصدر البيانات (Data Source) هو تعريف اتصالك: أين البيانات، أي جداول، وكيف تُقرأ أنواعها. Tableau يتصل بملفات (Excel وCSV وJSON)، وقواعد بيانات (PostgreSQL وMySQL وSQL Server وغيرها)، وخدمات سحابية. الاتصال الجيد نصف التحليل؛ رسم جميل على مصدر فاسد قرار فاسد بثقة زائدة.",
      "جداول Excel الواقعية فوضوية: عناوين مدمجة وصفوف فارغة ومجاميع داخل البيانات. Data Interpreter يحاول اكتشاف الجدول الحقيقي وتنظيفه تلقائيًا، لكنه تخمين يجب مراجعته في المعاينة. والجدول العريض (شهر لكل عمود) صديق العين وعدو التحليل؛ Pivot يحوّله لجدول مرتب (Tidy): صف لكل شهر وقيمة واحدة، فتعمل الفلاتر والحسابات بلا نسخ صيغ لكل عمود.",
      "قبل أي رسم: عاين الصفوف، تحقق أن التواريخ تواريخ لا نصوص، وأن الأرقام أرقام لا نصوص بفواصل، وعدّ الصفوف وقارن مجموعًا معروفًا من المصدر. هذه الدقائق الخمس توفر ساعات تشخيص لاحقًا.",
    ],
    explanationEn: [
      "A data source defines your connection: where data lives, which tables, and how types are read. Tableau connects to files (Excel, CSV, JSON), databases (PostgreSQL, MySQL, SQL Server, and more), and cloud services. A good connection is half the analysis; a pretty chart on a corrupt source is a corrupt decision with extra confidence.",
      "Real Excel tables are messy: merged titles, blank rows, totals inside data. Data Interpreter tries to detect and clean the real table automatically, but it is a guess to review in preview. A wide table (a column per month) pleases the eye and fights analysis; pivot turns it tidy—one row per month, one value—so filters and calculations work without copying formulas per column.",
      "Before any chart: preview rows, confirm dates are dates not text and numbers are numbers not comma-text, count rows, and compare a known total from the source. These five minutes save hours of later diagnosis.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — جدول عريض يصبح مرتبًا",
          en: "Start here: easy example first—a wide table becomes tidy",
        },
        paragraphs: {
          ar: [
            "(1) ملف عريض: Region,Jan,Feb,Mar وصف Cairo,100,120,90 وصف Giza,80,70,110.",
            "(2) اتصل بالملف من Connect ثم Text File وافتح صفحة مصدر البيانات لترى المعاينة.",
            "(3) حدّد أعمدة Jan وFeb وMar وانقر السهم واختر Pivot؛ تتحول الأعمدة الثلاثة إلى عمودي Pivot Field Names وPivot Field Values.",
            "(4) أعد تسميتهما Month وSales، فيصبح لديك 6 صفوف: كل منطقة مع كل شهر.",
            "(5) تحقق: مجموع Sales بعد التحويل 100+120+90+80+70+110 = 570، وهو مجموع الجدول العريض نفسه؛ التحويل غيّر الشكل لا القيمة.",
          ],
          en: [
            "(1) Wide file: Region,Jan,Feb,Mar with Cairo,100,120,90 and Giza,80,70,110.",
            "(2) Connect via Connect then Text File and open the data source page to see the preview.",
            "(3) Select Jan, Feb, Mar columns, click the arrow, choose Pivot; the three columns become Pivot Field Names and Pivot Field Values.",
            "(4) Rename them Month and Sales; you now have 6 rows: each region with each month.",
            "(5) Verify: Sales total after pivot is 100+120+90+80+70+110 = 570, the same as the wide table; shape changed, value did not.",
          ],
        },
        code: {
          language: "csv",
          snippet: "Region,Jan,Feb,Mar\nCairo,100,120,90\nGiza,80,70,110",
          explanation: {
            ar: "جدول عريض بشهر لكل عمود يتحول إلى جدول مرتب بصف لكل شهر.",
            en: "A wide month-per-column table becomes tidy with one row per month.",
          },
          expectedOutput:
            "بعد Pivot: 6 صفوف (Region,Month,Sales)، المجموع 570 كما قبل التحويل",
        },
      },
      {
        title: {
          ar: "اتصال قاعدة بيانات وأنواع الحقول",
          en: "Database connection and field types",
        },
        paragraphs: {
          ar: [
            "للاتصال بقاعدة بيانات تختار نوع الخادم وتدخل المضيف والقاعدة وبيانات الدخول، ثم تسحب الجداول إلى لوحة المصدر. لا تحفظ كلمة المرور داخل مصنف يُشارك؛ استخدم حساب قراءة فقط (Read-Only) للتحليل، فالمحلل لا يحتاج صلاحية حذف ليبني لوحة. وعند الحاجة لاستعلام مخصص (Custom SQL) اكتبه مقيدًا بمفاتيح وفلاتر تاريخ، لأن استعلامًا مفتوحًا على جدول ضخم يبطئ كل تفاعل.",
            "نوع الحقل يقرر سلوكه: تاريخ يُرتب زمنيًا ويُفصّل لسنوات وأشهر، ونص يُعامل فئات، ورقم يُجمّع. إذا قُرئ التاريخ نصًا فلن تحصل على محور زمني؛ صحّح النوع من أيقونة الحقل في صفحة المصدر قبل بناء أي رسم، ولا تعالج العرض في الرسم.",
          ],
          en: [
            "To connect to a database you pick the server type, enter host, database, and credentials, then drag tables onto the source canvas. Never store the password inside a shared workbook; use a read-only account for analysis—an analyst needs no delete permission to build a dashboard. When custom SQL is needed, constrain it with keys and date filters, because an open query on a huge table slows every interaction.",
            "Field type decides behavior: a date sorts temporally and drills into years and months, text acts as categories, a number aggregates. If a date is read as text you get no time axis; fix the type from the field icon on the source page before building charts, rather than treating the symptom in the chart.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "SELECT region, month, sales\nFROM store_sales\nWHERE month >= DATE '2026-01-01';\n-- 6 rows in our sample, SUM(sales) = 570",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "6 صفوف، مجموع المبيعات 570",
        },
        table: {
          title: {
            ar: "جدول قرار: كيف تصل وتنظّف؟",
            en: "Decision table: how to connect and clean?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ملف Excel بعناوين مدمجة ومجاميع",
                "فعّل Data Interpreter وراجع المعاينة",
                "يكتشف الجدول الحقيقي لكنه تخمين يحتاج تحققًا",
              ],
              cellsEn: [
                "Excel with merged titles and totals",
                "Enable Data Interpreter and review preview",
                "It detects the real table but guessing needs verification",
              ],
            },
            {
              cellsAr: [
                "أعمدة أشهر أو سنوات عريضة",
                "Pivot إلى صفوف مرتبة",
                "فلاتر وحسابات موحدة بدل صيغ لكل عمود",
              ],
              cellsEn: [
                "Wide month or year columns",
                "Pivot into tidy rows",
                "Unified filters/calculations instead of per-column formulas",
              ],
            },
            {
              cellsAr: [
                "قاعدة إنتاج حية",
                "حساب قراءة فقط واستعلام مقيد",
                "أمان وأداء؛ لا صلاحيات كتابة للتحليل",
              ],
              cellsEn: [
                "Live production database",
                "Read-only account and constrained query",
                "Safety and performance; no write rights for analysis",
              ],
            },
            {
              cellsAr: [
                "بيانات تحتاج تنظيفًا متكررًا معقدًا",
                "Tableau Prep أو تنظيف عند المصدر",
                "لا تكرر إصلاحًا يدويًا كل تحديث",
              ],
              cellsEn: [
                "Repeated complex cleaning needed",
                "Tableau Prep or clean at source",
                "Do not repeat manual fixes every refresh",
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
          ar: "خطأ: الثقة العمياء بـData Interpreter",
          en: "Mistake: blind trust in Data Interpreter",
        },
        body: {
          ar: "قد يحذف صفًا حقيقيًا أو يبقي مجموعًا؛ قارن عدد الصفوف والمجموع بالمصدر دائمًا.",
          en: "It may drop a real row or keep a total; always compare row count and total with the source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحليل جدول عريض كما هو",
          en: "Mistake: analyzing a wide table as-is",
        },
        body: {
          ar: "شهر لكل عمود يجبرك على حسابات منفصلة لكل شهر ويكسر الفلتر الزمني؛ اعمل Pivot أولًا.",
          en: "A column per month forces separate calculations and breaks time filtering; pivot first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب قاعدة بصلاحيات كاملة",
          en: "Mistake: full-permission database account",
        },
        body: {
          ar: "حساب التحليل قراءة فقط؛ خطأ واحد بصلاحية حذف قد يدمر بيانات إنتاج.",
          en: "Analysis accounts are read-only; one mistake with delete rights can destroy production data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: Pivot بيدك",
          en: "Exercise: pivot by hand",
        },
        prompt: {
          ar: "جدول عريض: Product,Q1,Q2 مع A,10,15 وB,7,9. حوّله مرتبًا واحسب المجموع قبل وبعد.",
          en: "Wide table Product,Q1,Q2 with A,10,15 and B,7,9. Make it tidy and compute totals before and after.",
        },
        requirements: {
          ar: ["4 صفوف مرتبة.", "مجموع متطابق قبل وبعد."],
          en: ["4 tidy rows.", "Matching total before and after."],
        },
        hint: {
          ar: "كل قيمة في العريض تصبح صفًا.",
          en: "Each wide value becomes a row.",
        },
        solution: {
          language: "csv",
          code: "Product,Quarter,Sales\nA,Q1,10\nA,Q2,15\nB,Q1,7\nB,Q2,9\n-- total = 41 (same as wide: 10+15+7+9)",
          explanation: {
            ar: "4 صفوف ومجموع 41 ثابت.",
            en: "4 rows, total fixed at 41.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص مصدر",
          en: "Exercise: source check",
        },
        prompt: {
          ar: "استلمت Excel فيه 1000 صف ومجموع مبيعاته المعلن 500000. بعد الاتصال ظهر 998 صفًا ومجموع 499200. شخّص واذكر خطوات التحقق.",
          en: "You received Excel with 1000 rows and declared sales total 500000. After connecting: 998 rows, total 499200. Diagnose and list verification steps.",
        },
        requirements: {
          ar: [
            "احتمال صف مجموع وصف فارغ أو Interpreter حذف صفين.",
            "مقارنة بالمصدر قبل أي رسم.",
          ],
          en: [
            "Likely a total row and blank row, or Interpreter dropped two rows.",
            "Compare against source before charting.",
          ],
        },
        hint: {
          ar: "الفرق 800 قد يكون قيمة صفين محذوفين.",
          en: "The 800 gap may be two dropped rows' value.",
        },
        solution: {
          language: "text",
          code: "1) افتح الملف الأصلي وعدّ الصفوف بلا عناوين ومجاميع\n2) قارن معاينة Tableau صفًا صفًا عند الحدود\n3) عطّل/فعّل Data Interpreter وقارن\n4) لا ترسم حتى يتطابق العدد والمجموع أو يُفسَّر الفرق",
          explanation: {
            ar: "تشخيص منهجي قبل التحليل.",
            en: "Methodical diagnosis before analysis.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصدر البيانات تعريف اتصال وأنواع؛ صحته نصف التحليل.",
      "Data Interpreter تخمين مفيد يراجَع بالمعاينة والمجاميع.",
      "Pivot يحوّل العريض إلى مرتب فتعمل الفلاتر والحسابات.",
      "حساب قاعدة البيانات للتحليل قراءة فقط دائمًا.",
      "عدّ الصفوف وقارن مجموعًا معروفًا قبل أي رسم.",
    ],
    takeawaysEn: [
      "A data source defines connection and types; its health is half the analysis.",
      "Data Interpreter is a useful guess reviewed by preview and totals.",
      "Pivot turns wide into tidy so filters and calculations work.",
      "Database analysis accounts are always read-only.",
      "Count rows and compare a known total before any chart.",
    ],
    glossary: [
      {
        term: "Data Source",
        termAr: "مصدر البيانات",
        definition: {
          ar: "مصدر البيانات: تعريف الاتصال والجداول والأنواع.",
          en: "Connection, tables, and types definition.",
        },
      },
      {
        term: "Tidy Data",
        termAr: "بيانات مرتبة",
        definition: {
          ar: "بيانات مرتبة: صف لكل مشاهدة وعمود لكل متغير.",
          en: "One row per observation, one column per variable.",
        },
      },
      {
        term: "Pivot",
        termAr: "Pivot",
        definition: {
          ar: "تحويل أعمدة عريضة إلى صفوف.",
          en: "Turning wide columns into rows.",
        },
      },
      {
        term: "Data Interpreter",
        termAr: "Data Interpreter",
        definition: {
          ar: "منظف تلقائي لجداول Excel الفوضوية.",
          en: "Automatic cleaner for messy Excel tables.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Region,Jan,Feb,Mar\nCairo,100,120,90\nGiza,80,70,110",
    quiz: [
      {
        questionAr: "ملف فيه عمود لكل شهر وتريد فلترًا زمنيًا واحدًا. أول خطوة؟",
        questionEn:
          "A file has a column per month and you want one time filter. First step?",
        optionsAr: [
          "رسم كل شهر بلون مختلف",
          "Pivot الأعمدة إلى صفوف شهر وقيمة",
          "حذف الشهور الصغيرة",
          "نسخ الملف 12 مرة",
        ],
        optionsEn: [
          "Chart each month a different color",
          "Pivot columns into month/value rows",
          "Delete small months",
          "Copy the file 12 times",
        ],
        answer: 1,
        explanationAr:
          "الشكل المرتب يجعل الشهر حقلًا واحدًا قابلًا للفلترة والحساب.",
        explanationEn:
          "Tidy shape makes month one filterable, calculable field.",
      },
      {
        questionAr: "بعد Data Interpreter نقص المجموع عن المصدر. تصرفك؟",
        questionEn:
          "After Data Interpreter the total is below the source. Your move?",
        optionsAr: [
          "تجاهل الفرق إن كان صغيرًا",
          "زيادة القيم يدويًا لتطابق",
          "مراجعة المعاينة ومقارنة الصفوف قبل أي رسم",
          "نشر اللوحة فورًا",
        ],
        optionsEn: [
          "Ignore a small gap",
          "Manually inflate values to match",
          "Review preview and compare rows before charting",
          "Publish immediately",
        ],
        answer: 2,
        explanationAr:
          "الفرق غير المفسر يعني صفوفًا مفقودة أو مجاميع مزدوجة؛ لا تحليل قبل تفسيره.",
        explanationEn:
          "An unexplained gap means missing rows or double totals; no analysis before explaining it.",
      },
      {
        questionAr: "حساب اتصال قاعدة الإنتاج للتحليل يجب أن يكون؟",
        questionEn: "The production database account for analysis should be?",
        optionsAr: [
          "مالك قاعدة كامل",
          "حساب المدير العام",
          "بلا كلمة مرور لسهولة الوصول",
          "قراءة فقط بأقل صلاحيات",
        ],
        optionsEn: [
          "Full database owner",
          "The general admin account",
          "Passwordless for easy access",
          "Read-only with least privilege",
        ],
        answer: 3,
        explanationAr:
          "التحليل يقرأ فقط؛ أقل صلاحية تحمي الإنتاج من الخطأ والاختراق.",
        explanationEn:
          "Analysis only reads; least privilege protects production from error and breach.",
      },
      {
        questionAr:
          "قيم Jan..Mar لمنطقتين: 100,120,90 و80,70,110. المجموع بعد Pivot؟",
        questionEn:
          "Jan..Mar values for two regions: 100,120,90 and 80,70,110. Total after pivot?",
        optionsAr: ["570 كما قبل التحويل", "285", "1140", "يتغير بحسب الترتيب"],
        optionsEn: ["570, same as before", "285", "1140", "Depends on order"],
        answer: 0,
        explanationAr: "Pivot يغير الشكل لا القيم: المجموع 570 قبلًا وبعدًا.",
        explanationEn:
          "Pivot changes shape, not values: total 570 before and after.",
      },
    ],
  },
  {
    slug: "tableau-relationships-joins-blends-unions",
    titleAr:
      "العلاقات والربط والدمج والاتحاد (Relationships, Joins, Blends, Unions): تجميع جداول بلا تضخيم أرقام",
    titleEn:
      "Relationships, joins, blends, and unions: combining tables without inflating numbers",
    summaryAr:
      "تجمع جداول الطلبات والعملاء والمنتجات بعلاقات Tableau الحديثة وJoins بأنواعها وBlends عبر مصادر مختلفة وUnions للملفات المتشابهة، وتتعلم كشف تضخيم المجاميع بسبب علاقة واحد-لكثير قبل أن يخدعك رقم مضاعف.",
    summaryEn:
      "Combine orders, customers, and products with modern Tableau relationships, join types, blends across sources, and unions for similar files, and learn to detect total inflation from one-to-many relations before a doubled number fools you.",
    duration: "85 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/relate_tables.htm",
    prerequisitesAr: [
      "من الصفر بلا خلفية: لا يفترض الكورس معرفة سابقة بـTableau؛ كل مصطلح يشرح عند أول ظهوره.",
      "يفيدك جدول بيانات بسيط وحساب نسب مئوية أساسي، وسيبنى الباقي خطوة بخطوة.",
    ],
    prerequisitesEn: [
      "From zero: the course assumes no prior Tableau knowledge; every term is explained at first use.",
      "A simple spreadsheet and basic percentages help; everything else builds step by step.",
    ],
    objectivesAr: [
      "بناء علاقة (Relationship) بين جداول بمفاتيح صحيحة في لوحة المصدر.",
      "التمييز بين Inner وLeft وRight وFull Join ومتى يستخدم كل.",
      "استخدام Blend عبر مصدرين مختلفين وفهم حدوده.",
      "استخدام Union لدمج ملفات متشابهة البنية صفًا فوق صف.",
      "كشف تضخيم المجاميع من علاقة واحد-لكثير والتحقق بمجموع مرجعي.",
    ],
    objectivesEn: [
      "Build a relationship between tables with correct keys on the source canvas.",
      "Distinguish inner, left, right, and full joins and when each applies.",
      "Use a blend across two different sources and know its limits.",
      "Use union to stack similarly structured files row over row.",
      "Detect total inflation from one-to-many relations and verify with a reference total.",
    ],
    explanationAr: [
      "البيانات الحقيقية موزعة: طلبات في جدول، أسماء عملاء في آخر، أسعار منتجات في ثالث. العلاقة (Relationship) في Tableau الحديث هي الطريقة الافتراضية: تعرّف أن Orders.CustomerID يقابل Customers.ID، فيبقي Tableau الجداول منفصلة منطقيًا ويولّد الربط المناسب لكل رسم، فيتجنب كثيرًا من تضخيم الأرقام الذي تسببه Joins فيزيائية مبكرة.",
      "الـJoin الفيزيائي يدمج الجداول في جدول واحد عريض قبل التحليل: Inner يحتفظ بالمطابق فقط، Left يحتفظ بكل الأيسر، وهكذا. خطره الشهير: عميل له 3 طلبات ينضم لجدول مدفوعات فيه صفان له، فيتضاعف مجموع الطلبات لأن كل طلب تكرر مع كل دفعة. الـBlend يربط مصدرين منفصلين بعد التجميع، والـUnion يكدّس ملفات متشابهة (مبيعات يناير فوق فبراير) عموديًا.",
      "القاعدة الذهبية: بعد أي تجميع قارن مجموعًا مرجعيًا تعرفه من المصدر (مجموع مبيعات الشهر من نظام المبيعات). إذا تضاعف الرقم فابحث عن علاقة واحد-لكثير ضُربت في أخرى، لا عن خطأ في الرسم.",
    ],
    explanationEn: [
      "Real data is spread out: orders in one table, customer names in another, product prices in a third. A relationship in modern Tableau is the default: declare Orders.CustomerID matches Customers.ID, and Tableau keeps tables logically separate, generating the right join per chart and avoiding much total inflation caused by early physical joins.",
      "A physical join merges tables into one wide table before analysis: inner keeps only matches, left keeps all of the left side, and so on. Its famous danger: a customer with 3 orders joined to a payments table with 2 rows for them doubles the order total because each order repeats per payment. A blend links two separate sources after aggregation, and a union stacks similar files (January sales over February) vertically.",
      "The golden rule: after any combining, compare a reference total you know from the source (the month's sales total from the sales system). If the number doubled, look for a one-to-many relation multiplied by another, not a chart error.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — طلبات بأسماء عملاء",
          en: "Start here: easy example first—orders with customer names",
        },
        paragraphs: {
          ar: [
            "(1) جدول Orders: OrderID,CustomerID,Sales وصفوف (1,10,100) و(2,10,50) و(3,20,70).",
            "(2) جدول Customers: ID,Name وصفوف (10,Sara) و(20,Omar).",
            "(3) اسحب الجدولين إلى لوحة مصدر البيانات وانقر خط العلاقة واختر CustomerID = ID.",
            "(4) في ورقة عمل اسحب Name إلى Rows وSales إلى Columns؛ تحصل على Sara=150 وOmar=70.",
            "(5) تحقق: 150+70=220 وهو مجموع الطلبات الأصلي 100+50+70؛ العلاقة أضافت الاسم ولم تضخّم الرقم.",
          ],
          en: [
            "(1) Orders table: OrderID,CustomerID,Sales with rows (1,10,100), (2,10,50), (3,20,70).",
            "(2) Customers table: ID,Name with rows (10,Sara), (20,Omar).",
            "(3) Drag both tables to the data source canvas, click the relationship line, choose CustomerID = ID.",
            "(4) In a worksheet drag Name to Rows and Sales to Columns; you get Sara=150 and Omar=70.",
            "(5) Verify: 150+70=220, the original orders total 100+50+70; the relationship added names without inflating numbers.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Orders: (1,10,100) (2,10,50) (3,20,70)\nCustomers: (10,Sara) (20,Omar)\nRelationship: Orders.CustomerID = Customers.ID",
          explanation: {
            ar: "ثلاثة طلبات وعميلان؛ العلاقة بالمفتاح تجمع مبيعات كل عميل باسمه.",
            en: "Three orders and two customers; the key relationship totals each customer's sales under their name.",
          },
          expectedOutput: "Sara = 150، Omar = 70، المجموع 220 كما في المصدر",
        },
      },
      {
        title: {
          ar: "متى Join ومتى Blend ومتى Union؟",
          en: "When join, blend, or union?",
        },
        paragraphs: {
          ar: [
            "اختر Relationship افتراضيًا داخل المصدر الواحد. اختر Join فيزيائيًا عندما تحتاج جدولًا واحدًا مسطحًا فعلًا (مثلًا حساب على مستوى الصف يجمع حقول جدولين) وافهم أثره على التكرار. اختر Blend عندما يأتي الجدولان من مصدرين لا يمكن ربطهما مباشرة (Excel أهداف مع قاعدة مبيعات) مع العلم أنه تجميع أولًا ثم ربط، فلا يصلح لحسابات صفية دقيقة. اختر Union لملفات الشهور المتطابقة الأعمدة.",
            "مثال التضخيم: طلبات Sara مجموعها 150 في صفين، ومدفوعاتها صفان (90 و60). Join فيزيائي بينهما على العميل ينتج 4 صفوف ومجموع مبيعات 300 مضاعفًا، بينما العلاقة المنطقية أو التجميع قبل الربط يبقي 150 صحيحة. إذا رأيت رقمًا ضعف المتوقع تمامًا فهذا أول مشتبه.",
          ],
          en: [
            "Choose a relationship by default within one source. Choose a physical join when you truly need one flat table (for example a row-level calculation combining fields from both) and understand its duplication effect. Choose a blend when tables come from two sources that cannot join directly (targets Excel with sales database), knowing it aggregates first then links, so it cannot do precise row-level math. Choose union for month files with identical columns.",
            "Inflation example: Sara's orders total 150 in two rows, her payments are two rows (90 and 60). A physical join on customer yields 4 rows and a doubled sales total of 300, while a logical relationship or aggregating before joining keeps 150 correct. A number exactly double the expected is the first suspect.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Physical join Orders x Payments on CustomerID:\nSara rows: 100x90, 100x60, 50x90, 50x60 -> SUM(Sales)=300 (WRONG, doubled)\nRelationship / pre-aggregate -> SUM(Sales)=150 (correct)",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "Join فيزيائي خاطئ: 300 مضاعفة؛ علاقة صحيحة: 150",
        },
        table: {
          title: {
            ar: "جدول قرار: علاقة أم Join أم Blend أم Union؟",
            en: "Decision table: relationship, join, blend, or union?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "جداول مصدر واحد بمفاتيح",
                "Relationship افتراضيًا",
                "ربط منطقي لكل رسم بلا تضخيم غالبًا",
              ],
              cellsEn: [
                "Tables in one source with keys",
                "Relationship by default",
                "Logical per-chart joining, usually no inflation",
              ],
            },
            {
              cellsAr: [
                "حساب صفي يجمع حقول جدولين",
                "Join فيزيائي واعٍ بالتكرار",
                "جدول مسطح واحد لكن راقب واحد-لكثير",
              ],
              cellsEn: [
                "Row calculation combining two tables' fields",
                "Physical join, duplication-aware",
                "One flat table but watch one-to-many",
              ],
            },
            {
              cellsAr: [
                "مصدران مختلفان لا يرتبطان",
                "Blend بعد التجميع",
                "أهداف Excel مع مبيعات قاعدة بيانات",
              ],
              cellsEn: [
                "Two sources that cannot join",
                "Blend after aggregation",
                "Targets Excel with database sales",
              ],
            },
            {
              cellsAr: [
                "ملفات شهور متطابقة الأعمدة",
                "Union تكديس عمودي",
                "صفوف فوق صفوف بعمود مصدر مميز",
              ],
              cellsEn: [
                "Month files with identical columns",
                "Union vertical stacking",
                "Rows over rows with a distinguishing source column",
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
          ar: "خطأ: Join واحد-لكثير في واحد-لكثير",
          en: "Mistake: joining one-to-many to one-to-many",
        },
        body: {
          ar: "يضاعف المجاميع بصمت؛ قارن مجموعًا مرجعيًا بعد كل ربط.",
          en: "It silently multiplies totals; compare a reference total after every join.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Inner Join يحذف عملاء بلا طلبات",
          en: "Mistake: inner join dropping customers without orders",
        },
        body: {
          ar: "إن كان السؤال عن كل العملاء فاستخدم Left من جهة العملاء وإلا اختفى الصفر من التحليل.",
          en: "If the question covers all customers, left-join from customers or zeros vanish from analysis.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Union لملفات مختلفة الأعمدة",
          en: "Mistake: union of differently structured files",
        },
        body: {
          ar: "Union يحتاج أعمدة متوافقة؛ اختلاف الأسماء أو الأنواع ينتج فراغات مضللة.",
          en: "Union needs compatible columns; differing names or types produce misleading blanks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: علاقة بيدك",
          en: "Exercise: relationship by hand",
        },
        prompt: {
          ar: "طلبات: (A,30) (A,20) (B,40) بأكواد عملاء، وجدول أسماء A=ليلى B=كريم. احسب مبيعات كل اسم والمجموع.",
          en: "Orders (A,30) (A,20) (B,40) by customer code, names A=Layla B=Karim. Compute each name's sales and total.",
        },
        requirements: {
          ar: ["ليلى 50 وكريم 40.", "مجموع 90 مطابق للمصدر."],
          en: ["Layla 50, Karim 40.", "Total 90 matching source."],
        },
        hint: {
          ar: "اجمع طلبات الكود الواحد.",
          en: "Sum orders per code.",
        },
        solution: {
          language: "text",
          code: "Layla = 30+20 = 50\nKarim = 40\nTotal = 90",
          explanation: {
            ar: "مجموعان صحيحان بلا تضخيم.",
            en: "Two correct totals, no inflation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كشف تضخيم",
          en: "Exercise: detect inflation",
        },
        prompt: {
          ar: "مجموع مبيعات معروف 1000، بعد Join ظهر 2000 وعدد الصفوف تضاعف. شخّص والإصلاح.",
          en: "Known sales total 1000; after a join it shows 2000 and row count doubled. Diagnose and fix.",
        },
        requirements: {
          ar: [
            "علاقة واحد-لكثير ضُربت في أخرى.",
            "إصلاح بعلاقة منطقية أو تجميع قبل الربط.",
          ],
          en: [
            "One-to-many multiplied by another.",
            "Fix with logical relationship or pre-aggregation.",
          ],
        },
        hint: {
          ar: "الضعف التام بصمة تكرار لا نمو مبيعات.",
          en: "Exact doubling is duplication's fingerprint, not sales growth.",
        },
        solution: {
          language: "text",
          code: "السبب: كل صف طلب تكرر مع صفوف الجدول الثاني\nالإصلاح: Relationship بدل Join فيزيائي، أو تجميع الجدول الثاني لمستوى المفتاح قبل الربط\nالتحقق: عودة المجموع إلى 1000",
          explanation: {
            ar: "تشخيص وإصلاح وتحقق برقم مرجعي.",
            en: "Diagnosis, fix, and reference-total verification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Relationship هي الافتراضية داخل المصدر الواحد.",
      "Join الفيزيائي قد يضاعف المجاميع عند واحد-لكثير.",
      "Blend عبر مصدرين بعد التجميع، وUnion لتكديس المتشابه.",
      "Inner يحذف غير المطابق؛ اختر جهة الحفظ بوعي.",
      "قارن مجموعًا مرجعيًا بعد كل تجميع جداول.",
    ],
    takeawaysEn: [
      "Relationship is the default within one source.",
      "Physical joins can multiply totals under one-to-many.",
      "Blend crosses sources after aggregation; union stacks similars.",
      "Inner drops non-matches; choose the preserved side consciously.",
      "Compare a reference total after every table combination.",
    ],
    glossary: [
      {
        term: "Relationship",
        termAr: "Relationship",
        definition: {
          ar: "علاقة منطقية بين جدولين بمفتاح.",
          en: "Logical key link between two tables.",
        },
      },
      {
        term: "Join",
        termAr: "Join",
        definition: {
          ar: "دمج فيزيائي في جدول عريض واحد.",
          en: "Physical merge into one wide table.",
        },
      },
      {
        term: "Blend",
        termAr: "Blend",
        definition: {
          ar: "ربط مصدرين بعد التجميع.",
          en: "Linking two sources after aggregation.",
        },
      },
      {
        term: "Union",
        termAr: "Union",
        definition: {
          ar: "تكديس ملفات متشابهة عموديًا.",
          en: "Stacking similar files vertically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Orders: (1,10,100) (2,10,50) (3,20,70)\nCustomers: (10,Sara) (20,Omar)\nRelationship: Orders.CustomerID = Customers.ID",
    quiz: [
      {
        questionAr:
          "مجموع معروف 500 أصبح 1000 بعد Join وعدد الصفوف تضاعف. التفسير الأرجح؟",
        questionEn:
          "Known total 500 became 1000 after a join and rows doubled. Likeliest explanation?",
        optionsAr: [
          "المبيعات نمت فعلًا",
          "Tableau يقرب الأرقام",
          "تكرار صفوف من علاقة واحد-لكثير",
          "الفلتر معطل",
        ],
        optionsEn: [
          "Sales truly grew",
          "Tableau rounds numbers",
          "Row duplication from a one-to-many relation",
          "The filter is broken",
        ],
        answer: 2,
        explanationAr: "الضعف التام مع تضاعف الصفوف بصمة Join مضخّم.",
        explanationEn:
          "Exact doubling with doubled rows is an inflating join's fingerprint.",
      },
      {
        questionAr: "تريد كل العملاء حتى من لم يطلب، مع مبيعاتهم. الربط؟",
        questionEn:
          "You want all customers including non-orderers, with their sales. Join choice?",
        optionsAr: [
          "Inner Join",
          "Union",
          "حذف العملاء بلا طلبات",
          "Left Join من جهة العملاء أو علاقة تحفظهم",
        ],
        optionsEn: [
          "Inner join",
          "Union",
          "Delete customers without orders",
          "Left join from customers, or a relationship preserving them",
        ],
        answer: 3,
        explanationAr: "Inner يحذف غير المطابق فيختفي أصحاب الصفر من السؤال.",
        explanationEn:
          "Inner drops non-matches, hiding zero customers from the question.",
      },
      {
        questionAr: "ملفات مبيعات 12 شهرًا بأعمدة متطابقة. الأداة؟",
        questionEn: "Twelve monthly sales files with identical columns. Tool?",
        optionsAr: ["Union تكديسًا عموديًا", "Blend", "Join على الشهر", "Pivot"],
        optionsEn: [
          "Union vertical stacking",
          "Blend",
          "Join on month",
          "Pivot",
        ],
        answer: 0,
        explanationAr: "الملفات المتشابهة تُكدّس صفًا فوق صف بـUnion.",
        explanationEn: "Similar files stack row over row with union.",
      },
      {
        questionAr: "طلبات Sara: 100 و50. مجموعها بعد علاقة صحيحة باسمها؟",
        questionEn:
          "Sara's orders: 100 and 50. Her total after a correct relationship?",
        optionsAr: ["300", "150", "75", "100"],
        optionsEn: ["300", "150", "75", "100"],
        answer: 1,
        explanationAr: "100+50=150؛ العلاقة تضيف الاسم لا تضاعف القيمة.",
        explanationEn:
          "100+50=150; the relationship adds the name, not double value.",
      },
    ],
  },
  {
    slug: "tableau-extracts-vs-live-refresh",
    titleAr:
      "المستخلصات مقابل الاتصال الحي (Extracts vs Live) والتحديث: سرعة وحداثة وملفات twb وtwbx",
    titleEn:
      "Extracts vs live connections and refresh: speed, freshness, and twb/twbx files",
    summaryAr:
      "تختار بوعي بين اتصال حي بقاعدة البيانات ومستخلص Hyper سريع، تبني مستخلصًا مفلترًا ومجدول التحديث، وتفهم فرق ملفي twb وtwbx وما يحمله كل منهما عند المشاركة، مع حدود حجم وحداثة صريحة.",
    summaryEn:
      "Choose consciously between a live database connection and a fast Hyper extract, build a filtered scheduled-refresh extract, and understand twb vs twbx files and what each carries when shared, with explicit size and freshness limits.",
    duration: "90 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/extracting_data.htm",
    prerequisitesAr: [
      "من الصفر بلا خلفية: لا يفترض الكورس معرفة سابقة بـTableau؛ كل مصطلح يشرح عند أول ظهوره.",
      "يفيدك جدول بيانات بسيط وحساب نسب مئوية أساسي، وسيبنى الباقي خطوة بخطوة.",
    ],
    prerequisitesEn: [
      "From zero: the course assumes no prior Tableau knowledge; every term is explained at first use.",
      "A simple spreadsheet and basic percentages help; everything else builds step by step.",
    ],
    objectivesAr: [
      "التمييز بين Live وExtract من حيث السرعة والحداثة والحمل على المصدر.",
      "بناء مستخلص بفلاتر وتجميع مسبق وتحديث كامل أو تزايدي.",
      "جدولة تحديث مستخلص منشور ومراقبة فشله.",
      "التمييز بين twb وtwbx وماذا يشارك كل ملف فعلًا.",
      "تقدير حجم المستخلص وأثره على الأداء والخصوصية.",
    ],
    objectivesEn: [
      "Distinguish live vs extract by speed, freshness, and source load.",
      "Build an extract with filters, pre-aggregation, full or incremental refresh.",
      "Schedule a published extract refresh and monitor failures.",
      "Distinguish twb from twbx and what each file actually shares.",
      "Estimate extract size and its performance and privacy impact.",
    ],
    explanationAr: [
      "الاتصال الحي (Live) يستعلم قاعدة البيانات عند كل نقرة: بيانات لحظية لكنه يحمّل المصدر ويبطؤ مع جداول ضخمة واستعلامات معقدة. المستخلص (Extract) نسخة مضغوطة بمحرك Hyper العمودي السريع داخل Tableau: تفاعل خاطف وعمل دون اتصال، لكنه لقطة بتاريخ تحديثها؛ لوحة بمستخلص أمس لا ترى مبيعات اليوم مهما نقرت.",
      "تبني المستخلص بفلاتر (آخر سنتين فقط، منطقة واحدة) وتجميع مسبق عند الحاجة، وتختار تحديثًا كاملًا يعيد البناء أو تزايديًا يضيف الصفوف الجديدة بمفتاح تاريخ/هوية. على Cloud/Server يُجدول التحديث (Schedule) ويراقب فشله بتنبيه؛ مستخلص فشل تحديثه صامتًا أخطر من لوحة بطيئة لأنه يعرض قديمًا بثقة.",
      "ملف twb يحفظ تعريف المصنف والاتصالات دون البيانات، وtwbx حزمة مضغوطة تحوي المصنف مع مستخلصاته وملفاته المحلية. مشاركة twbx تعني مشاركة البيانات نفسها؛ عاملها معاملة تسليم قاعدة بيانات لا إرسال صورة.",
    ],
    explanationEn: [
      "A live connection queries the database on every click: real-time data but source load and slowness on huge tables and complex queries. An extract is a compressed copy in Tableau's fast columnar Hyper engine: instant interaction and offline work, but a snapshot as of its refresh; a dashboard on yesterday's extract cannot see today's sales however much you click.",
      "You build an extract with filters (last two years only, one region) and pre-aggregation when needed, choosing full refresh that rebuilds or incremental refresh that appends new rows by a date/ID key. On Cloud/Server refresh is scheduled and failures alerted; a silently failed extract refresh is more dangerous than a slow dashboard because it shows stale data confidently.",
      "A twb file stores workbook definition and connections without data; twbx is a packaged zip with the workbook plus its extracts and local files. Sharing a twbx means sharing the data itself; treat it like handing over a database, not sending a picture.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مستخلص مفلتر صغير",
          en: "Start here: easy example first—a small filtered extract",
        },
        paragraphs: {
          ar: [
            "(1) مصدر مبيعات فيه 10000 صف لثلاث سنوات، وسؤالك عن 2026 فقط وفيها 4000 صف.",
            "(2) في صفحة مصدر البيانات اختر Extract بدل Live ثم Edit واختر Add Filter على السنة = 2026.",
            "(3) اختر Extract ثم Refresh لبناء المستخلص؛ يصبح حجم العمل 4000 صف بدل 10000.",
            "(4) اسحب Region وSales وارسم؛ التفاعل فوري لأن Hyper يقرأ النسخة المحلية المضغوطة.",
            "(5) أضف صف مبيعات جديدًا في المصدر ولا تحدّث؛ الرسم لا يتغير، ثم حدّث المستخلص فيظهر؛ هذه هي حداثة اللقطة بيدك.",
          ],
          en: [
            "(1) A sales source has 10,000 rows over three years; your question is 2026 only, with 4,000 rows.",
            "(2) On the data source page choose Extract instead of Live, then Edit and Add Filter on Year = 2026.",
            "(3) Choose Extract then Refresh to build it; working size becomes 4,000 rows instead of 10,000.",
            "(4) Drag Region and Sales and chart; interaction is instant because Hyper reads the local compressed copy.",
            "(5) Add a new sales row to the source without refreshing; the chart does not change, then refresh the extract and it appears—snapshot freshness in your hands.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Source rows: 10000 (2024-2026)\nExtract filter: Year = 2026\nExtract rows: 4000",
          explanation: {
            ar: "فلتر سنة يقلص المستخلص إلى ما يحتاجه السؤال فقط.",
            en: "A year filter shrinks the extract to only what the question needs.",
          },
          expectedOutput:
            "مستخلص 4000 صف من أصل 10000، تفاعل فوري، حداثة حتى آخر تحديث فقط",
        },
      },
      {
        title: {
          ar: "تحديث كامل أم تزايدي وجدولة آمنة",
          en: "Full vs incremental refresh and safe scheduling",
        },
        paragraphs: {
          ar: [
            "التحديث الكامل يعيد بناء المستخلص من الصفر: يلتقط التعديلات والحذف لكنه أبطأ وأثقل على المصدر. التزايدي يضيف ما بعد آخر مفتاح (تاريخ أو ID): أسرع لكنه لا يرى تعديل صف قديم أو حذفه، فيناسب بيانات إلحاقية (Append-Only) كسجلات أحداث، ولا يناسب جداول تُعدّل تاريخيًا. اختر بحسب طبيعة المصدر لا بحسب السرعة فقط.",
            "عند النشر على Cloud/Server اجعل التحديث مجدولًا خارج ذروة المصدر، وفعّل تنبيه فشل، واعرض على اللوحة تاريخ آخر تحديث ظاهرًا للمستخدم. لوحة تقول «آخر تحديث: أمس 06:00» صادقة؛ لوحة صامتة عن قدمها مضللة مهما كانت جميلة.",
          ],
          en: [
            "Full refresh rebuilds the extract from scratch: it catches edits and deletes but is slower and heavier on the source. Incremental refresh appends beyond the last key (date or ID): faster but blind to edits or deletes of old rows, suiting append-only data like event logs, not historically edited tables. Choose by source nature, not speed alone.",
            "When publishing to Cloud/Server, schedule refresh outside source peak, enable failure alerts, and show last-refresh time visibly on the dashboard. A dashboard saying 'last refreshed yesterday 06:00' is honest; one silent about its staleness misleads however beautiful.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Full refresh: rebuild all 4000 rows (catches edits/deletes)\nIncremental: append rows with ID > last_id (fast, misses old edits)",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput:
            "كامل يلتقط التعديل والحذف؛ تزايدي سريع أعمى عن تعديل القديم",
        },
        table: {
          title: {
            ar: "جدول قرار: حي أم مستخلص؟",
            en: "Decision table: live or extract?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات لحظية لتشغيل آني",
                "Live على مصدر سريع مفهرس",
                "الحداثة أولوية ولو أبطأ قليلًا",
              ],
              cellsEn: [
                "Real-time operational data",
                "Live on a fast indexed source",
                "Freshness first even if slightly slower",
              ],
            },
            {
              cellsAr: [
                "جدول ضخم وتفاعل تنفيذي سريع",
                "Extract مفلتر مجدول التحديث",
                "Hyper سريع والمصدر يتنفس",
              ],
              cellsEn: [
                "Huge table, fast executive interaction",
                "Filtered extract, scheduled refresh",
                "Hyper is fast and source breathes",
              ],
            },
            {
              cellsAr: [
                "بيانات تُعدّل تاريخيًا",
                "Extract بتحديث كامل",
                "التزايدي لا يرى تعديل القديم",
              ],
              cellsEn: [
                "Historically edited data",
                "Extract with full refresh",
                "Incremental cannot see old edits",
              ],
            },
            {
              cellsAr: [
                "مشاركة ملف مع زميل خارجي",
                "twb لتعريف فقط، twbx إن قصدت البيانات",
                "twbx يحمل البيانات نفسها فاحذر",
              ],
              cellsEn: [
                "Sharing a file externally",
                "twb for definition only, twbx if data intended",
                "twbx carries the data itself—careful",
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
          ar: "خطأ: مستخلص قديم يعرض كأنه اليوم",
          en: "Mistake: stale extract shown as today",
        },
        body: {
          ar: "اعرض تاريخ آخر تحديث على اللوحة وفعّل تنبيه فشل الجدولة.",
          en: "Show last-refresh time on the dashboard and enable schedule failure alerts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تزايدي على جدول يُعدّل",
          en: "Mistake: incremental on an edited table",
        },
        body: {
          ar: "تعديلات وحذف القديم لا تصل؛ استخدم تحديثًا كاملًا أو إعادة بناء دورية.",
          en: "Old edits/deletes never arrive; use full refresh or periodic rebuild.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إرسال twbx ببيانات حساسة",
          en: "Mistake: sending twbx with sensitive data",
        },
        body: {
          ar: "الحزمة تحمل البيانات؛ إرسالها تسليم بيانات لا مشاركة رسم.",
          en: "The package carries data; sending it is data handover, not chart sharing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختيار نمط اتصال",
          en: "Exercise: connection mode choice",
        },
        prompt: {
          ar: "لوحة غرفة عمليات تحتاج مبيعات آخر ساعة لحظيًا، وتقرير مجلس شهري على 5 سنوات ضخمة. اختر نمط كل منهما وعلل.",
          en: "An operations room dashboard needs last-hour sales live; a monthly board report spans 5 huge years. Choose each mode and justify.",
        },
        requirements: {
          ar: [
            "Live للأول وExtract مجدول للثاني.",
            "تعليل حداثة مقابل سرعة وحمل.",
          ],
          en: [
            "Live for the first, scheduled extract for the second.",
            "Freshness vs speed/load reasoning.",
          ],
        },
        hint: {
          ar: "اسأل: كم عمر البيانات المقبول؟",
          en: "Ask: how old may data be?",
        },
        solution: {
          language: "text",
          code: "غرفة العمليات: Live (حداثة دقائق)\nتقرير المجلس: Extract مفلتر بتحديث شهري مجدول وتاريخ تحديث ظاهر",
          explanation: {
            ar: "قراران مختلفان بسؤال حداثة واحد.",
            en: "Two different decisions from one freshness question.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حجم مستخلص",
          en: "Exercise: extract size",
        },
        prompt: {
          ar: "مصدر 200000 صف، فلتر منطقة واحدة يبقي 25%، وتجميع يومي يقلص الناتج إلى 365 صفًا. احسب الصفوف في الحالتين.",
          en: "Source 200,000 rows; one-region filter keeps 25%; daily aggregation shrinks to 365 rows. Compute rows in both cases.",
        },
        requirements: {
          ar: ["50000 بعد الفلتر.", "365 بعد التجميع اليومي."],
          en: ["50,000 after filter.", "365 after daily aggregation."],
        },
        hint: {
          ar: "25% من 200000.",
          en: "25% of 200,000.",
        },
        solution: {
          language: "text",
          code: "Filter only: 200000 x 0.25 = 50000 rows\nFilter + daily aggregate: 365 rows",
          explanation: {
            ar: "فلتر وتجميع يقلصان العمل جذريًا.",
            en: "Filter plus aggregation shrinks work drastically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Live حداثة لحظية بحمل على المصدر؛ Extract سرعة بلقطة مؤرخة.",
      "فلتر المستخلص وتجميعه يقلصان الحجم والأداء معًا.",
      "الكامل يلتقط التعديل والحذف؛ التزايدي للإلحاقي فقط.",
      "اعرض تاريخ آخر تحديث وفعّل تنبيه فشل الجدولة.",
      "twbx يحمل البيانات؛ شاركه بحذر تسليم قاعدة.",
    ],
    takeawaysEn: [
      "Live is real-time freshness with source load; extract is speed as a dated snapshot.",
      "Extract filters and aggregation shrink size and boost performance together.",
      "Full refresh catches edits/deletes; incremental is for append-only.",
      "Show last-refresh time and enable schedule failure alerts.",
      "twbx carries data; share it with database-handover care.",
    ],
    glossary: [
      {
        term: "Extract",
        termAr: "مستخلص",
        definition: {
          ar: "مستخلص: نسخة Hyper مضغوطة سريعة مؤرخة.",
          en: "Fast compressed Hyper copy, dated.",
        },
      },
      {
        term: "Live Connection",
        termAr: "Live Connection",
        definition: {
          ar: "اتصال حي يستعلم المصدر كل تفاعل.",
          en: "Queries the source on every interaction.",
        },
      },
      {
        term: "Incremental Refresh",
        termAr: "Incremental Refresh",
        definition: {
          ar: "تحديث تزايدي يضيف الجديد فقط.",
          en: "Appends only new rows.",
        },
      },
      {
        term: "twbx",
        termAr: "twbx",
        definition: {
          ar: "حزمة مصنف مع بياناته المستخلصة.",
          en: "Packaged workbook with its extract data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Source rows: 10000 (2024-2026)\nExtract filter: Year = 2026\nExtract rows: 4000",
    quiz: [
      {
        questionAr:
          "لوحة مستخلص لم تُحدّث منذ أمس والمدير يظنها اليوم. الخلل الأهم؟",
        questionEn:
          "An extract dashboard not refreshed since yesterday, manager thinks it is today. Core flaw?",
        optionsAr: [
          "ألوان اللوحة",
          "حجم الخط",
          "عدد الرسوم",
          "غياب تاريخ تحديث ظاهر وتنبيه فشل",
        ],
        optionsEn: [
          "Dashboard colors",
          "Font size",
          "Number of charts",
          "No visible refresh date or failure alert",
        ],
        answer: 3,
        explanationAr: "القدم الصامت مضلل؛ الصدق الزمني جزء من صحة اللوحة.",
        explanationEn:
          "Silent staleness misleads; time honesty is part of dashboard correctness.",
      },
      {
        questionAr: "جدول تُعدّل صفوفه القديمة أسبوعيًا. تحديث المستخلص؟",
        questionEn:
          "A table whose old rows are edited weekly. Extract refresh?",
        optionsAr: [
          "كامل ليلتقط التعديل والحذف",
          "تزايدي لأنه أسرع دائمًا",
          "بلا تحديث أبدًا",
          "تحديث عند الشكوى فقط",
        ],
        optionsEn: [
          "Full, to catch edits and deletes",
          "Incremental, always faster",
          "Never refresh",
          "Refresh only on complaint",
        ],
        answer: 0,
        explanationAr: "التزايدي أعمى عن تعديل القديم فيفسد الأرقام بصمت.",
        explanationEn:
          "Incremental is blind to old edits and silently corrupts numbers.",
      },
      {
        questionAr: "أرسلت twbx لزميل خارجي. ماذا أرسلت فعلًا؟",
        questionEn: "You sent a twbx externally. What did you actually send?",
        optionsAr: [
          "صورة رسم فقط",
          "المصنف مع بياناته المستخلصة",
          "رابطًا آمنًا منتهيًا",
          "تعريفًا بلا بيانات",
        ],
        optionsEn: [
          "Only a chart image",
          "The workbook with its extract data",
          "A secure expiring link",
          "A definition without data",
        ],
        answer: 1,
        explanationAr: "twbx حزمة تحمل البيانات؛ معاملتها تسليم بيانات.",
        explanationEn: "twbx packages data; treat it as data handover.",
      },
      {
        questionAr: "مصدر 10000 صف وفلتر يبقي 40%. صفوف المستخلص؟",
        questionEn: "Source 10,000 rows, filter keeps 40%. Extract rows?",
        optionsAr: ["6000", "10000", "4000", "400"],
        optionsEn: ["6,000", "10,000", "4,000", "400"],
        answer: 2,
        explanationAr: "40% من 10000 تساوي 4000.",
        explanationEn: "40% of 10,000 equals 4,000.",
      },
    ],
  },
];
