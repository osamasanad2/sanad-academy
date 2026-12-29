import { lesson, type Pair } from "@/data/courses/data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const dataAnalysisUnit3Part1Lessons: CourseLesson[] = [
  lesson({
    slug: "segmentation-cohorts-funnels",
    title: p(
      "التقسيم (Segmentation) والأفواج (Cohorts) والقمع (Funnel): RFM واحتفاظ (Retention) وتحويل مرحلي (Stage Conversion)",
      "Segmentation, cohorts, and funnels: RFM, retention, and stage conversion",
    ),
    summary: p(
      "المتوسط العام يخفي من يصنع القيمة وأين يتسرب العملاء. نقسّم العملاء بـRFM، ونتتبع أفواج التسجيل واحتفاظها شهرًا بعد شهر، ونقيس قمع الشراء مرحلة مرحلة لنحدد أكبر تسرب يستحق الإصلاح أولًا.",
      "The overall average hides who creates value and where customers leak. We segment customers with RFM, track signup cohorts and their retention month by month, and measure the purchase funnel stage by stage to find the biggest leak worth fixing first.",
    ),
    duration: "70 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/groupby.html",
    prerequisites: [
      p(
        "الوحدتان السابقتان: تجميع واستكشاف وتصور.",
        "Previous units: grouping, exploration, visualization.",
      ),
      p(
        "مفهوم معدل التحويل من الدرس الأول.",
        "Conversion rate from lesson one.",
      ),
    ],
    objectives: [
      p(
        "بناء تقسيم RFM: حداثة وتكرار وقيمة نقدية.",
        "Build RFM segmentation: recency, frequency, monetary value.",
      ),
      p(
        "بناء جدول احتفاظ أفواج بمقام ثابت لكل فوج.",
        "Build a cohort retention table with a fixed denominator per cohort.",
      ),
      p(
        "قياس قمع شراء وتحويل كل مرحلة والتسرب الأكبر.",
        "Measure a purchase funnel, each stage conversion, and the biggest leak.",
      ),
      p(
        "تجنب انحياز البقاء في تحليل العملاء الحاليين فقط.",
        "Avoid survivorship bias from analysing only current customers.",
      ),
      p(
        "تحويل تقسيم إلى إجراء مختلف لكل شريحة.",
        "Turn segmentation into a different action per segment.",
      ),
    ],
    explanation: [
      p(
        "RFM يلخص قيمة العميل في ثلاثة أرقام: الحداثة (Recency) أيام منذ آخر شراء، والتكرار (Frequency) عدد الطلبات، والقيمة (Monetary) مجموع الإنفاق. تُرتّب كلٌّ منها شرائح، فيظهر «أبطال» حديثون متكررون كبار، و«نائمون» كانوا كبارًا وانقطعوا، و«جدد» يحتاجون رعاية. قيمة التقسيم في اختلاف الإجراء: مكافأة بطل غير استرجاع نائم غير ترحيب جديد، ورسالة واحدة للجميع إهدار.",
        "RFM summarises customer value in three numbers: recency, days since last purchase; frequency, order count; monetary, total spend. Each is ranked into bands, revealing recent frequent big 'champions', once-big now-silent 'sleepers', and 'new' customers needing care. Segmentation's value is differing action: rewarding a champion differs from winning back a sleeper or welcoming a newcomer; one message to all is waste.",
      ),
      p(
        "الفوج (Cohort) مجموعة بدأت معًا: مسجلو يناير مثلًا، ويُتتبع احتفاظهم في فبراير ومارس كنسبة من حجم الفوج الأصلي الثابت مقامًا. جدول الأفواج يفصل أثر جودة الاكتساب عن نمو الحجم: فوج جديد أكبر لكن احتفاظه أضعف يعني اكتسابًا أرخص وأردأ، وهو ما يخفيه إجمالي المستخدمين النشطين المتنامي.",
        "A cohort is a group that started together—January signups, say—whose retention is tracked in February and March as a share of the cohort's fixed original size as denominator. The cohort table separates acquisition quality from volume growth: a bigger new cohort with weaker retention means cheaper, poorer acquisition, which growing total active users hides.",
      ),
      p(
        "القمع (Funnel) مراحل متتابعة: زيارة، مشاهدة منتج، إضافة سلة، بدء دفع، شراء. تحويل كل مرحلة نسبة من سابقتها، والتسرب الأكبر مطلقًا ونسبيًا يحدد أولوية الإصلاح. وانتبه لانحياز البقاء (Survivorship Bias): تحليل العملاء الحاليين فقط يخفي من غادروا وأسبابهم، فتتعلم من الناجين وحدهم درسًا ناقصًا.",
        "The funnel is sequential stages: visit, product view, add to cart, checkout start, purchase. Each stage's conversion is a share of the previous, and the biggest leak in absolute and relative terms sets the fixing priority. Beware survivorship bias: analysing only current customers hides those who left and why, so you learn an incomplete lesson from survivors alone.",
      ),
    ],
    sections: [
      {
        title: p("RFM من جدول طلبات", "RFM from an orders table"),
        paragraphs: [
          p(
            "لكل عميل: آخر تاريخ شراء يحوّل حداثة أيامًا من تاريخ مرجعي معلن، وعدد طلبات مدفوعة تكرارًا، ومجموع إيراد قيمة. ثم شرائح بحدود عمل واضحة لا حدود إحصائية غامضة، فيفهم فريق التسويق من هو البطل ومن النائم.",
            "Per customer: last purchase date becomes recency in days from a declared reference date, paid order count is frequency, revenue sum is monetary. Then bands with clear business thresholds, not cryptic statistical ones, so marketing understands who is champion and who is sleeper.",
          ),
          p(
            "التاريخ المرجعي جزء من التعريف: RFM محسوب اليوم يختلف عن الشهر الماضي، فاذكره في كل تقرير حتى لا تقارن شرائح من زمنين.",
            "The reference date is part of the definition: RFM computed today differs from last month, so state it in every report lest you compare segments from two times.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

orders = pd.DataFrame({
    "customer_id": [1, 1, 1, 2, 3, 3],
    "order_date": pd.to_datetime(
        ["2026-11-20", "2026-11-25", "2026-11-28",
         "2026-08-10", "2026-11-27", "2026-11-29"]),
    "revenue": [200.0, 250.0, 300.0, 900.0, 80.0, 90.0],
})
ref = pd.Timestamp("2026-11-30")
rfm = orders.groupby("customer_id").agg(
    last=("order_date", "max"),
    frequency=("order_date", "size"),
    monetary=("revenue", "sum"),
)
rfm["recency_days"] = (ref - rfm["last"]).dt.days
print(rfm[["recency_days", "frequency", "monetary"]].to_dict("index"))`,
          explanation: p(
            "عميل 1 بطل حديث متكرر، وعميل 2 كبير نائم منذ 112 يومًا.",
            "Customer 1 is a recent frequent champion; customer 2 is big but asleep for 112 days.",
          ),
          expectedOutput:
            "{1: {'recency_days': 2, 'frequency': 3, 'monetary': 750.0}, 2: {'recency_days': 112, 'frequency': 1, 'monetary': 900.0}, 3: {'recency_days': 1, 'frequency': 2, 'monetary': 170.0}}",
        },
        table: {
          title: p("قرار: إجراء لكل شريحة", "Decision: an action per segment"),
          headers: [
            p("الشريحة", "Segment"),
            p("الملمح", "Profile"),
            p("الإجراء", "Action"),
          ],
          rows: [
            [
              p("أبطال (Champions)", "Champions"),
              p("حديث متكرر كبير", "Recent, frequent, big"),
              p("مكافأة ووصول مبكر", "Reward and early access"),
            ],
            [
              p("نائمون كبار (Sleepers)", "Big sleepers"),
              p("قيمة عالية وحداثة بعيدة", "High value, distant recency"),
              p("حملة استرجاع شخصية", "Personal win-back campaign"),
            ],
            [
              p("جدد (New)", "New"),
              p("أول شراء حديث صغير", "Recent small first purchase"),
              p("ترحيب وشراء ثانٍ", "Welcome and second purchase"),
            ],
            [
              p("معرضون للخطر (At risk)", "At risk"),
              p("تكرار يتباطأ", "Slowing frequency"),
              p("استطلاع سبب وعرض موجه", "Reason survey and targeted offer"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: تقسيم بلا إجراء مختلف",
            "Warning: segmentation with no differing action",
          ),
          body: p(
            "شرائح جميلة تتلقى الرسالة نفسها زخرفة تحليلية؛ قيمة التقسيم في اختلاف المعاملة وقياس أثرها.",
            "Pretty segments receiving the same message are analytical decoration; segmentation's value is differing treatment and measuring its effect.",
          ),
        },
      },
      {
        title: p(
          "قمع شراء وتسربه الأكبر",
          "Purchase funnel and its biggest leak",
        ),
        paragraphs: [
          p(
            "مراحل القمع بعدّ مستخدمين فريدين في كل مرحلة، وتحويل مرحلي نسبة من السابق، وتحويل كلي من البداية. أكبر تسرب عددي قد يختلف عن أكبر تسرب نسبي، والأولوية حيث يجتمع حجم ونسبة وقابلية إصلاح.",
            "Funnel stages count unique users per stage, stage conversion as share of previous, overall conversion from the start. The biggest absolute leak may differ from the biggest relative one; priority lies where volume, rate, and fixability meet.",
          ),
          p(
            "قسّم القمع بقناة أو جهاز قبل الحكم: تسرب دفع على الجوال وحده قد يخفيه متوسط عام سليم، والإصلاح الموجه أرخص من إعادة بناء كاملة.",
            "Split the funnel by channel or device before judging: a mobile-only checkout leak can hide inside a healthy overall average, and a targeted fix is cheaper than a full rebuild.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

funnel = pd.Series({
    "visit": 10000, "product_view": 6000, "add_to_cart": 1800,
    "checkout": 1200, "purchase": 900,
})
stage = (funnel / funnel.shift(1)).round(3)
overall = round(funnel.iloc[-1] / funnel.iloc[0], 3)
print(stage.to_dict())
print("overall", overall)`,
          explanation: p(
            "أكبر تسرب نسبي من مشاهدة منتج إلى سلة: 30% فقط يكملون.",
            "Biggest relative leak is product view to cart: only 30% continue.",
          ),
          expectedOutput:
            "{'visit': nan, 'product_view': 0.6, 'add_to_cart': 0.3, 'checkout': 0.667, 'purchase': 0.75}\noverall 0.09",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: مقام الفوج ثابت أصلي",
            "Tip: cohort denominator is the fixed original",
          ),
          body: p(
            "احتفاظ الفوج نسبة من حجمه يوم بدايته لا من نشطي الشهر السابق، وإلا اختفى التآكل التراكمي.",
            "Cohort retention is a share of its size on day one, not of last month's actives, or cumulative erosion disappears.",
          ),
        },
      },
      {
        title: p("قمع بيدك: أين يتسرب المستخدمون بالضبط؟", "A funnel by hand: exactly where do users leak?"),
        paragraphs: [
          p("القمع يحول رحلة إلى أرقام مرحلية: زار ألف، سجل أربعمئة، أضاف للسلة مئتان، دفع ثمانون. التحويل الكلي ثمانية بالمئة رقم محبط لا يرشد؛ تحويل كل مرحلة يرشد: تسجيل أربعين بالمئة، وسلة خمسون، ودفع أربعون. أكبر تسرب مطلق عند التسجيل، لكن إصلاح دفع السلة قد يكون أرخص وأسرع. في الكود حساب مرحلي بسيط يرتب التسربات. وقارن القمع بشرائح — مصدر زيارة أو جهاز — فتسرب عام قد يكون كارثة شريحة واحدة وسلامة الباقي.", "A funnel turns a journey into stage numbers: a thousand visited, four hundred registered, two hundred added to cart, eighty paid. Overall conversion eight percent is a depressing number that does not guide; each stage's conversion guides: registration forty percent, cart fifty, payment forty. The largest absolute leak is registration, but fixing cart payment may be cheaper and faster. The code's simple stage calculation ranks leaks. Compare the funnel by segments — visit source or device — because a general leak may be one segment's disaster and the rest's health."),
          p("والأفواج (Cohorts) تجيب سؤالًا مختلفًا: مستخدمو شهر معين، كم بقي منهم نشطًا بعد شهر وشهرين؟ متوسط احتفاظ عام يخفي تدهور أفواج جديدة خلف قدامى أوفياء. وRFM يقسم العملاء بحداثة شراء وتكرار وقيمة، فيعزل أبطالًا يستحقون حماية ونائمين يستحقون إيقاظًا. القاعدة الجامعة: كل تقسيم يجب أن ينتهي بفعل مختلف لكل شريحة، وإلا كان تسمية جميلة بلا قرار. شريحة بلا فعل مختلف دمجها مع جارتها أوفر.", "Cohorts answer a different question: users of a given month, how many stayed active after one and two months? A general retention average hides new-cohort deterioration behind loyal old-timers. RFM segments customers by purchase recency, frequency, and value, isolating champions worth protecting and sleepers worth waking. The unifying rule: every segmentation must end in a different action per segment, or it is pretty labeling without decision. A segment with no different action is cheaper merged with its neighbor."),
        ],
        code: {
          language: "python",
          snippet: "stages = [(\"visited\", 1000), (\"registered\", 400),\n          (\"added to cart\", 200), (\"paid\", 80)]\nfor (name, n), (prev_name, prev) in zip(stages[1:], stages):\n    print(f\"{prev_name} -> {name}: {n}/{prev} = {n/prev:.0%}  lost {prev-n}\")\nprint(\"overall:\", f\"{stages[-1][1]/stages[0][1]:.0%}\")",
          explanation: p("تحويل كل مرحلة وعدد المتسربين منها يحددان أين الإصلاح أجدى، بينما التحويل الكلي وحده لا يرشد لأي فعل.", "Each stage's conversion and lost count identify where fixing pays most, while overall conversion alone guides no action."),
          expectedOutput: "visited -> registered: 400/1000 = 40%  lost 600\nregistered -> added to cart: 200/400 = 50%  lost 200\nadded to cart -> paid: 80/200 = 40%  lost 120\noverall: 8%",
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: شريحة بلا فعل تُلغى", "Tip: a segment without action is cancelled"),
          body: p("كل شريحة يجب أن تقابلها معاملة مختلفة؛ وإلا ادمجها ووفر تعقيدًا لا يصنع قرارًا.", "Every segment must correspond to different treatment; otherwise merge it and save complexity that makes no decision."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: حدود شرائح غامضة",
          "Mistake: cryptic segment thresholds",
        ),
        body: p(
          "شرائح إحصائية لا يفهمها فريق العمل لا تتحول إجراء؛ حدود بلغة عمل معلنة.",
          "Statistical bands the business team cannot understand never become action; thresholds in declared business language.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: احتفاظ بمقام متحرك",
          "Mistake: retention with a moving denominator",
        ),
        body: p(
          "نسبة من نشطي الشهر السابق تخفي تآكل الفوج؛ المقام حجم الفوج الأصلي ثابتًا.",
          "Share of last month's actives hides cohort erosion; denominator is the fixed original cohort size.",
        ),
      },
      {
        kind: "security",
        title: p("خطأ: انحياز البقاء", "Mistake: survivorship bias"),
        body: p(
          "دراسة الحاليين فقط تعلّمك من بقي لا لماذا غادر غيرهم؛ شمل المغادرين في التحليل.",
          "Studying only current customers teaches who stayed, not why others left; include the departed.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: جدول احتفاظ فوجين",
          "Exercise: two-cohort retention table",
        ),
        prompt: p(
          "فوج يناير 1000 احتفظ 400 في فبراير و300 في مارس، وفوج فبراير 1500 احتفظ 450 في مارس. قارن الجودة.",
          "January cohort 1,000 retained 400 in February and 300 in March; February cohort 1,500 retained 450 in March. Compare quality.",
        ),
        requirements: [
          p("نسب بمقام أصلي ثابت.", "Shares with fixed original denominator."),
          p(
            "حكم على جودة الاكتساب لا الحجم.",
            "Judge acquisition quality, not volume.",
          ),
        ],
        hint: p(
          "شهر أول احتفاظ لكل فوج هو المقارنة العادلة.",
          "First-month retention per cohort is the fair comparison.",
        ),
        solution: {
          language: "python",
          code: `jan_m1 = 400 / 1000
jan_m2 = 300 / 1000
feb_m1 = 450 / 1500
print(jan_m1, jan_m2, feb_m1)
print("Feb cohort bigger but weaker: 30% vs 40% first-month retention.")`,
          explanation: p(
            "نمو الحجم أخفى تدهور جودة الاكتساب من 40% إلى 30%.",
            "Volume growth hid acquisition quality falling from 40% to 30%.",
          ),
        },
      },
      {
        title: p("تمرين: أولوية إصلاح قمع", "Exercise: funnel fixing priority"),
        prompt: p(
          "قمع: زيارة 20000، منتج 10000، سلة 2500، دفع 2000، شراء 1600. حدد أكبر تسرب نسبي وعددي.",
          "Funnel: visit 20,000, product 10,000, cart 2,500, checkout 2,000, purchase 1,600. Find biggest relative and absolute leaks.",
        ),
        requirements: [
          p(
            "تحويل كل مرحلة من سابقتها.",
            "Each stage conversion from its predecessor.",
          ),
          p(
            "تمييز التسرب النسبي عن العددي.",
            "Distinguish relative from absolute leak.",
          ),
        ],
        hint: p(
          "العددي فرق، والنسبي نسبة إكمال.",
          "Absolute is a difference; relative is completion share.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

funnel = pd.Series({"visit": 20000, "product": 10000, "cart": 2500,
                    "checkout": 2000, "purchase": 1600})
print((funnel / funnel.shift(1)).round(3).to_dict())
print((-funnel.diff()).to_dict())`,
          explanation: p(
            "أكبر تسرب عددي زيارة إلى منتج، ونسبي منتج إلى سلة بإكمال 25%.",
            "Biggest absolute leak visit-to-product; relative product-to-cart at 25% completion.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "RFM حداثة وتكرار وقيمة بشرائح وإجراء مختلف.",
        "RFM recency, frequency, monetary with bands and differing action.",
      ),
      p(
        "فوج بمقام أصلي ثابت يكشف جودة الاكتساب.",
        "A cohort with fixed original denominator reveals acquisition quality.",
      ),
      p(
        "قمع مرحلي يحدد أكبر تسرب نسبي وعددي.",
        "A stage funnel finds the biggest relative and absolute leaks.",
      ),
      p(
        "قسّم القمع بقناة وجهاز قبل الحكم العام.",
        "Split the funnel by channel and device before overall judgement.",
      ),
      p(
        "اشمل المغادرين حتى لا يخدعك انحياز البقاء.",
        "Include the departed so survivorship bias cannot deceive you.",
      ),
    ],
    glossary: [
      [
        "RFM",
        "حداثة وتكرار وقيمة نقدية لتقسيم العملاء.",
        "Recency, frequency, monetary for customer segmentation.",
      ],
      [
        "Cohort",
        "فوج بدأ معًا ويُتتبع احتفاظه بمقام أصلي.",
        "A group starting together, retention tracked on original size.",
      ],
      [
        "Retention",
        "احتفاظ: نسبة الباقين نشطين من فوج أصلي.",
        "Share of an original cohort still active.",
      ],
      [
        "Funnel",
        "قمع مراحل متتابعة بتحويل مرحلي وتسرب.",
        "Sequential stages with stage conversion and leakage.",
      ],
      [
        "Survivorship bias",
        "انحياز بقاء: تعلم من الناجين وحدهم دون المغادرين.",
        "Learning from survivors alone, ignoring the departed.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: funnel stage conversion
import pandas as pd

funnel = pd.Series({"visit": 10000, "cart": 1800, "purchase": 900})
print((funnel / funnel.shift(1)).round(3))
print("overall", funnel.iloc[-1] / funnel.iloc[0])`,
    quiz: [
      {
        question: p(
          "عميل أنفق كثيرًا قبل سنة ولم يشترِ منذها. شريحة وإجراء؟",
          "A customer spent a lot a year ago and has not bought since. Segment and action?",
        ),
        options: [
          p("بطل؛ مكافأة فورية", "Champion; immediate reward"),
          p(
            "نائم كبير؛ حملة استرجاع شخصية",
            "Big sleeper; personal win-back campaign",
          ),
          p("جديد؛ ترحيب", "New; welcome"),
          p("احذفه من البيانات", "Delete them from data"),
        ],
        answer: 1,
        explanation: p(
          "قيمة عالية وحداثة بعيدة تعريف النائم الكبير المستحق استرجاعًا.",
          "High monetary with distant recency defines the big sleeper deserving win-back.",
        ),
      },
      {
        question: p(
          "فوج جديد أكبر حجمًا واحتفاظ شهره الأول أضعف. التفسير؟",
          "A new cohort is larger with weaker first-month retention. Interpretation?",
        ),
        options: [
          p("نمو صحي مؤكد", "Confirmed healthy growth"),
          p("الاحتفاظ لا يهم", "Retention does not matter"),
          p(
            "اكتساب أرخص وأردأ يخفيه نمو الحجم",
            "Cheaper, poorer acquisition hidden by volume growth",
          ),
          p("خطأ حسابي حتمًا", "Surely a calculation error"),
        ],
        answer: 2,
        explanation: p(
          "جدول الأفواج يفصل جودة الاكتساب عن حجمه فيكشف التدهور.",
          "The cohort table separates acquisition quality from volume, exposing deterioration.",
        ),
      },
      {
        question: p(
          "تحويل منتج إلى سلة 25% ودفع إلى شراء 80%. أولوية فحص؟",
          "Product-to-cart conversion 25%, checkout-to-purchase 80%. Inspection priority?",
        ),
        options: [
          p("مرحلة الدفع لأنها أخيرة", "Checkout because it is last"),
          p("لا أولوية، الكل سليم", "No priority; all healthy"),
          p("الزيارة فقط", "Visit only"),
          p(
            "منتج إلى سلة: أكبر تسرب نسبي يستحق تشخيصًا مقسمًا بقناة وجهاز",
            "Product-to-cart: biggest relative leak deserving diagnosis split by channel and device",
          ),
        ],
        answer: 3,
        explanation: p(
          "ثلاثة أرباع مهتمي المنتج لا يضيفون سلة؛ هنا يتسرب القمع نسبيًا.",
          "Three quarters of product viewers never add to cart; here the funnel leaks relatively.",
        ),
      },
      {
        question: p(
          "استطلاع رضا العملاء الحاليين ممتاز والمبيعات تنخفض. انحياز محتمل؟",
          "Current-customer satisfaction is excellent while sales fall. Possible bias?",
        ),
        options: [
          p(
            "انحياز بقاء: المغادرون غير ممثلين في الاستطلاع",
            "Survivorship bias: the departed are unrepresented in the survey",
          ),
          p("لا انحياز ممكن", "No bias possible"),
          p("انحياز ألوان", "Colour bias"),
          p("المبيعات خطأ حتمًا", "Sales are surely wrong"),
        ],
        answer: 0,
        explanation: p(
          "من بقي راضٍ بتعريفه تقريبًا؛ أسباب المغادرة عند من غادر.",
          "Those who stayed are satisfied almost by definition; leaving reasons live with the departed.",
        ),
      },
    ],
  }),
  lesson({
    slug: "time-series-trends",
    title: p(
      "السلاسل الزمنية (Time Series): اتجاه (Trend) وموسمية (Seasonality) ومتوسط متحرك (Moving Average) ونمو سنوي (YoY)",
      "Time series: trend, seasonality, moving averages, and year-over-year growth",
    ),
    summary: p(
      "الزمن بُعد لا عمود عادي: اتجاه طويل وموسمية أسبوعية وسنوية وضجيج يومي. نعيد أخذ العينات شهريًا، وننعّم بمتوسط متحرك، ونقارن سنويًا YoY لعزل الموسمية، ونحذر من مقارنة فترات ناقصة وأيام مختلفة التركيب.",
      "Time is a dimension, not an ordinary column: long trend, weekly and yearly seasonality, daily noise. We resample monthly, smooth with moving averages, compare year-over-year to isolate seasonality, and beware incomplete periods and differing day composition.",
    ),
    duration: "65 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/timeseries.html",
    prerequisites: [
      p(
        "تحويل تواريخ واشتقاق شهر من وحدة التنظيف.",
        "Date conversion and month derivation from the cleaning unit.",
      ),
      p(
        "تجميع ومتوسطات ومقارنات مرجعية.",
        "Grouping, means, and reference comparisons.",
      ),
    ],
    objectives: [
      p(
        "إعادة أخذ عينات سلسلة يومية إلى شهرية بـresample.",
        "Resample a daily series to monthly with resample.",
      ),
      p(
        "فصل اتجاه عن موسمية وضجيج بصريًا ورقميًا.",
        "Separate trend from seasonality and noise visually and numerically.",
      ),
      p(
        "تنعيم بمتوسط متحرك ونافذة معلنة دون إخفاء قفزات.",
        "Smooth with a declared-window moving average without hiding jumps.",
      ),
      p(
        "حساب نمو شهري وسنوي YoY وتفسير فرقهما.",
        "Compute monthly and year-over-year growth and interpret their difference.",
      ),
      p(
        "تجنب مقارنة شهر ناقص أو تركيب أيام مختلف.",
        "Avoid comparing incomplete months or differing day composition.",
      ),
    ],
    explanation: [
      p(
        "السلسلة الزمنية ثلاث طبقات: اتجاه (Trend) صاعد أو هابط طويل، وموسمية (Seasonality) نمط يتكرر كل أسبوع أو سنة كذروة نهاية الأسبوع ومواسم الأعياد، وضجيج (Noise) تذبذب عشوائي يومي. قراءة طبقة مكان أخرى خطأ كلاسيكي: انخفاض يناير بعد ديسمبر موسمية لا أزمة، وارتفاع يوم واحد ضجيج لا اتجاه.",
        "A time series has three layers: a long rising or falling trend, seasonality repeating weekly or yearly like weekend peaks and holiday seasons, and daily random noise. Reading one layer as another is a classic error: January dipping after December is seasonality, not crisis; a one-day spike is noise, not trend.",
      ),
      p(
        "إعادة أخذ العينات (Resampling) تجمع اليومي شهريًا بمجموع للإيراد ومتوسط للمعدلات، مع انتباه لعدد أيام الشهر واكتماله. والمتوسط المتحرك (Moving Average) ينعّم الضجيج بنافذة معلنة كسبعة أيام تلغي موسمية الأسبوع، لكنه يتأخر عن القفزات الحقيقية ويخفيها إن طالت نافذته، فيُعرض مع الخام لا بديلًا عنه.",
        "Resampling aggregates daily to monthly—sum for revenue, mean for rates—minding month length and completeness. A moving average smooths noise with a declared window like seven days cancelling weekly seasonality, but it lags real jumps and hides them if the window is long, so it is shown with the raw series, not instead of it.",
      ),
      p(
        "النمو السنوي YoY يقارن الشهر بنفسه قبل عام فيعزل الموسمية: نوفمبر هذا العام بنوفمبر الماضي. والنمو الشهري MoM حساس للموسمية وتركيب الأيام: فبراير أقصر وعدد عطلاته مختلف. التقرير الناضج يعرض الاثنين مع تعريف، ويحذر من شهر جارٍ ناقص يقارن بشهر مكتمل فيبدو انهيارًا.",
        "Year-over-year growth compares a month with itself a year ago, isolating seasonality: this November vs last November. Month-over-month is sensitive to seasonality and day composition: February is shorter with different weekend counts. A mature report shows both with definitions and warns against a current incomplete month compared with a complete one, looking like collapse.",
      ),
    ],
    sections: [
      {
        title: p(
          "من يومي إلى شهري مع نمو سنوي",
          "From daily to monthly with year-over-year growth",
        ),
        paragraphs: [
          p(
            "سلسلة شهرية جاهزة نحسب نموها الشهري والسنوي: pct_change للشهري وpct_change(12) للسنوي. اختلاف إشارتيهما يروي قصة موسمية: هبوط شهري مع نمو سنوي قوي يعني موسمًا هادئًا في سنة نامية.",
            "On a ready monthly series we compute monthly and yearly growth: pct_change for monthly, pct_change(12) for yearly. Differing signs tell a seasonality story: monthly dip with strong yearly growth means a quiet season in a growing year.",
          ),
          p(
            "علّم الشهر الجاري ناقصًا في أي جدول أو استبعده من المقارنة، فأخطر انهيار وهمي هو مقارنة عشرة أيام بثلاثين.",
            "Mark the current incomplete month in any table or exclude it from comparison—the most dangerous phantom collapse is comparing ten days with thirty.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

idx = pd.period_range("2025-11", periods=13, freq="M")
revenue = pd.Series(
    [400, 520, 380, 390, 410, 430, 450, 470, 460, 480, 500, 620, 460],
    index=idx, dtype=float)
print("Nov YoY %", round(revenue.pct_change(12).iloc[-1] * 100, 1))
print("Nov MoM %", round(revenue.pct_change().iloc[-1] * 100, 1))`,
          explanation: p(
            "نوفمبر هابط شهريًا بعد ذروة أكتوبر لكنه نامٍ سنويًا 15%.",
            "November dips monthly after October's peak yet grows 15% yearly.",
          ),
          expectedOutput: "Nov YoY % 15.0\nNov MoM % -25.8",
        },
        table: {
          title: p(
            "قرار: أي مقارنة زمنية؟",
            "Decision: which time comparison?",
          ),
          headers: [
            p("السؤال", "Question"),
            p("المقارنة", "Comparison"),
            p("تنبيه", "Caution"),
          ],
          rows: [
            [
              p("نمو حقيقي بلا موسمية؟", "Real growth without seasonality?"),
              p("YoY سنوي", "Year-over-year"),
              p("يحتاج عامًا سابقًا", "Needs a prior year"),
            ],
            [
              p("زخم حديث؟", "Recent momentum?"),
              p("MoM شهري", "Month-over-month"),
              p("موسمية وتركيب أيام", "Seasonality and day composition"),
            ],
            [
              p("أداء أسبوعي عادل؟", "Fair weekly performance?"),
              p("نفس أيام الأسبوع", "Same weekdays"),
              p("عطلات ومناسبات", "Holidays and events"),
            ],
            [
              p("شهر جارٍ؟", "Current month?"),
              p("نفس عدد الأيام من الماضي", "Same day count from past"),
              p("لا تقارن ناقصًا بمكتمل", "Never incomplete vs complete"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: شهر ناقص يبدو انهيارًا",
            "Warning: an incomplete month looks like collapse",
          ),
          body: p(
            "مقارنة أول عشرة أيام من الشهر بشهر مكتمل تصنع ذعرًا وهميًا؛ قارن بنفس الأيام أو انتظر الاكتمال.",
            "Comparing a month's first ten days with a complete month manufactures phantom panic; compare same days or wait for completion.",
          ),
        },
      },
      {
        title: p(
          "متوسط متحرك ينعّم ولا يخفي",
          "A moving average that smooths without hiding",
        ),
        paragraphs: [
          p(
            "إيراد يومي متذبذب بذروة نهاية أسبوع: متوسط متحرك سبعة أيام يلغي الموسمية الأسبوعية ويكشف الاتجاه. اعرض الخام باهتًا والمنعّم واضحًا معًا، فيرى القارئ الضجيج والاتجاه في نظرة واحدة.",
            "Daily revenue oscillating with weekend peaks: a seven-day moving average cancels weekly seasonality and reveals trend. Show raw faded and smoothed bold together, so the reader sees noise and trend in one glance.",
          ),
          p(
            "نافذة أطول تنعيم أكثر وتأخر أكثر؛ أعلن النافذة في العنوان وجرّب نافذتين قبل اعتماد قصة الاتجاه.",
            "A longer window means more smoothing and more lag; declare the window in the title and try two windows before adopting a trend story.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

daily = pd.Series([100, 105, 110, 115, 130, 220, 240,
                   110, 115, 120, 125, 140, 240, 260], dtype=float)
smooth = daily.rolling(7).mean()
print(smooth.round(1).tolist())
print("trend first vs last smooth:",
      round(smooth.dropna().iloc[0], 1), round(smooth.dropna().iloc[-1], 1))`,
          explanation: p(
            "متوسط سبعة أيام يرتفع من 146 إلى 159 رغم تذبذب يومي عنيف.",
            "The seven-day average rises from 146 to 159 despite violent daily oscillation.",
          ),
          expectedOutput:
            "[nan, nan, nan, nan, nan, nan, 145.7, 147.1, 148.6, 150.0, 151.4, 152.9, 155.7, 158.6]\ntrend first vs last smooth: 145.7 158.6",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: خام ومنعّم معًا دائمًا",
            "Tip: raw and smoothed together, always",
          ),
          body: p(
            "المنعّم وحده يخفي قفزات حقيقية كعطل أو حملة؛ الخام بجانبه يبقي القصة صادقة.",
            "Smoothed alone hides real jumps like an outage or campaign; raw beside it keeps the story honest.",
          ),
        },
      },
      {
        title: p("متوسط متحرك بيدك: تنعيم يكشف اتجاهًا ويخفي قفزة", "Moving average by hand: smoothing reveals trend and hides jumps"),
        paragraphs: [
          p("مبيعات يومية صاخبة: عطلة نهاية أسبوع وحملات وطقس. متوسط متحرك لسبعة أيام يستبدل كل يوم بمتوسط أسبوعه فيذيب نمط الأسبوع ويظهر الاتجاه. في الكود سلسلة قصيرة بمتوسط متحرك ثلاثي يوضح الحساب يدويًا. لكن التنعيم سلاح ذو حدين: قفزة حقيقية مفاجئة — عطل دفع أو حملة ناجحة — تُخفى وتتأخر رؤيتها، وحواف السلسلة تفقد قيمًا. اعرض الخام والمنعّم معًا دائمًا، فالمنعّم للاتجاه والخام للأحداث.", "Daily sales are noisy: weekends, campaigns, weather. A seven-day moving average replaces each day with its week's mean, dissolving the weekly pattern and showing trend. The code's short series with a three-point moving average shows the calculation manually. But smoothing is double-edged: a real sudden jump — payment outage or successful campaign — is hidden and seen late, and series edges lose values. Always show raw and smoothed together: smoothed for trend, raw for events."),
          p("والمقارنة الصادقة زمنيًا: نمو سنوي يقارن نفس الشهر من عامين فيلغي الموسمية، بينما نمو شهري في موسم ذروة يخدع. وفكك السلسلة ذهنيًا لاتجاه وموسمية وضوضاء قبل أي تنبؤ؛ تنبؤ بلا فهم موسمية يفشل كل عيد. واحذر تسرب المستقبل: متوسط متحرك مركزي يستخدم أيامًا لاحقة، فلا يصلح ميزة تنبؤ لحظي. ووثّق نافذة التنعيم وسببها؛ نافذة مختارة لتجميل منحنى قرار تحريري متنكر في صورة إحصاء.", "Honest time comparison: year-over-year compares the same month across years cancelling seasonality, while monthly growth in peak season deceives. Decompose the series mentally into trend, seasonality, and noise before any forecast; forecasting without understanding seasonality fails every holiday. Beware future leakage: a centered moving average uses later days, so it cannot serve as a real-time forecast feature. Document the smoothing window and its reason; a window chosen to beautify a curve is an editorial decision disguised as statistics."),
        ],
        code: {
          language: "python",
          snippet: "import pandas as pd\n\nsales = pd.Series([100, 120, 90, 130, 140, 110, 160, 170])\nma3 = sales.rolling(3).mean()\nfor day, (raw, smooth) in enumerate(zip(sales, ma3), 1):\n    s = f\"{smooth:.1f}\" if pd.notna(smooth) else \"  -\"\n    print(f\"day {day}: raw {raw}  ma3 {s}\")",
          explanation: p("المتوسط المتحرك الثلاثي ينعّم تذبذب الأيام فيظهر صعود عام، وأول يومين بلا قيمة لأن النافذة لم تكتمل.", "The three-point moving average smooths daily fluctuation revealing a general rise, and the first two days have no value because the window is incomplete."),
          expectedOutput: "day 1: raw 100  ma3   -\nday 2: raw 120  ma3   -\nday 3: raw 90  ma3 103.3\nday 4: raw 130  ma3 113.3\nday 5: raw 140  ma3 120.0\nday 6: raw 110  ma3 126.7\nday 7: raw 160  ma3 136.7\nday 8: raw 170  ma3 146.7",
        },
        callout: {
          kind: "note",
          title: p("ملاحظة: خام ومنعّم معًا", "Note: raw and smoothed together"),
          body: p("المنعّم يظهر الاتجاه ويخفي الأحداث؛ اعرض الخام بجانبه دائمًا حتى لا تفوتك قفزة حقيقية.", "Smoothed shows trend and hides events; always show raw beside it so a real jump does not escape you."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: هبوط موسمي يُقرأ أزمة",
          "Mistake: seasonal dip read as crisis",
        ),
        body: p(
          "يناير بعد ديسمبر هابط طبيعيًا؛ YoY يفصل الموسمية عن النمو الحقيقي.",
          "January after December dips naturally; YoY separates seasonality from real growth.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: تنعيم يخفي قفزة حقيقية",
          "Mistake: smoothing hiding a real jump",
        ),
        body: p(
          "نافذة طويلة تمسح أثر حملة أو عطل؛ اعرض الخام مع المنعّم وأعلن النافذة.",
          "A long window erases a campaign or outage effect; show raw with smoothed and declare the window.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: مقارنة تركيب أيام مختلف",
          "Mistake: comparing differing day composition",
        ),
        body: p(
          "شهر بعطلات نهاية أسبوع أكثر يبدو ناميًا؛ قارن بنفس الأيام أو عدّل بمتوسط يومي.",
          "A month with more weekend days looks growing; compare same weekdays or adjust by daily average.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: نمو شهري وسنوي معًا",
          "Exercise: monthly and yearly growth together",
        ),
        prompt: p(
          "لسلسلة شهرية 13 شهرًا احسب آخر نمو شهري وسنوي وفسّر اختلاف إشارتيهما إن وجد.",
          "For a 13-month series compute latest monthly and yearly growth; interpret differing signs if present.",
        ),
        requirements: [
          p("pct_change وpct_change(12).", "pct_change and pct_change(12)."),
          p("تفسير موسمية مكتوب.", "Written seasonality interpretation."),
        ],
        hint: p(
          "السنوي يقارن بنفس الشهر قبل عام.",
          "Yearly compares with the same month a year ago.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

idx = pd.period_range("2025-12", periods=13, freq="M")
rev = pd.Series([600, 420, 430, 450, 470, 490, 510, 530, 520, 540, 560, 580, 660],
                index=idx, dtype=float)
print("MoM %", round(rev.pct_change().iloc[-1] * 100, 1))
print("YoY %", round(rev.pct_change(12).iloc[-1] * 100, 1))`,
          explanation: p(
            "ديسمبر نامٍ شهريًا وسنويًا معًا: ذروة موسمية في سنة نامية.",
            "December grows both monthly and yearly: a seasonal peak in a growing year.",
          ),
        },
      },
      {
        title: p(
          "تمرين: متوسط متحرك أسبوعي",
          "Exercise: weekly moving average",
        ),
        prompt: p(
          "لإيراد يومي 14 يومًا احسب متوسطًا متحركًا 7 أيام وقارن أول قيمة منعّمة بآخرها.",
          "For 14 days of daily revenue compute a 7-day moving average and compare first vs last smoothed values.",
        ),
        requirements: [
          p(
            "rolling(7).mean مع إسقاط NaN الأول.",
            "rolling(7).mean dropping initial NaN.",
          ),
          p(
            "حكم اتجاه من المنعّم لا من يومين.",
            "Trend verdict from smoothed, not two days.",
          ),
        ],
        hint: p(
          "أول ست قيم NaN لنقص النافذة.",
          "First six values are NaN from incomplete window.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

daily = pd.Series([100, 110, 105, 115, 130, 220, 240,
                   115, 120, 118, 128, 145, 245, 265], dtype=float)
smooth = daily.rolling(7).mean().dropna()
print(round(smooth.iloc[0], 1), round(smooth.iloc[-1], 1))
print("Uptrend despite daily noise.")`,
          explanation: p(
            "المنعّم يصعد بثبات بينما اليومي يقفز بين 100 و265.",
            "Smoothed rises steadily while daily jumps between 100 and 265.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "اتجاه وموسمية وضجيج طبقات تُقرأ منفصلة.",
        "Trend, seasonality, and noise are layers read separately.",
      ),
      p(
        "YoY يعزل الموسمية وMoM يقيس الزخم بحذر.",
        "YoY isolates seasonality; MoM measures momentum cautiously.",
      ),
      p(
        "متوسط متحرك بنافذة معلنة مع الخام دائمًا.",
        "Moving average with declared window, always with raw.",
      ),
      p(
        "شهر ناقص لا يقارن بمكتمل أبدًا.",
        "An incomplete month never compares with a complete one.",
      ),
      p(
        "تركيب أيام مختلف يصنع نموًا وهميًا.",
        "Differing day composition manufactures fake growth.",
      ),
    ],
    glossary: [
      [
        "Trend",
        "اتجاه: حركة طويلة صاعدة أو هابطة في السلسلة.",
        "Long rising or falling movement in the series.",
      ],
      [
        "Seasonality",
        "موسمية: نمط متكرر أسبوعيًا أو سنويًا.",
        "A pattern repeating weekly or yearly.",
      ],
      [
        "Moving average",
        "متوسط متحرك ينعّم الضجيج بنافذة معلنة.",
        "Averages smoothing noise over a declared window.",
      ],
      [
        "YoY",
        "نمو سنوي مقارنة بنفس الفترة قبل عام.",
        "Year-over-year growth vs the same period last year.",
      ],
      [
        "Resampling",
        "إعادة أخذ عينات: تجميع يومي إلى شهري مثلًا.",
        "Aggregating daily to monthly, for example.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: YoY vs MoM
import pandas as pd

idx = pd.period_range("2025-11", periods=13, freq="M")
revenue = pd.Series([400] + [450] * 11 + [460], index=idx, dtype=float)
print("YoY %", round(revenue.pct_change(12).iloc[-1] * 100, 1))
print("MoM %", round(revenue.pct_change().iloc[-1] * 100, 1))`,
    quiz: [
      {
        question: p(
          "إيراد يناير أقل من ديسمبر 30% وأعلى من يناير الماضي 12%. الحكم؟",
          "January revenue is 30% below December and 12% above last January. Verdict?",
        ),
        options: [
          p("أزمة حادة مؤكدة", "Confirmed severe crisis"),
          p(
            "هبوط موسمي طبيعي مع نمو سنوي صحي",
            "Natural seasonal dip with healthy yearly growth",
          ),
          p("بيانات خاطئة", "Wrong data"),
          p("يجب إغلاق المتجر", "Close the store"),
        ],
        answer: 1,
        explanation: p(
          "YoY يعزل الموسمية فيظهر النمو الحقيقي خلف هبوط شهري متوقع.",
          "YoY isolates seasonality, revealing real growth behind an expected monthly dip.",
        ),
      },
      {
        question: p(
          "شهر جارٍ بعشرة أيام إيراده نصف الشهر الماضي. أول تفسير؟",
          "Current month at ten days has half last month's revenue. First interpretation?",
        ),
        options: [
          p("انهيار مبيعات", "Sales collapse"),
          p("خطأ محاسبي", "Accounting error"),
          p(
            "مقارنة ناقص بمكتمل؛ قارن بنفس عشرة أيام",
            "Incomplete vs complete comparison; compare the same ten days",
          ),
          p("موسمية مؤكدة", "Confirmed seasonality"),
        ],
        answer: 2,
        explanation: p(
          "عشرة أيام بنصف شهر كامل قد تكون إيقاعًا طبيعيًا أو أسرع.",
          "Ten days at half a full month may be a normal or faster pace.",
        ),
      },
      {
        question: p(
          "متوسط متحرك 30 يومًا أخفى قفزة حملة أسبوعية. الإصلاح؟",
          "A 30-day moving average hid a weekly campaign jump. Fix?",
        ),
        options: [
          p("نافذة أطول", "A longer window"),
          p("حذف الخام", "Delete the raw series"),
          p("تجاهل الحملة", "Ignore the campaign"),
          p(
            "عرض الخام مع المنعّم ونافذة أقصر معلنة تناسب السؤال",
            "Show raw with smoothed and a shorter declared window fitting the question",
          ),
        ],
        answer: 3,
        explanation: p(
          "التنعيم أداة رؤية اتجاه لا محو أحداث؛ الخام والنافذة المعلنة يحفظان الصدق.",
          "Smoothing is a trend-viewing tool, not event erasure; raw plus declared window keeps honesty.",
        ),
      },
      {
        question: p(
          "ذروة إيراد كل سبت وحد وانخفاض أسبوعي ثابت. الطبقة؟",
          "Revenue peaks every Saturday-Sunday with steady weekday lows. Which layer?",
        ),
        options: [
          p(
            "موسمية أسبوعية تعالج بمتوسط 7 أيام أو مقارنة نفس الأيام",
            "Weekly seasonality, handled by 7-day average or same-weekday comparison",
          ),
          p("اتجاه صاعد دائم", "Permanent uptrend"),
          p("ضجيج عشوائي خالص", "Pure random noise"),
          p("خطأ إدخال", "Entry error"),
        ],
        answer: 0,
        explanation: p(
          "نمط يتكرر كل سبعة أيام موسمية أسبوعية لا اتجاه ولا صدفة.",
          "A pattern repeating every seven days is weekly seasonality, not trend or chance.",
        ),
      },
    ],
  }),
  lesson({
    slug: "ab-testing-experiments",
    title: p(
      "اختبار A/B والتجارب (A/B Testing & Experiments): فرضية (Hypothesis) ودلالة (Significance) وقوة (Power) ومقاييس حراسة (Guardrails)",
      "A/B testing and experiments: hypothesis, significance, power, and guardrails",
    ),
    summary: p(
      "التجربة العشوائية أقوى أدوات السببية: فرضية ومقياس أولي وحجم عينة محسوب قبل البدء، وتوزيع عشوائي، وقراءة دلالة وفترة ثقة لا قيمة p وحدها، ومقاييس حراسة تحمي من فوز يخسر في مكان آخر.",
      "The randomised experiment is causality's strongest tool: hypothesis, primary metric, and sample size computed before starting, random assignment, reading significance with confidence intervals not p-value alone, and guardrail metrics protecting against a win that loses elsewhere.",
    ),
    duration: "70 دقيقة",
    source: "https://docs.scipy.org/doc/scipy/reference/stats.html",
    prerequisites: [
      p(
        "ارتباط وسببية ومختلط من درس التوزيعات.",
        "Correlation, causation, and confounders from the distributions lesson.",
      ),
      p("معدلات تحويل ونسب أساسية.", "Conversion rates and basic proportions."),
    ],
    objectives: [
      p(
        "صياغة فرضية ومقياس أولي وحد أدنى لأثر مهم.",
        "Formulate a hypothesis, primary metric, and minimum meaningful effect.",
      ),
      p(
        "تقدير حجم عينة قبل التجربة لا بعدها.",
        "Estimate sample size before the experiment, not after.",
      ),
      p(
        "قراءة قيمة p وفترة ثقة وأثر عملي معًا.",
        "Read p-value, confidence interval, and practical effect together.",
      ),
      p(
        "تجنب إيقاف مبكر وفحص متكرر يضخم الإيجابيات الكاذبة.",
        "Avoid early stopping and repeated peeking inflating false positives.",
      ),
      p(
        "تعريف مقاييس حراسة وشرائح فحص مسبقة.",
        "Define guardrail metrics and pre-planned segment checks.",
      ),
    ],
    explanation: [
      p(
        "تجربة A/B توزع المستخدمين عشوائيًا بين نسخة حالية A ونسخة جديدة B، فيتوازن كل شيء آخر تقريبًا ويصبح فرق المقياس أثرًا سببيًا للنسخة. قبل البدء تُكتب الفرضية والمقياس الأولي الواحد والحد الأدنى لأثر يستحق التنفيذ وحجم العينة اللازم لكشفه بقوة كافية. تجربة بلا هذه الحسابات مقامرة تُقرأ بانحياز التأكيد.",
        "An A/B test randomly assigns users between current version A and new version B, balancing everything else approximately so the metric difference becomes the version's causal effect. Before starting, write the hypothesis, the single primary metric, the minimum effect worth shipping, and the sample size needed to detect it with adequate power. An experiment without these calculations is a gamble read through confirmation bias.",
      ),
      p(
        "قيمة p احتمال رؤية فرق بهذا الحجم أو أكبر لو لم يوجد أثر حقيقي، لا احتمال أن النسخة أفضل. وفترة الثقة (Confidence Interval) تعرض مدى الأثر المتوافق مع البيانات: فرق تحويل ‎+0.4 نقطة بفترة ‎[0.1، 0.7] أثر صغير مؤكد الاتجاه، وبفترة ‎[-0.5، 1.3] لا حسم. الدلالة الإحصائية بلا أثر عملي يستحق التكلفة فوز ورقي.",
        "The p-value is the probability of seeing a difference this large or larger if no real effect existed, not the probability the version is better. The confidence interval shows the effect range compatible with data: conversion +0.4 points with interval [0.1, 0.7] is a small effect with certain direction; with [-0.5, 1.3] there is no verdict. Statistical significance without a practical effect worth its cost is a paper victory.",
      ),
      p(
        "أخطاء قاتلة: إيقاف التجربة عند أول دلالة (Peeking) يضخم الإيجابيات الكاذبة، وتغيير المقياس الأولي بعد رؤية النتائج، وفحص عشرين شريحة واختيار الفائزة. ومقاييس الحراسة (Guardrails) كزمن التحميل ومعدل الإرجاع وشكاوى العملاء تمنع فوز تحويل يخسر ربحًا أو ثقة. التجربة الناضجة قرارها مكتوب قبل أرقامها.",
        "Fatal errors: stopping at first significance (peeking) inflates false positives, changing the primary metric after seeing results, and checking twenty segments to pick the winner. Guardrail metrics like load time, return rate, and complaints prevent a conversion win that loses profit or trust. A mature experiment has its decision written before its numbers.",
      ),
    ],
    sections: [
      {
        title: p(
          "تصميم تجربة قبل أول مستخدم",
          "Designing an experiment before the first user",
        ),
        paragraphs: [
          p(
            "فرضية: زر شراء أوضح يرفع تحويل صفحة المنتج. مقياس أولي: طلبات مدفوعة ÷ جلسات صفحة منتج. حد أدنى مهم: ‎+0.3 نقطة مئوية. من معدل أساس 3% وحجم حركة يومي يُحسب حجم العينة ومدة التجربة بأسابيع كاملة تشمل عطلات نهاية الأسبوع.",
            "Hypothesis: a clearer buy button raises product-page conversion. Primary metric: paid orders ÷ product-page sessions. Minimum meaningful: +0.3 percentage points. From a 3% baseline and daily traffic, sample size and duration are computed in whole weeks including weekends.",
          ),
          p(
            "وحدة التوزيع مستخدم لا جلسة حتى لا يرى الشخص النسختين، ونسبة توزيع ثابتة، وفحص توازن أولي يؤكد العشوائية عملت قبل قراءة أي نتيجة.",
            "Assignment unit is user, not session, so nobody sees both versions; allocation ratio is fixed; and an initial balance check confirms randomisation worked before reading any result.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import math

baseline = 0.03
mde = 0.003  # +0.3 percentage points
# Rough per-group sample for 80% power, 5% significance (normal approx)
p1, p2 = baseline, baseline + mde
pooled = (p1 + p2) / 2
n = ((1.96 + 0.84) ** 2 * 2 * pooled * (1 - pooled)) / (mde ** 2)
print("per group approx:", math.ceil(n))`,
          explanation: p(
            "كشف أثر صغير يحتاج عينة ضخمة: حساب يسبق التجربة لا يبررها بعدها.",
            "Detecting a small effect needs a huge sample: a calculation preceding the experiment, not justifying it after.",
          ),
          expectedOutput: "per group approx: 53173",
        },
        table: {
          title: p(
            "قرار: عناصر تصميم لا تُترك للصدفة",
            "Decision: design elements never left to chance",
          ),
          headers: [
            p("العنصر", "Element"),
            p("يُثبّت قبل البدء", "Fixed before start"),
            p("لماذا", "Why"),
          ],
          rows: [
            [
              p("مقياس أولي واحد", "One primary metric"),
              p("معادلة ومقام", "Formula and denominator"),
              p("منع تبديل الهدف", "Prevent goalpost moving"),
            ],
            [
              p("حجم عينة ومدة", "Sample size and duration"),
              p("قوة وحد أدنى لأثر", "Power and minimum effect"),
              p("حسم لا مقامرة", "Verdict, not gamble"),
            ],
            [
              p("مقاييس حراسة", "Guardrail metrics"),
              p("حدود تدهور مقبولة", "Acceptable degradation limits"),
              p("فوز لا يخسر مكانًا آخر", "A win that loses nowhere else"),
            ],
            [
              p("شرائح فحص", "Segment checks"),
              p("قائمة قصيرة مسبقة", "Short pre-planned list"),
              p("منع انتقاء الفائز", "Prevent winner picking"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: إيقاف عند أول دلالة",
            "Warning: stopping at first significance",
          ),
          body: p(
            "فحص النتيجة يوميًا والإيقاف عند p صغيرة يضخم الإيجابيات الكاذبة كثيرًا؛ مدة وحجم مثبتان مسبقًا.",
            "Checking daily and stopping at a small p-value greatly inflates false positives; duration and size are fixed in advance.",
          ),
        },
      },
      {
        title: p(
          "قراءة نتيجة بفترة ثقة وأثر عملي",
          "Reading a result with interval and practical effect",
        ),
        paragraphs: [
          p(
            "نتيجتان بدلالة واحدة قد تعنيان قرارين: فرق ‎+0.4 بفترة ضيقة فوق الصفر يُنفذ، وفرق ‎+0.4 بفترة واسعة تعبر الصفر يحتاج عينة أكبر. اعرض دائمًا: معدل كل مجموعة، والفرق المطلق والنسبي، وفترة الثقة، وحجم العينة، ومقاييس الحراسة.",
            "Two results with one significance can mean two decisions: +0.4 with a narrow interval above zero ships; +0.4 with a wide interval crossing zero needs more sample. Always show each group's rate, absolute and relative difference, confidence interval, sample size, and guardrails.",
          ),
          p(
            "اختبار نسبتين بسيط يحسب فرقًا وخطأ معياريًا وفترة ثقة تقريبية، وهو كافٍ لقراءة أولى موثقة قبل أدوات إحصائية أعمق.",
            "A simple two-proportion test computes difference, standard error, and approximate confidence interval—enough for a documented first reading before deeper statistical tools.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import math

n_a, x_a = 52000, 1560   # 3.0%
n_b, x_b = 52000, 1768   # 3.4%
p_a, p_b = x_a / n_a, x_b / n_b
diff = p_b - p_a
se = math.sqrt(p_a * (1 - p_a) / n_a + p_b * (1 - p_b) / n_b)
print("rates", round(p_a, 4), round(p_b, 4))
print("diff pp", round(diff * 100, 2),
      "95% CI pp", round((diff - 1.96 * se) * 100, 2),
      round((diff + 1.96 * se) * 100, 2))`,
          explanation: p(
            "فرق 0.4 نقطة بفترة لا تعبر الصفر: أثر صغير مؤكد الاتجاه.",
            "A 0.4-point difference with interval not crossing zero: small effect, certain direction.",
          ),
          expectedOutput: "rates 0.03 0.034\ndiff pp 0.4 95% CI pp 0.19 0.61",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: فرق مطلق ونسبي معًا",
            "Tip: absolute and relative difference together",
          ),
          body: p(
            "«نمو 13%» من 3% إلى 3.4% هو 0.4 نقطة؛ الرقمان معًا يمنعان تضخيمًا تسويقيًا للأثر.",
            "'13% growth' from 3% to 3.4% is 0.4 points; both numbers together prevent marketing inflation of the effect.",
          ),
        },
      },
      {
        title: p("حجم عينة قبل التجربة: لماذا تنتهي تجارب كثيرة بلا جواب", "Sample size before the experiment: why many tests end answerless"),
        paragraphs: [
          p("تجربة A/B بلا حساب حجم عينة مسبق مقامرة: أثر صغير حقيقي يحتاج عينة ضخمة لكشفه، وتجربة قصيرة تنتهي بـ«لا فرق دال» لا تعني لا فرق بل لا قوة كشف. في الكود حساب تقريبي: رفع تحويل من 10% إلى 11% يحتاج آلافًا لكل مجموعة، بينما رفعه إلى 13% يحتاج مئات. حدّد قبل البدء: مقياسًا رئيسيًا واحدًا، وأصغر أثر يستحق القرار، ومدة تغطي دورة أسبوع كاملة على الأقل، ومقاييس حراسة لا يجب أن تتدهور كإلغاء اشتراك أو زمن تحميل.", "An A/B test without prior sample-size calculation is gambling: a small real effect needs a huge sample to detect, and a short test ending 'no significant difference' means no detection power, not no difference. The code's approximate calculation: lifting conversion 10% to 11% needs thousands per group, while lifting to 13% needs hundreds. Define before starting: one primary metric, the smallest effect worth deciding on, duration covering at least a full weekly cycle, and guardrail metrics that must not degrade like unsubscribes or load time."),
          p("وأخطاء قاتلة أثناء التجربة: إيقاف مبكر عند أول دلالة عابرة يضخّم إيجابيات كاذبة، وتقسيم غير عشوائي يلوث المجموعتين، وتغيير التجربة منتصف الطريق يبطل المقارنة. وبعدها اقرأ فاصل ثقة لا قيمة p وحدها: أثر بين ‎-0.2%‎ و‎+2.4%‎ قصة مختلفة عن أثر مؤكد 1%. وقرر بقاعدة مكتوبة قبل رؤية النتائج: نشحن إن تجاوز الأثر حدًا ولم تتدهور الحراسة. تجربة بلا قاعدة قرار مسبقة تتحول لجلسة تفسير أهواء.", "Fatal errors during the test: stopping early at the first passing significance inflates false positives, non-random assignment contaminates both groups, and changing the test midway voids comparison. Afterward read a confidence interval, not p-value alone: an effect between -0.2% and +2.4% is a different story from a confirmed 1%. Decide by a rule written before seeing results: ship if effect exceeds a threshold and guardrails do not degrade. A test without a prior decision rule becomes a session of interpreting whims."),
        ],
        code: {
          language: "python",
          snippet: "import math\n\ndef n_per_group(p1, p2):  # approx, 80% power, 5% significance\n    z = 1.96 + 0.84\n    var = p1*(1-p1) + p2*(1-p2)\n    return math.ceil(z*z*var/(p2-p1)**2)\n\nprint(\"10% -> 11% needs per group:\", n_per_group(0.10, 0.11))\nprint(\"10% -> 13% needs per group:\", n_per_group(0.10, 0.13))\nprint(\"10% -> 20% needs per group:\", n_per_group(0.10, 0.20))",
          explanation: p("كشف أثر صغير يحتاج عينة ضخمة بينما أثر كبير يُكشف بمئات، فحساب الحجم قبل التجربة يقرر جدواها أصلًا.", "Detecting a small effect needs a huge sample while a large effect is detected with hundreds, so size calculation before the test decides its feasibility at all."),
          expectedOutput: "10% -> 11% needs per group: 14732\n10% -> 13% needs per group: 1770\n10% -> 20% needs per group: 196",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: لا إيقاف مبكر", "Warning: no early stopping"),
          body: p("الإيقاف عند أول دلالة عابرة يضخّم الإيجابيات الكاذبة؛ حدّد المدة والحجم قبل البدء والتزم بهما.", "Stopping at the first passing significance inflates false positives; set duration and size before starting and commit to them."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: قيمة p احتمال أن B أفضل",
          "Mistake: p-value as probability B is better",
        ),
        body: p(
          "p احتمال البيانات تحت فرض لا أثر، لا احتمال صدق الفرضية؛ فترة الثقة أصدق للقرار.",
          "p is the data's probability under no effect, not the hypothesis's truth probability; the interval serves decisions better.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: فحص شرائح حتى تجد فائزًا",
          "Mistake: checking segments until a winner appears",
        ),
        body: p(
          "عشرون شريحة تولّد فائزًا صدفة حتمًا؛ شرائح قليلة مخططة مسبقًا فقط.",
          "Twenty segments inevitably generate a chance winner; only few pre-planned segments.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: فوز تحويل بلا حراسة",
          "Mistake: conversion win with no guardrails",
        ),
        body: p(
          "تحويل أعلى مع مرتجعات وشكاوى أعلى خسارة متنكرة؛ حراسة ربح وثقة دائمًا.",
          "Higher conversion with higher returns and complaints is a disguised loss; always guard profit and trust.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: صمّم تجربة صفحة دفع",
          "Exercise: design a checkout experiment",
        ),
        prompt: p(
          "اكتب تصميمًا: فرضية ومقياس أولي وحد أدنى مهم ومقياسا حراسة ووحدة توزيع ومدة.",
          "Write a design: hypothesis, primary metric, minimum meaningful effect, two guardrails, assignment unit, duration.",
        ),
        requirements: [
          p("مقياس أولي واحد بمعادلة.", "One primary metric with formula."),
          p(
            "حراسة ربح وتجربة معًا.",
            "Profit and experience guardrails together.",
          ),
        ],
        hint: p(
          "إتمام دفع مقياس أولي، ومرتجعات وشكاوى حراسة.",
          "Checkout completion primary; returns and complaints guardrails.",
        ),
        solution: {
          language: "python",
          code: `design = {
    "hypothesis": "One-page checkout raises completion",
    "primary": "paid_orders / checkout_starts",
    "mde_pp": 1.0,
    "guardrails": ["return_rate", "complaint_rate", "page_load_p95"],
    "unit": "user",
    "duration": "2 full weeks minimum, sample sized for 80% power",
}
for key, value in design.items():
    print(key, "->", value)`,
          explanation: p(
            "تصميم مكتوب قبل الأرقام يحمي القرار من انحياز التأكيد.",
            "A design written before numbers protects the decision from confirmation bias.",
          ),
        },
      },
      {
        title: p(
          "تمرين: اقرأ نتيجة تجربة",
          "Exercise: read an experiment result",
        ),
        prompt: p(
          "A تحويل 4.0% من 20000 وB تحويل 4.2% من 20000. احسب الفرق وفترة الثقة وقرر.",
          "A converts 4.0% of 20,000 and B 4.2% of 20,000. Compute difference and confidence interval; decide.",
        ),
        requirements: [
          p(
            "فرق مطلق ونسبي وفترة ثقة.",
            "Absolute and relative difference with interval.",
          ),
          p(
            "قرار مشروط بحد أدنى مهم معلن.",
            "Decision conditioned on a declared minimum effect.",
          ),
        ],
        hint: p(
          "خطأ معياري من نسبتين وحجمي عينة.",
          "Standard error from two proportions and sample sizes.",
        ),
        solution: {
          language: "python",
          code: `import math

n = 20000
p_a, p_b = 0.040, 0.042
diff = p_b - p_a
se = math.sqrt(p_a * (1 - p_a) / n + p_b * (1 - p_b) / n)
print("diff pp", round(diff * 100, 2))
print("CI pp", round((diff - 1.96 * se) * 100, 2), round((diff + 1.96 * se) * 100, 2))
print("Interval crosses zero: no verdict yet, more sample or accept no proven effect.")`,
          explanation: p(
            "فرق 0.2 نقطة بفترة تعبر الصفر: لا حسم رغم اتجاه إيجابي.",
            "A 0.2-point difference with interval crossing zero: no verdict despite positive direction.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "عشوائية تصنع سببية وتصميم مسبق يحميها.",
        "Randomisation creates causality; pre-design protects it.",
      ),
      p(
        "مقياس أولي واحد وحد أدنى مهم وحجم محسوب.",
        "One primary metric, minimum meaningful effect, computed size.",
      ),
      p(
        "فترة ثقة وأثر عملي مع قيمة p لا بدلًا عنها.",
        "Confidence interval and practical effect with p-value, not instead of reading.",
      ),
      p(
        "لا إيقاف مبكر ولا انتقاء شرائح فائزة.",
        "No early stopping, no winner-segment picking.",
      ),
      p(
        "مقاييس حراسة ربح وثقة مع كل فوز.",
        "Profit and trust guardrails with every win.",
      ),
    ],
    glossary: [
      [
        "A/B test",
        "تجربة عشوائية بين نسخة حالية وجديدة.",
        "Randomised experiment between current and new versions.",
      ],
      [
        "p-value",
        "احتمال فرق بهذا الحجم لو لم يوجد أثر.",
        "Probability of a difference this large under no effect.",
      ],
      [
        "Confidence interval",
        "فترة ثقة: مدى أثر متوافق مع البيانات.",
        "Effect range compatible with the data.",
      ],
      [
        "Power",
        "قوة: احتمال كشف أثر حقيقي بحجم محدد.",
        "Probability of detecting a real effect of a given size.",
      ],
      [
        "Guardrail metric",
        "مقياس حراسة يمنع فوزًا يخسر مكانًا آخر.",
        "A metric preventing a win that loses elsewhere.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: two-proportion read
import math

n_a, x_a, n_b, x_b = 52000, 1560, 52000, 1768
p_a, p_b = x_a / n_a, x_b / n_b
diff = p_b - p_a
se = math.sqrt(p_a * (1 - p_a) / n_a + p_b * (1 - p_b) / n_b)
print("diff pp", round(diff * 100, 2),
      "CI", round((diff - 1.96 * se) * 100, 2), round((diff + 1.96 * se) * 100, 2))`,
    quiz: [
      {
        question: p(
          "قيمة p تساوي 0.03. تفسير صحيح؟",
          "p-value equals 0.03. Correct interpretation?",
        ),
        options: [
          p("احتمال أن B أفضل 97%", "97% probability B is better"),
          p(
            "احتمال فرق بهذا الحجم أو أكبر لو لم يوجد أثر حقيقي 3%",
            "3% probability of a difference this large or larger if no real effect existed",
          ),
          p(
            "الأثر عملي مهم حتمًا",
            "The effect is surely practically important",
          ),
          p("التجربة انتهت بنجاح مؤكد", "The experiment surely succeeded"),
        ],
        answer: 1,
        explanation: p(
          "p عن البيانات تحت فرض العدم، لا عن احتمال صدق الفرضية.",
          "p concerns data under the null, not the hypothesis's truth probability.",
        ),
      },
      {
        question: p(
          "فحصت النتيجة يوميًا وأوقفت عند أول p صغيرة. الخطر؟",
          "You checked daily and stopped at the first small p. Danger?",
        ),
        options: [
          p("لا خطر، سرعة قرار", "No danger; faster decision"),
          p("العينة تكبر وحدها", "Sample grows by itself"),
          p(
            "إيجابيات كاذبة مضخمة من فحص متكرر وإيقاف مبكر",
            "Inflated false positives from repeated peeking and early stopping",
          ),
          p("المقياس يتحسن", "The metric improves"),
        ],
        answer: 2,
        explanation: p(
          "كل فحص فرصة صدفة جديدة؛ الحجم والمدة يثبتان قبل البدء.",
          "Each check is a new chance opportunity; size and duration are fixed before starting.",
        ),
      },
      {
        question: p(
          "تحويل B أعلى بدلالة لكن مرتجعاته وشكاواه قفزت. القرار الناضج؟",
          "B conversion is significantly higher but returns and complaints jumped. Mature decision?",
        ),
        options: [
          p("نفّذ فورًا فالتحويل ملك", "Ship immediately; conversion is king"),
          p("اخفِ مقاييس الحراسة", "Hide guardrail metrics"),
          p("غيّر المقياس الأولي", "Change the primary metric"),
          p(
            "لا تنفيذ قبل حساب أثر ربح وثقة؛ فوز حراسة فاشل",
            "No shipping before profit and trust impact; a failed-guardrail win",
          ),
        ],
        answer: 3,
        explanation: p(
          "مقاييس الحراسة وُجدت لهذا اليوم بالضبط: فوز يخسر مكانًا آخر.",
          "Guardrails exist for exactly this day: a win that loses elsewhere.",
        ),
      },
      {
        question: p(
          "أثر +0.05 نقطة بدلالة إحصائية وتكلفة تنفيذ ضخمة. الحكم؟",
          "Effect +0.05 points, statistically significant, huge shipping cost. Verdict?",
        ),
        options: [
          p(
            "دلالة بلا أثر عملي يستحق التكلفة: لا تنفيذ غالبًا",
            "Significance without practical effect worth cost: likely do not ship",
          ),
          p("نفّذ فالدلالة تكفي", "Ship; significance suffices"),
          p("زد العينة حتى يكبر الأثر", "Grow sample until effect grows"),
          p("غيّر وحدة القياس", "Change the measurement unit"),
        ],
        answer: 0,
        explanation: p(
          "الحد الأدنى المهم يثبت قبل التجربة ليفصل الحقيقي عن المجدي.",
          "The minimum meaningful effect is fixed before the experiment to separate real from worthwhile.",
        ),
      },
    ],
  }),
  lesson({
    slug: "regression-forecasting-intro",
    title: p(
      "مدخل الانحدار (Regression) والتنبؤ (Forecasting): انحدار خطي (Linear Regression) وتقييم (Evaluation) وتسرب بيانات (Leakage)",
      "Regression and forecasting intro: linear regression, evaluation, and data leakage",
    ),
    summary: p(
      "من وصف الماضي إلى تقدير المستقبل بحذر: انحدار خطي بسيط يفسر علاقة ويتنبأ، وتقسيم تدريب واختبار يحمي من حفظ البيانات، ومقاييس خطأ MAE وRMSE، وتسرب بيانات يصنع دقة وهمية يجب كشفه قبل الاحتفال.",
      "From describing the past to estimating the future carefully: simple linear regression explains a relationship and predicts, train-test splitting protects against memorising data, MAE and RMSE measure error, and data leakage manufactures fake accuracy to expose before celebrating.",
    ),
    duration: "70 دقيقة",
    source: "https://scikit-learn.org/stable/modules/linear_model.html",
    prerequisites: [
      p(
        "ارتباط وتوزيعات وتجارب من الدروس السابقة.",
        "Correlation, distributions, and experiments from previous lessons.",
      ),
      p("معادلة خط مستقيم أساسية.", "Basic straight-line equation."),
    ],
    objectives: [
      p(
        "تفسير ميل وثابت انحدار خطي بلغة عمل.",
        "Interpret linear regression slope and intercept in business language.",
      ),
      p(
        "تقسيم بيانات تدريب واختبار دون تسرب زمني.",
        "Split train and test data without time leakage.",
      ),
      p(
        "تقييم تنبؤ بـMAE وRMSE وخط أساس بسيط.",
        "Evaluate predictions with MAE, RMSE, and a simple baseline.",
      ),
      p(
        "كشف تسرب بيانات يضخم الدقة وهميًا.",
        "Detect data leakage inflating accuracy fictitiously.",
      ),
      p(
        "ذكر حدود نموذج بسيط ومتى لا يصلح للقرار.",
        "State a simple model's limits and when it must not drive decisions.",
      ),
    ],
    explanation: [
      p(
        "الانحدار الخطي يرسم خطًا يلخص علاقة متغيرين: قيمة طلب متوقعة = ثابت + ميل × خصم. الميل يقول كم تتغير القيمة لكل وحدة خصم في البيانات المرصودة، والثابت قيمة متوقعة عند صفر. التفسير الحذر: مصاحبة مضبوطة بالمتغيرات الداخلة فقط، لا قانون سببي، والتنبؤ خارج نطاق البيانات المشاهدة مغامرة لا حساب.",
        "Linear regression draws a line summarising two variables: predicted order value = intercept + slope × discount. The slope says how much value changes per discount unit in observed data; the intercept is predicted value at zero. Cautious interpretation: association adjusted only for included variables, not a causal law, and predicting outside the observed data range is adventure, not computation.",
      ),
      p(
        "نموذج يُقيّم على بيانات تدريبه يحفظ ولا يتعلم، لذا تقسيم تدريب (Train) واختبار (Test) لم يُلمس حتى التقييم. وفي الزمن التقسيم زمني: ماضٍ للتدريب ومستقبل للاختبار، لا خلط عشوائي يسرّب الغد إلى الأمس. وخط أساس بسيط كمتوسط الماضي أو قيمة الشهر الماضي هو الخصم الذي يجب أن يهزمه أي نموذج ليستحق تعقيده.",
        "A model evaluated on its training data memorises rather than learns, hence a train/test split with test untouched until evaluation. In time, the split is temporal: past for training, future for testing, no random shuffle leaking tomorrow into yesterday. A simple baseline like past mean or last month's value is the opponent any model must beat to deserve its complexity.",
      ),
      p(
        "MAE متوسط الخطأ المطلق بوحدة البيانات يفهمه المدير، وRMSE يعاقب الأخطاء الكبيرة تربيعيًا فيناسب حيث الكارثة أغلى. وتسرب البيانات (Leakage) إدخال معلومة من المستقبل أو من الهدف نفسه: التنبؤ بإرجاع منتج باستخدام «سبب الإرجاع» المسجل بعد حدوثه يصنع دقة خيالية تنهار في الإنتاج. كل متغير يُسأل: هل كان متاحًا لحظة التنبؤ؟",
        "MAE, mean absolute error in data units, a manager understands; RMSE penalises big errors quadratically, fitting where disasters cost more. Data leakage is feeding future information or the target itself: predicting product return using 'return reason' recorded after it happened manufactures fantasy accuracy collapsing in production. Every feature is asked: was it available at prediction time?",
      ),
    ],
    sections: [
      {
        title: p(
          "انحدار بسيط وتقييم صادق",
          "Simple regression with honest evaluation",
        ),
        paragraphs: [
          p(
            "نقسم بيانات خصم وقيمة طلب زمنيًا: أول 70% تدريب وآخر 30% اختبار، ونركّب خطًا بأقل مربعات يدويًا عبر numpy، ثم نقيم MAE على الاختبار ونقارنه بخط أساس متوسط التدريب.",
            "We split discount and order-value data temporally: first 70% train, last 30% test, fit a least-squares line manually via numpy, then evaluate MAE on test against a training-mean baseline.",
          ),
          p(
            "إن لم يهزم النموذج خط الأساس على الاختبار فتعقيده غير مبرر، وإن هزمه بهامش صغير فقرار الاستخدام يوازن كلفة صيانته وشرحه.",
            "If the model does not beat the baseline on test, its complexity is unjustified; if it wins by a small margin, the usage decision weighs maintenance and explanation cost.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import numpy as np

discount = np.array([0, 5, 10, 15, 20, 25, 30, 10, 20, 30], dtype=float)
value = np.array([90, 105, 120, 140, 165, 190, 230, 125, 170, 235], dtype=float)
split = 7
x_train, y_train = discount[:split], value[:split]
x_test, y_test = discount[split:], value[split:]
slope, intercept = np.polyfit(x_train, y_train, 1)
pred = intercept + slope * x_test
mae = np.mean(np.abs(y_test - pred))
baseline_mae = np.mean(np.abs(y_test - y_train.mean()))
print("slope", round(slope, 2), "intercept", round(intercept, 1))
print("mae", round(mae, 1), "baseline mae", round(baseline_mae, 1))`,
          explanation: p(
            "ميل نحو 4.6 لكل نقطة خصم وMAE يهزم خط الأساس بوضوح.",
            "Slope about 4.6 per discount point and MAE clearly beats the baseline.",
          ),
          expectedOutput:
            "slope 4.54 intercept 80.5\nmae 6.8 baseline mae 43.8",
        },
        table: {
          title: p("قرار: أي مقياس خطأ؟", "Decision: which error metric?"),
          headers: [
            p("الحالة", "Situation"),
            p("المقياس", "Metric"),
            p("لماذا", "Why"),
          ],
          rows: [
            [
              p(
                "شرح لمدير بوحدة البيانات",
                "Explaining to a manager in data units",
              ),
              p("MAE", "MAE"),
              p("متوسط خطأ مطلق مفهوم", "Understandable mean absolute error"),
            ],
            [
              p("أخطاء كبيرة كارثية", "Big errors are catastrophic"),
              p("RMSE", "RMSE"),
              p("عقاب تربيعي للكبار", "Quadratic penalty for big misses"),
            ],
            [
              p("مقارنة عبر مقاييس مختلفة", "Comparing across scales"),
              p("MAPE بحذر", "MAPE cautiously"),
              p("نسبي لكنه ينفجر قرب الصفر", "Relative but explodes near zero"),
            ],
            [
              p("تبرير تعقيد نموذج", "Justifying model complexity"),
              p("مقارنة بخط أساس", "Baseline comparison"),
              p("يجب هزيمة البسيط", "Must beat the simple"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: تنبؤ خارج نطاق البيانات",
            "Warning: predicting outside the data range",
          ),
          body: p(
            "خصم 80% خارج مشاهدات 0–30% تنبؤه امتداد خط لا معرفة؛ النماذج لا تعرف ما لم تره.",
            "An 80% discount outside observed 0–30% is line extension, not knowledge; models do not know what they never saw.",
          ),
        },
      },
      {
        title: p(
          "تسرب بيانات: دقة خيالية تنهار",
          "Data leakage: fantasy accuracy that collapses",
        ),
        paragraphs: [
          p(
            "نموذج يتنبأ بإلغاء طلب بدقة 99% باستخدام عمود «حالة الإلغاء النهائية» أو «سبب الإلغاء» المسجل بعده: تسرب صريح. وأخفى منه: تطبيع البيانات كلها قبل التقسيم، أو متغير مشتق من الهدف، أو خلط زمني يضع مستقبلًا في التدريب.",
            "A model predicting order cancellation at 99% accuracy using 'final cancellation status' or 'cancellation reason' recorded afterwards: blatant leakage. Subtler: normalising all data before splitting, a feature derived from the target, or time shuffling putting future into training.",
          ),
          p(
            "فحص التسرب سؤال لكل متغير: هل كان متاحًا ومعروفًا لحظة اتخاذ القرار الذي يخدمه التنبؤ؟ إن لم يكن، يُحذف مهما رفع الدقة، فالدقة الوهمية أخطر من نموذج متواضع صادق.",
            "Leakage checking asks of every feature: was it available and known at the decision moment the prediction serves? If not, it is deleted however much accuracy it adds—fake accuracy is more dangerous than an honest modest model.",
          ),
        ],
        code: {
          language: "python",
          snippet: `features = {
    "discount_pct": "known at checkout -> OK",
    "customer_past_orders": "known before order -> OK",
    "cancellation_reason": "recorded after cancellation -> LEAKAGE",
    "final_status": "the target itself -> LEAKAGE",
}
for name, verdict in features.items():
    print(name, ":", verdict)`,
          explanation: p(
            "سؤال التوقيت وحده يكشف متغيرين مسرّبين قبل أي نمذجة.",
            "The timing question alone exposes two leaking features before any modelling.",
          ),
          expectedOutput:
            "discount_pct : known at checkout -> OK\ncustomer_past_orders : known before order -> OK\ncancellation_reason : recorded after cancellation -> LEAKAGE\nfinal_status : the target itself -> LEAKAGE",
        },
        callout: {
          kind: "security",
          title: p(
            "تحذير: دقة مذهلة تستحق الشك أولًا",
            "Warning: amazing accuracy deserves suspicion first",
          ),
          body: p(
            "دقة تقترب من الكمال في مشكلة بشرية صعبة بصمة تسرب غالبًا؛ حقق قبل الاحتفال.",
            "Near-perfect accuracy on a hard human problem usually fingerprints leakage; investigate before celebrating.",
          ),
        },
      },
      {
        title: p("انحدار بيدك: خط يلخص علاقة وحدود يفضحها الباقي", "Regression by hand: a line summarizing relation and residuals exposing limits"),
        paragraphs: [
          p("انحدار خطي بسيط: إيراد يتغير مع إنفاق إعلاني، والخط الأفضل يصغّر مجموع مربعات البواقي — فروق الفعلي عن المتوقع. في الكود بيانات صغيرة بميل قريب من اثنين: كل ريال إعلان إضافي يرتبط بريالَي إيراد تقريبًا داخل مدى البيانات. كلمة «يرتبط» مقصودة؛ موسم ذروة قد يقود الإنفاق والإيراد معًا. وافحص البواقي مرسومة: نمط منحني فيها يعني علاقة غير خطية يخفيها رقم معامل تحديد جميل.", "Simple linear regression: revenue changes with ad spend, and the best line minimizes sum of squared residuals — actual minus predicted differences. In the code small data with slope near two: each extra riyal of ads associates with about two riyals of revenue within the data range. The word 'associates' is deliberate; peak season may drive spend and revenue together. Inspect residuals plotted: a curved pattern in them means a nonlinear relation a pretty R-squared hides."),
          p("والتقييم على بيانات لم يرها النموذج، مقسمة زمنيًا في التنبؤ لا عشوائيًا حتى لا يتسرب مستقبل لماضٍ. وتسرب البيانات أشهر قتلة النماذج: ميزة محسوبة من المستقبل كمبيعات الشهر نفسه للتنبؤ به تعطي دقة وهمية تنهار إنتاجيًا. وابدأ دائمًا بخط أساس تافه — متوسط أو قيمة أمس — فالنموذج الذي لا يهزم التافه بوضوح تعقيد بلا قيمة. ووثّق مدى صلاحية النموذج؛ استقراء بعيدًا خارج بيانات التدريب تخمين بثقة زائفة.", "Evaluation on data the model never saw, split by time in forecasting, not randomly, so future does not leak into past. Data leakage is models' most famous killer: a feature computed from the future like same-month sales predicting it gives illusory accuracy collapsing in production. Always start with a trivial baseline — mean or yesterday's value — because a model not clearly beating trivial is complexity without value. Document the model's validity range; extrapolating far outside training data is guessing with false confidence."),
        ],
        code: {
          language: "python",
          snippet: "import numpy as np\n\nspend = np.array([1., 2, 3, 4, 5])       # thousand SAR\nrevenue = np.array([3., 5, 6, 9, 11])    # thousand SAR\nslope, intercept = np.polyfit(spend, revenue, 1)\npred = slope * spend + intercept\nprint(f\"revenue = {slope:.2f} * spend + {intercept:.2f}\")\nprint(\"residuals:\", np.round(revenue - pred, 2).tolist())\nprint(\"predict spend=6:\", round(slope*6+intercept, 1))",
          explanation: p("الميل نحو اثنين يلخص العلاقة داخل مدى البيانات، والبواقي الصغيرة بلا نمط واضح تدعم الخطية هنا، والتنبؤ خارج المدى بحذر.", "Slope near two summarizes the relation within data range, small patternless residuals support linearity here, and prediction outside range is cautious."),
          expectedOutput: "revenue = 2.00 * spend + 0.80\nresiduals: [0.2, 0.2, -0.8, 0.2, 0.2]\npredict spend=6: 12.8",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: تسرب المستقبل", "Warning: future leakage"),
          body: p("ميزة محسوبة مما تتنبأ به تعطي دقة وهمية؛ قسّم زمنيًا واسأل عن كل ميزة: هل تُعرف لحظة التنبؤ؟", "A feature computed from what you predict gives illusory accuracy; split by time and ask of each feature: is it known at prediction moment?"),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: تقييم على بيانات التدريب",
          "Mistake: evaluating on training data",
        ),
        body: p(
          "النموذج يحفظ تدريبه فيبدو عبقريًا؛ اختبار لم يُلمس هو الحكم الوحيد.",
          "The model memorises its training and looks brilliant; untouched test data is the only judge.",
        ),
      },
      {
        kind: "warning",
        title: p("خطأ: خلط زمني عشوائي", "Mistake: random time shuffling"),
        body: p(
          "مستقبل في التدريب وماضٍ في الاختبار يسرّب الغد؛ تقسيم زمني للمستقبل اختبارًا.",
          "Future in training and past in test leaks tomorrow; temporal split with future as test.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: متغير من بعد الهدف",
          "Mistake: a feature from after the target",
        ),
        body: p(
          "سبب الإرجاع يتنبأ بالإرجاع كمالًا وهميًا؛ متاح لحظة القرار فقط يدخل النموذج.",
          "Return reason predicts return with fake perfection; only decision-time-available features enter the model.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: انحدار وتقييم بخط أساس",
          "Exercise: regression evaluated against baseline",
        ),
        prompt: p(
          "لبيانات إعلان ومبيعات قسّم زمنيًا وركّب خطًا وقارن MAE بخط أساس متوسط التدريب.",
          "For ad-spend and sales data, split temporally, fit a line, and compare MAE with a training-mean baseline.",
        ),
        requirements: [
          p("تقسيم زمني لا عشوائي.", "Temporal, not random, split."),
          p("MAE نموذج وخط أساس معًا.", "Model and baseline MAE together."),
        ],
        hint: p(
          "np.polyfit بدرجة 1 على التدريب فقط.",
          "np.polyfit degree 1 on training only.",
        ),
        solution: {
          language: "python",
          code: `import numpy as np

ads = np.array([10, 12, 14, 16, 18, 20, 22, 24], dtype=float)
sales = np.array([100, 115, 130, 148, 165, 185, 205, 228], dtype=float)
x_train, y_train, x_test, y_test = ads[:6], sales[:6], ads[6:], sales[6:]
slope, intercept = np.polyfit(x_train, y_train, 1)
pred = intercept + slope * x_test
print("mae", round(np.mean(np.abs(y_test - pred)), 1))
print("baseline", round(np.mean(np.abs(y_test - y_train.mean())), 1))`,
          explanation: p(
            "خط بسيط يهزم متوسط الماضي بوضوح على مستقبل لم يره.",
            "A simple line clearly beats the past mean on an unseen future.",
          ),
        },
      },
      {
        title: p("تمرين: اصطد التسرب", "Exercise: catch the leakage"),
        prompt: p(
          "نموذج تنبؤ بتأخر توصيل يستخدم: مدينة، وزن، شركة شحن، «أيام تأخير فعلية»، «تعويض مدفوع». حدد المسرّب.",
          "A delivery-delay model uses city, weight, carrier, 'actual delay days', 'compensation paid'. Identify leakage.",
        ),
        requirements: [
          p("حكم توقيت لكل متغير.", "A timing verdict per feature."),
          p(
            "إبقاء المتاح لحظة الشحن فقط.",
            "Keep only what is available at shipping time.",
          ),
        ],
        hint: p(
          "ما يُعرف بعد التأخير لا يتنبأ به.",
          "What is known after the delay cannot predict it.",
        ),
        solution: {
          language: "python",
          code: `verdicts = {
    "city": "OK at shipping",
    "weight": "OK at shipping",
    "carrier": "OK at shipping",
    "actual_delay_days": "LEAKAGE: known only after delay",
    "compensation_paid": "LEAKAGE: consequence of delay",
}
for feature, verdict in verdicts.items():
    print(feature, "->", verdict)`,
          explanation: p(
            "متغيران من عواقب الهدف نفسه يصنعان دقة وهمية تنهار إنتاجيًا.",
            "Two features from the target's own consequences manufacture fake accuracy collapsing in production.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "ميل وثابت بلغة عمل ومصاحبة لا قانون سببي.",
        "Slope and intercept in business language; association, not causal law.",
      ),
      p(
        "اختبار لم يُلمس وتقسيم زمني للمستقبل.",
        "Untouched test data and temporal splitting for the future.",
      ),
      p(
        "MAE مفهوم وRMSE يعاقب الكوارث وخط أساس خصم.",
        "MAE understandable, RMSE punishes disasters, baseline is the opponent.",
      ),
      p(
        "تسرب بيانات دقة وهمية يكشفها سؤال التوقيت.",
        "Leakage is fake accuracy exposed by the timing question.",
      ),
      p(
        "لا تنبؤ خارج نطاق ما شاهده النموذج.",
        "No prediction outside the range the model observed.",
      ),
    ],
    glossary: [
      [
        "Linear regression",
        "انحدار خطي: خط يلخص علاقة متغيرين بميل وثابت.",
        "A line summarising two variables with slope and intercept.",
      ],
      [
        "Train/test split",
        "تقسيم تدريب واختبار لم يُلمس حتى التقييم.",
        "Training data and test data untouched until evaluation.",
      ],
      [
        "MAE",
        "متوسط الخطأ المطلق بوحدة البيانات.",
        "Mean absolute error in data units.",
      ],
      [
        "RMSE",
        "جذر متوسط مربع الخطأ يعاقب الأخطاء الكبيرة.",
        "Root mean squared error penalising big misses.",
      ],
      [
        "Data leakage",
        "تسرب: معلومة مستقبل أو هدف تدخل النموذج.",
        "Future or target information entering the model.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: regression vs baseline
import numpy as np

x = np.array([0, 10, 20, 30, 10, 20], dtype=float)
y = np.array([90, 135, 180, 230, 130, 185], dtype=float)
slope, intercept = np.polyfit(x[:4], y[:4], 1)
pred = intercept + slope * x[4:]
print("mae", round(np.mean(np.abs(y[4:] - pred)), 1))`,
    quiz: [
      {
        question: p(
          "نموذج دقته 99% في تنبؤ إرجاع باستخدام «سبب الإرجاع». الحكم؟",
          "A model is 99% accurate predicting returns using 'return reason'. Verdict?",
        ),
        options: [
          p("نموذج عبقري يُنشر فورًا", "Brilliant model; ship immediately"),
          p(
            "تسرب بيانات: المتغير يُعرف بعد الهدف فالدقة وهمية",
            "Data leakage: the feature is known after the target, so accuracy is fake",
          ),
          p("العينة صغيرة فقط", "Sample is merely small"),
          p("يحتاج ألوانًا أفضل", "Needs better colours"),
        ],
        answer: 1,
        explanation: p(
          "سؤال التوقيت يحسم: سبب الإرجاع غير متاح لحظة التنبؤ.",
          "The timing question decides: return reason is unavailable at prediction time.",
        ),
      },
      {
        question: p(
          "تقييم نموذج زمني بخلط عشوائي أعطى خطأ صغيرًا جدًا. الخطر؟",
          "Evaluating a time model with random shuffling gave tiny error. Danger?",
        ),
        options: [
          p("لا خطر", "No danger"),
          p("الخطأ سيكبر عند الرسم", "Error grows when charted"),
          p(
            "مستقبل تسرب إلى التدريب فالتقييم متفائل وهميًا",
            "Future leaked into training, so evaluation is fictitiously optimistic",
          ),
          p("النموذج بطيء", "The model is slow"),
        ],
        answer: 2,
        explanation: p(
          "الزمن يتقسم زمنيًا: ماضٍ تدريبًا ومستقبل اختبارًا كما في الإنتاج.",
          "Time splits temporally: past for training, future for testing, as in production.",
        ),
      },
      {
        question: p(
          "نموذج معقد MAE له 9 وخط أساس متوسط الماضي 9.5. قرار؟",
          "Complex model MAE 9, past-mean baseline 9.5. Decision?",
        ),
        options: [
          p("نفّذ المعقد فورًا", "Ship the complex one immediately"),
          p("احذف خط الأساس", "Delete the baseline"),
          p("زد التعقيد أكثر", "Add more complexity"),
          p(
            "هامش صغير قد لا يبرر كلفة صيانة وشرح؛ وازن قبل التنفيذ",
            "Small margin may not justify maintenance and explanation cost; weigh before shipping",
          ),
        ],
        answer: 3,
        explanation: p(
          "هزيمة خط الأساس شرط لا كفاية؛ الجدوى تشمل كلفة التشغيل والفهم.",
          "Beating the baseline is necessary, not sufficient; viability includes operating and understanding cost.",
        ),
      },
      {
        question: p(
          "ميل انحدار قيمة طلب على خصم يساوي 4.6. تفسير حذر؟",
          "Regression slope of order value on discount is 4.6. Cautious interpretation?",
        ),
        options: [
          p(
            "كل نقطة خصم إضافية تصاحبها قيمة أعلى بنحو 4.6 في البيانات المرصودة، لا سبب مؤكد",
            "Each extra discount point accompanies about 4.6 higher value in observed data, not a confirmed cause",
          ),
          p(
            "الخصم يسبب 4.6 حتمًا لكل عميل",
            "Discount surely causes 4.6 for every customer",
          ),
          p(
            "ارفع الخصم إلى 100% لتعظيم القيمة",
            "Raise discount to 100% to maximise value",
          ),
          p("الثابت غير مهم أبدًا", "Intercept never matters"),
        ],
        answer: 0,
        explanation: p(
          "الميل مصاحبة داخل نطاق مشاهد وبمتغيرات داخلة فقط، والسببية تحتاج تجربة.",
          "Slope is association within the observed range with included variables only; causality needs an experiment.",
        ),
      },
    ],
  }),
];
