import { lesson, type Pair } from "@/data/courses/data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const dataAnalysisUnit2Part1Lessons: CourseLesson[] = [
  lesson({
    slug: "data-cleaning-missing-duplicates",
    title: p(
      "تنظيف البيانات (Data Cleaning): القيم المفقودة (Missing Values) والتكرار (Duplicates) والقيم الشاذة (Outliers)",
      "Data cleaning: missing values, duplicates, and outliers",
    ),
    summary: p(
      "التنظيف نصف عمل المحلّل وكل مصداقيته: نشخّص المفقود وأنماطه، ونقرر حذفًا أو تعويضًا (Imputation) بمبرر، ونزيل التكرار بحذر، ونعالج الشاذ دون محو الحقيقة. كل قرار تنظيف موثق وقابل للعكس من البيانات الخام.",
      "Cleaning is half the analyst's work and all of their credibility: we diagnose missingness and its patterns, decide deletion or imputation with justification, remove duplicates carefully, and handle outliers without erasing truth. Every cleaning decision is documented and reversible from the raw data.",
    ),
    duration: "65 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/missing_data.html",
    prerequisites: [
      p(
        "الوحدة الأولى: pandas وفحص الجودة والحبة.",
        "Unit one: pandas, quality checks, and grain.",
      ),
      p("مفاهيم المتوسط والوسيط الأساسية.", "Basic mean and median concepts."),
    ],
    objectives: [
      p(
        "قياس المفقود لكل عمود وصف وتشخيص نمطه.",
        "Measure missingness per column and row and diagnose its pattern.",
      ),
      p(
        "اختيار الحذف أو التعويض بالوسيط أو المنوال بمبرر مكتوب.",
        "Choose deletion or median/mode imputation with written justification.",
      ),
      p(
        "كشف الصفوف المكررة كليًا وجزئيًا وإزالتها بأمان.",
        "Detect fully and partially duplicate rows and remove them safely.",
      ),
      p(
        "كشف الشاذ بمدى الربيعيات IQR وفحصه قبل أي معالجة.",
        "Detect outliers with the IQR range and inspect before treating.",
      ),
      p(
        "توثيق قرارات التنظيف وعدد الصفوف المتأثرة.",
        "Document cleaning decisions and affected row counts.",
      ),
    ],
    explanation: [
      p(
        "المفقود ليس نوعًا واحدًا: عشوائي تمامًا كعطل إدخال متقطع، أو مرتبط بمتغير آخر كغياب الدخل عند فئة عمرية، أو مرتبط بقيمته نفسه كرفض أصحاب الدخل العالي الإفصاح. النمط يقرر العلاج: الحذف آمن نسبيًا في الأول، ومنحاز في الأخير. وقبل أي علاج اسأل: هل المفقود معلومة بحد ذاته؟ غياب تاريخ الإرجاع يعني «لم يُرجع» لا قيمة ضائعة.",
        "Missingness is not one thing: completely random like intermittent entry failure, related to another variable like income missing for an age group, or related to its own value like high earners refusing to disclose. The pattern decides the treatment: deletion is relatively safe in the first, biased in the last. Before any treatment ask: is the missingness itself information? A missing return date means 'not returned', not a lost value.",
      ),
      p(
        "التعويض (Imputation) بالوسيط للعددية الملتوية وبالمنوال أو فئة «غير معروف» للفئوية، مع عمود علم (Flag) يعلّم الصفوف المعوّضة حتى يمكن قياس أثر القرار. والحذف يكون جراحيًا: صفوف مفقودة في عمود حاسم قليلة العدد، لا حذف أي صف فيه أي مفقود فيذوب نصف الجدول. وكل خطوة تسجل: كم صفًا تأثر ولماذا.",
        "Imputation uses the median for skewed numerics and the mode or an 'Unknown' category for categoricals, with a flag column marking imputed rows so the decision's effect can be measured. Deletion is surgical: few rows missing a critical column, not dropping any row with any missing value and melting half the table. Every step records how many rows were affected and why.",
      ),
      p(
        "التكرار نوعان: صف مكرر كليًا من تصدير مزدوج، وتكرار جزئي كعميل مسجل مرتين ببريدين. الأول يُحذف بـdrop_duplicates، والثاني يحتاج قاعدة دمج موثقة. والشاذ (Outlier) ليس خطأ بالضرورة: طلب بـ50 ألفًا قد يكون عميل جملة حقيقيًا. اكشفه بمدى الربيعيات IQR، وافحصه، ثم قرر: إبقاء، أو قصّ عند حد (Winsorising)، أو فصل في تقرير مستقل — ولا تحذف بصمت أبدًا.",
        "Duplicates come in two kinds: a fully duplicated row from a double export, and partial duplication like a customer registered twice with two emails. The first is removed with drop_duplicates; the second needs a documented merge rule. An outlier is not necessarily an error: a 50k order may be a real wholesale customer. Detect it with the IQR range, inspect it, then decide: keep, winsorise at a cap, or report separately—never delete silently.",
      ),
    ],
    sections: [
      {
        title: p(
          "تشخيص المفقود وعلاجه الموثق",
          "Diagnosing missingness and treating it with documentation",
        ),
        paragraphs: [
          p(
            "نبدأ بخريطة المفقود: عدد ونسبة لكل عمود. عمود مدينة مفقود 5% يُعوّض بـ«غير معروف» مع علم، وعمود إيراد مفقود في صفين يُحذف صفاه لأنه قلب التحليل، وعمود تاريخ إرجاع مفقود 90% لأنه لم يحدث أصلًا فيبقى كما هو معلومةً.",
            "Start with a missingness map: count and share per column. A city column 5% missing is imputed as 'Unknown' with a flag; revenue missing in two rows deletes those rows because it is the analysis core; a return-date column 90% missing because returns never happened stays as information.",
          ),
          p(
            "قارن توزيع العمود قبل التعويض وبعده: إن تغير المتوسط أو النسب كثيرًا فقرارك يقود النتيجة، ويجب أن يُذكر في حدود التحليل صراحة.",
            "Compare the column's distribution before and after imputation: if mean or shares move a lot, your decision drives the result and must be stated in the limitations explicitly.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

orders = pd.DataFrame({
    "city": ["Cairo", None, "Riyadh", "Cairo", None],
    "revenue": [150.0, 80.0, None, 90.0, 220.0],
})
print(orders.isna().sum().to_dict())
clean = orders.dropna(subset=["revenue"]).copy()
clean["city_missing"] = clean["city"].isna()
clean["city"] = clean["city"].fillna("Unknown")
print(clean.values.tolist())`,
          explanation: p(
            "حذف جراحي لصف الإيراد المفقود وتعويض مدينة بعلم موثق.",
            "Surgical deletion of the missing-revenue row and flagged city imputation.",
          ),
          expectedOutput:
            "{'city': 2, 'revenue': 1}\n[['Cairo', 150.0, False], ['Unknown', 80.0, True], ['Cairo', 90.0, False], ['Unknown', 220.0, True]]",
        },
        table: {
          title: p(
            "قرار: حذف أم تعويض أم إبقاء؟",
            "Decision: delete, impute, or keep?",
          ),
          headers: [
            p("الحالة", "Situation"),
            p("العلاج", "Treatment"),
            p("المبرر", "Justification"),
          ],
          rows: [
            [
              p(
                "مفقود قليل في عمود حاسم",
                "Little missing in a critical column",
              ),
              p("حذف الصفوف", "Delete rows"),
              p("أثر مهمل وموثق", "Negligible, documented effect"),
            ],
            [
              p(
                "مفقود متوسط في عمود وصفي",
                "Moderate missing in a descriptive column",
              ),
              p("تعويض بعلم", "Impute with flag"),
              p("حفظ الصفوف وقياس الأثر", "Keep rows, measure effect"),
            ],
            [
              p("المفقود يعني «لم يحدث»", "Missing means 'did not happen'"),
              p("إبقاء كمعلومة", "Keep as information"),
              p("الغياب هو القيمة", "Absence is the value"),
            ],
            [
              p("مفقود مرتبط بقيمته", "Missing related to its own value"),
              p("تحليل حساسية", "Sensitivity analysis"),
              p("الحذف منحاز حتمًا", "Deletion is necessarily biased"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p("تحذير: dropna() العمياء", "Warning: blind dropna()"),
          body: p(
            "حذف أي صف فيه أي مفقود قد يذيب نصف الجدول ويحيّز العينة؛ حدد الأعمدة الحاسمة بـsubset دائمًا.",
            "Dropping any row with any missing value can melt half the table and bias the sample; always specify critical columns with subset.",
          ),
        },
      },
      {
        title: p(
          "تكرار وشاذ: فحص قبل حذف",
          "Duplicates and outliers: inspect before deleting",
        ),
        paragraphs: [
          p(
            'عدّ المكرر قبل حذفه: duplicated().sum() للكلي، وduplicated(subset=["order_id"]) لمفتاح يفترض تفرده. تكرار رقم الطلب نفسه بإيرادين مختلفين ليس تكرارًا بل تعارض يحتاج تحقيقًا في المصدر.',
            'Count duplicates before deleting: duplicated().sum() for full rows, duplicated(subset=["order_id"]) for a supposedly unique key. The same order id with two revenues is not duplication but a conflict needing source investigation.',
          ),
          p(
            "للشاذ: احسب الربيعين الأول والثالث ومدى IQR، وعلّم ما تجاوز 1.5×IQR خارج الربيعين، ثم اعرض تلك الصفوف وافحصها بعينك قبل أي قرار. الرقم الشاذ الحقيقي معلومة عمل، والخطأ الإدخالي يُصحح عند المصدر.",
            "For outliers: compute the first and third quartiles and the IQR range, flag what lies beyond 1.5×IQR outside the quartiles, then display and eyeball those rows before deciding. A real extreme is business information; an entry error is fixed at the source.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 2, 3, 4, 5, 6, 7],
    "revenue": [100.0, 120.0, 120.0, 90.0, 110.0, 105.0, 95.0, 5000.0],
})
print("full duplicates:", orders.duplicated().sum())
dedup = orders.drop_duplicates()
q1, q3 = dedup["revenue"].quantile([0.25, 0.75])
iqr = q3 - q1
outliers = dedup[(dedup["revenue"] < q1 - 1.5 * iqr) | (dedup["revenue"] > q3 + 1.5 * iqr)]
print("outliers:", outliers.values.tolist())`,
          explanation: p(
            "تكرار كلي واحد يُحذف، وطلب 5000 يُعلّم شاذًا للفحص لا للحذف.",
            "One full duplicate is removed; the 5,000 order is flagged for inspection, not deletion.",
          ),
          expectedOutput: "full duplicates: 1\noutliers: [[7, 5000.0]]",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: سجل تنظيف بعدد الصفوف",
            "Tip: a cleaning log with row counts",
          ),
          body: p(
            "جدول صغير: الخطوة، الصفوف قبل، الصفوف بعد، المبرر. هذا السجل هو ما يجعل تنظيفك قابلًا للدفاع أمام أي مراجع.",
            "A small table: step, rows before, rows after, justification. This log is what makes your cleaning defensible to any reviewer.",
          ),
        },
      },
      {
        title: p("قرار المفقود بكلفة: احذف أم عوّض أم أبقِ؟", "The missing-value decision by cost: drop, fill, or keep?"),
        paragraphs: [
          p("القيمة المفقودة ليست خطأ واحدًا بل ثلاثة أنواع: مفقودة عشوائيًا كحساس تعطل لحظة، أو مرتبطة بقيمة أخرى كدخل يخفيه الأغنياء، أو غياب ذو معنى كلا مشتريات بعد. العلاج يختلف: حذف عشوائي قليل آمن غالبًا، وحذف مرتبط يحرّف العينة، وتعويض بمتوسط يضغط الانتشار ويخفي عدم يقين. في الكود إيراد مفقود واحد من خمسة؛ متوسط الباقي وتعويضه يغيّر المتوسط العام بصمت. اسأل دائمًا: كم نسبة المفقود؟ وهل يتركز في شريحة؟ ولماذا فُقد أصلًا؟", "A missing value is not one error but three kinds: missing at random like a sensor glitching a moment, related to another value like income the rich hide, or meaningful absence like no purchases yet. Treatment differs: dropping a little random missing is usually safe, dropping related missing biases the sample, and filling with the mean compresses spread and hides uncertainty. In the code one missing revenue of five; filling with the rest's mean silently changes the overall mean. Always ask: what percentage is missing? Is it concentrated in a slice? And why was it lost at all?"),
          p("ووثّق كل قرار تنظيف بسطر: ماذا وجدت، وماذا فعلت، وكم صفًا تأثر، وكيف تغيرت النتيجة. تقرير بلا سجل تنظيف رقم بلا نسب. والتكرار مثله: صف مكرر كليًا من تصدير مزدوج يُحذف، وعميل مسجل مرتين ببريدين يحتاج قاعدة دمج موثقة لا حذفًا أعمى. والشاذ يُفحص قبل أي قرار؛ طلب ضخم قد يكون أهم عميل لديك، وحذفه لأنه يزعج المتوسط قرار عمل متنكر في صورة تنظيف.", "Document every cleaning decision in a line: what you found, what you did, how many rows were affected, and how the result changed. A report without a cleaning log is a number without lineage. Duplicates likewise: a fully duplicated row from double export is dropped, and a customer registered twice with two emails needs a documented merge rule, not blind deletion. And outliers are inspected before any decision; a huge order may be your most important customer, and deleting it for disturbing the mean is a business decision disguised as cleaning."),
        ],
        code: {
          language: "python",
          snippet: "import pandas as pd\n\ns = pd.Series([100.0, 120.0, None, 110.0, 900.0])\nprint(\"missing:\", int(s.isna().sum()), \"of\", len(s))\nprint(\"mean dropping missing:\", s.mean())\nprint(\"median (resistant):\", s.median())\nfilled = s.fillna(s.median())\nprint(\"mean after median-fill:\", filled.mean())\nprint(\"mean without the 900 outlier:\", s[s < 500].mean())",
          explanation: p("المفقود والشاذ يحرّكان المتوسط بقوة بينما الوسيط ثابت تقريبًا، فيظهر أن قرار المعالجة قرار نتيجة لا تفصيل تقني.", "Missing and outlier values move the mean strongly while the median stays nearly fixed, showing the treatment decision is a result decision, not a technical detail."),
          expectedOutput: "missing: 1 of 5\nmean dropping missing: 307.5\nmedian (resistant): 115.0\nmean after median-fill: 269.0\nmean without the 900 outlier: 110.0",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: لا حذف صامت", "Warning: no silent deletion"),
          body: p("كل حذف أو تعويض يُوثق بعدد الصفوف المتأثرة وأثره على النتيجة؛ الحذف الصامت يحوّل قرارًا إلى رقم لا يمكن تدقيقه.", "Every drop or fill is documented with affected row count and its effect on the result; silent deletion turns a decision into an unauditable number."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: تعويض المتوسط لعمود ملتوي",
          "Mistake: mean imputation for a skewed column",
        ),
        body: p(
          "المتوسط ينجذب للشاذ فيعوّض بقيمة لا تمثل أحدًا؛ الوسيط أكثر مقاومة (Robust) للالتواء.",
          "The mean is dragged by outliers, imputing a value representing nobody; the median is robust to skew.",
        ),
      },
      {
        kind: "warning",
        title: p("خطأ: حذف الشاذ بصمت", "Mistake: silently deleting outliers"),
        body: p(
          "قد تحذف أهم عميل جملة في المتجر؛ افحص ووثّق وقرر إبقاء أو قصًّا أو فصلًا.",
          "You may delete the store's most important wholesale customer; inspect, document, decide keep, cap, or separate.",
        ),
      },
      {
        kind: "security",
        title: p("خطأ: تعديل البيانات الخام", "Mistake: editing raw data"),
        body: p(
          "التنظيف طبقة فوق الخام لا تعديل فيه؛ احتفظ بالأصل لتستطيع العكس والتدقيق.",
          "Cleaning is a layer over raw data, not an edit of it; keep the original for reversal and audit.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: خطة تنظيف موثقة",
          "Exercise: a documented cleaning plan",
        ),
        prompt: p(
          "جدول فيه مدينة مفقودة 8% وإيراد مفقود صفان وصف مكرر كلي وطلب شاذ. اكتب خطة علاج لكل مع مبرر.",
          "A table has city 8% missing, revenue missing in two rows, one full duplicate, and one outlier order. Write a treatment plan for each with justification.",
        ),
        requirements: [
          p(
            "علاج مختلف لكل مشكلة بمبررها.",
            "A distinct treatment per problem with its justification.",
          ),
          p("سجل بعدد الصفوف المتأثرة.", "A log of affected row counts."),
        ],
        hint: p(
          "الحاسم يُحذف، والوصفي يُعوّض بعلم، والشاذ يُفحص.",
          "Critical deletes, descriptive imputes with flag, outlier gets inspected.",
        ),
        solution: {
          language: "python",
          code: `plan = [
    ("city missing 8%", "impute 'Unknown' + flag", "descriptive column, keep rows"),
    ("revenue missing 2 rows", "delete rows", "critical column, negligible count"),
    ("1 full duplicate", "drop_duplicates", "double export artefact"),
    ("1 outlier order", "inspect, keep if wholesale", "may be real business"),
]
for problem, treatment, why in plan:
    print(problem, "->", treatment, "|", why)`,
          explanation: p(
            "أربع مشاكل بأربعة علاجات موثقة لا علاج واحد أعمى.",
            "Four problems with four documented treatments, not one blind cure.",
          ),
        },
      },
      {
        title: p(
          "تمرين: تعويض وسيط بعلم",
          "Exercise: median imputation with flag",
        ),
        prompt: p(
          "عوّض إيرادات مفقودة بوسيط العمود، وأضف عمود علم، وقارن المتوسط قبل وبعد.",
          "Impute missing revenues with the column median, add a flag column, and compare the mean before and after.",
        ),
        requirements: [
          p("عمود علم للصفوف المعوّضة.", "A flag column for imputed rows."),
          p(
            "مقارنة متوسط قبل التعويض وبعده.",
            "Mean comparison before and after imputation.",
          ),
        ],
        hint: p(
          "fillna بالوسيط بعد إنشاء العلم من isna.",
          "fillna with the median after creating the flag from isna.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

df = pd.DataFrame({"revenue": [100.0, None, 120.0, 90.0, None, 5000.0]})
before = df["revenue"].mean()
df["revenue_imputed"] = df["revenue"].isna()
df["revenue"] = df["revenue"].fillna(df["revenue"].median())
print(round(before, 1), round(df["revenue"].mean(), 1))
print(df.values.tolist())`,
          explanation: p(
            "الوسيط 110 يعوّض دون أن يجذبه الشاذ 5000 كما يفعل المتوسط.",
            "Median 110 imputes without being dragged by the 5,000 outlier as the mean would.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "نمط المفقود يقرر علاجه، والغياب قد يكون معلومة.",
        "Missingness pattern decides treatment; absence may be information.",
      ),
      p(
        "حذف جراحي للحاسم وتعويض بعلم للوصفي.",
        "Surgical deletion for critical, flagged imputation for descriptive.",
      ),
      p(
        "تكرار كلي يُحذف وجزئي يحتاج قاعدة دمج.",
        "Full duplicates delete; partial ones need a merge rule.",
      ),
      p(
        "الشاذ يُكشف بـIQR ويُفحص قبل أي قرار.",
        "Outliers are detected by IQR and inspected before any decision.",
      ),
      p(
        "سجل تنظيف بالصفوف والمبررات، والخام لا يُلمس.",
        "A cleaning log with counts and reasons; raw data untouched.",
      ),
    ],
    glossary: [
      [
        "Imputation",
        "تعويض القيم المفقودة بتقدير موثق كالوسيط.",
        "Filling missing values with a documented estimate like the median.",
      ],
      [
        "Outlier",
        "قيمة شاذة بعيدة عن نمط البيانات تستحق الفحص.",
        "A value far from the data pattern deserving inspection.",
      ],
      [
        "IQR",
        "مدى الربيعيات بين الربعين الأول والثالث.",
        "Interquartile range between first and third quartiles.",
      ],
      [
        "Flag column",
        "عمود علم يعلّم الصفوف المعدّلة أو المعوّضة.",
        "A column marking modified or imputed rows.",
      ],
      [
        "Winsorising",
        "قصّ الشاذ عند حد بدل حذفه.",
        "Capping outliers at a limit instead of deleting them.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: documented cleaning
import pandas as pd

orders = pd.DataFrame({
    "city": ["Cairo", None, "Riyadh"],
    "revenue": [150.0, 80.0, None],
})
clean = orders.dropna(subset=["revenue"]).copy()
clean["city"] = clean["city"].fillna("Unknown")
print(clean)`,
    quiz: [
      {
        question: p(
          "عمود تاريخ الإرجاع مفقود في 92% من الطلبات. التفسير والعلاج؟",
          "Return date is missing in 92% of orders. Interpretation and treatment?",
        ),
        options: [
          p(
            "المفقود يعني لم يُرجع؛ يُبقى معلومة لا يُعوّض",
            "Missing means not returned; keep as information, do not impute",
          ),
          p("احذف 92% من الصفوف", "Delete 92% of rows"),
          p("عوّض بمتوسط التواريخ", "Impute with the mean date"),
          p(
            "احذف العمود فورًا دون فحص",
            "Drop the column immediately without checking",
          ),
        ],
        answer: 0,
        explanation: p(
          "غياب حدث لم يقع قيمة مشروعة، وتعويضه يخترع مرتجعات وهمية.",
          "Absence of an event that never happened is a legitimate value; imputing invents phantom returns.",
        ),
      },
      {
        question: p(
          "إيراد ملتوي بشاذ ضخم ومفقود 10%. تعويض أنسب؟",
          "Skewed revenue with a huge outlier, 10% missing. Best imputation?",
        ),
        options: [
          p("المتوسط الحسابي", "The arithmetic mean"),
          p("الوسيط مع عمود علم", "The median with a flag column"),
          p("الصفر دائمًا", "Always zero"),
          p("أقصى قيمة", "The maximum value"),
        ],
        answer: 1,
        explanation: p(
          "الوسيط مقاوم للالتواء والشاذ، والعلم يجعل أثر التعويض قابلًا للقياس.",
          "The median resists skew and outliers, and the flag makes imputation's effect measurable.",
        ),
      },
      {
        question: p(
          "طلب واحد بإيراد 50 ألفًا وبقية الطلبات حول 100. أول خطوة؟",
          "One order at 50k revenue, the rest around 100. First step?",
        ),
        options: [
          p("حذفه فورًا", "Delete it immediately"),
          p("تقسيمه على 500", "Divide it by 500"),
          p(
            "فحصه: عميل جملة حقيقي أم خطأ إدخال؟ ثم قرار موثق",
            "Inspect: real wholesale customer or entry error? Then a documented decision",
          ),
          p("تجاهل الجدول كله", "Ignore the whole table"),
        ],
        answer: 2,
        explanation: p(
          "الشاذ قد يكون أهم معلومة عمل؛ الفحص يسبق أي معالجة.",
          "An outlier may be the most important business fact; inspection precedes any treatment.",
        ),
      },
      {
        question: p(
          "نفذت dropna() فاختفى 45% من الصفوف. الدرس؟",
          "You ran dropna() and 45% of rows vanished. The lesson?",
        ),
        options: [
          p("البيانات كانت تالفة حتمًا", "The data was surely corrupted"),
          p("يجب تكرار dropna مرتين", "Run dropna twice"),
          p("الحذف دائمًا أفضل", "Deletion is always best"),
          p(
            "حدد الأعمدة الحاسمة بـsubset وعالج الباقي بتعويض موثق",
            "Specify critical columns with subset and impute the rest with documentation",
          ),
        ],
        answer: 3,
        explanation: p(
          "الحذف الأعمى يذيب الجدول ويحيّز العينة؛ العلاج جراحي بحسب العمود.",
          "Blind deletion melts the table and biases the sample; treatment is surgical per column.",
        ),
      },
    ],
  }),
  lesson({
    slug: "text-dates-categorical-cleaning",
    title: p(
      "تنظيف النصوص (Text) والتواريخ (Dates) والفئات (Categories): توحيد (Standardisation) وتحويل أنواع (Type Conversion)",
      "Cleaning text, dates, and categories: standardisation and type conversion",
    ),
    summary: p(
      "أقذر البيانات نصوص وتواريخ: مدن بصيغ متعددة، وأسعار بعملات وفواصل، وتواريخ بثلاث صيغ. نوحّد النص بـstr، ونحوّل التواريخ بـto_datetime مع كشف الفاشل، ونضبط الفئات بـcategory، ونشتق أعمدة زمنية للتحليل.",
      "The dirtiest data is text and dates: cities in multiple spellings, prices with currencies and commas, dates in three formats. We standardise text with str, convert dates with to_datetime while surfacing failures, set categories with category dtype, and derive time columns for analysis.",
    ),
    duration: "60 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/text.html",
    prerequisites: [
      p(
        "الدرس السابق: مفقود وتكرار وشاذ.",
        "Previous lesson: missing, duplicates, outliers.",
      ),
      p(
        "تعابير منتظمة أساسية مفيدة لا إلزامية.",
        "Basic regular expressions help but are not required.",
      ),
    ],
    objectives: [
      p(
        "توحيد نص: قصّ مسافات وحالة أحرف واستبدال صيغ.",
        "Standardise text: trim spaces, unify case, replace variants.",
      ),
      p(
        "استخراج أرقام من نصوص أسعار ملوثة وتحويلها عددية.",
        "Extract numbers from polluted price text and convert to numeric.",
      ),
      p(
        "تحويل تواريخ متعددة الصيغ وكشف ما فشل تحويله.",
        "Convert multi-format dates and surface conversion failures.",
      ),
      p(
        "اشتقاق شهر ويوم أسبوع وربع من عمود تاريخ.",
        "Derive month, weekday, and quarter from a date column.",
      ),
      p(
        "استخدام نوع category للفئات المتكررة وترتيبها.",
        "Use category dtype for repeated categories and their ordering.",
      ),
    ],
    explanation: [
      p(
        "النص الفئوي يتفتت بصيغ: «Cairo» و«cairo» و«Cairo » و«القاهرة» أربع مدن في التجميع ومدينة واحدة في الواقع. التوحيد سلسلة عمليات str: قصّ المسافات strip، وتوحيد الحالة lower أو title، ثم قاموس استبدال صريح للصيغ المعروفة. والقاعدة: وحّد قبل التجميع دائمًا، واعرض القيم الفريدة بعد التوحيد لتتحقق أن التفتت انتهى.",
        "Categorical text fragments into spellings: 'Cairo', 'cairo', 'Cairo ', and the Arabic name are four cities in grouping and one in reality. Standardisation is a str pipeline: strip spaces, unify case with lower or title, then an explicit replacement dictionary for known variants. The rule: always standardise before grouping, and display distinct values afterwards to verify fragmentation ended.",
      ),
      p(
        'الأرقام الملوثة نصوص: «1,200 EGP» و«٣٥» و«35.5$». الاستخراج بتعابير منتظمة str.extract لأول عدد، ثم إزالة فواصل الآلاف، ثم to_numeric مع errors="coerce" لتحويل الفاشل إلى NaN معدود لا صامت. وعدد ما فشل تحويله رقم يجب أن تعرفه وتوثقه، لا أن يختفي في متوسط.',
        "Polluted numbers are text: '1,200 EGP', Arabic-Indic digits, '35.5$'. Extract with regex str.extract for the first number, remove thousands separators, then to_numeric with errors=\"coerce\" turning failures into counted, not silent, NaN. How many failed conversion is a number you must know and document, not let vanish into an average.",
      ),
      p(
        'التواريخ بصيغ مختلطة تُحوّل بـpd.to_datetime مع format="mixed" عند الحاجة، وerrors="coerce" يكشف الفاسد منها NaT معدودًا. بعد التحويل يفتح dt الباب: dt.month وdt.day_name وdt.quarter وdt.to_period للتجميع الشهري، وفرق التواريخ يعطي مددًا كأيام التوصيل. ونوع category يضغط الفئات المتكررة ذاكرة ويسرّع التجميع ويفرض ترتيبًا منطقيًا كأحجام S وM وL.',
        'Mixed-format dates convert with pd.to_datetime, using format="mixed" when needed, and errors="coerce" surfaces corrupt ones as counted NaT. After conversion dt opens the door: dt.month, dt.day_name, dt.quarter, dt.to_period for monthly grouping, and date differences give durations like delivery days. Category dtype compresses repeated categories in memory, speeds grouping, and enforces logical order like sizes S, M, L.',
      ),
    ],
    sections: [
      {
        title: p(
          "توحيد مدينة واستخراج سعر",
          "Standardising city and extracting price",
        ),
        paragraphs: [
          p(
            "خط أنابيب واحد: قصّ وتوحيد حالة وقاموس استبدال للمدينة، واستخراج عدد من سعر ملوث وتحويله. بعد كل خطوة اعرض القيم الفريدة أو عدد الفاشل، فالتحقق جزء من التنظيف لا زينة بعده.",
            "One pipeline: strip, unify case, replacement dictionary for city; extract a number from polluted price and convert. After each step display distinct values or failure count—verification is part of cleaning, not decoration after it.",
          ),
          p(
            "قاموس الاستبدال وثيقة قرارات: كل صيغة تقابلها قيمة موحدة، ويراجعه زميل فيفهم لماذا اندمجت مدينتان أو لم تندمجا.",
            "The replacement dictionary is a decision document: each variant maps to a unified value, and a colleague reviewing it understands why two cities merged or did not.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

df = pd.DataFrame({
    "city": ["Cairo", " cairo ", "CAIRO", "Riyadh"],
    "price_text": ["1,200 EGP", "35.5$", "EGP 90", "unknown"],
})
df["city"] = df["city"].str.strip().str.title()
df["price"] = pd.to_numeric(
    df["price_text"].str.replace(",", "", regex=False).str.extract(r"([0-9.]+)")[0],
    errors="coerce",
)
print(df["city"].unique().tolist())
print(df["price"].tolist(), "failed:", int(df["price"].isna().sum()))`,
          explanation: p(
            "ثلاث صيغ للقاهرة تصبح واحدة، وسعر فاشل واحد معدود لا صامت.",
            "Three Cairo spellings become one; one failed price is counted, not silent.",
          ),
          expectedOutput:
            "['Cairo', 'Riyadh']\n[1200.0, 35.5, 90.0, nan] failed: 1",
        },
        table: {
          title: p(
            "قرار: أي تحويل لأي تلوث؟",
            "Decision: which conversion for which pollution?",
          ),
          headers: [
            p("التلوث", "Pollution"),
            p("الأداة", "Tool"),
            p("التحقق", "Verification"),
          ],
          rows: [
            [
              p("مسافات وحالة أحرف", "Spaces and letter case"),
              p("str.strip + str.title", "str.strip + str.title"),
              p("قيم فريدة بعدها", "Distinct values after"),
            ],
            [
              p("صيغ بديلة معروفة", "Known variant spellings"),
              p("قاموس replace", "replace dictionary"),
              p("مراجعة القاموس", "Dictionary review"),
            ],
            [
              p("رقم داخل نص", "Number inside text"),
              p("str.extract + to_numeric", "str.extract + to_numeric"),
              p("عدد الفاشل NaN", "Failed NaN count"),
            ],
            [
              p("تواريخ مختلطة الصيغ", "Mixed-format dates"),
              p("to_datetime format=mixed", "to_datetime format=mixed"),
              p("عدد NaT", "NaT count"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: errors='ignore' يخفي الفساد",
            "Warning: errors='ignore' hides corruption",
          ),
          body: p(
            "التحويل الذي يتجاهل الفاشل يبقي نصوصًا في عمود عددي تنفجر لاحقًا؛ coerce مع عدّ الفاشل أصدق دائمًا.",
            "Conversion ignoring failures leaves text in a numeric column exploding later; coerce with a failure count is always more honest.",
          ),
        },
      },
      {
        title: p(
          "تواريخ تتحول إلى أعمدة تحليل",
          "Dates becoming analysis columns",
        ),
        paragraphs: [
          p(
            "بعد تحويل تاريخ الطلب نشتق الشهر وفترة التجميع ويوم الأسبوع، ونحسب أيام التوصيل فرقًا بين تاريخين. هذه الأعمدة المشتقة هي مادة تحليل الموسمية والاتجاهات في الوحدة الثالثة.",
            "After converting order date we derive month, grouping period, and weekday, and compute delivery days as a date difference. These derived columns feed seasonality and trend analysis in unit three.",
          ),
          p(
            "انتبه لصيغة يوم/شهر مقابل شهر/يوم: «03/04/2026» غامضة، وdayfirst يقرر معناها. وثّق الصيغة المفترضة وافحص توزيع الأشهر بعد التحويل بحثًا عن شهر مستحيل.",
            "Mind day/month vs month/day: '03/04/2026' is ambiguous and dayfirst decides its meaning. Document the assumed format and check the month distribution after conversion for impossible months.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

df = pd.DataFrame({
    "order_date": ["2026-10-05", "2026-11-12", "bad-date", "2026-11-20"],
    "delivered": ["2026-10-08", "2026-11-13", None, "2026-11-25"],
})
df["order_date"] = pd.to_datetime(df["order_date"], errors="coerce")
df["delivered"] = pd.to_datetime(df["delivered"], errors="coerce")
df["month"] = df["order_date"].dt.to_period("M").astype(str)
df["delivery_days"] = (df["delivered"] - df["order_date"]).dt.days
print(df[["month", "delivery_days"]].values.tolist())
print("bad dates:", int(df["order_date"].isna().sum()))`,
          explanation: p(
            "شهر للتجميع وأيام توصيل، وتاريخ فاسد واحد مكشوف ومعدود.",
            "Month for grouping and delivery days, with one corrupt date exposed and counted.",
          ),
          expectedOutput:
            "[['2026-10', 3.0], ['2026-11', 1.0], ['NaT', nan], ['2026-11', 5.0]]\nbad dates: 1",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: category للفئات الثابتة",
            "Tip: category for fixed categories",
          ),
          body: p(
            "حالة الطلب وقناته وفئة المنتج فئات محدودة؛ نوع category يوفر ذاكرة ويمنع صيغًا جديدة تتسلل بلا انتباه.",
            "Order status, channel, and product category are limited sets; category dtype saves memory and stops new spellings sneaking in unnoticed.",
          ),
        },
      },
      {
        title: p("توحيد مدينة واحدة بأربع كتابات", "Standardizing one city written four ways"),
        paragraphs: [
          p("مدينة واحدة بأربع كتابات — مسافات زائدة وحالة أحرف وهمزات — تصبح في التجميع أربع مدن، فيتفتت الإيراد وتكذب كل خريطة. التنظيف بترتيب: قصّ المسافات، توحيد حالة الأحرف للنصوص اللاتينية، توحيد الهمزات والتاء المربوطة بحذر موثق، ثم قاموس مرادفات صريح للحالات المعروفة، وأخيرًا عدّ القيم الفريدة قبل وبعد لتثبت أن التوحيد لم يدمج مدينتين مختلفتين حقًا. في الكود أربع كتابات للرياض تنهار لواحدة بعد قص وتوحيد حالة.", "One city in four spellings — extra spaces, letter case, hamza variants — becomes four cities in grouping, fragmenting revenue and falsifying every map. Cleaning in order: trim spaces, unify case for Latin text, unify hamzas and ta marbuta with documented care, then an explicit synonym dictionary for known cases, and finally count unique values before and after to prove standardization did not merge two truly different cities. In the code four spellings of Riyadh collapse to one after trimming and case unification."),
          p("والتواريخ نصًا فخ مماثل: فرز نصي يضع «2026-10» قبل «2026-9» خطأ، وحساب فرق أيام مستحيل. حوّل لتواريخ حقيقية بتحويل معلن الصيغة، واستخرج سنة وشهرًا ويوم أسبوع أعمدة تحليل، وافحص تواريخ مستحيلة أو مستقبلية كأخطاء إدخال. والفئات قليلة القيم حوّلها لنوع فئة (Category) فيصغر الحجم ويتسارع التجميع، لكن انتبه: فئة جديدة في بيانات الغد يجب أن تُكتشف لا أن تُبتلع صامتة في «أخرى».", "Dates as text are a similar trap: text sorting puts '2026-10' before '2026-9' wrongly, and day differences are impossible. Convert to real dates with declared-format parsing, extract year, month, and weekday as analysis columns, and inspect impossible or future dates as entry errors. Low-cardinality categories convert to category type shrinking size and speeding grouping, but beware: a new category in tomorrow's data must be detected, not silently swallowed into 'other'."),
        ],
        code: {
          language: "python",
          snippet: "import pandas as pd\n\ncities = pd.Series([\" Riyadh \", \"riyadh\", \"RIYADH\", \"Riyadh\", \"Jeddah\"])\nprint(\"unique before:\", cities.nunique())\nclean = cities.str.strip().str.title()\nprint(clean.value_counts().to_string())\ndates = pd.to_datetime(pd.Series([\"2026-01-05\", \"2026-01-20\", \"2026-02-03\"]))\nprint(\"months:\", dates.dt.month.tolist())\nprint(\"span days:\", (dates.max() - dates.min()).days)",
          explanation: p("قص المسافات وتوحيد الحالة يدمجان كتابات المدينة الواحدة، وتحويل التواريخ الحقيقي يتيح استخراج الشهر وحساب المدى بالأيام.", "Trimming and case unification merge one city's spellings, and real date conversion enables month extraction and day-span calculation."),
          expectedOutput: "unique before: 5\nRiyadh    4\nJeddah    1\nmonths: [1, 1, 2]\nspan days: 29",
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: عدّ الفريد قبل وبعد", "Tip: count uniques before and after"),
          body: p("عدد القيم الفريدة قبل التوحيد وبعده دليلك أنك دمجت كتابات لا مدنًا مختلفة؛ وثّق الرقمين.", "Unique-value count before and after standardization is your proof you merged spellings, not different cities; document both numbers."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: تجميع قبل التوحيد",
          "Mistake: grouping before standardising",
        ),
        body: p(
          "«Cairo» و«cairo» مدينتان في التقرير ومدينة في الواقع؛ وحّد النص قبل أي groupby.",
          "'Cairo' and 'cairo' are two cities in the report and one in reality; standardise text before any groupby.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: فرض صيغة تاريخ واحدة على مختلط",
          "Mistake: forcing one date format on mixed data",
        ),
        body: p(
          "صيغ مختلطة بصيغة واحدة تنتج NaT جماعيًا أو أيامًا وأشهرًا متبادلة بصمت.",
          "Mixed formats under one format produce mass NaT or silently swapped days and months.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: استبدال شامل بلا قاموس موثق",
          "Mistake: blanket replacement with no documented dictionary",
        ),
        body: p(
          "استبدالات متسلسلة بلا توثيق لا تُراجع ولا تُعكس؛ قاموس صريح واحد قابل للمراجعة.",
          "Chained undocumented replacements cannot be reviewed or reversed; one explicit reviewable dictionary.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: وحّد قنوات الشراء",
          "Exercise: standardise purchase channels",
        ),
        prompt: p(
          "قنوات بصيغ: Ads وads و«إعلانات» وOrganic و«عضوي». وحّدها لقيمتين واعرض العدّ قبل وبعد.",
          "Channels in variants: Ads, ads, Arabic 'ads', Organic, Arabic 'organic'. Unify to two values and show counts before and after.",
        ),
        requirements: [
          p("قاموس استبدال صريح.", "An explicit replacement dictionary."),
          p(
            "value_counts قبل التوحيد وبعده.",
            "value_counts before and after standardising.",
          ),
        ],
        hint: p(
          "strip وlower أولًا ثم قاموس للعربي.",
          "strip and lower first, then a dictionary for Arabic variants.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

df = pd.DataFrame({"channel": ["Ads", "ads", "إعلانات", "Organic", "عضوي", "ads"]})
print(df["channel"].value_counts().to_dict())
mapping = {"إعلانات": "ads", "عضوي": "organic"}
df["channel"] = df["channel"].str.strip().str.lower().replace(mapping)
print(df["channel"].value_counts().to_dict())`,
          explanation: p(
            "ست قيم متفتتة تصبح قناتين نظيفتين بقاموس موثق.",
            "Six fragmented values become two clean channels via a documented dictionary.",
          ),
        },
      },
      {
        title: p(
          "تمرين: اشتق ربعًا ويوم أسبوع",
          "Exercise: derive quarter and weekday",
        ),
        prompt: p(
          "من تواريخ طلبات نصية اشتق الربع واسم يوم الأسبوع، وعدّ التواريخ الفاسدة.",
          "From text order dates derive quarter and weekday name, and count corrupt dates.",
        ),
        requirements: [
          p(
            "to_datetime مع errors='coerce'.",
            "to_datetime with errors='coerce'.",
          ),
          p("dt.quarter وdt.day_name.", "dt.quarter and dt.day_name."),
        ],
        hint: p(
          "الفاسد يصبح NaT ويُعدّ بـisna.",
          "Corrupt becomes NaT and is counted with isna.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

df = pd.DataFrame({"order_date": ["2026-01-15", "2026-08-03", "oops"]})
df["order_date"] = pd.to_datetime(df["order_date"], errors="coerce")
df["quarter"] = df["order_date"].dt.quarter
df["weekday"] = df["order_date"].dt.day_name()
print(df[["quarter", "weekday"]].values.tolist())
print("corrupt:", int(df["order_date"].isna().sum()))`,
          explanation: p(
            "ربع ويوم أسبوع جاهزان للتجميع، وفاسد واحد معدود.",
            "Quarter and weekday ready for grouping, one corrupt date counted.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "وحّد النص قبل التجميع واعرض القيم الفريدة تحققًا.",
        "Standardise text before grouping; show distinct values to verify.",
      ),
      p(
        "استخرج الرقم من النص وعدّ فشل التحويل دائمًا.",
        "Extract numbers from text and always count conversion failures.",
      ),
      p(
        "تواريخ مختلطة بـformat=mixed وNaT معدود.",
        "Mixed dates with format=mixed and counted NaT.",
      ),
      p(
        "dt يشتق شهرًا وربعًا ويومًا ومددًا للتحليل.",
        "dt derives month, quarter, weekday, and durations for analysis.",
      ),
      p(
        "category للفئات المحدودة ذاكرة وسرعة وترتيبًا.",
        "category for limited sets: memory, speed, and ordering.",
      ),
    ],
    glossary: [
      [
        "Standardisation",
        "توحيد صيغ القيمة الواحدة إلى صورة واحدة.",
        "Unifying variants of one value into a single form.",
      ],
      [
        "to_datetime",
        "تحويل نصوص التواريخ إلى نوع تاريخ حقيقي.",
        "Converting date text into a true date type.",
      ],
      [
        "NaT",
        "قيمة تاريخ مفقودة أو فاسدة بعد التحويل.",
        "A missing or corrupt date value after conversion.",
      ],
      [
        "category dtype",
        "نوع فئوي مضغوط بفئات معروفة وترتيب اختياري.",
        "A compact categorical type with known categories and optional order.",
      ],
      [
        "Regex extract",
        "استخراج نمط كعدد من داخل نص بتعابير منتظمة.",
        "Extracting a pattern like a number from text via regex.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: text and date cleaning
import pandas as pd

df = pd.DataFrame({
    "city": ["Cairo", " cairo ", "Riyadh"],
    "order_date": ["2026-10-05", "2026-11-12", "2026-11-20"],
})
df["city"] = df["city"].str.strip().str.title()
df["order_date"] = pd.to_datetime(df["order_date"])
df["month"] = df["order_date"].dt.to_period("M").astype(str)
print(df.groupby(["month", "city"]).size())`,
    quiz: [
      {
        question: p(
          "تقرير المدن يعرض Cairo وcairo وCairo بمسافة مدنًا منفصلة. العلاج؟",
          "The city report shows Cairo, cairo, and 'Cairo ' as separate cities. Treatment?",
        ),
        options: [
          p(
            "توحيد strip وحالة الأحرف قبل التجميع والتحقق بالقيم الفريدة",
            "Standardise strip and case before grouping; verify with distinct values",
          ),
          p(
            "حذف مدينتين من التقرير يدويًا",
            "Manually delete two cities from the report",
          ),
          p("تجميع بعمود آخر", "Group by another column"),
          p("زيادة عدد الصفوف", "Add more rows"),
        ],
        answer: 0,
        explanation: p(
          "التفتت النصي يُعالج بالتوحيد قبل groupby لا بتجميل التقرير بعده.",
          "Text fragmentation is fixed by standardising before groupby, not by decorating the report after.",
        ),
      },
      {
        question: p(
          "عمود سعر فيه «1,200 EGP» و«unknown». تحويل صادق؟",
          "A price column has '1,200 EGP' and 'unknown'. Honest conversion?",
        ),
        options: [
          p("حذف العمود كله", "Drop the whole column"),
          p(
            "استخراج الرقم وتحويل coerce مع عدّ الفاشل وتوثيقه",
            "Extract the number, coerce-convert, count and document failures",
          ),
          p("استبدال unknown بصفر بصمت", "Silently replace unknown with zero"),
          p("ترك العمود نصًا وحساب متوسطه", "Leave it text and average it"),
        ],
        answer: 1,
        explanation: p(
          "الفاشل NaN معدود معلوم، لا صفر مخترع ولا نص ينفجر لاحقًا.",
          "Failures become counted, known NaN—not invented zeros or text exploding later.",
        ),
      },
      {
        question: p(
          "تواريخ «2026-03-04» و«04/03/2026» في عمود واحد. خطر رئيس؟",
          "Dates '2026-03-04' and '04/03/2026' in one column. Main danger?",
        ),
        options: [
          p("بطء القراءة فقط", "Only slow reading"),
          p("كبر حجم الملف", "File size growth"),
          p(
            "تبادل اليوم والشهر بصمت في إحدى الصيغتين",
            "Silent day/month swapping in one of the formats",
          ),
          p("اختفاء الفهرس", "Index disappearance"),
        ],
        answer: 2,
        explanation: p(
          "الغموض بين يوم/شهر وشهر/يوم يبدّل المعنى دون خطأ ظاهر؛ وثّق الصيغة وافحص التوزيع.",
          "Day/month vs month/day ambiguity swaps meaning with no visible error; document format and check distribution.",
        ),
      },
      {
        question: p(
          "لماذا نوع category لحالة الطلب؟",
          "Why category dtype for order status?",
        ),
        options: [
          p("يجعل النص أطول", "It makes text longer"),
          p("يخفي القيم المفقودة", "It hides missing values"),
          p("يلغي الحاجة للتنظيف", "It removes the need for cleaning"),
          p(
            "فئات محدودة: ذاكرة أقل وتجميع أسرع وصيغ جديدة مكشوفة",
            "Limited categories: less memory, faster grouping, new spellings exposed",
          ),
        ],
        answer: 3,
        explanation: p(
          "الفئات المعروفة المحدودة تستفيد ضغطًا وسرعة وكشفًا للتسلل.",
          "Known limited categories gain compression, speed, and intrusion detection.",
        ),
      },
    ],
  }),
  lesson({
    slug: "merging-reshaping-pivot",
    title: p(
      "الدمج (Merging) وإعادة التشكيل (Reshaping): ربط الجداول (Joins) والمحاور (Pivot) والإذابة (Melt)",
      "Merging and reshaping: joins, pivots, and melt",
    ),
    summary: p(
      "البيانات الحقيقية موزعة جداول: طلبات وعملاء ومنتجات. نربطها بـmerge بأنواعه مع التحقق من الحبة والتطابق، ونكدّس بـconcat، ونعيد التشكيل بين العريض والطويل بـpivot_table وmelt حتى يناسب كل سؤال شكله.",
      "Real data is spread across tables: orders, customers, products. We join them with merge in its kinds while verifying grain and match rates, stack with concat, and reshape between wide and long with pivot_table and melt so every question gets its fitting shape.",
    ),
    duration: "65 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/merging.html",
    prerequisites: [
      p(
        "الدروس السابقة: تنظيف وتوحيد وتجميع.",
        "Previous lessons: cleaning, standardising, grouping.",
      ),
      p(
        "مفهوم JOIN من أساسيات SQL.",
        "The JOIN concept from SQL fundamentals.",
      ),
    ],
    objectives: [
      p(
        "ربط جداول بـmerge: داخلي ويساري وخارجي بوعي.",
        "Join tables with merge: inner, left, and outer deliberately.",
      ),
      p(
        "التحقق من حبة الربط بـvalidate ونسبة التطابق.",
        "Verify join grain with validate and match rate.",
      ),
      p(
        "تكديس جداول متشابهة بـconcat مع مصدر كل صف.",
        "Stack similar tables with concat, tracking each row's source.",
      ),
      p(
        "تحويل طويل إلى عريض بـpivot_table للتقارير.",
        "Turn long into wide with pivot_table for reports.",
      ),
      p(
        "إذابة عريض إلى طويل بـmelt للتحليل والرسم.",
        "Melt wide into long for analysis and charting.",
      ),
    ],
    explanation: [
      p(
        "merge ربط بمفتاح: inner يبقي المتطابق فقط، وleft يبقي كل صفوف اليسار ويملأ غياب اليمين NaN، وouter يبقي الجميع. اختيار النوع قرار تحليلي: طلبات بلا عميل معروف معلومة جودة لا تُحذف بصمت بـinner، فابدأ بـleft وعدّ غير المتطابق. ومعامل validate يفرض توقع الحبة: many_to_one لطلبات كثيرة لعميل واحد، فينهار الربط صاخبًا إن تكرر العميل بدل تضاعف الإيراد صامتًا.",
        "merge joins on a key: inner keeps only matches, left keeps all left rows filling right-side absence with NaN, outer keeps everyone. The kind is an analytical decision: orders with unknown customers are quality information not to silently delete with inner, so start with left and count the unmatched. The validate parameter enforces expected grain—many_to_one for many orders per customer—so the join fails loudly if a customer repeats instead of silently multiplying revenue.",
      ),
      p(
        "concat تكديس عمودي لجداول بالبنية نفسها: طلبات يناير وفبراير ومارس في جدول واحد، مع عمود مصدر يعلّم شهر كل صف لتدقيق لاحق. وانتبه لتوحيد أسماء الأعمدة وأنواعها قبل التكديس، وإلا امتلأ الجدول بأعمدة NaN متجاورة لأسماء مختلفة للمعنى نفسه.",
        "concat stacks vertically tables with the same structure: January, February, and March orders into one table, with a source column marking each row's month for later audit. Unify column names and types before stacking, or the table fills with adjacent NaN columns for different names of the same meaning.",
      ),
      p(
        "الشكل الطويل (Long) صديق التحليل والرسم: صف لكل مشاهدة وعمود للمتغير وعمود للقيمة. والشكل العريض (Wide) صديق القراءة البشرية: شهر لكل عمود. pivot_table يحوّل الطويل عريضًا بتجميع، وmelt يعيد العريض طويلًا. أغلب أدوات الرسم والتجميع تريد الطويل، وأغلب المديرين يريدون العريض، والمحلّل يترجم بينهما بلا فقد.",
        "Long form is analysis and charting's friend: a row per observation, a column for the variable, a column for the value. Wide form is human reading's friend: a month per column. pivot_table turns long wide with aggregation; melt returns wide to long. Most charting and grouping tools want long, most managers want wide, and the analyst translates between them without loss.",
      ),
    ],
    sections: [
      {
        title: p(
          "ربط طلبات بعملاء مع تحقق",
          "Joining orders to customers with verification",
        ),
        paragraphs: [
          p(
            'نربط الطلبات بالعملاء يساريًا مع validate="many_to_one"، ثم نعدّ الطلبات بلا عميل متطابق. النسبة العالية لغير المتطابق إنذار جودة أو مفتاح بصيغ مختلفة يحتاج توحيدًا قبل الربط.',
            'We left-join orders to customers with validate="many_to_one", then count orders with no matched customer. A high unmatched share signals quality trouble or keys in different formats needing standardisation before joining.',
          ),
          p(
            "قارن عدد الصفوف قبل الربط وبعده دائمًا: زيادة الصفوف بعد ربط يساري تعني تكرارًا في جدول اليمين ضاعف صفوفك، وهو أشهر خطأ إيراد صامت.",
            "Always compare row counts before and after joining: more rows after a left join means duplication in the right table multiplied your rows—the most famous silent revenue error.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4],
    "customer_id": [10, 11, 10, 99],
    "revenue": [150.0, 220.0, 90.0, 300.0],
})
customers = pd.DataFrame({
    "customer_id": [10, 11],
    "city": ["Cairo", "Riyadh"],
})
merged = orders.merge(customers, on="customer_id", how="left",
                      validate="many_to_one")
print(len(orders), len(merged))
print("unmatched:", int(merged["city"].isna().sum()))
print(merged.groupby("city")["revenue"].sum().to_dict())`,
          explanation: p(
            "ربط يساري موثق الحبة يكشف طلبًا بلا عميل ولا يضاعف صفوفًا.",
            "A grain-validated left join exposes one customer-less order and multiplies no rows.",
          ),
          expectedOutput:
            "4 4\nunmatched: 1\n{'Cairo': 240.0, 'Riyadh': 220.0}",
        },
        table: {
          title: p("قرار: أي نوع ربط؟", "Decision: which join kind?"),
          headers: [
            p("السؤال", "Question"),
            p("النوع", "Kind"),
            p("غير المتطابق", "Unmatched"),
          ],
          rows: [
            [
              p(
                "طلبات مع بيانات عميلها إن وجدت",
                "Orders with customer data if present",
              ),
              p("left", "left"),
              p("يبقى NaN معدودًا", "Stays as counted NaN"),
            ],
            [
              p("المشترك المؤكد فقط", "Confirmed intersection only"),
              p("inner", "inner"),
              p("يُحذف بوعي موثق", "Deleted deliberately, documented"),
            ],
            [
              p(
                "مطابقة مصدرين وكشف فروقهما",
                "Reconciling two sources and their gaps",
              ),
              p("outer", "outer"),
              p("يظهر من الطرفين", "Shows from both sides"),
            ],
            [
              p(
                "عملاء بلا طلبات لاستهدافهم",
                "Customers with no orders to target",
              ),
              p("left من العملاء", "left from customers"),
              p("طلباتهم NaN هي الهدف", "Their NaN orders are the target"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: صفوف تتكاثر بعد الربط",
            "Warning: rows multiplying after a join",
          ),
          body: p(
            "زيادة الصفوف بعد merge تعني مفتاحًا مكررًا في أحد الطرفين؛ validate وعدّ الصفوف قبل وبعد يكشفانه فورًا.",
            "More rows after merge means a duplicated key on one side; validate and before/after row counts expose it instantly.",
          ),
        },
      },
      {
        title: p(
          "بين الطويل والعريض بلا فقد",
          "Between long and wide without loss",
        ),
        paragraphs: [
          p(
            "جدول طويل: شهر ومدينة وإيراد. pivot_table يجعله مصفوفة مدن × أشهر للقراءة، وmelt يعيده طويلًا للرسم والتجميع. التحويلان متعاكسان ويجب أن يحفظا المجموع الكلي نفسه، وهو فحص سريع لسلامة التشكيل.",
            "A long table: month, city, revenue. pivot_table makes it a cities × months matrix for reading; melt returns it long for charting and grouping. The two transforms are inverses and must preserve the same grand total—a quick reshaping sanity check.",
          ),
          p(
            "عند المحور اختر دالة التجميع بوعي: sum للإيراد وmean للمتوسط وcount للعدد، فالافتراضي قد لا يطابق سؤالك.",
            "When pivoting choose the aggregation deliberately: sum for revenue, mean for averages, count for counts—the default may not match your question.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

long = pd.DataFrame({
    "month": ["2026-10", "2026-10", "2026-11", "2026-11"],
    "city": ["Cairo", "Riyadh", "Cairo", "Riyadh"],
    "revenue": [240.0, 220.0, 300.0, 260.0],
})
wide = long.pivot_table(index="city", columns="month",
                        values="revenue", aggfunc="sum")
back = wide.reset_index().melt(id_vars="city", var_name="month",
                               value_name="revenue")
print(wide.values.tolist())
print(long["revenue"].sum(), back["revenue"].sum())`,
          explanation: p(
            "محور ثم إذابة يعيدان المجموع نفسه: تشكيل بلا فقد.",
            "Pivot then melt returns the same total: reshaping without loss.",
          ),
          expectedOutput: "[[240.0, 300.0], [220.0, 260.0]]\n1020.0 1020.0",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: الطويل للتحليل والعريض للعرض",
            "Tip: long for analysis, wide for presentation",
          ),
          body: p(
            "خزّن وحلّل طويلًا، واعرض عريضًا عند التسليم فقط، فيبقى مصدر واحد مرن لكل سؤال جديد.",
            "Store and analyse long; present wide only at delivery, keeping one flexible source for every new question.",
          ),
        },
      },
      {
        title: p("ربط ينفجر: عندما يتضاعف صفوفك بلا إنذار", "The exploding join: when your rows multiply without warning"),
        paragraphs: [
          p("أخطر خطأ ربط صامت: مفتاح غير فريد في الجدول الأيمن يضاعف صفوف الأيسر، فيتضخم الإيراد المجمع وأنت تظنه نموًا. في الكود جدول عملاء فيه عميل مكرر، وربط الطلبات به يحوّل ثلاثة طلبات إلى خمسة صفوف. الدفاع بثلاثة فحوص: عدّ الصفوف قبل الربط وبعده، وتأكد من فرادة مفتاح الجدول المرجعي، واستخدم وسيط validate في pandas ليصرخ عند انتهاك علاقة متوقعة ككثير-لواحد بدل ابتلاعها.", "The most dangerous silent join error: a non-unique key in the right table multiplies left rows, inflating aggregated revenue while you think it is growth. In the code a customers table has a duplicated customer, and joining orders to it turns three orders into five rows. Defense in three checks: count rows before and after joining, verify uniqueness of the reference table's key, and use pandas' validate argument to scream when an expected relationship like many-to-one is violated instead of swallowing it."),
          p("وإعادة التشكيل بين الطويل والعريض قرار تحليل لا ذوق: الطويل صف لكل قياس يناسب التجميع والرسوم، والعريض عمود لكل شهر يناسب قراءة بشرية ومقارنة. المحور (Pivot) يلخص بقيم مجمعة، والإذابة (Melt) تفك العريض لطويل. وانتبه: محور بمتوسط افتراضي قد يخفي عددًا، فحدد دالة التجميع صراحة دائمًا. وبعد كل إعادة تشكيل تحقق من حفظ المجموع: مجموع الإيراد قبل وبعد يجب أن يتطابق، وإلا فقدت أو ضاعفت بيانات في الطريق.", "Reshaping between long and wide is an analysis decision, not taste: long, one row per measurement, suits grouping and charts; wide, one column per month, suits human reading and comparison. Pivot summarizes with aggregated values, melt unpacks wide to long. Beware: a pivot with default mean may hide counts, so always declare the aggregation function explicitly. After every reshape verify total preservation: revenue sum before and after must match, or you lost or duplicated data on the way."),
        ],
        code: {
          language: "python",
          snippet: "import pandas as pd\n\norders = pd.DataFrame({\"order_id\": [1, 2, 3], \"customer_id\": [10, 20, 10],\n                       \"revenue\": [100, 200, 150]})\ncustomers = pd.DataFrame({\"customer_id\": [10, 10, 20],  # duplicated key!\n                          \"name\": [\"Sara\", \"Sara\", \"Omar\"]})\nmerged = orders.merge(customers, on=\"customer_id\", how=\"left\")\nprint(\"orders:\", len(orders), \"after merge:\", len(merged))\nprint(\"revenue before:\", orders[\"revenue\"].sum(),\n      \"after:\", merged[\"revenue\"].sum())",
          explanation: p("مفتاح عميل مكرر ضاعف طلبًا فتضخم الإيراد من 450 إلى 700 بصمت، وعدّ الصفوف قبل الربط وبعده يكشف الانفجار فورًا.", "A duplicated customer key multiplied an order, inflating revenue from 450 to 700 silently, and counting rows before and after the join exposes the explosion immediately."),
          expectedOutput: "orders: 3 after merge: 5\nrevenue before: 450 after: 700",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: عدّ قبل الربط وبعده", "Warning: count before and after joining"),
          body: p("صفوف بعد الربط أكثر من قبلها تعني مفتاحًا مكررًا يضخّم كل مجموع لاحق؛ استخدم validate ليُرفض الانتهاك صراحة.", "More rows after joining than before means a duplicated key inflating every later total; use validate so violations are refused explicitly."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: inner يحذف غير المتطابق بصمت",
          "Mistake: inner silently deleting unmatched",
        ),
        body: p(
          "طلبات بلا عميل تختفي من الإيراد دون أثر؛ ابدأ left وعدّ غير المتطابق وقرر بوعي.",
          "Customer-less orders vanish from revenue without trace; start left, count unmatched, decide deliberately.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: مفاتيح بصيغ مختلفة",
          "Mistake: keys in different formats",
        ),
        body: p(
          "رقم عميل عددًا هنا ونصًا هناك لا يتطابق أبدًا؛ وحّد نوع المفتاح وصيغته قبل الربط.",
          "A customer id as number here and text there never matches; unify key type and format before joining.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: تكديس بلا عمود مصدر",
          "Mistake: stacking with no source column",
        ),
        body: p(
          "بعد concat لا تعرف صفًا من أي شهر جاء عند التدقيق؛ عمود مصدر يعلّم كل صف.",
          "After concat you cannot tell which month a row came from at audit; a source column marks every row.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: عملاء بلا طلبات",
          "Exercise: customers with no orders",
        ),
        prompt: p(
          "اربط العملاء بالطلبات يساريًا واستخرج من لا طلب لهم لاستهدافهم بحملة.",
          "Left-join customers to orders and extract those with no orders for a campaign.",
        ),
        requirements: [
          p("ربط من جهة العملاء.", "Join from the customers side."),
          p("تصفية NaN في رقم الطلب.", "Filter NaN in order id."),
        ],
        hint: p(
          "غير المتطابق هنا هو الهدف لا مشكلة.",
          "Here the unmatched are the target, not a problem.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

customers = pd.DataFrame({"customer_id": [10, 11, 12], "city": ["Cairo", "Riyadh", "Dubai"]})
orders = pd.DataFrame({"order_id": [1, 2], "customer_id": [10, 10]})
merged = customers.merge(orders, on="customer_id", how="left")
idle = merged[merged["order_id"].isna()]
print(idle["customer_id"].tolist())`,
          explanation: p(
            "عميلان بلا طلبات يظهران NaN في رقم الطلب جاهزين للاستهداف.",
            "Two order-less customers show NaN order id, ready for targeting.",
          ),
        },
      },
      {
        title: p("تمرين: أذب جدولًا عريضًا", "Exercise: melt a wide table"),
        prompt: p(
          "جدول عريض فيه مدينة وأعمدة أشهر. أذبه طويلًا واحسب إيراد كل مدينة من الشكل الطويل.",
          "A wide table with city and month columns. Melt it long and compute revenue per city from the long form.",
        ),
        requirements: [
          p("melt بـid_vars للمدينة.", "melt with id_vars for city."),
          p("تجميع من الشكل الطويل.", "Aggregate from the long form."),
        ],
        hint: p(
          "var_name للشهر وvalue_name للإيراد.",
          "var_name for month, value_name for revenue.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

wide = pd.DataFrame({
    "city": ["Cairo", "Riyadh"],
    "2026-10": [240.0, 220.0],
    "2026-11": [300.0, 260.0],
})
long = wide.melt(id_vars="city", var_name="month", value_name="revenue")
print(long.groupby("city")["revenue"].sum().to_dict())`,
          explanation: p(
            "الشكل الطويل يجعل التجميع والرسم عملية واحدة بسيطة.",
            "The long form makes grouping and charting one simple operation.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "نوع الربط قرار تحليلي: ابدأ left وعدّ غير المتطابق.",
        "Join kind is an analytical decision: start left, count unmatched.",
      ),
      p(
        "validate وعدّ الصفوف يحرسان من تضاعف صامت.",
        "validate and row counts guard against silent multiplication.",
      ),
      p(
        "concat بعمود مصدر وأسماء موحدة قبل التكديس.",
        "concat with a source column and unified names before stacking.",
      ),
      p(
        "طويل للتحليل والرسم وعريض لقراءة البشر.",
        "Long for analysis and charting, wide for human reading.",
      ),
      p(
        "pivot وmelt متعاكسان يحفظان المجموع الكلي.",
        "pivot and melt are inverses preserving the grand total.",
      ),
    ],
    glossary: [
      [
        "Merge / Join",
        "ربط جدولين بمفتاح مشترك بأنواع تطابق مختلفة.",
        "Joining two tables on a shared key with different match kinds.",
      ],
      [
        "validate",
        "فرض حبة الربط المتوقعة وانهيار صاخب عند انتهاكها.",
        "Enforcing expected join grain, failing loudly on violation.",
      ],
      [
        "Long form",
        "شكل طويل: صف لكل مشاهدة وعمود للمتغير والقيمة.",
        "A row per observation, columns for variable and value.",
      ],
      [
        "Wide form",
        "شكل عريض: عمود لكل قيمة فئة كالشهر.",
        "A column per category value, like month.",
      ],
      [
        "Melt",
        "إذابة العريض طويلًا بتحويل الأعمدة صفوفًا.",
        "Turning wide into long by converting columns to rows.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: verified join
import pandas as pd

orders = pd.DataFrame({"customer_id": [10, 11, 99], "revenue": [150.0, 220.0, 300.0]})
customers = pd.DataFrame({"customer_id": [10, 11], "city": ["Cairo", "Riyadh"]})
merged = orders.merge(customers, on="customer_id", how="left", validate="many_to_one")
print("unmatched:", int(merged["city"].isna().sum()))
print(merged.groupby("city")["revenue"].sum())`,
    quiz: [
      {
        question: p(
          "بعد merge زادت الصفوف من 1000 إلى 1400. التفسير الأرجح؟",
          "After merge rows grew from 1,000 to 1,400. Most likely explanation?",
        ),
        options: [
          p(
            "مفتاح مكرر في جدول اليمين ضاعف صفوف اليسار",
            "A duplicated key in the right table multiplied left rows",
          ),
          p("pandas أضاف صفوفًا احتياطية", "pandas added spare rows"),
          p("الفهرس تضخم", "The index bloated"),
          p("البيانات تحسنت", "The data improved"),
        ],
        answer: 0,
        explanation: p(
          "تكرار المفتاح يضاعف كل صف مقابل؛ validate وعدّ الصفوف يكشفانه.",
          "Key duplication multiplies every matching row; validate and row counts expose it.",
        ),
      },
      {
        question: p(
          "تريد طلبات مع مدينة العميل دون فقد أي طلب. نوع الربط؟",
          "You want orders with customer city losing no order. Join kind?",
        ),
        options: [
          p("inner", "inner"),
          p(
            "left من الطلبات مع عدّ غير المتطابق",
            "left from orders, counting unmatched",
          ),
          p("cross", "cross"),
          p("لا ربط، انسخ يدويًا", "No join; copy manually"),
        ],
        answer: 1,
        explanation: p(
          "left يحفظ كل الطلبات ويجعل غياب العميل NaN معدودًا مرئيًا.",
          "left preserves all orders and makes missing customers counted, visible NaN.",
        ),
      },
      {
        question: p(
          "أعمدة «مبيعات_يناير» إلى «مبيعات_ديسمبر» وتحتاج رسم اتجاه. الخطوة؟",
          "Columns 'sales_jan' to 'sales_dec' and you need a trend chart. Step?",
        ),
        options: [
          p("رسم كل عمود منفصلًا", "Chart each column separately"),
          p("حذف نصف الأعمدة", "Delete half the columns"),
          p(
            "إذابة melt إلى شهر وقيمة ثم الرسم من الطويل",
            "Melt to month and value, then chart from long form",
          ),
          p("تحويلها نصوصًا", "Convert them to text"),
        ],
        answer: 2,
        explanation: p(
          "أدوات الرسم تريد متغير شهر عمودًا وقيمة عمودًا: الشكل الطويل.",
          "Charting tools want a month variable column and a value column: long form.",
        ),
      },
      {
        question: p(
          "مفتاح عميل عدد في الطلبات ونص في العملاء ونسبة التطابق صفر. السبب؟",
          "Customer key is numeric in orders, text in customers, match rate zero. Cause?",
        ),
        options: [
          p("العملاء غائبون فعلًا كلهم", "All customers are truly absent"),
          p("الربط يحتاج فهرسًا", "The join needs an index"),
          p("الذاكرة ممتلئة", "Memory is full"),
          p(
            "نوع المفتاح مختلف فلا يتطابق؛ وحّده قبل الربط",
            "Key types differ so nothing matches; unify before joining",
          ),
        ],
        answer: 3,
        explanation: p(
          "10 العددية لا تساوي «10» النصية في الربط؛ توحيد النوع شرط تطابق.",
          "Numeric 10 never equals text '10' in a join; type unification is a matching prerequisite.",
        ),
      },
    ],
  }),
  lesson({
    slug: "eda-exploratory-analysis",
    title: p(
      "التحليل الاستكشافي (Exploratory Data Analysis): أسئلة وتوزيعات (Distributions) وعلاقات (Relationships) قبل الاستنتاج",
      "Exploratory data analysis: questions, distributions, and relationships before conclusions",
    ),
    summary: p(
      "الاستكشاف مرحلة الأسئلة لا الإجابات: نوزّع كل متغير، ونقارن المجموعات، ونبحث عن علاقات وشذوذ وأنماط زمنية، ونولّد فرضيات قابلة للاختبار. EDA منضبط يمنع القفز لاستنتاج من أول جدول يعجبنا.",
      "Exploration is the questions phase, not answers: we distribute every variable, compare groups, hunt relationships, anomalies, and time patterns, and generate testable hypotheses. Disciplined EDA prevents leaping to conclusions from the first table we like.",
    ),
    duration: "65 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/visualization.html",
    prerequisites: [
      p(
        "الدروس السابقة: تنظيف ودمج وتجميع ورسم أساسي.",
        "Previous lessons: cleaning, merging, grouping, basic charting.",
      ),
      p(
        "مفاهيم توزيع ومتوسط ووسيط.",
        "Distribution, mean, and median concepts.",
      ),
    ],
    objectives: [
      p(
        "فحص توزيع كل عمود عددي وفئوي قبل التحليل.",
        "Examine every numeric and categorical column's distribution first.",
      ),
      p(
        "مقارنة مجموعات بمقاييس مركز وانتشار ونسب.",
        "Compare groups by centre, spread, and shares.",
      ),
      p(
        "كشف علاقات ثنائية بمحاور وارتباط أولي.",
        "Detect pairwise relationships with pivots and initial correlation.",
      ),
      p(
        "رصد أنماط زمنية وشذوذ في سلسلة يومية.",
        "Spot time patterns and anomalies in a daily series.",
      ),
      p(
        "صياغة فرضيات قابلة للاختبار من الاستكشاف.",
        "Formulate testable hypotheses from exploration.",
      ),
    ],
    explanation: [
      p(
        "EDA يبدأ بأسئلة مكتوبة لا بأدوات: كيف يتوزع إيراد الطلب؟ هل تختلف المدن؟ هل توجد علاقة بين الخصم وحجم الطلب؟ متى يبلغ النشاط ذروته؟ ثم لكل سؤال فحص صغير: توزيع، مقارنة، علاقة، زمن. وكل ملاحظة تُسجل مع رقمها، وكل نمط مثير يتحول فرضية تُختبر لاحقًا ببيانات أو فترة جديدة، لأن الاستكشاف نفسه يولّد صدفًا تبدو أنماطًا.",
        "EDA starts with written questions, not tools: how is order revenue distributed? Do cities differ? Is there a relationship between discount and order size? When does activity peak? Then a small check per question: distribution, comparison, relationship, time. Every observation is recorded with its number, and every exciting pattern becomes a hypothesis to test later on new data or a new period, because exploration itself generates coincidences that look like patterns.",
      ),
      p(
        "توزيع العدد يروي قصته: الوسيط والربيعيات والأقصى يكشفون الالتواء والشاذ، ومدرج تكراري يري الشكل بلمحة. ومقارنة المجموعات لا تكتفي بالمتوسط: وسيط وانتشار وحجم مجموعة معًا، لأن متوسط مدينة من خمسة طلبات لا يقارن بمتوسط ألف طلب. ونسب الفئات بمقام واضح دائمًا: نسبة من ماذا؟",
        "A numeric distribution tells its story: median, quartiles, and max reveal skew and outliers, and a histogram shows the shape at a glance. Comparing groups needs more than the mean: median, spread, and group size together, because a city mean from five orders does not compare with a mean of a thousand. Category shares always need a clear denominator: a share of what?",
      ),
      p(
        "العلاقات الثنائية بمحور متوسطات أو ارتباط أولي تلمّح ولا تثبت: خصم أعلى يصاحب طلبات أكبر قد يعني أن الخصم يحفز الشراء أو أن الطلبات الكبيرة تستحق خصمًا. الاستكشاف يولّد الفرضية، والتجربة أو التصميم السببي يختبرها. ومن يقدّم ارتباطًا استكشافيًا كسبب مؤكد يبيع الوهم بثقة.",
        "Pairwise relationships via mean pivots or initial correlation hint, never prove: higher discount accompanying bigger orders may mean discount stimulates buying or that big orders earn discounts. Exploration generates the hypothesis; an experiment or causal design tests it. Whoever presents an exploratory correlation as a confirmed cause sells illusion with confidence.",
      ),
    ],
    sections: [
      {
        title: p(
          "توزيع ومقارنة مجموعات بأرقام كاملة",
          "Distribution and group comparison with complete numbers",
        ),
        paragraphs: [
          p(
            "لإيراد الطلب: وسيط وربيعيات وأقصى وحصة أعلى 1% من الإيراد، فتعرف إن كان المتوسط يمثل طلبًا نموذجيًا أم تجذبه قلة ضخمة. ولمدن: عدد ووسيط ومتوسط وحصة معًا في جدول واحد.",
            "For order revenue: median, quartiles, max, and the top 1% share of revenue, so you know whether the mean represents a typical order or is dragged by a huge few. For cities: count, median, mean, and share together in one table.",
          ),
          p(
            "حصة الأعلى تكشف التركّز: إن كان أعلى 5% من العملاء يصنعون 60% من الإيراد فاستراتيجية الاحتفاظ بهم أهم من اكتساب جدد، وهي فرضية عمل تولد من رقم استكشافي واحد.",
            "Top share reveals concentration: if the top 5% of customers make 60% of revenue, retaining them matters more than acquiring new ones—a business hypothesis born from one exploratory number.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

orders = pd.DataFrame({
    "city": ["Cairo"] * 4 + ["Riyadh"] * 4,
    "revenue": [80.0, 90.0, 100.0, 110.0, 150.0, 160.0, 170.0, 900.0],
})
summary = orders.groupby("city")["revenue"].agg(
    orders="size", median="median", mean="mean", max="max")
summary["share"] = (orders.groupby("city")["revenue"].sum()
                    / orders["revenue"].sum()).round(3)
print(summary.round(1).to_dict("index"))`,
          explanation: p(
            "وسيط الرياض 165 ومتوسطها 345: شاذ واحد يضاعف المتوسط.",
            "Riyadh median 165 vs mean 345: one outlier doubles the mean.",
          ),
          expectedOutput:
            "{'Cairo': {'orders': 4, 'median': 95.0, 'mean': 95.0, 'max': 110.0, 'share': 0.216}, 'Riyadh': {'orders': 4, 'median': 165.0, 'mean': 345.0, 'max': 900.0, 'share': 0.784}}",
        },
        table: {
          title: p(
            "قرار: أي فحص استكشافي لأي سؤال؟",
            "Decision: which exploratory check for which question?",
          ),
          headers: [
            p("السؤال", "Question"),
            p("الفحص", "Check"),
            p("المخرج", "Output"),
          ],
          rows: [
            [
              p("كيف يتوزع متغير؟", "How is a variable distributed?"),
              p("وسيط وربيعيات ومدرج", "Median, quartiles, histogram"),
              p("شكل والتواء وشاذ", "Shape, skew, outliers"),
            ],
            [
              p("هل تختلف المجموعات؟", "Do groups differ?"),
              p("عدد ووسيط وانتشار وحصة", "Count, median, spread, share"),
              p("مقارنة عادلة", "Fair comparison"),
            ],
            [
              p("هل يرتبط متغيران؟", "Are two variables related?"),
              p("محور متوسطات وارتباط", "Mean pivot and correlation"),
              p("فرضية للاختبار", "Hypothesis to test"),
            ],
            [
              p("هل نمط زمني؟", "Is there a time pattern?"),
              p("تجميع يومي ورسم خطي", "Daily aggregation, line chart"),
              p("اتجاه وموسمية وشذوذ", "Trend, seasonality, anomalies"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: متوسط بلا حجم مجموعة",
            "Warning: a mean with no group size",
          ),
          body: p(
            "متوسط مدينة من طلبين يتصدر تقريرًا فيضلّل القرار؛ اعرض العدد بجانب كل متوسط دائمًا.",
            "A city mean from two orders tops a report and misleads the decision; always show count beside every mean.",
          ),
        },
      },
      {
        title: p(
          "من ملاحظة إلى فرضية قابلة للاختبار",
          "From observation to a testable hypothesis",
        ),
        paragraphs: [
          p(
            "ملاحظة: طلبات نهاية الأسبوع أكبر وسيطًا. فرضية: عملاء نهاية الأسبوع يشترون للعائلة بكميات أكبر. اختبار: مقارنة الفترة التالية بالتعريف نفسه، أو فحص فئات المنتجات نهاية الأسبوع. الفرضية الجيدة تتنبأ برقم في بيانات لم تُرَ بعد.",
            "Observation: weekend orders have a larger median. Hypothesis: weekend customers buy family quantities. Test: compare the next period with the same definition, or examine weekend product categories. A good hypothesis predicts a number in unseen data.",
          ),
          p(
            "سجّل كل ملاحظة استكشافية بسطر: السؤال والرقم والفرضية وطريقة اختبارها. هذا السجل يمنع تحويل الصدف إلى «حقائق» في العرض النهائي.",
            "Record every exploratory observation in one line: question, number, hypothesis, test method. This log prevents coincidences becoming 'facts' in the final presentation.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

orders = pd.DataFrame({
    "weekday": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sat", "Sun"],
    "revenue": [90.0, 95.0, 100.0, 105.0, 120.0, 210.0, 230.0, 200.0],
})
orders["weekend"] = orders["weekday"].isin(["Sat", "Sun"])
print(orders.groupby("weekend")["revenue"].agg(["size", "median"]).to_dict("index"))`,
          explanation: p(
            "وسيط نهاية الأسبوع ضعف أيام العمل تقريبًا: ملاحظة تطلب فرضية واختبارًا.",
            "Weekend median is roughly double weekdays: an observation demanding a hypothesis and a test.",
          ),
          expectedOutput:
            "{False: {'size': 5, 'median': 100.0}, True: {'size': 3, 'median': 210.0}}",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: اسأل «مقارنة بماذا؟» لكل رقم",
            "Tip: ask 'compared with what?' for every number",
          ),
          body: p(
            "كل ملاحظة استكشافية تحتاج مرجعًا: فترة سابقة أو مجموعة أخرى أو توقع مسبق، وإلا فهي رقم يتيم.",
            "Every exploratory observation needs a reference: a prior period, another group, or a prior expectation—otherwise it is an orphan number.",
          ),
        },
      },
      {
        title: p("استكشاف بأسئلة مكتوبة لا بصيد عشوائي", "Exploration with written questions, not random fishing"),
        paragraphs: [
          p("التحليل الاستكشافي الجيد يبدأ بأسئلة مكتوبة قبل فتح البيانات: كيف يتوزع إيراد الطلب؟ هل تختلف المدن؟ هل توجد علاقة بين خصم وحجم طلب؟ كل سؤال له رسم وجدول يجيبان، وملاحظة تُكتب فورًا مع رقمها. الصيد العشوائي في مئات الأعمدة يجد «علاقات» بالصدفة حتمًا؛ كلما زادت المقارنات زادت الإيجابيات الكاذبة، فميّز بين ملاحظة استكشافية تحتاج تأكيدًا على بيانات جديدة وحقيقة مؤكدة.", "Good exploratory analysis starts with written questions before opening data: how is order revenue distributed? Do cities differ? Is there a relation between discount and order size? Each question has a chart and table answering it, and an observation written immediately with its number. Random fishing across hundreds of columns inevitably finds 'relations' by chance; the more comparisons, the more false positives, so distinguish an exploratory observation needing confirmation on new data from a confirmed fact."),
          p("وفي الكود مقارنة مجموعتين بأرقام كاملة لا متوسط وحده: عدد ووسيط ومتوسط وانتشار لكل مدينة، لأن متوسطين متقاربين قد يخفيان توزيعين مختلفين تمامًا. وارسم التوزيع قبل أي نموذج: التواء شديد أو قمتان أو شاذ وحيد كلها قرارات تحليل لاحقة. واختم الاستكشاف بقائمة فرضيات قابلة للاختبار مرتبة بالأثر والكلفة، لا بكومة رسوم؛ الاستكشاف الذي لا ينتهي بفرضية أو قرار كان ترفيهًا بصريًا.", "In the code, comparing two groups with complete numbers, not mean alone: count, median, mean, and spread per city, because two close means may hide entirely different distributions. Plot the distribution before any model: heavy skew, two peaks, or a lone outlier are all later analysis decisions. End exploration with a list of testable hypotheses ordered by impact and cost, not a pile of charts; exploration ending in no hypothesis or decision was visual entertainment."),
        ],
        code: {
          language: "python",
          snippet: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"city\": [\"Riyadh\"]*4 + [\"Jeddah\"]*4,\n    \"revenue\": [100, 110, 120, 900, 90, 100, 110, 120],\n})\nsummary = df.groupby(\"city\")[\"revenue\"].agg([\"count\", \"median\", \"mean\", \"std\"])\nprint(summary.round(1).to_string())\nprint(\"Riyadh mean is dragged by one 900 order; median tells the typical\")",
          explanation: p("متوسط الرياض منفوخ بطلب شاذ واحد بينما وسيطها قريب من جدة، فالمقارنة الكاملة تمنع قرارًا مبنيًا على متوسط مخدوع.", "Riyadh's mean is inflated by one outlier order while its median is close to Jeddah's, so complete comparison prevents a decision built on a deceived mean."),
          expectedOutput: "        count  median   mean    std\ncity                               \nJeddah      4   105.0  105.0   12.9\nRiyadh      4   115.0  307.5  395.1\nRiyadh mean is dragged by one 900 order; median tells the typical",
        },
        callout: {
          kind: "note",
          title: p("ملاحظة: ملاحظة ليست حقيقة", "Note: an observation is not a fact"),
          body: p("ما تجده بالاستكشاف فرضية تحتاج تأكيدًا على بيانات لم تُستخدم في اكتشافها، خاصة مع مقارنات كثيرة.", "What exploration finds is a hypothesis needing confirmation on data not used to discover it, especially with many comparisons."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: استنتاج سببي من ارتباط استكشافي",
          "Mistake: causal conclusion from exploratory correlation",
        ),
        body: p(
          "الارتباط يلمّح لفرضية ولا يثبت سببًا؛ التجربة أو التصميم السببي وحده يختبر.",
          "Correlation hints at a hypothesis and proves no cause; only an experiment or causal design tests it.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: انتقاء النمط الأجمل وتجاهل الباقي",
          "Mistake: cherry-picking the prettiest pattern",
        ),
        body: p(
          "فحص عشرين علاقة يولّد صدفة جميلة حتمًا؛ سجّل كل ما فحصته لا ما أعجبك فقط.",
          "Checking twenty relationships inevitably generates one pretty coincidence; record everything checked, not only what pleased you.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: نسبة بلا مقام واضح",
          "Mistake: a share with no clear denominator",
        ),
        body: p(
          "«60%» من ماذا؟ طلبات أم إيراد أم عملاء؟ المقام الغامض يضلّل أكثر من الرقم الخاطئ.",
          "'60%' of what—orders, revenue, or customers? A vague denominator misleads more than a wrong number.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: استكشف تركز الإيراد",
          "Exercise: explore revenue concentration",
        ),
        prompt: p(
          "احسب حصة أعلى عميلين من إيراد ثمانية عملاء، واكتب فرضية عمل من الرقم.",
          "Compute the top two customers' share of eight customers' revenue, and write a business hypothesis from the number.",
        ),
        requirements: [
          p(
            "ترتيب تنازلي وحصة من الإجمالي.",
            "Descending sort and share of total.",
          ),
          p(
            "فرضية قابلة للاختبار بجملة واحدة.",
            "A testable hypothesis in one sentence.",
          ),
        ],
        hint: p(
          "nlargest ثم قسمة على المجموع.",
          "nlargest then divide by the total.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

customers = pd.DataFrame({
    "customer_id": range(1, 9),
    "revenue": [5000.0, 3000.0, 400.0, 350.0, 300.0, 250.0, 200.0, 100.0],
})
share = customers.nlargest(2, "revenue")["revenue"].sum() / customers["revenue"].sum()
print(round(share, 3))
print("Hypothesis: losing top-2 customers cuts revenue by over 80%; retention beats acquisition.")`,
          explanation: p(
            "عميلان يصنعان 83% من الإيراد: تركز خطير يولّد أولوية احتفاظ.",
            "Two customers make 83% of revenue: dangerous concentration generating a retention priority.",
          ),
        },
      },
      {
        title: p(
          "تمرين: قارن قناتين بعدالة",
          "Exercise: compare two channels fairly",
        ),
        prompt: p(
          "قارن قناتي إعلان وعضوي بعدد ووسيط ومتوسط وحصة إيراد، واكتب ملاحظة حذرة.",
          "Compare ads and organic channels by count, median, mean, and revenue share; write a cautious observation.",
        ),
        requirements: [
          p(
            "أربعة مقاييس معًا لا متوسط وحده.",
            "Four metrics together, not mean alone.",
          ),
          p("ملاحظة بلا ادعاء سببي.", "An observation with no causal claim."),
        ],
        hint: p(
          "agg بعدد ووسيط ومتوسط ثم حصة.",
          "agg count, median, mean, then share.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

orders = pd.DataFrame({
    "channel": ["ads"] * 4 + ["organic"] * 4,
    "revenue": [80.0, 90.0, 100.0, 600.0, 110.0, 120.0, 130.0, 140.0],
})
summary = orders.groupby("channel")["revenue"].agg(["size", "median", "mean"])
print(summary.round(1).to_dict("index"))
print("Note: ads mean leads only via one 600 order; medians favour organic.")`,
          explanation: p(
            "الوسيط يقلب الانطباع الذي صنعه متوسط جذبه شاذ واحد.",
            "The median reverses the impression made by a mean dragged by one outlier.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "الاستكشاف أسئلة مكتوبة وفحوص صغيرة مسجلة.",
        "Exploration is written questions and recorded small checks.",
      ),
      p(
        "توزيع ووسيط وانتشار وحجم قبل أي مقارنة.",
        "Distribution, median, spread, and size before any comparison.",
      ),
      p(
        "حصة الأعلى تكشف تركز الإيراد ومخاطره.",
        "Top share reveals revenue concentration and its risk.",
      ),
      p(
        "ارتباط استكشافي فرضية لا سبب مؤكد.",
        "Exploratory correlation is a hypothesis, not a confirmed cause.",
      ),
      p(
        "كل رقم بمقام ومقارنة مرجعية واضحين.",
        "Every number with a clear denominator and reference comparison.",
      ),
    ],
    glossary: [
      [
        "EDA",
        "تحليل استكشافي: فحص التوزيعات والعلاقات قبل الاستنتاج.",
        "Exploratory analysis: examining distributions and relationships before conclusions.",
      ],
      [
        "Distribution",
        "توزيع: شكل انتشار قيم متغير ومركزه وانتشاره.",
        "The shape of a variable's spread, centre, and dispersion.",
      ],
      [
        "Hypothesis",
        "فرضية قابلة للاختبار تتنبأ برقم في بيانات جديدة.",
        "A testable claim predicting a number in new data.",
      ],
      [
        "Concentration",
        "تركز: حصة قلة صغيرة من الإجمالي كالإيراد.",
        "The share of a small few in the total, like revenue.",
      ],
      [
        "Cherry-picking",
        "انتقاء النتائج الجميلة وتجاهل بقية الفحوص.",
        "Selecting pretty results and ignoring the rest of the checks.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: exploratory summary
import pandas as pd

orders = pd.DataFrame({
    "city": ["Cairo"] * 3 + ["Riyadh"] * 3,
    "revenue": [80.0, 90.0, 100.0, 150.0, 160.0, 900.0],
})
print(orders.groupby("city")["revenue"].agg(["size", "median", "mean", "max"]))`,
    quiz: [
      {
        question: p(
          "متوسط مدينة 345 ووسيطها 165 وأقصاها 900. التفسير الأرجح؟",
          "A city mean is 345, median 165, max 900. Most likely interpretation?",
        ),
        options: [
          p("كل الطلبات كبيرة", "All orders are large"),
          p("البيانات خاطئة حتمًا", "The data is surely wrong"),
          p("الوسيط خطأ حسابي", "The median is a calculation error"),
          p(
            "شاذ أو قلة ضخمة تجذب المتوسط فوق الطلب النموذجي",
            "An outlier or huge few drag the mean above the typical order",
          ),
        ],
        answer: 3,
        explanation: p(
          "فجوة المتوسط والوسيط بصمة الالتواء والشاذ في التوزيع.",
          "A mean-median gap is the fingerprint of skew and outliers in the distribution.",
        ),
      },
      {
        question: p(
          "وجدت ارتباطًا قويًا بين الخصم وحجم الطلب استكشافيًا. الخطوة الصحيحة؟",
          "You found a strong exploratory correlation between discount and order size. Correct next step?",
        ),
        options: [
          p(
            "صياغة فرضية واختبارها بتجربة أو بيانات جديدة قبل ادعاء سببي",
            "Form a hypothesis and test it with an experiment or new data before any causal claim",
          ),
          p(
            "إعلان أن الخصم يسبب الشراء الأكبر فورًا",
            "Announce immediately that discount causes bigger buying",
          ),
          p("رفع الخصم للجميع غدًا", "Raise discount for everyone tomorrow"),
          p("حذف البيانات المخالفة", "Delete contradicting data"),
        ],
        answer: 0,
        explanation: p(
          "الارتباط الاستكشافي يولّد فرضية؛ السببية تحتاج تصميم اختبار.",
          "Exploratory correlation generates a hypothesis; causality needs a test design.",
        ),
      },
      {
        question: p(
          "فحصت 30 علاقة فوجدت واحدة «مذهلة». الحذر الواجب؟",
          "You checked 30 relationships and found one 'amazing' one. Required caution?",
        ),
        options: [
          p("لا حذر، المذهل حقيقي", "No caution; amazing means real"),
          p(
            "صدفة منتقاة محتملة؛ سجّل كل الفحوص واختبر ببيانات جديدة",
            "Possible cherry-picked coincidence; record all checks and test on new data",
          ),
          p(
            "احذف العلاقات التسع والعشرين",
            "Delete the other twenty-nine relationships",
          ),
          p("ضاعف حجم العينة بصمت", "Silently double the sample"),
        ],
        answer: 1,
        explanation: p(
          "تعدد الفحوص يولّد صدفًا جميلة؛ التسجيل والاختبار المستقل يحميانك.",
          "Many checks generate pretty coincidences; recording and independent testing protect you.",
        ),
      },
      {
        question: p(
          "أعلى 5% عملاء يصنعون 60% إيراد. ملاحظة عمل حذرة؟",
          "Top 5% of customers make 60% of revenue. A cautious business observation?",
        ),
        options: [
          p("تجاهل بقية العملاء نهائيًا", "Ignore all other customers entirely"),
          p("الرقم يعني نموًا مؤكدًا", "The number means guaranteed growth"),
          p(
            "تركز خطير: احتفاظ الكبار أولوية فرضية تُختبر بخطة وتكلفة",
            "Dangerous concentration: retaining top customers is a priority hypothesis to test with a plan and cost",
          ),
          p(
            "احذف العملاء الصغار من البيانات",
            "Delete small customers from the data",
          ),
        ],
        answer: 2,
        explanation: p(
          "التركز مخاطرة وفرصة معًا، ويتحول قرارًا بعد اختبار تكلفة الاحتفاظ وأثره.",
          "Concentration is risk and opportunity together, becoming a decision after testing retention cost and effect.",
        ),
      },
    ],
  }),
];
