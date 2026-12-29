import type { CourseLesson } from "@/data/course-types";

export const powerBiUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "dax-calculate-filter-modification",
    titleAr:
      "دالة CALCULATE وتعديل الفلاتر (CALCULATE and Filter Modification): أهم دالة في DAX",
    titleEn:
      "CALCULATE and filter modification: the most important DAX function",
    summaryAr:
      "CALCULATE يقيّم مقياسًا في سياق فلترة معدّل: إضافة فلتر، استبداله، إزالته بـALL وREMOVEFILTERS، وKEEPFILTERS، وحصة من الإجمالي ونمو مقارنة، بأرقام مثالنا: North ثابت 210 وحصة Sara ‏53.33%.",
    summaryEn:
      "CALCULATE evaluates a measure in a modified filter context: adding a filter, replacing it, removing it with ALL and REMOVEFILTERS, KEEPFILTERS, share of total and comparisons—with our numbers: fixed North 210 and Sara's 53.33% share.",
    duration: "90 دقيقة",
    source: "https://learn.microsoft.com/en-us/dax/calculate-function-dax",
    objectivesAr: [
      "كتابة CALCULATE بفلتر بسيط ومتعدد.",
      "إزالة فلاتر بـALL/REMOVEFILTERS لحصة من إجمالي.",
      "تمييز استبدال فلتر من تقاطعه وKEEPFILTERS.",
      "بناء مقاييس North ثابت وحصة عميل بقيم حرفية.",
      "تجنب CALCULATE متداخلة بلا حاجة وقراءة ترتيب التقييم.",
    ],
    objectivesEn: [
      "Write CALCULATE with single and multiple filters.",
      "Remove filters with ALL/REMOVEFILTERS for share of total.",
      "Distinguish filter replacement from intersection and KEEPFILTERS.",
      "Build fixed-North and customer-share measures with literal values.",
      "Avoid needless nested CALCULATE and read evaluation order.",
    ],
    explanationAr: [
      'CALCULATE(تعبير، فلتر1، فلتر2...) يقيّم التعبير بعد تعديل سياق الفلترة الحالي بالفلاتر المعطاة. فلتر بولياني بسيط Customer[Region]="North" يستبدل فلتر Region الحالي بقيمة North؛ فلاتر متعددة تتقاطع (AND). هي بوابة كل مقياس شرطي ومقارن وزمني في DAX.',
      "ALL(Customer) أو REMOVEFILTERS(Customer) يزيل فلاتر جدول/عمود: مقام حصة من الإجمالي. حصة عميل في رسم عملاء: DIVIDE([Total Revenue], CALCULATE([Total Revenue], ALL(Customer))) يعطي Sara ‏160÷300=53.33% وOmar ‏30% وLina ‏16.67%. ALLSELECTED يبقي فلاتر خارج الرسم (Slicer) ويزيل سياق نقطة الرسم فقط — فرق دقيق مهم.",
      "KEEPFILTERS يجعل فلتر CALCULATE يتقاطع مع الحالي بدل استبداله: مقياس North مع Slicer South يعطي فراغًا (تقاطع مستحيل) بدل 210. اختر بوعي: استبدال لسؤال ثابت، وتقاطع لسؤال «ضمن اختيار المستخدم».",
    ],
    explanationEn: [
      'CALCULATE(expression, filter1, filter2...) evaluates the expression after modifying the current filter context with given filters. A simple Boolean filter Customer[Region]="North" replaces the current Region filter with North; multiple filters intersect (AND). It is the gateway to every conditional, comparative, and time measure in DAX.',
      "ALL(Customer) or REMOVEFILTERS(Customer) removes table/column filters: the share-of-total denominator. Customer share in a customer chart: DIVIDE([Total Revenue], CALCULATE([Total Revenue], ALL(Customer))) gives Sara 160/300=53.33%, Omar 30%, Lina 16.67%. ALLSELECTED keeps filters outside the visual (slicers) and removes only the data-point context—a subtle important difference.",
      "KEEPFILTERS makes CALCULATE's filter intersect the current one instead of replacing it: a North measure with South slicer gives blank (impossible intersection) instead of 210. Choose deliberately: replace for a fixed question, intersect for 'within the user's selection'.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — North ثابت وحصة Sara",
          en: "Start here: easy example first—fixed North and Sara's share",
        },
        paragraphs: {
          ar: [
            '(1) North Revenue = CALCULATE([Total Revenue], Customer[Region] = "North") بطاقته 210 دائمًا حتى مع Slicer South لأن الفلتر يستبدل. (2) Revenue Share % = DIVIDE([Total Revenue], CALCULATE([Total Revenue], ALL(Customer))) في رسم عملاء: Sara ‏53.33% وOmar ‏30.00% وLina ‏16.67% ومجموعها 100%.',
            "غيّر Slicer المنطقة إلى North: حصة Sara داخل North تصير 160÷210=76.19% إن استعملت ALLSELECTED للمقام، وتبقى 53.33% مع ALL. أي سؤال تريد؟ «حصة من الكل» أم «حصة من المختار»؟",
          ],
          en: [
            '(1) North Revenue = CALCULATE([Total Revenue], Customer[Region] = "North") card always 210 even with South slicer because the filter replaces. (2) Revenue Share % = DIVIDE([Total Revenue], CALCULATE([Total Revenue], ALL(Customer))) in a customer chart: Sara 53.33%, Omar 30.00%, Lina 16.67%, summing to 100%.',
            "Set region slicer to North: Sara's share within North becomes 160/210=76.19% with ALLSELECTED denominator, stays 53.33% with ALL. Which question do you want: 'share of everything' or 'share of selection'?",
          ],
        },
        code: {
          language: "dax",
          snippet:
            'North Revenue = CALCULATE ( [Total Revenue], Customer[Region] = "North" )\nRevenue Share % =\n    DIVIDE ( [Total Revenue], CALCULATE ( [Total Revenue], ALL ( Customer ) ) )\n// North Revenue: 210 always | Sara share: 53.33% | Omar: 30.00% | Lina: 16.67%',
          explanation: {
            ar: "فلتر مستبدل وحصة بإزالة فلاتر العميل.",
            en: "Replacing filter and share by removing customer filters.",
          },
          expectedOutput: "210; 53.33% / 30.00% / 16.67%",
        },
      },
      {
        title: {
          ar: "فلاتر جدولية وFILTER ومتى تتجنبها",
          en: "Table filters, FILTER, and when to avoid it",
        },
        paragraphs: {
          ar: [
            "فلتر جدولي FILTER(Sales, Sales[Qty] >= 2) داخل CALCULATE يبقي صفوف كمية 2 فأكثر: صفوف 1 و2 و6 إيرادها 100+60+30=190. قوي لكنه يمسح جدولًا كاملًا بسياق صف؛ فلتر بولياني بسيط على عمود أسرع وأوضح متى أمكن. لا تلفّ كل مقياس بـFILTER احتياطًا.",
            "شروط على مقياس (عملاء إيرادهم >100) تحتاج FILTER على البعد مع انتقال سياق: CALCULATE(COUNTROWS(Customer), FILTER(Customer, [Total Revenue] > 100)) يعطي 1 (Sara فقط 160؛ Omar ‏90).",
          ],
          en: [
            "Table filter FILTER(Sales, Sales[Qty] >= 2) inside CALCULATE keeps rows with quantity at least 2: rows 1, 2, 6 revenue 100+60+30=190. Powerful but scans a whole table in row context; a simple Boolean column filter is faster and clearer when possible. Do not wrap every measure in FILTER just in case.",
            "Conditions on a measure (customers with revenue >100) need FILTER over the dimension with context transition: CALCULATE(COUNTROWS(Customer), FILTER(Customer, [Total Revenue] > 100)) gives 1 (only Sara at 160; Omar 90).",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي تعديل فلتر؟",
            en: "Decision: which filter modification?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "مثالنا"],
            en: ["Question", "Tool", "Our example"],
          },
          rows: [
            {
              cellsAr: ["إيراد North دائمًا", "CALCULATE بفلتر مستبدل", "210"],
              cellsEn: [
                "North revenue always",
                "CALCULATE replacing filter",
                "210",
              ],
            },
            {
              cellsAr: [
                "حصة من إجمالي كل العملاء",
                "ALL(Customer) مقامًا",
                "Sara ‏53.33%",
              ],
              cellsEn: [
                "Share of all customers",
                "ALL(Customer) denominator",
                "Sara 53.33%",
              ],
            },
            {
              cellsAr: [
                "حصة ضمن اختيار Slicer",
                "ALLSELECTED مقامًا",
                "Sara في North ‏76.19%",
              ],
              cellsEn: [
                "Share within slicer selection",
                "ALLSELECTED denominator",
                "Sara in North 76.19%",
              ],
            },
            {
              cellsAr: [
                "ضمن اختيار المستخدم فقط",
                "KEEPFILTERS",
                "North مع South فراغ",
              ],
              cellsEn: [
                "Within user selection only",
                "KEEPFILTERS",
                "North with South blank",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ترتيب تقييم وأخطاء شائعة",
          en: "Evaluation order and common errors",
        },
        paragraphs: {
          ar: [
            "فلاتر CALCULATE تُقيّم في السياق الأصلي قبل التعديل، ثم يقيّم التعبير في السياق الجديد؛ لذلك متغيرات VAR تلتقط قيمًا قبل تغيير الفلتر إن عرّفتها خارجًا. CALCULATE بلا فلاتر داخل سياق صف ما تزال تسبب انتقال سياق — ليست بلا أثر.",
            "خطأ كلاسيكي: CALCULATE([Total Revenue], Sales[Qty] > 1) بفلتر بولياني على عمود حقائق قد يعمل لكنه يخفي قصدًا؛ الأوضح FILTER أو عمود فئة. وخطأ آخر: ALL على جدول خطأ فيزيل فلاتر لا تريدها ويبقي أخرى.",
          ],
          en: [
            "CALCULATE filters evaluate in the original context before modification, then the expression evaluates in the new context; so VAR variables capture values before filter change if defined outside. CALCULATE with no filters inside row context still causes context transition—it is not effect-free.",
            "Classic error: CALCULATE([Total Revenue], Sales[Qty] > 1) Boolean on a fact column may work but hides intent; FILTER or a category column is clearer. Another: ALL on the wrong table removes unwanted filters and keeps others.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: ALL تزيل أكثر مما تظن أحيانًا",
            en: "Warning: ALL sometimes removes more than you think",
          },
          body: {
            ar: "ALL(Customer) تزيل فلاتر كل أعمدة العميل لا الاسم فقط؛ حدد العمود ALL(Customer[Customer]) إن قصدت واحدًا.",
            en: "ALL(Customer) removes filters on all customer columns, not just name; specify ALL(Customer[Customer]) if you mean one.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حصة مقامها ALL خاطئ الجدول",
          en: "Mistake: share denominator ALL on wrong table",
        },
        body: {
          ar: "حصص لا تجمع 100%؛ راجع أي فلاتر يجب إزالتها بالضبط.",
          en: "Shares do not sum to 100%; review exactly which filters to remove.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: FILTER على حقائق ضخمة لشرط عمود بسيط",
          en: "Mistake: FILTER over huge facts for a simple column condition",
        },
        body: {
          ar: "مسح كامل بطيء؛ فلتر بولياني أو عمود فئة أسرع.",
          en: "Full scan is slow; Boolean filter or category column is faster.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع تقاطع بينما الافتراضي استبدال",
          en: "Mistake: expecting intersection while default is replacement",
        },
        body: {
          ar: "North مع Slicer South يعطي 210 لا فراغًا إلا بـKEEPFILTERS.",
          en: "North with South slicer gives 210, not blank, unless KEEPFILTERS.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إيراد منتج ثابت وحصته",
          en: "Exercise: fixed product revenue and share",
        },
        prompt: {
          ar: "مقياس Keyboard Revenue ثابت وحصته من الإجمالي.",
          en: "Fixed Keyboard Revenue measure and its share of total.",
        },
        requirements: {
          ar: ["CALCULATE وDIVIDE."],
          en: ["CALCULATE and DIVIDE."],
        },
        hint: {
          ar: "Keyboard ‏190 من 300.",
          en: "Keyboard 190 of 300.",
        },
        solution: {
          language: "dax",
          code: 'Keyboard Revenue = CALCULATE ( [Total Revenue], Product[Product] = "Keyboard" )\nKeyboard Share % = DIVIDE ( [Keyboard Revenue], CALCULATE ( [Total Revenue], ALL ( Product ) ) )\n// 190 | 63.33%',
          explanation: {
            ar: "حصة Keyboard ‏63.33% من إجمالي المنتجات.",
            en: "Keyboard share 63.33% of product total.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عملاء فوق عتبة",
          en: "Exercise: customers above threshold",
        },
        prompt: {
          ar: "عدد العملاء إيرادهم >80 ومن هم؟",
          en: "Count customers with revenue >80 and who are they?",
        },
        requirements: {
          ar: ["FILTER على Customer بمقياس."],
          en: ["FILTER over Customer with measure."],
        },
        hint: {
          ar: "Sara ‏160 وOmar ‏90.",
          en: "Sara 160 and Omar 90.",
        },
        solution: {
          language: "dax",
          code: "Customers Over 80 =\n    CALCULATE ( COUNTROWS ( Customer ), FILTER ( Customer, [Total Revenue] > 80 ) )\n// Result: 2 (Sara 160, Omar 90; Lina 50 excluded)",
          explanation: {
            ar: "شرط على مقياس بمكرّر بعد وانتقال سياق.",
            en: "Measure condition via dimension iterator and context transition.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CALCULATE يعدّل سياق الفلترة ثم يقيّم.",
      "فلتر بسيط يستبدل، وKEEPFILTERS يتقاطع.",
      "ALL مقام حصة كلية وALLSELECTED حصة مختار.",
      "Sara ‏53.33% وNorth ثابت 210 أرقام تحقق.",
      "FILTER قوي وبطيء؛ بولياني بسيط أولًا.",
    ],
    takeawaysEn: [
      "CALCULATE modifies filter context, then evaluates.",
      "Simple filter replaces; KEEPFILTERS intersects.",
      "ALL for total share; ALLSELECTED for selection share.",
      "Sara 53.33% and fixed North 210 are check numbers.",
      "FILTER is powerful and slow; simple Boolean first.",
    ],
    glossary: [
      {
        term: "CALCULATE",
        definition: {
          ar: "دالة تعديل سياق الفلترة وتقييم تعبير.",
          en: "Filter-context modification and evaluation function.",
        },
      },
      {
        term: "ALL",
        definition: {
          ar: "إزالة فلاتر جدول أو عمود.",
          en: "Removing table or column filters.",
        },
      },
      {
        term: "ALLSELECTED",
        definition: {
          ar: "إزالة سياق الرسم مع بقاء فلاتر خارجية.",
          en: "Removing visual context keeping outer filters.",
        },
      },
      {
        term: "KEEPFILTERS",
        definition: {
          ar: "تقاطع فلتر جديد مع الحالي.",
          en: "Intersecting new filter with current.",
        },
      },
      {
        term: "REMOVEFILTERS",
        definition: {
          ar: "مرادف واضح لإزالة فلاتر.",
          en: "Clear synonym for removing filters.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '-- Sanad Academy — Power BI demo: CALCULATE\nNorth Revenue = CALCULATE([Total Revenue], Customer[Region]="North") -- 210\nRevenue Share % = DIVIDE([Total Revenue], CALCULATE([Total Revenue], ALL(Customer)))',
    quiz: [
      {
        questionAr: "مقياس North Revenue مع Slicer South يعرض؟",
        questionEn: "North Revenue measure with South slicer shows?",
        optionsAr: ["90", "فراغ دائمًا", "300", "210 لأن الفلتر يستبدل"],
        optionsEn: [
          "90",
          "Always blank",
          "300",
          "210 because the filter replaces",
        ],
        answer: 3,
        explanationAr: "استبدال افتراضي؛ الفراغ يحتاج KEEPFILTERS.",
        explanationEn: "Replacement is default; blank needs KEEPFILTERS.",
      },
      {
        questionAr: "حصة Omar من إجمالي العملاء؟",
        questionEn: "Omar's share of customer total?",
        optionsAr: ["30.00%", "53.33%", "16.67%", "90%"],
        optionsEn: ["30.00%", "53.33%", "16.67%", "90%"],
        answer: 0,
        explanationAr: "90÷300=30%.",
        explanationEn: "90/300=30%.",
      },
      {
        questionAr: "مقام حصة ضمن اختيار Slicer فقط؟",
        questionEn: "Denominator for share within slicer selection only?",
        optionsAr: ["ALL دائمًا", "ALLSELECTED", "FILTER", "KEEPFILTERS وحدها"],
        optionsEn: ["ALL always", "ALLSELECTED", "FILTER", "KEEPFILTERS alone"],
        answer: 1,
        explanationAr: "ALLSELECTED يبقي فلاتر خارج الرسم.",
        explanationEn: "ALLSELECTED keeps filters outside the visual.",
      },
      {
        questionAr: "عملاء إيرادهم >100 في مثالنا عددهم؟",
        questionEn: "Customers with revenue >100 in our example?",
        optionsAr: ["2", "3", "1 (Sara)", "0"],
        optionsEn: ["2", "3", "1 (Sara)", "0"],
        answer: 2,
        explanationAr: "Sara ‏160 فقط فوق 100.",
        explanationEn: "Only Sara at 160 exceeds 100.",
      },
    ],
  },
  {
    slug: "dax-aggregation-relationship-functions",
    titleAr:
      "دوال التجميع والعلاقات (Aggregation and Relationship Functions): SUMX وDISTINCTCOUNT وRELATED",
    titleEn:
      "Aggregation and relationship functions: SUMX, DISTINCTCOUNT, and RELATED",
    summaryAr:
      "عائلة X المكرّرة مقابل التجميع البسيط، وCOUNTROWS وDISTINCTCOUNT وAVERAGEX، وRELATED وRELATEDTABLE عبر العلاقات، وUSERELATIONSHIP لعلاقة غير نشطة، وTREATAS بمدخل، كلها بأرقام مثالنا المحسوبة.",
    summaryEn:
      "The X iterator family versus simple aggregation, COUNTROWS, DISTINCTCOUNT, AVERAGEX, RELATED and RELATEDTABLE across relationships, USERELATIONSHIP for inactive relationships, and a TREATAS intro—all with our computed numbers.",
    duration: "85 دقيقة",
    source: "https://learn.microsoft.com/en-us/dax/aggregation-functions-dax",
    objectivesAr: [
      "اختيار SUM مقابل SUMX بحسب وجود تعبير صفّي.",
      "عدّ طلبات وعملاء مميزين ومتوسطات صحيحة.",
      "جلب صفة بعد إلى حقائق بـRELATED وجدول مرتبط بـRELATEDTABLE.",
      "تفعيل علاقة غير نشطة بـUSERELATIONSHIP في مقياس.",
      "فهم TREATAS كفلتر افتراضي بلا علاقة فيزيائية.",
    ],
    objectivesEn: [
      "Choose SUM versus SUMX by whether a row expression exists.",
      "Count orders, distinct customers, and correct averages.",
      "Bring dimension attribute to facts with RELATED and related table with RELATEDTABLE.",
      "Activate an inactive relationship with USERELATIONSHIP in a measure.",
      "Understand TREATAS as virtual filter without a physical relationship.",
    ],
    explanationAr: [
      "تجميع بسيط SUM/AVERAGE/MIN/MAX على عمود واحد سريع. عائلة X (SUMX/AVERAGEX/COUNTX) تكرّر جدولًا وتقيّم تعبيرًا لكل صف: SUMX(Sales, Qty*Price)=300، وAVERAGEX(Sales, Qty*Price)=50 متوسط إيراد صف. إن وجد عمود Revenue مخزن فـSUM أبسط وأسرع.",
      "COUNTROWS(Sales)=6 طلبات، وDISTINCTCOUNT(Sales[CustomerKey])=3 عملاء اشتروا، وDISTINCTCOUNTNOBLANK يستبعد فارغًا. عدّ مميز لا يُجمع عبر فئات متداخلة: عملاء North ‏2 وSouth ‏1 ومجموعهما 3 هنا صدفة لعدم اشتراك عميل بمنطقتين.",
      "RELATED(Customer[Region]) داخل عمود محسوب في Sales يجلب منطقة عميل الصف عبر العلاقة كثير→واحد. RELATEDTABLE(Sales) داخل سياق عميل يعيد طلباته. USERELATIONSHIP(Sales[ShipDate], DimDate[Date]) داخل CALCULATE يفعّل علاقة شحن غير نشطة لمقياس واحد. TREATAS يطبق قيم جدول كفلتر على عمود بلا علاقة فيزيائية — أداة متقدمة لحالات خاصة.",
    ],
    explanationEn: [
      "Simple aggregation SUM/AVERAGE/MIN/MAX on one column is fast. The X family (SUMX/AVERAGEX/COUNTX) iterates a table evaluating an expression per row: SUMX(Sales, Qty*Price)=300, AVERAGEX(Sales, Qty*Price)=50 average row revenue. With a stored Revenue column, SUM is simpler and faster.",
      "COUNTROWS(Sales)=6 orders, DISTINCTCOUNT(Sales[CustomerKey])=3 buying customers, DISTINCTCOUNTNOBLANK excludes blank. Distinct counts do not add across overlapping categories: North customers 2 and South 1 sum to 3 here only because no customer spans regions.",
      "RELATED(Customer[Region]) in a Sales calculated column fetches the row customer's region across the many-to-one relationship. RELATEDTABLE(Sales) in customer context returns their orders. USERELATIONSHIP(Sales[ShipDate], DimDate[Date]) inside CALCULATE activates an inactive ship-date relationship for one measure. TREATAS applies table values as a filter on a column with no physical relationship—an advanced tool for special cases.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عدّ ومتوسط وتمييز",
          en: "Start here: easy example first—count, average, distinct",
        },
        paragraphs: {
          ar: [
            "ثلاثة مقاييس: Orders = COUNTROWS(Sales) يعطي 6. Buying Customers = DISTINCTCOUNT(Sales[CustomerKey]) يعطي 3. Avg Row Revenue = AVERAGEX(Sales, Sales[Qty]*Sales[UnitPrice]) يعطي 50. مع فلتر North: طلبات 4 وعملاء 2 ومتوسط 52.50 (210÷4). تحقق كل رقم بيدك من الجدول.",
            "AVERAGE(Sales[UnitPrice]) يعطي (50+20+20+50+40+15)/6=32.50 متوسط سعر قائمة لا متوسط إيراد طلب؛ اسما مقياسين مختلفين لا يخلطان.",
          ],
          en: [
            "Three measures: Orders = COUNTROWS(Sales) gives 6. Buying Customers = DISTINCTCOUNT(Sales[CustomerKey]) gives 3. Avg Row Revenue = AVERAGEX(Sales, Sales[Qty]*Sales[UnitPrice]) gives 50. With North filter: orders 4, customers 2, average 52.50 (210/4). Verify each by hand from the table.",
            "AVERAGE(Sales[UnitPrice]) gives (50+20+20+50+40+15)/6=32.50 average list price, not average order revenue; two different measure names must not mix.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Orders = COUNTROWS ( Sales )\nBuying Customers = DISTINCTCOUNT ( Sales[CustomerKey] )\nAvg Row Revenue = AVERAGEX ( Sales, Sales[Qty] * Sales[UnitPrice] )\n// All: 6 | 3 | 50    North: 4 | 2 | 52.50",
          explanation: {
            ar: "عدّ وتمييز ومتوسط مكرّر بقيم كلية وشمالية.",
            en: "Count, distinct, iterator average overall and North.",
          },
          expectedOutput: "6 | 3 | 50",
        },
      },
      {
        title: {
          ar: "RELATED وRELATEDTABLE وعلاقة غير نشطة",
          en: "RELATED, RELATEDTABLE, and inactive relationships",
        },
        paragraphs: {
          ar: [
            "عمود محسوب في Sales: ‏Customer Region = RELATED(Customer[Region]) يعيد North للصفوف 1,3,4,5 وSouth للصفين 2,6. مفيد لفئة تقسيم، لكنه يكرر صفة بعد في حقائق؛ إن كان الهدف فلترة رسم فقط فالعلاقة وحدها تكفي بلا عمود.",
            "مقياس شحن: Shipped Revenue = CALCULATE([Total Revenue], USERELATIONSHIP(Sales[ShipDate], DimDate[Date])) يحسب الإيراد بتاريخ الشحن بينما الافتراضي تاريخ الطلب. وثّق في اسم المقياس أي تاريخ يعنيه؛ «Revenue» وحدها غامضة عند تعدد التواريخ.",
          ],
          en: [
            "Calculated column in Sales: Customer Region = RELATED(Customer[Region]) returns North for rows 1,3,4,5 and South for 2,6. Useful as a slicing category, but it repeats a dimension attribute in facts; if the goal is only visual filtering, the relationship alone suffices without a column.",
            "Ship measure: Shipped Revenue = CALCULATE([Total Revenue], USERELATIONSHIP(Sales[ShipDate], DimDate[Date])) computes revenue by ship date while default is order date. Document in the measure name which date it means; plain 'Revenue' is ambiguous with multiple dates.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي دالة تجميع/علاقة؟",
            en: "Decision: which aggregation/relationship function?",
          },
          headers: {
            ar: ["الحاجة", "الدالة", "مثالنا"],
            en: ["Need", "Function", "Our example"],
          },
          rows: [
            {
              cellsAr: ["جمع عمود مخزن", "SUM", "SUM(Sales[Revenue])=300"],
              cellsEn: ["Sum stored column", "SUM", "SUM(Sales[Revenue])=300"],
            },
            {
              cellsAr: ["جمع تعبير صفّي", "SUMX", "Qty×Price=300"],
              cellsEn: ["Sum row expression", "SUMX", "Qty×Price=300"],
            },
            {
              cellsAr: ["عملاء اشتروا فعلًا", "DISTINCTCOUNT", "3"],
              cellsEn: ["Customers who actually bought", "DISTINCTCOUNT", "3"],
            },
            {
              cellsAr: ["صفة بعد في صف حقائق", "RELATED", "Region لكل طلب"],
              cellsEn: [
                "Dimension attribute on fact row",
                "RELATED",
                "Region per order",
              ],
            },
            {
              cellsAr: [
                "تاريخ بديل غير نشط",
                "USERELATIONSHIP",
                "إيراد بتاريخ شحن",
              ],
              cellsEn: [
                "Alternate inactive date",
                "USERELATIONSHIP",
                "Revenue by ship date",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "TREATAS وحدود متقدمة بمدخل صادق",
          en: "TREATAS and advanced limits, honestly introduced",
        },
        paragraphs: {
          ar: [
            "TREATAS(VALUES(Customer[CustomerKey]), Sales[CustomerKey]) يفرض قيم عملاء مختارين كفلتر على مفتاح مبيعات بلا علاقة فيزيائية، مفيد لسيناريوهات «ماذا لو» وجداول منفصلة. تعقيده يخفي منطقًا عن قارئ النموذج؛ لا تستعمله بديل علاقة عادية ممكنة.",
            "قاعدة عامة: أبسط دالة تحقق السؤال الموثق. DAX المتقدم وسيلة لا استعراض؛ كل تعقيد يحتاج تعليقًا ووصف مقياس.",
          ],
          en: [
            "TREATAS(VALUES(Customer[CustomerKey]), Sales[CustomerKey]) imposes selected customer values as a filter on the sales key with no physical relationship, useful for what-if scenarios and disconnected tables. Its complexity hides logic from model readers; do not use it instead of a possible ordinary relationship.",
            "General rule: the simplest function answering the documented question. Advanced DAX is a means, not a showcase; every complexity needs a comment and measure description.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: DISTINCTCOUNTNOBLANK للعضو الفارغ",
            en: "Tip: DISTINCTCOUNTNOBLANK for the blank member",
          },
          body: {
            ar: "إن وجدت مفاتيح بلا بعد عدّها DISTINCTCOUNT قيمة إضافية؛ NOBLANK يستبعد الفارغ لعدّ حقيقي.",
            en: "If keys lack dimensions, DISTINCTCOUNT counts blank as an extra value; NOBLANK excludes it for a true count.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع DISTINCTCOUNT عبر مناطق متداخلة",
          en: "Mistake: summing DISTINCTCOUNT across overlapping regions",
        },
        body: {
          ar: "عميل بمنطقتين يُعد مرتين؛ الإجمالي المميز يُحسب لا يُجمع.",
          en: "A customer in two regions counts twice; distinct total is computed, not summed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: AVERAGE سعر بدل متوسط إيراد طلب",
          en: "Mistake: AVERAGE price instead of average order revenue",
        },
        body: {
          ar: "32.50 سعر قائمة و50 إيراد طلب؛ سمِّ بدقة.",
          en: "32.50 is list price, 50 order revenue; name precisely.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: RELATED بلا علاقة كثير-لواحد صحيحة",
          en: "Mistake: RELATED without a correct many-to-one relationship",
        },
        body: {
          ar: "يعيد فراغًا أو خطأ؛ افحص العلاقة واتجاهها أولًا.",
          en: "Returns blank or error; check relationship and direction first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مقاييس منتج",
          en: "Exercise: product measures",
        },
        prompt: {
          ar: "طلبات Keyboard وعملاؤه المميزون ومتوسط إيراد صفه.",
          en: "Keyboard orders, its distinct customers, and average row revenue.",
        },
        requirements: {
          ar: ["CALCULATE بفلتر منتج أو سياق رسم."],
          en: ["CALCULATE product filter or visual context."],
        },
        hint: {
          ar: "صفوف 1,4,5 عملاؤها Sara وLina.",
          en: "Rows 1,4,5 customers Sara and Lina.",
        },
        solution: {
          language: "text",
          code: "Keyboard orders = 3\nDistinct customers = 2 (Sara, Lina)\nAvg row revenue = 190/3 = 63.33",
          explanation: {
            ar: "أرقام منتج واحد بسياق فلترته.",
            en: "One product's numbers in its filter context.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: RELATED منطقة",
          en: "Exercise: RELATED region",
        },
        prompt: {
          ar: "اكتب عمود Customer Region في Sales وقيم الصفوف الستة.",
          en: "Write Customer Region column in Sales and the six row values.",
        },
        requirements: {
          ar: ["RELATED عبر علاقة عميل."],
          en: ["RELATED across customer relationship."],
        },
        hint: {
          ar: "Sara/Lina شمال وOmar جنوب.",
          en: "Sara/Lina north, Omar south.",
        },
        solution: {
          language: "dax",
          code: "Customer Region = RELATED ( Customer[Region] )\n// Rows 1..6: North, South, North, North, North, South",
          explanation: {
            ar: "صفة بعد جُلبت لكل صف حقائق.",
            en: "Dimension attribute fetched per fact row.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SUM لعمود وSUMX لتعبير صفّي.",
      "طلبات 6 وعملاء مميزون 3 ومتوسط صف 50.",
      "عدّ مميز يُحسب لا يُجمع عبر متداخلات.",
      "RELATED يجلب صفة وUSERELATIONSHIP يفعّل بديلًا.",
      "TREATAS متقدم لحالات خاصة لا بديل علاقة.",
    ],
    takeawaysEn: [
      "SUM for a column, SUMX for a row expression.",
      "Orders 6, distinct customers 3, row average 50.",
      "Distinct count is computed, not summed across overlaps.",
      "RELATED fetches attributes; USERELATIONSHIP activates alternates.",
      "TREATAS is advanced for special cases, not a relationship substitute.",
    ],
    glossary: [
      {
        term: "SUMX",
        definition: {
          ar: "مكرّر يجمع تعبيرًا صفّيًا.",
          en: "Iterator summing a row expression.",
        },
      },
      {
        term: "DISTINCTCOUNT",
        definition: {
          ar: "عدّ قيم مميزة في عمود.",
          en: "Count of distinct values in a column.",
        },
      },
      {
        term: "RELATED",
        definition: {
          ar: "جلب قيمة من جدول مرتبط واحد.",
          en: "Fetching a value from the one-side table.",
        },
      },
      {
        term: "RELATEDTABLE",
        definition: {
          ar: "جدول صفوف مرتبطة بالسياق الحالي.",
          en: "Table of rows related to current context.",
        },
      },
      {
        term: "USERELATIONSHIP",
        definition: {
          ar: "تفعيل علاقة غير نشطة في حساب.",
          en: "Activating an inactive relationship in a calculation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: aggregation\nOrders = COUNTROWS(Sales) -- 6\nBuying Customers = DISTINCTCOUNT(Sales[CustomerKey]) -- 3\nAvg Row Revenue = AVERAGEX(Sales, Sales[Qty]*Sales[UnitPrice]) -- 50",
    quiz: [
      {
        questionAr: "عملاء اشتروا فعلًا في مثالنا؟",
        questionEn: "Customers who actually bought in our example?",
        optionsAr: ["3 بـDISTINCTCOUNT", "6 بـCOUNTROWS", "2", "300"],
        optionsEn: ["3 via DISTINCTCOUNT", "6 via COUNTROWS", "2", "300"],
        answer: 0,
        explanationAr: "Sara وOmar وLina ثلاثة مميزين.",
        explanationEn: "Sara, Omar, Lina: three distinct.",
      },
      {
        questionAr: "متوسط سعر القائمة مقابل متوسط إيراد الصف؟",
        questionEn: "Average list price versus average row revenue?",
        optionsAr: [
          "50 مقابل 32.50",
          "32.50 مقابل 50",
          "كلاهما 50",
          "كلاهما 300",
        ],
        optionsEn: [
          "50 versus 32.50",
          "32.50 versus 50",
          "Both 50",
          "Both 300",
        ],
        answer: 1,
        explanationAr: "سعر بلا كمية 32.50 وإيراد صف 50.",
        explanationEn: "Price without quantity 32.50; row revenue 50.",
      },
      {
        questionAr: "جلب Region إلى صف Sales عمودًا؟",
        questionEn: "Bringing Region onto a Sales row as a column?",
        optionsAr: [
          "SUMX",
          "ALL",
          "RELATED(Customer[Region])",
          "DISTINCTCOUNT",
        ],
        optionsEn: [
          "SUMX",
          "ALL",
          "RELATED(Customer[Region])",
          "DISTINCTCOUNT",
        ],
        answer: 2,
        explanationAr: "RELATED يعبر كثير-لواحد.",
        explanationEn: "RELATED crosses many-to-one.",
      },
      {
        questionAr: "إيراد بتاريخ شحن وعلاقته غير نشطة؟",
        questionEn: "Revenue by ship date with inactive relationship?",
        optionsAr: [
          "حذف تاريخ الطلب",
          "Both direction",
          "TREATAS دائمًا",
          "CALCULATE مع USERELATIONSHIP",
        ],
        optionsEn: [
          "Delete order date",
          "Both direction",
          "TREATAS always",
          "CALCULATE with USERELATIONSHIP",
        ],
        answer: 3,
        explanationAr: "تفعيل جراحي لعلاقة بديلة في مقياس.",
        explanationEn:
          "Surgical activation of alternate relationship in a measure.",
      },
    ],
  },
  {
    slug: "dax-time-intelligence-ytd-mtd-yoy",
    titleAr:
      "ذكاء الوقت (Time Intelligence): YTD وMTD ونمو سنوي (YoY) بجدول تواريخ صحيح",
    titleEn:
      "Time intelligence: YTD, MTD, and year-over-year growth with a correct date table",
    summaryAr:
      "TOTALYTD وTOTALMTD وDATESYTD وSAMEPERIODLASTYEAR وDATEADD، بحسابات مثالنا الحرفية: YTD فبراير 2025 ‏230 وMTD ‏70 ونمو يناير السنوي 300% وفبراير 133.33%، وحدود سنة مالية وتاريخ جزئي.",
    summaryEn:
      "TOTALYTD, TOTALMTD, DATESYTD, SAMEPERIODLASTYEAR, and DATEADD, with our literal numbers: February 2025 YTD 230, MTD 70, January YoY growth 300%, February 133.33%, plus fiscal-year and partial-period limits.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dax/time-intelligence-functions-dax",
    objectivesAr: [
      "بناء مقاييس YTD وMTD وQTD صحيحة.",
      "حساب سنة سابقة ونمو سنوي مبلغًا ونسبة.",
      "التمييز بين TOTALYTD وCALCULATE مع DATESYTD.",
      "معالجة فترة جزئية ومقارنة عادلة حتى اليوم نفسه.",
      "تطبيق سنة مالية في ذكاء الوقت بوعي.",
    ],
    objectivesEn: [
      "Build correct YTD, MTD, and QTD measures.",
      "Compute prior year and YoY growth amount and percent.",
      "Distinguish TOTALYTD from CALCULATE with DATESYTD.",
      "Handle partial periods and fair same-day comparison.",
      "Apply fiscal year in time intelligence deliberately.",
    ],
    explanationAr: [
      "ذكاء الوقت فلترة تاريخية ذكية عبر DimDate: TOTALYTD([Total Revenue], DimDate[Date]) يجمع من أول السنة حتى آخر تاريخ في السياق. في فبراير 2025: يناير 160 + فبراير 70 = YTD ‏230. TOTALMTD في فبراير 2025: ‏70 فقط. QTD ربع أول 2025 حتى فبراير: 230 أيضًا لأن الربع بدأ يناير.",
      "SAMEPERIODLASTYEAR(DimDate[Date]) يزيح سياق التاريخ سنة للخلف: يناير 2025 ‏160 يقارن بيناير 2024 ‏40 فيكون النمو +120 ونسبته +300%. فبراير 2025 ‏70 مقابل 30 نمو +40 ونسبته +133.33%. DATEADD(DimDate[Date],-1,YEAR) بديل مرن لإزاحات شهر/ربع/سنة.",
      'فترة جزئية: مقارنة فبراير الحالي حتى يوم 10 بفبراير كاملًا سابق ظالمة؛ قارن حتى اليوم نفسه بإزاحة نطاق التواريخ الفعلي. سنة مالية: TOTALYTD يقبل تاريخ نهاية سنة مالية اختياريًا كـ"3/31" لبداية أبريل؛ وثّق الاتفاق واختبر حدوده.',
    ],
    explanationEn: [
      "Time intelligence is smart date filtering via DimDate: TOTALYTD([Total Revenue], DimDate[Date]) sums from year start to the last date in context. In February 2025: January 160 + February 70 = YTD 230. TOTALMTD in February 2025: 70 only. Q1 2025 QTD through February: also 230 because the quarter started in January.",
      "SAMEPERIODLASTYEAR(DimDate[Date]) shifts date context back a year: January 2025's 160 versus January 2024's 40 gives growth +120, +300%. February 2025's 70 versus 30 gives +40, +133.33%. DATEADD(DimDate[Date],-1,YEAR) is a flexible alternative for month/quarter/year shifts.",
      'Partial period: comparing current February through day 10 with a full prior February is unfair; compare through the same day by shifting the actual date range. Fiscal year: TOTALYTD accepts an optional fiscal year-end date like "3/31" for April start; document the convention and test its boundaries.',
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — YTD وMTD في فبراير 2025",
          en: "Start here: easy example first—YTD and MTD in February 2025",
        },
        paragraphs: {
          ar: [
            "(1) Revenue YTD = TOTALYTD([Total Revenue], DimDate[Date]). (2) Revenue MTD = TOTALMTD([Total Revenue], DimDate[Date]). ضعهما في مصفوفة شهور 2025: يناير YTD=160 وMTD=160؛ فبراير YTD=230 وMTD=70. تراكم YTD يزيد ولا ينقص بإيراد موجب، وMTD يبدأ من صفر كل شهر.",
            "إن ظهر YTD فبراير 70 فجدول التواريخ أو العلاقة أو التمييز ناقص؛ ذكاء الوقت لا يعمل على عمود تاريخ حقائق وحده بثقة.",
          ],
          en: [
            "(1) Revenue YTD = TOTALYTD([Total Revenue], DimDate[Date]). (2) Revenue MTD = TOTALMTD([Total Revenue], DimDate[Date]). Put them in a 2025 month matrix: January YTD=160, MTD=160; February YTD=230, MTD=70. YTD accumulates and does not decrease with positive revenue; MTD restarts each month.",
            "If February YTD shows 70, the date table, relationship, or marking is missing; time intelligence does not work reliably on a fact date column alone.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Revenue YTD = TOTALYTD ( [Total Revenue], DimDate[Date] )\nRevenue MTD = TOTALMTD ( [Total Revenue], DimDate[Date] )\n// Jan 2025: YTD 160, MTD 160 | Feb 2025: YTD 230, MTD 70",
          explanation: {
            ar: "تراكم سنوي وشهري من جدول تواريخ مميز.",
            en: "Year and month accumulation from a marked date table.",
          },
          expectedOutput: "Feb 2025 YTD 230, MTD 70",
        },
      },
      {
        title: {
          ar: "سنة سابقة ونمو سنوي مبلغًا ونسبة",
          en: "Prior year and YoY growth amount and percent",
        },
        paragraphs: {
          ar: [
            "Revenue PY = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(DimDate[Date])) ثم YoY % = DIVIDE([Total Revenue]-[Revenue PY],[Revenue PY]). يناير: ‏(160-40)/40=300%. فبراير: ‏(70-30)/30=133.33%. سنة 2025 كلها مقابل 2024: ‏(230-70)/70=228.57%. اعرض المبلغ والنسبة معًا؛ نسبة ضخمة على قاعدة صغيرة تضلل وحدها.",
            "قاعدة سابقة صفر أو فارغة تجعل النسبة فراغًا بـDIVIDE لا ما لا نهاية؛ اعرض «جديد» نصيًا في تقرير تنفيذي بدل نسبة وهمية.",
          ],
          en: [
            "Revenue PY = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(DimDate[Date])), then YoY % = DIVIDE([Total Revenue]-[Revenue PY],[Revenue PY]). January: (160-40)/40=300%. February: (70-30)/30=133.33%. Full 2025 versus 2024: (230-70)/70=228.57%. Show amount and percent together; a huge percent on a small base misleads alone.",
            "Zero or blank prior base makes the percent blank via DIVIDE, not infinity; show 'new' textually in an executive report instead of a fake percent.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي دالة وقت؟",
            en: "Decision: which time function?",
          },
          headers: {
            ar: ["السؤال", "الدالة", "مثالنا"],
            en: ["Question", "Function", "Our example"],
          },
          rows: [
            {
              cellsAr: [
                "من أول السنة حتى الآن",
                "TOTALYTD / DATESYTD",
                "فبراير 2025 ‏230",
              ],
              cellsEn: ["Year to date", "TOTALYTD / DATESYTD", "Feb 2025: 230"],
            },
            {
              cellsAr: [
                "الشهر الحالي حتى الآن",
                "TOTALMTD / DATESMTD",
                "فبراير 2025 ‏70",
              ],
              cellsEn: ["Month to date", "TOTALMTD / DATESMTD", "Feb 2025: 70"],
            },
            {
              cellsAr: [
                "نفس الفترة سنة سابقة",
                "SAMEPERIODLASTYEAR",
                "يناير سابق 40",
              ],
              cellsEn: [
                "Same period last year",
                "SAMEPERIODLASTYEAR",
                "Prior January 40",
              ],
            },
            {
              cellsAr: ["إزاحة مرنة شهر/ربع", "DATEADD", "قبل شهر/ربع"],
              cellsEn: [
                "Flexible month/quarter shift",
                "DATEADD",
                "One month/quarter ago",
              ],
            },
            {
              cellsAr: ["آخر 30 يومًا متحركة", "DATESINPERIOD", "نافذة متدحرجة"],
              cellsEn: [
                "Rolling last 30 days",
                "DATESINPERIOD",
                "Rolling window",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سنة مالية وفترة جزئية وحدود",
          en: "Fiscal year, partial periods, and limits",
        },
        paragraphs: {
          ar: [
            'سنة مالية تبدأ أبريل: TOTALYTD([Total Revenue], DimDate[Date], "3/31") يجمع من أبريل. اختبر 31 مارس و1 أبريل حدّين. تقويم 4-4-5 تجزئة لا تدعمه الدوال القياسية مباشرة؛ يحتاج سمات DimDate مخصصة وحسابات فلترة صريحة.',
            "آخر تاريخ بيانات جزئي: مقياس حتى اليوم يقارن بسابق حتى اليوم نفسه. وثّق «حتى 10 فبراير» في عنوان اللوحة حتى لا يقرأ المدير شهرًا ناقصًا كانهيار.",
          ],
          en: [
            'Fiscal year starting April: TOTALYTD([Total Revenue], DimDate[Date], "3/31") accumulates from April. Test March 31 and April 1 boundaries. Retail 4-4-5 calendars are not directly supported by standard functions; they need custom DimDate attributes and explicit filter calculations.',
            "Partial latest data: a to-date measure compares with prior through the same day. Document 'through Feb 10' in the dashboard title so a manager does not read an incomplete month as collapse.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: نسبة نمو بلا مبلغ تضلل",
            en: "Warning: growth percent without amount misleads",
          },
          body: {
            ar: "300% هنا +120 فقط على قاعدة 40؛ اعرض المبلغ والقاعدة مع النسبة دائمًا في تقارير تنفيذية.",
            en: "300% here is only +120 on a base of 40; always show amount and base with percent in executive reports.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذكاء وقت بلا DimDate مميز متصل",
          en: "Mistake: time intelligence without marked contiguous DimDate",
        },
        body: {
          ar: "نتائج فارغة أو خاطئة بصمت؛ الأساس قبل الدالة.",
          en: "Blank or silently wrong results; foundation before function.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة شهر جزئي بكامل سابق",
          en: "Mistake: comparing partial month with full prior",
        },
        body: {
          ar: "انهيار وهمي؛ قارن حتى اليوم نفسه.",
          en: "Fake collapse; compare through the same day.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسبة نمو على قاعدة صفر",
          en: "Mistake: growth percent on zero base",
        },
        body: {
          ar: "ما لا نهاية وهمية؛ DIVIDE ووسم «جديد».",
          en: "Fake infinity; DIVIDE and a 'new' label.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: YTD وPY فبراير",
          en: "Exercise: February YTD and PY",
        },
        prompt: {
          ar: "في فبراير 2025: YTD وMTD وإيراد فبراير السابق ونموه.",
          en: "In February 2025: YTD, MTD, prior February revenue, and its growth.",
        },
        requirements: {
          ar: ["أربعة أرقام."],
          en: ["Four numbers."],
        },
        hint: {
          ar: "فبراير سابق 30.",
          en: "Prior February 30.",
        },
        solution: {
          language: "text",
          code: "YTD Feb 2025 = 230 | MTD = 70\nPY Feb = 30 | YoY = +40 = +133.33%",
          explanation: {
            ar: "تراكم ومقارنة سنوية لشهر واحد.",
            en: "Accumulation and YoY comparison for one month.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نمو سنة كاملة",
          en: "Exercise: full-year growth",
        },
        prompt: {
          ar: "إيراد 2025 ‏230 و2024 ‏70: مبلغ النمو ونسبته.",
          en: "2025 revenue 230, 2024 70: growth amount and percent.",
        },
        requirements: {
          ar: ["DIVIDE فرق على سابق."],
          en: ["DIVIDE difference by prior."],
        },
        hint: {
          ar: "160÷70.",
          en: "160/70.",
        },
        solution: {
          language: "text",
          code: "Growth amount = 230 - 70 = +160\nYoY % = 160 / 70 = 228.57%",
          explanation: {
            ar: "نمو سنوي مبلغًا ونسبة معًا.",
            en: "YoY amount and percent together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "YTD فبراير 2025 ‏230 وMTD ‏70 أرقام تحقق.",
      "SAMEPERIODLASTYEAR يزيح السياق سنة للخلف.",
      "يناير نمو 300% وفبراير 133.33% بمبالغهما.",
      "فترة جزئية تقارن حتى اليوم نفسه.",
      "DimDate صحيح شرط ذكاء الوقت كله.",
    ],
    takeawaysEn: [
      "Feb 2025 YTD 230 and MTD 70 are check numbers.",
      "SAMEPERIODLASTYEAR shifts context back a year.",
      "January growth 300%, February 133.33%, with amounts.",
      "Partial periods compare through the same day.",
      "A correct DimDate is the condition for all time intelligence.",
    ],
    glossary: [
      {
        term: "TOTALYTD",
        definition: {
          ar: "مجموع من أول السنة حتى سياق التاريخ.",
          en: "Sum from year start to date context.",
        },
      },
      {
        term: "TOTALMTD",
        definition: {
          ar: "مجموع من أول الشهر حتى السياق.",
          en: "Sum from month start to context.",
        },
      },
      {
        term: "SAMEPERIODLASTYEAR",
        definition: {
          ar: "إزاحة سياق التاريخ سنة سابقة.",
          en: "Shifting date context to prior year.",
        },
      },
      {
        term: "DATEADD",
        definition: {
          ar: "إزاحة تواريخ بعدد ووحدة زمنية.",
          en: "Shifting dates by count and interval.",
        },
      },
      {
        term: "YoY",
        definition: {
          ar: "نمو سنوي مقارنة بنفس فترة سابقة.",
          en: "Year-over-year growth versus same prior period.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: time intelligence\nRevenue YTD = TOTALYTD([Total Revenue], DimDate[Date]) -- Feb 2025: 230\nRevenue PY = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(DimDate[Date]))\nYoY % = DIVIDE([Total Revenue]-[Revenue PY],[Revenue PY]) -- Jan: 300%",
    quiz: [
      {
        questionAr: "YTD في فبراير 2025 بمثالنا؟",
        questionEn: "YTD in February 2025 in our example?",
        optionsAr: ["70", "230", "160", "300"],
        optionsEn: ["70", "230", "160", "300"],
        answer: 1,
        explanationAr: "يناير 160 + فبراير 70 = 230.",
        explanationEn: "January 160 + February 70 = 230.",
      },
      {
        questionAr: "نمو يناير السنوي من 40 إلى 160؟",
        questionEn: "January YoY growth from 40 to 160?",
        optionsAr: [
          "+120 = +75%",
          "+40 = +300%",
          "+120 = +300%",
          "+160 = +100%",
        ],
        optionsEn: [
          "+120 = +75%",
          "+40 = +300%",
          "+120 = +300%",
          "+160 = +100%",
        ],
        answer: 2,
        explanationAr: "(160-40)/40=300%.",
        explanationEn: "(160-40)/40=300%.",
      },
      {
        questionAr: "شهر حالي حتى يوم 10 يقارن بسابق كيف؟",
        questionEn: "Current month through day 10 compares with prior how?",
        optionsAr: [
          "بشهر سابق كامل",
          "بسنة كاملة",
          "بلا مقارنة أبدًا",
          "حتى يوم 10 من السابق نفسه",
        ],
        optionsEn: [
          "With full prior month",
          "With full year",
          "Never compare",
          "Through day 10 of prior month",
        ],
        answer: 3,
        explanationAr: "مقارنة عادلة بنفس المدى الجزئي.",
        explanationEn: "Fair comparison over same partial range.",
      },
      {
        questionAr: "شرط أساسي لعمل TOTALYTD بثقة؟",
        questionEn: "Basic condition for TOTALYTD to work reliably?",
        optionsAr: [
          "DimDate متصل مميز مرتبط بالحقائق",
          "ألوان رسم",
          "Both direction",
          "حساب عمل",
        ],
        optionsEn: [
          "Contiguous marked DimDate related to facts",
          "Chart colors",
          "Both direction",
          "Work account",
        ],
        answer: 0,
        explanationAr: "جدول تواريخ صحيح أساس ذكاء الوقت.",
        explanationEn: "Correct date table is time intelligence's foundation.",
      },
    ],
  },
];
