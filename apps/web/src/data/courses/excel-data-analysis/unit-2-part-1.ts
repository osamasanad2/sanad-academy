import {
  lesson,
  type Pair,
} from "@/data/courses/excel-data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const excelUnit2Part1Lessons: CourseLesson[] = [
  lesson({
    slug: "excel-conditional-formatting",
    title: p(
      "التنسيق الشرطي (Conditional Formatting): تلوين يقوده معنى لا ذوق",
      "Conditional formatting: colour driven by meaning, not taste",
    ),
    summary: p(
      "إبراز القيم الشاذة والمتأخرة والأعلى تلقائيًا بقواعد قابلة للتدقيق: مقاييس لونية وأشرطة بيانات وأيقونات وقواعد صيغية لصف كامل.",
      "Highlight outliers, overdue items, and top values automatically with auditable rules: colour scales, data bars, icon sets, and formula rules for whole rows.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-us/excel/use-conditional-formatting-to-highlight-information-in-excel",
    prerequisites: [
      p(
        "تصنيف IF وأعمدة أعلام من الوحدة الأولى.",
        "IF classification and flag columns from unit 1.",
      ),
    ],
    objectives: [
      p(
        "تطبيق قواعد إبراز خلايا أكبر/أصغر من حد.",
        "Apply highlight rules for values above/below a threshold.",
      ),
      p(
        "استخدام مقاييس لونية وأشرطة بيانات بلا تضليل بصري.",
        "Use colour scales and data bars without visual deception.",
      ),
      p(
        "كتابة قاعدة صيغية تلوّن صفًا كاملًا بحسب عمود حالة.",
        "Write a formula rule colouring a whole row by a status column.",
      ),
      p(
        "إدارة ترتيب القواعد وأولويتها وإيقافها عند الصواب.",
        "Manage rule order, priority, and stop-if-true.",
      ),
      p(
        "تجنب الاعتماد على اللون وحده لذوي عمى الألوان.",
        "Avoid colour-only encoding for colour-blind readers.",
      ),
    ],
    explanation: [
      p(
        "التنسيق الشرطي (Conditional Formatting) من تبويب Home: قاعدة تقول «لوّن الخلية إن تجاوزت 5000». القاعدة تعيش مع البيانات فتتحدث عند تغيرها، بخلاف تلوين يدوي يجمّد حكمًا قديمًا. أنواع جاهزة: إبراز خلايا (Highlight Cells)، أعلى/أدنى قيم (Top/Bottom)، أشرطة بيانات (Data Bars)، مقاييس لونية (Color Scales)، مجموعات أيقونات (Icon Sets).",
        "Conditional Formatting lives on the Home tab: a rule saying 'colour the cell if it exceeds 5000'. The rule lives with the data and updates as it changes, unlike manual colouring that freezes an old judgement. Built-ins: Highlight Cells, Top/Bottom, Data Bars, Color Scales, Icon Sets.",
      ),
      p(
        'أقوى صورة: قاعدة صيغية (Formula Rule) تلوّن صفًا كاملًا: حدّد A2:D9 ثم New Rule ثم Use a formula واكتب =$C2="Overdue" مع تثبيت عمود الحالة وترك الصف نسبيًا. علامة $ هنا تصنع الفرق بين تلوين صحيح وفوضى قطرية.',
        'The strongest form: a formula rule colouring a whole row: select A2:D9, New Rule, Use a formula, type =$C2="Overdue" pinning the status column and freeing the row. The $ here is the difference between correct colouring and diagonal chaos.',
      ),
      p(
        "اللون وحده رسالة هشة: عمى ألوان أحمر/أخضر شائع، والطباعة الرمادية تمحو الفروق. أضف نص حالة أو أيقونة بجانب اللون دائمًا. والمقياس اللوني على قيم متقاربة يضخّم فروقًا تافهة بصريًا؛ افحص المدى قبل تلوينه.",
        "Colour alone is a fragile message: red/green colour blindness is common and greyscale printing erases differences. Always pair colour with a status text or icon. A colour scale over near-identical values visually inflates trivial differences; inspect the range before colouring it.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — إبراز مبيعات عالية",
          "Start here: an easy example first — highlight high sales",
        ),
        paragraphs: [
          p(
            "إيرادات في D2:D4: 5400 و2400 و3600. (1) حدّد D2:D4. (2) من Home اختر Conditional Formatting ثم Highlight Cells Rules ثم Greater Than. (3) اكتب 5000 واختر تعبئة خضراء فاتحة. النتيجة: خلية 5400 فقط تتلون. غيّر 2400 إلى 6000 فتتلون فورًا؛ القاعدة حية.",
            "Revenues D2:D4: 5400, 2400, 3600. (1) Select D2:D4. (2) Home > Conditional Formatting > Highlight Cells Rules > Greater Than. (3) Type 5000, choose light green fill. Result: only the 5400 cell colours. Change 2400 to 6000 and it colours instantly; the rule is alive.",
          ),
          p(
            "الحد 5000 مكتوب داخل القاعدة؛ الأفضل ربطه بخلية إعدادات عبر قاعدة صيغية =$D2>$B$1 فيتغير الحد من مكان واحد ويتحدث التلوين والتقارير معًا.",
            "The 5000 threshold sits inside the rule; better link it to a settings cell via formula rule =$D2>$B$1 so the threshold changes in one place and colouring and reports update together.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Select D2:D4 (5400, 2400, 3600)\nHome > Conditional Formatting > Highlight Cells > Greater Than 5000\n-> only 5400 highlighted",
          explanation: p(
            "قاعدة حد بسيطة تبرز القيمة المتجاوزة وحدها.",
            "A simple threshold rule highlights only the exceeding value.",
          ),
          expectedOutput: "Only the 5400 cell is highlighted",
        },
        table: {
          title: p(
            "قرار: أي تنسيق شرطي؟",
            "Decision: which conditional format?",
          ),
          headers: [
            p("الحاجة", "Need"),
            p("الأداة", "Tool"),
            p("حذر", "Caution"),
          ],
          rows: [
            [
              p("تجاوز حد عمل", "Crossing a business threshold"),
              p("Highlight Cells", "حد موثق لا ذوقي"),
            ],
            [
              p("مقارنة أحجام داخل عمود", "Comparing sizes in a column"),
              p("Data Bars", "أشرطة تبدأ من صفر"),
            ],
            [
              p("نمط عبر مصفوفة", "Pattern across a matrix"),
              p("Color Scale", "فروق تافهة تتضخم"),
            ],
            [
              p("صف كامل بحسب حالة", "Whole row by status"),
              p("Formula Rule", "تثبيت عمود الحالة $"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: مدير القواعد صديقك",
            "Tip: Rules Manager is your friend",
          ),
          body: p(
            "Conditional Formatting > Manage Rules يعرض كل القواعد وترتيبها ونطاقاتها؛ افحصه قبل إضافة قاعدة فوق قاعدة منسية.",
            "Conditional Formatting > Manage Rules shows every rule, order, and range; inspect it before stacking a rule over a forgotten one.",
          ),
        },
      },
      {
        title: p(
          "تلوين صف متأخر كاملًا وأولوية القواعد",
          "Colouring a whole overdue row and rule priority",
        ),
        paragraphs: [
          p(
            'جدول طلبات A2:D9 وحالة في C. حدّد A2:D9 وأنشئ قاعدة صيغية =$C2="Overdue" بتعبئة حمراء فاتحة. كل صف متأخر يتلون كاملًا ويتحرك التلوين مع تغير الحالة. نسيان $ قبل C يجعل كل عمود يفحص عمودًا مختلفًا فتظهر بقع قطرية.',
            'Orders A2:D9, status in C. Select A2:D9, create formula rule =$C2="Overdue" with light red fill. Every overdue row colours fully and moves as status changes. Forgetting $ before C makes each column check a different column, producing diagonal blotches.',
          ),
          p(
            "عند تعارض قاعدتين تطبق الأعلى في مدير القواعد أولًا، وخيار Stop If True يمنع ما بعدها. رتّب الأخطر أعلى: متأخر قبل عالي القيمة، حتى لا يغطي الأخضر الأحمر.",
            "When rules conflict, the top rule in Rules Manager wins first, and Stop If True blocks later ones. Order the most critical highest: overdue before high-value, so green never covers red.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            'Select A2:D9\nNew Rule > Use a formula: =$C2="Overdue"\n-> entire overdue rows highlighted',
          explanation: p(
            "تثبيت عمود الحالة وترك الصف نسبيًا يلوّن الصف كله.",
            "Pinning status column, freeing row, colours the whole row.",
          ),
          expectedOutput: "Overdue rows fully highlighted",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: لون بلا نص", "Warning: colour without text"),
          body: p(
            "صف أحمر بلا كلمة Overdue رسالة ناقصة لعمى الألوان والطباعة؛ اللون يعزز النص لا يستبدله.",
            "A red row without the word Overdue is an incomplete message for colour blindness and print; colour reinforces text, never replaces it.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: نسيان $ في قاعدة الصف",
          "Mistake: forgetting $ in a row rule",
        ),
        body: p(
          "=C2 بدل =$C2 ينتج تلوينًا قطريًا مضللًا.",
          "=C2 instead of =$C2 produces misleading diagonal colouring.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: مقياس لوني على فروق تافهة",
          "Mistake: colour scale on trivial differences",
        ),
        body: p(
          "قيم 100 و101 و102 بألوان صارخة توحي بكارثة غير موجودة.",
          "Values 100, 101, 102 in screaming colours imply a non-existent crisis.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: قواعد منسية متراكمة",
          "Mistake: forgotten stacked rules",
        ),
        body: p(
          "قواعد قديمة بنطاقات منزاحة تلوّن بلا سبب ظاهر؛ راجع مدير القواعد دوريًا.",
          "Old rules with shifted ranges colour without apparent reason; audit Rules Manager periodically.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: مخزون منخفض", "Exercise: low stock"),
        prompt: p(
          "مخزون في B2:B9 وحد إعادة طلب 10 في $B$1. اكتب قاعدة صيغية تبرز خلايا المخزون عند الحد أو دونه.",
          "Stock in B2:B9, reorder point 10 in $B$1. Write a formula rule highlighting stock at or below the point.",
        ),
        requirements: [
          p(
            "قاعدة صيغية مرتبطة بخلية إعدادات.",
            "Formula rule linked to a settings cell.",
          ),
        ],
        hint: p(
          "قارن B2 بالحد المثبت.",
          "Compare B2 with the pinned threshold.",
        ),
        solution: {
          language: "excel",
          code: "Select B2:B9, formula rule: =$B2<=$B$1",
          explanation: p(
            "تغيير الحد في B1 يحدث التلوين كله.",
            "Changing the threshold in B1 updates all colouring.",
          ),
        },
      },
      {
        title: p("تمرين: صف VIP", "Exercise: VIP row"),
        prompt: p(
          "جدول A2:D9 وتصنيف في D. اكتب قاعدة تلوّن الصف كاملًا إن كان VIP.",
          "Table A2:D9, class in D. Write a rule colouring the whole row if VIP.",
        ),
        requirements: [
          p("تثبيت عمود التصنيف فقط.", "Pin only the class column."),
        ],
        hint: p("=$D2 يساوي VIP.", "=$D2 equals VIP."),
        solution: {
          language: "excel",
          code: 'Select A2:D9, formula rule: =$D2="VIP"',
          explanation: p(
            "كل عمود يفحص عمود التصنيف نفسه وصفّه هو.",
            "Every column checks the same class column, its own row.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "قاعدة حية تتحدث مع البيانات لا تلوين يدوي جامد.",
        "A live rule updates with data; manual colour is frozen.",
      ),
      p(
        "قاعدة صيغية بـ $ تلوّن صفًا كاملًا.",
        "A $ formula rule colours a whole row.",
      ),
      p("اربط الحدود بخلايا إعدادات.", "Link thresholds to settings cells."),
      p(
        "اللون يعزز نصًا ولا يستبدله.",
        "Colour reinforces text, never replaces it.",
      ),
      p(
        "مدير القواعد للتدقيق والأولوية.",
        "Rules Manager for audit and priority.",
      ),
    ],
    glossary: [
      [
        "Conditional Formatting",
        "تنسيق يقوده شرط على القيمة.",
        "Formatting driven by a value condition.",
      ],
      [
        "Data Bars",
        "أشرطة داخل الخلايا بحسب الحجم.",
        "In-cell bars sized by value.",
      ],
      [
        "Color Scale",
        "تدرج لوني عبر مدى قيم.",
        "Colour gradient across a value range.",
      ],
      [
        "Stop If True",
        "إيقاف قواعد لاحقة عند صحة قاعدة.",
        "Halting later rules when one is true.",
      ],
    ],
    code: 'Formula rule: =$C2="Overdue"  (whole row)\nFormula rule: =$D2>$B$1       (threshold cell)',
    quiz: [
      {
        question: p(
          "تلوين صف كامل ظهر كبقع قطرية. السبب الأرجح؟",
          "Whole-row colouring appeared as diagonal blotches. Likely cause?",
        ),
        options: [
          p("الألوان متقاربة", "Colours too similar"),
          p("الجدول كبير", "Table too large"),
          p("الطباعة رمادية", "Greyscale printing"),
          p(
            "نسيان $ قبل عمود الحالة في القاعدة",
            "Missing $ before the status column in the rule",
          ),
        ],
        answer: 3,
        explanation: p(
          "بلا تثبيت يفحص كل عمود عمودًا مختلفًا.",
          "Unpinned, each column checks a different column.",
        ),
      },
      {
        question: p(
          "قيم 100 و101 و102 بمقياس أحمر-أخضر صارخ في تقرير تنفيذي. المشكلة؟",
          "Values 100, 101, 102 in a screaming red-green scale in an executive report. Problem?",
        ),
        options: [
          p(
            "تضخيم بصري لفروق تافهة",
            "Visual inflation of trivial differences",
          ),
          p("لا مشكلة", "No problem"),
          p("الأرقام خاطئة حتمًا", "Numbers must be wrong"),
          p("المقياس يحتاج أيقونات", "Scale needs icons"),
        ],
        answer: 0,
        explanation: p(
          "المقياس النسبي يجعل 2% تبدو كارثة.",
          "A relative scale makes 2% look like disaster.",
        ),
      },
      {
        question: p(
          "صف متأخر وعالي القيمة معًا ظهر أخضر لا أحمر. الإصلاح؟",
          "An overdue high-value row shows green, not red. Fix?",
        ),
        options: [
          p("حذف البيانات", "Delete the data"),
          p(
            "رفع قاعدة المتأخر أعلى في مدير القواعد",
            "Move the overdue rule up in Rules Manager",
          ),
          p("تغيير الخط", "Change the font"),
          p("إيقاف الحساب", "Disable calculation"),
        ],
        answer: 1,
        explanation: p(
          "الأولوية للأخطر في ترتيب القواعد.",
          "Priority to the most critical rule.",
        ),
      },
      {
        question: p(
          "حد تنبيه يتغير شهريًا ويستخدم في قواعد كثيرة. أفضل تصميم؟",
          "An alert threshold changes monthly and feeds many rules. Best design?",
        ),
        options: [
          p("تعديل كل قاعدة يدويًا", "Edit every rule manually"),
          p("تلوين يدوي شهري", "Manual monthly colouring"),
          p(
            "خلية إعدادات واحدة تشير إليها القواعد بـ $",
            "One settings cell referenced by rules with $",
          ),
          p("حذف القواعد", "Delete the rules"),
        ],
        answer: 2,
        explanation: p(
          "مصدر واحد للحد يمنع تناقض القواعد.",
          "One threshold source prevents rule inconsistency.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-data-validation-protection",
    title: p(
      "التحقق من البيانات (Data Validation) وحماية الأوراق وجودة الإدخال",
      "Data validation, sheet protection, and input quality",
    ),
    summary: p(
      "منع الخطأ قبل وقوعه: قوائم منسدلة وحدود رقمية وتواريخ صالحة ورسائل إدخال، وحماية صيغ دون وهم أمان، وفحص أخطاء مدمج.",
      "Preventing errors before they happen: dropdown lists, numeric bounds, valid dates, input messages, protecting formulas without security illusions, and built-in error checking.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249",
    prerequisites: [
      p(
        "تنسيق شرطي وتصنيف من الدرس السابق.",
        "Conditional formatting and classification from the previous lesson.",
      ),
    ],
    objectives: [
      p(
        "إنشاء قائمة منسدلة من نطاق مرجعي.",
        "Create a dropdown list from a reference range.",
      ),
      p(
        "تقييد إدخال رقمي وتاريخي بحدود ورسالة خطأ واضحة.",
        "Restrict numeric and date entry with bounds and clear error alerts.",
      ),
      p(
        "قفل خلايا الصيغ وفتح خلايا الإدخال ثم حماية الورقة.",
        "Lock formula cells, unlock inputs, then protect the sheet.",
      ),
      p(
        "استخدام فحص الأخطاء وتتبع السوابق (Trace Precedents).",
        "Use error checking and Trace Precedents.",
      ),
      p(
        "فهم أن حماية الورقة منع عبث لا أمان بيانات.",
        "Understand sheet protection prevents meddling, not data security.",
      ),
    ],
    explanation: [
      p(
        "التحقق من البيانات (Data Validation) من تبويب Data: تقيّد ما يُقبل في خلية قبل أن يفسد التحليل. قائمة منسدلة (List) لحالات الطلب Paid/Pending/Cancelled تمنع «paid» و«Paid » و«مدفوع» من تفتيت التجميع. الحدود الرقمية تمنع كمية سالبة، وتاريخ بين حدين يمنع سنة 2206.",
        "Data Validation on the Data tab restricts what a cell accepts before it corrupts analysis. A dropdown list for order status Paid/Pending/Cancelled prevents 'paid', 'Paid ', and 'مدفوع' from fragmenting aggregation. Numeric bounds block negative quantities; date-between blocks year 2206.",
      ),
      p(
        "رسالة الإدخال (Input Message) تشرح المطلوب عند تحديد الخلية، وتنبيه الخطأ (Error Alert) بنمط Stop يرفض، وWarning يحذر ويسمح، وInformation يعلم فقط. اختر Stop لقواعد صلبة وWarning لاستثناءات مشروعة موثقة.",
        "The Input Message explains what is needed when the cell is selected; Error Alert in Stop style rejects, Warning warns and allows, Information merely informs. Choose Stop for hard rules, Warning for documented legitimate exceptions.",
      ),
      p(
        "حماية الورقة (Protect Sheet): كل الخلايا مقفلة افتراضيًا لكن القفل لا يعمل إلا بعد تفعيل الحماية من Review. التصميم الصحيح: افتح خلايا الإدخال فقط (Format Cells > Protection > إلغاء Locked) ثم احمِ الورقة. كلمة سر الحماية تمنع العبث العابر ولا تشفّر شيئًا؛ من يملك الملف يستطيع كسرها بأدوات، فلا تضع سرًا اعتمادًا عليها.",
        "Sheet protection: all cells are locked by default but locking only bites after enabling protection from Review. Correct design: unlock input cells only (Format Cells > Protection > clear Locked), then protect the sheet. The protection password deters casual meddling and encrypts nothing; whoever holds the file can break it with tools, so never rely on it for secrets.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — قائمة حالات منسدلة",
          "Start here: an easy example first — a status dropdown",
        ),
        paragraphs: [
          p(
            "اكتب الحالات في قائمة مرجعية H2:H4: Paid وPending وCancelled. (1) حدّد عمود الحالة C2:C9. (2) من Data اختر Data Validation ثم Allow: List. (3) في Source اكتب =$H$2:$H$4 واضغط OK. الآن كل خلية حالة لها سهم قائمة ولا تقبل غير الثلاث. جرّب كتابة paid صغيرة ولاحظ الرفض.",
            "Write statuses in reference list H2:H4: Paid, Pending, Cancelled. (1) Select status column C2:C9. (2) Data > Data Validation, Allow: List. (3) Source =$H$2:$H$4, OK. Now every status cell has a dropdown arrow and accepts only the three. Try typing lowercase paid and watch rejection.",
          ),
          p(
            "القائمة المرجعية في نطاق لا داخل الصيغة النصية حتى تضيف حالة جديدة من مكان واحد. واجعل ورقة القوائم المرجعية (Lists) منفصلة ومسماة بوضوح.",
            "Keep the reference list in a range, not typed inside the dialog, so adding a status happens in one place. Put reference lists on a clearly named Lists sheet.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            'H2:H4 = Paid, Pending, Cancelled\nSelect C2:C9 > Data > Data Validation > List > =$H$2:$H$4\nTyping "paid" -> rejected',
          explanation: p(
            "قائمة مرجعية واحدة تحكم عمود حالة كاملًا.",
            "One reference list governs a whole status column.",
          ),
          expectedOutput: "Dropdown appears; invalid status rejected",
        },
        table: {
          title: p("قرار: أي تحقق؟", "Decision: which validation?"),
          headers: [
            p("الإدخال", "Input"),
            p("التحقق", "Validation"),
            p("نمط التنبيه", "Alert style"),
          ],
          rows: [
            [
              p("حالة من مجموعة ثابتة", "Status from a fixed set"),
              p("List من نطاق مرجعي", "List from reference range"),
              p("Stop", "Stop"),
            ],
            [
              p("كمية موجبة", "Positive quantity"),
              p("Whole number > 0", "Whole number > 0"),
              p("Stop", "Stop"),
            ],
            [
              p("خصم 0-50% عادة", "Discount usually 0-50%"),
              p("Decimal between", "Decimal between"),
              p("Warning لاستثناء موثق", "Warning for documented exception"),
            ],
            [
              p("تاريخ طلب معقول", "Sensible order date"),
              p("Date between", "Date between"),
              p("Stop", "Stop"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: تحقق لا يصلح الماضي",
            "Tip: validation does not fix the past",
          ),
          body: p(
            "التحقق يمنع إدخالًا جديدًا خاطئًا ولا ينظف بيانات قديمة؛ افحص القديم بتنسيق شرطي أو COUNTIF خارج القائمة.",
            "Validation blocks new bad entry; it does not clean old data. Audit old data with conditional formatting or COUNTIF outside the list.",
          ),
        },
      },
      {
        title: p(
          "حماية صيغ وتتبع سوابق",
          "Protecting formulas and tracing precedents",
        ),
        paragraphs: [
          p(
            "نموذج إدخال: مدخلات صفراء مفتوحة وصيغ رمادية مقفلة. حدّد المدخلات وألغِ Locked، ثم Review > Protect Sheet واسمح بالتحديد والفرز بحسب الحاجة. اختبر بنفسك: حاول الكتابة فوق صيغة فيجب أن تُرفض، وغيّر مدخلًا فيجب أن تتحدث النتائج.",
            "Input model: yellow unlocked inputs, grey locked formulas. Select inputs and clear Locked, then Review > Protect Sheet allowing selection/sorting as needed. Test yourself: typing over a formula must be refused; changing an input must update results.",
          ),
          p(
            "تتبع السوابق (Trace Precedents) من Formulas يرسم أسهمًا من الخلايا المغذية لصيغة، وتتبع التابعين (Trace Dependents) عكسه. مع Evaluate Formula خطوة بخطوة تفكك أي صيغة موروثة غامضة قبل تعديلها.",
            "Trace Precedents on Formulas draws arrows from cells feeding a formula; Trace Dependents the reverse. With Evaluate Formula step-by-step, you can dismantle any opaque inherited formula before changing it.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Unlock input cells only -> Review > Protect Sheet\nFormulas > Trace Precedents (arrows to inputs)",
          explanation: p(
            "مدخلات مفتوحة وصيغ محمية وأسهم تدقيق.",
            "Open inputs, protected formulas, audit arrows.",
          ),
          expectedOutput: "Formula cells refuse typing; inputs still work",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: الحماية ليست تشفيرًا",
            "Warning: protection is not encryption",
          ),
          body: p(
            "كلمة سر حماية الورقة تمنع العبث لا الاطلاع؛ البيانات السرية مكانها صلاحيات ملف وتشفير حقيقي لا حماية ورقة.",
            "A sheet-protection password prevents meddling, not viewing; secrets belong behind file permissions and real encryption, not sheet protection.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: قائمة مكتوبة داخل الحوار",
          "Mistake: list typed inside the dialog",
        ),
        body: p(
          "إضافة حالة تتطلب تعديل كل تحقق. نطاق مرجعي واحد يحكم الكل.",
          "Adding a status means editing every validation. One reference range governs all.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: حماية ورقة تقفل المدخلات أيضًا",
          "Mistake: protection locking inputs too",
        ),
        body: p(
          "نسيان فتح المدخلات يجعل النموذج عديم الفائدة. اختبر قبل التسليم.",
          "Forgetting to unlock inputs makes the model useless. Test before handover.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: سر اعتمادًا على حماية ورقة",
          "Mistake: secret relying on sheet protection",
        ),
        body: p(
          "الحماية تُكسر بأدوات شائعة؛ لا رواتب ولا أسرار خلفها.",
          "Protection breaks with common tools; no salaries or secrets behind it.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: كمية موجبة", "Exercise: positive quantity"),
        prompt: p(
          "صمم تحققًا لعمود كمية B2:B9 يقبل أعدادًا صحيحة أكبر من صفر ويرفض غيرها برسالة واضحة.",
          "Design validation for quantity B2:B9 accepting whole numbers above zero, rejecting others with a clear message.",
        ),
        requirements: [
          p("Allow وحد وتنبيه Stop.", "Allow type, bound, Stop alert."),
        ],
        hint: p("Whole number greater than 0.", "Whole number greater than 0."),
        solution: {
          language: "excel",
          code: 'Data Validation: Whole number, greater than 0\nError Alert Stop: "Quantity must be a positive whole number"',
          explanation: p(
            "كمية سالبة أو صفر تُرفض عند الإدخال لا بعد التقرير.",
            "Negative or zero quantity is rejected at entry, not after the report.",
          ),
        },
      },
      {
        title: p("تمرين: فتح مدخلات", "Exercise: unlock inputs"),
        prompt: p(
          "نموذج مدخلاته B2:B5 وصيغه D2:D5. اذكر خطوات حماية تترك الإدخال يعمل وتمنع الكتابة فوق الصيغ.",
          "A model with inputs B2:B5 and formulas D2:D5. State protection steps leaving entry working and formulas unwritable.",
        ),
        requirements: [
          p(
            "فتح المدخلات ثم تفعيل الحماية واختبار.",
            "Unlock inputs, enable protection, test.",
          ),
        ],
        hint: p("Locked تلغى للمدخلات فقط.", "Clear Locked for inputs only."),
        solution: {
          language: "excel",
          code: "Select B2:B5 > Format Cells > Protection > clear Locked\nReview > Protect Sheet > test both behaviours",
          explanation: p(
            "القفل يعمل فقط بعد تفعيل حماية الورقة.",
            "Locking only bites after sheet protection is enabled.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "امنع الخطأ عند الإدخال لا بعد التقرير.",
        "Prevent errors at entry, not after the report.",
      ),
      p(
        "قوائم مرجعية في نطاق واحد تحكم الأعمدة.",
        "Reference lists in one range govern columns.",
      ),
      p(
        "Stop لقواعد صلبة وWarning لاستثناء موثق.",
        "Stop for hard rules, Warning for documented exceptions.",
      ),
      p(
        "مدخلات مفتوحة وصيغ مقفلة ثم حماية مختبرة.",
        "Unlocked inputs, locked formulas, tested protection.",
      ),
      p(
        "الحماية منع عبث لا أمان بيانات.",
        "Protection deters meddling; it is not data security.",
      ),
    ],
    glossary: [
      [
        "Data Validation",
        "قيود قبول إدخال في خلية.",
        "Rules for what a cell accepts.",
      ],
      [
        "Dropdown list",
        "قائمة اختيار من قيم مرجعية.",
        "Pick-list from reference values.",
      ],
      [
        "Trace Precedents",
        "أسهم من مغذيات صيغة إليها.",
        "Arrows from a formula's feeder cells.",
      ],
      [
        "Sheet protection",
        "قفل خلايا لمنع عبث لا تشفير.",
        "Cell locking against meddling, not encryption.",
      ],
    ],
    code: "Validation List source: =$H$2:$H$4\nWhole number > 0, Stop alert",
    quiz: [
      {
        question: p(
          "تجميع مبيعات يتفتت بين Paid وpaid وPaid بمسافة. الحل الجذري؟",
          "Sales aggregation fragments across Paid, paid, and Paid-with-space. Root fix?",
        ),
        options: [
          p(
            "قائمة تحقق منسدلة بقيم مرجعية موحدة",
            "Dropdown validation with unified reference values",
          ),
          p("تلوين كل حالة بلون", "Colour each status"),
          p("حذف الصفوف الشاذة", "Delete odd rows"),
          p("تكبير الخط", "Bigger font"),
        ],
        answer: 0,
        explanation: p(
          "منع التنوع عند الإدخال يمنع تفتت التجميع.",
          "Preventing variety at entry prevents aggregation fragmentation.",
        ),
      },
      {
        question: p(
          "راتب سري في ورقة محمية بكلمة سر أُرسل لطرف خارجي. التقييم؟",
          "A secret salary in a password-protected sheet sent externally. Assessment?",
        ),
        options: [
          p("آمن تمامًا", "Perfectly safe"),
          p(
            "غير آمن؛ الحماية لا تشفّر وتُكسر",
            "Unsafe; protection does not encrypt and can be broken",
          ),
          p("آمن إن طالت كلمة السر", "Safe if password is long"),
          p("آمن في .xlsx فقط", "Safe in .xlsx only"),
        ],
        answer: 1,
        explanation: p(
          "حماية الورقة منع عبث لا سرية.",
          "Sheet protection is anti-meddling, not confidentiality.",
        ),
      },
      {
        question: p(
          "بعد حماية الورقة لا يستطيع المستخدم إدخال كميات. السبب؟",
          "After protecting the sheet, users cannot enter quantities. Cause?",
        ),
        options: [
          p("التحقق من البيانات", "Data validation"),
          p("التنسيق الشرطي", "Conditional formatting"),
          p(
            "لم تُفتح خلايا الإدخال قبل الحماية",
            "Input cells were not unlocked before protection",
          ),
          p("كلمة السر طويلة", "Password too long"),
        ],
        answer: 2,
        explanation: p(
          "الافتراضي قفل الكل؛ افتح المدخلات أولًا.",
          "Default locks everything; unlock inputs first.",
        ),
      },
      {
        question: p(
          "خصم يتجاوز 50% نادر لكنه مشروع بموافقة مدير. نمط تنبيه؟",
          "Discount above 50% is rare but legitimate with manager approval. Alert style?",
        ),
        options: [
          p("Stop يرفض دائمًا", "Stop: always rejects"),
          p("بلا تحقق إطلاقًا", "No validation at all"),
          p("حذف الخلية", "Delete the cell"),
          p(
            "Warning يحذر ويسمح بتوثيق",
            "Warning: warns and allows with documentation",
          ),
        ],
        answer: 3,
        explanation: p(
          "استثناء مشروع يحتاج تحذيرًا لا رفضًا مطلقًا.",
          "A legitimate exception needs a warning, not absolute rejection.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-tables-structured-references",
    title: p(
      "جداول Excel (Excel Tables): مراجع مهيكلة (Structured References) وصف إجمالي",
      "Excel Tables: structured references and a total row",
    ),
    summary: p(
      "تحويل نطاق خام إلى جدول رسمي يتمدد وحده: صيغ بأسماء أعمدة مقروءة، تنسيق متناوب، فلاتر مدمجة، وصف إجمالي — أساس المحاور وPower Query لاحقًا.",
      "Turning a raw range into a formal self-expanding table: readable column-name formulas, banded formatting, built-in filters, and a total row—the foundation for pivots and Power Query later.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-us/excel/using-structured-references-with-excel-tables",
    prerequisites: [
      p(
        "تحقق من البيانات وحماية من الدرس السابق.",
        "Data validation and protection from the previous lesson.",
      ),
    ],
    objectives: [
      p(
        "إنشاء جدول بـ Ctrl+T وتسميته اسمًا ذا معنى.",
        "Create a table with Ctrl+T and give it a meaningful name.",
      ),
      p(
        "كتابة صيغة مرجع مهيكل بأسماء الأعمدة.",
        "Write a structured-reference formula using column names.",
      ),
      p(
        "إضافة صف إجمالي (Total Row) بدوال تجميع.",
        "Add a Total Row with aggregate functions.",
      ),
      p(
        "الاستفادة من التمدد التلقائي للصيغ والتنسيق عند إضافة صفوف.",
        "Benefit from automatic formula/format expansion when adding rows.",
      ),
      p(
        "التمييز بين جدول Excel ونطاق منسق شكليًا.",
        "Distinguish an Excel Table from a merely formatted range.",
      ),
    ],
    explanation: [
      p(
        "جدول Excel (Table) كائن رسمي لا مجرد تلوين: حدّد النطاق واضغط Ctrl+T مع تأكيد وجود عناوين، ثم سمّه من Table Design مثل Sales. يتمدد تلقائيًا عند كتابة صف جديد أسفله، وتمتد صيغه وتنسيقه وفلاتره معه، فلا تنسى صفًا خارج نطاق SUM.",
        "An Excel Table is a formal object, not mere colouring: select the range, Ctrl+T, confirm headers, then name it on Table Design, e.g. Sales. It expands automatically when you type a new row below, carrying formulas, formatting, and filters—so no row is forgotten outside a SUM range.",
      ),
      p(
        "المرجع المهيكل (Structured Reference) يكتب الصيغة بأسماء الأعمدة: =[@Qty]*[@Price] تعني كمية هذا الصف في سعره، و=SUM(Sales[Revenue]) مجموع عمود الإيراد كله. الصيغة تُقرأ كجملة عمل وت survive إدراج أعمدة وصفوف بلا انزلاق عناوين.",
        "A structured reference writes formulas with column names: =[@Qty]*[@Price] means this row's quantity times its price; =SUM(Sales[Revenue]) totals the whole revenue column. The formula reads like a business sentence and survives column/row inserts without address slippage.",
      ),
      p(
        "صف الإجمالي (Total Row) من Table Design يعرض مجموعًا أو متوسطًا أو عددًا لكل عمود ويحترم الفلترة فيعرض إجمالي الظاهر فقط — سلوك يفاجئ من يتوقع إجمالي الكل. وثّق في عنوان التقرير أي إجمالي تعرض.",
        "The Total Row from Table Design shows sum/average/count per column and respects filtering, showing visible-only totals—a behaviour surprising anyone expecting the grand total. Document in the report title which total you show.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — جدول مبيعات يتمدد",
          "Start here: an easy example first — a self-expanding sales table",
        ),
        paragraphs: [
          p(
            "بياناتنا: Product وQty وPrice في A1:C4 لثلاثة منتجات. (1) حدّد A1:C4 واضغط Ctrl+T وأكد العناوين. (2) سمّ الجدول Sales من Table Design. (3) في D1 اكتب Revenue وفي D2 اكتب =[@Qty]*[@Price] فتمتلئ العمود كله تلقائيًا: 5400 و2400 و3600. (4) اكتب صفًا رابعًا أسفل الجدول فيتمدد ويحسب وحده.",
            "Our data: Product, Qty, Price in A1:C4 for three products. (1) Select A1:C4, Ctrl+T, confirm headers. (2) Name the table Sales on Table Design. (3) In D1 type Revenue, in D2 type =[@Qty]*[@Price]; the whole column fills automatically: 5400, 2400, 3600. (4) Type a fourth row below the table; it expands and calculates alone.",
          ),
          p(
            "قارن بصيغة العناوين =B2*C2 المنسوخة يدويًا: المرجع المهيكل يشرح نفسه لمن يرث الملف بعدك، وهذا نصف الاحتراف.",
            "Compare with hand-copied =B2*C2: the structured reference explains itself to whoever inherits the file—that is half of professionalism.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Ctrl+T on A1:C4, name table Sales\nD2: =[@Qty]*[@Price]  -> fills 5400, 2400, 3600\n=SUM(Sales[Revenue])  -> 11400",
          explanation: p(
            "عمود محسوب يمتلئ وحده ومجموع باسم العمود.",
            "A calculated column fills itself; total by column name.",
          ),
          expectedOutput: "5400, 2400, 3600; total 11400",
        },
        table: {
          title: p(
            "قرار: جدول رسمي أم نطاق عادي؟",
            "Decision: formal table or plain range?",
          ),
          headers: [
            p("الحالة", "Situation"),
            p("الاختيار", "Choice"),
            p("السبب", "Reason"),
          ],
          rows: [
            [
              p("بيانات تنمو بصفوف جديدة", "Data growing with new rows"),
              p("جدول Excel", "Excel Table"),
              p("تمدد وصيغ تلقائية", "Auto-expansion and formulas"),
            ],
            [
              p("مصدر محور أو Power Query", "Pivot or Power Query source"),
              p("جدول Excel", "Excel Table"),
              p("نطاق ديناميكي موثوق", "Reliable dynamic range"),
            ],
            [
              p("تخطيط تقرير حر الشكل", "Free-form report layout"),
              p("نطاق عادي", "Plain range"),
              p(
                "الجدول يفرض بنية مستطيلة",
                "Table enforces rectangular structure",
              ),
            ],
            [
              p("عناوين مكررة أو فارغة", "Duplicate or blank headers"),
              p("أصلح ثم جدول", "Fix, then table"),
              p("الجدول يشترط عناوين فريدة", "Table requires unique headers"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: اسم جدول ذو معنى", "Tip: a meaningful table name"),
          body: p(
            "Sales وCustomers وProducts أسماء تشرح الصيغ؛ Table1 وTable2 لغز لمن بعدك.",
            "Sales, Customers, Products explain formulas; Table1 and Table2 are a riddle for successors.",
          ),
        },
      },
      {
        title: p(
          "صف إجمالي وفلترة وحدود الجدول",
          "Total row, filtering, and table limits",
        ),
        paragraphs: [
          p(
            "فعّل Total Row من Table Design فيظهر صف أسفل الجدول؛ اختر لعمود Revenue دالة Sum فيعرض 11400. طبّق فلترًا على منتج واحد فيعرض إجماليه فقط لأنه يستخدم SUBTOTAL داخليًا. هذا ممتاز لاستكشاف تفاعلي وخطير إن قُدّم كإجمالي عام دون تنبيه.",
            "Enable Total Row on Table Design; a row appears below. Choose Sum for Revenue: 11400. Filter to one product and it shows only that total because it uses SUBTOTAL internally. Excellent for interactive exploration, dangerous if presented as the grand total without a note.",
          ),
          p(
            "حدود صادقة: الجدول مستطيل بعناوين فريدة وبلا صفوف فارغة داخلية أو خلايا مدمجة؛ بيانات فوضوية تحتاج تنظيفًا قبل الجدولة. في Google Sheets لا يوجد كائن جدول مكافئ تمامًا بمراجع مهيكلة (توجد جداول منسقة أحدث بلا نفس المراجع)، وفي Calc نطاقات قاعدة بيانات جزئية؛ صيغ المراجع المهيكلة ميزة Excel أساسًا.",
            "Honest limits: a table is rectangular with unique headers, no inner blank rows or merged cells; messy data needs cleaning before tabling. Google Sheets has no fully equivalent table object with structured references, and Calc has partial database ranges; structured references are essentially an Excel feature.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Table Design > Total Row > Revenue: Sum -> 11400\nFilter to Keyboard only -> total row shows 5400",
          explanation: p(
            "إجمالي يحترم الفلترة الظاهرة.",
            "A total respecting visible filtering.",
          ),
          expectedOutput: "11400 unfiltered; 5400 filtered to Keyboard",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: إجمالي مفلتر يُقدَّم كعام",
            "Warning: filtered total presented as grand",
          ),
          body: p(
            "عنوان تقريرك يجب أن يقول «إجمالي الظاهر بعد الفلترة» إن كان صف الإجمالي مفلترًا.",
            "Your report title must say 'visible total after filtering' when the total row is filtered.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: تلوين نطاق وتسميته جدولًا",
          "Mistake: colouring a range and calling it a table",
        ),
        body: p(
          "التنسيق الشكلي لا يتمدد ولا يحمل مراجع مهيكلة. Ctrl+T هو الجدول الحقيقي.",
          "Cosmetic formatting does not expand or carry structured references. Ctrl+T is the real table.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: عناوين مكررة أو فارغة",
          "Mistake: duplicate or blank headers",
        ),
        body: p(
          "Excel يعيد تسميتها قسرًا فتنكسر صيغ متوقعة. عناوين فريدة واضحة أولًا.",
          "Excel force-renames them, breaking expected formulas. Unique clear headers first.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: صف فارغ يقطع التمدد",
          "Mistake: blank row cutting expansion",
        ),
        body: p(
          "صف فارغ أسفل الجدول يمنع ضم البيانات الجديدة فيبقى خارج الحساب صامتًا.",
          "A blank row below the table blocks new data joining, silently outside calculations.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: عمود هامش مهيكل",
          "Exercise: structured margin column",
        ),
        prompt: p(
          "جدول Sales فيه Price وCost. اكتب صيغة عمود Margin بمرجع مهيكل، واحسبها لسعر 450 وتكلفة 300.",
          "Table Sales has Price and Cost. Write a Margin column formula with structured references; evaluate at price 450, cost 300.",
        ),
        requirements: [
          p(
            "مرجع هذا الصف @ للعمودين.",
            "This-row @ reference for both columns.",
          ),
        ],
        hint: p(
          "(السعر ناقص التكلفة) على السعر.",
          "(Price minus Cost) over Price.",
        ),
        solution: {
          language: "excel",
          code: "=([@Price]-[@Cost]) / [@Price]  -> 33.33%",
          explanation: p(
            "هامش على السعر بصيغة تقرأ كجملة.",
            "Margin on price in a sentence-like formula.",
          ),
        },
      },
      {
        title: p("تمرين: مجموع عمود", "Exercise: column total"),
        prompt: p(
          "اكتب مجموع عمود Revenue في جدول Sales بمرجع مهيكل دون عناوين خلايا.",
          "Write the total of the Revenue column in table Sales with a structured reference, no cell addresses.",
        ),
        requirements: [
          p(
            "اسم الجدول والعمود بين قوسين.",
            "Table name and bracketed column.",
          ),
        ],
        hint: p("SUM حول Sales[Revenue].", "SUM around Sales[Revenue]."),
        solution: {
          language: "excel",
          code: "=SUM(Sales[Revenue])  -> 11400",
          explanation: p(
            "يتمدد المجموع مع نمو الجدول تلقائيًا.",
            "The total expands as the table grows.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "Ctrl+T جدول رسمي يتمدد بصيغه وتنسيقه.",
        "Ctrl+T makes a formal table expanding with formulas and format.",
      ),
      p(
        "مراجع مهيكلة بأسماء أعمدة تُقرأ وتدوم.",
        "Structured references read clearly and endure.",
      ),
      p(
        "صف إجمالي يحترم الفلترة الظاهرة.",
        "Total row respects visible filtering.",
      ),
      p(
        "عناوين فريدة وبلا صفوف فارغة قاطعة.",
        "Unique headers, no cutting blank rows.",
      ),
      p(
        "الجدول أساس المحاور وPower Query.",
        "Tables underpin pivots and Power Query.",
      ),
    ],
    glossary: [
      [
        "Excel Table",
        "كائن جدول رسمي يتمدد تلقائيًا.",
        "Formal table object that auto-expands.",
      ],
      [
        "Structured Reference",
        "صيغة بأسماء جدول وأعمدة.",
        "Formula using table and column names.",
      ],
      [
        "Calculated Column",
        "عمود صيغة واحدة لكل صفوفه.",
        "Column with one formula for all rows.",
      ],
      [
        "Total Row",
        "صف إجمالي أسفل الجدول يحترم الفلترة.",
        "Total row below table respecting filters.",
      ],
    ],
    code: "D2: =[@Qty]*[@Price]\n=SUM(Sales[Revenue]) -> 11400",
    quiz: [
      {
        question: p(
          "صف جديد كُتب أسفل جدول فلم يدخل في المجموع. السبب الأرجح؟",
          "A new row typed below a table did not enter the total. Likely cause?",
        ),
        options: [
          p("المجموع نصي", "Total is text"),
          p(
            "صف فارغ فصل الجديد عن الجدول فلم يتمدد",
            "A blank row separated it, so the table did not expand",
          ),
          p("الجدول محمي حتمًا", "Table must be protected"),
          p("التنسيق متناوب", "Banded formatting"),
        ],
        answer: 1,
        explanation: p(
          "التمدد يحتاج اتصالًا مباشرًا بلا فراغ قاطع.",
          "Expansion needs direct adjacency with no blank gap.",
        ),
      },
      {
        question: p(
          "صيغة =[@Qty]*[@Price] تعني؟",
          "Formula =[@Qty]*[@Price] means?",
        ),
        options: [
          p("مجموع العمودين", "Sum of both columns"),
          p("أول صف فقط", "First row only"),
          p(
            "كمية هذا الصف في سعر هذا الصف",
            "This row's quantity times this row's price",
          ),
          p("متوسط الكمية والسعر", "Average of quantity and price"),
        ],
        answer: 2,
        explanation: p(
          "@ تعني هذا الصف في المرجع المهيكل.",
          "@ means this row in structured references.",
        ),
      },
      {
        question: p(
          "صف إجمالي أظهر 5400 بدل 11400 بعد فلترة منتج واحد. هذا؟",
          "Total row showed 5400 instead of 11400 after filtering one product. This is?",
        ),
        options: [
          p("عطل في الجدول", "Table malfunction"),
          p("المجموع نسي صفوفًا", "Total forgot rows"),
          p("خطأ تنسيق", "Formatting error"),
          p(
            "سلوك صحيح: إجمالي الظاهر فقط",
            "Correct behaviour: visible-only total",
          ),
        ],
        answer: 3,
        explanation: p(
          "صف الإجمالي يستخدم SUBTOTAL المحترم للفلترة.",
          "Total row uses filter-respecting SUBTOTAL.",
        ),
      },
      {
        question: p(
          "بيانات بعناوين مكررة وخلايا مدمجة تريد جدولتها. أول خطوة؟",
          "Data with duplicate headers and merged cells to be tabled. First step?",
        ),
        options: [
          p(
            "تنظيف: عناوين فريدة وفك دمج وبلا فراغات داخلية",
            "Clean: unique headers, unmerge, no inner blanks",
          ),
          p("Ctrl+T فورًا", "Ctrl+T immediately"),
          p("تلوينها فقط", "Just colour it"),
          p("حذف العناوين", "Delete headers"),
        ],
        answer: 0,
        explanation: p(
          "الجدول يشترط بنية مستطيلة نظيفة.",
          "A table requires a clean rectangular structure.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-sort-filter-subtotal",
    title: p(
      "الفرز (Sort) والفلترة (Filter) وSUBTOTAL وإزالة التكرار",
      "Sorting, filtering, SUBTOTAL, and removing duplicates",
    ),
    summary: p(
      "استكشاف جدول كبير بأمان: فرز متعدد المستويات دون كسر الصفوف، فلترة نصية ورقمية، إجماليات الظاهر بـ SUBTOTAL، وكشف التكرار قبل حذفه.",
      "Exploring a big table safely: multi-level sorting without breaking rows, text and numeric filters, visible totals with SUBTOTAL, and detecting duplicates before deleting them.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-us/office/filter-data-in-a-range-or-table-01832226-31b5-4568-8806-38c37dcc180e",
    prerequisites: [
      p(
        "جداول Excel ومراجع مهيكلة من الدرس السابق.",
        "Excel Tables and structured references from the previous lesson.",
      ),
    ],
    objectives: [
      p(
        "فرز بمستويات متعددة مع توسيع التحديد لحماية الصفوف.",
        "Sort by multiple levels expanding the selection to protect rows.",
      ),
      p(
        "فلترة بشروط نصية ورقمية وتاريخية وبحث جزئي.",
        "Filter by text, numeric, date, and partial-match conditions.",
      ),
      p(
        "حساب إجمالي الظاهر بـ SUBTOTAL وAGGREGATE.",
        "Compute visible totals with SUBTOTAL and AGGREGATE.",
      ),
      p(
        "كشف صفوف مكررة بـ COUNTIFS قبل إزالتها.",
        "Detect duplicate rows with COUNTIFS before removing them.",
      ),
      p(
        "التمييز بين إخفاء بالفلترة وحذف فعلي.",
        "Distinguish filter-hiding from actual deletion.",
      ),
    ],
    explanation: [
      p(
        "الفرز (Sort) من Data > Sort يرتب بمستوى أو أكثر: منطقة ثم إيراد تنازليًا مثلًا. الخطر التاريخي: فرز عمود واحد دون توسيع التحديد يفكك الصفوف فينفصل الاسم عن رقمه. داخل جدول Excel الفرز آمن بنيويًا لأن الصف وحدة واحدة؛ خارج الجدول اختر Expand the selection دائمًا.",
        "Sorting via Data > Sort orders by one or more levels: region, then revenue descending. The historic danger: sorting one column without expanding the selection tears rows apart, separating names from numbers. Inside an Excel Table sorting is structurally safe because the row is one unit; outside, always choose Expand the selection.",
      ),
      p(
        "الفلترة (Filter) من أسهم العناوين أو Data > Filter تخفي صفوفًا لا تحذفها: نص يحتوي، رقم أكبر من، تاريخ بين، أعلى عشرة. الصفوف المخفية لا تدخل SUBTOTAL لكنها تدخل SUM العادية؛ هذا الفرق مصدر تقارير متناقضة كثيرة.",
        "Filtering from header arrows or Data > Filter hides rows without deleting: text contains, number greater than, date between, top ten. Hidden rows are excluded from SUBTOTAL but included in ordinary SUM; that difference sources many contradictory reports.",
      ),
      p(
        "SUBTOTAL(109, نطاق) مجموع الظاهر فقط متجاهلًا المخفي بالفلترة، وSUBTOTAL(103) عدد الظاهر. إزالة التكرار Data > Remove Duplicates تحذف فعليًا؛ قبلها اكشف التكرار بعمود COUNTIFS على المفتاح المركب واعرض المكرر للمراجعة، واحتفظ بنسخة خام.",
        "SUBTOTAL(109, range) sums visible only ignoring filter-hidden; SUBTOTAL(103) counts visible. Remove Duplicates on Data actually deletes; before it, detect duplicates with a COUNTIFS column on the composite key, review them, and keep a raw copy.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — فلترة منطقة وإجمالي ظاهر",
          "Start here: an easy example first — filter a region, total visible",
        ),
        paragraphs: [
          p(
            "طلبات: مناطق North وSouth وإيرادات 5400 و2400 و3600 و1800 حيث الشمال 5400 و3600 والجنوب 2400 و1800. (1) فعّل الفلتر من Data > Filter. (2) من سهم المنطقة اختر North فقط فتختفي صفوف الجنوب. (3) إجمالي الظاهر =SUBTOTAL(109,D2:D5) يعطي 9000، بينما =SUM(D2:D5) تعطي 13200 شاملة المخفي. الرقمان صحيحان لسؤالين مختلفين.",
            "Orders: North and South regions, revenues 5400, 2400, 3600, 1800 where North is 5400+3600 and South 2400+1800. (1) Enable Data > Filter. (2) From the region arrow choose North only; South rows hide. (3) Visible total =SUBTOTAL(109,D2:D5) gives 9000, while =SUM(D2:D5) gives 13200 including hidden. Both numbers are correct for different questions.",
          ),
          p(
            "سمِّ تقريرك بحسب الرقم: «إيراد الشمال الظاهر» مقابل «الإيراد الكلي». أغلب اجتماعات الأرقام المتناقضة خلاف تسمية لا حساب.",
            "Name your report by the number: 'visible North revenue' versus 'grand revenue'. Most contradictory-number meetings are naming disputes, not arithmetic.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Filter Region = North (5400, 3600 visible)\n=SUBTOTAL(109,D2:D5) -> 9000   (visible only)\n=SUM(D2:D5)          -> 13200  (all rows)",
          explanation: p(
            "SUBTOTAL يحترم الفلترة وSUM تتجاهلها.",
            "SUBTOTAL respects filtering; SUM ignores it.",
          ),
          expectedOutput: "9000 visible; 13200 total",
        },
        table: {
          title: p(
            "قرار: فرز أم فلترة أم حذف؟",
            "Decision: sort, filter, or delete?",
          ),
          headers: [
            p("الحاجة", "Need"),
            p("الأداة", "Tool"),
            p("أثر على البيانات", "Effect on data"),
          ],
          rows: [
            [
              p("ترتيب للقراءة", "Order for reading"),
              p("Sort متعدد المستويات", "Multi-level Sort"),
              p("يعيد ترتيب الصفوف فعليًا", "Actually reorders rows"),
            ],
            [
              p("تركيز مؤقت على شريحة", "Temporary focus on a slice"),
              p("Filter", "يخفي ولا يحذف"),
            ],
            [
              p("إجمالي شريحة ظاهرة", "Visible slice total"),
              p("SUBTOTAL 109", "يتجاهل المخفي"),
            ],
            [
              p("تكرار مؤكد زائد", "Confirmed redundant duplicates"),
              p("Remove Duplicates", "حذف فعلي لا رجعة سهلة"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: انسخ قبل الحذف", "Tip: copy before deleting"),
          body: p(
            "قبل Remove Duplicates انسخ الورقة خامًا؛ الحذف بلا نسخة مقامرة ببيانات لا تعود.",
            "Before Remove Duplicates copy the raw sheet; deleting without a copy gambles irreplaceable data.",
          ),
        },
      },
      {
        title: p(
          "كشف تكرار بمفتاح مركب قبل الإزالة",
          "Detecting duplicates by composite key before removal",
        ),
        paragraphs: [
          p(
            "طلب مكرر يعني نفس رقم الطلب والتاريخ والمبلغ معًا لا تشابهًا جزئيًا. عمود كشف: =COUNTIFS($A$2:$A$9,A2,$B$2:$B$9,B2,$D$2:$D$9,D2) يعيد أكبر من 1 للمكرر. فلتر الأكبر من 1 وراجع بعينك: قد يكون طلبين شرعيين بنفس المبلغ في يوم واحد برقمين مختلفين.",
            "A duplicate order means same order number, date, and amount together, not partial similarity. Detection column: =COUNTIFS($A$2:$A$9,A2,$B$2:$B$9,B2,$D$2:$D$9,D2) returns above 1 for duplicates. Filter above 1 and eyeball: two legitimate same-amount orders in one day have different numbers.",
          ),
          p(
            "عند التأكد: Data > Remove Duplicates واختر أعمدة المفتاح فقط لا كل الأعمدة، فيبقى أول ظهور ويحذف التكرار. وثّق عدد المحذوف في سجل تنظيفك.",
            "Once confirmed: Data > Remove Duplicates choosing only key columns, keeping first occurrence. Document the deleted count in your cleaning log.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "=COUNTIFS($A$2:$A$9,A2,$B$2:$B$9,B2,$D$2:$D$9,D2) -> >1 means duplicate",
          explanation: p(
            "عدّ تطابق المفتاح المركب يكشف التكرار قبل حذفه.",
            "Counting composite-key matches reveals duplicates before deletion.",
          ),
          expectedOutput: "Values above 1 flag duplicate rows",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: فرز عمود وحيد خارج جدول",
            "Warning: sorting a lone column outside a table",
          ),
          body: p(
            "فرز عمود أسماء وحده دون توسيع يفصل الأسماء عن أرقامها فسادًا صامتًا يصعب عكسه.",
            "Sorting a name column alone without expanding separates names from numbers—silent corruption hard to reverse.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: SUM على بيانات مفلترة ظنًا أنها الظاهر",
          "Mistake: SUM over filtered data thinking it is visible",
        ),
        body: p(
          "SUM تشمل المخفي؛ إجمالي الظاهر SUBTOTAL 109.",
          "SUM includes hidden; visible total is SUBTOTAL 109.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: حذف تكرار بكل الأعمدة",
          "Mistake: removing duplicates on all columns",
        ),
        body: p(
          "اختلاف ملاحظة تافهة يمنع كشف تكرار حقيقي. أعمدة المفتاح فقط.",
          "A trivial note difference blocks true duplicate detection. Key columns only.",
        ),
      },
      {
        kind: "security",
        title: p("خطأ: فلترة تُنسى مفعلة", "Mistake: forgotten active filter"),
        body: p(
          "تقرير يبدو ناقصًا لأن فلترًا قديمًا يخفي نصف الصفوف. افحص الأسهم وأرقام الصفوف الزرقاء.",
          "A report looks short because an old filter hides half the rows. Check arrows and blue row numbers.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: إجمالي ظاهر", "Exercise: visible total"),
        prompt: p(
          "بعد فلترة إيرادات D2:D9 على منطقة واحدة اكتب صيغة مجموع الظاهر وعدد الظاهر.",
          "After filtering revenues D2:D9 to one region, write visible sum and visible count formulas.",
        ),
        requirements: [
          p("SUBTOTAL برمزين صحيحين.", "SUBTOTAL with correct codes."),
        ],
        hint: p(
          "109 مجموع و103 عدد للظاهر.",
          "109 sum, 103 count for visible.",
        ),
        solution: {
          language: "excel",
          code: "=SUBTOTAL(109,D2:D9)\n=SUBTOTAL(103,D2:D9)",
          explanation: p(
            "كلاهما يتجاهل المخفي بالفلترة.",
            "Both ignore filter-hidden rows.",
          ),
        },
      },
      {
        title: p("تمرين: فرز آمن", "Exercise: safe sort"),
        prompt: p(
          "جدول طلبات خارج جدول Excel تريد فرزه منطقة ثم إيراد تنازليًا. اذكر خطوات تحفظ سلامة الصفوف.",
          "Orders outside an Excel Table to sort by region then revenue descending. State steps preserving row integrity.",
        ),
        requirements: [
          p(
            "تحديد النطاق كاملًا ومستويان.",
            "Full range selection and two levels.",
          ),
        ],
        hint: p(
          "Data > Sort مع Expand the selection.",
          "Data > Sort with Expand the selection.",
        ),
        solution: {
          language: "excel",
          code: "Select whole data range > Data > Sort\nLevel1 Region A-Z, Level2 Revenue Largest-Smallest\nEnsure 'My data has headers' checked",
          explanation: p(
            "النطاق الكامل يبقي كل صف وحدة واحدة.",
            "Full range keeps each row one unit.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "فرز داخل جدول آمن وخارجه بتوسيع التحديد.",
        "Sort inside tables safely; outside, expand selection.",
      ),
      p("فلترة تخفي ولا تحذف.", "Filtering hides, never deletes."),
      p(
        "SUBTOTAL 109 إجمالي الظاهر وSUM إجمالي الكل.",
        "SUBTOTAL 109 visible total; SUM grand total.",
      ),
      p(
        "اكشف التكرار بمفتاح مركب قبل حذفه.",
        "Detect duplicates by composite key before deleting.",
      ),
      p("انسخ خامًا قبل أي حذف.", "Copy raw before any deletion."),
    ],
    glossary: [
      [
        "Filter",
        "إخفاء صفوف لا تطابق شرطًا.",
        "Hiding rows not matching a condition.",
      ],
      [
        "SUBTOTAL",
        "تجميع يحترم الصفوف الظاهرة.",
        "Aggregation respecting visible rows.",
      ],
      [
        "Composite key",
        "مفتاح من أعمدة متعددة معًا.",
        "Key made of several columns together.",
      ],
      [
        "Remove Duplicates",
        "حذف صفوف مكررة فعليًا.",
        "Actually deleting duplicate rows.",
      ],
    ],
    code: "=SUBTOTAL(109,D2:D5) -> 9000 (North visible)\n=SUM(D2:D5) -> 13200 (all)",
    quiz: [
      {
        question: p(
          "بعد فلترة الشمال أظهر SUM قيمة 13200 وتوقع المدير 9000. تفسير؟",
          "After filtering North, SUM showed 13200 while the manager expected 9000. Explanation?",
        ),
        options: [
          p("الفلتر معطل", "Filter is broken"),
          p("الأرقام مكررة", "Numbers duplicated"),
          p(
            "SUM تشمل المخفي؛ الظاهر SUBTOTAL 109",
            "SUM includes hidden; visible is SUBTOTAL 109",
          ),
          p("التنسيق يخفي صفوفًا", "Formatting hides rows"),
        ],
        answer: 2,
        explanation: p(
          "سؤالان مختلفان ورقمان صحيحان بتسمية دقيقة.",
          "Two different questions, two correct numbers with precise naming.",
        ),
      },
      {
        question: p(
          "فرز عمود أسماء وحده خارج جدول واختيار Continue with current selection. النتيجة؟",
          "Sorting a name column alone outside a table choosing Continue with current selection. Result?",
        ),
        options: [
          p("فرز آمن كامل", "Fully safe sort"),
          p("حذف الصفوف", "Rows deleted"),
          p("فلترة تلقائية", "Automatic filtering"),
          p(
            "تنفصل الأسماء عن بقية صفوفها فسادًا",
            "Names separate from their rows—corruption",
          ),
        ],
        answer: 3,
        explanation: p(
          "توسيع التحديد شرط سلامة الفرز خارج الجداول.",
          "Expanding selection is the safety condition outside tables.",
        ),
      },
      {
        question: p(
          "طلبان بنفس المبلغ والتاريخ ورقمين مختلفين. هل هما تكرار؟",
          "Two orders same amount and date, different numbers. Duplicates?",
        ),
        options: [
          p(
            "لا؛ المفتاح المركب يشمل رقم الطلب المختلف",
            "No; composite key includes the differing order number",
          ),
          p("نعم احذف واحدًا", "Yes delete one"),
          p("نعم إن تشابه الاسم", "Yes if names match"),
          p("لا يمكن الفحص", "Cannot check"),
        ],
        answer: 0,
        explanation: p(
          "التكرار تطابق مفتاح كامل لا تشابه جزئي.",
          "Duplication is full key match, not partial similarity.",
        ),
      },
      {
        question: p(
          "تقرير ناقص نصف الصفوف وأرقام الصفوف زرقاء متقطعة. التشخيص؟",
          "A report missing half its rows with blue discontinuous row numbers. Diagnosis?",
        ),
        options: [
          p("حذف فعلي", "Actual deletion"),
          p("فلتر مفعّل منسي يخفي صفوفًا", "Forgotten active filter hiding rows"),
          p("حماية ورقة", "Sheet protection"),
          p("تنسيق شرطي", "Conditional formatting"),
        ],
        answer: 1,
        explanation: p(
          "أرقام زرقاء متقطعة علامة فلترة نشطة.",
          "Blue discontinuous numbers signal active filtering.",
        ),
      },
    ],
  }),
];
