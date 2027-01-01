import {
  lesson,
  type Pair,
} from "@/data/courses/excel-data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const excelUnit1Part1Lessons: CourseLesson[] = [
  lesson({
    slug: "excel-from-zero-interface-cells",
    title: p(
      "من الصفر: ما Excel؟ الواجهة (Interface) والخلايا (Cells) وأول نجاح عملي",
      "From zero: what Excel is — interface, cells, and your first success",
    ),
    summary: p(
      "بداية بلا أي خلفية: ما الجدول الإلكتروني ولماذا هو أداة المحلّل الأولى، تجهيز Excel أو بديل مجاني، جولة في الشريط (Ribbon) وشريط الصيغة (Formula Bar)، وأول جدول مبيعات تحسبه بنفسك وترى نتيجته.",
      "A no-background start: what a spreadsheet is and why it is the analyst's first tool, setting up Excel or a free alternative, a tour of the Ribbon and Formula Bar, and your first sales table computed by hand.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-us/excel/basic-tasks-in-excel",
    prerequisites: [
      p(
        "لا خلفية سابقة إطلاقًا؛ هذا أول كورسات عائلة تحليل وهندسة البيانات عمليًا ويمهّد لتحليل البيانات وPower BI.",
        "No prior background at all; practically the first course in the data analysis and engineering family, paving the way for Data Analysis and Power BI.",
      ),
      p(
        "جهاز بأي نظام؛ سنذكر بديلين مجانيين صادقين لكل خطوة مدفوعة.",
        "Any computer; we name honest free alternatives for every paid step.",
      ),
    ],
    objectives: [
      p(
        "شرح ما الخلية (Cell) والصف (Row) والعمود (Column) وورقة العمل (Worksheet) والمصنف (Workbook).",
        "Explain cell, row, column, worksheet, and workbook.",
      ),
      p(
        "التنقل في الواجهة: الشريط (Ribbon) وشريط الصيغة ومربع الاسم (Name Box).",
        "Navigate the Ribbon, Formula Bar, and Name Box.",
      ),
      p(
        "إدخال نصوص وأرقام وتواريخ وتمييز نوع كل قيمة.",
        "Enter text, numbers, and dates and tell each value's type.",
      ),
      p(
        "كتابة أول صيغة تبدأ بـ = وقراءة نتيجتها الحرفية.",
        "Write a first formula starting with = and read its literal result.",
      ),
      p(
        "اختيار الأداة: Excel المدفوع أو Excel للويب أو LibreOffice Calc أو Google Sheets بحدود كلٍّ منها.",
        "Choose your tool: paid Excel, Excel for the web, LibreOffice Calc, or Google Sheets, with each one's limits.",
      ),
    ],
    explanation: [
      p(
        "الجدول الإلكتروني (Spreadsheet) شبكة خلايا: كل خلية عنوانها حرف العمود ورقم الصف، مثل B3. تضع في الخلايا قيمًا (أرقامًا ونصوصًا وتواريخ) أو صيغًا (Formulas) تحسب من خلايا أخرى، فإذا تغيّر المدخل تغيّرت النتيجة فورًا. هذه هي قوة Excel للمحلّل: نموذج حيّ لا آلة حاسبة جامدة؛ تغيّر السعر فيتحدث الإيراد والهامش والرسم معًا.",
        "A spreadsheet is a grid of cells: each cell's address is its column letter and row number, like B3. Cells hold values (numbers, text, dates) or formulas that compute from other cells, so when an input changes the result updates instantly. That is Excel's power for analysts: a live model, not a static calculator—change the price and revenue, margin, and chart update together.",
      ),
      p(
        "الأداة الحقيقية: Microsoft Excel جزء من Microsoft 365 المدفوع باشتراك، أو رخصة دائمة (Perpetual) لإصدار واحد. البدائل المجانية بصدق: Excel للويب مجاني بحساب Microsoft لكنه أضيق (لا Power Pivot كاملًا وقدرات Power Query محدودة)، وLibreOffice Calc مجاني ومفتوح المصدر يعمل دون اتصال وفيه جداول محورية (Pivot Tables) لكن لا Power Query ولا Power Pivot ولا DAX، وGoogle Sheets مجاني بحساب Google وفيه جداول محورية وXLOOKUP لكن لا Power Query/Power Pivot وVBA لا يعمل فيه. دروس الصيغ والمحاور والرسوم تعمل في الثلاثة؛ دروس Power Query وPower Pivot وDAX تحتاج Excel سطح المكتب.",
        "The real tool: Microsoft Excel is part of paid Microsoft 365 by subscription, or a perpetual licence for one version. Honest free alternatives: Excel for the web is free with a Microsoft account but narrower (no full Power Pivot, limited Power Query), LibreOffice Calc is free and open source, works offline, has pivot tables but no Power Query, Power Pivot, or DAX, and Google Sheets is free with a Google account, has pivot tables and XLOOKUP but no Power Query/Power Pivot and VBA does not run there. Formula, pivot, and chart lessons work in all three; Power Query, Power Pivot, and DAX lessons need desktop Excel.",
      ),
      p(
        "الواجهة من الأعلى: شريط العنوان واسم الملف، ثم الشريط (Ribbon) بتبويباته Home وInsert وData وFormulas، ثم شريط الصيغة (Formula Bar) الذي يعرض محتوى الخلية المحددة الحقيقي، ومربع الاسم (Name Box) الذي يعرض عنوانها. أسفلًا تبويبات الأوراق (Sheet Tabs). القاعدة الذهبية: ما تراه في الخلية نتيجة، وما تراه في شريط الصيغة هو الحقيقة؛ انقر أي خلية واقرأ شريط الصيغة قبل تصديق الرقم.",
        "The interface from the top: title bar and file name, then the Ribbon with Home, Insert, Data, and Formulas tabs, then the Formula Bar showing the selected cell's real contents, and the Name Box showing its address. Sheet tabs sit at the bottom. The golden rule: what you see in the cell is a result; what you see in the Formula Bar is the truth—click any cell and read the Formula Bar before believing a number.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — أول جدول مبيعات",
          "Start here: an easy example first — your first sales table",
        ),
        paragraphs: [
          p(
            "افتح مصنفًا فارغًا (Blank Workbook) واكتب الجدول التالي خليةً خلية: في A1 اكتب Product وفي B1 اكتب Qty وفي C1 اكتب Price وفي D1 اكتب Revenue. ثم الصف الثاني: Keyboard و120 و45، والثالث: Mouse و80 و30. الآن في D2 اكتب الصيغة =B2*C2 واضغط Enter.",
            "Open a blank workbook and type this table cell by cell: A1 Product, B1 Qty, C1 Price, D1 Revenue. Row 2: Keyboard, 120, 45. Row 3: Mouse, 80, 30. Now in D2 type the formula =B2*C2 and press Enter.",
          ),
          p(
            "شرح خطوة بخطوة: (1) علامة = تقول لـExcel: ما بعدي صيغة لا نص. (2) B2 تعني قيمة الخلية في العمود B الصف 2 وهي 120. (3) علامة * تعني الضرب. (4) C2 هي 45. النتيجة 120×45=5400 تظهر في D2. جرّب تغيير B2 إلى 100 ولاحظ أن D2 تصبح 4500 فورًا دون لمسها — هذا هو النموذج الحي.",
            "Step by step: (1) = tells Excel what follows is a formula, not text. (2) B2 means the value in column B row 2, which is 120. (3) * means multiply. (4) C2 is 45. The result 120×45=5400 appears in D2. Change B2 to 100 and watch D2 become 4500 instantly without touching it—that is the live model.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "A1: Product   B1: Qty   C1: Price   D1: Revenue\nA2: Keyboard  B2: 120   C2: 45      D2: =B2*C2\nA3: Mouse     B3: 80    C3: 30      D3: =B3*C3",
          explanation: p(
            "الصيغة في D2 تضرب الكمية في السعر؛ انسخها إلى D3 فتحسب صفها هي.",
            "The formula in D2 multiplies quantity by price; copy it to D3 and it computes its own row.",
          ),
          expectedOutput: "D2 displays 5400\nD3 displays 2400",
        },
        table: {
          title: p(
            "قرار: أي أداة أبدأ بها؟",
            "Decision: which tool do I start with?",
          ),
          headers: [
            p("الحالة", "Situation"),
            p("الأداة", "Tool"),
            p("الحدّ الصادق", "Honest limit"),
          ],
          rows: [
            [
              p("عندي Microsoft 365", "I have Microsoft 365"),
              p("Excel سطح المكتب", "Desktop Excel"),
              p(
                "كل شيء متاح بما فيه Power Query وDAX",
                "Everything available, incl. Power Query and DAX",
              ),
            ],
            [
              p("لا أريد دفعًا الآن", "I will not pay now"),
              p("LibreOffice Calc", "LibreOffice Calc"),
              p(
                "مجاني ودون اتصال؛ بلا Power Query/DAX",
                "Free and offline; no Power Query/DAX",
              ),
            ],
            [
              p("أعمل مع فريق عن بُعد", "I collaborate remotely"),
              p("Google Sheets", "Google Sheets"),
              p(
                "مشاركة ممتازة؛ بلا Power Pivot وVBA",
                "Great sharing; no Power Pivot or VBA",
              ),
            ],
            [
              p("أريد واجهة Excel نفسها مجانًا", "I want Excel's own UI free"),
              p("Excel للويب", "Excel for the web"),
              p(
                "أضيق من سطح المكتب خصوصًا النمذجة",
                "Narrower than desktop, esp. modelling",
              ),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: احفظ بصيغة .xlsx", "Tip: save as .xlsx"),
          body: p(
            "احفظ ملفك .xlsx فهي الصيغة التي تحفظ الصيغ والجداول والمحاور؛ CSV يحفظ القيم فقط ويفقد الصيغ.",
            "Save as .xlsx, which keeps formulas, tables, and pivots; CSV keeps values only and loses formulas.",
          ),
        },
      },
      {
        title: p(
          "أنواع القيم وتنسيقها: الرقم ليس دائمًا رقمًا",
          "Value types and formatting: a number is not always a number",
        ),
        paragraphs: [
          p(
            "Excel يخمّن نوع ما تكتبه: 45 رقم يُحسب، و45% نسبة، و2026-01-15 تاريخ يُخزَّن رقمًا تسلسليًا ويُعرض تاريخًا، و'045 نص يبدأ بفاصلة عليا فيبقى كما هو. الخطر الأشهر: أرقام مخزنة كنص (Text) تبدو أرقامًا لكن SUM تتجاهلها بصمت. علامتها محاذاة يسار ومثلث أخضر صغير.",
            "Excel guesses the type of what you type: 45 is a number that calculates, 45% a percent, 2026-01-15 a date stored as a serial number and displayed as a date, and '045 text kept as-is. The classic danger: numbers stored as text look numeric but SUM silently ignores them; left alignment and a small green triangle betray them.",
          ),
          p(
            "التنسيق (Formatting) من تبويب Home مجموعة Number: عملة (Currency) وفاصلة آلاف ونسب مئوية وزيادة المنازل العشرية. التنسيق يغيّر العرض لا القيمة: 0.3333 تُعرض 33.33% وتبقى دقيقة في الحساب. لا تكتب «5400 جنيه» داخل خلية حسابية؛ اكتب 5400 ونسّقها عملة.",
            "Formatting lives on the Home tab, Number group: currency, thousand separators, percentages, decimal places. Formatting changes display, not value: 0.3333 displays as 33.33% and stays precise in calculations. Never type '5400 EGP' into a calculation cell; type 5400 and format it as currency.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "B2: 120        (number)\nC2: 45         (number)\nE2: =D2/SUM(D2:D3)   formatted as %\nF2: '00123     (text code, leading zero kept)",
          explanation: p(
            "حصة Keyboard من الإيراد: 5400 من مجموع 7800.",
            "Keyboard's revenue share: 5400 of a 7800 total.",
          ),
          expectedOutput: "E2 displays 69.23%\nF2 displays 00123",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: الأرقام كنص", "Warning: numbers as text"),
          body: p(
            "إذا كان مجموع عمود أقل مما تتوقع، افحص أولًا خلايا نصية متنكرة في زي أرقام؛ حوّلها بـ VALUE أو Data > Text to Columns.",
            "If a column total is lower than expected, first check for text cells disguised as numbers; convert with VALUE or Data > Text to Columns.",
          ),
        },
      },
      {
        title: p(
          "المراجع وإصدار المنهج: أين ترجع كمحلّل محترف",
          "References and curriculum version: where to look things up like a professional analyst",
        ),
        paragraphs: [
          p(
            "لكل درس في هذا الكورس مرجع أساسي رسمي مرتبط بموضوعه مباشرة، تجده في رابط «المصدر الرسمي» أسفل الدرس. تعلّم الرجوع إليه عادة مهنية: حين تختلف نتيجة دالة عما تتوقع، فتوثيق Microsoft الرسمي هو الحكم الأول قبل أي منتدى. وصفحة كل دالة تذكر الإصدارات التي تتوفر فيها؛ تحقق منها قبل بناء ملف لغيرك، فدوال مثل XLOOKUP غير موجودة في إصدارات أقدم من Excel 2021.",
            "Every lesson in this course has a primary official reference tied directly to its topic, in the 'official source' link at the lesson's end. Learning to consult it is a professional habit: when a function returns something unexpected, official Microsoft documentation is the first judge before any forum. Each function's page lists the versions offering it; check before building a file for someone else, since functions such as XLOOKUP do not exist in versions older than Excel 2021.",
          ),
          p(
            "المرجع الأساسي: دعم Microsoft الرسمي لبرنامج Excel بمقال لكل موضوع ودالة. قراءة إضافية للمتقدمين: Microsoft Learn لمسارات Power Query وDAX وVBA. الإصدار المستهدف: Microsoft 365 أو Excel 2021 فأحدث.",
            "Primary reference: official Microsoft Excel support with an article per topic and function. Further reading: Microsoft Learn for Power Query, DAX, and VBA paths. Target version: Microsoft 365 or Excel 2021 and later.",
          ),
        ],
        code: {
          language: "excel",
          snippet: "=XLOOKUP(\"Mona\", A2:A10, B2:B10)  # ابحث عن اسم وأعد درجته",
          explanation: p(
            "دالة حديثة نسبيًا؛ إن فتحت الملف في Excel أقدم ظهر خطأ #NAME? بدل النتيجة.",
            "A relatively modern function; opening the file in older Excel shows #NAME? instead of the result.",
          ),
          expectedOutput: "95",
        },
        callout: {
          kind: "tip",
          title: p("تحقق من الإصدار قبل مشاركة الملف", "Check the version before sharing the file"),
          body: p(
            "اسأل مستقبِل الملف عن إصدار Excel عنده، أو تجنّب الدوال الحديثة في الملفات المشتركة واسعة الانتشار.",
            "Ask the file's recipient about their Excel version, or avoid modern functions in widely shared files.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: كتابة النتيجة رقمًا ثابتًا",
          "Mistake: typing the result as a constant",
        ),
        body: p(
          "كتابة 5400 بيدك بدل =B2*C2 تجعل الجدول ميتًا؛ أي تغيير في الكمية لن ينعكس. اكتب الصيغة دائمًا.",
          "Typing 5400 by hand instead of =B2*C2 makes the table dead; quantity changes will not flow through. Always write the formula.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: خلط الإدخال بالحساب في الخلية نفسها",
          "Mistake: mixing input and calculation in one cell",
        ),
        body: p(
          "افصل المدخلات (كمية وسعر) عن الحسابات (إيراد) في أعمدة مستقلة؛ الخلط يجعل التدقيق مستحيلًا.",
          "Separate inputs (quantity, price) from calculations (revenue) in their own columns; mixing makes auditing impossible.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: تصديق الرقم دون قراءة شريط الصيغة",
          "Mistake: believing a number without reading the Formula Bar",
        ),
        body: p(
          "قد تكون الخلية رقمًا ثابتًا قديمًا لا صيغة. انقر واقرأ شريط الصيغة قبل أي قرار.",
          "The cell may be a stale constant, not a formula. Click and read the Formula Bar before any decision.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: منتج ثالث", "Exercise: a third product"),
        prompt: p(
          "أضف صفًا: Monitor كمية 40 وسعر 90، واحسب إيراده بصيغة، ثم مجموع الإيرادات الثلاثة.",
          "Add a row: Monitor, quantity 40, price 90; compute its revenue with a formula, then the total of all three.",
        ),
        requirements: [
          p("صيغة في D4 لا رقم ثابت.", "A formula in D4, not a constant."),
          p("مجموع بصيغة SUM.", "A total using SUM."),
        ],
        hint: p(
          "D4 تساوي B4 في C4، والمجموع SUM(D2:D4).",
          "D4 equals B4 times C4; the total is SUM(D2:D4).",
        ),
        solution: {
          language: "excel",
          code: "D4: =B4*C4        -> 3600\nD5: =SUM(D2:D4)   -> 11400",
          explanation: p(
            "40×90=3600، والمجموع 5400+2400+3600=11400.",
            "40×90=3600, and the total is 5400+2400+3600=11400.",
          ),
        },
      },
      {
        title: p("تمرين: حصة كل منتج", "Exercise: each product's share"),
        prompt: p(
          "احسب حصة Mouse من إجمالي الإيراد 7800 كنسبة مئوية بصيغة.",
          "Compute Mouse's share of the 7800 total revenue as a percentage formula.",
        ),
        requirements: [
          p(
            "صيغة قسمة وتنسيق نسبة.",
            "A division formula formatted as percent.",
          ),
        ],
        hint: p(
          "إيراد Mouse في D3 مقسومًا على SUM(D2:D3).",
          "Mouse revenue in D3 divided by SUM(D2:D3).",
        ),
        solution: {
          language: "excel",
          code: "E3: =D3/SUM(D2:D3)   -> 30.77%",
          explanation: p(
            "2400÷7800=0.3077 تُعرض 30.77%.",
            "2400÷7800=0.3077, displayed as 30.77%.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "الخلية عنوانها عمود وصف، والصيغة تبدأ بـ =.",
        "A cell's address is column plus row; a formula starts with =.",
      ),
      p(
        "شريط الصيغة يعرض الحقيقة، والخلية تعرض النتيجة.",
        "The Formula Bar shows the truth; the cell shows the result.",
      ),
      p(
        "Excel مدفوع؛ Calc وSheets بديلان مجانيان بحدود معلنة في Power Query وDAX.",
        "Excel is paid; Calc and Sheets are free alternatives with stated Power Query/DAX limits.",
      ),
      p(
        "التنسيق يغيّر العرض لا القيمة.",
        "Formatting changes display, not value.",
      ),
      p(
        "افصل المدخلات عن الحسابات من أول جدول.",
        "Separate inputs from calculations from your first table.",
      ),
    ],
    glossary: [
      [
        "Workbook",
        "ملف Excel الذي يضم أوراقًا.",
        "The Excel file containing sheets.",
      ],
      [
        "Worksheet",
        "ورقة شبكية واحدة داخل المصنف.",
        "One grid sheet inside a workbook.",
      ],
      [
        "Formula Bar",
        "شريط يعرض محتوى الخلية الحقيقي.",
        "Bar showing a cell's real contents.",
      ],
      [
        "Ribbon",
        "شريط التبويبات والأوامر أعلى النافذة.",
        "The tabbed command bar at the top.",
      ],
      ["Cell reference", "عنوان خلية مثل B2.", "A cell address like B2."],
    ],
    code: "D2: =B2*C2          -> 5400\nD3: =B3*C3          -> 2400\nD4: =SUM(D2:D3)     -> 7800",
    quiz: [
      {
        question: p(
          "غيّرت كمية Keyboard من 120 إلى 100 ولم يتغير الإيراد المعروض. الأرجح؟",
          "You changed Keyboard quantity from 120 to 100 but revenue did not change. Most likely?",
        ),
        options: [
          p(
            "الإيراد رقم ثابت مكتوب يدويًا لا صيغة",
            "Revenue is a hand-typed constant, not a formula",
          ),
          p("Excel يحتاج إعادة تشغيل", "Excel needs restarting"),
          p("السعر أصبح نصًا", "The price became text"),
          p("الورقة محمية حتمًا", "The sheet must be protected"),
        ],
        answer: 0,
        explanation: p(
          "الصيغة وحدها تتحدث مع المدخلات؛ الرقم الثابت جامد.",
          "Only a formula updates with inputs; a constant is frozen.",
        ),
      },
      {
        question: p(
          "فريق بلا ميزانية يحتاج جداول محورية وصيغًا دون اتصال. الأنسب؟",
          "A team with no budget needs pivot tables and formulas offline. Best fit?",
        ),
        options: [
          p("Microsoft 365 المدفوع", "Paid Microsoft 365"),
          p("LibreOffice Calc المجاني", "Free LibreOffice Calc"),
          p("Excel للويب دون حساب", "Excel for the web without an account"),
          p("لا يوجد حل", "No solution exists"),
        ],
        answer: 1,
        explanation: p(
          "Calc مجاني ويعمل دون اتصال وفيه محاور؛ حدوده Power Query وDAX.",
          "Calc is free, offline, and has pivots; its limits are Power Query and DAX.",
        ),
      },
      {
        question: p(
          "مجموع عمود مبيعات أقل من المتوقع وخلاياه محاذاة لليسار. التشخيص؟",
          "A sales column total is too low and its cells are left-aligned. Diagnosis?",
        ),
        options: [
          p("SUM معطلة", "SUM is broken"),
          p("العمود مخفي جزئيًا حتمًا", "The column must be partly hidden"),
          p(
            "أرقام مخزنة كنص تتجاهلها SUM",
            "Numbers stored as text, ignored by SUM",
          ),
          p("التنسيق عملة يمنع الجمع", "Currency formatting blocks summing"),
        ],
        answer: 2,
        explanation: p(
          "المحاذاة اليسرى علامة نص؛ حوّل القيم لأرقام حقيقية.",
          "Left alignment signals text; convert the values to real numbers.",
        ),
      },
      {
        question: p(
          "خلية تعرض 33.33% وقيمتها في شريط الصيغة 0.333333. هذا يعني؟",
          "A cell shows 33.33% and the Formula Bar shows 0.333333. That means?",
        ),
        options: [
          p("القيمة فقدت دقتها", "The value lost precision"),
          p("الخلية نصية", "The cell is text"),
          p("الصيغة خاطئة", "The formula is wrong"),
          p(
            "التنسيق غيّر العرض والقيمة الدقيقة محفوظة",
            "Formatting changed display; the precise value is kept",
          ),
        ],
        answer: 3,
        explanation: p(
          "النسبة المئوية تنسيق عرض؛ الحساب يستخدم القيمة الكاملة.",
          "Percent is display formatting; calculation uses the full value.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-references-fill",
    title: p(
      "المراجع (References): نسبي (Relative) ومطلق (Absolute) ومختلط (Mixed) والتعبئة (Fill)",
      "References: relative, absolute, mixed, and fill",
    ),
    summary: p(
      "سرّ نسخ الصيغ دون كسرها: لماذا تتحرك المراجع عند النسخ، ومتى تثبّتها بعلامة $، وكيف تبني جدول خصم ونسبة ضريبة واحدة تخدم كل الصفوف.",
      "The secret of copying formulas without breaking them: why references move when copied, when to pin them with $, and how one tax rate can serve every row.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-us/excel/create-or-change-a-cell-reference",
    prerequisites: [
      p(
        "الدرس الأول: خلايا وصيغة ضرب بسيطة.",
        "Lesson 1: cells and a simple multiplication formula.",
      ),
    ],
    objectives: [
      p(
        "تفسير تحرك المرجع النسبي عند النسخ لأسفل ولليمين.",
        "Explain how a relative reference moves when copied down and right.",
      ),
      p(
        "تثبيت خلية كاملة بـ $B$1 وعمود أو صف فقط بمرجع مختلط.",
        "Pin a whole cell with $B$1, or only a column/row with a mixed reference.",
      ),
      p(
        "استخدام مقبض التعبئة (Fill Handle) وCtrl+D وCtrl+R.",
        "Use the Fill Handle and Ctrl+D / Ctrl+R.",
      ),
      p(
        "بناء نموذج بمعامل واحد (ضريبة/خصم) في خلية إعدادات.",
        "Build a model with one parameter (tax/discount) in a settings cell.",
      ),
      p(
        "تشخيص صيغة منسوخة انزلقت مراجعها.",
        "Diagnose a copied formula whose references slipped.",
      ),
    ],
    explanation: [
      p(
        "عند نسخ =B2*C2 من D2 إلى D3 تصبح =B3*C3 تلقائيًا؛ هذا المرجع النسبي (Relative Reference): Excel يحفظ العلاقة «خليتين لليسار × خلية لليسار» لا العنوان المطلق. هذا سلوك مرغوب في أعمدة الحساب المتكررة، وكارثة حين تشير الصيغة إلى خلية إعدادات واحدة يجب ألا تتحرك.",
        "Copying =B2*C2 from D2 to D3 becomes =B3*C3 automatically; that is a relative reference: Excel stores the relationship 'two cells left × one cell left', not an absolute address. Desirable in repeating calculation columns, disastrous when the formula points at one settings cell that must not move.",
      ),
      p(
        "علامة $ تثبّت ما بعدها: $B$1 يثبّت العمود والصف، وB$1 يثبّت الصف فقط (يتحرك العمود عند النسخ يمينًا)، و$B1 يثبّت العمود فقط. زر F4 يبدّل بين الحالات الأربع أثناء تحرير الصيغة. القاعدة العملية: أي معامل عام — نسبة ضريبة، سعر صرف، حد خصم — يعيش في خلية إعدادات واحدة ويُشار إليه بمرجع مطلق، فتغيّره مرة فيتحدث النموذج كله.",
        "The $ sign pins what follows it: $B$1 pins column and row, B$1 pins only the row (column moves when copying right), $B1 pins only the column. F4 cycles the four states while editing. Practical rule: any global parameter—tax rate, exchange rate, discount threshold—lives in one settings cell referenced absolutely, so you change it once and the whole model updates.",
      ),
      p(
        "التعبئة (Fill): اسحب المربع الصغير أسفل يمين الخلية المحددة (Fill Handle) أو حدّد النطاق واضغط Ctrl+D للتعبئة لأسفل وCtrl+R لليمين. النقر المزدوج على مقبض التعبئة يملأ حتى نهاية العمود المجاور. قبل التعبئة الطويلة تحقق من أول صيغة وآخر صيغة بعدها؛ الانزلاق يظهر في الطرفين.",
        "Fill: drag the small square at the selected cell's bottom-right (Fill Handle), or select the range and press Ctrl+D to fill down, Ctrl+R to fill right. Double-clicking the fill handle fills to the end of the adjacent column. Before a long fill, verify the first formula and, after filling, the last one; slippage shows at the ends.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — ضريبة واحدة لكل الصفوف",
          "Start here: an easy example first — one tax rate for all rows",
        ),
        paragraphs: [
          p(
            "ضع نسبة الضريبة في B1 واكتب 14%. إيراداتنا في D2=5400 وD3=2400. في E2 اكتب =D2*(1+$B$1). شرح خطوة بخطوة: (1) D2 إيراد الصف نفسه نسبي يتحرك مع النسخ. (2) $B$1 نسبة الضريبة مثبّتة لا تتحرك. (3) (1+النسبة) يعني السعر شامل الضريبة. النتيجة 5400×1.14=6156.",
            "Put the tax rate in B1 as 14%. Revenues are D2=5400 and D3=2400. In E2 type =D2*(1+$B$1). Step by step: (1) D2 is this row's revenue, relative, moving with the copy. (2) $B$1 is the pinned tax rate. (3) (1+rate) means tax-inclusive. The result is 5400×1.14=6156.",
          ),
          p(
            "انسخ E2 إلى E3: تصبح =D3*(1+$B$1) والنتيجة 2400×1.14=2736. لو كتبت B1 بلا $ لأصبحت في E3 تشير إلى B2 الفارغة أو الخاطئة وانهار الحساب بصمت. جرّب تغيير B1 إلى 10% ولاحظ تحديث الصفين معًا.",
            "Copy E2 to E3: it becomes =D3*(1+$B$1), result 2400×1.14=2736. Without the $, E3 would point at B2—empty or wrong—and the calculation would silently collapse. Change B1 to 10% and watch both rows update together.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "B1: 14%   (tax rate, settings cell)\nE2: =D2*(1+$B$1)   -> 6156\nE3: =D3*(1+$B$1)   -> 2736   (copied down)",
          explanation: p(
            "المرجع النسبي تحرك من D2 إلى D3 والمطلق بقي $B$1.",
            "The relative reference moved D2 to D3; the absolute stayed $B$1.",
          ),
          expectedOutput: "E2 displays 6156\nE3 displays 2736",
        },
        table: {
          title: p(
            "قرار: أي مرجع أستخدم؟",
            "Decision: which reference do I use?",
          ),
          headers: [
            p("الحالة", "Situation"),
            p("المرجع", "Reference"),
            p("مثال", "Example"),
          ],
          rows: [
            [
              p("قيمة الصف نفسه", "This row's own value"),
              p("نسبي B2", "Relative B2"),
              p("=B2*C2 تُنسخ لأسفل", "=B2*C2 copied down"),
            ],
            [
              p("معامل عام واحد", "One global parameter"),
              p("مطلق $B$1", "Absolute $B$1"),
              p("نسبة ضريبة أو سعر صرف", "Tax rate or exchange rate"),
            ],
            [
              p("عناوين صف ثابتة ونسخ يمينًا", "Fixed row headers, copy right"),
              p("مختلط B$1", "Mixed B$1"),
              p(
                "جدول ضرب أو نسب أعمدة",
                "Multiplication table or column rates",
              ),
            ],
            [
              p(
                "عناوين عمود ثابتة ونسخ لأسفل",
                "Fixed column headers, copy down",
              ),
              p("مختلط $B1", "Mixed $B1"),
              p("معدلات لكل منتج", "Rates per product"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: F4 أثناء الكتابة", "Tip: F4 while typing"),
          body: p(
            "اكتب B1 ثم اضغط F4 مرة واحدة فيصبح $B$1؛ أسرع من كتابة الدولارات يدويًا وأقل خطأ.",
            "Type B1 then press F4 once to get $B$1; faster and safer than typing dollars by hand.",
          ),
        },
      },
      {
        title: p(
          "المرجع المختلط وجدول الأسعار",
          "Mixed references and a price table",
        ),
        paragraphs: [
          p(
            "جدول خصومات: أسعار في العمود B ونسب خصم في الصف الأول (0% و10% و20%). صيغة واحدة تُنسخ في الاتجاهين: =$B2*(1-C$1). هنا $B2 يثبّت عمود السعر ويترك الصف يتحرك لأسفل، وC$1 يثبّت صف النسبة ويترك العمود يتحرك يمينًا. هذا هو الاستخدام الكلاسيكي للمختلط.",
            "A discount table: prices in column B, discount rates in row 1 (0%, 10%, 20%). One formula copied both ways: =$B2*(1-C$1). Here $B2 pins the price column while the row moves down, and C$1 pins the rate row while the column moves right. The classic mixed-reference use.",
          ),
          p(
            "لسعر 45: بلا خصم 45، وبخصم 10% يصبح 40.5، وبخصم 20% يصبح 36. تحقق دائمًا من خلية الزاوية البعيدة بعد التعبئة في الاتجاهين؛ إن صحّت الزوايا الأربع صحّ الجدول غالبًا.",
            "For price 45: no discount 45, 10% off gives 40.5, 20% off gives 36. Always check the far corner cell after filling both ways; if all four corners are right, the table usually is.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "C2: =$B2*(1-C$1)   price 45, rates 0% / 10% / 20%\n-> 45 | 40.5 | 36",
          explanation: p(
            "صيغة واحدة تخدم الجدول كله بمرجعين مختلطين.",
            "One formula serves the whole table with two mixed references.",
          ),
          expectedOutput: "Row for price 45 displays: 45, 40.5, 36",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: النسخ فوق الصيغ", "Warning: copying over formulas"),
          body: p(
            "اللصق العادي فوق خلايا صيغ يستبدلها بقيم أو صيغ منقولة المراجع؛ استخدم Paste Special > Values حين تريد القيم فقط عن قصد.",
            "Ordinary paste over formula cells replaces them; use Paste Special > Values when you deliberately want values only.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: معامل عام بمرجع نسبي",
          "Mistake: global parameter with a relative reference",
        ),
        body: p(
          "نسبة الضريبة بلا $ تنزلق مع كل صف فتقرأ خلايا فارغة. ثبّتها $B$1 دائمًا.",
          "An unpinned tax rate slips each row and reads empty cells. Always pin it as $B$1.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: تثبيت كل شيء خوفًا",
          "Mistake: pinning everything out of fear",
        ),
        body: p(
          "=$B$2*$C$2 المنسوخة تعطي الرقم نفسه في كل صف. ثبّت فقط ما يجب ألا يتحرك.",
          "A copied =$B$2*$C$2 gives the same number every row. Pin only what must not move.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: تعبئة طويلة دون فحص الطرف الأخير",
          "Mistake: long fill without checking the far end",
        ),
        body: p(
          "انزلاق مرجع واحد يتضخم عبر آلاف الصفوف بصمت. افحص أول وآخر صيغة.",
          "One slipped reference silently scales across thousands of rows. Check first and last formulas.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: خصم موحد", "Exercise: uniform discount"),
        prompt: p(
          "نسبة خصم 10% في B1 وإيرادات 5400 و2400 في D2 وD3. اكتب صيغة السعر بعد الخصم في E2 تُنسخ إلى E3.",
          "Discount 10% in B1; revenues 5400 and 2400 in D2 and D3. Write the after-discount formula in E2, copyable to E3.",
        ),
        requirements: [
          p(
            "مرجع مطلق لنسبة الخصم.",
            "Absolute reference for the discount rate.",
          ),
        ],
        hint: p(
          "الإيراد في (1 ناقص النسبة المثبتة).",
          "Revenue times (1 minus the pinned rate).",
        ),
        solution: {
          language: "excel",
          code: "E2: =D2*(1-$B$1)  -> 4860\nE3: =D3*(1-$B$1)  -> 2160",
          explanation: p(
            "5400×0.9=4860 و2400×0.9=2160.",
            "5400×0.9=4860 and 2400×0.9=2160.",
          ),
        },
      },
      {
        title: p("تمرين: تشخيص انزلاق", "Exercise: diagnose the slip"),
        prompt: p(
          "صيغة E2 هي =D2*(1+B1) نُسخت إلى E5 فأعطت قيمة غريبة. ما صيغة E5 ولماذا؟ وما الإصلاح؟",
          "E2 holds =D2*(1+B1), copied to E5 giving a strange value. What is E5's formula and why? What is the fix?",
        ),
        requirements: [
          p(
            "ذكر الصيغة المنزلقة والإصلاح بـ $.",
            "State the slipped formula and the $ fix.",
          ),
        ],
        hint: p(
          "كل مرجع نسبي ينزل 3 صفوف.",
          "Every relative reference moves down 3 rows.",
        ),
        solution: {
          language: "excel",
          code: "E5 became =D5*(1+B4)  (B1 slipped to B4)\nFix E2: =D2*(1+$B$1) then refill",
          explanation: p(
            "B4 ليست نسبة الضريبة؛ التثبيت يمنع الانزلاق.",
            "B4 is not the tax rate; pinning prevents the slip.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "النسبي يتحرك مع النسخ، والمطلق $ يثبّت.",
        "Relative moves when copied; $ pins.",
      ),
      p(
        "المعاملات العامة في خلية إعدادات بمرجع مطلق.",
        "Global parameters live in a settings cell, referenced absolutely.",
      ),
      p(
        "المختلط يثبّت صفًا أو عمودًا لجداول الاتجاهين.",
        "Mixed references pin a row or column for two-way tables.",
      ),
      p(
        "F4 يبدّل حالات التثبيت أثناء التحرير.",
        "F4 cycles pinning states while editing.",
      ),
      p(
        "افحص أول وآخر صيغة بعد أي تعبئة.",
        "Check first and last formulas after any fill.",
      ),
    ],
    glossary: [
      [
        "Relative reference",
        "مرجع يتحرك عند النسخ.",
        "A reference that moves when copied.",
      ],
      [
        "Absolute reference",
        "مرجع مثبّت بـ $ لا يتحرك.",
        "A $-pinned reference that never moves.",
      ],
      [
        "Mixed reference",
        "تثبيت صف أو عمود فقط.",
        "Pinning only a row or only a column.",
      ],
      [
        "Fill Handle",
        "مربع التعبئة أسفل يمين الخلية.",
        "The fill square at a cell's bottom-right.",
      ],
      [
        "Parameter cell",
        "خلية إعدادات لمعامل عام واحد.",
        "Settings cell for one global parameter.",
      ],
    ],
    code: "B1: 14%\nE2: =D2*(1+$B$1)  -> 6156\nE3: =D3*(1+$B$1)  -> 2736",
    quiz: [
      {
        question: p(
          "نُسخت =A2*$B$1 من C2 إلى C5. صيغة C5؟",
          "=A2*$B$1 copied from C2 to C5. C5's formula?",
        ),
        options: [
          p("=A2*$B$1", "=A2*$B$1"),
          p("=A5*$B$1", "=A5*$B$1"),
          p("=A5*$B$4", "=A5*$B$4"),
          p("=D5*$B$1", "=D5*$B$1"),
        ],
        answer: 1,
        explanation: p(
          "النسبي A2 نزل إلى A5 والمطلق بقي.",
          "Relative A2 moved to A5; the absolute stayed.",
        ),
      },
      {
        question: p(
          "كل صفوف عمود الخصم تعطي الرقم نفسه تمامًا. السبب الأرجح؟",
          "Every row of the discount column shows the identical number. Likely cause?",
        ),
        options: [
          p("الخصم صفر", "The discount is zero"),
          p("العمود نصي", "The column is text"),
          p(
            "ثُبّتت مراجع الصفوف كلها بـ $ خطأً",
            "Row references were all wrongly $-pinned",
          ),
          p("Excel في وضع يدوي حتمًا", "Excel must be in manual mode"),
        ],
        answer: 2,
        explanation: p(
          "التثبيت الزائد يجمّد الصيغة على صف واحد.",
          "Over-pinning freezes the formula on one row.",
        ),
      },
      {
        question: p(
          "جدول أسعار يُنسخ يمينًا ولأسفل ونسب الخصم في الصف الأول. تثبيت النسبة؟",
          "A price table copied right and down, discount rates in row 1. How to pin the rate?",
        ),
        options: [
          p("$C$1 تثبّت كل شيء", "$C$1 pins everything"),
          p("C1 بلا تثبيت", "C1 unpinned"),
          p("$C1 تثبّت العمود", "$C1 pins the column"),
          p("C$1 تثبّت الصف وتترك العمود", "C$1 pins the row, frees the column"),
        ],
        answer: 3,
        explanation: p(
          "النسبة يجب أن تتحرك يمينًا بين الأعمدة ولا تنزل.",
          "The rate must move right across columns but never down.",
        ),
      },
      {
        question: p(
          "غيّرت سعر الصرف في خلية الإعدادات فتحدثت تقارير كثيرة فورًا. هذا لأن؟",
          "You changed the exchange rate in the settings cell and many reports updated instantly because?",
        ),
        options: [
          p(
            "الصيغ تشير إليها بمرجع مطلق واحد",
            "Formulas point to it with one absolute reference",
          ),
          p("الأرقام منسوخة كقيم", "Numbers were pasted as values"),
          p("الملف محفوظ سحابيًا", "The file is cloud-saved"),
          p("التنسيق شرطي", "Conditional formatting"),
        ],
        answer: 0,
        explanation: p(
          "مرجع واحد مشترك يعني تحديثًا واحدًا يعمّ النموذج.",
          "One shared reference means one change updates the model.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-arithmetic-aggregate-formulas",
    title: p(
      "الصيغ الحسابية والتجميعية (Aggregate Formulas): SUM وAVERAGE وSUMIFS وCOUNTIFS",
      "Arithmetic and aggregate formulas: SUM, AVERAGE, SUMIFS, COUNTIFS",
    ),
    summary: p(
      "من العمليات الأربع وأولوية الحساب إلى التجميع بشرط: مجموع ومتوسط وعدد وأكبر وأصغر، ثم SUMIFS وCOUNTIFS وAVERAGEIFS لأسئلة مثل «إيراد منطقة الشمال فقط».",
      "From the four operations and calculation order to conditional aggregation: sum, average, count, max, min, then SUMIFS, COUNTIFS, and AVERAGEIFS for questions like 'North region revenue only'.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-us/excel/excel-functions-by-category",
    prerequisites: [
      p(
        "مراجع نسبية ومطلقة من الدرس السابق.",
        "Relative and absolute references from the previous lesson.",
      ),
    ],
    objectives: [
      p(
        "تطبيق أولوية العمليات والأقواس بلا مفاجآت.",
        "Apply operator precedence and parentheses without surprises.",
      ),
      p(
        "استخدام SUM وAVERAGE وCOUNT وCOUNTA وMAX وMIN وMEDIAN.",
        "Use SUM, AVERAGE, COUNT, COUNTA, MAX, MIN, MEDIAN.",
      ),
      p(
        "التجميع بشرط واحد أو أكثر بـ SUMIFS وCOUNTIFS وAVERAGEIFS.",
        "Aggregate with one or more conditions using SUMIFS, COUNTIFS, AVERAGEIFS.",
      ),
      p(
        "حساب النسب والنمو والهامش بصيغ صحيحة المقام.",
        "Compute shares, growth, and margin with the right denominator.",
      ),
      p(
        "التمييز بين متوسط المتوسطات والمتوسط المرجح (Weighted Average).",
        "Distinguish average-of-averages from weighted average.",
      ),
    ],
    explanation: [
      p(
        "العمليات: + و- و* و/ و^ للأس، والأقواس أولًا ثم الأس ثم الضرب والقسمة ثم الجمع والطرح. =2+3*4 تساوي 14 لا 20. النسبة المئوية في الصيغة رقم عشري: 14% هي 0.14. القسمة على صفر تعطي #DIV/0! وسنعالجها لاحقًا بـ IFERROR.",
        "Operators: + - * / and ^ for power; parentheses first, then power, then multiply/divide, then add/subtract. =2+3*4 is 14, not 20. A percent in a formula is a decimal: 14% is 0.14. Division by zero gives #DIV/0!, handled later with IFERROR.",
      ),
      p(
        "دوال التجميع تأخذ نطاقًا (Range) مثل D2:D5: SUM للمجموع، AVERAGE للمتوسط الحسابي، COUNT لعدّ الأرقام فقط، COUNTA لعدّ غير الفارغ، MAX وMIN للطرفين، MEDIAN للوسيط المقاوم للشاذات. انتبه: AVERAGE تتجاهل الفارغ والنص، فمتوسط عمود فيه فراغات ليس مجموعًا على عدد الصفوف.",
        "Aggregate functions take a range like D2:D5: SUM total, AVERAGE mean, COUNT numbers only, COUNTA non-empty, MAX/MIN extremes, MEDIAN the outlier-resistant middle. Note AVERAGE ignores blanks and text, so an average over gaps is not total divided by row count.",
      ),
      p(
        'التجميع الشرطي قلب تحليل Excel: SUMIFS(نطاق المجموع، نطاق الشرط، الشرط) وCOUNTIFS وAVERAGEIFS بالنمط نفسه، وتقبل شروطًا متعددة ومعايير مثل ">=1000" و"<>Cancelled". ترتيب وسائط SUMIFS يختلف عن SUMIF القديمة؛ استخدم صيغة IFS دائمًا لاتساقها.',
        'Conditional aggregation is the heart of Excel analysis: SUMIFS(sum_range, criteria_range, criteria), COUNTIFS, AVERAGEIFS in the same pattern, accepting multiple conditions and criteria like ">=1000" and "<>Cancelled". SUMIFS argument order differs from legacy SUMIF; always use the IFS forms for consistency.',
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — مجموع ومتوسط وحصة",
          "Start here: an easy example first — total, average, share",
        ),
        paragraphs: [
          p(
            "إيرادات ثلاثة منتجات في D2:D4 هي 5400 و2400 و3600. (1) المجموع =SUM(D2:D4) يعطي 11400. (2) المتوسط =AVERAGE(D2:D4) يعطي 3800. (3) حصة الأول =D2/SUM(D2:D4) تعطي 47.37%. لاحظ أن SUM داخل صيغة الحصة بلا $؛ عند نسخها لأسفل يجب تثبيت النطاق $D$2:$D$4 وإلا انزلق المقام.",
            "Three product revenues in D2:D4 are 5400, 2400, 3600. (1) Total =SUM(D2:D4) gives 11400. (2) Average =AVERAGE(D2:D4) gives 3800. (3) First share =D2/SUM(D2:D4) gives 47.37%. Note SUM inside the share has no $; copying down requires pinning $D$2:$D$4 or the denominator slips.",
          ),
          p(
            "النمو (Growth) = (الجديد-القديم)/القديم: من 11000 إلى 13200 نمو 20%. والهامش (Margin) = (السعر-التكلفة)/السعر: سعر 450 وتكلفة 300 هامشه 33.33% لا 50%؛ الخلط بين الهامش والزيادة على التكلفة (Markup) خطأ تسعير كلاسيكي.",
            "Growth = (new-old)/old: from 11000 to 13200 is 20% growth. Margin = (price-cost)/price: price 450, cost 300 gives 33.33% margin, not 50%; confusing margin with markup is a classic pricing error.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "=SUM(D2:D4)        -> 11400\n=AVERAGE(D2:D4)    -> 3800\n=D2/SUM($D$2:$D$4) -> 47.37%\n=(13200-11000)/11000 -> 20%",
          explanation: p(
            "مجموع ومتوسط وحصة ونمو بأربع صيغ قصيرة.",
            "Total, average, share, and growth in four short formulas.",
          ),
          expectedOutput: "11400, 3800, 47.37%, 20%",
        },
        table: {
          title: p(
            "قرار: أي دالة تجميع؟",
            "Decision: which aggregate function?",
          ),
          headers: [
            p("السؤال", "Question"),
            p("الدالة", "Function"),
            p("تنبيه", "Caution"),
          ],
          rows: [
            [
              p("كم الإجمالي؟", "What is the total?"),
              p("SUM", "تتجاهل النص بصمت"),
            ],
            [
              p("كم المتوسط النموذجي؟", "What is the typical value?"),
              p("AVERAGE أو MEDIAN", "الوسيط يقاوم الشاذات"),
            ],
            [
              p("كم صفًا رقميًا؟", "How many numeric rows?"),
              p("COUNT", "COUNTA تعد النص أيضًا"),
            ],
            [
              p("إجمالي بشرط؟", "Total with a condition?"),
              p("SUMIFS", "ترتيب الوسائط: مجموع ثم شروط"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: شريط الحالة يفحص بسرعة",
            "Tip: the status bar checks fast",
          ),
          body: p(
            "حدّد نطاقًا فيعرض شريط الحالة أسفل النافذة مجموعه ومتوسطه وعدده فورًا دون صيغة.",
            "Select a range and the status bar instantly shows its sum, average, and count with no formula.",
          ),
        },
      },
      {
        title: p(
          "SUMIFS وCOUNTIFS على طلبات حقيقية الشكل",
          "SUMIFS and COUNTIFS on realistic orders",
        ),
        paragraphs: [
          p(
            'جدول طلبات: المنطقة في B والحالة في C والإيراد في D. إيراد الشمال المدفوع فقط: =SUMIFS(D2:D9,B2:B9,"North",C2:C9,"Paid"). وعدد طلبات الشمال: =COUNTIFS(B2:B9,"North"). ومتوسط طلب الشمال المدفوع: =AVERAGEIFS بالنمط نفسه. المعيار النصي بين علامتي تنصيص، ومعيار المقارنة مثل ">=1000".',
            'Orders table: region in B, status in C, revenue in D. Paid North revenue only: =SUMIFS(D2:D9,B2:B9,"North",C2:C9,"Paid"). North order count: =COUNTIFS(B2:B9,"North"). Average paid North order: =AVERAGEIFS in the same pattern. Text criteria go in quotes; comparison criteria look like ">=1000".',
          ),
          p(
            "المتوسط المرجح: منتجان بمتوسطي سعر 100 (10 وحدات) و50 (20 وحدة) متوسطهما الحقيقي (10×100+20×50)/30=66.67 لا 75. متوسط المتوسطات بلا أوزان يكذب كلما اختلفت الأحجام؛ اجمع البسط والمقام منفصلين دائمًا.",
            "Weighted average: two products averaging 100 (10 units) and 50 (20 units) truly average (10×100+20×50)/30=66.67, not 75. Unweighted average-of-averages lies whenever sizes differ; always sum numerator and denominator separately.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            '=SUMIFS(D2:D9,B2:B9,"North",C2:C9,"Paid")\n=COUNTIFS(B2:B9,"North")\n=(10*100+20*50)/30  -> 66.67',
          explanation: p(
            "تجميع بشرطين ومتوسط مرجح صحيح.",
            "Two-condition aggregation and a correct weighted average.",
          ),
          expectedOutput: "Weighted average displays 66.67",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: نطاقات غير متساوية الطول",
            "Warning: unequal range lengths",
          ),
          body: p(
            "SUMIFS تتطلب نطاقات بالحجم نفسه وإلا أعطت #VALUE!؛ حدّد الأعمدة كاملة داخل جدول Excel لاحقًا لتفادي ذلك.",
            "SUMIFS requires equal-sized ranges or returns #VALUE!; whole-column table references later avoid this.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p("خطأ: متوسط المتوسطات", "Mistake: average of averages"),
        body: p(
          "متوسط نسب فروع مختلفة الحجم بلا ترجيح يضلّل القرار. اجمع الأصول واقسم.",
          "Averaging branch rates of different sizes unweighted misleads decisions. Sum the raw totals and divide.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: هامش محسوب على التكلفة",
          "Mistake: margin computed on cost",
        ),
        body: p(
          "(450-300)/300=50% زيادة على التكلفة لا هامش؛ الهامش على السعر 33.33%.",
          "(450-300)/300=50% is markup, not margin; margin on price is 33.33%.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: مقام منزلق في صيغة الحصة",
          "Mistake: slipping denominator in share formulas",
        ),
        body: p(
          "نسخ =D2/SUM(D2:D4) لأسفل يحرّك النطاق؛ ثبّته $D$2:$D$4.",
          "Copying =D2/SUM(D2:D4) down moves the range; pin $D$2:$D$4.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: إيراد منطقة", "Exercise: region revenue"),
        prompt: p(
          "مناطق في B2:B5: North,North,South,North وإيرادات D2:D5: 5400,3600,2400,1800. احسب إيراد North وعدد طلباتها.",
          "Regions B2:B5: North,North,South,North; revenues D2:D5: 5400,3600,2400,1800. Compute North revenue and order count.",
        ),
        requirements: [p("SUMIFS وCOUNTIFS.", "SUMIFS and COUNTIFS.")],
        hint: p(
          'الشرط "North" على نطاق المنطقة.',
          'Criterion "North" on the region range.',
        ),
        solution: {
          language: "excel",
          code: '=SUMIFS(D2:D5,B2:B5,"North")  -> 10800\n=COUNTIFS(B2:B5,"North")      -> 3',
          explanation: p(
            "5400+3600+1800=10800 في 3 طلبات.",
            "5400+3600+1800=10800 across 3 orders.",
          ),
        },
      },
      {
        title: p("تمرين: نمو وهامش", "Exercise: growth and margin"),
        prompt: p(
          "إيراد من 9000 إلى 10800، ومنتج سعره 200 وتكلفته 150. احسب النمو والهامش.",
          "Revenue from 9000 to 10800; a product priced 200 costing 150. Compute growth and margin.",
        ),
        requirements: [
          p("صيغتان بمقام صحيح.", "Two formulas with correct denominators."),
        ],
        hint: p(
          "النمو على القديم والهامش على السعر.",
          "Growth over old; margin over price.",
        ),
        solution: {
          language: "excel",
          code: "=(10800-9000)/9000  -> 20%\n=(200-150)/200      -> 25%",
          explanation: p(
            "نمو 20% وهامش 25% لا 33%.",
            "20% growth and 25% margin, not 33%.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "الأقواس ثم الأس ثم الضرب والقسمة ثم الجمع.",
        "Parentheses, power, multiply/divide, then add/subtract.",
      ),
      p("AVERAGE تتجاهل الفارغ والنص.", "AVERAGE ignores blanks and text."),
      p(
        "SUMIFS: نطاق المجموع أولًا ثم أزواج الشرط.",
        "SUMIFS: sum range first, then criteria pairs.",
      ),
      p(
        "الهامش على السعر والنمو على القديم.",
        "Margin over price; growth over old.",
      ),
      p("لا متوسط متوسطات بلا أوزان.", "No unweighted average of averages."),
    ],
    glossary: [
      ["Range", "نطاق خلايا مثل D2:D5.", "A cell range like D2:D5."],
      [
        "Criteria",
        'شرط التجميع مثل "North".',
        'Aggregation condition like "North".',
      ],
      [
        "Weighted average",
        "متوسط مرجح بأحجام المجموعات.",
        "Average weighted by group sizes.",
      ],
      ["Margin", "(السعر-التكلفة)/السعر.", "(price-cost)/price."],
      [
        "Median",
        "القيمة الوسطى المقاومة للشاذات.",
        "Middle value resistant to outliers.",
      ],
    ],
    code: '=SUM(D2:D4) -> 11400\n=SUMIFS(D2:D9,B2:B9,"North",C2:C9,"Paid")',
    quiz: [
      {
        question: p("قيمة =2+3*4 في Excel؟", "Value of =2+3*4 in Excel?"),
        options: [p("20", "20"), p("24", "24"), p("14", "14"), p("9", "9")],
        answer: 2,
        explanation: p(
          "الضرب قبل الجمع: 2+12=14.",
          "Multiplication before addition: 2+12=14.",
        ),
      },
      {
        question: p(
          "متوسطا فرعين 90% (10 طلبات) و50% (1000 طلب). متوسط الشركة؟",
          "Branch rates 90% (10 orders) and 50% (1000 orders). Company rate?",
        ),
        options: [
          p("70% بالضبط", "Exactly 70%"),
          p("140%", "140%"),
          p("لا يمكن معرفته أبدًا", "Never knowable"),
          p("قريب من 50% بالترجيح لا 70%", "Near 50% weighted, not 70%"),
        ],
        answer: 3,
        explanation: p(
          "الفرع الكبير يهيمن؛ اجمع البسط والمقام.",
          "The big branch dominates; sum numerators and denominators.",
        ),
      },
      {
        question: p(
          "SUMIFS أعطت #VALUE! وكل النطاقات موجودة. الأرجح؟",
          "SUMIFS returned #VALUE! though ranges exist. Likely?",
        ),
        options: [
          p(
            "نطاقات الشروط مختلفة الحجم عن نطاق المجموع",
            "Criteria ranges differ in size from the sum range",
          ),
          p("الشرط نصي", "The criterion is text"),
          p("الأرقام كبيرة", "Numbers are large"),
          p("الملف للقراءة فقط", "The file is read-only"),
        ],
        answer: 0,
        explanation: p(
          "SUMIFS تشترط تساوي أحجام النطاقات.",
          "SUMIFS requires equal-sized ranges.",
        ),
      },
      {
        question: p(
          "سعر 450 وتكلفة 300. الهامش الصحيح؟",
          "Price 450, cost 300. Correct margin?",
        ),
        options: [
          p("50%", "50%"),
          p("33.33%", "33.33%"),
          p("150", "150"),
          p("66.67%", "66.67%"),
        ],
        answer: 1,
        explanation: p("(450-300)/450=33.33%.", "(450-300)/450=33.33%."),
      },
    ],
  }),
  lesson({
    slug: "excel-logical-if-and-or",
    title: p(
      "المنطق (Logic): IF وIFS وAND وOR وNOT وIFERROR",
      "Logic: IF, IFS, AND, OR, NOT, and IFERROR",
    ),
    summary: p(
      "تصنيف تلقائي بقواعد عمل: خصم لمن تجاوز حدًا، حالة طلب، تنبيه مخزون — بشروط مركبة وIF متداخلة نظيفة ومعالجة أخطاء لا تخفي المشاكل.",
      "Automatic classification by business rules: discounts over a threshold, order status, stock alerts—with compound conditions, clean nested IF, and error handling that does not hide problems.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/Excel/functions/if-function",
    prerequisites: [
      p(
        "صيغ حسابية وتجميعية من الدرس السابق.",
        "Arithmetic and aggregate formulas from the previous lesson.",
      ),
    ],
    objectives: [
      p(
        "كتابة IF بشرط ونتيجتين وقراءة المقارنات = و<> و>=.",
        "Write IF with a condition and two outcomes; read = <> >= comparisons.",
      ),
      p("تركيب شروط بـ AND وOR وNOT.", "Combine conditions with AND, OR, NOT."),
      p(
        "استبدال IF المتداخلة العميقة بـ IFS مرتبة من الأعلى.",
        "Replace deep nested IF with IFS ordered from the top.",
      ),
      p(
        "معالجة #DIV/0! و#N/A بـ IFERROR وIFNA دون إخفاء أخطاء حقيقية.",
        "Handle #DIV/0! and #N/A with IFERROR/IFNA without hiding real errors.",
      ),
      p(
        "بناء عمود تصنيف (Flag) يخدم الفلترة والتجميع لاحقًا.",
        "Build a flag column serving later filtering and aggregation.",
      ),
    ],
    explanation: [
      p(
        'IF(شرط، قيمة عند الصواب، قيمة عند الخطأ). المقارنات: = يساوي، <> لا يساوي، > و< و>= و<=. النص في النتيجة بين تنصيص: =IF(D2>=5000,"VIP","Regular"). الشرط نفسه يعيد TRUE أو FALSE ويمكن عرضه وحده للفحص.',
        'IF(condition, value_if_true, value_if_false). Comparisons: = equals, <> not equals, > < >= <=. Text results go in quotes: =IF(D2>=5000,"VIP","Regular"). The condition alone returns TRUE or FALSE and can be displayed for checking.',
      ),
      p(
        'AND تتطلب صحة الكل، OR تكفيها واحدة، NOT تعكس. مثال خصم: عميل VIP وطلب مدفوع: =IF(AND(B2="VIP",C2="Paid"),10%,0%). ترتيب IFS مهم: تقيّم من أول شرط صحيح وتتوقف، فرتّب الحدود تنازليًا وإلا ابتلع الشرط الواسع الضيق.',
        'AND requires all true, OR needs one, NOT inverts. Discount example, VIP customer and paid order: =IF(AND(B2="VIP",C2="Paid"),10%,0%). IFS order matters: it stops at the first true condition, so order thresholds descending or a broad condition swallows narrow ones.',
      ),
      p(
        'IFERROR(صيغة، بديل) تلتقط أي خطأ، وIFNA تلتقط #N/A فقط. الخطر: IFERROR واسعة تخفي خطأ مرجع مكسور #REF! فيبدو التقرير نظيفًا وهو فاسد. استخدم أضيق معالجة ممكنة وبديلًا ذا معنى مثل 0 أو "—" مع توثيق السبب.',
        "IFERROR(formula, fallback) catches any error; IFNA catches only #N/A. Danger: broad IFERROR hides a broken #REF! so the report looks clean while corrupt. Use the narrowest handling possible and a meaningful fallback like 0 or '—' with the reason documented.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — تصنيف عميل",
          "Start here: an easy example first — classify a customer",
        ),
        paragraphs: [
          p(
            'إيراد عميل في D2 يساوي 5400. في E2 اكتب =IF(D2>=5000,"VIP","Regular"). خطوة بخطوة: (1) الشرط D2>=5000 يُقيَّم: 5400 أكبر من 5000 فيكون TRUE. (2) عند TRUE تعيد IF القيمة الأولى VIP. لو كان الإيراد 2400 لعادت Regular. غيّر D2 وراقب التصنيف ينقلب.',
            'Customer revenue in D2 is 5400. In E2 type =IF(D2>=5000,"VIP","Regular"). Step by step: (1) condition D2>=5000 evaluates: 5400 exceeds 5000, TRUE. (2) On TRUE, IF returns the first value, VIP. At 2400 it would return Regular. Change D2 and watch the class flip.',
          ),
          p(
            "عمود التصنيف (Flag Column) كنز تحليلي: به تفلتر، وبه تجمّع بـ SUMIFS، وبه تلوّن بتنسيق شرطي لاحقًا. القاعدة تعيش في صيغة واحدة قابلة للتدقيق بدل تلوين يدوي لا يُسأل.",
            "A flag column is an analytical treasure: filter by it, aggregate with SUMIFS by it, colour by it later. The rule lives in one auditable formula instead of unaccountable manual colouring.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            'D2: 5400\nE2: =IF(D2>=5000,"VIP","Regular")  -> VIP\nD3: 2400 -> Regular',
          explanation: p(
            "شرط واحد وتصنيف فوري قابل للنسخ لكل العملاء.",
            "One condition, instant classification copyable to all customers.",
          ),
          expectedOutput: "E2 displays VIP\nE3 displays Regular",
        },
        table: {
          title: p(
            "قرار: IF أم IFS أم AND/OR؟",
            "Decision: IF, IFS, or AND/OR?",
          ),
          headers: [
            p("الحالة", "Situation"),
            p("الأداة", "Tool"),
            p("مثال", "Example"),
          ],
          rows: [
            [p("نتيجتان فقط", "Two outcomes only"), p("IF", "VIP / Regular")],
            [
              p("شرائح حدود متعددة", "Multiple threshold bands"),
              p("IFS مرتبة تنازليًا", "IFS descending"),
              p("ذهبي/فضي/برونزي", "Gold/Silver/Bronze"),
            ],
            [
              p("شروط يجب اجتماعها", "Conditions must all hold"),
              p("AND داخل IF", "AND inside IF"),
              p("VIP ومدفوع", "VIP and paid"),
            ],
            [
              p("أي شرط يكفي", "Any condition suffices"),
              p("OR داخل IF", "OR inside IF"),
              p("متأخر أو مرتجع", "Late or returned"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: اعرض الشرط وحده للفحص",
            "Tip: display the condition alone to debug",
          ),
          body: p(
            "اكتب =D2>=5000 في خلية مؤقتة لترى TRUE/FALSE؛ نصف أخطاء IF تنكشف هنا.",
            "Type =D2>=5000 in a scratch cell to see TRUE/FALSE; half of IF bugs reveal themselves here.",
          ),
        },
      },
      {
        title: p(
          "IFS للشرائح وIFERROR بمسؤولية",
          "IFS for bands and responsible IFERROR",
        ),
        paragraphs: [
          p(
            'شرائح إنفاق: =IFS(D2>=10000,"Gold",D2>=5000,"Silver",TRUE,"Bronze"). الشرط الأخير TRUE يعني «غير ذلك». الترتيب تنازلي إلزامي: لو بدأت بـ >=5000 لصار كل ذهبي فضيًا. عند 5400 النتيجة Silver، وعند 13200 النتيجة Gold.',
            'Spending bands: =IFS(D2>=10000,"Gold",D2>=5000,"Silver",TRUE,"Bronze"). Final TRUE means \'otherwise\'. Descending order is mandatory: starting at >=5000 would make every Gold a Silver. At 5400 the result is Silver; at 13200, Gold.',
          ),
          p(
            "متوسط قيمة طلب بقسمة قد تصفر: =IFERROR(B2/C2,0) حين C2 صفر تعيد 0 بدل #DIV/0!. لكن إن كان الخطأ مرجعًا مكسورًا فستخفيه أيضًا؛ لذلك افحص الصيغة قبل تغليفها، وفضّل IF(C2=0,0,B2/C2) حين تعرف سبب الخطر بعينه.",
            "Average order value with a possibly-zero divisor: =IFERROR(B2/C2,0) returns 0 instead of #DIV/0!. But a broken reference would be hidden too; inspect the formula before wrapping it, and prefer IF(C2=0,0,B2/C2) when you know the exact risk.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            '=IFS(D2>=10000,"Gold",D2>=5000,"Silver",TRUE,"Bronze")\nD2=5400 -> Silver ; D2=13200 -> Gold\n=IFERROR(27000/0,0) -> 0',
          explanation: p(
            "شرائح مرتبة ومعالجة قسمة على صفر.",
            "Ordered bands and divide-by-zero handling.",
          ),
          expectedOutput: "Silver, Gold, 0",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: IFS غير موجودة في إصدارات قديمة",
            "Warning: IFS missing in old versions",
          ),
          body: p(
            "IFS وIFNA في Excel 2019 فأحدث و365 وSheets وCalc الحديث؛ للإصدارات الأقدم استخدم IF متداخلة مرتبة بعناية.",
            "IFS and IFNA are in Excel 2019+, 365, Sheets, and modern Calc; for older versions use carefully ordered nested IF.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p("خطأ: ترتيب IFS تصاعدي", "Mistake: ascending IFS order"),
        body: p(
          "شرط واسع أولًا يبتلع كل ما بعده. رتّب الحدود من الأعلى دائمًا.",
          "A broad first condition swallows the rest. Always order thresholds highest first.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: نص بلا تنصيص في النتيجة",
          "Mistake: unquoted text result",
        ),
        body: p(
          "=IF(D2>5,VIP,Regular) يعطي #NAME?؛ النص يحتاج علامتي تنصيص.",
          "=IF(D2>5,VIP,Regular) gives #NAME?; text needs quotes.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: IFERROR تخفي فسادًا",
          "Mistake: IFERROR hiding corruption",
        ),
        body: p(
          "تغليف كل شيء بـ IFERROR يجعل #REF! صامتًا. عالج الخطأ المتوقع بعينه فقط.",
          "Wrapping everything in IFERROR silences #REF!. Handle only the expected error.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: تنبيه مخزون", "Exercise: stock alert"),
        prompt: p(
          "مخزون في B2 يساوي 8 وحد إعادة طلب 10. اكتب صيغة تعيد Reorder أو OK.",
          "Stock in B2 is 8, reorder point 10. Write a formula returning Reorder or OK.",
        ),
        requirements: [p("IF بمقارنة <=.", "IF with <= comparison.")],
        hint: p(
          "إذا المخزون أقل من أو يساوي الحد.",
          "If stock is at or below the point.",
        ),
        solution: {
          language: "excel",
          code: '=IF(B2<=10,"Reorder","OK")  -> Reorder',
          explanation: p(
            "8 أقل من 10 فيلزم إعادة الطلب.",
            "8 is below 10, so reorder.",
          ),
        },
      },
      {
        title: p("تمرين: خصم مركب", "Exercise: compound discount"),
        prompt: p(
          "خصم 10% إن كان العميل VIP في B2 والطلب Paid في C2 وإلا 0%. اكتب الصيغة.",
          "10% discount if customer is VIP in B2 and order Paid in C2, else 0%. Write it.",
        ),
        requirements: [p("AND بشرطين نصيين.", "AND with two text conditions.")],
        hint: p(
          "AND داخل IF ونتيجتان نسبتان.",
          "AND inside IF, two percent outcomes.",
        ),
        solution: {
          language: "excel",
          code: '=IF(AND(B2="VIP",C2="Paid"),10%,0%)',
          explanation: p(
            "يتحقق الشرطان معًا فقط فيُمنح الخصم.",
            "Both must hold for the discount.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "IF: شرط ونتيجتان، والنص بتنصيص.",
        "IF: condition and two outcomes; text in quotes.",
      ),
      p("AND للكل وOR لواحد وNOT للعكس.", "AND all, OR any, NOT invert."),
      p(
        "IFS مرتبة من الحد الأعلى وآخرها TRUE.",
        "IFS ordered from the highest threshold, ending TRUE.",
      ),
      p(
        "عمود تصنيف واحد يخدم فلترة وتجميعًا وتلوينًا.",
        "One flag column serves filtering, aggregation, colouring.",
      ),
      p(
        "IFERROR ضيقة وموثقة لا ستارة فساد.",
        "IFERROR narrow and documented, never a corruption curtain.",
      ),
    ],
    glossary: [
      [
        "Condition",
        "تعبير يعيد TRUE أو FALSE.",
        "Expression returning TRUE or FALSE.",
      ],
      [
        "Flag column",
        "عمود تصنيف بقاعدة صيغية.",
        "Classification column driven by a formula rule.",
      ],
      [
        "Nested IF",
        "IF داخل IF لشرائح متعددة.",
        "IF inside IF for multiple bands.",
      ],
      [
        "IFERROR",
        "بديل عند أي خطأ في الصيغة.",
        "Fallback on any formula error.",
      ],
    ],
    code: '=IF(D2>=5000,"VIP","Regular")\n=IFS(D2>=10000,"Gold",D2>=5000,"Silver",TRUE,"Bronze")',
    quiz: [
      {
        question: p(
          "صيغة IFS بدأت بـ D2>=5000 Silver ثم D2>=10000 Gold. عميل 13200 يصنف؟",
          "IFS starts D2>=5000 Silver then D2>=10000 Gold. A 13200 customer classifies as?",
        ),
        options: [
          p("Gold لأن Excel يختار الأعلى", "Gold, Excel picks the highest"),
          p("Bronze", "Bronze"),
          p("خطأ صيغة", "Formula error"),
          p(
            "Silver خطأً لأن الشرط الأول صح أولًا",
            "Silver wrongly, first condition hits first",
          ),
        ],
        answer: 3,
        explanation: p(
          "IFS تتوقف عند أول شرط صحيح؛ الترتيب تنازلي إلزامي.",
          "IFS stops at the first true condition; descending order is mandatory.",
        ),
      },
      {
        question: p(
          "خصم يتطلب VIP ومدفوعًا معًا. الأداة؟",
          "A discount requires VIP and paid together. Tool?",
        ),
        options: [
          p("AND داخل IF", "AND inside IF"),
          p("OR داخل IF", "OR inside IF"),
          p("NOT وحدها", "NOT alone"),
          p("SUMIFS", "SUMIFS"),
        ],
        answer: 0,
        explanation: p("اجتماع الشرطين يعني AND.", "Both together means AND."),
      },
      {
        question: p(
          "تقرير نظيف تمامًا بعد تغليف كل صيغة بـ IFERROR(...,0) رغم حذف عمود مصدر. الخطر؟",
          "A report looks perfectly clean after wrapping everything in IFERROR(...,0) despite a deleted source column. Danger?",
        ),
        options: [
          p("لا خطر", "No danger"),
          p(
            "أخطاء #REF! مخفية وأرقام صفر كاذبة",
            "Hidden #REF! errors and false zeros",
          ),
          p("الملف أكبر فقط", "Only a bigger file"),
          p("الألوان تتغير", "Colours change"),
        ],
        answer: 1,
        explanation: p(
          "IFERROR الواسعة تخفي الفساد البنيوي.",
          "Broad IFERROR hides structural corruption.",
        ),
      },
      {
        question: p(
          'قيمة =IF(2400>=5000,"VIP","Regular")؟',
          'Value of =IF(2400>=5000,"VIP","Regular")?',
        ),
        options: [
          p("VIP", "VIP"),
          p("TRUE", "TRUE"),
          p("Regular", "Regular"),
          p("#VALUE!", "#VALUE!"),
        ],
        answer: 2,
        explanation: p(
          "الشرط خطأ فتعود القيمة الثانية.",
          "Condition false, so the second value returns.",
        ),
      },
    ],
  }),
];
