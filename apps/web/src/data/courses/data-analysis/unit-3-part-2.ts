import { lesson, type Pair } from "@/data/courses/data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const dataAnalysisUnit3Part2Lessons: CourseLesson[] = [
  lesson({
    slug: "dashboards-reporting-automation",
    title: p(
      "لوحات المؤشرات (Dashboards) والتقارير (Reporting) والأتمتة (Automation): مؤشرات KPI وفحوص جودة (Quality Checks) وتنبيهات (Alerts)",
      "Dashboards, reporting, and automation: KPIs, quality checks, and alerts",
    ),
    summary: p(
      "التحليل الذي لا يصل في وقته لا يقرر: لوحة مؤشرات تجيب أسئلة متكررة بلمحة، وتقرير مجدول يصل قبل اجتماعه، وأتمتة بفحوص جودة وتنبيهات تحرس الأرقام من كسر صامت في خط البيانات.",
      "Analysis that arrives late decides nothing: a dashboard answers recurring questions at a glance, a scheduled report arrives before its meeting, and automation with quality checks and alerts guards numbers against silent pipeline breakage.",
    ),
    duration: "65 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/io.html",
    prerequisites: [
      p(
        "مقاييس KPI وتصور صادق من الدروس السابقة.",
        "KPIs and honest visualization from previous lessons.",
      ),
      p("دفتر قابل لإعادة الإنتاج وGit.", "Reproducible notebooks and Git."),
    ],
    objectives: [
      p(
        "تصميم لوحة: مؤشرات قليلة بتعريف ومقارنة ومسؤول.",
        "Design a dashboard: few metrics with definition, comparison, and owner.",
      ),
      p(
        "أتمتة تقرير مجدول من استخراج إلى تسليم.",
        "Automate a scheduled report from extraction to delivery.",
      ),
      p(
        "بناء فحوص جودة آلية: صفوف ومفقود ونطاقات وتطابق إجماليات.",
        "Build automated quality checks: rows, missing, ranges, total reconciliation.",
      ),
      p(
        "تعريف تنبيهات بحدود ذكية لا ضجيج متكرر.",
        "Define alerts with smart thresholds, not repetitive noise.",
      ),
      p(
        "توثيق تعريف كل مؤشر ومصدره وتاريخ تحديثه.",
        "Document every metric's definition, source, and update time.",
      ),
    ],
    explanation: [
      p(
        "اللوحة الجيدة تجيب أسئلة متكررة معلومة: كيف الإيراد اليوم مقارنة بالهدف والأسبوع الماضي؟ أين التسرب؟ هل البيانات حديثة؟ مؤشرات قليلة مختارة بعناية، كلٌّ بتعريف مكتوب ومقارنة مرجعية ومسؤول يتصرف عند انحرافه. لوحة بثلاثين رسمًا بلا مسؤول مقبرة أرقام يزورها لا أحد بعد أسبوع الإطلاق.",
        "A good dashboard answers known recurring questions: how is revenue today vs target and last week? Where is the leak? Is data fresh? Few carefully chosen metrics, each with a written definition, a reference comparison, and an owner who acts on deviation. A thirty-chart dashboard with no owner is a numbers graveyard nobody visits after launch week.",
      ),
      p(
        "الأتمتة خط أنابيب: استخراج مجدول، تنظيف موثق، فحوص جودة، حساب مؤشرات، تسليم تقرير أو تحديث لوحة، وسجل تشغيل. كل خطوة تفشل صاخبة لا صامتة: إن انكسر المصدر أو نقصت الصفوف توقف التسليم ونبّه المسؤول بدل إرسال أرقام ناقصة بثقة. التقرير الخاطئ في وقته أخطر من تقرير متأخر معلن.",
        "Automation is a pipeline: scheduled extraction, documented cleaning, quality checks, metric computation, report delivery or dashboard update, and a run log. Every step fails loudly, not silently: if the source breaks or rows go missing, delivery stops and the owner is alerted instead of sending incomplete numbers confidently. A wrong report on time is more dangerous than a declared late one.",
      ),
      p(
        "فحوص الجودة الآلية حراس الخط: عدد صفوف ضمن نطاق متوقع، مفقود تحت حد، قيم ضمن نطاقات منطقية، إجمالي التقرير يطابق إجمالي المصدر، وحداثة آخر تحديث. والتنبيه الذكي بحدود ذات معنى عمل وتجميع زمني يمنع إغراقًا يجعل الفريق يتجاهل كل تنبيه، فالتنبيه المتجاهل أسوأ من غيابه لأنه يوهم بالحراسة.",
        "Automated quality checks guard the pipeline: row count in expected range, missing below a limit, values in logical ranges, report total reconciling with source total, and last-update freshness. Smart alerts use business-meaningful thresholds and time aggregation preventing floods that teach the team to ignore every alert—an ignored alert is worse than none because it fakes guardianship.",
      ),
    ],
    sections: [
      {
        title: p(
          "خط تقرير آلي بفحوص جودة",
          "An automated report pipeline with quality checks",
        ),
        paragraphs: [
          p(
            "دالة فحص تعيد قائمة مشاكل: صفوف أقل من حد، مفقود إيراد، قيم سالبة، وإجمالي لا يطابق المصدر. إن وُجدت مشكلة توقف التسليم ونبّه؛ وإن سلمت احسب المؤشرات وسلّم مع تاريخ البيانات وتعريفاتها.",
            "A check function returns a problem list: rows below a floor, missing revenue, negative values, total not reconciling with source. If problems exist, stop delivery and alert; if clean, compute metrics and deliver with data date and definitions.",
          ),
          p(
            "سجل كل تشغيل: وقت وصفوف وفحوص ونتيجة تسليم، فيُدقق أي رقم تاريخي بمصدره ونسخة كوده.",
            "Log every run: time, rows, checks, delivery result, so any historical number audits back to its source and code version.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

def quality_checks(df, source_total):
    problems = []
    if len(df) < 100:
        problems.append("too few rows: " + str(len(df)))
    if df["revenue"].isna().any():
        problems.append("missing revenue")
    if (df["revenue"] < 0).any():
        problems.append("negative revenue")
    if abs(df["revenue"].sum() - source_total) > 0.01:
        problems.append("total mismatch")
    return problems

orders = pd.DataFrame({"revenue": [100.0, 150.0, -20.0] * 40})
print(quality_checks(orders, orders["revenue"].sum()))`,
          explanation: p(
            "فحص يكشف إيرادًا سالبًا فيوقف التسليم قبل وصول رقم فاسد.",
            "The check catches negative revenue, stopping delivery before a corrupt number lands.",
          ),
          expectedOutput: "['negative revenue']",
        },
        table: {
          title: p(
            "قرار: مؤشر لوحة يستحق مكانه؟",
            "Decision: does a dashboard metric earn its place?",
          ),
          headers: [
            p("المعيار", "Criterion"),
            p("سؤال الفحص", "Check question"),
            p("إن فشل", "If it fails"),
          ],
          rows: [
            [
              p("قرار مرتبط", "Linked decision"),
              p("من يتصرف عند انحرافه؟", "Who acts on its deviation?"),
              p("احذفه من اللوحة", "Remove from dashboard"),
            ],
            [
              p("تعريف ثابت", "Fixed definition"),
              p("معادلة ومقام موثقان؟", "Formula and denominator documented?"),
              p("وثّق قبل العرض", "Document before showing"),
            ],
            [
              p("مقارنة مرجعية", "Reference comparison"),
              p("هدف أو فترة أو شريحة؟", "Target, period, or segment?"),
              p("أضف مرجعًا أو احذف", "Add reference or remove"),
            ],
            [
              p("حداثة معلنة", "Declared freshness"),
              p("آخر تحديث ظاهر؟", "Last update visible?"),
              p("اعرض التاريخ دائمًا", "Always show the date"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: فشل صامت في خط البيانات",
            "Warning: silent failure in the data pipeline",
          ),
          body: p(
            "تقرير يصل بأرقام ناقصة دون تنبيه يبني قرارات على وهم؛ افشل صاخبًا وأوقف التسليم عند كسر الفحوص.",
            "A report arriving with incomplete numbers and no alert builds decisions on illusion; fail loudly and stop delivery when checks break.",
          ),
        },
      },
      {
        title: p("تنبيهات ذكية لا ضجيج", "Smart alerts, not noise"),
        paragraphs: [
          p(
            "تنبيه عند انحراف مؤشر عن نطاقه الموسمي المعتاد بأكثر من حد عمل، لا عند كل تذبذب يومي. وجمّع التنبيهات ملخصًا يوميًا إلا الحرج، وراجع شهريًا أي تنبيه لم يُتصرف عليه قط فاحذفه أو أصلح حده.",
            "Alert when a metric deviates from its usual seasonal range beyond a business threshold, not at every daily wobble. Aggregate alerts into a daily summary except critical ones, and monthly review any alert never acted on—delete it or fix its threshold.",
          ),
          p(
            "كل تنبيه يحمل: المؤشر وقيمته ومرجعه ووقته ورابط تحقيق ومسؤولًا. تنبيه بلا سياق صرخة في فراغ يتجاهلها الجميع بعد ثالث مرة.",
            "Every alert carries metric, value, reference, time, investigation link, and owner. A context-free alert is a shout into void everyone ignores by the third time.",
          ),
        ],
        code: {
          language: "python",
          snippet: `today_revenue = 8200
same_weekday_avg = 10000
threshold = 0.15
deviation = today_revenue / same_weekday_avg - 1
if deviation < -threshold:
    print("ALERT revenue", round(deviation * 100, 1),
          "% vs same-weekday average; owner: analytics")
else:
    print("within normal range", round(deviation * 100, 1), "%")`,
          explanation: p(
            "انحراف 18% تحت مرجع موسمي يتجاوز حد 15% فينبّه بسياق.",
            "An 18% dip below the seasonal reference crosses the 15% threshold and alerts with context.",
          ),
          expectedOutput:
            "ALERT revenue -18.0 % vs same-weekday average; owner: analytics",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: تاريخ تحديث على كل لوحة",
            "Tip: an update timestamp on every dashboard",
          ),
          body: p(
            "«آخر تحديث قبل 3 أيام» معلومة قرار بحد ذاتها؛ لوحة بلا تاريخ قد تعرض ماضيًا بثقة حاضر.",
            "'Last updated 3 days ago' is decision information itself; a dateless dashboard may show the past with present confidence.",
          ),
        },
      },
      {
        title: p("لوحة تُستخدم: خمسة مؤشرات وسؤال لكل واحد", "A dashboard that gets used: five indicators and a question each"),
        paragraphs: [
          p("لوحة مؤشرات ناجحة تجيب أسئلة قرار في ثوانٍ: هل ننمو؟ أين نتسرب؟ ما الذي يحتاج تدخلًا اليوم؟ كل مؤشر فيها له تعريف مكتوب ومالك وعتبة تنبيه وفعل عند تجاوزها؛ مؤشر بلا فعل زينة جدارية. في الكود فحص جودة آلي بسيط يسبق النشر: صفوف اليوم موجودة؟ إيراد ضمن مدى معقول؟ لا قيم مفقودة في عمود حرج؟ فشل أي فحص يوقف التقرير وينبّه، لأن لوحة خاطئة واثقة أخطر من لوحة غائبة.", "A successful dashboard answers decision questions in seconds: are we growing? Where do we leak? What needs intervention today? Each indicator has a written definition, an owner, an alert threshold, and an action on breach; an indicator without action is wall decoration. The code's simple automated quality check precedes publishing: today's rows present? Revenue within reasonable range? No missing values in a critical column? Any check failure stops the report and alerts, because a confidently wrong dashboard is more dangerous than an absent one."),
          p("والأتمتة تنقل عملك من نسخ ولصق أسبوعي إلى استثناءات فقط: تقرير يولّد نفسه، وتنبيه عند انحراف مؤشر عن مداه، وسجل تشغيل يثبت ما نُشر ومتى وبأي بيانات. واعرض مقارنة دائمًا: فترة سابقة أو هدف، فرقم وحده لا يقول جيدًا أم سيئًا. وراجع اللوحة كل ربع: مؤشر لم يفتحه أحد أو لم يغيّر قرارًا يُحذف. لوحة بعشرين مؤشرًا لا يقرأها أحد، وخمسة بأسئلة واضحة تقود اجتماعًا.", "Automation moves your work from weekly copy-paste to exceptions only: a self-generating report, an alert when an indicator deviates from its range, and a run log proving what was published, when, with which data. Always show comparison: previous period or target, because a number alone does not say good or bad. Review the dashboard quarterly: an indicator nobody opened or that changed no decision gets deleted. A twenty-indicator dashboard is read by no one; five with clear questions lead a meeting."),
        ],
        code: {
          language: "python",
          snippet: "import pandas as pd\n\ntoday = pd.DataFrame({\"revenue\": [1200.0, 800.0, None], \"orders\": [10, 8, 5]})\nchecks = {\n    \"rows present\": len(today) > 0,\n    \"no missing revenue\": today[\"revenue\"].isna().sum() == 0,\n    \"revenue in range\": today[\"revenue\"].sum() < 1_000_000,\n}\nfor name, ok in checks.items():\n    print(name, \"PASS\" if ok else \"FAIL -> stop report, alert owner\")",
          explanation: p("فحوص جودة آلية قبل النشر توقف تقريرًا فيه إيراد مفقود وتنبّه المالك، بدل لوحة واثقة بأرقام ناقصة.", "Automated quality checks before publishing stop a report with missing revenue and alert the owner, instead of a confident dashboard with incomplete numbers."),
          expectedOutput: "rows present PASS\nno missing revenue FAIL -> stop report, alert owner\nrevenue in range PASS",
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: مؤشر بلا فعل يُحذف", "Tip: an indicator without action is deleted"),
          body: p("كل مؤشر له مالك وعتبة وفعل عند التجاوز؛ ما لا يغيّر قرارًا يخرج من اللوحة في المراجعة الربعية.", "Every indicator has an owner, threshold, and breach action; what changes no decision leaves the dashboard at quarterly review."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: لوحة رسوم بلا مسؤول قرار",
          "Mistake: a chart dashboard with no decision owner",
        ),
        body: p(
          "مؤشر لا يتصرف أحد عند انحرافه زخرفة؛ لكل مؤشر مسؤول وإجراء انحراف.",
          "A metric nobody acts on when it deviates is decoration; every metric needs an owner and deviation action.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: تسليم رغم كسر فحوص الجودة",
          "Mistake: delivering despite broken quality checks",
        ),
        body: p(
          "أرقام ناقصة في وقتها أخطر من تأخير معلن؛ أوقف ونبّه عند أي فحص فاشل.",
          "Incomplete numbers on time are more dangerous than declared delay; stop and alert on any failed check.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: تنبيهات تغرق الفريق",
          "Mistake: alerts flooding the team",
        ),
        body: p(
          "تنبيه كل تذبذب يعلّم التجاهل؛ حدود عمل وتجميع ومراجعة شهرية للتنبيهات الميتة.",
          "Alerting on every wobble teaches ignoring; business thresholds, aggregation, and monthly dead-alert review.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: فحوص جودة لتقرير يومي",
          "Exercise: quality checks for a daily report",
        ),
        prompt: p(
          "اكتب فحوصًا: صفوف دنيا، مفقود حاسم، نطاق قيم، حداثة تاريخ، وتطابق إجمالي.",
          "Write checks: minimum rows, critical missing, value range, date freshness, total reconciliation.",
        ),
        requirements: [
          p(
            "قائمة مشاكل لا استثناء صامت.",
            "A problem list, not a silent exception.",
          ),
          p(
            "فحص حداثة بتاريخ مرجعي.",
            "Freshness check against a reference date.",
          ),
        ],
        hint: p(
          "كل فحص شرط يضيف مشكلة مسماة.",
          "Each check is a condition appending a named problem.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

def checks(df, source_total, ref_date):
    problems = []
    if len(df) < 500:
        problems.append("rows below floor")
    if df["revenue"].isna().mean() > 0.01:
        problems.append("revenue missing above 1%")
    if df["order_date"].max() < ref_date:
        problems.append("stale data")
    if abs(df["revenue"].sum() - source_total) > 1:
        problems.append("total mismatch")
    return problems

df = pd.DataFrame({
    "revenue": [100.0] * 600,
    "order_date": pd.to_datetime(["2026-11-29"] * 600),
})
print(checks(df, 60000, pd.Timestamp("2026-11-29")))`,
          explanation: p(
            "فحوص سليمة تعيد قائمة فارغة فيمر التسليم بثقة موثقة.",
            "Clean checks return an empty list, so delivery proceeds with documented confidence.",
          ),
        },
      },
      {
        title: p("تمرين: صمّم لوحة متجر", "Exercise: design a store dashboard"),
        prompt: p(
          "اختر خمسة مؤشرات لوحة بتعريف ومقارنة ومسؤول لكل، وبرر استبعاد مؤشر مغرٍ واحد.",
          "Choose five dashboard metrics with definition, comparison, and owner each; justify excluding one tempting metric.",
        ),
        requirements: [
          p("خمسة مؤشرات فقط لا ثلاثين.", "Five metrics only, not thirty."),
          p(
            "مسؤول وإجراء انحراف لكل.",
            "Owner and deviation action per metric.",
          ),
        ],
        hint: p(
          "إيراد وتحويل واحتفاظ وتسرب وحداثة بيانات.",
          "Revenue, conversion, retention, leakage, data freshness.",
        ),
        solution: {
          language: "python",
          code: `dashboard = [
    ("net_revenue", "paid revenue net of returns", "vs target and YoY", "sales lead"),
    ("conversion", "paid orders / sessions", "vs 4-week average", "growth lead"),
    ("repeat_rate_90d", "buyers ordering again in 90d", "vs prior cohort", "crm lead"),
    ("checkout_leak", "checkout starts not paid share", "vs device split", "product lead"),
    ("data_freshness", "hours since last update", "under 26h", "analytics"),
]
for metric, definition, compare, owner in dashboard:
    print(metric, "|", definition, "|", compare, "|", owner)
print("Excluded: total page views - no decision owner.")`,
          explanation: p(
            "خمسة مؤشرات بقرار ومسؤول تتفوق على ثلاثين رسمًا يتيمًا.",
            "Five metrics with decisions and owners beat thirty orphan charts.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "لوحة مؤشرات قليلة بتعريف ومقارنة ومسؤول.",
        "A dashboard of few metrics with definition, comparison, owner.",
      ),
      p(
        "أتمتة تفشل صاخبة وتوقف تسليمًا فاسدًا.",
        "Automation fails loudly and stops corrupt delivery.",
      ),
      p(
        "فحوص جودة: صفوف ومفقود ونطاقات وتطابق وحداثة.",
        "Quality checks: rows, missing, ranges, reconciliation, freshness.",
      ),
      p(
        "تنبيهات بحدود عمل وسياق ومسؤول لا ضجيج.",
        "Alerts with business thresholds, context, and owner, not noise.",
      ),
      p(
        "تاريخ تحديث ظاهر على كل لوحة وتقرير.",
        "A visible update timestamp on every dashboard and report.",
      ),
    ],
    glossary: [
      [
        "Dashboard",
        "لوحة مؤشرات تجيب أسئلة متكررة بلمحة.",
        "A metrics board answering recurring questions at a glance.",
      ],
      [
        "Pipeline",
        "خط أنابيب بيانات من استخراج إلى تسليم.",
        "A data flow from extraction to delivery.",
      ],
      [
        "Quality check",
        "فحص جودة آلي يحرس خط البيانات من كسر صامت.",
        "An automated check guarding the pipeline from silent breakage.",
      ],
      [
        "Reconciliation",
        "مطابقة إجمالي التقرير بإجمالي المصدر.",
        "Matching report total against source total.",
      ],
      [
        "Alert threshold",
        "حد تنبيه بمعنى عمل لا كل تذبذب.",
        "A business-meaningful alert limit, not every wobble.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: quality gate before delivery
import pandas as pd

orders = pd.DataFrame({"revenue": [100.0, 150.0, 200.0] * 50})
problems = []
if orders["revenue"].isna().any():
    problems.append("missing revenue")
if (orders["revenue"] < 0).any():
    problems.append("negative revenue")
print("deliver" if not problems else problems)`,
    quiz: [
      {
        question: p(
          "لوحة بثلاثين رسمًا لا يفتحها أحد بعد الإطلاق. العلة الأرجح؟",
          "A thirty-chart dashboard nobody opens after launch. Most likely flaw?",
        ),
        options: [
          p("ألوان غير كافية", "Insufficient colours"),
          p(
            "مؤشرات بلا قرار ومسؤول ومقارنة مرجعية",
            "Metrics with no decision, owner, or reference comparison",
          ),
          p("الشاشة صغيرة", "The screen is small"),
          p("البيانات كثيرة", "Too much data"),
        ],
        answer: 1,
        explanation: p(
          "اللوحة تخدم قرارات متكررة بمسؤولين، لا تعرض كل ما يمكن حسابه.",
          "A dashboard serves recurring decisions with owners, not everything computable.",
        ),
      },
      {
        question: p(
          "انكسر مصدر البيانات والتقرير الآلي أرسل أرقامًا ناقصة بصمت. الإصلاح؟",
          "The data source broke and the automated report silently sent incomplete numbers. Fix?",
        ),
        options: [
          p("إرسال أسرع", "Send faster"),
          p("إخفاء التاريخ", "Hide the date"),
          p(
            "فحوص جودة توقف التسليم وتنبّه المسؤول عند الكسر",
            "Quality checks stopping delivery and alerting the owner on breakage",
          ),
          p("حذف التقرير نهائيًا", "Delete the report forever"),
        ],
        answer: 2,
        explanation: p(
          "الفشل الصاخب مع تأخير معلن أأمن من أرقام فاسدة في وقتها.",
          "Loud failure with declared delay is safer than corrupt numbers on time.",
        ),
      },
      {
        question: p(
          "تنبيهات يومية كثيرة يتجاهلها الفريق كلها. علاج ناضج؟",
          "Many daily alerts the team ignores entirely. Mature remedy?",
        ),
        options: [
          p("تنبيهات أكثر إلحاحًا", "More urgent alerts"),
          p("ألوان أصرخ", "Screaming colours"),
          p("إلغاء كل التنبيهات", "Cancel all alerts"),
          p(
            "حدود عمل وتجميع ملخص ومراجعة تنبيهات ميتة وحذفها",
            "Business thresholds, summary aggregation, and reviewing/deleting dead alerts",
          ),
        ],
        answer: 3,
        explanation: p(
          "التنبيه المتجاهل يوهم بالحراسة؛ قلة ذات معنى تحرس فعلًا.",
          "Ignored alerts fake guardianship; few meaningful ones actually guard.",
        ),
      },
      {
        question: p(
          "مؤشر لوحة بلا تاريخ تحديث ظاهر. خطر قرار؟",
          "A dashboard metric with no visible update timestamp. Decision risk?",
        ),
        options: [
          p(
            "قراءة ماضٍ قديم بثقة حاضر واتخاذ قرار عليه",
            "Reading an old past with present confidence and deciding on it",
          ),
          p("لا خطر إطلاقًا", "No risk at all"),
          p("بطء تحميل فقط", "Only slow loading"),
          p("ألوان باهتة", "Faded colours"),
        ],
        answer: 0,
        explanation: p(
          "الحداثة جزء من معنى الرقم؛ تاريخ ظاهر شرط ثقة أساسي.",
          "Freshness is part of a number's meaning; a visible timestamp is a basic trust condition.",
        ),
      },
    ],
  }),
  lesson({
    slug: "storytelling-ethics-privacy",
    title: p(
      "سرد القصص بالبيانات (Data Storytelling) والأخلاقيات (Ethics) والخصوصية (Privacy): من رؤية (Insight) إلى توصية (Recommendation)",
      "Data storytelling, ethics, and privacy: from insight to recommendation",
    ),
    summary: p(
      "التحليل ينتهي بقرار لا بجدول: قصة بيانات بسياق ورقم وتفسير وتوصية وحدود، وأخلاقيات تمنع التلاعب بالعرض والانتقاء، وخصوصية تحمي بيانات العملاء بتقليل وإخفاء هوية وصلاحيات. الثقة رأس مال المحلّل.",
      "Analysis ends in a decision, not a table: a data story with context, number, interpretation, recommendation, and limits; ethics preventing presentation manipulation and cherry-picking; and privacy protecting customer data through minimisation, anonymisation, and access control. Trust is the analyst's capital.",
    ),
    duration: "60 دقيقة",
    source: "https://www.nist.gov/privacy-framework",
    prerequisites: [
      p(
        "تصور صادق وتجارب ولوحات من الدروس السابقة.",
        "Honest visualization, experiments, and dashboards from previous lessons.",
      ),
      p(
        "موجز تحليل وتعريف مقياس من الدرس الأول.",
        "Analysis brief and metric definition from lesson one.",
      ),
    ],
    objectives: [
      p(
        "بناء قصة: سياق وسؤال ورقم وتفسير وتوصية وحدود.",
        "Build a story: context, question, number, interpretation, recommendation, limits.",
      ),
      p(
        "تقديم عدم يقين وفترات ثقة بلغة يفهمها مدير.",
        "Present uncertainty and confidence intervals in manager-friendly language.",
      ),
      p(
        "كشف تلاعب عرض وانتقاء نتائج في تقارير الآخرين.",
        "Detect presentation manipulation and cherry-picking in others' reports.",
      ),
      p(
        "تطبيق تقليل بيانات وإخفاء هوية وصلاحيات وصول.",
        "Apply data minimisation, anonymisation, and access control.",
      ),
      p(
        "توثيق قرارات تحليل قابلة للتدقيق والمساءلة.",
        "Document analysis decisions for audit and accountability.",
      ),
    ],
    explanation: [
      p(
        "قصة البيانات ليست تجميلًا بل ترتيب حجة: سياق القرار، والسؤال، والرقم الأساسي بمقارنته، وتفسيره وسببه المحتمل، والتوصية بكلفة وأثر متوقع، وحدود ما لا نعرفه. عرض يبدأ بثلاثين جدولًا وينتهي بلا توصية نقل عبء التحليل إلى المدير. ابدأ بالخلاصة ثم الأدلة، فالمدير المشغول يقرأ أول شريحة وآخرها.",
        "A data story is not decoration but argument order: decision context, question, headline number with its comparison, interpretation and likely cause, recommendation with cost and expected effect, and limits of what we do not know. A presentation starting with thirty tables and ending without recommendation transfers the analysis burden to the manager. Start with the conclusion, then evidence—the busy manager reads the first and last slide.",
      ),
      p(
        "عدم اليقين جزء من الرقم: «تحويل أعلى بنحو 0.4 نقطة، وغالبًا بين 0.2 و0.6» أصدق وأفيد من «نجاح مؤكد». إخفاء فترة الثقة وحدود العينة والتعريفات البديلة تلاعب حتى لو صحّت الأرقام. وأخلاقيات المحلّل: لا انتقاء فترة أو شريحة تصنع النتيجة المرغوبة، ولا محور مضلل، ولا دفن نتيجة مخالفة في ملحق.",
        "Uncertainty is part of the number: 'conversion higher by about 0.4 points, likely between 0.2 and 0.6' is honester and more useful than 'confirmed success'. Hiding confidence intervals, sample limits, and alternative definitions is manipulation even if numbers are correct. Analyst ethics: no cherry-picking period or segment manufacturing the desired result, no misleading axis, no burying a contradicting result in an appendix.",
      ),
      p(
        "الخصوصية تصميم لا إضافة لاحقة: اجمع أقل بيانات لازمة للسؤال (Minimisation)، وأخفِ الهوية بتجميع أو حذف معرّفات مباشرة قبل المشاركة، وقيّد الوصول بصلاحيات أقل امتياز، واحتفظ بالبيانات مدة محددة ثم احذف. بيانات عملاء في دفتر مشترك أو ملف مرسل بلا حماية حادثة تنتظر وقتها، وثقة تُفقد مرة لا تُشترى بتقرير جميل.",
        "Privacy is design, not an afterthought: collect the minimum data the question needs, anonymise by aggregation or removing direct identifiers before sharing, restrict access with least-privilege permissions, and retain data for a defined period then delete. Customer data in a shared notebook or unprotected sent file is an incident awaiting its time, and trust lost once is not bought back with a pretty report.",
      ),
    ],
    sections: [
      {
        title: p(
          "من رقم إلى توصية في فقرة",
          "From number to recommendation in one paragraph",
        ),
        paragraphs: [
          p(
            "هيكل فقرة قرار: «تحويل الجوال 2.1% مقابل سطح مكتب 4.3% في نوفمبر، وتسرب دفع الجوال أكبر مرحلة. نوصي بإصلاح دفع الجوال أولًا بتكلفة أسبوعين، وأثر متوقع رفع تحويل عام 0.3–0.5 نقطة بناء على تجربة سابقة. حدّنا: بيانات شهر واحد وقناة إعلان متغيرة». سياق ورقم وتوصية وحدود في أربعة أسطر.",
            "Decision paragraph structure: 'Mobile conversion 2.1% vs desktop 4.3% in November, and mobile checkout is the biggest leak. We recommend fixing mobile checkout first at two weeks' cost, expected effect lifting overall conversion 0.3–0.5 points based on a prior experiment. Our limit: one month of data and a changing ad channel.' Context, number, recommendation, limits in four lines.",
          ),
          p(
            "كل توصية بكلفة وأثر ومدى عدم يقين وموعد قياس لاحق، وإلا فهي أمنية. وقياس ما بعد التنفيذ يغلق دورة العمل من الدرس الأول ويبني سجل مصداقية لتوصياتك القادمة.",
            "Every recommendation carries cost, effect, uncertainty range, and a later measurement date, or it is a wish. Post-implementation measurement closes the workflow cycle from lesson one and builds a credibility record for your next recommendations.",
          ),
        ],
        code: {
          language: "python",
          snippet: `story = {
    "context": "Mobile conversion decision, Nov 2026",
    "finding": "Mobile 2.1% vs desktop 4.3%; checkout is biggest leak",
    "recommendation": "Fix mobile checkout first (2 weeks)",
    "expected": "+0.3 to +0.5 pp overall conversion",
    "limits": "One month of data; ad mix was changing",
    "measure": "Re-check 4 weeks after release",
}
for key, value in story.items():
    print(key, "->", value)`,
          explanation: p(
            "قصة قرار كاملة بحدود وموعد قياس في ستة عناصر.",
            "A complete decision story with limits and measurement date in six elements.",
          ),
          expectedOutput:
            "context -> Mobile conversion decision, Nov 2026\nfinding -> Mobile 2.1% vs desktop 4.3%; checkout is biggest leak\nrecommendation -> Fix mobile checkout first (2 weeks)\nexpected -> +0.3 to +0.5 pp overall conversion\nlimits -> One month of data; ad mix was changing\nmeasure -> Re-check 4 weeks after release",
        },
        table: {
          title: p(
            "قرار: عرض أخلاقي أم تلاعب؟",
            "Decision: ethical presentation or manipulation?",
          ),
          headers: [
            p("الممارسة", "Practice"),
            p("الحكم", "Verdict"),
            p("البديل الصادق", "Honest alternative"),
          ],
          rows: [
            [
              p(
                "فترة منتقاة تصنع نموًا",
                "Cherry-picked period manufacturing growth",
              ),
              p("تلاعب", "Manipulation"),
              p(
                "فترة كاملة وتعليل أي اختيار",
                "Full period, justify any choice",
              ),
            ],
            [
              p("فترة ثقة وحدود معلنة", "Declared interval and limits"),
              p("أخلاقي", "Ethical"),
              p("استمر ووثّق", "Continue and document"),
            ],
            [
              p(
                "نتيجة مخالفة في ملحق مخفي",
                "Contradicting result in hidden appendix",
              ),
              p("تلاعب", "Manipulation"),
              p("عرضها في المتن وتفسيرها", "Show in body and interpret"),
            ],
            [
              p("محور أعمدة مقطوع", "Truncated bar axis"),
              p("تلاعب بصري", "Visual manipulation"),
              p("محور من صفر", "Axis from zero"),
            ],
          ],
        },
        callout: {
          kind: "security",
          title: p(
            "تحذير: أرقام صحيحة وعرض كاذب",
            "Warning: correct numbers, lying presentation",
          ),
          body: p(
            "انتقاء فترة وشريحة ومحور قد يكذب بلا رقم خاطئ واحد؛ أخلاقيات العرض جزء من صحة التحليل.",
            "Cherry-picked period, segment, and axis can lie without one wrong number; presentation ethics are part of analysis correctness.",
          ),
        },
      },
      {
        title: p(
          "خصوصية قبل مشاركة أي جدول",
          "Privacy before sharing any table",
        ),
        paragraphs: [
          p(
            "قبل إرسال جدول عملاء: احذف الاسم والبريد والهاتف، وجمّع لمدينة أو شريحة إن كفى السؤال، وافحص مجموعات صغيرة قد تعرّف شخصًا وحيدًا في مدينة نادرة. المعرّف المحذوف وحده لا يكفي إن بقيت تركيبة نادرة تكشف صاحبها.",
            "Before sending a customer table: remove name, email, and phone; aggregate to city or segment if the question allows; and check small groups that may identify a lone person in a rare city. Removing the identifier alone is insufficient if a rare combination still exposes its owner.",
          ),
          p(
            "شارك عبر قناة محمية بصلاحيات محددة ومدة احتفاظ معلنة، وسجّل من استلم ماذا ومتى. الخصوصية إجراء موثق لا نية حسنة.",
            "Share through a protected channel with defined permissions and declared retention, and log who received what and when. Privacy is a documented procedure, not good intentions.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

customers = pd.DataFrame({
    "name": ["Sara", "Omar", "Lina"],
    "email": ["sara@example.com", "omar@example.com", "lina@example.com"],
    "city": ["Cairo", "Cairo", "Riyadh"],
    "revenue": [500.0, 300.0, 900.0],
})
shared = (customers.drop(columns=["name", "email"])
          .groupby("city")["revenue"].agg(["size", "sum"]))
print(shared.to_dict("index"))`,
          explanation: p(
            "تجميع بمدينة بلا معرّفات مباشرة يجيب السؤال ويحمي الأشخاص.",
            "City aggregation without direct identifiers answers the question and protects people.",
          ),
          expectedOutput:
            "{'Cairo': {'size': 2, 'sum': 800.0}, 'Riyadh': {'size': 1, 'sum': 900.0}}",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: مجموعة من شخص واحد",
            "Warning: a group of one person",
          ),
          body: p(
            "مدينة بعميل واحد في جدول مجمّع تكشف إيراده عمليًا؛ ادمج المجموعات الصغيرة أو احجبها بحد أدنى معلن.",
            "A city with one customer in an aggregated table effectively reveals their revenue; merge small groups or suppress them with a declared minimum.",
          ),
        },
      },
      {
        title: p("من رقم إلى توصية: هيكل قصة بيانات في أربع جمل", "From number to recommendation: a data story structure in four sentences"),
        paragraphs: [
          p("قصة بيانات مقنعة أربع جمل بترتيب صارم: سياق يهم القارئ، ورؤية برقم ودليل، ومعنى يربط الرقم بكلفة أو فرصة، وتوصية بفعل ومالك وموعد وقياس نجاح. مثال: «تسرب التسجيل أكبر مرحلة فقدًا بستمئة من ألف؛ إصلاحه بنقطة واحدة يضيف نحو أربعين عميلًا شهريًا؛ نقترح تبسيط النموذج هذا الربع بمالك فريق النمو وقياس تحويل تسجيل قبل وبعد». لاحظ أن كل ادعاء برقم، وكل توصية قابلة للقياس والمساءلة.", "A convincing data story is four sentences in strict order: context the reader cares about, insight with number and evidence, meaning linking the number to cost or opportunity, and a recommendation with action, owner, date, and success measure. Example: 'registration leak is the largest loss stage at six hundred of a thousand; fixing one point adds about forty customers monthly; we propose simplifying the form this quarter, owned by the growth team, measuring registration conversion before and after.' Notice every claim has a number, and every recommendation is measurable and accountable."),
          p("والأخلاقيات ليست فقرة أخيرة: لا تنتقِ فترة تجمّل نتيجتك، ولا تخفِ شريحة متضررة خلف متوسط، ولا تعرض بيانات شخصية أكثر مما يحتاج القرار. الخصوصية تصميم: جمّع بدل أفراد، وقلّل الاحتفاظ، وحدّد وصولًا بحاجة، ووثّق أساسًا قانونيًا للمعالجة. ومحلل يضخّم أثرًا ليرضي طالب التقرير يبيع ثقته مرة واحدة؛ سمعة الصدق الرقمي أصل مهني يتراكم ولا يُشترى. اختم كل قصة بحدودها: ما الذي لا تثبته البيانات؟ جملة حدود واحدة ترفع مصداقية كل ما قبلها.", "Ethics is not a final paragraph: do not cherry-pick a period beautifying your result, hide a harmed segment behind an average, or expose more personal data than the decision needs. Privacy is design: aggregate instead of individuals, minimize retention, limit access by need, and document a legal basis for processing. An analyst inflating an effect to please the report requester sells their trust once; a reputation for numeric honesty is a professional asset that accumulates and cannot be bought. End every story with its limits: what does the data not prove? One limits sentence raises the credibility of everything before it."),
        ],
        code: {
          language: "python",
          snippet: "# impact estimate behind the recommendation sentence\nvisitors, reg_rate_now, reg_rate_target = 1000, 0.40, 0.44\npay_rate = 0.20  # registered -> paid, from funnel\nnow = visitors * reg_rate_now * pay_rate\ntarget = visitors * reg_rate_target * pay_rate\nprint(f\"paying customers now {now:.0f}, target {target:.0f}, gain {target-now:.0f}/month\")",
          explanation: p("تقدير أثر التوصية بحساب قمع بسيط يحوّل «حسّنوا التسجيل» إلى مكسب شهري مقاس قابل للمساءلة بعد التنفيذ.", "Estimating the recommendation's impact with simple funnel arithmetic turns 'improve registration' into a measured monthly gain accountable after execution."),
          expectedOutput: "paying customers now 80, target 88, gain 8/month",
        },
        callout: {
          kind: "note",
          title: p("ملاحظة: جملة الحدود", "Note: the limits sentence"),
          body: p("اختم قصتك بما لا تثبته البيانات؛ حدود معلنة ترفع مصداقية كل رقم قبلها.", "End your story with what the data does not prove; declared limits raise the credibility of every number before them."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: عرض جداول بلا توصية",
          "Mistake: presenting tables with no recommendation",
        ),
        body: p(
          "نقل عبء القرار للمدير إخلال بدور المحلّل؛ خلاصة وتوصية وحدود أولًا.",
          "Transferring the decision burden to the manager fails the analyst's role; conclusion, recommendation, limits first.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: يقين زائف بلا فترة ثقة",
          "Mistake: false certainty with no confidence interval",
        ),
        body: p(
          "رقم نقطة وحده يوهم بدقة غير موجودة؛ مدى عدم يقين بلغة بسيطة دائمًا.",
          "A point number alone fakes precision that does not exist; an uncertainty range in simple language, always.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: مشاركة بيانات عملاء خام",
          "Mistake: sharing raw customer data",
        ),
        body: p(
          "أسماء وبريد في ملف متداول حادثة خصوصية؛ تقليل وتجميع وصلاحيات قبل أي مشاركة.",
          "Names and emails in a circulating file are a privacy incident; minimisation, aggregation, and permissions before any sharing.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: اكتب فقرة قرار",
          "Exercise: write a decision paragraph",
        ),
        prompt: p(
          "من أرقام قمع وتجربة اكتب قصة بسياق ورقم وتوصية وكلفة وحدود وموعد قياس.",
          "From funnel and experiment numbers write a story with context, number, recommendation, cost, limits, and measurement date.",
        ),
        requirements: [
          p("ستة عناصر قصة كاملة.", "Six complete story elements."),
          p(
            "عدم يقين بمدى لا يقين زائف.",
            "Uncertainty as a range, not false certainty.",
          ),
        ],
        hint: p(
          "ابدأ بالخلاصة لا بالجدول.",
          "Start with the conclusion, not the table.",
        ),
        solution: {
          language: "python",
          code: `paragraph = (
    "Checkout leak is our biggest funnel loss (25% product-to-cart). "
    "A clearer buy button lifted conversion +0.4pp (likely 0.2-0.6) in a 2-week test. "
    "Recommend shipping it (3 days cost), guarding return rate. "
    "Limit: test ran in a sale week. Re-measure 4 weeks after release."
)
print(paragraph)`,
          explanation: p(
            "فقرة واحدة تحمل قرارًا وأدلته وحدوده وموعد التحقق منه.",
            "One paragraph carrying a decision, its evidence, limits, and verification date.",
          ),
        },
      },
      {
        title: p(
          "تمرين: أخفِ هوية جدول مشاركة",
          "Exercise: anonymise a sharing table",
        ),
        prompt: p(
          "حوّل جدول عملاء بأسماء وبريد ومدينة وإيراد إلى جدول مشاركة آمن بمجموعات لا تقل عن ثلاثة.",
          "Turn a customer table with names, emails, city, and revenue into a safe sharing table with groups of at least three.",
        ),
        requirements: [
          p("حذف معرّفات مباشرة.", "Remove direct identifiers."),
          p(
            "حجب أو دمج مجموعات أصغر من ثلاثة.",
            "Suppress or merge groups smaller than three.",
          ),
        ],
        hint: p(
          "تجميع مدينة ثم تصفية size >= 3.",
          "Group by city, then filter size >= 3.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

customers = pd.DataFrame({
    "name": ["A", "B", "C", "D", "E"],
    "email": ["a@x.com", "b@x.com", "c@x.com", "d@x.com", "e@x.com"],
    "city": ["Cairo", "Cairo", "Cairo", "Riyadh", "Dubai"],
    "revenue": [100.0, 200.0, 300.0, 900.0, 800.0],
})
shared = (customers.drop(columns=["name", "email"])
          .groupby("city")["revenue"].agg(["size", "sum"])
          .query("size >= 3"))
print(shared.to_dict("index"))`,
          explanation: p(
            "مدينتان بعميل وحيد حُجبتا فلا ينكشف إيراد شخص بعينه.",
            "Two single-customer cities are suppressed so no individual's revenue is exposed.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "قصة قرار: سياق ورقم وتفسير وتوصية وحدود.",
        "A decision story: context, number, interpretation, recommendation, limits.",
      ),
      p(
        "عدم يقين بمدى لغة بسيطة لا يقين زائف.",
        "Uncertainty as a simple-language range, not false certainty.",
      ),
      p(
        "انتقاء ومحور مضلل ودفن مخالف تلاعب.",
        "Cherry-picking, misleading axes, and burying contradictions are manipulation.",
      ),
      p(
        "خصوصية: تقليل وتجميع وصلاحيات واحتفاظ محدد.",
        "Privacy: minimisation, aggregation, permissions, defined retention.",
      ),
      p(
        "قياس بعد تنفيذ يبني مصداقية توصياتك.",
        "Post-implementation measurement builds your recommendations' credibility.",
      ),
    ],
    glossary: [
      [
        "Data storytelling",
        "سرد بيانات: حجة مرتبة من سياق إلى توصية وحدود.",
        "An ordered argument from context to recommendation and limits.",
      ],
      [
        "Insight",
        "رؤية: تفسير رقم يغير فهمًا أو قرارًا.",
        "An interpretation of a number that changes understanding or decision.",
      ],
      [
        "Anonymisation",
        "إخفاء هوية بحذف معرّفات وتجميع وحجب صغار.",
        "Removing identifiers, aggregating, and suppressing small groups.",
      ],
      [
        "Data minimisation",
        "تقليل بيانات: جمع أقل لازم للسؤال فقط.",
        "Collecting only the minimum the question needs.",
      ],
      [
        "Least privilege",
        "أقل امتياز: صلاحيات بقدر الحاجة فقط.",
        "Permissions only as broad as the need requires.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: safe sharing aggregate
import pandas as pd

customers = pd.DataFrame({
    "city": ["Cairo", "Cairo", "Cairo", "Riyadh"],
    "revenue": [100.0, 200.0, 300.0, 900.0],
})
shared = (customers.groupby("city")["revenue"]
          .agg(["size", "sum"]).query("size >= 3"))
print(shared)`,
    quiz: [
      {
        question: p(
          "عرض تحليل يبدأ بثلاثين جدولًا وينتهي بلا توصية. الخلل؟",
          "An analysis presentation starts with thirty tables and ends with no recommendation. Flaw?",
        ),
        options: [
          p(
            "نقل عبء القرار للمدير؛ ابدأ بخلاصة وتوصية وحدود ثم أدلة",
            "Decision burden transferred to the manager; start with conclusion, recommendation, limits, then evidence",
          ),
          p("جداول قليلة", "Too few tables"),
          p("ألوان ناقصة", "Missing colours"),
          p("لا خلل إطلاقًا", "No flaw at all"),
        ],
        answer: 0,
        explanation: p(
          "قصة البيانات حجة قرار مرتبة لا أرشيف جداول يفسره القارئ وحده.",
          "A data story is an ordered decision argument, not a table archive the reader interprets alone.",
        ),
      },
      {
        question: p(
          "أرقام صحيحة وفترة منتقاة تصنع نموًا ومحور مقطوع. الحكم الأخلاقي؟",
          "Correct numbers, cherry-picked period manufacturing growth, truncated axis. Ethical verdict?",
        ),
        options: [
          p("سليم لأن الأرقام صحيحة", "Fine because numbers are correct"),
          p(
            "تلاعب عرض يكذب بلا رقم خاطئ",
            "Presentation manipulation lying without a wrong number",
          ),
          p("تسويق مشروع دائمًا", "Always legitimate marketing"),
          p("يحتاج ألوانًا فقط", "Needs only colours"),
        ],
        answer: 1,
        explanation: p(
          "صدق التحليل يشمل العرض والانتقاء لا الحساب وحده.",
          "Analysis honesty includes presentation and selection, not computation alone.",
        ),
      },
      {
        question: p(
          "جدول مشاركة مجمّع بمدينة فيها عميل واحد وإيراده ظاهر. خطر؟",
          "A shared aggregated table has a one-customer city with revenue visible. Risk?",
        ),
        options: [
          p("لا خطر بعد حذف الاسم", "No risk after removing the name"),
          p("بطء ملف فقط", "Only file slowness"),
          p(
            "كشف عملي لإيراد شخص؛ ادمج أو احجب مجموعات صغيرة بحد معلن",
            "Practical exposure of one person's revenue; merge or suppress small groups with a declared minimum",
          ),
          p("ازدواج صفوف", "Row duplication"),
        ],
        answer: 2,
        explanation: p(
          "إخفاء الهوية يفحص التركيبات النادرة لا المعرّفات المباشرة وحدها.",
          "Anonymisation checks rare combinations, not direct identifiers alone.",
        ),
      },
      {
        question: p(
          "صياغة أثر تجربة لمدير بصدق وفائدة؟",
          "Honest, useful phrasing of an experiment effect for a manager?",
        ),
        options: [
          p("«نجاح مؤكد 100%»", "'100% confirmed success'"),
          p("«p صغيرة إذن نفّذ»", "'Small p, therefore ship'"),
          p("«الأثر 0.400000 نقطة»", "'Effect 0.400000 points'"),
          p(
            "«نحو +0.4 نقطة، وغالبًا بين 0.2 و0.6، بحدود كذا وقياس لاحق»",
            "'About +0.4 points, likely 0.2 to 0.6, with these limits and later measurement'",
          ),
        ],
        answer: 3,
        explanation: p(
          "مدى عدم يقين وحدود وموعد قياس يجعل الرقم قابلًا لقرار مسؤول.",
          "An uncertainty range, limits, and measurement date make the number fit for a responsible decision.",
        ),
      },
    ],
  }),
  lesson({
    slug: "capstone-data-analysis-project",
    title: p(
      "المشروع الختامي (Capstone Project): تحليل مبيعات متجر كامل (Complete Store Sales Analysis) بروبرك 100 نقطة (100-Point Rubric)",
      "Capstone project: complete store sales analysis with a 100-point rubric",
    ),
    summary: p(
      "مشروع ختامي يجمع الكورس كله: موجز قرار، استخراج SQL وتنظيف موثق، استكشاف وإحصاء وتصور، تقسيم وأفواج وقمع، تجربة أو تنبؤ حذر، ولوحة وتقرير قصة بخصوصية محمية. روبرك 100 نقطة وبوابة 60% وشهادة إتمام.",
      "A capstone gathering the whole course: decision brief, SQL extraction and documented cleaning, exploration, statistics, and visualization, segmentation, cohorts, and funnel, a cautious experiment or forecast, and a dashboard with a privacy-protected story report. A 100-point rubric, 60% gate, and completion certificate.",
    ),
    duration: "180 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/index.html",
    prerequisites: [
      p(
        "كل وحدات الكورس الثلاث وبواباتها 60%.",
        "All three course units and their 60% gates.",
      ),
      p(
        "دفتر قابل لإعادة الإنتاج وGit وبيئة مثبتة.",
        "Reproducible notebook, Git, and pinned environment.",
      ),
    ],
    objectives: [
      p(
        "تنفيذ دورة تحليل كاملة من موجز إلى توصية وقياس لاحق.",
        "Execute a full analysis cycle from brief to recommendation and later measurement.",
      ),
      p(
        "دمج SQL وpandas وتصور وتقسيم في تقرير واحد متماسك.",
        "Integrate SQL, pandas, visualization, and segmentation in one coherent report.",
      ),
      p(
        "توثيق تنظيف وتعريفات وحدود وخصوصية قابلة للتدقيق.",
        "Document cleaning, definitions, limits, and privacy auditably.",
      ),
      p(
        "تقديم لوحة مؤشرات وقصة قرار لجمهور عمل.",
        "Present a KPI dashboard and decision story to a business audience.",
      ),
      p(
        "تقييم ذاتي بروبرك 100 وبوابة اجتياز 60%.",
        "Self-assess with the 100-point rubric and 60% pass gate.",
      ),
    ],
    explanation: [
      p(
        "المشروع: متجر إلكتروني يريد قرارًا واحدًا من ثلاثة: أين يستثمر نموًا، وأي شريحة يحتفظ بها، وأي تسرب قمع يصلح أولًا. تبدأ بموجز يختار قرارًا وسؤالًا ومقياسًا أوليًا، ثم تستخرج طلبات وعملاء ومنتجات بـSQL، وتنظف بتوثيق، وتستكشف توزيعات ومقارنات، وتصور باتجاهات ومحاور، وتقسّم RFM وأفواجًا وقمعًا بحسب سؤالك.",
        "The project: an online store wants one of three decisions—where to invest for growth, which segment to retain, or which funnel leak to fix first. You start with a brief choosing a decision, question, and primary metric, then extract orders, customers, and products with SQL, clean with documentation, explore distributions and comparisons, visualise trends and pivots, and segment with RFM, cohorts, and funnel according to your question.",
      ),
      p(
        "ثم طبقة قرار: تجربة A/B مصممة أو مقروءة بفترة ثقة وحراسة، أو تنبؤ انحداري بتقييم اختبار وخط أساس وفحص تسرب. وتختم بلوحة مؤشرات قليلة وتقرير قصة: خلاصة أولًا، أدلة، توصية بكلفة وأثر ومدى، حدود، وموعد قياس بعد تنفيذ. الخصوصية شرط قبول: لا معرّفات عملاء في أي مخرج مشارك.",
        "Then a decision layer: an A/B experiment designed or read with confidence interval and guardrails, or a regression forecast with test evaluation, baseline, and leakage check. You finish with a small KPI dashboard and story report: conclusion first, evidence, recommendation with cost, effect, and range, limits, and post-implementation measurement date. Privacy is an acceptance condition: no customer identifiers in any shared output.",
      ),
      p(
        "الروبرك 100 نقطة: موجز وسؤال ومقياس 15، استخراج وتنظيف موثق 20، استكشاف وإحصاء وتصور صادق 20، تقسيم وأفواج وقمع 15، تجربة أو تنبؤ سليم منهجيًا 15، لوحة وقصة وتوصية وخصوصية 15. بوابة الاجتياز 60% كوحدات الكورس، وشهادة إتمام عند تجاوزها مع دفتر يعاد تشغيله من الصفر.",
        "The rubric is 100 points: brief, question, and metric 15; extraction and documented cleaning 20; exploration, statistics, and honest visualization 20; segmentation, cohorts, and funnel 15; methodologically sound experiment or forecast 15; dashboard, story, recommendation, and privacy 15. The pass gate is 60% like the course units, with a completion certificate on passing and a notebook that re-runs from scratch.",
      ),
    ],
    sections: [
      {
        title: p(
          "خطة تنفيذ المشروع مرحلة مرحلة",
          "Project execution plan stage by stage",
        ),
        paragraphs: [
          p(
            "ست مراحل بترتيب الدورة: موجز، استخراج وتنظيف، استكشاف وتصور، تقسيم وقمع، تجربة أو تنبؤ، لوحة وقصة. كل مرحلة مخرج قابل للفحص: موجز مكتوب، سجل تنظيف، رسوم موثقة، جداول شرائح، قراءة فترة ثقة أو تقييم اختبار، وتقرير نهائي.",
            "Six stages in workflow order: brief, extraction and cleaning, exploration and visualization, segmentation and funnel, experiment or forecast, dashboard and story. Each stage has a checkable output: written brief, cleaning log, documented charts, segment tables, interval reading or test evaluation, and final report.",
          ),
          p(
            "لا تقفز لمرحلة قبل فحص سابقتها: تنظيف غير موثق يفسد كل ما بعده، وسؤال غامض يجعل أجمل رسم بلا قيمة قرار.",
            "Never jump a stage before checking the previous: undocumented cleaning corrupts everything after it, and a vague question makes the prettiest chart decision-worthless.",
          ),
        ],
        code: {
          language: "python",
          snippet: `rubric = {
    "brief_question_metric": 15,
    "extraction_cleaning": 20,
    "eda_stats_visuals": 20,
    "segmentation_cohorts_funnel": 15,
    "experiment_or_forecast": 15,
    "dashboard_story_privacy": 15,
}
print("total", sum(rubric.values()), "pass gate", 60)`,
          explanation: p(
            "روبرك 100 موزع على مراحل الدورة وبوابة اجتياز 60%.",
            "A 100-point rubric across workflow stages with a 60% pass gate.",
          ),
          expectedOutput: "total 100 pass gate 60",
        },
        table: {
          title: p(
            "روبرك المشروع الختامي 100 نقطة",
            "Capstone rubric: 100 points",
          ),
          headers: [
            p("المكوّن", "Component"),
            p("النقاط", "Points"),
            p("دليل القبول", "Acceptance evidence"),
          ],
          rows: [
            [
              p("موجز وسؤال ومقياس أولي", "Brief, question, primary metric"),
              p("15", "15"),
              p(
                "قرار ومعادلة ومقارنة مكتوبة",
                "Written decision, formula, comparison",
              ),
            ],
            [
              p(
                "استخراج SQL وتنظيف موثق",
                "SQL extraction, documented cleaning",
              ),
              p("20", "20"),
              p(
                "سجل صفوف وقرارات وحبة معلنة",
                "Row log, decisions, declared grain",
              ),
            ],
            [
              p("استكشاف وإحصاء وتصور صادق", "EDA, statistics, honest visuals"),
              p("20", "20"),
              p(
                "توزيعات ومقارنات ورسوم موثقة",
                "Distributions, comparisons, documented charts",
              ),
            ],
            [
              p("تقسيم وأفواج وقمع", "Segmentation, cohorts, funnel"),
              p("15", "15"),
              p(
                "شرائح بإجراء ومقام فوج ثابت",
                "Segments with action, fixed cohort denominator",
              ),
            ],
            [
              p("تجربة أو تنبؤ سليم", "Sound experiment or forecast"),
              p("15", "15"),
              p(
                "فترة ثقة وحراسة أو اختبار وخط أساس",
                "Interval and guardrails, or test and baseline",
              ),
            ],
            [
              p("لوحة وقصة وخصوصية", "Dashboard, story, privacy"),
              p("15", "15"),
              p(
                "توصية وحدود ولا معرّفات عملاء",
                "Recommendation, limits, no customer identifiers",
              ),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: دفتر لا يعاد تشغيله لا يُقبل",
            "Warning: a notebook that does not re-run is not accepted",
          ),
          body: p(
            "Restart & Run All من الصفر شرط تسليم؛ نتيجة رهينة حالة مختبئة لا تُقيّم ولا تُصدق.",
            "Restart & Run All from scratch is a delivery condition; a result hostage to hidden state is neither graded nor believed.",
          ),
        },
      },
      {
        title: p(
          "تسليم وتقييم وقياس لاحق",
          "Delivery, assessment, and later measurement",
        ),
        paragraphs: [
          p(
            "حزمة التسليم: دفتر قابل لإعادة التشغيل، ملف SQL، تقرير قصة قصير، لوحة مؤشرات، وسجل تنظيف وتعريفات. قيّم نفسك بالروبرك بندًا بندًا بدليل لكل نقطة، وما دون 60% يعيد المرحلة الأضعف لا المشروع كله.",
            "Delivery package: re-runnable notebook, SQL file, short story report, KPI dashboard, cleaning and definitions log. Self-assess rubric item by item with evidence per point; below 60% redo the weakest stage, not the whole project.",
          ),
          p(
            "بعد التوصية حدد موعد قياس أثرها بالمقياس الأولي نفسه، وسجل النتيجة مهما كانت. محلّل يقيس توصياته يتعلم أسرع ويُصدق أكثر في كل قرار تالٍ.",
            "After the recommendation set a date to measure its effect with the same primary metric, and record the result whatever it is. An analyst who measures their recommendations learns faster and is believed more in every next decision.",
          ),
        ],
        code: {
          language: "python",
          snippet: `scores = {
    "brief_question_metric": 13,
    "extraction_cleaning": 17,
    "eda_stats_visuals": 16,
    "segmentation_cohorts_funnel": 12,
    "experiment_or_forecast": 12,
    "dashboard_story_privacy": 13,
}
total = sum(scores.values())
print("score", total, "passed" if total >= 60 else "redo weakest stage")`,
          explanation: p(
            "تقييم ذاتي بدليل لكل بند ومجموع يتجاوز بوابة 60%.",
            "Self-assessment with evidence per item and a total clearing the 60% gate.",
          ),
          expectedOutput: "score 83 passed",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: معرض أعمال من المشروع",
            "Tip: a portfolio piece from the project",
          ),
          body: p(
            "انشر نسخة مجهولة الهوية من التقرير والدفتر في معرض أعمالك؛ مشروع كامل موثق أقوى من شهادات أدوات مجردة.",
            "Publish an anonymised version of the report and notebook in your portfolio; a complete documented project beats abstract tool certificates.",
          ),
        },
      },
      {
        title: p("بوابات مشروعك الختامي من سؤال إلى توصية", "Your capstone gates from question to recommendation"),
        paragraphs: [
          p("مشروع تحليل مبيعات متجر كامل يُبنى ببوابات: سؤال عمل مكتوب بمقياس وفترة وقرار مرتبط، ثم بيانات مفحوصة ومنظفة بسجل قرارات، ثم استكشاف بأسئلة وفرضيات، ثم تحليل يجيب — تقسيم وقمع وسلسلة زمنية واختبار أو انحدار بحسب السؤال — ثم قصة وتوصية بمالك وقياس. كل بوابة دليل: جدول فحص، سجل تنظيف، رسم بعنوان نتيجة، رقم بأثر. قفز بوابة يظهر في العرض النهائي كسؤال لا تستطيع إجابته.", "A complete store sales analysis project builds by gates: a written business question with metric, period, and linked decision; then inspected, cleaned data with a decision log; then exploration with questions and hypotheses; then analysis that answers — segmentation, funnel, time series, and a test or regression as the question demands; then story and recommendation with owner and measure. Each gate is evidence: an inspection table, cleaning log, chart with conclusion title, number with impact. Skipping a gate appears in the final presentation as a question you cannot answer."),
          p("والتقييم الصادق بدليل لكل بند: سؤال واضح، بيانات موثقة النسب، تنظيف مسجل، مقاييس مناسبة بشرائح، تصور صادق المحاور، توصية مقاسة الأثر، وحدود معلنة. مشروع بمتجر واحد عميق أقوى من خمسة أسئلة سطحية. واعرض كمحلل لا كطالب: ابدأ بالنتيجة والتوصية، ثم الدليل، ثم المنهج عند السؤال. واختم بما ستفعله ببيانات أكثر أو زمن أطول. هذا هو منتج الكورس: حكم تحليلي يحوّل جداول خام إلى قرار يتحمل المساءلة.", "Honest evaluation with evidence per item: clear question, documented data lineage, logged cleaning, suitable metrics with segments, honest-axis visualization, impact-measured recommendation, declared limits. One deep store project beats five shallow questions. Present as an analyst, not a student: start with result and recommendation, then evidence, then method when asked. End with what you would do with more data or time. That is the course's product: analytical judgment turning raw tables into an accountable decision."),
        ],
        code: {
          language: "python",
          snippet: "gates = [\n    (\"question\", \"business question + metric + period + decision\"),\n    (\"data\", \"inspected, cleaned, decision log written\"),\n    (\"explore\", \"written questions, distributions, hypotheses\"),\n    (\"analyse\", \"segmentation / funnel / time series as needed\"),\n    (\"recommend\", \"action + owner + measured impact + limits\"),\n]\nfor i, (name, evidence) in enumerate(gates, 1):\n    print(f\"gate {i} {name}: {evidence}\")",
          explanation: p("خمس بوابات بدليل مكتوب تنقل المشروع من سؤال عمل إلى توصية مقاسة، وتمنع قفز مرحلة ينهار عند العرض.", "Five gates with written evidence move the project from business question to measured recommendation, preventing a stage skip that collapses at presentation."),
          expectedOutput: "gate 1 question: business question + metric + period + decision\ngate 2 data: inspected, cleaned, decision log written\ngate 3 explore: written questions, distributions, hypotheses\ngate 4 analyse: segmentation / funnel / time series as needed\ngate 5 recommend: action + owner + measured impact + limits",
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: ابدأ بالنتيجة", "Tip: start with the result"),
          body: p("اعرض التوصية وأثرها أولًا ثم الدليل ثم المنهج؛ ترتيب العرض نفسه رسالة مهنية.", "Present the recommendation and its impact first, then evidence, then method; presentation order itself is a professional message."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: مشروع بلا سؤال قرار واحد",
          "Mistake: a project with no single decision question",
        ),
        body: p(
          "تحليل كل شيء يجيب لا شيء؛ موجز بقرار واحد ومقياس أولي يقود كل المراحل.",
          "Analysing everything answers nothing; a brief with one decision and primary metric leads every stage.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: رسوم جميلة بلا تعريفات وحدود",
          "Mistake: pretty charts with no definitions or limits",
        ),
        body: p(
          "جمال بلا تعريف مقياس وفترة ومصدر وحدود زخرفة لا دليل قرار.",
          "Beauty without metric definition, period, source, and limits is decoration, not decision evidence.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: معرّفات عملاء في التسليم",
          "Mistake: customer identifiers in the delivery",
        ),
        body: p(
          "أسماء وبريد في دفتر أو تقرير مشارك فشل خصوصية يوقف القبول مهما جادت الأرقام.",
          "Names and emails in a shared notebook or report are a privacy failure halting acceptance however good the numbers.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: موجز مشروعك", "Exercise: your project brief"),
        prompt: p(
          "اكتب موجز مشروعك: قرار وسؤال ومقياس أولي بمعادلة وفترة ومقارنة وحد تصرف.",
          "Write your project brief: decision, question, primary metric with formula, period, comparison, action threshold.",
        ),
        requirements: [
          p(
            "قرار واحد من قرارات المتجر الثلاثة.",
            "One of the store's three decisions.",
          ),
          p(
            "جملة إذا كانت النتيجة كذا سنفعل كذا.",
            "An if-result-then-action sentence.",
          ),
        ],
        hint: p(
          "ابدأ من الدرس الأول: القرار قبل الأداة.",
          "Start from lesson one: decision before tool.",
        ),
        solution: {
          language: "python",
          code: `brief = {
    "decision": "Which funnel leak to fix first?",
    "question": "Where do mobile shoppers drop most?",
    "metric": "stage_conversion = users_next / users_current",
    "period": "Nov 2026 vs Oct 2026, by device",
    "action": "Biggest relative leak gets the next sprint.",
}
for key, value in brief.items():
    print(key, "->", value)`,
          explanation: p(
            "موجز يقود كل مرحلة لاحقة ويمنع تحليل كل شيء ولا شيء.",
            "A brief leading every later stage and preventing analysing everything and nothing.",
          ),
        },
      },
      {
        title: p(
          "تمرين: قيّم مشروعك بالروبرك",
          "Exercise: grade your project with the rubric",
        ),
        prompt: p(
          "امنح كل بند روبرك نقاطه بدليل مكتوب، واحسب المجموع وقارنه ببوابة 60%.",
          "Award each rubric item its points with written evidence; total it and compare with the 60% gate.",
        ),
        requirements: [
          p(
            "دليل لكل بند لا رقم وحده.",
            "Evidence per item, not a number alone.",
          ),
          p(
            "خطة إعادة للمرحلة الأضعف إن لزم.",
            "A redo plan for the weakest stage if needed.",
          ),
        ],
        hint: p(
          "نقاط بلا دليل تقييم أمنيات.",
          "Points without evidence are wishful grading.",
        ),
        solution: {
          language: "python",
          code: `evidence = {
    "brief_question_metric": (13, "brief cell with formula and threshold"),
    "extraction_cleaning": (17, "SQL file + cleaning log with row counts"),
    "eda_stats_visuals": (16, "distributions + documented charts"),
    "segmentation_cohorts_funnel": (12, "RFM actions + fixed cohort denominator"),
    "experiment_or_forecast": (12, "interval + guardrails documented"),
    "dashboard_story_privacy": (13, "dashboard + story, no identifiers"),
}
total = sum(points for points, _ in evidence.values())
print(total, "passed" if total >= 60 else "redo weakest")`,
          explanation: p(
            "كل نقطة مربوطة بدليل قابل للفحص في حزمة التسليم.",
            "Every point is tied to checkable evidence in the delivery package.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "مشروع كامل: موجز إلى توصية وقياس لاحق.",
        "A complete project: brief to recommendation and later measurement.",
      ),
      p(
        "روبرك 100 بستة بنود وبوابة اجتياز 60%.",
        "A 100-point rubric in six items with a 60% pass gate.",
      ),
      p(
        "دفتر يعاد تشغيله من الصفر شرط قبول.",
        "A notebook re-running from scratch is an acceptance condition.",
      ),
      p(
        "خصوصية بلا معرّفات عملاء في أي مخرج.",
        "Privacy with no customer identifiers in any output.",
      ),
      p(
        "الطريق التالي: تصور بيانات وعلوم بيانات وذكاء أعمال.",
        "Next path: Data Visualization, Data Science, and Business Intelligence.",
      ),
    ],
    glossary: [
      [
        "Capstone",
        "مشروع ختامي يجمع مهارات الكورس في عمل كامل.",
        "A final project integrating course skills in complete work.",
      ],
      [
        "Rubric",
        "روبرك: معايير تقييم بنقاط لكل مكوّن.",
        "Assessment criteria with points per component.",
      ],
      [
        "Pass gate",
        "بوابة اجتياز: حد أدنى 60% للنجاح والشهادة.",
        "A minimum 60% threshold for passing and certificate.",
      ],
      [
        "Portfolio",
        "معرض أعمال يعرض مشروعًا موثقًا مجهول الهوية.",
        "A showcase presenting a documented anonymised project.",
      ],
      [
        "Delivery package",
        "حزمة تسليم: دفتر واستعلام وتقرير ولوحة وسجلات.",
        "Notebook, query, report, dashboard, and logs together.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: capstone rubric check
rubric = [15, 20, 20, 15, 15, 15]
print("rubric total", sum(rubric), "pass gate 60")`,
    quiz: [
      {
        question: p(
          "مشروع برسوم مذهلة بلا موجز سؤال ولا تعريفات مقاييس. حكم روبرك؟",
          "A project with stunning charts but no question brief or metric definitions. Rubric verdict?",
        ),
        options: [
          p("درجة كاملة للجمال", "Full marks for beauty"),
          p(
            "يفقد بنود الموجز والتعريف؛ رسم بلا قرار زخرفة",
            "Loses brief and definition items; chart without decision is decoration",
          ),
          p("ينجح إن كثرت الرسوم", "Passes if charts are many"),
          p("الروبرك لا يهتم بالسؤال", "The rubric ignores the question"),
        ],
        answer: 1,
        explanation: p(
          "الموجز والمقياس بندا قبول يقودان قيمة كل مرحلة لاحقة.",
          "Brief and metric are acceptance items leading every later stage's value.",
        ),
      },
      {
        question: p(
          "دفتر مشروع يعمل عندك وينهار عند إعادة تشغيل كاملة. التسليم؟",
          "A project notebook works for you and collapses on full re-run. Delivery?",
        ),
        options: [
          p("سلّم فورًا", "Deliver immediately"),
          p("احذف الخلايا المنهارة بصمت", "Silently delete collapsing cells"),
          p(
            "لا يُقبل حتى ينجح Restart & Run All من الصفر",
            "Not accepted until Restart & Run All succeeds from scratch",
          ),
          p("أرسل لقطات شاشة بدلًا منه", "Send screenshots instead"),
        ],
        answer: 2,
        explanation: p(
          "إعادة الإنتاج شرط قبول؛ حالة مختبئة لا تُقيّم ولا تُصدق.",
          "Reproducibility is an acceptance condition; hidden state is neither graded nor believed.",
        ),
      },
      {
        question: p(
          "مجموع روبرك 58 من 100. الخطوة الصحيحة؟",
          "Rubric total 58 of 100. Correct step?",
        ),
        options: [
          p("شهادة رغم البوابة", "Certificate despite the gate"),
          p(
            "إعادة المشروع كله من الصفر حتمًا",
            "Redo the whole project from scratch necessarily",
          ),
          p("رفع النقاط تقديريًا", "Raise points by estimation"),
          p(
            "دون بوابة 60%: أعد المرحلة الأضعف بدليل ثم قيّم مجددًا",
            "Below the 60% gate: redo the weakest stage with evidence, then re-grade",
          ),
        ],
        answer: 3,
        explanation: p(
          "البوابة حد قبول، والإصلاح موجه لأضعف بند لا هدم كامل.",
          "The gate is an acceptance threshold; repair targets the weakest item, not total demolition.",
        ),
      },
      {
        question: p(
          "تقرير مشروع ممتاز فيه بريد عملاء في جدول ملحق. الحكم؟",
          "An excellent project report includes customer emails in an appendix table. Verdict?",
        ),
        options: [
          p(
            "فشل خصوصية يوقف القبول حتى إزالة المعرّفات وتجميع آمن",
            "Privacy failure halting acceptance until identifiers are removed and safe aggregation applied",
          ),
          p("ملحق لا يهم", "Appendices do not matter"),
          p("ينجح إن كان البريد صحيحًا", "Passes if emails are correct"),
          p("أخفِ الجدول بلون أبيض", "Hide the table in white colour"),
        ],
        answer: 0,
        explanation: p(
          "الخصوصية شرط قبول لا بند تجميلي؛ معرّفات العملاء لا تدخل مخرجًا مشاركًا.",
          "Privacy is an acceptance condition, not a cosmetic item; customer identifiers never enter shared output.",
        ),
      },
    ],
  }),
];
