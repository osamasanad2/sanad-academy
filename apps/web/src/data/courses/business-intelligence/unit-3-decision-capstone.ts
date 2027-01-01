import type { CourseLesson } from "@/data/course-types";

export const businessIntelligenceUnit3Lessons: CourseLesson[] = [
  {
    slug: "forecasting-whatif-scenarios-bi",
    titleAr:
      "التنبؤ والسيناريوهات في BI (Forecast & What-If): مستقبل بمدى وافتراضات معلنة",
    titleEn:
      "Forecasting and what-if in BI: a future with ranges and declared assumptions",
    summaryAr:
      "تنبؤ مبيعات بأساس موسمي واتجاه، سيناريوهات سعر وطلب، حساسية افتراضات، وحدود تنبؤ لا يقين زائف.",
    summaryEn:
      "Sales forecasting with seasonal baseline and trend, price and demand scenarios, assumption sensitivity, and forecast limits without false certainty.",
    duration: "95 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «تحليلات مالية وعمليات (Finance & Operations): هامش ومخزون وسلسلة إمداد». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 15 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Finance and operations analytics: margin, inventory, and supply chain”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 15 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "بناء تنبؤ بأساس موسمي واتجاه وفترة عدم يقين.",
      "نمذجة سيناريو سعر وطلب بافتراضات معلنة.",
      "تحليل حساسية نتيجة لافتراض رئيسي.",
      "مقارنة تنبؤ بفعلي وقياس خطأ بلا لوم أعمى.",
      "عرض سيناريوهات بقرار ومالك وموعد مراجعة.",
    ],
    objectivesEn: [
      "Build forecast with seasonal baseline, trend, and uncertainty interval.",
      "Model price and demand scenarios with declared assumptions.",
      "Analyse result sensitivity to a key assumption.",
      "Compare forecast with actual and measure error without blind blame.",
      "Present scenarios with decision, owner, and review date.",
    ],
    explanationAr: [
      "تنبؤ BI تقدير مستقبل بافتراضات وفترة، لا رقم يقين. أساس موسمي نفس فترة ماضية واتجاه نمو يعدلانه، وحدث معروف كحملة أو عطلة يعلن افتراضًا لا يختبئ بنموذج.",
      "سيناريو ماذا لو (What-If) تغيير مدخل كسعر أو خصم أو طلب وحساب أثر إيراد وهامش. مرونة سعر افتراض حاسم: رفع سعر 10% قد يخفض طلبًا 5% أو 20% فينقلب قرار.",
      "حساسية (Sensitivity) اختبار نتيجة عند افتراضات متدرجة ليبين أي افتراض يقلب قرارًا. سيناريوهات متشائم وأساس ومتفائل باحتمالات وصفية لا دقة زائفة.",
      "خطأ تنبؤ يقاس ويحلل سببًا: حدث خارجي، أو افتراض سعر، أو موسمية متغيرة. تحديث افتراضات بتعلم موثق لا تعديل رقم ليطابق فعليًا بأثر رجعي.",
    ],
    explanationEn: [
      "BI forecasting estimates future with assumptions and interval, not a certain number. Seasonal baseline from same past period and growth trend adjust it; known events such as campaigns or holidays are declared assumptions, not hidden in a model.",
      "A what-if scenario changes an input such as price, discount, or demand and computes revenue and margin effect. Price elasticity is a critical assumption: 10% price rise may cut demand 5% or 20%, flipping the decision.",
      "Sensitivity tests results across graded assumptions showing which assumption flips a decision. Pessimistic, base, and optimistic scenarios with descriptive likelihood, not false precision.",
      "Forecast error is measured and cause-analysed: external event, price assumption, or changing seasonality. Update assumptions with documented learning, not editing numbers to match actuals retroactively.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "تنبؤ موسمي باتجاه نمو وفترة عدم يقين حوله.",
            "شرح الأسطر بالترتيب: (1) مبيعات نفس فترة سنة ماضية أساس موسمي. (2) اتجاه نمو 10% معامل تعديل معلن. (3) تنبؤ أساس 1100 حاصل ضرب أساس باتجاه. (4) نعرض أساسًا ثم مدى ناقص وزائد 10%.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Seasonal forecast with growth trend and uncertainty interval around it.",
            "Line by line: (1) Same period last year sales as seasonal baseline. (2) 10% growth trend as declared adjustment factor. (3) Base forecast 1100, baseline times trend. (4) Print base then range minus and plus 10%.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "last_year = 1000\ntrend = 1.10\nforecast = last_year * trend\nprint(int(forecast))\nprint(int(forecast * 0.9), int(forecast * 1.1))",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "1100\n990 1210",
        },
      },
      {
        title: {
          ar: "سيناريو سعر ومرونة طلب",
          en: "Price scenario and demand elasticity",
        },
        paragraphs: {
          ar: [
            "سعر يرتفع 10% وطلب ينخفض 5% إيراد يرتفع تقريبًا 4.5%، وإن انخفض طلب 20% إيراد يهبط 12%. افتراض مرونة يقلب قرار تسعير فيختبر ببيانات أو تجربة.",
            "هامش لا إيراد فقط بسيناريو: طلب أقل قد يرفع ربحًا إن تكلفة متغيرة عالية. احسب ربح سيناريو كاملًا.",
          ],
          en: [
            "Price up 10% and demand down 5% raises revenue about 4.5%; demand down 20% drops revenue 12%. Elasticity assumption flips pricing decision, so test it with data or experiment.",
            "Margin, not revenue only, in scenarios: lower demand can raise profit if variable cost is high. Compute full scenario profit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for demand_change in [-0.05, -0.20]:\n    revenue_factor = 1.10 * (1 + demand_change)\n    print(demand_change, round(revenue_factor, 3))",
          explanation: {
            ar: "أثر سعر وطلب على إيراد بسيناريوهين.",
            en: "Price and demand effect on revenue in two scenarios.",
          },
          expectedOutput: "-0.05 1.045\n-0.2 0.88",
        },
      },
      {
        title: {
          ar: "خطأ تنبؤ وتعلم افتراضات",
          en: "Forecast error and assumption learning",
        },
        paragraphs: {
          ar: [
            "تنبؤ 1100 وفعلي 990 خطأ ناقص 10% عند حد فترة أدنى. حلل: حملة منافس أم سعرنا أم موسمية؟ حدث افتراضًا واحدًا موثقًا وراقب فترة تالية.",
            "دقة تنبؤ بلا أفق وفترة مضللة: تنبؤ أسبوع غير سنة. اعرض أفقًا وخطأ تاريخيًا مشابهًا.",
          ],
          en: [
            "Forecast 1100, actual 990 is minus 10% error at interval lower bound. Analyse: competitor campaign, our price, or seasonality? Update one documented assumption and watch next period.",
            "Forecast accuracy without horizon and interval misleads: one-week forecast differs from one-year. Show horizon and similar historical error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "forecast, actual = 1100, 990\nprint(round((actual - forecast) / forecast * 100, 1))",
          explanation: {
            ar: "خطأ تنبؤ كنسبة من تنبؤ.",
            en: "Forecast error as percentage of forecast.",
          },
          expectedOutput: "-10.0",
        },
        table: {
          title: {
            ar: "قرار: سيناريو يعرض",
            en: "Decision: scenario presentation",
          },
          headers: {
            ar: ["السيناريو", "افتراض معلن", "قرار مرتبط"],
            en: ["Scenario", "Declared assumption", "Linked decision"],
          },
          rows: [
            {
              cellsAr: [
                "متشائم طلب ناقص 20%",
                "مرونة عالية وحدث منافس",
                "مخزون وسيولة احتياط",
              ],
              cellsEn: [
                "Pessimistic demand -20%",
                "High elasticity, competitor event",
                "Inventory and cash reserve",
              ],
            },
            {
              cellsAr: ["أساس اتجاه 10%", "موسمية مستقرة", "خطة تشغيل رئيسية"],
              cellsEn: [
                "Base trend 10%",
                "Stable seasonality",
                "Main operating plan",
              ],
            },
            {
              cellsAr: [
                "متفائل حملة ناجحة",
                "تحويل أعلى موثق تجربة",
                "طاقة إضافية مشروطة",
              ],
              cellsEn: [
                "Optimistic successful campaign",
                "Higher conversion documented by test",
                "Conditional extra capacity",
              ],
            },
            {
              cellsAr: [
                "نقطة يقين واحدة",
                "مرفوضة بلا فترة وافتراض",
                "لا قرار مسؤول",
              ],
              cellsEn: [
                "Single certain point",
                "Rejected without interval and assumption",
                "No responsible decision",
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
          ar: "تنبؤ نقطة بيقين زائف",
          en: "Point forecast with false certainty",
        },
        body: {
          ar: "افتراضات وفترة مخفية تقرر خطأ.",
          en: "Hidden assumptions and interval decide wrongly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مرونة سعر مفترضة بلا اختبار",
          en: "Assumed price elasticity untested",
        },
        body: {
          ar: "افتراض يقلب قرارًا فيختبر بيانات أو تجربة.",
          en: "Assumption flips decision, so test with data or experiment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعديل تنبؤ بأثر رجعي ليطابق فعليًا",
          en: "Retroactively editing forecast to match actual",
        },
        body: {
          ar: "تعلم افتراضات يموت ودقة تزيف.",
          en: "Assumption learning dies and accuracy is faked.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنبؤ أساس",
          en: "Exercise 1: base forecast",
        },
        prompt: {
          ar: "سنة ماضية 800 ونمو 5%: تنبؤ ومدى زائد ناقص 10%؟",
          en: "Last year 800, growth 5%: forecast and plus-minus 10% range?",
        },
        requirements: {
          ar: ["أساس باتجاه ومدى."],
          en: ["Baseline with trend and range."],
        },
        hint: {
          ar: "840 و756 إلى 924.",
          en: "840 and 756 to 924.",
        },
        solution: {
          language: "python",
          code: "forecast = 800 * 1.05\nprint(int(forecast), int(forecast * 0.9), int(forecast * 1.1))",
          explanation: {
            ar: "تنبؤ بفترة عدم يقين.",
            en: "Forecast with uncertainty interval.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حساسية سعر",
          en: "Exercise 2: price sensitivity",
        },
        prompt: {
          ar: "سعر زائد 10% وطلب ناقص 15%: عامل إيراد؟",
          en: "Price +10%, demand -15%: revenue factor?",
        },
        requirements: {
          ar: ["ضرب عاملين."],
          en: ["Multiply factors."],
        },
        hint: {
          ar: "1.10 في 0.85.",
          en: "1.10 times 0.85.",
        },
        solution: {
          language: "python",
          code: "print(round(1.10 * 0.85, 3))",
          explanation: {
            ar: "إيراد ينخفض 6.5% تقريبًا.",
            en: "Revenue falls about 6.5%.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تنبؤ افتراضات وفترة لا يقين نقطة.",
      "أساس موسمي واتجاه وحدث معلن يبنون تقديرًا.",
      "سيناريو يختبر افتراضًا يقلب قرارًا.",
      "هامش سيناريو كامل لا إيراد فقط.",
      "خطأ يحلل سببًا ويحدث افتراضًا موثقًا.",
    ],
    takeawaysEn: [
      "Forecast is assumptions and interval, not point certainty.",
      "Seasonal baseline, trend, and declared events build estimate.",
      "Scenario tests assumption that flips decision.",
      "Full scenario margin, not revenue only.",
      "Error is cause-analysed and updates documented assumption.",
    ],
    glossary: [
      {
        term: "Forecast",
        termAr: "تنبؤ",
        definition: {
          ar: "تقدير مستقبل بافتراضات وفترة عدم يقين.",
          en: "Future estimate with assumptions and uncertainty interval.",
        },
      },
      {
        term: "What-if scenario",
        termAr: "سيناريو ماذا لو",
        definition: {
          ar: "تغيير مدخل وحساب أثر نتيجة.",
          en: "Changing an input and computing outcome effect.",
        },
      },
      {
        term: "Price elasticity",
        termAr: "مرونة سعر",
        definition: {
          ar: "تغير طلب استجابة لتغير سعر.",
          en: "Demand change in response to price change.",
        },
      },
      {
        term: "Sensitivity analysis",
        termAr: "تحليل حساسية",
        definition: {
          ar: "اختبار نتيجة عند افتراضات متدرجة.",
          en: "Testing results across graded assumptions.",
        },
      },
      {
        term: "Forecast error",
        termAr: "خطأ تنبؤ",
        definition: {
          ar: "فعلي ناقص تنبؤ كنسبة أو قيمة.",
          en: "Actual minus forecast as ratio or value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — seasonal forecast with interval\nlast_year = 1000\ntrend = 1.10\nforecast = last_year * trend\nprint(int(forecast))\nprint(int(forecast * 0.9), int(forecast * 1.1))",
    quiz: [
      {
        questionAr:
          "تنبؤ مبيعات برقم واحد بلا افتراض أو فترة لقرار مخزون. خطر؟",
        questionEn:
          "Sales forecast as one number without assumption or interval for inventory decision. Risk?",
        optionsAr: [
          "دقة عالية",
          "موسمية سليمة",
          "يقين زائف يخفي عدم يقين وافتراضات",
          "حساسية كاملة",
        ],
        optionsEn: [
          "High accuracy",
          "Sound seasonality",
          "False certainty hiding uncertainty and assumptions",
          "Complete sensitivity",
        ],
        answer: 2,
        explanationAr: "فترة وافتراض شرط قرار.",
        explanationEn: "Interval and assumption are decision conditions.",
      },
      {
        questionAr: "رفع سعر يربح بمرونة منخفضة ويخسر بعالية. خطوة قبل قرار؟",
        questionEn:
          "Price rise profits under low elasticity, loses under high. Step before decision?",
        optionsAr: [
          "اختيار متفائل",
          "حذف سيناريو",
          "تنبؤ نقطة",
          "اختبار مرونة ببيانات أو تجربة سعر",
        ],
        optionsEn: [
          "Choose optimistic",
          "Delete scenario",
          "Point forecast",
          "Test elasticity with data or price experiment",
        ],
        answer: 3,
        explanationAr: "افتراض قالب يختبر.",
        explanationEn: "Decision-flipping assumption is tested.",
      },
      {
        questionAr: "فعلي عند حد فترة أدنى وعدل فريق تنبؤًا ماضيًا ليطابق. خلل؟",
        questionEn:
          "Actual at lower interval bound; team edited past forecast to match. Flaw?",
        optionsAr: [
          "تزوير تعلم ودقة بأثر رجعي",
          "تحليل سبب",
          "تحديث افتراض موثق",
          "مراجعة فترة",
        ],
        optionsEn: [
          "Faking learning and accuracy retroactively",
          "Cause analysis",
          "Documented assumption update",
          "Period review",
        ],
        answer: 0,
        explanationAr: "خطأ يحلل لا يمحى.",
        explanationEn: "Error is analysed, not erased.",
      },
      {
        questionAr: "سيناريو خصم إيراده أعلى وربحه أقل. حكم؟",
        questionEn: "Discount scenario revenue higher, profit lower. Verdict?",
        optionsAr: ["ناجح بإيراد", "مرفوض ربحيًا رغم إيراد", "موسمي", "حارس"],
        optionsEn: [
          "Successful by revenue",
          "Rejected profitably despite revenue",
          "Seasonal",
          "Guardrail",
        ],
        answer: 1,
        explanationAr: "هامش كامل يقرر.",
        explanationEn: "Full margin decides.",
      },
    ],
  },
  {
    slug: "alerts-scheduled-reports-distribution-adoption",
    titleAr:
      "التنبيهات والتقارير المجدولة (Alerts & Distribution): معلومة تصل صاحب فعل بوقتها",
    titleEn:
      "Alerts and scheduled reports: information reaching the action owner on time",
    summaryAr:
      "تنبيه عتبة بمالك وفعل، تقارير مجدولة واشتراكات، اعتماد نسخة رسمية، وقياس استخدام لا إرسال فقط.",
    summaryEn:
      "Threshold alerts with owner and action, scheduled reports and subscriptions, certified official versions, and measuring use, not only sending.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «التنبؤ والسيناريوهات في BI (Forecast & What-If): مستقبل بمدى وافتراضات معلنة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 16 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Forecasting and what-if in BI: a future with ranges and declared assumptions”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 16 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "تصميم تنبيه عتبة بمالك وفعل وتصعيد.",
      "جدولة تقرير بجمهور وتوقيت وصيغة مناسبة.",
      "اعتماد نسخة رسمية وتمييزها عن تجريبية.",
      "قياس استخدام لوحة وقرارات ناتجة.",
      "تقليل إرهاق تنبيهات بعتبات ذكية.",
    ],
    objectivesEn: [
      "Design threshold alert with owner, action, and escalation.",
      "Schedule a report with suitable audience, timing, and format.",
      "Certify an official version and distinguish it from experimental.",
      "Measure dashboard use and resulting decisions.",
      "Reduce alert fatigue with smart thresholds.",
    ],
    explanationAr: [
      "تنبيه (Alert) إشعار عند تجاوز مؤشر عتبة لمالك يستطيع فعلًا: مخزون تحت نقطة طلب لشراء، أو هامش سالب لتسعير. تنبيه بلا مالك وفعل ضجيج بريدي.",
      "تقرير مجدول (Scheduled Report) يصل جمهورًا بتوقيت قراره: مبيعات أمس قبل اجتماع صباح، لا منتصف ليل بلا سياق. صيغة رابط لوحة حي أحدث من مرفق ثابت قد يتداول قديمًا.",
      "اعتماد نسخة (Certification) وسم رسمي لمصدر ولوحة مختبرة بمالك وتعريف، يميزها عن تجارب فرق. مستخدم يثق معتمدة ويستكشف تجريبية بوعي.",
      "استخدام يقاس بمشاهدات ذات معنى وقرارات وإجراءات مغلقة لا إرسالات. لوحة لا تفتح أو لا تغير فعلًا تراجع أو تحذف؛ توزيع أوسع ليس قيمة بذاته.",
    ],
    explanationEn: [
      "An alert notifies when an indicator crosses a threshold to an owner who can act: stock below reorder point for purchasing, or negative margin for pricing. Alert without owner and action is email noise.",
      "A scheduled report reaches audience at decision time: yesterday's sales before morning meeting, not midnight without context. Live dashboard link is fresher than static attachment that may circulate stale.",
      "Certification is an official badge for tested source and dashboard with owner and definition, distinguishing them from team experiments. Users trust certified and explore experimental consciously.",
      "Use is measured by meaningful views, decisions, and closed actions, not sends. A dashboard never opened or changing no action is reviewed or deleted; wider distribution is not value itself.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "تنبيه مخزون بعتبة ومالك فعل شراء.",
            "شرح الأسطر بالترتيب: (1) مخزون حالي ونقطة إعادة طلب محسوبة سابقًا. (2) مالك فعل شراء يستقبل تنبيهًا لا كل شركة. (3) شرط تجاوز عتبة نزولًا يطلق تنبيهًا. (4) رسالة بأرقام ومالك لفعل فوري. (5) غير ذلك حالة صحية بلا إزعاج.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Stock alert with threshold and purchasing action owner.",
            "Line by line: (1) Current stock and previously computed reorder point. (2) Purchasing action owner receives alert, not whole company. (3) Crossing threshold downward triggers alert. (4) Message with numbers and owner for immediate action. (5) Otherwise healthy state without noise.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stock, reorder_point = 180, 225\nowner = "purchasing"\nif stock < reorder_point:\n    print(f"ALERT {owner}: stock {stock} below reorder {reorder_point}")\nelse:\n    print("stock healthy")',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "ALERT purchasing: stock 180 below reorder 225",
        },
      },
      {
        title: {
          ar: "إرهاق تنبيهات وعتبات ذكية",
          en: "Alert fatigue and smart thresholds",
        },
        paragraphs: {
          ar: [
            "تنبيه كل ساعة بتقلب طبيعي يدرب مالكًا على تجاهل كارثة حقيقية. عتبات بمدى تاريخي ومدة استمرار وتجميع ملخص يومي لغير عاجل.",
            "تصعيد عند عدم إغلاق فعل بموعد: مالك ثم مديره، بسجل إجراء. تنبيه يغلق بفعل موثق لا بقراءة فقط.",
          ],
          en: [
            "Hourly alerts on natural fluctuation train owners to ignore real disaster. Thresholds with historical range, persistence duration, and daily digest for non-urgent.",
            "Escalation when action not closed by deadline: owner then manager, with action log. Alert closes by documented action, not mere reading.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'alerts = ["stock", "margin", "stock", "delivery"]\nfrom collections import Counter\nprint(Counter(alerts))',
          explanation: {
            ar: "عد تنبيهات بنوع لكشف إرهاق متكرر.",
            en: "Counting alerts by type to spot recurring fatigue.",
          },
          expectedOutput: "Counter({'stock': 2, 'margin': 1, 'delivery': 1})",
        },
      },
      {
        title: {
          ar: "اعتماد وقياس استخدام وقرار",
          en: "Certification and measuring use and decisions",
        },
        paragraphs: {
          ar: [
            "لوحة معتمدة بمالك وتعريف مقاييس واختبارات جودة وتحديث معلن. نسخ تجريبية بمساحة فريق ووسم واضح حتى لا تتداول كرسمية.",
            "راجع شهريًا: مشاهدات فرق مستهدفة، وتنبيهات أغلقت بفعل، وقرارات استندت للوحة. حذف لوحة ميتة يحرر انتباهًا وثقة.",
          ],
          en: [
            "Certified dashboard with owner, metric definitions, quality tests, and declared refresh. Experimental copies in team workspace with clear label so they do not circulate as official.",
            "Review monthly: target-team views, alerts closed by action, and decisions based on dashboard. Deleting a dead dashboard frees attention and trust.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "sent, opened, actions = 100, 35, 12\nprint(round(opened / sent * 100))\nprint(round(actions / opened * 100))",
          explanation: {
            ar: "فتح تقارير وإجراءات ناتجة كنسب استخدام.",
            en: "Report opens and resulting actions as use ratios.",
          },
          expectedOutput: "35\n34",
        },
        table: {
          title: {
            ar: "قرار: قناة توزيع",
            en: "Decision: distribution channel",
          },
          headers: {
            ar: ["الحاجة", "القناة", "لماذا"],
            en: ["Need", "Channel", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فعل عاجل بعتبة",
                "تنبيه مالك بتصعيد",
                "وقت وفعل محددان",
              ],
              cellsEn: [
                "Urgent threshold action",
                "Owner alert with escalation",
                "Defined time and action",
              ],
            },
            {
              cellsAr: [
                "اجتماع صباحي دوري",
                "تقرير مجدول برابط حي",
                "توقيت قرار وحداثة",
              ],
              cellsEn: [
                "Recurring morning meeting",
                "Scheduled report with live link",
                "Decision timing and freshness",
              ],
            },
            {
              cellsAr: [
                "استكشاف حر بفلاتر",
                "لوحة معتمدة تفاعلية",
                "ثقة ومرونة معًا",
              ],
              cellsEn: [
                "Free exploration with filters",
                "Certified interactive dashboard",
                "Trust and flexibility together",
              ],
            },
            {
              cellsAr: [
                "تجربة فريق جديدة",
                "مساحة تجريبية موسومة",
                "لا تتداول كرسمية",
              ],
              cellsEn: [
                "New team experiment",
                "Labelled experimental workspace",
                "Does not circulate as official",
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
          ar: "تنبيه بلا مالك وفعل",
          en: "Alert without owner and action",
        },
        body: {
          ar: "ضجيج يتجاهل حتى عاجل حقيقي.",
          en: "Noise ignored until real urgency.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مرفق ثابت يتداول قديمًا",
          en: "Static attachment circulating stale",
        },
        body: {
          ar: "رابط حي بحداثة معلنة أأمن قرارًا.",
          en: "Live link with declared freshness is safer for decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجريبية تتداول كرسمية",
          en: "Experimental circulating as official",
        },
        body: {
          ar: "أرقام غير مختبرة تقرر إدارة.",
          en: "Untested numbers decide management.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: التقرير المجدول بالبريد نسخة خارج السيطرة",
          "en": "Security and privacy: a scheduled emailed report is a copy outside your control"
        },
        "body": {
          "ar": "كل تقرير يُرسل بالبريد يصبح نسخة تعيش في صناديق بريد وأجهزة لا تتحكم بها، وقد يُعاد توجيهه بضغطة. قبل الجدولة: اسأل هل يحتاج المستقبِل الأرقام التفصيلية أم ملخصًا، وفضّل رابطًا لتقرير محمي بصلاحيات على مرفق كامل، وراجع قائمة المستقبِلين عند تغيّر الأدوار. البيانات التي غادرت لا تعود.",
          "en": "Every emailed report becomes a copy living in inboxes and devices you do not control, forwardable with one click. Before scheduling: ask whether the recipient needs detailed numbers or a summary, prefer a link to a permission-protected report over a full attachment, and review recipient lists when roles change. Data that has left does not come back."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنبيه هامش",
          en: "Exercise 1: margin alert",
        },
        prompt: {
          ar: "اكتب تنبيه هامش سالب بمالك وفعل.",
          en: "Write negative-margin alert with owner and action.",
        },
        requirements: {
          ar: ["عتبة ومالك وفعل."],
          en: ["Threshold, owner, action."],
        },
        hint: {
          ar: "تسعير يراجع منتجًا.",
          en: "Pricing reviews product.",
        },
        solution: {
          language: "text",
          code: "تنبيه لمالك التسعير: هامش منتج س سالب بعد شحن ومرتجعات؛ راجع سعرًا أو أوقف بيعًا خلال يوم عمل.",
          explanation: {
            ar: "تنبيه قابل فعل وتصعيد.",
            en: "Actionable escalatable alert.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: استخدام لوحة",
          en: "Exercise 2: dashboard use",
        },
        prompt: {
          ar: "أرسل 200 تقرير وفتح 50: نسبة فتح؟",
          en: "Sent 200 reports, opened 50: open rate?",
        },
        requirements: {
          ar: ["فتح على إرسال."],
          en: ["Opened over sent."],
        },
        hint: {
          ar: "50 على 200.",
          en: "50 over 200.",
        },
        solution: {
          language: "python",
          code: "print(round(50 / 200 * 100))",
          explanation: {
            ar: "فتح 25%.",
            en: "25% open rate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تنبيه عتبة ومالك وفعل وتصعيد وإغلاق.",
      "تقرير بتوقيت قرار ورابط حي معلن حداثة.",
      "اعتماد يميز رسميًا مختبرًا عن تجريبي.",
      "استخدام وقرارات تقاس لا إرسالات فقط.",
      "إرهاق تنبيهات يعالج بعتبات وملخصات.",
    ],
    takeawaysEn: [
      "Alert is threshold, owner, action, escalation, closure.",
      "Report at decision time with live link and declared freshness.",
      "Certification distinguishes tested official from experimental.",
      "Use and decisions measured, not sends only.",
      "Alert fatigue treated with thresholds and digests.",
    ],
    glossary: [
      {
        term: "Alert",
        termAr: "تنبيه",
        definition: {
          ar: "إشعار تجاوز عتبة لمالك فعل.",
          en: "Threshold-crossing notification to action owner.",
        },
      },
      {
        term: "Scheduled report",
        termAr: "تقرير مجدول",
        definition: {
          ar: "توزيع دوري بتوقيت قرار جمهور.",
          en: "Recurring distribution at audience decision time.",
        },
      },
      {
        term: "Certification",
        termAr: "اعتماد رسمي",
        definition: {
          ar: "وسم مصدر ولوحة مختبرة بمالك وتعريف.",
          en: "Badge for tested source and dashboard with owner and definition.",
        },
      },
      {
        term: "Alert fatigue",
        termAr: "إرهاق تنبيهات",
        definition: {
          ar: "تجاهل إنذارات لكثرة ضجيج غير عاجل.",
          en: "Ignoring alerts from excess non-urgent noise.",
        },
      },
      {
        term: "Escalation",
        termAr: "تصعيد",
        definition: {
          ar: "رفع تنبيه غير مغلق لمدير بموعد.",
          en: "Raising unclosed alert to manager by deadline.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — threshold alert with owner\nstock, reorder_point = 180, 225\nowner = "purchasing"\nif stock < reorder_point:\n    print(f"ALERT {owner}: stock {stock} below reorder {reorder_point}")\nelse:\n    print("stock healthy")',
    quiz: [
      {
        questionAr: "تنبيهات ساعة بتقلب طبيعي ومالك يتجاهل كارثة. علاج؟",
        questionEn:
          "Hourly alerts on natural fluctuation; owner ignores disaster. Remedy?",
        optionsAr: [
          "تنبيهات أكثر",
          "حذف مالك",
          "إرسال لكل شركة",
          "عتبات ذكية وملخص غير عاجل وتصعيد عاجل",
        ],
        optionsEn: [
          "More alerts",
          "Delete owner",
          "Send to whole company",
          "Smart thresholds, non-urgent digest, urgent escalation",
        ],
        answer: 3,
        explanationAr: "إرهاق يعالج بتصميم عتبة.",
        explanationEn: "Fatigue treated by threshold design.",
      },
      {
        questionAr: "مرفق تقرير قديم يتداول بعد تحديث أرقام. قناة أأمن؟",
        questionEn:
          "Old report attachment circulates after numbers update. Safer channel?",
        optionsAr: [
          "رابط لوحة حي بحداثة معلنة",
          "مرفق أجمل",
          "نسخ أكثر",
          "حذف عنوان",
        ],
        optionsEn: [
          "Live dashboard link with declared freshness",
          "Prettier attachment",
          "More copies",
          "Delete title",
        ],
        answer: 0,
        explanationAr: "حداثة معلنة تمنع قرارًا قديمًا.",
        explanationEn: "Declared freshness prevents stale decision.",
      },
      {
        questionAr: "لوحة تجريبية غير مختبرة يستخدمها تنفيذيون كرسمية. نقص؟",
        questionEn:
          "Untested experimental dashboard used by executives as official. Missing?",
        optionsAr: [
          "رسوم أكثر",
          "اعتماد ووسم رسمي مقابل تجريبي",
          "تنبيه أسرع",
          "مرشح أخفى",
        ],
        optionsEn: [
          "More charts",
          "Certification and official-versus-experimental labelling",
          "Faster alert",
          "More hidden filter",
        ],
        answer: 1,
        explanationAr: "ثقة تحتاج وسم اختبار ومالك.",
        explanationEn: "Trust needs test and owner badge.",
      },
      {
        questionAr: "تقارير ترسل ألفًا وتفتح عشرة بلا قرارات. قياس قيمة؟",
        questionEn:
          "Reports sent a thousand, opened ten, no decisions. Value measure?",
        optionsAr: [
          "إرسال أكثر",
          "مرفقات أكبر",
          "استخدام وإجراءات مغلقة لا إرسال",
          "عناوين أطول",
        ],
        optionsEn: [
          "More sending",
          "Bigger attachments",
          "Use and closed actions, not sending",
          "Longer titles",
        ],
        answer: 2,
        explanationAr: "قيمة بفعل لا توزيع.",
        explanationEn: "Value by action, not distribution.",
      },
    ],
  },
  {
    slug: "self-service-semantic-layer-certified-metrics",
    titleAr:
      "الخدمة الذاتية والطبقة الدلالية (Semantic Layer): حرية استكشاف بلا فوضى أرقام",
    titleEn:
      "Self-service and semantic layer: exploration freedom without number chaos",
    summaryAr:
      "مقاييس موحدة بطبقة دلالية، خدمة ذاتية محكومة ببيانات معتمدة، وأدوار منتج ومستهلك ومشرف.",
    summaryEn:
      "Unified metrics in a semantic layer, governed self-service on certified data, and producer, consumer, and steward roles.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-adoption-roadmap-governance",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «التنبيهات والتقارير المجدولة (Alerts & Distribution): معلومة تصل صاحب فعل بوقتها». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 17 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Alerts and scheduled reports: information reaching the action owner on time”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 17 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "شرح طبقة دلالية بمقاييس وأبعاد موحدة.",
      "تمكين خدمة ذاتية على بيانات معتمدة بحدود.",
      "تمييز أدوار منتج ومستهلك ومشرف بيانات.",
      "منع نسخ مقاييس متصادمة بتعريف واحد.",
      "قياس تبني خدمة ذاتية بجودة لا عدد لوحات.",
    ],
    objectivesEn: [
      "Explain semantic layer with unified metrics and dimensions.",
      "Enable self-service on certified data with bounds.",
      "Distinguish producer, consumer, and data steward roles.",
      "Prevent colliding metric copies with one definition.",
      "Measure self-service adoption by quality, not dashboard count.",
    ],
    explanationAr: [
      "طبقة دلالية (Semantic Layer) تعريف موحد لمقاييس وأبعاد وعلاقات فوق جداول، تستعمله كل لوحات وأدوات. مبيعات تعرف مرة واحدة فلا تختلف باختلاف محلل أو أداة عرض.",
      "خدمة ذاتية (Self-Service) مستخدم عمل يستكشف ويبني عرضًا على بيانات معتمدة دون انتظار فريق BI لكل سؤال. حوكمة تحدد بيانات ومقاييس وصلاحيات، وحرية داخل حدود آمنة.",
      "أدوار: منتج بيانات يبني نموذجًا ومقاييس، ومستهلك يستكشف ويقرر، ومشرف (Steward) يملك تعريفات وجودة واعتمادًا. بلا مشرف تتحول خدمة ذاتية لفوضى نسخ.",
      "نسخ لوحات بمقاييس معدلة محليًا تصنع أرقامًا متصادمة باجتماع واحد. تعديل تعريف يكون بطبقة دلالية بإصدار وإشعار مستهلكين، لا بنسخة خفية.",
    ],
    explanationEn: [
      "A semantic layer is a unified definition of metrics, dimensions, and relationships above tables, used by all dashboards and tools. Sales is defined once, so it does not differ by analyst or presentation tool.",
      "Self-service lets business users explore and build views on certified data without waiting for BI team for every question. Governance sets data, metrics, and permissions; freedom inside safe bounds.",
      "Roles: data producer builds model and metrics, consumer explores and decides, steward owns definitions, quality, and certification. Without a steward, self-service becomes copy chaos.",
      "Dashboard copies with locally modified metrics create colliding numbers in one meeting. Definition change happens in semantic layer with version and consumer notice, not hidden copy.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "مقياس موحد بطبقة دلالية تستعمله ثلاث لوحات بلا اختلاف.",
            "شرح الأسطر بالترتيب: (1) اسم مقياس موحد بطبقة دلالية. (2) تعريف صيغة واستثناءات مرة واحدة. (3) أبعاد تصفية وتجميع معتمدة. (4) مستهلكون متعددون برقم واحد متسق. (5) مالك مشرف وإصدار تعريف قابل تتبع.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Unified semantic-layer metric used by three dashboards without divergence.",
            "Line by line: (1) Unified metric name in semantic layer. (2) Formula and exclusions defined once. (3) Certified filter and grouping dimensions. (4) Multiple consumers with one consistent number. (5) Steward owner and traceable definition version.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Semantic layer metric: Total Sales\nDefinition: SUM(amount) completed orders, excl. refunds\nDimensions: Date, City, Product\nUsed by: Exec dashboard, Sales app, Finance report\nOwner: BI steward | Version: 3",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "One sales definition for every consumer",
        },
      },
      {
        title: {
          ar: "حوكمة تمكين لا منع",
          en: "Governance as enablement, not blocking",
        },
        paragraphs: {
          ar: [
            "بيانات معتمدة موسومة وموثقة تفتح استكشافًا سريعًا، وبيانات حساسة بصلاحية أضيق. منع كل شيء يدفع فرقًا لملفات ظل غير محكومة أخطر.",
            "قوالب لوحات وأمثلة مقاييس وتدريب قصير يرفع جودة خدمة ذاتية أكثر من سياسات منع طويلة لا تقرأ.",
          ],
          en: [
            "Certified documented data opens fast exploration; sensitive data has narrower permission. Blocking everything pushes teams to ungoverned shadow files, which is riskier.",
            "Dashboard templates, metric examples, and short training raise self-service quality more than long unread prohibition policies.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'requests = {"certified_data": 80, "shadow_files": 20}\nprint(round(requests["certified_data"] / sum(requests.values()) * 100))',
          explanation: {
            ar: "نسبة استكشاف على بيانات معتمدة مقابل ملفات ظل.",
            en: "Exploration share on certified data versus shadow files.",
          },
          expectedOutput: "80",
        },
      },
      {
        title: {
          ar: "إصدار تعريف وإشعار مستهلكين",
          en: "Definition versioning and consumer notice",
        },
        paragraphs: {
          ar: [
            "تغيير تعريف عميل نشط من 90 إلى 60 يومًا يكسر اتجاهًا تاريخيًا إن لم يعلن ويعاد حساب ماضٍ أو يوسم كسر سلسلة. إصدار وإشعار ومالك شرط تغيير.",
            "قياس تبني بأسئلة مجابة ذاتيًا بجودة ووقت موفر، لا بعدد لوحات منسوخة. لوحات كثيرة متصادمة فشل حوكمة لا نجاح تبني.",
          ],
          en: [
            "Changing active-customer definition from 90 to 60 days breaks historical trend unless declared and past recalculated or series break labelled. Version, notice, and owner are change conditions.",
            "Measure adoption by questions answered self-service with quality and time saved, not copied dashboard count. Many colliding dashboards are governance failure, not adoption success.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Metric change: Active customer 90d -> 60d (v4)\nHistory: recalculated | Consumers notified: 2026-12-20\nOwner: CRM steward",
          explanation: {
            ar: "تغيير تعريف بإصدار وإعادة تاريخ وإشعار.",
            en: "Definition change with version, history recalculation, and notice.",
          },
          expectedOutput: "Trend break prevented by governance",
        },
        table: {
          title: {
            ar: "قرار: خدمة ذاتية",
            en: "Decision: self-service",
          },
          headers: {
            ar: ["الحاجة", "التمكين", "الحد"],
            en: ["Need", "Enablement", "Bound"],
          },
          rows: [
            {
              cellsAr: [
                "استكشاف مبيعات بمدينة",
                "بيانات معتمدة ومقياس موحد",
                "صلاحية صف بدور",
              ],
              cellsEn: [
                "Explore sales by city",
                "Certified data and unified metric",
                "Row permission by role",
              ],
            },
            {
              cellsAr: [
                "تعريف مقياس جديد",
                "اقتراح لمشرف واعتماد",
                "لا نسخة محلية صامتة",
              ],
              cellsEn: [
                "New metric definition",
                "Propose to steward for certification",
                "No silent local copy",
              ],
            },
            {
              cellsAr: [
                "بيانات عملاء حساسة",
                "تجميع أو صلاحية ضيقة غرض",
                "أقل بيانات لازمة",
              ],
              cellsEn: [
                "Sensitive customer data",
                "Aggregation or narrow purpose permission",
                "Minimum necessary data",
              ],
            },
            {
              cellsAr: [
                "لوحة فريق تجريبية",
                "مساحة موسومة تجريبية",
                "لا تتداول كرسمية",
              ],
              cellsEn: [
                "Team experimental dashboard",
                "Labelled experimental workspace",
                "Does not circulate as official",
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
          ar: "نسخ مقاييس محلية متصادمة",
          en: "Local colliding metric copies",
        },
        body: {
          ar: "اجتماع أرقام لا قرار عمل.",
          en: "Numbers meeting, not business decision.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "منع كامل يدفع ملفات ظل",
          en: "Total blocking pushing shadow files",
        },
        body: {
          ar: "حوكمة غائبة أخطر من خدمة محكومة.",
          en: "Absent governance is riskier than governed self-service.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تغيير تعريف بلا إصدار وإشعار",
          en: "Definition change without version and notice",
        },
        body: {
          ar: "اتجاه تاريخي ينكسر بصمت.",
          en: "Historical trend breaks silently.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تعريف موحد",
          en: "Exercise 1: unified definition",
        },
        prompt: {
          ar: "اكتب تعريف مبيعات طبقة دلالية باستثناء ومالك وإصدار.",
          en: "Write semantic-layer sales definition with exclusion, owner, version.",
        },
        requirements: {
          ar: ["صيغة واستثناء ومالك."],
          en: ["Formula, exclusion, owner."],
        },
        hint: {
          ar: "مكتمل بلا مرتجع.",
          en: "Completed excluding refunds.",
        },
        solution: {
          language: "text",
          code: "Total Sales v3: مجموع مبلغ طلبات مكتملة باستثناء مرتجعات، مالك مشرف BI.",
          explanation: {
            ar: "تعريف واحد لكل مستهلك.",
            en: "One definition for every consumer.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دور مشرف",
          en: "Exercise 2: steward role",
        },
        prompt: {
          ar: "من يعتمد تعريف مقياس جديد ولماذا؟",
          en: "Who certifies a new metric definition and why?",
        },
        requirements: {
          ar: ["مشرف بيانات بجودة وتعريف."],
          en: ["Data steward for quality and definition."],
        },
        hint: {
          ar: "منع تصادم نسخ.",
          en: "Prevent copy collisions.",
        },
        solution: {
          language: "text",
          code: "مشرف البيانات يعتمد التعريف ويوثق إصداره لمنع نسخ متصادمة.",
          explanation: {
            ar: "حوكمة تمكين بمالك.",
            en: "Governance enablement with owner.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طبقة دلالية مقياس يعرف مرة لكل مستهلك.",
      "خدمة ذاتية حرية داخل بيانات معتمدة وصلاحيات.",
      "مشرف يملك تعريفًا وجودة واعتمادًا.",
      "تغيير تعريف بإصدار وإشعار وإعادة تاريخ.",
      "تبني بجودة أسئلة مجابة لا عدد نسخ.",
    ],
    takeawaysEn: [
      "Semantic layer defines metric once for every consumer.",
      "Self-service is freedom inside certified data and permissions.",
      "Steward owns definition, quality, and certification.",
      "Definition change with version, notice, and history handling.",
      "Adoption by quality of answered questions, not copy count.",
    ],
    glossary: [
      {
        term: "Semantic layer",
        termAr: "طبقة دلالية",
        definition: {
          ar: "تعريف موحد مقاييس وأبعاد فوق جداول.",
          en: "Unified metric and dimension definitions above tables.",
        },
      },
      {
        term: "Self-service BI",
        termAr: "ذكاء أعمال ذاتي الخدمة",
        definition: {
          ar: "استكشاف مستخدم عمل على بيانات معتمدة.",
          en: "Business-user exploration on certified data.",
        },
      },
      {
        term: "Data steward",
        termAr: "مشرف بيانات",
        definition: {
          ar: "مالك تعريفات وجودة واعتماد مجال.",
          en: "Owner of domain definitions, quality, and certification.",
        },
      },
      {
        term: "Certified data",
        termAr: "بيانات معتمدة",
        definition: {
          ar: "مصدر مختبر موثق بمالك وتعريف.",
          en: "Tested documented source with owner and definition.",
        },
      },
      {
        term: "Shadow files",
        termAr: "ملفات ظل",
        definition: {
          ar: "نسخ غير محكومة خارج نظام رسمي.",
          en: "Ungoverned copies outside official system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — certified-data exploration share\nrequests = {"certified_data": 80, "shadow_files": 20}\nprint(round(requests["certified_data"] / sum(requests.values()) * 100))',
    quiz: [
      {
        questionAr: "ثلاث لوحات بمبيعات مختلفة لتعريفات محلية. علاج جذري؟",
        questionEn:
          "Three dashboards with different sales from local definitions. Root remedy?",
        optionsAr: [
          "طبقة دلالية بمقياس موحد معتمد",
          "اجتماع جدل أطول",
          "نسخة رابعة",
          "حذف لوحتين عشوائيًا",
        ],
        optionsEn: [
          "Semantic layer with certified unified metric",
          "Longer argument meeting",
          "Fourth copy",
          "Randomly delete two dashboards",
        ],
        answer: 0,
        explanationAr: "تعريف واحد لكل مستهلك.",
        explanationEn: "One definition for every consumer.",
      },
      {
        questionAr: "منع خدمة ذاتية كليًا فانتشرت ملفات ظل. درس حوكمة؟",
        questionEn:
          "Blocked self-service entirely; shadow files spread. Governance lesson?",
        optionsAr: [
          "منع أشد",
          "تمكين محكوم أأمن من منع يدفع ظلًا",
          "حذف بيانات",
          "لا تدريب",
        ],
        optionsEn: [
          "Stricter blocking",
          "Governed enablement is safer than blocking into shadows",
          "Delete data",
          "No training",
        ],
        answer: 1,
        explanationAr: "حوكمة تمكين لا منع فقط.",
        explanationEn: "Governance enables, not only blocks.",
      },
      {
        questionAr: "تعريف عميل نشط تغير وكسر اتجاهًا بصمت. نقص؟",
        questionEn:
          "Active-customer definition changed and silently broke trend. Missing?",
        optionsAr: [
          "رسم جديد",
          "مرشح مدينة",
          "إصدار وإشعار وإعادة تاريخ أو وسم كسر",
          "تنبيه أسرع",
        ],
        optionsEn: [
          "New chart",
          "City filter",
          "Version, notice, and history recalculation or break label",
          "Faster alert",
        ],
        answer: 2,
        explanationAr: "تغيير تعريف حدث محكوم.",
        explanationEn: "Definition change is governed event.",
      },
      {
        questionAr: "عدد لوحات منسوخة ضخم وأرقام متصادمة. تبني؟",
        questionEn:
          "Huge copied-dashboard count and colliding numbers. Adoption?",
        optionsAr: [
          "تبني ممتاز",
          "جودة عالية",
          "طبقة دلالية",
          "فشل حوكمة لا نجاح تبني",
        ],
        optionsEn: [
          "Excellent adoption",
          "High quality",
          "Semantic layer",
          "Governance failure, not adoption success",
        ],
        answer: 3,
        explanationAr: "جودة أسئلة لا عدد نسخ.",
        explanationEn: "Question quality, not copy count.",
      },
    ],
  },
  {
    slug: "data-storytelling-executive-presentation",
    titleAr:
      "قصة البيانات والعرض التنفيذي (Data Storytelling): من رقم إلى قرار بثقة",
    titleEn:
      "Data storytelling and executive presentation: from number to decision with confidence",
    summaryAr:
      "بناء عرض قرار بتوصية ودليل وحدود، رسوم رسالة، أسئلة صعبة واعتراضات، وملحق تدقيق بلا إغراق تنفيذي.",
    summaryEn:
      "Building a decision presentation with recommendation, evidence, and limits, message charts, tough questions and objections, and an audit appendix without executive flooding.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «الخدمة الذاتية والطبقة الدلالية (Semantic Layer): حرية استكشاف بلا فوضى أرقام». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 18 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Self-service and semantic layer: exploration freedom without number chaos”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 18 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "افتتاح عرض بتوصية وأثر وفترة وحدود.",
      "اختيار دليل رسمي واحد لكل ادعاء رئيسي.",
      "معالجة اعتراضات ببيانات وحدود صريحة.",
      "فصل ملحق تدقيق عن قصة تنفيذية.",
      "إغلاق بطلب قرار ومالك وموعد ومتابعة.",
    ],
    objectivesEn: [
      "Open a presentation with recommendation, effect, interval, and limits.",
      "Choose one chart evidence per main claim.",
      "Handle objections with data and explicit limits.",
      "Separate audit appendix from executive story.",
      "Close with decision ask, owner, date, and follow-up.",
    ],
    explanationAr: [
      "قصة بيانات (Data Storytelling) ترتيب دليل ليقود قرارًا: سياق مشكلة، وتوصية، ودليل رسمي، وبدائل وكلفة، وحدود ومخاطر، وطلب قرار. ليست تزيين أرقام بحكاية عاطفية.",
      "عنوان شريحة يقول استنتاجًا: «قاهرة تقود لكن هامشها ينزف بعد مرتجعات» لا «تحليل مدن». رسم واحد بادعاء واحد ووسوم مباشرة وفترة ومصدر.",
      "اعتراض متوقع يعالج قبل سؤاله: تعريف مقياس، وفترة مقارنة، وعينة أو مصدر، وبديل مرفوض بكلفة. حدود صريحة ترفع ثقة لا تخفضها عند تنفيذي خبير.",
      "ملحق تدقيق بجداول وتعريفات وخطوات تحويل لمن يريد تحققًا، وقصة رئيسية قصيرة لمن يقرر. إغراق تنفيذي بكل تفاصيل يخفي قرارًا، وإخفاء تفاصيل عن مدقق يخفي ثقة.",
    ],
    explanationEn: [
      "Data storytelling orders evidence to lead a decision: problem context, recommendation, chart evidence, alternatives and cost, limits and risks, decision ask. It is not decorating numbers with emotional tale.",
      "A slide title states a conclusion: “Cairo leads but its margin bleeds after returns” not “City analysis”. One chart, one claim, direct labels, period, and source.",
      "Expected objections are handled before asked: metric definition, comparison period, sample or source, rejected alternative with cost. Explicit limits raise, not lower, trust with experienced executives.",
      "Audit appendix with tables, definitions, and transformation steps for verifiers; short main story for deciders. Flooding executives with all details hides decision; hiding details from auditors hides trust.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "عرض تنفيذي بخمسة أسطر من توصية لطلب قرار.",
            "شرح الأسطر بالترتيب: (1) توصية فعل واضحة أولًا لا مقدمة طويلة. (2) أثر برقم ومدى عدم يقين لا نقطة يقين. (3) دليل مقارن بهامش مدينتين بعد مرتجعات. (4) حد بيانات وحدث مجهول صريحان. (5) طلب قرار بمالك وموعد مراجعة.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Executive presentation in five lines from recommendation to decision ask.",
            "Line by line: (1) Clear action recommendation first, not long introduction. (2) Effect with number and uncertainty range, not certain point. (3) Comparative evidence with both cities' margin after returns. (4) Data limit and unknown event explicit. (5) Decision ask with owner and review date.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Recommendation: Support Giza sales, pause Cairo discount\nEffect: +180k margin next quarter (range 120k-240k)\nEvidence: Cairo margin -3% after returns; Giza +18%\nLimit: one quarter data, competitor campaign unknown\nAsk: Approve budget today, owner Sales VP, review in 30 days",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput:
            "Executive story: recommendation, effect, evidence, limit, ask",
        },
      },
      {
        title: {
          ar: "بدائل وكلفة واعتراضات",
          en: "Alternatives, cost, and objections",
        },
        paragraphs: {
          ar: [
            "اعرض بديلين على الأقل بكلفة ومخاطرة: دعم جيزة، أو خصم قاهرة، أو لا فعل بكلفة استمرار نزيف. قرار بلا بديل وكلفة لا فعل دعاية لا تحليل.",
            "سؤال صعب لا تعرف جوابه يقال بحد وموعد تحقق، لا يخترع رقم. ثقة تنفيذية تبنى بصدق حدود.",
          ],
          en: [
            "Show at least two alternatives with cost and risk: support Giza, discount Cairo, or no action with continuing bleed cost. Decision without alternative and no-action cost is advocacy, not analysis.",
            "A tough question you cannot answer is stated with limit and verification date, not invented number. Executive trust is built by honest limits.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'options = {"support_giza": 180, "discount_cairo": -40, "no_action": -90}\nprint(max(options, key=options.get))',
          explanation: {
            ar: "بدائل بأثر هامش واختيار أعلى.",
            en: "Alternatives by margin effect and highest choice.",
          },
          expectedOutput: "support_giza",
        },
      },
      {
        title: {
          ar: "ملحق تدقيق ومتابعة قرار",
          en: "Audit appendix and decision follow-up",
        },
        paragraphs: {
          ar: [
            "ملحق بتعريفات مقاييس ومصدر وتحويل وتسوية وجداول تفاصيل يتيح مدققًا إعادة نتيجة. قصة رئيسية تشير لملحق عند اعتراض تعريف.",
            "بعد قرار سجل مالكًا وموعد مراجعة ومؤشر نجاح وشرط تراجع. عرض بلا متابعة يتحول انطباعًا لا نظام قرار.",
          ],
          en: [
            "Appendix with metric definitions, source, transformation, reconciliation, and detail tables lets an auditor reproduce results. Main story points to appendix on definition objection.",
            "After decision record owner, review date, success indicator, and rollback condition. Presentation without follow-up becomes impression, not decision system.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Appendix: metric definitions | source lineage | reconciliation | detail tables\nFollow-up: owner Sales VP | review 30 days | success margin >= 10% | rollback if returns > 15%",
          explanation: {
            ar: "ملحق تدقيق ومتابعة قرار بشرط تراجع.",
            en: "Audit appendix and decision follow-up with rollback condition.",
          },
          expectedOutput: "Trust and accountability documented",
        },
        table: {
          title: {
            ar: "قرار: عنصر عرض",
            en: "Decision: presentation element",
          },
          headers: {
            ar: ["الموضع", "المحتوى", "لماذا"],
            en: ["Place", "Content", "Why"],
          },
          rows: [
            {
              cellsAr: ["افتتاح", "توصية وأثر ومدى", "قرار قبل تفاصيل"],
              cellsEn: [
                "Opening",
                "Recommendation, effect, range",
                "Decision before details",
              ],
            },
            {
              cellsAr: ["دليل", "رسم رسالة واحد بادعاء", "تركيز بلا إغراق"],
              cellsEn: [
                "Evidence",
                "One message chart per claim",
                "Focus without flooding",
              ],
            },
            {
              cellsAr: ["بدائل", "كلفة ومخاطرة ولا فعل", "مقارنة عادلة"],
              cellsEn: [
                "Alternatives",
                "Cost, risk, no action",
                "Fair comparison",
              ],
            },
            {
              cellsAr: ["ملحق", "تعريفات وتسوية وتفاصيل", "تدقيق عند طلب"],
              cellsEn: [
                "Appendix",
                "Definitions, reconciliation, details",
                "Audit on demand",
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
          ar: "مقدمة طويلة بلا توصية",
          en: "Long introduction without recommendation",
        },
        body: {
          ar: "تنفيذي يضيع قبل قرار مطلوب.",
          en: "Executive is lost before required decision.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رسم بلا عنوان استنتاج",
          en: "Chart without conclusion title",
        },
        body: {
          ar: "قارئ يخمن رسالة قد تخالف قصدك.",
          en: "Reader guesses a message possibly opposite your intent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إخفاء حدود وبدائل",
          en: "Hiding limits and alternatives",
        },
        body: {
          ar: "اعتراض واحد يهدم ثقة عرض كامل.",
          en: "One objection demolishes whole presentation trust.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عنوان استنتاج",
          en: "Exercise 1: conclusion title",
        },
        prompt: {
          ar: "حوّل «مبيعات مدن» لعنوان استنتاج بهامش قاهرة سالب وجيزة موجب.",
          en: "Turn “City sales” into conclusion title with Cairo negative and Giza positive margin.",
        },
        requirements: {
          ar: ["استنتاج ومقارنة."],
          en: ["Conclusion and comparison."],
        },
        hint: {
          ar: "قاهرة تقود مبيعات وتنزف هامشًا.",
          en: "Cairo leads sales and bleeds margin.",
        },
        solution: {
          language: "text",
          code: "القاهرة تقود المبيعات لكن هامشها سالب بعد المرتجعات، والجيزة أصغر وربحية",
          explanation: {
            ar: "عنوان يقول رسالة كاملة.",
            en: "Title stating full message.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: طلب قرار",
          en: "Exercise 2: decision ask",
        },
        prompt: {
          ar: "اكتب طلب قرار بمالك وموعد وشرط تراجع.",
          en: "Write decision ask with owner, date, and rollback condition.",
        },
        requirements: {
          ar: ["مالك وموعد وشرط."],
          en: ["Owner, date, condition."],
        },
        hint: {
          ar: "اعتماد اليوم ومراجعة 30 يومًا.",
          en: "Approve today, review in 30 days.",
        },
        solution: {
          language: "text",
          code: "نطلب اعتماد ميزانية دعم الجيزة اليوم، بمالك نائب المبيعات ومراجعة بعد 30 يومًا وتراجع إن تجاوزت مرتجعات 15%.",
          explanation: {
            ar: "طلب قابل متابعة ومساءلة.",
            en: "Followable accountable ask.",
          },
        },
      },
    ],
    takeawaysAr: [
      "توصية وأثر ومدى تفتح عرض قرار.",
      "رسم واحد بادعاء واحد وعنوان استنتاج.",
      "بدائل وكلفة لا فعل وحدود صريحة.",
      "ملحق تدقيق منفصل عن قصة تنفيذية.",
      "طلب قرار بمالك وموعد وشرط تراجع.",
    ],
    takeawaysEn: [
      "Recommendation, effect, and range open decision presentation.",
      "One chart, one claim, conclusion title.",
      "Alternatives, no-action cost, and explicit limits.",
      "Audit appendix separate from executive story.",
      "Decision ask with owner, date, and rollback condition.",
    ],
    glossary: [
      {
        term: "Data storytelling",
        termAr: "قصة بيانات",
        definition: {
          ar: "ترتيب دليل ليقود قرارًا بثقة وحدود.",
          en: "Ordering evidence to lead a decision with trust and limits.",
        },
      },
      {
        term: "Executive summary",
        termAr: "ملخص تنفيذي",
        definition: {
          ar: "توصية وأثر وحدود وطلب قرار باختصار.",
          en: "Recommendation, effect, limits, and decision ask briefly.",
        },
      },
      {
        term: "Audit appendix",
        termAr: "ملحق تدقيق",
        definition: {
          ar: "تعريفات وتسوية وتفاصيل لإعادة نتيجة.",
          en: "Definitions, reconciliation, and details to reproduce results.",
        },
      },
      {
        term: "Rollback condition",
        termAr: "شرط تراجع",
        definition: {
          ar: "حد معلن عنده يعكس قرار أو يراجع.",
          en: "Declared bound at which decision reverses or reviews.",
        },
      },
      {
        term: "Message chart",
        termAr: "رسم رسالة",
        definition: {
          ar: "رسم بادعاء واحد وعنوان استنتاج.",
          en: "Chart with one claim and conclusion title.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — alternatives by margin effect\noptions = {"support_giza": 180, "discount_cairo": -40, "no_action": -90}\nprint(max(options, key=options.get))',
    quiz: [
      {
        questionAr: "عرض تنفيذي يبدأ بعشر شرائح منهجية بلا توصية. إصلاح؟",
        questionEn:
          "Executive presentation starts with ten methodology slides, no recommendation. Fix?",
        optionsAr: [
          "مزيد منهجية",
          "افتتاح بتوصية وأثر وحدود ومنهجية ملحق",
          "حذف حدود",
          "رسوم أكثر",
        ],
        optionsEn: [
          "More methodology",
          "Open with recommendation, effect, limits; methodology in appendix",
          "Delete limits",
          "More charts",
        ],
        answer: 1,
        explanationAr: "قرار قبل تفاصيل تدقيق.",
        explanationEn: "Decision before audit details.",
      },
      {
        questionAr: "سؤال صعب بلا جواب معروف أثناء عرض. تصرف مهني؟",
        questionEn:
          "Tough question with no known answer during presentation. Professional conduct?",
        optionsAr: [
          "اختراع تقدير واثق",
          "تجاهل سؤال",
          "إعلان حد وموعد تحقق بلا اختراع رقم",
          "إخفاء مصدر",
        ],
        optionsEn: [
          "Invent confident estimate",
          "Ignore question",
          "Declare limit and verification date without inventing number",
          "Hide source",
        ],
        answer: 2,
        explanationAr: "صدق حدود يبني ثقة.",
        explanationEn: "Honest limits build trust.",
      },
      {
        questionAr: "بديل واحد معروض بلا كلفة لا فعل. نقص قرار؟",
        questionEn:
          "One alternative shown without no-action cost. Decision gap?",
        optionsAr: [
          "ملحق ناقص فقط",
          "عنوان طويل",
          "لون رسم",
          "مقارنة غير عادلة ودعاية لا تحليل",
        ],
        optionsEn: [
          "Only missing appendix",
          "Long title",
          "Chart colour",
          "Unfair comparison, advocacy not analysis",
        ],
        answer: 3,
        explanationAr: "بدائل وكلفة تصنع قرارًا.",
        explanationEn: "Alternatives and cost make a decision.",
      },
      {
        questionAr: "عنوان شريحة «تحليل مدن» ورسم هامش سالب. إصلاح؟",
        questionEn:
          "Slide title “City analysis” with negative-margin chart. Fix?",
        optionsAr: [
          "عنوان استنتاج يقول رسالة هامش",
          "تكبير خط فقط",
          "حذف رسم",
          "إضافة فطيرة",
        ],
        optionsEn: [
          "Conclusion title stating margin message",
          "Bigger font only",
          "Delete chart",
          "Add pie",
        ],
        answer: 0,
        explanationAr: "عنوان استنتاج لا وصف.",
        explanationEn: "Conclusion title, not description.",
      },
    ],
  },
  {
    slug: "bi-tools-comparison-powerbi-tableau-looker",
    titleAr:
      "مقارنة أدوات BI واختيارها (Power BI & Tableau & Looker): قرار بمعايير لا انطباع",
    titleEn:
      "Comparing BI tools: Power BI, Tableau, and Looker by criteria, not impression",
    summaryAr:
      "مقارنة أدوات ببيانات وحوكمة وكلفة ومهارات ونشر، تجربة إثبات قيمة، وهجرة بلا كسر مقاييس معتمدة.",
    summaryEn:
      "Comparing tools by data, governance, cost, skills, and publishing, a proof-of-value trial, and migration without breaking certified metrics.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «قصة البيانات والعرض التنفيذي (Data Storytelling): من رقم إلى قرار بثقة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 19 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Data storytelling and executive presentation: from number to decision with confidence”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 19 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "مقارنة أدوات بمعايير بيانات وحوكمة وكلفة ومهارات.",
      "تجربة إثبات قيمة ببيانات وسؤال حقيقيين.",
      "حساب كلفة كلية تراخيص وبناء وتدريب وصيانة.",
      "تخطيط هجرة مقاييس معتمدة بتحقق متوازٍ.",
      "تجنب اختيار أداة بموضة أو عرض بائع فقط.",
    ],
    objectivesEn: [
      "Compare tools by data, governance, cost, and skills criteria.",
      "Proof-of-value trial with real data and question.",
      "Compute total cost of licences, building, training, and maintenance.",
      "Plan certified-metric migration with parallel validation.",
      "Avoid choosing a tool by fashion or vendor demo only.",
    ],
    explanationAr: [
      "أدوات BI كبرى: Power BI بنظام Microsoft وDAX وExcel، وTableau بقوة تصور واستكشاف، وLooker Studio وLooker بنظام Google وبيانات سحابية. لا أفضل مطلقًا؛ أنسب لبياناتك وحوكمتك ومهاراتك وكلفتك.",
      "معايير اختيار: مصادر بيانات، ونمذجة ومقاييس دلالية، وأمن صفوف وحوكمة، ونشر وصلاحيات، وأداء حجم، ومهارات فريق، وكلفة كلية، ودعم ولغة عربية واتجاه RTL عند حاجة.",
      "تجربة إثبات قيمة (Proof of Value) سؤال حقيقي وبيانات ممثلة ومستخدمون فعليون بمعايير نجاح معلنة قبل تجربة. عرض بائع ببيانات نظيفة مثالية لا يثبت ملاءمة فوضاك الواقعية.",
      "هجرة أداة تنقل تعريفات مقاييس معتمدة ونسبًا وصلاحيات، وتشغل متوازيًا فترة تسوية أرقام قبل إيقاف قديم. نسخ رسوم بلا مقاييس معتمدة ينقل فوضى لأداة أجمل.",
    ],
    explanationEn: [
      "Major BI tools: Power BI with Microsoft ecosystem, DAX, and Excel; Tableau with visualisation and exploration strength; Looker Studio and Looker with Google ecosystem and cloud data. No absolute best; fittest for your data, governance, skills, and cost.",
      "Selection criteria: data sources, modelling and semantic metrics, row security and governance, publishing and permissions, volume performance, team skills, total cost, support, and Arabic language and RTL direction when needed.",
      "A proof-of-value trial uses a real question, representative data, and actual users with success criteria declared before the trial. A vendor demo on perfectly clean data does not prove fit for your real mess.",
      "Tool migration moves certified metric definitions, lineage, and permissions, running in parallel for a number-reconciliation period before retiring old. Copying charts without certified metrics moves chaos to a prettier tool.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "تقييم أداة بمعايير موزونة من أربعين نقطة.",
            "شرح الأسطر بالترتيب: (1) درجات أداة بمعايير ملاءمة وحوكمة ومهارات وكلفة. (2) أوزان أهمية: ملاءمة بيانات أثقل من كلفة هنا. (3) مجموع موزون درجة أداة كلية. (4) نعرض درجة 33 ثم حدًا أقصى 40 للمقارنة.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Scoring a tool by weighted criteria out of forty points.",
            "Line by line: (1) Tool scores on fit, governance, skills, and cost criteria. (2) Importance weights: data fit heavier than cost here. (3) Weighted sum is total tool score. (4) Print score 33 then maximum 40 for comparison.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'criteria = {"data_fit": 5, "governance": 4, "skills": 3, "cost": 4}\nweights = {"data_fit": 3, "governance": 2, "skills": 2, "cost": 1}\nscore = sum(criteria[k] * weights[k] for k in criteria)\nprint(score)\nprint(sum(weights.values()) * 5)',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "33\n40",
        },
      },
      {
        title: {
          ar: "كلفة كلية لا ترخيص فقط",
          en: "Total cost, not licence only",
        },
        paragraphs: {
          ar: [
            "كلفة كلية: تراخيص مستخدمين وبناء نماذج وتدريب ودعم وصيانة وتكامل وهجرة مستقبلية. أداة مجانية ببناء شهري مكلف قد تخسر أمام مرخصة بفريق جاهز.",
            "مستخدمون مشاهدون كثيرون ومنتجون قلة يغيرون نموذج ترخيص أمثل؛ عد أدوارًا حقيقية لا كل موظفين افتراضيًا.",
          ],
          en: [
            "Total cost: user licences, model building, training, support, maintenance, integration, and future migration. A free tool with costly monthly building can lose to a licensed one with a ready team.",
            "Many viewers and few producers change optimal licence model; count real roles, not all employees by default.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "licences, building, training, support = 12000, 20000, 5000, 8000\nprint(licences + building + training + support)",
          explanation: {
            ar: "كلفة كلية سنة أولى ببنود رئيسية.",
            en: "First-year total cost with main items.",
          },
          expectedOutput: "45000",
        },
      },
      {
        title: {
          ar: "هجرة متوازية وتسوية مقاييس",
          en: "Parallel migration and metric reconciliation",
        },
        paragraphs: {
          ar: [
            "شغل قديمًا وجديدًا متوازيًا دورة تقارير كاملة، وسوِّ مقاييس معتمدة بتعريفات وفترات وصلاحيات صفوف. فرق يفسر قبل إيقاف قديم لا بعده.",
            "درب مستخدمين على اختلافات تفاعل ومرشحات، ووثق مقاييس متقاعدة وروابط جديدة. هجرة ناجحة ثقة أرقام لا عدد رسوم منقولة.",
          ],
          en: [
            "Run old and new in parallel for a full reporting cycle, reconciling certified metrics by definitions, periods, and row permissions. Differences are explained before retiring old, not after.",
            "Train users on interaction and filter differences, document retired metrics and new links. Successful migration is number trust, not copied-chart count.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Parallel run: 1 reporting cycle\nReconcile: certified metrics, periods, RLS roles\nRetire old only after signed reconciliation",
          explanation: {
            ar: "هجرة متوازية بتسوية موقعة قبل إيقاف قديم.",
            en: "Parallel migration with signed reconciliation before retiring old.",
          },
          expectedOutput: "Migration by trust, not chart count",
        },
        table: {
          title: {
            ar: "قرار: معيار اختيار أداة",
            en: "Decision: tool selection criterion",
          },
          headers: {
            ar: ["الحالة", "يرجح", "لماذا"],
            en: ["Case", "Favours", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نظام Microsoft وExcel وDAX فريق",
                "Power BI",
                "تكامل ومهارات جاهزة",
              ],
              cellsEn: [
                "Microsoft ecosystem, Excel, team DAX",
                "Power BI",
                "Integration and ready skills",
              ],
            },
            {
              cellsAr: [
                "استكشاف بصري معقد أولوية",
                "Tableau بتجربة إثبات",
                "قوة تصور تختبر ببياناتك",
              ],
              cellsEn: [
                "Complex visual exploration priority",
                "Tableau with proof trial",
                "Visual strength tested on your data",
              ],
            },
            {
              cellsAr: [
                "بيانات Google سحابية وتقارير خفيفة",
                "Looker Studio أو Looker",
                "تكامل Google ونشر سريع",
              ],
              cellsEn: [
                "Google cloud data, light reports",
                "Looker Studio or Looker",
                "Google integration, fast publishing",
              ],
            },
            {
              cellsAr: [
                "حوكمة مقاييس صارمة متعددة أدوات",
                "طبقة دلالية أولًا ثم أداة عرض",
                "تعريف واحد قبل واجهة",
              ],
              cellsEn: [
                "Strict multi-tool metric governance",
                "Semantic layer first, then presentation tool",
                "One definition before interface",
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
          ar: "اختيار بعرض بائع بيانات مثالية",
          en: "Choosing by vendor demo on perfect data",
        },
        body: {
          ar: "فوضاك الواقعية تختلف؛ تجربة قيمة ببيانات ممثلة.",
          en: "Your real mess differs; proof trial on representative data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ترخيص فقط بلا كلفة كلية",
          en: "Licence only without total cost",
        },
        body: {
          ar: "بناء وتدريب وصيانة قد تقلب فائزًا.",
          en: "Building, training, and maintenance can flip winner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "هجرة رسوم بلا مقاييس معتمدة",
          en: "Migrating charts without certified metrics",
        },
        body: {
          ar: "فوضى أرقام تنتقل لواجهة أجمل.",
          en: "Number chaos moves to prettier interface.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: درجة موزونة",
          en: "Exercise 1: weighted score",
        },
        prompt: {
          ar: "درجات ملاءمة 4 بوزن 3 وكلفة 5 بوزن 1: مجموع موزون؟",
          en: "Fit score 4 weight 3, cost score 5 weight 1: weighted total?",
        },
        requirements: {
          ar: ["ضرب وجمع."],
          en: ["Multiply and add."],
        },
        hint: {
          ar: "12 زائد 5.",
          en: "12 plus 5.",
        },
        solution: {
          language: "python",
          code: "print(4 * 3 + 5 * 1)",
          explanation: {
            ar: "مجموع 17.",
            en: "Total 17.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: معيار تجربة",
          en: "Exercise 2: trial criterion",
        },
        prompt: {
          ar: "اكتب معيار نجاح تجربة أداة ببيانات حقيقية ومستخدمين.",
          en: "Write tool-trial success criterion with real data and users.",
        },
        requirements: {
          ar: ["سؤال وبيانات ومستخدم وزمن."],
          en: ["Question, data, user, time."],
        },
        hint: {
          ar: "لوحة مبيعات بمدينة بأسبوع.",
          en: "Sales-by-city dashboard in a week.",
        },
        solution: {
          language: "text",
          code: "تنجح التجربة إن بنى مستخدما عمل لوحة مبيعات معتمدة ببيانات شهر حقيقي خلال أسبوع وطابقت مقاييسها مصدرًا.",
          explanation: {
            ar: "إثبات قيمة قابل قياس.",
            en: "Measurable proof of value.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا أداة أفضل مطلقًا بل أنسب لسياقك.",
      "معايير موزونة ببيانات وحوكمة ومهارات وكلفة.",
      "تجربة قيمة ببيانات ومستخدمين حقيقيين.",
      "كلفة كلية تتجاوز ترخيصًا لبناء وتدريب وصيانة.",
      "هجرة متوازية بتسوية مقاييس معتمدة.",
    ],
    takeawaysEn: [
      "No absolutely best tool, only fittest for your context.",
      "Weighted criteria by data, governance, skills, cost.",
      "Proof-of-value trial with real data and users.",
      "Total cost exceeds licence to building, training, maintenance.",
      "Parallel migration with certified-metric reconciliation.",
    ],
    glossary: [
      {
        term: "Proof of value",
        termAr: "إثبات قيمة",
        definition: {
          ar: "تجربة سؤال وبيانات ومستخدمين بمعايير نجاح معلنة.",
          en: "Trial with question, data, users, declared success criteria.",
        },
      },
      {
        term: "Total cost of ownership",
        termAr: "كلفة ملكية كلية",
        definition: {
          ar: "تراخيص وبناء وتدريب ودعم وصيانة وهجرة.",
          en: "Licences, building, training, support, maintenance, migration.",
        },
      },
      {
        term: "Parallel run",
        termAr: "تشغيل متوازٍ",
        definition: {
          ar: "قديم وجديد معًا دورة تسوية قبل إيقاف.",
          en: "Old and new together for reconciliation cycle before retirement.",
        },
      },
      {
        term: "Semantic layer",
        termAr: "طبقة دلالية",
        definition: {
          ar: "تعريف مقاييس موحد فوق أدوات عرض.",
          en: "Unified metric definitions above presentation tools.",
        },
      },
      {
        term: "Vendor demo",
        termAr: "عرض بائع",
        definition: {
          ar: "عرض ببيانات مثالية لا يثبت ملاءمة واقعية.",
          en: "Demo on perfect data not proving real fit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — weighted tool score\ncriteria = {"data_fit": 5, "governance": 4, "skills": 3, "cost": 4}\nweights = {"data_fit": 3, "governance": 2, "skills": 2, "cost": 1}\nscore = sum(criteria[k] * weights[k] for k in criteria)\nprint(score)\nprint(sum(weights.values()) * 5)',
    quiz: [
      {
        questionAr:
          "أداة أبهرت بعرض بائع نظيف وفشلت ببيانات فوضوية حقيقية. درس اختيار؟",
        questionEn:
          "Tool dazzled in clean vendor demo, failed on real messy data. Selection lesson?",
        optionsAr: [
          "عرض أطول",
          "ترخيص أرخص فقط",
          "تجربة إثبات قيمة ببيانات ممثلة ومستخدمين",
          "رسوم أجمل",
        ],
        optionsEn: [
          "Longer demo",
          "Cheaper licence only",
          "Proof-of-value trial with representative data and users",
          "Prettier charts",
        ],
        answer: 2,
        explanationAr: "ملاءمة واقع تختبر لا تعرض.",
        explanationEn: "Real fit is tested, not demoed.",
      },
      {
        questionAr:
          "أداة مجانية ببناء وصيانة شهرية ضخمة مقابل مرخصة بفريق جاهز. مقارنة؟",
        questionEn:
          "Free tool with huge monthly building and maintenance versus licensed with ready team. Comparison?",
        optionsAr: [
          "مجانية تفوز دائمًا",
          "ترخيص فقط يحسم",
          "لا مقارنة",
          "كلفة ملكية كلية قد ترجح مرخصة",
        ],
        optionsEn: [
          "Free always wins",
          "Licence only decides",
          "No comparison",
          "Total ownership cost may favour licensed",
        ],
        answer: 3,
        explanationAr: "كل بنود كلفة تحسب.",
        explanationEn: "All cost items count.",
      },
      {
        questionAr: "هجرة نقلت رسومًا وأرقامها تختلف عن قديم بلا تسوية. نقص؟",
        questionEn:
          "Migration copied charts, numbers differ from old without reconciliation. Missing?",
        optionsAr: [
          "تشغيل متوازٍ وتسوية مقاييس معتمدة",
          "رسوم أكثر",
          "تدريب ألوان",
          "حذف قديم فورًا",
        ],
        optionsEn: [
          "Parallel run and certified-metric reconciliation",
          "More charts",
          "Colour training",
          "Delete old immediately",
        ],
        answer: 0,
        explanationAr: "ثقة أرقام قبل إيقاف قديم.",
        explanationEn: "Number trust before retiring old.",
      },
      {
        questionAr: "فريق Microsoft وExcel وDAX قوي وبيانات شركة. ترجيح أولي؟",
        questionEn:
          "Strong Microsoft, Excel, DAX team and company data. Initial favour?",
        optionsAr: [
          "أداة موضة بلا تجربة",
          "Power BI بتجربة إثبات معايير",
          "جدول يدوي دائمًا",
          "لا حوكمة",
        ],
        optionsEn: [
          "Fashion tool without trial",
          "Power BI with criteria proof trial",
          "Always manual spreadsheet",
          "No governance",
        ],
        answer: 1,
        explanationAr: "سياق ومهارات يرجحان ويختبران.",
        explanationEn: "Context and skills favour and are tested.",
      },
    ],
  },
  {
    slug: "bi-governance-cost-adoption-value",
    titleAr:
      "حوكمة BI وكلفته وتبنيه (Governance & Adoption): قيمة تقاس بقرارات لا لوحات",
    titleEn:
      "BI governance, cost, and adoption: value measured by decisions, not dashboards",
    summaryAr:
      "نموذج تشغيل BI بأدوار واعتماد، كلفة منصة ولوحات ميتة، تبني وتدريب ودعم، وقياس قيمة بقرارات ووقت موفر.",
    summaryEn:
      "BI operating model with roles and certification, platform cost and dead dashboards, adoption, training, and support, and measuring value by decisions and time saved.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-adoption-roadmap-governance",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «مقارنة أدوات BI واختيارها (Power BI & Tableau & Looker): قرار بمعايير لا انطباع». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 20 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Comparing BI tools: Power BI, Tableau, and Looker by criteria, not impression”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 20 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "بناء نموذج تشغيل بأدوار واعتماد ومساحات.",
      "حساب كلفة منصة ولوحات وبيانات بلا قيمة.",
      "خطة تبني بتدريب وأبطال ودعم وملاحظات.",
      "قياس قيمة بقرارات ووقت موفر وأخطاء أقل.",
      "تقاعد لوحات ميتة ومقاييس متقاعدة بأمان.",
    ],
    objectivesEn: [
      "Build operating model with roles, certification, and workspaces.",
      "Compute platform, dashboard, and data cost without value.",
      "Adoption plan with training, champions, support, and feedback.",
      "Measure value by decisions, time saved, and fewer errors.",
      "Retire dead dashboards and deprecated metrics safely.",
    ],
    explanationAr: [
      "نموذج تشغيل BI يحدد من يبني مصدرًا ونموذجًا ولوحة، ومن يعتمد، ومن يدعم، ومساحات رسمية وتجريبية. بلا نموذج تتراكم نسخ وصلاحيات وكلفة بلا مالك.",
      "كلفة BI تراخيص وحساب تخزين وتحديث وبناء وصيانة ودعم وتدريب. لوحة ميتة لا تفتح تستهلك تحديثًا ومراجعة وصلاحيات؛ تقاعدها يوفر مالًا وانتباهًا.",
      "تبني (Adoption) استخدام فعلي بثقة ومهارة: تدريب بمهمات عمل حقيقية، وأبطال فرق (Champions) يساعدون زملاء، ودعم سريع، وملاحظات تحسن مقاييس ولوحات. إطلاق بلا تبني رف رقمي.",
      "قيمة BI قرارات أسرع وأصح ووقت تقارير موفر وأخطاء أرقام أقل ومخزون وهامش محسن. قياس قيمة بعدد لوحات ومنتجين يضخم نشاطًا لا أثرًا.",
    ],
    explanationEn: [
      "BI operating model defines who builds source, model, and dashboard, who certifies, who supports, and official versus experimental workspaces. Without it, copies, permissions, and cost accumulate ownerless.",
      "BI cost is licences, compute, storage, refresh, building, maintenance, support, and training. A dead unopened dashboard consumes refresh, review, and permissions; retiring it saves money and attention.",
      "Adoption is actual confident skilled use: training on real work tasks, team champions helping peers, fast support, and feedback improving metrics and dashboards. Launch without adoption is a digital shelf.",
      "BI value is faster, sounder decisions, saved reporting time, fewer number errors, and improved inventory and margin. Measuring value by dashboard and producer count inflates activity, not impact.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "لوحات كثيرة وقليل منها يستخدم شهريًا: قيمة بلا استخدام.",
            "شرح الأسطر بالترتيب: (1) مئة وعشرون لوحة منشورة بمنصة. (2) خمس وأربعون فقط تستخدم شهريًا. (3) نسبة استخدام 38% تقريبًا. (4) خمس وسبعون لوحة مرشحة مراجعة أو تقاعد.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Many dashboards, few used monthly: value without use.",
            "Line by line: (1) One hundred twenty published dashboards on platform. (2) Only forty-five used monthly. (3) Use ratio about 38%. (4) Seventy-five dashboards candidate for review or retirement.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "dashboards = 120\nused_monthly = 45\nprint(round(used_monthly / dashboards * 100))\nprint(dashboards - used_monthly)",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "38\n75",
        },
      },
      {
        title: {
          ar: "تقاعد لوحات ومقاييس بأمان",
          en: "Retiring dashboards and metrics safely",
        },
        paragraphs: {
          ar: [
            "لوحة بلا مشاهدة تسعين يومًا وبلا مالك تنذر مالكًا مقترحًا وتراجع اعتمادًا قانونيًا أو موسميًا قبل حذف. تقاعد بإشعار وأرشيف تعريف وروابط بديلة.",
            "مقياس متقاعد يوسم ويمنع استعمالًا جديدًا ويبقى تاريخيًا بتعريفه. حذف صامت يكسر تقارير تاريخية وذاكرة قرار.",
          ],
          en: [
            "Dashboard with no views in ninety days and no owner notifies proposed owner and checks legal or seasonal dependence before deletion. Retire with notice, definition archive, and alternative links.",
            "Deprecated metric is labelled, blocked for new use, and kept historically with its definition. Silent deletion breaks historical reports and decision memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'views_90d = {"exec_sales": 900, "old_promo": 0, "seasonal_report": 2}\nprint([name for name, views in views_90d.items() if views == 0])',
          explanation: {
            ar: "لوحات بلا مشاهدة تسعين يومًا مرشحة تقاعد.",
            en: "Dashboards with zero views in ninety days, retirement candidates.",
          },
          expectedOutput: "['old_promo']",
        },
      },
      {
        title: {
          ar: "قيمة بقرارات ووقت موفر",
          en: "Value by decisions and time saved",
        },
        paragraphs: {
          ar: [
            "تقرير يدوي أسبوعي أربع ساعات أصبح تحديثًا آليًا عشر دقائق: وقت موفر يقاس بمالك ومهمة. قرار مخزون تجنب نفادًا يقدر بهامش محفوظ موثق افتراض.",
            "سجل قرارات تستند للوحات بمالك ونتيجة مراجعة؛ قيمة BI تظهر بسجل قرار لا بعدد رسوم منشورة.",
          ],
          en: [
            "Weekly manual report taking four hours became ten-minute automated refresh: time saved measured by owner and task. Inventory decision avoiding stockout is valued by documented preserved-margin assumption.",
            "Log decisions based on dashboards with owner and review outcome; BI value appears in decision log, not published-chart count.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "manual_hours, automated_hours, weeks = 4, 0.2, 52\nprint(round((manual_hours - automated_hours) * weeks, 1))",
          explanation: {
            ar: "ساعات سنوية موفرة بأتمتة تقرير أسبوعي.",
            en: "Annual hours saved automating weekly report.",
          },
          expectedOutput: "197.6",
        },
        table: {
          title: {
            ar: "قرار: حوكمة وتبني",
            en: "Decision: governance and adoption",
          },
          headers: {
            ar: ["العرض", "الإجراء", "لماذا"],
            en: ["Symptom", "Action", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نسخ لوحات متصادمة",
                "اعتماد رسمي ومساحات تجريبية",
                "ثقة وتمييز واضح",
              ],
              cellsEn: [
                "Colliding dashboard copies",
                "Official certification and experimental workspaces",
                "Trust and clear distinction",
              ],
            },
            {
              cellsAr: [
                "لوحات ميتة كثيرة",
                "مراجعة استخدام وتقاعد بإشعار",
                "كلفة وانتباه موفران",
              ],
              cellsEn: [
                "Many dead dashboards",
                "Use review and retirement with notice",
                "Saved cost and attention",
              ],
            },
            {
              cellsAr: [
                "مستخدمون لا يثقون أرقامًا",
                "تعريفات واختبارات وتدريب مهمات",
                "ثقة ومهارة معًا",
              ],
              cellsEn: [
                "Users distrust numbers",
                "Definitions, tests, task training",
                "Trust and skill together",
              ],
            },
            {
              cellsAr: [
                "قيمة تدعى بعدد لوحات",
                "سجل قرارات ووقت موفر",
                "أثر لا نشاط",
              ],
              cellsEn: [
                "Value claimed by dashboard count",
                "Decision log and time saved",
                "Impact, not activity",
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
          ar: "قيمة بعدد لوحات منشورة",
          en: "Value by published dashboard count",
        },
        body: {
          ar: "نشاط يضخم وأثر قرار غائب.",
          en: "Activity inflated, decision impact absent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حذف لوحة موسمية بلا مراجعة",
          en: "Deleting seasonal dashboard without review",
        },
        body: {
          ar: "استخدام سنوي مهم يختفي بصمت.",
          en: "Important annual use vanishes silently.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إطلاق بلا تدريب ودعم",
          en: "Launch without training and support",
        },
        body: {
          ar: "رف رقمي وملفات ظل تعود.",
          en: "Digital shelf and shadow files return.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نسبة استخدام",
          en: "Exercise 1: use ratio",
        },
        prompt: {
          ar: "لوحات 80 مستخدم منها 60 شهريًا: نسبة استخدام؟",
          en: "80 dashboards, 60 used monthly: use ratio?",
        },
        requirements: {
          ar: ["مستخدم على كل."],
          en: ["Used over total."],
        },
        hint: {
          ar: "60 على 80.",
          en: "60 over 80.",
        },
        solution: {
          language: "python",
          code: "print(round(60 / 80 * 100))",
          explanation: {
            ar: "استخدام 75%.",
            en: "75% use.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: وقت موفر",
          en: "Exercise 2: time saved",
        },
        prompt: {
          ar: "تقرير يدوي 3 ساعات أسبوعيًا أصبح 0.5: موفر سنوي؟",
          en: "Manual report 3 hours weekly became 0.5: annual saving?",
        },
        requirements: {
          ar: ["فرق في 52."],
          en: ["Difference times 52."],
        },
        hint: {
          ar: "2.5 في 52.",
          en: "2.5 times 52.",
        },
        solution: {
          language: "python",
          code: "print((3 - 0.5) * 52)",
          explanation: {
            ar: "130 ساعة سنويًا.",
            en: "130 hours yearly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نموذج تشغيل بأدوار واعتماد ومساحات.",
      "كلفة كلية ولوحات ميتة تراجع وتتقاعد.",
      "تبني بتدريب مهمات وأبطال ودعم وملاحظات.",
      "قيمة بقرارات ووقت موفر وأخطاء أقل.",
      "تقاعد بإشعار وأرشيف لا حذف صامت.",
    ],
    takeawaysEn: [
      "Operating model with roles, certification, and workspaces.",
      "Total cost and dead dashboards reviewed and retired.",
      "Adoption by task training, champions, support, feedback.",
      "Value by decisions, time saved, and fewer errors.",
      "Retirement with notice and archive, not silent deletion.",
    ],
    glossary: [
      {
        term: "Operating model",
        termAr: "نموذج تشغيل",
        definition: {
          ar: "أدوار واعتماد ومساحات ودعم BI معلنة.",
          en: "Declared BI roles, certification, workspaces, and support.",
        },
      },
      {
        term: "Adoption",
        termAr: "تبني",
        definition: {
          ar: "استخدام فعلي واثق ماهر بنظام.",
          en: "Actual confident skilled system use.",
        },
      },
      {
        term: "Champion",
        termAr: "بطل فريق",
        definition: {
          ar: "مستخدم ماهر يساعد زملاءه وينقل ملاحظات.",
          en: "Skilled user helping peers and carrying feedback.",
        },
      },
      {
        term: "Dead dashboard",
        termAr: "لوحة ميتة",
        definition: {
          ar: "لوحة بلا استخدام أو قرار يستهلك كلفة.",
          en: "Dashboard with no use or decision consuming cost.",
        },
      },
      {
        term: "Deprecated metric",
        termAr: "مقياس متقاعد",
        definition: {
          ar: "مقياس موسوم ممنوع جديدًا ومحفوظ تاريخيًا.",
          en: "Labelled metric blocked for new use, kept historically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — dashboard use ratio\ndashboards = 120\nused_monthly = 45\nprint(round(used_monthly / dashboards * 100))\nprint(dashboards - used_monthly)",
    quiz: [
      {
        questionAr: "قيمة BI تعرض بعدد لوحات منشورة فقط. قياس أصح؟",
        questionEn:
          "BI value shown by published dashboard count only. Sounder measure?",
        optionsAr: [
          "لوحات أكثر",
          "منتجون أكثر",
          "رسوم أجمل",
          "قرارات ووقت موفر وأخطاء أقل",
        ],
        optionsEn: [
          "More dashboards",
          "More producers",
          "Prettier charts",
          "Decisions, time saved, and fewer errors",
        ],
        answer: 3,
        explanationAr: "أثر لا نشاط.",
        explanationEn: "Impact, not activity.",
      },
      {
        questionAr: "لوحة موسمية سنوية بلا مشاهدة تسعين يومًا تحذف فورًا. خطر؟",
        questionEn:
          "Annual seasonal dashboard with no views in ninety days deleted immediately. Risk?",
        optionsAr: [
          "استخدام سنوي مهم يفقد بلا مراجعة",
          "توفير مؤكد",
          "اعتماد رسمي",
          "تبني عالٍ",
        ],
        optionsEn: [
          "Important annual use lost without review",
          "Certain saving",
          "Official certification",
          "High adoption",
        ],
        answer: 0,
        explanationAr: "تقاعد يراجع موسمية ومالكًا.",
        explanationEn: "Retirement reviews seasonality and owner.",
      },
      {
        questionAr: "إطلاق منصة بلا تدريب فعاد مستخدمون لملفات ظل. نقص تبني؟",
        questionEn:
          "Platform launched without training; users returned to shadow files. Adoption gap?",
        optionsAr: [
          "لوحات أكثر",
          "تدريب مهمات وأبطال ودعم وملاحظات",
          "منع أشد فقط",
          "ألوان جديدة",
        ],
        optionsEn: [
          "More dashboards",
          "Task training, champions, support, and feedback",
          "Stricter blocking only",
          "New colours",
        ],
        answer: 1,
        explanationAr: "ثقة ومهارة تصنعان استخدامًا.",
        explanationEn: "Trust and skill create use.",
      },
      {
        questionAr: "مقياس متقاعد حذف صامتًا فانكسر تقرير تاريخي. علاج؟",
        questionEn:
          "Deprecated metric silently deleted, historical report broke. Remedy?",
        optionsAr: [
          "حذف تاريخ كله",
          "نسخة محلية",
          "وسم ومنع جديد وأرشيف تعريف تاريخي",
          "عنوان جديد",
        ],
        optionsEn: [
          "Delete all history",
          "Local copy",
          "Label, block new use, archive historical definition",
          "New title",
        ],
        answer: 2,
        explanationAr: "تقاعد محكوم لا محو.",
        explanationEn: "Governed retirement, not erasure.",
      },
    ],
  },
  {
    slug: "business-intelligence-capstone-executive-dashboard",
    titleAr:
      "المشروع الختامي ذكاء الأعمال (Capstone): لوحة تنفيذية معتمدة من مصدر إلى قرار",
    titleEn:
      "Business intelligence capstone: a certified executive dashboard from source to decision",
    summaryAr:
      "مشروع متكامل بسلم تقييم 100: سؤال ومصدر ونموذج نجمي ومقاييس ولوحة وأمن وجودة وعرض قرار وتبني.",
    summaryEn:
      "Integrated project with 100-point rubric: question, source, star model, measures, dashboard, security, quality, decision presentation, and adoption.",
    duration: "180 دقيقة",
    source: "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «حوكمة BI وكلفته وتبنيه (Governance & Adoption): قيمة تقاس بقرارات لا لوحات». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 21 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “BI governance, cost, and adoption: value measured by decisions, not dashboards”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 21 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "صياغة سؤال إدارة ومؤشرات ومالك قرار.",
      "بناء نموذج نجمي ومقاييس معتمدة بتعريفات.",
      "لوحة هرمية بمرشحات وأمن صفوف واختبار مستخدم.",
      "جودة وتسوية ونسب وحداثة معلنة.",
      "عرض قرار وخطة تبني ومتابعة قيمة.",
    ],
    objectivesEn: [
      "Frame management question, indicators, and decision owner.",
      "Build star model and certified measures with definitions.",
      "Hierarchical dashboard with filters, row security, and user test.",
      "Quality, reconciliation, lineage, and declared freshness.",
      "Decision presentation with adoption and value follow-up plan.",
    ],
    explanationAr: [
      "مشروع BI ختامي منتج إدارة كامل: سؤال قرار لشركة أو متجر، ومصدر موثق، ونموذج نجمي، ومقاييس معتمدة، ولوحة هرمية آمنة، وعرض توصية وخطة تبني. صغير مكتمل موثوق أقوى من منصة ضخمة فوضوية.",
      "سلم تقييم 100: سؤال ومؤشرات 15، مصدر وجودة وتسوية 20، نموذج نجمي ومقاييس 25، لوحة وتصميم واختبار مستخدم 20، أمن وحوكمة وحداثة 10، عرض قرار وتبني وقيمة 10.",
      "اختر نطاقًا يكمل: مبيعات وهامش بمدينة، أو مخزون ونفاد، أو قمع تسويق واحتفاظ. بيانات تعليمية آمنة أو مجهولة، ولا أسرار عملاء بمشروع محفظة عام.",
      "محفظة BI تعرض قرارًا وثقة: عنوان رسالة، وبطاقات هدف، ورسم دليل، وتعريفات مقاييس، وتسوية مصدر، وأمن صفوف مختبر، وخطة تبني ومتابعة قيمة.",
    ],
    explanationEn: [
      "BI capstone is a complete management product: decision question for a company or store, documented source, star model, certified measures, secure hierarchical dashboard, recommendation presentation, and adoption plan. Small complete and trusted beats huge chaotic platform.",
      "Rubric 100: question and indicators 15, source, quality, and reconciliation 20, star model and measures 25, dashboard, design, and user test 20, security, governance, and freshness 10, decision presentation, adoption, and value 10.",
      "Choose completable scope: sales and margin by city, inventory and stockout, or marketing funnel and retention. Safe learning or anonymised data; no customer secrets in a public portfolio project.",
      "BI portfolio shows decision and trust: message title, target cards, evidence chart, metric definitions, source reconciliation, tested row security, and adoption and value follow-up plan.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "سلم تقييم مشروع BI ومجموعه وأثقل بند نموذج ومقاييس.",
            "شرح الأسطر بالترتيب: (1) قاموس بنود تقييم ونقاط مشروع ختامي. (2) مجموع نقاط مئة كاملة. (3) أثقل بند نموذج نجمي ومقاييس معتمدة.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "BI project rubric, total, and heaviest model-and-measures item.",
            "Line by line: (1) Dict of capstone rubric items and points. (2) Points total a full hundred. (3) Heaviest item is star model and certified measures.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rubric = {"question": 15, "source_quality": 20, "model_measures": 25, "dashboard": 20, "security": 10, "decision_adoption": 10}\nprint(sum(rubric.values()))\nprint(max(rubric, key=rubric.get))',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "100\nmodel_measures",
        },
      },
      {
        title: {
          ar: "خطة تنفيذ وفحوص ثقة",
          en: "Execution plan and trust checks",
        },
        paragraphs: {
          ar: [
            "مراحل: (1) سؤال ومالك ومؤشرات، (2) مصدر وبطاقة وجودة، (3) تنظيف موثق وتسوية، (4) نموذج نجمي وحبيبية وبعد تاريخ، (5) مقاييس معتمدة وسياق تصفية، (6) لوحة هرمية وأمن صفوف، (7) اختبار مستخدم وعرض وتبني.",
            "فحوص: إجمالي لوحة يساوي مصدرًا، ومفتاح بعد فريد، ومرشح نشط معلن، وأمن مختبر كمستخدم، وحداثة بشارة، ومهمة مستخدم بثلاثين ثانية.",
          ],
          en: [
            "Stages: (1) question, owner, indicators, (2) source card and quality, (3) documented cleaning and reconciliation, (4) star model, grain, date dimension, (5) certified measures and filter context, (6) hierarchical dashboard and row security, (7) user test, presentation, adoption.",
            "Checks: dashboard total equals source, dimension key unique, active filter declared, security tested as user, freshness badge, user task in thirty seconds.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stages = ["question", "source", "clean", "model", "measures", "dashboard", "present"]\nfor i, stage in enumerate(stages, 1):\n    print(i, stage)',
          explanation: {
            ar: "مراحل مشروع BI مرقمة للتنفيذ.",
            en: "Numbered BI project stages for execution.",
          },
          expectedOutput:
            "1 question\n2 source\n3 clean\n4 model\n5 measures\n6 dashboard\n7 present",
        },
      },
      {
        title: {
          ar: "عرض محفظة وتبني وقيمة",
          en: "Portfolio presentation, adoption, and value",
        },
        paragraphs: {
          ar: [
            "اعرض توصية وأثرًا ودليلًا وحدودًا وطلب قرار، ثم ملحق تعريفات وتسوية ونسب وأمن. لقطة لوحة ببيانات آمنة ورابط أو ملف قابل فتح بلا أسرار.",
            "خطة تبني: مستخدمون مستهدفون وتدريب مهمة وبطل فريق ودعم ومراجعة استخدام وقرارات بعد شهر. مشروع بلا مستخدم حقيقي تمرين لا منتج إدارة.",
          ],
          en: [
            "Present recommendation, effect, evidence, limits, and decision ask, then appendix of definitions, reconciliation, lineage, and security. Dashboard screenshot with safe data and openable link or file without secrets.",
            "Adoption plan: target users, task training, team champion, support, and review of use and decisions after a month. Project without real user is an exercise, not a management product.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Portfolio: message title | target cards | evidence chart\nTrust appendix: definitions | reconciliation | lineage | RLS test\nAdoption: training + champion + 30-day decision review",
          explanation: {
            ar: "محفظة BI بقرار وثقة وتبني.",
            en: "BI portfolio with decision, trust, and adoption.",
          },
          expectedOutput: "Complete executive product, not chart collection",
        },
        table: {
          title: {
            ar: "سلم تقييم 100 نقطة",
            en: "100-point rubric",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل إنجاز"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["سؤال ومؤشرات ومالك", "15", "قرار وهدف وفترة مقارنة"],
              cellsEn: [
                "Question, indicators, owner",
                "15",
                "Decision, target, comparison period",
              ],
            },
            {
              cellsAr: [
                "مصدر وجودة وتسوية",
                "20",
                "بطاقة مصدر واختبارات وإجمالي مصدر",
              ],
              cellsEn: [
                "Source, quality, reconciliation",
                "20",
                "Source card, tests, source total",
              ],
            },
            {
              cellsAr: [
                "نموذج نجمي ومقاييس",
                "25",
                "حبيبية وبعد تاريخ وتعريفات معتمدة",
              ],
              cellsEn: [
                "Star model and measures",
                "25",
                "Grain, date dimension, certified definitions",
              ],
            },
            {
              cellsAr: [
                "لوحة وتصميم واختبار مستخدم",
                "20",
                "هرمية ومرشح معلن ومهمة 30 ثانية",
              ],
              cellsEn: [
                "Dashboard, design, user test",
                "20",
                "Hierarchy, declared filter, 30-second task",
              ],
            },
            {
              cellsAr: [
                "أمن وحوكمة وحداثة",
                "10",
                "أمن صفوف مختبر وشارة تحديث",
              ],
              cellsEn: [
                "Security, governance, freshness",
                "10",
                "Tested row security, refresh badge",
              ],
            },
            {
              cellsAr: [
                "عرض قرار وتبني وقيمة",
                "10",
                "توصية وخطة استخدام ومتابعة",
              ],
              cellsEn: [
                "Decision presentation, adoption, value",
                "10",
                "Recommendation, use plan, follow-up",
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
          ar: "لوحة جميلة بلا تسوية مصدر",
          en: "Beautiful dashboard without source reconciliation",
        },
        body: {
          ar: "رقم لا يثق به مدقق ينهار باجتماع.",
          en: "Number no auditor trusts collapses in meeting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أسرار عملاء بمحفظة عامة",
          en: "Customer secrets in public portfolio",
        },
        body: {
          ar: "بيانات آمنة أو مجهولة فقط للعرض.",
          en: "Safe or anonymised data only for showcase.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مشروع بلا مستخدم وتبني",
          en: "Project without user and adoption",
        },
        body: {
          ar: "تمرين رسوم لا منتج إدارة.",
          en: "Chart exercise, not management product.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نطاق مشروع",
          en: "Exercise 1: project scope",
        },
        prompt: {
          ar: "اختر مشروع BI يكمل أسبوعًا بسؤال إدارة ومؤشرين ومالك.",
          en: "Choose one-week BI project with management question, two indicators, owner.",
        },
        requirements: {
          ar: ["سؤال ومؤشران ومالك."],
          en: ["Question, two indicators, owner."],
        },
        hint: {
          ar: "مبيعات وهامش بمدينة.",
          en: "Sales and margin by city.",
        },
        solution: {
          language: "text",
          code: "السؤال: أي مدينة تحتاج دعم مبيعات؟ المؤشران: مبيعات مقابل هدف وهامش بعد مرتجعات. المالك: نائب المبيعات.",
          explanation: {
            ar: "نطاق قابل إكمال وقرار.",
            en: "Completable decision scope.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فحص ثقة",
          en: "Exercise 2: trust check",
        },
        prompt: {
          ar: "إجمالي لوحة 360 ومصدر 360 ومرشح مدينة نشط معلن: حكم ثقة؟",
          en: "Dashboard total 360, source 360, active city filter declared: trust verdict?",
        },
        requirements: {
          ar: ["تسوية وسياق معلن."],
          en: ["Reconciliation and declared context."],
        },
        hint: {
          ar: "رقم مسوّى بسياق واضح.",
          en: "Reconciled number with clear context.",
        },
        solution: {
          language: "text",
          code: "ثقة عالية بهذا الرقم: مسوّى بمصدر وسياق مرشحه معلن لقارئ.",
          explanation: {
            ar: "تسوية وسياق شرطا ثقة.",
            en: "Reconciliation and context are trust conditions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع صغير موثوق أقوى من منصة فوضوية.",
      "سلم 100 يثقل نموذجًا ومقاييس وجودة.",
      "تسوية وأمن مختبر وحداثة شروط ثقة.",
      "لوحة تختبر بمهمة مستخدم لا ذوق مصمم.",
      "محفظة تعرض قرارًا وتبنيًا وقيمة متابعة.",
    ],
    takeawaysEn: [
      "Small trusted project beats chaotic platform.",
      "Rubric 100 weights model, measures, and quality.",
      "Reconciliation, tested security, and freshness are trust conditions.",
      "Dashboard tested by user task, not designer taste.",
      "Portfolio shows decision, adoption, and follow-up value.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "مشروع ختامي",
        definition: {
          ar: "منتج متكامل يجمع مهارات كورس بقرار.",
          en: "Integrated product combining course skills in a decision.",
        },
      },
      {
        term: "Certified dashboard",
        termAr: "لوحة معتمدة",
        definition: {
          ar: "لوحة مختبرة بمالك وتعريفات وتحديث معلن.",
          en: "Tested dashboard with owner, definitions, declared refresh.",
        },
      },
      {
        term: "Reconciliation",
        termAr: "تسوية",
        definition: {
          ar: "مطابقة إجمالي لوحة بمصدر بنفس تعريف.",
          en: "Matching dashboard total to source under same definition.",
        },
      },
      {
        term: "Adoption plan",
        termAr: "خطة تبني",
        definition: {
          ar: "تدريب ودعم وبطل ومراجعة استخدام وقرارات.",
          en: "Training, support, champion, and use-and-decision review.",
        },
      },
      {
        term: "Portfolio",
        termAr: "محفظة أعمال",
        definition: {
          ar: "عرض قرار وثقة ومهارات لصاحب عمل.",
          en: "Showcase of decision, trust, and skills for employers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — BI capstone rubric\nrubric = {"question": 15, "source_quality": 20, "model_measures": 25, "dashboard": 20, "security": 10, "decision_adoption": 10}\nprint(sum(rubric.values()))\nprint(max(rubric, key=rubric.get))',
    quiz: [
      {
        questionAr: "لوحة جميلة إجماليها يختلف عن مصدر بلا تفسير. تقييم مشروع؟",
        questionEn:
          "Beautiful dashboard total differs from source unexplained. Project assessment?",
        optionsAr: [
          "ضعيف ثقة حتى تسوية وتفسير",
          "ممتاز لجمال",
          "يكفي تصميم",
          "أمن قوي",
        ],
        optionsEn: [
          "Weak trust until reconciliation and explanation",
          "Excellent for beauty",
          "Design suffices",
          "Strong security",
        ],
        answer: 0,
        explanationAr: "تسوية شرط ثقة رقم.",
        explanationEn: "Reconciliation is number-trust condition.",
      },
      {
        questionAr: "أثقل بند بسلم مشروع BI؟",
        questionEn: "Heaviest BI project rubric item?",
        optionsAr: [
          "عرض 10",
          "نموذج نجمي ومقاييس معتمدة 25",
          "أمن 10",
          "سؤال 15",
        ],
        optionsEn: [
          "Presentation 10",
          "Star model and certified measures 25",
          "Security 10",
          "Question 15",
        ],
        answer: 1,
        explanationAr: "قلب BI نموذج ومقاييس موثوقة.",
        explanationEn: "BI core is trusted model and measures.",
      },
      {
        questionAr: "محفظة عامة ببيانات عملاء حقيقية وأسرار. حكم؟",
        questionEn:
          "Public portfolio with real customer data and secrets. Verdict?",
        optionsAr: [
          "مقبول لإبهار",
          "أسرع توظيف",
          "ممنوع؛ بيانات آمنة أو مجهولة فقط",
          "لا خطر",
        ],
        optionsEn: [
          "Acceptable to impress",
          "Faster hiring",
          "Forbidden; safe or anonymised data only",
          "No risk",
        ],
        answer: 2,
        explanationAr: "خصوصية قبل عرض مهارة.",
        explanationEn: "Privacy before skill showcase.",
      },
      {
        questionAr: "مشروع لوحات كثيرة بلا مستخدم أو قرار. قيمة؟",
        questionEn: "Many-dashboard project with no user or decision. Value?",
        optionsAr: [
          "تبني عالٍ",
          "حوكمة قوية",
          "قيمة مثبتة",
          "تمرين رسوم لا منتج إدارة",
        ],
        optionsEn: [
          "High adoption",
          "Strong governance",
          "Proven value",
          "Chart exercise, not management product",
        ],
        answer: 3,
        explanationAr: "مستخدم وقرار يصنعان قيمة.",
        explanationEn: "User and decision create value.",
      },
    ],
  },
];
