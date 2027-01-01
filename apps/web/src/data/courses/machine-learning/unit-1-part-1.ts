import type { CourseLesson } from "@/data/course-types";

export const mlUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-machine-learning",
    titleAr:
      "ما تعلّم الآلة (Machine Learning)؟ أنواعه ودورة عمله من المشكلة إلى النموذج",
    titleEn: "What is machine learning? Types and the end-to-end workflow",
    summaryAr:
      "مدخل كورس تعلّم الآلة في مجال البيانات والذكاء الاصطناعي، يبني على Python وSQL وتحليل البيانات ويمهّد للتعلم العميق وMLOps. تعلّم الآلة أن يستخرج البرنامج قواعد التنبؤ من أمثلة سابقة بدل كتابتها يدويًا: نغذّيه بيانات تاريخية فيتعلم نمطًا يعمّم على حالات جديدة. نبني طوال الكورس مشروعين متوازيين: التنبؤ بتسرّب عملاء متجر (تصنيف) والتنبؤ بمبيعاته (انحدار)، بأدوات Python وpandas وscikit-learn.",
    summaryEn:
      "Entry to Machine Learning in the data and AI domain, building on Python, SQL, and data analysis, and paving the way for deep learning and MLOps. Machine learning means the program extracts prediction rules from past examples instead of hand-written rules: feed it historical data and it learns a pattern that generalizes to new cases. Throughout the course we build two parallel projects—predicting store customer churn (classification) and store sales (regression)—with Python, pandas, and scikit-learn.",
    duration: "60 دقيقة",
    source: "https://scikit-learn.org/stable/getting_started.html",
    prerequisitesAr: [
      "موضع الكورس: مجال البيانات والذكاء الاصطناعي، بعد Python وSQL وتحليل البيانات، وقبل التعلم العميق وMLOps.",
      "Python مريحة: دوال وقوائم وقواميس، وأساسيات pandas مفيدة لكننا نشرح ما نحتاجه.",
      "لا رياضيات جامعية شرطًا للبدء؛ نبني الحدس أولًا ثم الصيغ عند الحاجة.",
    ],
    prerequisitesEn: [
      "Course placement: data and AI domain, after Python, SQL, and data analysis, before deep learning and MLOps.",
      "Comfortable Python: functions, lists, dictionaries; pandas basics help but we explain what we need.",
      "No university math required to start; we build intuition first, formulas when needed.",
    ],
    objectivesAr: [
      "شرح الفرق بين البرمجة التقليدية وتعلّم الآلة بمثال واحد واضح.",
      "التمييز بين التعلّم الموجَّه وغير الموجَّه والمعزَّز ومتى يصلح كلٌّ منها.",
      "صياغة مشكلة عمل كمسألة تعلّم: هدف وميزات ومقياس نجاح وتكلفة خطأ.",
      "وصف دورة عمل ML كاملة من تعريف المشكلة إلى المراقبة بعد النشر.",
      "تدريب أول نموذج بـscikit-learn وقراءته وتقييمه على بيانات لم يرها.",
    ],
    objectivesEn: [
      "Explain traditional programming vs machine learning with one clear example.",
      "Distinguish supervised, unsupervised, and reinforcement learning and when each fits.",
      "Frame a business problem as a learning problem: target, features, success metric, error cost.",
      "Describe the full ML workflow from problem definition to post-deployment monitoring.",
      "Train a first scikit-learn model and evaluate it on unseen data.",
    ],
    explanationAr: [
      "في البرمجة التقليدية تكتب القواعد بنفسك: «إذا غاب العميل 90 يومًا فهو متسرّب». في تعلّم الآلة (Machine Learning) تعطي البرنامج أمثلة تاريخية — عملاء بقوا وعملاء تسرّبوا مع خصائص كلٍّ منهم — فيستخرج هو القواعد: أي الخصائص تنبئ بالتسرّب وبأي أوزان. الناتج نموذج (Model): دالة رياضية مدرَّبة تحوّل خصائص عميل جديد إلى تنبؤ (Prediction).",
      "التعلّم الموجَّه (Supervised Learning) يتعلم من أمثلة مُوسومة بالإجابة الصحيحة: تصنيف (Classification) حين تكون الإجابة فئة (يتسرّب/يبقى)، وانحدار (Regression) حين تكون رقمًا (مبيعات الشهر القادم). التعلّم غير الموجَّه (Unsupervised Learning) بلا إجابات: تجميع العملاء في شرائح متشابهة أو ضغط الأبعاد. والتعلّم المعزَّز (Reinforcement Learning) يتعلم بالمحاولة والمكافأة، كالروبوتات والألعاب، وهو خارج نطاق هذا الكورس التأسيسي.",
      "أهم مهارة قبل أي خوارزمية هي صياغة المشكلة (Problem Framing): ما القرار الذي سيتغير بناءً على التنبؤ؟ ما الهدف (Target) بالضبط ومتى يُقاس؟ ما الميزات (Features) المتاحة لحظة التنبؤ لا بعده؟ ما تكلفة كل نوع خطأ؟ نموذج دقيق لمشكلة مصاغة خطأً عديم القيمة، بينما نموذج بسيط لمشكلة مصاغة جيدًا يصنع قيمة فورية.",
      "دورة العمل (Workflow): تعريف المشكلة، جمع البيانات وفهمها، تجهيزها وهندسة الميزات، تقسيمها تدريبًا واختبارًا، تدريب النموذج، تقييمه بمقاييس مناسبة، ضبطه، نشره، ثم مراقبته لأن العالم يتغير والبيانات تنحرف (Data Drift). أغلب وقت المشاريع الحقيقية في البيانات والتقييم لا في الخوارزمية، وسنوزع جهد الكورس على هذا الأساس.",
    ],
    explanationEn: [
      "In traditional programming you write the rules yourself: 'if a customer is absent 90 days, they churned.' In machine learning you give the program historical examples—customers who stayed and who churned, with each one's characteristics—and it extracts the rules: which characteristics predict churn and with what weights. The output is a model: a trained mathematical function turning a new customer's characteristics into a prediction.",
      "Supervised learning learns from examples labeled with the correct answer: classification when the answer is a category (churns/stays), regression when it is a number (next month's sales). Unsupervised learning has no answers: clustering customers into similar segments or compressing dimensions. Reinforcement learning learns by trial and reward, like robotics and games, and is outside this foundational course.",
      "The most important skill before any algorithm is problem framing: what decision changes based on the prediction? What exactly is the target and when is it measured? Which features are available at prediction time, not after? What does each error type cost? An accurate model for a badly framed problem is worthless, while a simple model for a well-framed problem creates immediate value.",
      "The workflow: define the problem, collect and understand data, prepare it and engineer features, split train/test, train the model, evaluate with suitable metrics, tune, deploy, then monitor because the world changes and data drifts. Most real project time goes to data and evaluation, not the algorithm, and the course allocates effort accordingly.",
    ],
    sections: [
      {
        title: {
          ar: "أول نموذج في عشرين سطرًا",
          en: "Your first model in twenty lines",
        },
        paragraphs: {
          ar: [
            "نولّد بيانات تسرّب اصطناعية واقعية الشكل: عمر اشتراك العميل، مشترياته الشهرية، شكاواه، وهدفه: تسرّب أم لا. ثم نقسمها تدريبًا واختبارًا، ونطبّع الميزات، ونقارن نموذجين: خط الأساس الساذج «الجميع يبقى» وانحدارًا لوجستيًا. لاحظ أن الدقة على الاختبار — بيانات لم يرها النموذج — هي الحكم، لا دقة التدريب.",
            "هذا الهيكل نفسه — تقسيم، تجهيز، تدريب، تقييم — سيتكرر في كل درس، وكل درس يعمّق خطوة منه. شغّل الكود وغيّر البذرة العشوائية لترى تذبذب النتائج بنفسك.",
          ],
          en: [
            "We generate realistic-shaped synthetic churn data: subscription age, monthly purchases, complaints, and the target: churned or not. Then split train/test, scale features, and compare two models: the naive 'everyone stays' baseline and logistic regression. Notice test accuracy—data the model never saw—is the judge, not training accuracy.",
            "This same skeleton—split, prepare, train, evaluate—repeats every lesson, each deepening one step. Run the code and change the random seed to see results fluctuate yourself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nrng = np.random.default_rng(42)\nn = 600\ntenure = rng.integers(1, 48, n)          # months subscribed\nspend = rng.normal(60, 25, n).clip(5)    # monthly spend\ncomplaints = rng.poisson(0.6, n)         # support complaints\nlogit = -0.08 * tenure - 0.02 * spend + 1.1 * complaints + 1.5\nprob = 1 / (1 + np.exp(-logit))\ny = (rng.random(n) < prob).astype(int)   # 1 = churned\nX = np.column_stack([tenure, spend, complaints])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42)\nprint('churn rate:', round(y.mean(), 3))\nprint('baseline (all stay):', round((y_te == 0).mean(), 3))\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\nmodel.fit(X_tr, y_tr)\nprint('model test accuracy:', round(model.score(X_te, y_te), 3))",
          explanation: {
            ar: "هيكل كل مشروع ML: بيانات، تقسيم، خط أنابيب تجهيز+نموذج، تقييم على الاختبار.",
            en: "The skeleton of every ML project: data, split, preprocessing+model pipeline, test evaluation.",
          },
          expectedOutput:
            "churn rate: 0.362\nbaseline (all stay): 0.647\nmodel test accuracy: 0.793",
        },
        table: {
          title: {
            ar: "قرار: أي نوع تعلّم لمشكلتك؟",
            en: "Decision: which learning type fits your problem?",
          },
          headers: {
            ar: ["المشكلة", "النوع", "لماذا"],
            en: ["Problem", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هل سيتسرّب هذا العميل؟ (بيانات تاريخية موسومة)",
                "موجَّه — تصنيف",
                "إجابات صحيحة سابقة وفئات محددة",
              ],
              cellsEn: [
                "Will this customer churn? (labeled history)",
                "Supervised — classification",
                "Past correct answers, fixed categories",
              ],
            },
            {
              cellsAr: [
                "كم مبيعات الشهر القادم؟",
                "موجَّه — انحدار",
                "الهدف رقم متصل",
              ],
              cellsEn: [
                "How much will next month sell?",
                "Supervised — regression",
                "Target is a continuous number",
              ],
            },
            {
              cellsAr: [
                "ما شرائح عملائنا الطبيعية؟",
                "غير موجَّه — تجميع",
                "لا إجابات مسبقة؛ نكتشف البنية",
              ],
              cellsEn: [
                "What are our natural customer segments?",
                "Unsupervised — clustering",
                "No prior answers; discover structure",
              ],
            },
            {
              cellsAr: [
                "كيف يلعب وكيل لعبة ليفوز؟",
                "معزَّز",
                "قرارات متسلسلة ومكافأة مؤجلة",
              ],
              cellsEn: [
                "How should an agent play to win?",
                "Reinforcement",
                "Sequential decisions, delayed reward",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط الأساس أولًا دائمًا",
            en: "Tip: baseline first, always",
          },
          body: {
            ar: "قبل أي نموذج اسأل: ما أداء أبسط قاعدة ممكنة؟ نموذج لا يهزم خط الأساس لا قيمة له مهما بدت دقته عالية.",
            en: "Before any model ask: how does the simplest possible rule perform? A model that cannot beat the baseline is worthless however high its accuracy looks.",
          },
        },
      },
      {
        title: {
          ar: "صياغة المشكلة قبل الخوارزمية",
          en: "Framing before algorithms",
        },
        paragraphs: {
          ar: [
            "«التنبؤ بالتسرّب» صياغة ناقصة. الصياغة الكاملة: «لكل عميل نشط اليوم، احتمال تسرّبه خلال 30 يومًا، لنرسل عرض احتفاظ لأعلى 10% خطرًا». منها نشتق: الهدف ثنائي بنافذة 30 يومًا، الميزات يجب أن تسبق اليوم، والمقياس ليس الدقة العامة بل دقة أعلى 10% (Precision@k) لأن ميزانية العروض محدودة.",
            "تكلفة الخطأ غير متماثلة غالبًا: تفويت متسرّب حقيقي يخسر عميلًا، وإنذار كاذب يكلّف عرضًا صغيرًا. هذه النسبة تحدد عتبة القرار لاحقًا، وهي قرار عمل لا قرار خوارزمية. وثّق الصياغة في فقرة قبل لمس البيانات.",
          ],
          en: [
            "'Predict churn' is an incomplete framing. The full one: 'for each active customer today, probability of churning within 30 days, to send a retention offer to the top 10% at risk.' From it we derive: binary target with a 30-day window, features must precede today, and the metric is not overall accuracy but precision in the top 10% (Precision@k) because the offer budget is limited.",
            "Error costs are usually asymmetric: missing a true churner loses a customer; a false alarm costs a small offer. This ratio later sets the decision threshold—a business decision, not an algorithm decision. Document the framing in a paragraph before touching data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Framing checklist as data: fill before modeling\nframing = {\n    'decision': 'send retention offer to top 10% churn risk',\n    'target': 'churned within next 30 days (0/1)',\n    'features_available_at': 'today, before the 30-day window',\n    'metric': 'precision@10% and recall of churners',\n    'cost_missed_churner': 'lost lifetime value ~ 400',\n    'cost_false_alarm': 'offer cost ~ 15',\n    'baseline': 'offer to least-recently-active 10%',\n}\nfor k, v in framing.items():\n    print(f'{k}: {v}')",
          explanation: {
            ar: "وثيقة صياغة قصيرة تمنع أسابيع من العمل على المشكلة الخاطئة.",
            en: "A short framing document prevents weeks of work on the wrong problem.",
          },
          expectedOutput:
            "decision: send retention offer to top 10% churn risk\ntarget: churned within next 30 days (0/1)\nfeatures_available_at: today, before the 30-day window\nmetric: precision@10% and recall of churners\ncost_missed_churner: lost lifetime value ~ 400\ncost_false_alarm: offer cost ~ 15\nbaseline: offer to least-recently-active 10%",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هدف يتسرب من المستقبل",
            en: "Warning: a target leaking from the future",
          },
          body: {
            ar: "إذا عرّفت التسرّب بـ«لم يشترِ في آخر 90 يومًا» ثم استخدمت «أيام منذ آخر شراء» ميزةً، فالنموذج يقرأ الإجابة نفسها. درس البيانات والتسرب يعالج هذا بالتفصيل.",
            en: "If you define churn as 'no purchase in last 90 days' then use 'days since last purchase' as a feature, the model reads the answer itself. The data and leakage lesson treats this in detail.",
          },
        },
      },
      {
        title: {
          ar: "دورة العمل الكاملة وأين يذهب الوقت",
          en: "The full workflow and where time goes",
        },
        paragraphs: {
          ar: [
            "مراحل الدورة: (1) صياغة، (2) جمع وفهم البيانات واستكشافها، (3) تجهيز وهندسة ميزات، (4) تقسيم وتقييم صادق، (5) نمذجة وضبط، (6) نشر كخدمة أو دفعات، (7) مراقبة الانحراف والأداء وإعادة التدريب. في المشاريع الحقيقية تأخذ البيانات والتقييم 70-80% من الجهد؛ الخوارزمية نفسها غالبًا سطور معدودة كما رأيت.",
            "لذلك ترتيب الكورس: وحدة أولى أساسيات ونماذج موجَّهة، ثانية تقييم عميق وغير موجَّه وتعزيز، ثالثة إنتاج: عدم توازن وسلاسل زمنية وتوصية ونصوص وتفسير ونشر ومشروع ختامي. كل درس بمحاكاة تفاعلية وكود قابل للتشغيل وتمرينين.",
          ],
          en: [
            "Workflow stages: (1) framing, (2) collect, understand, explore data, (3) prepare and engineer features, (4) honest splitting and evaluation, (5) modeling and tuning, (6) deploy as service or batches, (7) monitor drift and performance, retrain. In real projects data and evaluation take 70-80% of effort; the algorithm itself is often a few lines, as you saw.",
            "Hence the course order: unit one foundations and supervised models, unit two deep evaluation, unsupervised, and boosting, unit three production: imbalance, time series, recommendation, text, interpretability, deployment, and capstone. Every lesson has an interactive simulation, runnable code, and two exercises.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# The workflow you will repeat all course long\nstages = ['frame', 'collect+explore', 'prepare+features',\n          'split+evaluate', 'model+tune', 'deploy', 'monitor+retrain']\nfor i, s in enumerate(stages, 1):\n    print(i, s)",
          explanation: {
            ar: "سبع مراحل؛ النمذجة واحدة منها فقط.",
            en: "Seven stages; modeling is only one of them.",
          },
          expectedOutput: "1 frame\n2 collect+explore\n3 prepare+features\n4 split+evaluate\n5 model+tune\n6 deploy\n7 monitor+retrain",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أدوات الكورس",
            en: "Note: course tooling",
          },
          body: {
            ar: "Python مع numpy وpandas وscikit-learn أساسًا، وXGBoost/LightGBM في درس التعزيز. ثبّتها بـpip install numpy pandas scikit-learn في بيئة افتراضية.",
            en: "Python with numpy, pandas, and scikit-learn mainly, XGBoost/LightGBM in the boosting lesson. Install with pip install numpy pandas scikit-learn in a virtual environment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء بالخوارزمية",
          en: "Mistake: starting with the algorithm",
        },
        body: {
          ar: "سؤال «أي نموذج أستخدم؟» قبل صياغة المشكلة وفهم البيانات ينتج نماذج دقيقة عديمة القيمة. ابدأ بالقرار والمقياس وخط الأساس.",
          en: "Asking 'which model?' before framing and understanding data yields accurate, worthless models. Start with the decision, metric, and baseline.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحكم بدقة التدريب",
          en: "Mistake: judging by training accuracy",
        },
        body: {
          ar: "نموذج يحفظ بيانات التدريب يحقق 100% عليها ويفشل على الجديد. الحكم دائمًا على بيانات لم يرها النموذج.",
          en: "A model memorizing training data scores 100% on it and fails on new data. Always judge on data the model never saw.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة عالية مضللة",
          en: "Mistake: misleading high accuracy",
        },
        body: {
          ar: "إذا تسرّب 3% فقط فقول «لا أحد يتسرّب» دقته 97% وقيمته صفر. قارن بخط الأساس واختر مقياسًا يناسب تكلفة الخطأ.",
          en: "If only 3% churn, saying 'nobody churns' is 97% accurate and worthless. Compare to baseline and pick a metric matching error costs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صِغ مشكلة عمل",
          en: "Exercise: frame a business problem",
        },
        prompt: {
          ar: "اختر مشكلة من متجر إلكتروني (احتيال، توصيل متأخر، نفاد مخزون) واكتب وثيقة صياغة كاملة كقاموس Python: القرار، الهدف ونافذته، الميزات المتاحة لحظة التنبؤ، المقياس، تكلفتا الخطأ، خط الأساس.",
          en: "Pick an e-commerce problem (fraud, late delivery, stock-out) and write a full framing document as a Python dict: decision, target and window, features available at prediction time, metric, both error costs, baseline.",
        },
        requirements: {
          ar: [
            "هدف قابل للقياس بنافذة زمنية صريحة.",
            "ميزة واحدة على الأقل ممنوعة لأنها من المستقبل، مع التعليل.",
          ],
          en: [
            "A measurable target with an explicit time window.",
            "At least one forbidden feature because it comes from the future, with reasoning.",
          ],
        },
        hint: {
          ar: "اسأل: متى يُتخذ القرار؟ كل ما يحدث بعده ممنوع كميزة.",
          en: "Ask: when is the decision made? Everything after it is forbidden as a feature.",
        },
        solution: {
          language: "python",
          code: "framing = {\n    'decision': 'hold order for manual review if fraud risk high',\n    'target': 'chargeback within 60 days of order (0/1)',\n    'features_available_at': 'checkout time only',\n    'forbidden': 'delivery status, refund requests (future)',\n    'metric': 'recall at fixed review capacity (top 2%)',\n    'cost_missed_fraud': 'order value + chargeback fee',\n    'cost_false_alarm': 'review minutes + delayed shipment',\n    'baseline': 'review orders above a value threshold',\n}",
          explanation: {
            ar: "صياغة الاحتيال تكشف فورًا أن مقياس الدقة العامة عديم المعنى مع ندرة الاحتيال.",
            en: "Fraud framing immediately reveals overall accuracy is meaningless when fraud is rare.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اهزم خط الأساس",
          en: "Exercise: beat the baseline",
        },
        prompt: {
          ar: "عدّل كود الدرس: أضف ميزة رابعة «عدد مرات فتح التطبيق أسبوعيًا» مرتبطة سلبًا بالتسرّب، وقارن دقة النموذج وخط الأساس على الاختبار. ثم اجعل التسرّب نادرًا (غيّر الثابت 1.5 إلى -1.5) ولاحظ ماذا يحدث للدقتين.",
          en: "Modify the lesson code: add a fourth feature 'weekly app opens' negatively related to churn, compare model and baseline test accuracy. Then make churn rare (change constant 1.5 to -1.5) and observe both accuracies.",
        },
        requirements: {
          ar: [
            "طباعة معدل التسرّب ودقتي خط الأساس والنموذج في الحالتين.",
            "تعليق يفسر لماذا تقترب الدقتان عند ندرة التسرّب.",
          ],
          en: [
            "Print churn rate and both accuracies in both cases.",
            "A comment explaining why accuracies converge when churn is rare.",
          ],
        },
        hint: {
          ar: "الميزة الجديدة: rng.poisson(5 - 2*prob) تقريبًا، أو اربطها بالعمر والمشتريات.",
          en: "New feature: roughly rng.poisson(5 - 2*prob), or tie it to tenure and spend.",
        },
        solution: {
          language: "python",
          code: "opens = rng.poisson(np.clip(6 - 4 * prob, 0.5, None))\nX = np.column_stack([tenure, spend, complaints, opens])\n# rare-churn variant: logit = ... - 1.5 instead of + 1.5\n# baseline accuracy jumps toward 95% while model barely moves:\n# accuracy stops discriminating; use recall/precision instead.",
          explanation: {
            ar: "عند ندرة الحدث تصبح الدقة مقياسًا أعمى؛ هذا مدخل درس التقييم وعدم التوازن.",
            en: "When the event is rare, accuracy becomes a blind metric; this motivates the evaluation and imbalance lessons.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعلّم الآلة يستخرج القواعد من أمثلة بدل كتابتها يدويًا.",
      "موجَّه (تصنيف/انحدار)، غير موجَّه (تجميع/أبعاد)، معزَّز (مكافأة).",
      "الصياغة أولًا: قرار وهدف وميزات متاحة ومقياس وتكلفة خطأ وخط أساس.",
      "الحكم على بيانات لم يرها النموذج، ومقارنة بخط الأساس دائمًا.",
      "أغلب الجهد في البيانات والتقييم والمراقبة، لا الخوارزمية.",
    ],
    takeawaysEn: [
      "Machine learning extracts rules from examples instead of hand-writing them.",
      "Supervised (classification/regression), unsupervised (clustering/dimensions), reinforcement (reward).",
      "Frame first: decision, target, available features, metric, error cost, baseline.",
      "Judge on unseen data, always against the baseline.",
      "Most effort goes to data, evaluation, and monitoring, not the algorithm.",
    ],
    glossary: [
      {
        term: "Model",
        definition: {
          ar: "نموذج: دالة مدرَّبة تحوّل الميزات إلى تنبؤ.",
          en: "Trained function mapping features to predictions.",
        },
      },
      {
        term: "Target / Label",
        definition: {
          ar: "هدف/وسم: الإجابة الصحيحة التي نتنبأ بها.",
          en: "The correct answer we predict.",
        },
      },
      {
        term: "Feature",
        definition: {
          ar: "ميزة: خاصية مدخلة يستخدمها النموذج.",
          en: "An input characteristic the model uses.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط أساس: أبسط قاعدة ممكنة للمقارنة.",
          en: "The simplest possible rule, for comparison.",
        },
      },
      {
        term: "Generalization",
        definition: {
          ar: "تعميم: الأداء الجيد على بيانات جديدة لم تُرَ.",
          en: "Performing well on new, unseen data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: first churn model vs baseline\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nrng = np.random.default_rng(42)\nn = 600\ntenure = rng.integers(1, 48, n)\nspend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08 * tenure - 0.02 * spend + 1.1 * complaints + 1.5\ny = (rng.random(n) < 1 / (1 + np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42)\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\nmodel.fit(X_tr, y_tr)\nprint('baseline:', round((y_te == 0).mean(), 3),\n      'model:', round(model.score(X_te, y_te), 3))",
    quiz: [
      {
        questionAr:
          "متجر يريد شرائح عملاء طبيعية دون أي وسوم سابقة. النوع المناسب؟",
        questionEn:
          "A store wants natural customer segments with no prior labels. Which type?",
        optionsAr: ["غير موجَّه — تجميع", "موجَّه — تصنيف", "معزَّز", "انحدار خطي"],
        optionsEn: [
          "Unsupervised clustering",
          "Supervised classification",
          "Reinforcement",
          "Linear regression",
        ],
        answer: 0,
        explanationAr: "بلا إجابات صحيحة سابقة نكتشف البنية بالتجميع.",
        explanationEn:
          "With no prior correct answers we discover structure via clustering.",
      },
      {
        questionAr: "نموذج دقته 97% في كشف احتيال نسبته 3%. أول سؤال تسأله؟",
        questionEn:
          "A fraud model is 97% accurate; fraud rate is 3%. Your first question?",
        optionsAr: [
          "ما خوارزميته؟",
          "ما دقة خط أساس «لا احتيال أبدًا»؟",
          "كم سرعته؟",
          "كم ميزة يستخدم؟",
        ],
        optionsEn: [
          "What algorithm?",
          "What is the 'never fraud' baseline accuracy?",
          "How fast?",
          "How many features?",
        ],
        answer: 1,
        explanationAr:
          "خط الأساس الساذج دقته 97% أيضًا؛ النموذج قد لا يضيف شيئًا.",
        explanationEn:
          "The naive baseline is also 97%; the model may add nothing.",
      },
      {
        questionAr:
          "عرّفت التسرّب بـ«لا شراء في 90 يومًا» واستخدمت «أيام منذ آخر شراء» ميزة. المشكلة؟",
        questionEn:
          "Churn defined as 'no purchase in 90 days'; feature 'days since last purchase'. Problem?",
        optionsAr: [
          "الميزة رقمية",
          "البيانات قليلة",
          "تسرب: الميزة تقرأ تعريف الهدف نفسه",
          "لا مشكلة",
        ],
        optionsEn: [
          "Feature is numeric",
          "Too little data",
          "Leakage: the feature reads the target definition itself",
          "No problem",
        ],
        answer: 2,
        explanationAr:
          "الميزة مشتقة من تعريف الهدف فتفضح الإجابة وتفشل عند الاستخدام الحقيقي المبكر.",
        explanationEn:
          "The feature derives from the target definition, revealing the answer and failing in real early use.",
      },
      {
        questionAr: "أين يذهب أغلب وقت مشروع ML حقيقي عادة؟",
        questionEn: "Where does most time in a real ML project usually go?",
        optionsAr: [
          "اختيار الخوارزمية",
          "كتابة واجهة المستخدم",
          "شراء العتاد",
          "البيانات والتقييم والمراقبة",
        ],
        optionsEn: [
          "Choosing the algorithm",
          "Writing the UI",
          "Buying hardware",
          "Data, evaluation, and monitoring",
        ],
        answer: 3,
        explanationAr:
          "الخوارزمية سطور معدودة؛ البيانات الصادقة والتقييم والمراقبة هي العمل.",
        explanationEn:
          "The algorithm is a few lines; honest data, evaluation, and monitoring are the work.",
      },
    ],
  },
  {
    slug: "data-features-and-leakage",
    titleAr:
      "البيانات والميزات (Features) والهدف (Target) وتسرّب البيانات (Data Leakage)",
    titleEn: "Data, features, target, and data leakage",
    summaryAr:
      "النموذج لا يرى العالم، يرى جدولًا: صفوف أمثلة وأعمدة ميزات وعمود هدف. جودة هذا الجدول — تعريفه وتوقيته ونظافته — تحدد سقف كل ما بعده. نتعلم تشريح مجموعة بيانات، وأنواع الميزات، والقيم المفقودة والشاذة، وأخطر خطأ صامت: تسرّب البيانات الذي يجعل التقييم وهميًا رائعًا والإنتاج فاشلًا.",
    summaryEn:
      "The model does not see the world; it sees a table: example rows, feature columns, a target column. This table's quality—definition, timing, cleanliness—caps everything after it. We learn dataset anatomy, feature types, missing and outlier values, and the most dangerous silent error: data leakage, which makes evaluation illusorily great and production fail.",
    duration: "65 دقيقة",
    source: "https://scikit-learn.org/stable/modules/preprocessing.html",
    prerequisitesAr: [
      "الدرس السابق: صياغة المشكلة وخط الأساس.",
      "pandas أساسية: DataFrame وdescribe وisna.",
      "سنبني جدول تسرّب عملاء واقعي الشكل بمشكلات مقصودة.",
    ],
    prerequisitesEn: [
      "Previous lesson: framing and baselines.",
      "Basic pandas: DataFrame, describe, isna.",
      "We build a realistic-shaped churn table with deliberate problems.",
    ],
    objectivesAr: [
      "تشريح مجموعة بيانات: مثال وميزة وهدف وأنواع ميزات عددية وفئوية ونصية وزمنية.",
      "كشف القيم المفقودة والشاذة والمكررة وتقرير معالجتها بوعي لا تلقائيًا.",
      "شرح تسرّب البيانات بأنواعه: هدف متسرب، وتوقيت مستقبلي، وتجهيز قبل التقسيم.",
      "بناء فحص تسرّب عملي: ميزة منفردة «جيدة أكثر من اللازم» علامة خطر.",
      "توثيق قاموس بيانات يعرّف كل عمود ومصدره وتوقيت توفره.",
    ],
    objectivesEn: [
      "Anatomize a dataset: example, feature, target; numeric, categorical, text, time features.",
      "Detect missing, outlier, and duplicate values and decide handling consciously, not automatically.",
      "Explain leakage types: leaked target, future timing, preprocessing before splitting.",
      "Build a practical leakage check: a single 'too good' feature is a red flag.",
      "Document a data dictionary defining each column, source, and availability time.",
    ],
    explanationAr: [
      "جدول التدريب: كل صف مثال (Example/Instance) — عميل في لحظة معينة — وكل عمود ميزة (Feature) تصفه، وعمود الهدف (Target) الإجابة. الميزات عددية (عمر الاشتراك، المشتريات)، فئوية (خطة الاشتراك، المدينة)، نصية (نص الشكوى)، زمنية (تاريخ آخر شراء نشتق منه «أيام منذ آخر شراء»). نوع الميزة يحدد تجهيزها ونماذجها المناسبة.",
      "البيانات الحقيقية قذرة: قيم مفقودة (Missing Values) لأسباب لها معنى أحيانًا — غياب «تاريخ آخر شكوى» يعني لا شكاوى — وقيم شاذة (Outliers) قد تكون خطأ إدخال أو عميلًا حقيقيًا ضخمًا، وصفوف مكررة تضخّم أمثلة بعينها. القاعدة: افهم السبب قبل الحذف أو التعويض، ووثّق القرار، لأن المعالجة العمياء تمحو إشارة أو تصنع انحيازًا.",
      "تسرّب البيانات (Data Leakage) أن تصل النموذج معلومة لن تتوفر لحظة التنبؤ الحقيقي: ميزة مشتقة من الهدف («أُلغي الاشتراك» للتنبؤ بالتسرّب)، أو معلومة مستقبلية («مشتريات الشهر القادم»)، أو تجهيز محسوب على كل البيانات قبل التقسيم فيتسرب الاختبار إلى التدريب. أعراضه: أداء اختبار مذهل 99% ينهار في الإنتاج. هو أخطر أخطاء ML لأنه صامت ومغرٍ.",
      "الدفاع منهجي: عرّف لحظة التنبؤ (Prediction Time) وامنع كل ما بعدها، واكتب قاموس بيانات بتوقيت توفر كل عمود، وافحص كل ميزة منفردة: ميزة واحدة تتنبأ شبه كاملًا مشتبه بها حتى تثبت براءتها، واجعل التجهيز داخل خط أنابيب يُدرَّب على التدريب فقط. هذه العادات تفصل المشاريع الحقيقية عن العروض الوهمية.",
    ],
    explanationEn: [
      "The training table: each row an example—a customer at a moment—each column a feature describing them, and the target column the answer. Features are numeric (tenure, spend), categorical (plan, city), text (complaint text), temporal (last purchase date, from which we derive 'days since last purchase'). Feature type determines preprocessing and suitable models.",
      "Real data is dirty: missing values sometimes meaningful—no 'last complaint date' means no complaints—outliers that may be entry errors or genuinely huge customers, and duplicate rows inflating certain examples. Rule: understand the cause before deleting or imputing, and document the decision, because blind handling erases signal or creates bias.",
      "Data leakage is information reaching the model that will not exist at real prediction time: a feature derived from the target ('subscription cancelled' to predict churn), future information ('next month's purchases'), or preprocessing computed on all data before splitting so test leaks into train. Symptom: dazzling 99% test performance collapsing in production. It is ML's most dangerous error because it is silent and seductive.",
      "Defense is systematic: define prediction time and ban everything after it, write a data dictionary with each column's availability time, inspect each feature alone—a single near-perfect predictor is guilty until proven innocent—and put preprocessing inside a pipeline fitted on training data only. These habits separate real projects from illusory demos.",
    ],
    sections: [
      {
        title: {
          ar: "استكشاف جدول التسرّب",
          en: "Exploring the churn table",
        },
        paragraphs: {
          ar: [
            "نبني جدولًا فيه مشكلات مقصودة: قيم مفقودة في المشتريات، قيمة شاذة ضخمة، صف مكرر، وعمود متسرب «أُلغي الاشتراك». الاستكشاف الأول دائمًا: الشكل، الأنواع، المفقود، التوزيعات، ونسبة الهدف.",
            "لاحظ أن describe وisna يكشفان في ثوانٍ ما قد يفسد أسابيع نمذجة. الاستكشاف ليس ترفًا؛ هو تشخيص قبل العلاج.",
          ],
          en: [
            "We build a table with deliberate problems: missing spend, a huge outlier, a duplicate row, and a leaked 'subscription cancelled' column. First exploration always: shape, types, missingness, distributions, target rate.",
            "Notice describe and isna reveal in seconds what could ruin weeks of modeling. Exploration is not a luxury; it is diagnosis before treatment.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np, pandas as pd\nrng = np.random.default_rng(7)\nn = 500\ndf = pd.DataFrame({\n    'tenure': rng.integers(1, 48, n),\n    'spend': rng.normal(60, 25, n).clip(5),\n    'plan': rng.choice(['basic', 'plus', 'pro'], n, p=[.5, .3, .2]),\n    'complaints': rng.poisson(0.6, n),\n})\nlogit = -0.08*df.tenure - 0.02*df.spend + 1.1*df.complaints + 1.5\ndf['churned'] = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\ndf.loc[rng.choice(n, 40, replace=False), 'spend'] = np.nan  # missing\ndf.loc[0, 'spend'] = 99999                                   # outlier\ndf['cancelled'] = df['churned']                              # LEAK!\nprint(df.shape, 'churn rate', round(df.churned.mean(), 3))\nprint(df.isna().sum()[df.isna().sum() > 0])\nprint(df['spend'].describe()[['mean', '50%', 'max']].round(1).to_dict())",
          explanation: {
            ar: "استكشاف أولي يكشف المفقود والشاذ والهدف قبل أي نموذج.",
            en: "Initial exploration reveals missing, outliers, and target before any model.",
          },
          expectedOutput: "(500, 6) churn rate 0.314\nspend    39\ndtype: int64\n{'mean': 275.0, '50%': 58.3, 'max': 99999.0}",
        },
        table: {
          title: {
            ar: "قرار: معالجة مشكلات البيانات",
            en: "Decision: handling data problems",
          },
          headers: {
            ar: ["المشكلة", "اسأل أولًا", "معالجة نموذجية"],
            en: ["Problem", "Ask first", "Typical handling"],
          },
          rows: [
            {
              cellsAr: [
                "قيم مفقودة قليلة عشوائية",
                "هل الغياب نفسه معلومة؟",
                "تعويض بالوسيط/الأكثر تكرارًا + مؤشر غياب",
              ],
              cellsEn: [
                "Few random missing values",
                "Is absence itself information?",
                "Median/mode impute + missing indicator",
              ],
            },
            {
              cellsAr: [
                "عمود مفقود 80%",
                "هل يتوفر عند التنبؤ أصلًا؟",
                "احذفه غالبًا أو اجعله مؤشرًا ثنائيًا",
              ],
              cellsEn: [
                "Column 80% missing",
                "Available at prediction at all?",
                "Usually drop, or binary indicator",
              ],
            },
            {
              cellsAr: [
                "قيمة شاذة ضخمة",
                "خطأ إدخال أم عميل حقيقي؟",
                "تحقق من المصدر؛ قصّ أو تحويل لوغاريتمي",
              ],
              cellsEn: [
                "Huge outlier",
                "Entry error or real customer?",
                "Verify source; clip or log-transform",
              ],
            },
            {
              cellsAr: [
                "ميزة تتنبأ 99% وحدها",
                "هل تشتق من الهدف أو المستقبل؟",
                "احذفها ووثّق؛ أعد التقييم الصادق",
              ],
              cellsEn: [
                "Feature predicts 99% alone",
                "Derived from target or future?",
                "Drop and document; re-evaluate honestly",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قاموس بيانات من اليوم الأول",
            en: "Tip: data dictionary from day one",
          },
          body: {
            ar: "لكل عمود: تعريف، مصدر، توقيت توفره بالنسبة للحظة التنبؤ، ونسبة مفقوده. هذا المستند وحده يمنع أغلب التسرب.",
            en: "For each column: definition, source, availability time relative to prediction time, missing rate. This document alone prevents most leakage.",
          },
        },
      },
      {
        title: {
          ar: "كشف التسرب عمليًا",
          en: "Detecting leakage in practice",
        },
        paragraphs: {
          ar: [
            "نختبر كل ميزة منفردة بقدرتها على التنبؤ: عمود cancelled يطابق الهدف فيحقق كمالًا وهميًا. أي ميزة منفردة فوق 95% تقريبًا في مشكلة واقعية تستحق تحقيقًا فوريًا: هل تشتق من الهدف؟ هل تُعرف بعد لحظة التنبؤ؟",
            "بعد حذف المتسرب يعود الأداء إلى مستوى صادق متواضع — وهذا هو الأداء الحقيقي الذي سيظهر في الإنتاج. التقييم الصادق المتواضع خير من الوهمي المذهل.",
          ],
          en: [
            "We test each feature alone for predictive power: the cancelled column equals the target, achieving illusory perfection. Any single feature above ~95% in a realistic problem deserves immediate investigation: derived from the target? Known after prediction time?",
            "After dropping the leak, performance returns to an honest modest level—the real performance production will show. Honest modest evaluation beats dazzling illusion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.metrics import roc_auc_score\nfor col in ['tenure', 'complaints', 'cancelled']:\n    score = roc_auc_score(df['churned'], df[col])\n    print(col, 'AUC', round(max(score, 1 - score), 3))\n# cancelled AUC = 1.0 -> leaked target, must drop\ndf = df.drop(columns=['cancelled'])\nprint('columns now:', list(df.columns))",
          explanation: {
            ar: "فحص ميزة-ميزة: الكمال علامة تسرب لا عبقرية.",
            en: "Feature-by-feature check: perfection signals leakage, not genius.",
          },
          expectedOutput:
            "tenure AUC 0.758\ncomplaints AUC 0.695\ncancelled AUC 1.0\ncolumns now: ['tenure', 'spend', 'plan', 'complaints', 'churned']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تسرب التجهيز قبل التقسيم",
            en: "Warning: preprocessing leakage before splitting",
          },
          body: {
            ar: "حساب وسيط التعويض أو التطبيع على كل البيانات ثم التقسيم يسرّب معلومات الاختبار إلى التدريب. التجهيز دائمًا داخل Pipeline يُدرَّب على التدريب فقط — درس خطوط الأنابيب يعمّقه.",
            en: "Computing imputation medians or scaling on all data then splitting leaks test information into training. Preprocessing always lives inside a Pipeline fitted on training data only—the pipelines lesson deepens this.",
          },
        },
      },
      {
        title: {
          ar: "معالجة المفقود والشاذ بوعي",
          en: "Handling missing and outliers consciously",
        },
        paragraphs: {
          ar: [
            "المشتريات المفقودة 8%: نعوّض بالوسيط (مقاوم للشاذة الضخمة) ونضيف مؤشر غياب لأن الغياب قد يحمل إشارة. القيمة 99999 خطأ إدخال واضح: نقصّها عند حد معقول موثق بدل حذف العميل كله.",
            "كل قرار معالجة يجب أن يكون قابلًا للتكرار في الإنتاج على بيانات جديدة: لذلك يعيش داخل Pipeline لا في خطوات يدوية على جدول التدريب.",
          ],
          en: [
            "Spend is 8% missing: impute with the median (robust to the huge outlier) and add a missing indicator because absence may carry signal. The 99999 value is a clear entry error: clip it at a documented reasonable bound instead of dropping the whole customer.",
            "Every handling decision must be repeatable in production on new data: hence it lives inside a Pipeline, not manual steps on the training table.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np, pandas as pd\nrng = np.random.default_rng(7)\nn = 500\ndf = pd.DataFrame({\n    'tenure': rng.integers(1, 48, n),\n    'spend': rng.normal(60, 25, n).clip(5),\n    'plan': rng.choice(['basic', 'plus', 'pro'], n, p=[.5, .3, .2]),\n    'complaints': rng.poisson(0.6, n),\n})\nlogit = -0.08*df.tenure - 0.02*df.spend + 1.1*df.complaints + 1.5\ndf['churned'] = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\ndf.loc[rng.choice(n, 40, replace=False), 'spend'] = np.nan\ndf.loc[0, 'spend'] = 99999\ndf['spend_missing'] = df['spend'].isna().astype(int)\nmedian = df['spend'].median()\ndf['spend'] = df['spend'].fillna(median).clip(upper=300)\nprint('median used:', round(median, 1))\nprint('missing after:', int(df['spend'].isna().sum()),\n      'max spend:', df['spend'].max())",
          explanation: {
            ar: "تعويض بالوسيط + مؤشر غياب + قصّ موثق للشاذة.",
            en: "Median imputation + missing indicator + documented outlier clipping.",
          },
          expectedOutput:
            "median used: 58.3\nmissing after: 0 max spend: 300.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الغياب معلومة",
            en: "Note: absence is information",
          },
          body: {
            ar: "«لا تاريخ شكوى» تعني صفر شكاوى لا قيمة مجهولة. فهم سبب الغياب يحوّل المفقود من مشكلة إلى ميزة.",
            en: "'No complaint date' means zero complaints, not unknown. Understanding why values are missing turns missingness from problem into feature.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف كل صف فيه مفقود",
          en: "Mistake: dropping every row with missing values",
        },
        body: {
          ar: "قد تحذف 40% من بياناتك وتنحاز العينة لمن بياناتهم كاملة. عوّض ووثّق وقارن.",
          en: "You may delete 40% of data and bias the sample toward complete records. Impute, document, compare.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاحتفاء بدقة 99%",
          en: "Mistake: celebrating 99% accuracy",
        },
        body: {
          ar: "في مشكلات واقعية الدقة شبه الكاملة تسربٌ حتى يثبت العكس. حقّق قبل الاحتفال.",
          en: "In realistic problems near-perfect accuracy is leakage until proven otherwise. Investigate before celebrating.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ميزات ما بعد لحظة التنبؤ",
          en: "Mistake: features after prediction time",
        },
        body: {
          ar: "«مبلغ الاسترداد» أو «حالة الإلغاء» لا توجد لحظة القرار. عرّف لحظة التنبؤ وامنع ما بعدها بقائمة صريحة.",
          en: "'Refund amount' or 'cancellation status' do not exist at decision time. Define prediction time and ban later fields explicitly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صيّاد التسرب",
          en: "Exercise: leakage hunter",
        },
        prompt: {
          ar: "أضف للجدول ثلاثة أعمدة: «أيام منذ آخر شراء» (مشروعة)، «تاريخ إلغاء الاشتراك» (متسرب)، «مشتريات الشهر القادم» (مستقبلي). اكتب فحصًا يطبع AUC كل عمود وعلّق على الحكم لكلٍّ منها.",
          en: "Add three columns: 'days since last purchase' (legitimate), 'cancellation date' (leaked), 'next month spend' (future). Write a check printing each column's AUC and comment the verdict for each.",
        },
        requirements: {
          ar: [
            "توليد الأعمدة بارتباط واقعي بالهدف.",
            "تعليق يربط الحكم بلحظة التنبؤ لا برقم AUC وحده.",
          ],
          en: [
            "Generate columns with realistic target correlation.",
            "Comment tying verdict to prediction time, not AUC alone.",
          ],
        },
        solution: {
          language: "python",
          code: "df['next_month_spend'] = np.where(df.churned == 1, 0,\n                                  rng.normal(60, 25, len(df)).clip(5))\n# AUC will be suspiciously high: future information.\n# days_since_purchase is known today -> legitimate if measured\n# strictly before the 30-day churn window starts.",
          explanation: {
            ar: "العمود المستقبلي قد لا يطابق الهدف تمامًا لكنه ما زال تسربًا قاتلًا في الإنتاج.",
            en: "A future column may not perfectly match the target yet remains fatal leakage in production.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قاموس بيانات",
          en: "Exercise: data dictionary",
        },
        prompt: {
          ar: "اكتب قاموس بيانات لجدول التسرّب كقائمة قواميس Python: الاسم، التعريف، النوع، المصدر، توقيت التوفر، نسبة المفقود. واطبعه جدولًا بـpandas.",
          en: "Write a data dictionary for the churn table as a list of Python dicts: name, definition, type, source, availability time, missing rate. Print it as a pandas table.",
        },
        requirements: {
          ar: [
            "كل الأعمدة بما فيها الهدف.",
            "عمود توقيت صريح: قبل/عند/بعد لحظة التنبؤ.",
          ],
          en: [
            "All columns including the target.",
            "Explicit timing column: before/at/after prediction time.",
          ],
        },
        solution: {
          language: "python",
          code: "dictionary = [\n {'name': 'tenure', 'type': 'numeric', 'timing': 'before',\n  'definition': 'months since signup at prediction time'},\n {'name': 'churned', 'type': 'target', 'timing': 'after (label)',\n  'definition': 'no purchase in the 30 days after prediction'},\n]\nprint(pd.DataFrame(dictionary))",
          explanation: {
            ar: "قاموس البيانات عقد بين فريق البيانات وفريق النمذجة يمنع التسرب وسوء الفهم.",
            en: "The data dictionary is a contract between data and modeling teams preventing leakage and misunderstanding.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النموذج يرى جدولًا: أمثلة وميزات وهدف، ونوع الميزة يحدد تجهيزها.",
      "افهم سبب المفقود والشاذ قبل المعالجة، ووثّق القرار.",
      "التسرب معلومة لن توجد لحظة التنبؤ؛ أعراضه أداء مذهل ينهار إنتاجيًا.",
      "ميزة منفردة شبه كاملة مشتبه بها حتى تثبت براءتها.",
      "لحظة التنبؤ وقاموس البيانات وPipeline التدريب فقط: دفاعك المنهجي.",
    ],
    takeawaysEn: [
      "The model sees a table: examples, features, target; feature type drives preprocessing.",
      "Understand why values are missing/outlying before handling; document decisions.",
      "Leakage is information unavailable at prediction time; dazzling scores collapse in production.",
      "A near-perfect single feature is guilty until proven innocent.",
      "Prediction time, data dictionary, train-only Pipeline: your systematic defense.",
    ],
    glossary: [
      {
        term: "Feature",
        definition: {
          ar: "ميزة: عمود مدخل يصف المثال.",
          en: "Input column describing an example.",
        },
      },
      {
        term: "Target",
        definition: {
          ar: "هدف: عمود الإجابة الصحيحة.",
          en: "The correct-answer column.",
        },
      },
      {
        term: "Data leakage",
        definition: {
          ar: "تسرّب بيانات: معلومة مستقبلية أو من الهدف تصل النموذج.",
          en: "Future or target-derived information reaching the model.",
        },
      },
      {
        term: "Imputation",
        definition: {
          ar: "تعويض: ملء المفقود بقيمة مقدّرة كالوسيط.",
          en: "Filling missing values with an estimate like the median.",
        },
      },
      {
        term: "Outlier",
        definition: {
          ar: "قيمة شاذة: بعيدة جدًا عن التوزيع المعتاد.",
          en: "Value far from the usual distribution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: leakage check\nimport numpy as np, pandas as pd\nfrom sklearn.metrics import roc_auc_score\nrng = np.random.default_rng(7); n = 500\ndf = pd.DataFrame({'tenure': rng.integers(1, 48, n),\n                   'complaints': rng.poisson(0.6, n)})\nlogit = -0.08*df.tenure + 1.1*df.complaints + 1.2\ndf['churned'] = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\ndf['cancelled'] = df['churned']  # leaked!\nfor col in ['tenure', 'complaints', 'cancelled']:\n    auc = roc_auc_score(df['churned'], df[col])\n    print(col, round(max(auc, 1-auc), 3))",
    quiz: [
      {
        questionAr:
          "ميزة منفردة تحقق AUC = 0.999 في مشكلة واقعية. التصرف الصحيح؟",
        questionEn:
          "A single feature reaches AUC 0.999 in a realistic problem. Correct action?",
        optionsAr: [
          "الاحتفال ونشر النموذج",
          "التحقيق في التسرب قبل أي استخدام",
          "حذف بقية الميزات",
          "زيادة البيانات",
        ],
        optionsEn: [
          "Celebrate and deploy",
          "Investigate leakage before any use",
          "Drop other features",
          "Add more data",
        ],
        answer: 1,
        explanationAr: "الكمال شبه التام علامة تسرب كلاسيكية حتى يثبت العكس.",
        explanationEn:
          "Near-perfection is a classic leakage sign until proven otherwise.",
      },
      {
        questionAr: "«لا تاريخ آخر شكوى» لعميل. التفسير الأرجح؟",
        questionEn:
          "'No last complaint date' for a customer. Most likely meaning?",
        optionsAr: [
          "بيانات تالفة تُحذف",
          "العميل جديد حتمًا",
          "صفر شكاوى: الغياب نفسه معلومة",
          "خطأ في الهدف",
        ],
        optionsEn: [
          "Corrupt data to delete",
          "Certainly a new customer",
          "Zero complaints: absence itself is information",
          "Target error",
        ],
        answer: 2,
        explanationAr: "سبب الغياب يحدد المعالجة؛ هنا الغياب يعني لا شكاوى.",
        explanationEn:
          "The reason for absence determines handling; here it means no complaints.",
      },
      {
        questionAr:
          "حسبتَ وسيط التعويض على كل البيانات ثم قسمت تدريبًا واختبارًا. المشكلة؟",
        questionEn:
          "You computed the imputation median on all data, then split. Problem?",
        optionsAr: [
          "الوسيط بطيء",
          "لا مشكلة أبدًا",
          "الوسيط يجب أن يكون المتوسط",
          "تسرّب تجهيز: الاختبار أثّر في التدريب",
        ],
        optionsEn: [
          "Median is slow",
          "Never a problem",
          "Must use mean",
          "Preprocessing leakage: test influenced training",
        ],
        answer: 3,
        explanationAr:
          "أي إحصاء تجهيز يجب أن يُحسب على التدريب فقط داخل Pipeline.",
        explanationEn:
          "Any preprocessing statistic must be computed on training data only, inside a Pipeline.",
      },
      {
        questionAr: "أي عمود ممنوع للتنبؤ بالتسرّب خلال 30 يومًا من اليوم؟",
        questionEn:
          "Which column is forbidden for predicting churn in the next 30 days from today?",
        optionsAr: [
          "مبلغ الاسترداد بعد الإلغاء",
          "عمر الاشتراك اليوم",
          "مشتريات الشهر الماضي",
          "عدد الشكاوى حتى اليوم",
        ],
        optionsEn: [
          "Refund amount after cancellation",
          "Tenure today",
          "Last month's spend",
          "Complaints up to today",
        ],
        answer: 0,
        explanationAr: "الاسترداد يحدث بعد لحظة التنبؤ وبعد التسرّب نفسه.",
        explanationEn:
          "The refund happens after prediction time and after churn itself.",
      },
    ],
  },
  {
    slug: "train-test-validation",
    titleAr:
      "تقسيم البيانات (Train/Test Split) والتحقق المتقاطع (Cross-Validation) وخط الأساس",
    titleEn: "Train/test split, cross-validation, and baselines",
    summaryAr:
      "كيف نعرف أن النموذج سيعمل على عملاء الغد لا أنه حفظ عملاء الأمس؟ بتقييم صادق: تقسيم تدريب واختبار، ومجموعة تحقق للضبط، وتحقق متقاطع لتقليل حظ التقسيم الواحد، وتقسيم طبقي وزمني بحسب طبيعة البيانات. هذا الدرس دستور التقييم الذي يحمي كل الدروس اللاحقة.",
    summaryEn:
      "How do we know the model will work on tomorrow's customers, not that it memorized yesterday's? Honest evaluation: train/test split, a validation set for tuning, cross-validation to reduce single-split luck, and stratified or time-based splits per data nature. This lesson is the evaluation constitution protecting all later lessons.",
    duration: "65 دقيقة",
    source: "https://scikit-learn.org/stable/modules/cross_validation.html",
    prerequisitesAr: [
      "الدرس السابق: الميزات والتسرب ولحظة التنبؤ.",
      "أول نموذج وخط أساس من الدرس الأول.",
    ],
    prerequisitesEn: [
      "Previous lesson: features, leakage, prediction time.",
      "First model and baseline from lesson one.",
    ],
    objectivesAr: [
      "شرح لماذا يخدع تقييم التدريب ولماذا الاختبار المحجوز هو الحكم.",
      "تقسيم طبقي يحفظ نسب الفئات، وتقسيم زمني للبيانات الزمنية.",
      "استخدام التحقق المتقاطع K-Fold وقراءة المتوسط والانحراف لا رقمًا واحدًا.",
      "التمييز بين التدريب والتحقق والاختبار وأدوار كلٍّ منها في الضبط.",
      "بناء خطوط أساس: أغلبية، ومتوسط، وقاعدة عمل بسيطة، والمقارنة بها.",
    ],
    objectivesEn: [
      "Explain why training evaluation deceives and held-out test is the judge.",
      "Stratified splits preserving class ratios; time-based splits for temporal data.",
      "Use K-fold cross-validation reading mean and spread, not one number.",
      "Distinguish train, validation, and test roles in tuning.",
      "Build baselines: majority, mean, simple business rule, and compare against them.",
    ],
    explanationAr: [
      "نموذج يُقيَّم على بيانات تدريبه كطالب يمتحن بأسئلة حفظ إجاباتها: النتيجة تقيس الحفظ لا الفهم. لذلك نحجز مجموعة اختبار (Test Set) لا يراها النموذج ولا قراراتنا أثناء التطوير، ونحكم بها مرة أخيرة. كل قرار ضبط نتخذه بالنظر إلى الاختبار يحوّله تدريجيًا إلى تدريب مقنّع.",
      "بين التدريب والاختبار توجد مجموعة التحقق (Validation Set) لاختيار النموذج وضبط معاملاته الفائقة. وحين تكون البيانات محدودة نستخدم التحقق المتقاطع (Cross-Validation): نقسم التدريب K طيّات، ندرّب K مرات كل مرة نحجز طيّة مختلفة، فنحصل على K درجات متوسطها تقدير أثبت وانحرافها يقيس عدم اليقين. رقم واحد بلا انحراف قصة ناقصة.",
      "طريقة التقسيم تتبع طبيعة البيانات: تصنيف غير متوازن يحتاج تقسيمًا طبقيًا (Stratified) يحفظ نسبة الفئات في كل جزء، وبيانات زمنية تحتاج تقسيمًا زمنيًا (تدريب على الماضي واختبار على المستقبل) لأن الخلط العشوائي يسرّب المستقبل إلى الماضي، وبيانات بعملاء مكررين تحتاج تقسيمًا بالمجموعات (Group Split) حتى لا يظهر العميل نفسه في الطرفين.",
      "خط الأساس (Baseline) مرجع كل ادعاء: أغلبية الفئة للتصنيف، والمتوسط أو آخر قيمة للانحدار والسلاسل، وقاعدة العمل الحالية إن وجدت. نموذج لا يهزم خط الأساس بفارق يستحق تعقيده وتكلفته لا يُنشر. وسجّل كل تجربة: البيانات والتقسيم والمقياس والنتيجة، لتعرف ما الذي حسّن فعلًا.",
    ],
    explanationEn: [
      "A model evaluated on its training data is a student examined on memorized answers: the score measures memorization, not understanding. So we hold out a test set the model and our development decisions never see, judging with it once at the end. Every tuning decision made by looking at test gradually turns it into disguised training.",
      "Between train and test sits the validation set for model selection and hyperparameter tuning. With limited data we use cross-validation: split training into K folds, train K times holding out a different fold each time, yielding K scores whose mean is a stabler estimate and spread measures uncertainty. One number without spread is an incomplete story.",
      "Split method follows data nature: imbalanced classification needs stratified splitting preserving class ratios in each part; temporal data needs time-based splitting (train on past, test on future) because random shuffling leaks future into past; repeated-customer data needs group splitting so the same customer never appears on both sides.",
      "The baseline anchors every claim: majority class for classification, mean or last value for regression and series, and the current business rule if one exists. A model not beating the baseline by a margin worth its complexity and cost does not ship. Log every experiment—data, split, metric, result—to know what actually helped.",
    ],
    sections: [
      {
        title: {
          ar: "تقسيم طبقي وخط أساس",
          en: "Stratified split and baseline",
        },
        paragraphs: {
          ar: [
            "نقسم بيانات التسرّب طبقيًا فتبقى نسبة المتسربين متساوية تقريبًا في التدريب والاختبار، ونقارن النموذج بخط أساس الأغلبية على الاختبار المحجوز.",
            "جرّب إلغاء stratify مع فئة نادرة لترى كيف قد يخلو الاختبار من الإيجابيات تقريبًا فيصبح التقييم عبثيًا.",
          ],
          en: [
            "We split churn data stratified so churner ratio stays roughly equal in train and test, and compare the model to the majority baseline on the held-out test.",
            "Try removing stratify with a rare class to see how test may contain almost no positives, making evaluation meaningless.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 800\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.0\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nX_tr, X_te, y_tr, y_te = train_test_split(\n    X, y, test_size=0.2, random_state=42, stratify=y)\nprint('churn train/test:', round(y_tr.mean(), 3), round(y_te.mean(), 3))\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\nmodel.fit(X_tr, y_tr)\nprint('baseline:', round((y_te == 0).mean(), 3),\n      'model:', round(model.score(X_te, y_te), 3))",
          explanation: {
            ar: "تقسيم طبقي يحفظ النسب، وخط الأساس مرجع الحكم.",
            en: "Stratified split preserves ratios; baseline anchors judgment.",
          },
          expectedOutput:
            "churn train/test: 0.262 0.262\nbaseline: 0.738 model: 0.819",
        },
        table: {
          title: {
            ar: "قرار: أي تقسيم لبياناتك؟",
            en: "Decision: which split for your data?",
          },
          headers: {
            ar: ["طبيعة البيانات", "التقسيم", "السبب"],
            en: ["Data nature", "Split", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تصنيف متوازن عشوائي",
                "عشوائي 80/20",
                "الأمثلة مستقلة ومتماثلة التوزيع",
              ],
              cellsEn: [
                "Balanced random classification",
                "Random 80/20",
                "Examples independent, identically distributed",
              ],
            },
            {
              cellsAr: [
                "فئة نادرة 3%",
                "طبقي Stratified",
                "حفظ نسبة الندرة في التدريب والاختبار",
              ],
              cellsEn: [
                "Rare class 3%",
                "Stratified",
                "Preserve rarity ratio in train and test",
              ],
            },
            {
              cellsAr: [
                "مبيعات عبر الزمن",
                "زمني: ماضٍ/مستقبل",
                "الخلط يسرّب المستقبل إلى التدريب",
              ],
              cellsEn: [
                "Sales over time",
                "Time-based: past/future",
                "Shuffling leaks future into training",
              ],
            },
            {
              cellsAr: [
                "صفوف متعددة لكل عميل",
                "بالمجموعات Group",
                "منع ظهور العميل نفسه في الطرفين",
              ],
              cellsEn: [
                "Multiple rows per customer",
                "Group split",
                "Same customer never on both sides",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بذرة ثابتة وقابلية تكرار",
            en: "Tip: fixed seed and reproducibility",
          },
          body: {
            ar: "random_state ثابت يجعل تجاربك قابلة للمقارنة والتكرار. غيّره لاحقًا لاختبار حساسية النتيجة لحظ التقسيم.",
            en: "A fixed random_state makes experiments comparable and reproducible. Vary it later to test sensitivity to split luck.",
          },
        },
      },
      {
        title: {
          ar: "التحقق المتقاطع: متوسط وانحراف",
          en: "Cross-validation: mean and spread",
        },
        paragraphs: {
          ar: [
            "درجة اختبار واحدة قد تكون محظوظة أو منحوسة. التحقق المتقاطع بخمس طيّات يعطي خمس درجات: متوسطها تقديرنا وانحرافها المعياري هامش عدم اليقين. نموذجان متوسطاهما متقاربان وانحراف أحدهما أصغر: الأثبت يُفضَّل غالبًا.",
            "لاحظ أن cross_val_score يدرّب خط الأنابيب كاملًا داخل كل طيّة، فلا يتسرب تجهيز بين الطيّات.",
          ],
          en: [
            "One test score may be lucky or unlucky. Five-fold cross-validation gives five scores: their mean is our estimate, standard deviation the uncertainty margin. Two models with similar means, one with smaller spread: prefer the stabler.",
            "Notice cross_val_score trains the whole pipeline inside each fold, so no preprocessing leaks between folds.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nscores = cross_val_score(model, X, y, cv=cv, scoring='accuracy')\nprint('fold scores:', np.round(scores, 3))\nprint('mean ± std:', round(scores.mean(), 3), '±', round(scores.std(), 3))",
          explanation: {
            ar: "خمس درجات أصدق من درجة واحدة محظوظة.",
            en: "Five scores are more honest than one lucky score.",
          },
          expectedOutput:
            "fold scores: [0.756 0.806 0.825 0.794 0.8 ]\nmean ± std: 0.796 ± 0.023",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاختبار يُلمس مرة أخيرة",
            en: "Note: test is touched once, at the end",
          },
          body: {
            ar: "استخدم التحقق المتقاطع على التدريب لكل قرارات التطوير، واحتفظ بالاختبار لحكم نهائي واحد. كل نظرة إضافية تلوّثه.",
            en: "Use cross-validation on training data for all development decisions; keep test for one final judgment. Every extra peek contaminates it.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم زمني ومجموعات",
          en: "Time and group splits",
        },
        paragraphs: {
          ar: [
            "للمبيعات الشهرية: درّب على أول 80% زمنيًا واختبر على آخر 20%، محاكاةً لما سيحدث فعلًا. ولصفوف متعددة لكل عميل: GroupShuffleSplit يضمن أن العميل في طرف واحد فقط، وإلا حفظ النموذج العميل لا النمط.",
            "اختيار التقسيم الخاطئ يصنع تفاؤلًا وهميًا حتى بلا أي تسرب في الأعمدة.",
          ],
          en: [
            "For monthly sales: train on the first 80% in time, test on the last 20%, simulating reality. For multiple rows per customer: GroupShuffleSplit ensures a customer sits on one side only, else the model memorizes the customer, not the pattern.",
            "The wrong split creates illusory optimism even with no column leakage.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.model_selection import GroupShuffleSplit, TimeSeriesSplit\n# Time: expanding-window folds respect chronology\ntscv = TimeSeriesSplit(3)\nfor tr, te in tscv.split(np.arange(12)):\n    print('train months', tr.min(), '-', tr.max(), '| test', te.tolist())\n# Groups: same customer never on both sides\ngroups = rng.integers(0, 200, n)\ngss = GroupShuffleSplit(1, test_size=0.2, random_state=42)\ntr, te = next(gss.split(X, y, groups))\nprint('shared customers:', len(set(groups[tr]) & set(groups[te])))",
          explanation: {
            ar: "تقسيم يحترم الزمن والهوية يمنع تفاؤلًا وهميًا.",
            en: "Splits respecting time and identity prevent illusory optimism.",
          },
          expectedOutput:
            "train months 0 - 2 | test [3, 4, 5]\ntrain months 0 - 5 | test [6, 7, 8]\ntrain months 0 - 8 | test [9, 10, 11]\nshared customers: 0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خلط السلاسل الزمنية",
            en: "Warning: shuffling time series",
          },
          body: {
            ar: "خلط بيانات زمنية عشوائيًا يدرّب النموذج على المستقبل ليتنبأ بالماضي: أداء رائع وهمي ينهار عند أول تنبؤ حقيقي.",
            en: "Randomly shuffling temporal data trains on the future to predict the past: great illusory performance collapsing at the first real forecast.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط النموذج على الاختبار",
          en: "Mistake: tuning on the test set",
        },
        body: {
          ar: "كل قرار تتخذه بالنظر للاختبار يجعله جزءًا من التدريب. اضبط بالتحقق واحكم بالاختبار مرة.",
          en: "Every decision made by looking at test makes it part of training. Tune on validation, judge on test once.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: درجة واحدة بلا انحراف",
          en: "Mistake: one score, no spread",
        },
        body: {
          ar: "فرق 0.5% بين نموذجين داخل انحراف 2% ضجيج لا تفوق. قارن المتوسط والانحراف معًا.",
          en: "A 0.5% gap between models within 2% spread is noise, not superiority. Compare mean and spread together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم عشوائي لبيانات زمنية",
          en: "Mistake: random split for temporal data",
        },
        body: {
          ar: "المستقبل يتسرب إلى التدريب فيتضخم الأداء. الزمن يتطلب تقسيمًا زمنيًا دائمًا.",
          en: "The future leaks into training, inflating performance. Time always demands a time-based split.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حساسية حظ التقسيم",
          en: "Exercise: split-luck sensitivity",
        },
        prompt: {
          ar: "كرر التقسيم الطبقي بعشر بذور مختلفة واطبع دقة الاختبار كل مرة ومتوسطها وانحرافها. قارن بتحقق متقاطع خمس طيّات وعلّق أيهما أثبت ولماذا.",
          en: "Repeat the stratified split with ten seeds, print test accuracy each time plus mean and std. Compare with five-fold CV and comment which is stabler and why.",
        },
        requirements: {
          ar: [
            "نفس النموذج والبيانات، البذرة فقط تتغير.",
            "تعليق يربط التذبذب بحجم الاختبار.",
          ],
          en: [
            "Same model and data; only the seed changes.",
            "Comment linking fluctuation to test size.",
          ],
        },
        solution: {
          language: "python",
          code: "accs = []\nfor seed in range(10):\n    X_tr, X_te, y_tr, y_te = train_test_split(\n        X, y, test_size=0.2, random_state=seed, stratify=y)\n    model.fit(X_tr, y_tr); accs.append(model.score(X_te, y_te))\nprint(np.round(accs, 3), round(np.mean(accs), 3), round(np.std(accs), 3))",
          explanation: {
            ar: "اختبار صغير يعني تذبذبًا كبيرًا؛ التحقق المتقاطع يستخدم كل البيانات للتقييم بالتناوب.",
            en: "Small test means large fluctuation; CV uses all data for evaluation in rotation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خط أساس قاعدة عمل",
          en: "Exercise: business-rule baseline",
        },
        prompt: {
          ar: "عرّف قاعدة عمل: «متسرّب إذا الشكاوى ≥2 وعمر الاشتراك <6». احسب دقتها على الاختبار وقارنها بخط أساس الأغلبية والنموذج. متى تفضّل القاعدة على النموذج رغم دقة أقل؟",
          en: "Define a business rule: 'churn if complaints ≥2 and tenure <6'. Compute its test accuracy vs majority baseline and model. When prefer the rule despite lower accuracy?",
        },
        requirements: {
          ar: [
            "ثلاث دقات مطبوعة على نفس الاختبار.",
            "تعليق عن الشفافية والتكلفة والصيانة.",
          ],
          en: [
            "Three accuracies printed on the same test set.",
            "Comment on transparency, cost, and maintenance.",
          ],
        },
        solution: {
          language: "python",
          code: "rule = ((X_te[:, 2] >= 2) & (X_te[:, 0] < 6)).astype(int)\nprint('rule accuracy:', round((rule == y_te).mean(), 3))\n# Prefer the rule when data is tiny, decisions need explanation,\n# or model gain is within noise and not worth operating cost.",
          explanation: {
            ar: "النموذج يجب أن يهزم القاعدة الحالية بفارق يستحق تعقيده التشغيلي.",
            en: "The model must beat the current rule by a margin worth its operational complexity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاختبار المحجوز حكم أخير يُلمس مرة؛ الضبط على التحقق.",
      "التحقق المتقاطع يعطي متوسطًا وانحرافًا: تقديرًا وعدم يقين.",
      "طبقي للندرة، زمني للزمن، مجموعات للهويات المكررة.",
      "خط الأساس مرجع كل ادعاء: أغلبية ومتوسط وقاعدة عمل.",
      "سجّل كل تجربة لتعرف ما حسّن فعلًا.",
    ],
    takeawaysEn: [
      "Held-out test is a final judge touched once; tune on validation.",
      "Cross-validation gives mean and spread: estimate plus uncertainty.",
      "Stratified for rarity, time-based for time, groups for repeated identities.",
      "Baseline anchors every claim: majority, mean, business rule.",
      "Log every experiment to know what actually helped.",
    ],
    glossary: [
      {
        term: "Test set",
        definition: {
          ar: "مجموعة اختبار محجوزة للحكم النهائي.",
          en: "Held-out set for final judgment.",
        },
      },
      {
        term: "Validation set",
        definition: {
          ar: "مجموعة تحقق لاختيار النموذج وضبطه.",
          en: "Set for model selection and tuning.",
        },
      },
      {
        term: "Cross-validation",
        definition: {
          ar: "تحقق متقاطع: طيّات متناوبة للتقييم الأثبت.",
          en: "Rotating folds for stabler evaluation.",
        },
      },
      {
        term: "Stratified split",
        definition: {
          ar: "تقسيم طبقي يحفظ نسب الفئات.",
          en: "Split preserving class ratios.",
        },
      },
      {
        term: "Overfitting to test",
        definition: {
          ar: "فرط تخصيص للاختبار بكثرة النظر إليه.",
          en: "Contaminating test by repeated peeking.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: stratified CV vs baseline\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nrng = np.random.default_rng(42); n = 800\ntenure = rng.integers(1, 48, n); spend = rng.normal(60, 25, n).clip(5)\ncomplaints = rng.poisson(0.6, n)\nlogit = -0.08*tenure - 0.02*spend + 1.1*complaints + 1.0\ny = (rng.random(n) < 1/(1+np.exp(-logit))).astype(int)\nX = np.column_stack([tenure, spend, complaints])\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nscores = cross_val_score(model, X, y, cv=cv)\nprint('CV:', round(scores.mean(), 3), '±', round(scores.std(), 3),\n      '| baseline:', round((y == 0).mean(), 3))",
    quiz: [
      {
        questionAr:
          "ضبطتَ معاملات النموذج مرارًا حتى تحسنت دقة الاختبار. ما المشكلة؟",
        questionEn:
          "You tuned hyperparameters repeatedly until test accuracy improved. Problem?",
        optionsAr: [
          "لا مشكلة",
          "النموذج أبطأ",
          "الاختبار أصبح جزءًا من التدريب فلم يعد حكمًا صادقًا",
          "البيانات نقصت",
        ],
        optionsEn: [
          "No problem",
          "Model slower",
          "Test became part of training, no longer an honest judge",
          "Data shrank",
        ],
        answer: 2,
        explanationAr: "قرارات مبنية على الاختبار تلوّثه؛ الضبط على التحقق فقط.",
        explanationEn:
          "Decisions based on test contaminate it; tune on validation only.",
      },
      {
        questionAr: "فئة إيجابية نسبتها 2% وتقسيم عشوائي بلا طبقات. الخطر؟",
        questionEn:
          "Positive class is 2%, random split without stratification. Risk?",
        optionsAr: [
          "بطء التدريب",
          "ميزات أكثر",
          "لا خطر",
          "اختبار شبه خالٍ من الإيجابيات فتقييم عبثي",
        ],
        optionsEn: [
          "Slow training",
          "More features",
          "No risk",
          "Test nearly empty of positives; meaningless evaluation",
        ],
        answer: 3,
        explanationAr: "التقسيم الطبقي يحفظ نسبة الندرة في الطرفين.",
        explanationEn:
          "Stratified splitting preserves the rarity ratio on both sides.",
      },
      {
        questionAr: "بيانات مبيعات يومية لثلاث سنوات. التقسيم الصحيح؟",
        questionEn: "Daily sales data for three years. Correct split?",
        optionsAr: [
          "تدريب على الأقدم واختبار على الأحدث زمنيًا",
          "خلط عشوائي 80/20",
          "حذف السنة الأخيرة",
          "تقسيم بالمجموعات فقط",
        ],
        optionsEn: [
          "Train on older, test on newest in time",
          "Random shuffle 80/20",
          "Delete last year",
          "Group split only",
        ],
        answer: 0,
        explanationAr:
          "التنبؤ الحقيقي من الماضي إلى المستقبل؛ التقسيم يحاكي ذلك.",
        explanationEn:
          "Real forecasting goes past to future; the split must simulate that.",
      },
      {
        questionAr: "نموذجان: 0.812±0.020 و0.808±0.004. الاستنتاج الأصح؟",
        questionEn: "Two models: 0.812±0.020 and 0.808±0.004. Best conclusion?",
        optionsAr: [
          "الأول أفضل قطعًا",
          "الفرق داخل الضجيج؛ الثاني أثبت وقد يُفضَّل",
          "الثاني أسوأ قطعًا",
          "نحتاج اختبارًا أكبر للتدريب",
        ],
        optionsEn: [
          "First is definitely better",
          "Gap is within noise; second is stabler, may be preferred",
          "Second definitely worse",
          "Need bigger training test",
        ],
        answer: 1,
        explanationAr:
          "متوسطات متقاربة بانحرافات مختلفة: الثبات قيمة بحد ذاته.",
        explanationEn:
          "Similar means, different spreads: stability is itself valuable.",
      },
    ],
  },
  {
    slug: "linear-regression",
    titleAr:
      "الانحدار الخطي (Linear Regression): معاملات وبواقٍ وتقييم الانحدار",
    titleEn:
      "Linear regression: coefficients, residuals, and regression metrics",
    summaryAr:
      "أبسط نموذج تنبؤ رقمي وأكثرها تفسيرًا: خط مستقيم (أو مستوٍ) يربط الميزات بالهدف بأوزان قابلة للقراءة. نتنبأ بمبيعات متجر من الإنفاق الإعلاني والخصومات والموسم، ونقرأ المعاملات، ونشخّص البواقي، ونقيّم بـMAE وRMSE وR²، ونعرف متى يكذب الخط المستقيم.",
    summaryEn:
      "The simplest numeric prediction model and the most interpretable: a straight line (or plane) linking features to target with readable weights. We predict store sales from ad spend, discounts, and season, read coefficients, diagnose residuals, evaluate with MAE, RMSE, and R², and learn when the straight line lies.",
    duration: "65 دقيقة",
    source: "https://scikit-learn.org/stable/modules/linear_model.html",
    prerequisitesAr: [
      "تقسيم البيانات والتحقق المتقاطع وخط الأساس.",
      "متوسط وتباين بحدس عام يكفيان.",
    ],
    prerequisitesEn: [
      "Splitting, cross-validation, and baselines.",
      "Intuition for mean and variance suffices.",
    ],
    objectivesAr: [
      "شرح نموذج الانحدار الخطي: تقاطع ومعاملات وبواقٍ ودالة خسارة MSE.",
      "قراءة المعاملات تفسيرًا صحيحًا مع الانتباه لوحدات القياس والارتباط.",
      "التقييم بـMAE وRMSE وR² واختيار المقياس بحسب تكلفة الخطأ.",
      "تشخيص البواقي لكشف اللاخطية والقيم الشاذة المؤثرة.",
      "مقارنة الانحدار بخط أساس المتوسط وبنموذج حدودي بحذر من فرط التخصيص.",
    ],
    objectivesEn: [
      "Explain linear regression: intercept, coefficients, residuals, MSE loss.",
      "Read coefficients correctly, mindful of units and correlation.",
      "Evaluate with MAE, RMSE, R² and choose by error cost.",
      "Diagnose residuals to detect nonlinearity and influential outliers.",
      "Compare against mean baseline and polynomial models, wary of overfitting.",
    ],
    explanationAr: [
      "الانحدار الخطي (Linear Regression) يفترض أن الهدف مجموع موزون للميزات زائد تقاطع: المبيعات = b + w₁·إعلان + w₂·خصم + w₃·موسم. التدريب يبحث عن أوزان تقلّل مجموع مربعات البواقي (Residuals) — فروق التنبؤ عن الحقيقة — وهو ما يسمى المربعات الصغرى (Least Squares). تربيع الخطأ يعاقب الأخطاء الكبيرة بقسوة أكبر.",
      "المعامل (Coefficient) يقول: زيادة الميزة وحدة واحدة ترتبط بتغير الهدف بمقدار المعامل مع ثبات الباقي — ارتباط مشروط لا سببية مثبتة. وحدة القياس تغيّر حجم المعامل: معامل الإنفاق بالدولار غيره بالألف دولار. والميزات المترابطة بشدة (إعلان تلفزيوني ورقمي يتحركان معًا) تجعل المعاملات الفردية متقلبة غير موثوقة رغم جودة التنبؤ.",
      "مقاييس الانحدار: MAE متوسط الخطأ المطلق بوحدة الهدف نفسها وسهل التفسير ومقاوم للشاذات، وRMSE جذر متوسط مربعات الخطأ يعاقب الكبيرة أكثر وبنفس الوحدة، وR² نسبة تباين الهدف التي يفسرها النموذج مقارنة بخط أساس المتوسط (0 يعني كالمتوسط، وسالب يعني أسوأ منه). اختر بحسب تكلفة الخطأ: خطأ كبير واحد كارثي؟ RMSE. تكلفة متناسبة؟ MAE.",
      "البواقي مرآة النموذج: بواقٍ عشوائية حول الصفر تعني خطًا مناسبًا، ونمط منحنى فيها يعني علاقة لاخطية فاتت النموذج، وقمع متسع يعني تباينًا يكبر مع القيمة. حدوديات (Polynomial Features) تلتقط الانحناء لكنها تفرط التخصيص سريعًا؛ التنظيم في درس لاحق يروّضها. ابدأ دائمًا بالخطي: أساس قوي ومفسَّر تُقاس عليه التعقيدات.",
    ],
    explanationEn: [
      "Linear regression assumes the target is a weighted sum of features plus intercept: sales = b + w₁·ads + w₂·discount + w₃·season. Training searches weights minimizing sum of squared residuals—prediction minus truth—called least squares. Squaring punishes large errors more harshly.",
      "A coefficient says: one-unit increase in the feature associates with target change of that amount, holding others fixed—conditional association, not proven causation. Units change coefficient size: spend in dollars vs thousands. Strongly correlated features (TV and digital ads moving together) make individual coefficients unstable even when prediction is good.",
      "Regression metrics: MAE, mean absolute error in target units, interpretable and outlier-robust; RMSE, root mean squared error, punishes large errors more, same units; R², share of target variance explained vs the mean baseline (0 means as good as the mean, negative means worse). Choose by error cost: one huge error catastrophic? RMSE. Proportional cost? MAE.",
      "Residuals mirror the model: random scatter around zero means the line fits; a curved pattern means missed nonlinearity; a widening funnel means variance grows with value. Polynomial features capture curvature but overfit fast; regularization later tames them. Always start linear: a strong interpretable baseline against which complexity is measured.",
    ],
    sections: [
      {
        title: {
          ar: "تنبؤ المبيعات وقراءة المعاملات",
          en: "Predicting sales and reading coefficients",
        },
        paragraphs: {
          ar: [
            "نولّد مبيعات أسبوعية من إعلان وخصم وموسم مع ضجيج، وندرّب انحدارًا خطيًا، ونقرأ المعاملات مقارنة بالحقيقة المولّدة، ونقيّم على اختبار محجوز ضد خط أساس المتوسط.",
            "لاحظ قرب المعاملات المسترجعة من الحقيقية: حين يطابق افتراض النموذج توليد البيانات يعمل الخطي بامتياز.",
          ],
          en: [
            "We generate weekly sales from ads, discount, and season with noise, train linear regression, read coefficients against the generating truth, and evaluate on held-out test vs the mean baseline.",
            "Notice recovered coefficients near the true ones: when the model assumption matches data generation, linear excels.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(3); n = 400\nads = rng.uniform(0, 10, n)          # thousand dollars\ndiscount = rng.uniform(0, 30, n)     # percent\nseason = rng.choice([0, 1], n)       # high season flag\nsales = 50 + 8*ads + 1.2*discount + 25*season + rng.normal(0, 10, n)\nX = np.column_stack([ads, discount, season])\nX_tr, X_te, y_tr, y_te = train_test_split(X, sales, test_size=0.2, random_state=42)\nmodel = LinearRegression().fit(X_tr, y_tr)\npred = model.predict(X_te)\nprint('intercept', round(model.intercept_, 1), 'coefs', np.round(model.coef_, 2))\nprint('MAE', round(mean_absolute_error(y_te, pred), 1),\n      'RMSE', round(np.sqrt(mean_squared_error(y_te, pred)), 1),\n      'R2', round(r2_score(y_te, pred), 3))\nprint('baseline MAE (mean)', round(mean_absolute_error(y_te, np.repeat(y_tr.mean(), len(y_te))), 1))",
          explanation: {
            ar: "معاملات قريبة من الحقيقة (8، 1.2، 25) وتقييم ثلاثي ضد الأساس.",
            en: "Coefficients near truth (8, 1.2, 25) and triple evaluation vs baseline.",
          },
          expectedOutput:
            "intercept 50.4 coefs [ 7.96  1.26 24.33]\nMAE 7.5 RMSE 9.1 R2 0.9\nbaseline MAE (mean) 23.0",
        },
        table: {
          title: {
            ar: "قرار: أي مقياس انحدار؟",
            en: "Decision: which regression metric?",
          },
          headers: {
            ar: ["السؤال", "المقياس", "لماذا"],
            en: ["Question", "Metric", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كم نخطئ عادة بوحدة الهدف؟",
                "MAE",
                "متوسط خطأ مطلق مقاوم للشاذات",
              ],
              cellsEn: [
                "How wrong typically, in target units?",
                "MAE",
                "Mean absolute error, outlier-robust",
              ],
            },
            {
              cellsAr: [
                "الأخطاء الكبيرة كارثية؟",
                "RMSE",
                "التربيع يعاقب الكبيرة بقسوة",
              ],
              cellsEn: [
                "Are large errors catastrophic?",
                "RMSE",
                "Squaring punishes large errors harshly",
              ],
            },
            {
              cellsAr: [
                "كم نفسر مقارنة بالمتوسط؟",
                "R²",
                "نسبة التباين المفسر بلا وحدة",
              ],
              cellsEn: [
                "How much explained vs the mean?",
                "R²",
                "Unitless share of variance explained",
              ],
            },
            {
              cellsAr: [
                "أخطاء نسبية عبر مقاييس مختلفة؟",
                "MAPE بحذر",
                "ينهار قرب الصفر ويتحيز",
              ],
              cellsEn: [
                "Relative errors across scales?",
                "MAPE with caution",
                "Breaks near zero and is biased",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وحّد الوحدات قبل مقارنة المعاملات",
            en: "Tip: mind units before comparing coefficients",
          },
          body: {
            ar: "معامل أكبر لا يعني ميزة أهم إذا اختلفت الوحدات. طبّع الميزات أو قارن أثر تغير واقعي لكل ميزة.",
            en: "A bigger coefficient does not mean a more important feature when units differ. Scale features or compare realistic-change effects.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص البواقي واللاخطية",
          en: "Residual diagnosis and nonlinearity",
        },
        paragraphs: {
          ar: [
            "حين تكون العلاقة منحنية (عائد إعلان متناقص) يترك الخطي نمطًا واضحًا في البواقي: يقلّل التقدير في الوسط ويبالغ في الأطراف أو العكس. نضيف حدًا تربيعيًا للإعلان فيتحسن الأداء، مع تحقق متقاطع حتى لا نخدع أنفسنا.",
            "التشخيص قبل التعقيد: انظر للبواقي أولًا، ثم قرر التحويل المناسب.",
          ],
          en: [
            "When the relationship curves (diminishing ad returns), linear leaves a clear residual pattern: underestimating the middle, overestimating extremes, or vice versa. Adding a squared ad term improves performance, checked by cross-validation so we do not fool ourselves.",
            "Diagnose before complicating: look at residuals first, then choose the transform.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\nsales2 = 50 + 45*np.sqrt(ads) + 1.2*discount + 25*season + rng.normal(0, 10, n)\nlin = LinearRegression()\npoly = make_pipeline(PolynomialFeatures(2, include_bias=False), LinearRegression())\nfor name, m in [('linear', lin), ('poly2', poly)]:\n    s = cross_val_score(m, X, sales2, cv=5, scoring='neg_mean_absolute_error')\n    print(name, 'CV MAE', round(-s.mean(), 2), '±', round(s.std(), 2))",
          explanation: {
            ar: "علاقة جذرية منحنية: الحدودية تلتقطها فيتحسن MAE بوضوح.",
            en: "A curved square-root relationship: polynomial captures it, MAE clearly improves.",
          },
          expectedOutput: "linear CV MAE 8.98 ± 0.92\npoly2 CV MAE 7.93 ± 0.76",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حدوديات عالية الدرجة",
            en: "Warning: high-degree polynomials",
          },
          body: {
            ar: "درجة 5+ تلاحق الضجيج وتنفجر خارج نطاق التدريب. ارفع الدرجة تدريجيًا وبالتحقق المتقاطع، وفكّر في التنظيم.",
            en: "Degree 5+ chases noise and explodes outside the training range. Raise degree gradually with CV, and consider regularization.",
          },
        },
      },
      {
        title: {
          ar: "شاذات مؤثرة وارتباط ميزات",
          en: "Influential outliers and correlated features",
        },
        paragraphs: {
          ar: [
            "نقطة شاذة واحدة بعيدة قد تسحب الخط كله لأن التربيع يعاقب خطأها ضخمًا. ونموذج Huber مقاوم يقلل أثرها. وميزتان مترابطتان بشدة تجعلان المعاملات تتأرجح بين الطيّات رغم ثبات التنبؤ.",
            "افحص الشاذات مصدريًا أولًا: خطأ إدخال يُصحح، وحالة حقيقية نادرة قد تستحق نموذجًا مقاومًا لا حذفًا.",
          ],
          en: [
            "One distant outlier can drag the whole line because squaring punishes its error hugely. A robust Huber model reduces its pull. Two strongly correlated features make coefficients swing across folds despite stable predictions.",
            "Inspect outliers at the source first: entry errors get fixed; genuine rare cases may deserve a robust model, not deletion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: implement the metric/model by hand on tiny data first\nfrom sklearn.linear_model import HuberRegressor\nX_out = X.copy(); y_out = sales.copy()\nX_out[0] = [10, 30, 1]; y_out[0] = 900   # injected outlier\nplain = LinearRegression().fit(X_out, y_out)\nhuber = HuberRegressor(epsilon=1.35, max_iter=500).fit(X_out, y_out)\nprint('plain coefs', np.round(plain.coef_, 2))\nprint('huber coefs', np.round(huber.coef_, 2), ' truth [8, 1.2, 25]')",
          explanation: {
            ar: "شاذة واحدة تشوّه الخطي العادي؛ Huber يبقى قريبًا من الحقيقة.",
            en: "One outlier distorts plain linear; Huber stays near truth.",
          },
          expectedOutput:
            "plain coefs [ 9.05  1.64 27.14]\nhuber coefs [ 7.9   1.27 23.61]  truth [8, 1.2, 25]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ارتباط لا سببية",
            en: "Note: association, not causation",
          },
          body: {
            ar: "معامل الخصم الموجب لا يثبت أن رفع الخصم يرفع المبيعات سببيًا؛ قد تُمنح الخصومات في مواسم الطلب العالي أصلًا. السببية تحتاج تصميمًا تجريبيًا أو شبه تجريبي.",
            en: "A positive discount coefficient does not prove raising discounts causes sales; discounts may be given in high-demand seasons anyway. Causation needs experimental or quasi-experimental design.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير المعامل سببيًا",
          en: "Mistake: causal coefficient reading",
        },
        body: {
          ar: "المعامل ارتباط مشروط في بيانات رصدية. قرارات سببية تحتاج تجارب A/B أو تصميمًا سببيًا.",
          en: "Coefficients are conditional associations in observational data. Causal decisions need A/B tests or causal design.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: R² وحده حكمًا",
          en: "Mistake: R² as sole judge",
        },
        body: {
          ar: "R² عالٍ قد يرافق خطأ مطلقًا غير مقبول عمليًا. اعرض MAE بوحدة الهدف دائمًا.",
          en: "High R² can accompany practically unacceptable absolute error. Always show MAE in target units.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استقراء خارج النطاق",
          en: "Mistake: extrapolating beyond range",
        },
        body: {
          ar: "خط دُرّب على إعلان حتى 10 آلاف لا يعرف أثر 100 ألف؛ العائد المتناقص يجعل الاستقراء الخطي وهميًا.",
          en: "A line trained on ads up to 10k knows nothing about 100k; diminishing returns make linear extrapolation illusory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أثر واقعي للمعاملات",
          en: "Exercise: realistic coefficient effects",
        },
        prompt: {
          ar: "احسب أثر زيادة الإعلان 2 ألف دولار، ورفع الخصم 5 نقاط، ودخول الموسم العالي، كلٌّ على حدة ومجتمعة، من معاملات النموذج المدرَّب. وعلّق لماذا لا تجمع الآثار بثقة سببية كاملة.",
          en: "Compute the effect of +2k ads, +5 discount points, and high season, separately and combined, from trained coefficients. Comment why summing them lacks full causal confidence.",
        },
        requirements: {
          ar: ["أرقام بوحدة المبيعات.", "تعليق سببي صريح."],
          en: ["Numbers in sales units.", "Explicit causal caveat."],
        },
        solution: {
          language: "python",
          code: "effects = {'ads+2k': 2*model.coef_[0], 'discount+5': 5*model.coef_[1],\n           'season': model.coef_[2]}\nprint({k: round(v, 1) for k, v in effects.items()},\n      'combined', round(sum(effects.values()), 1))\n# Association from observational data; interactions may exist.",
          explanation: {
            ar: "الآثار المجمعة افتراض جمعية النموذج الخطي نفسه، لا حقيقة سوق مثبتة.",
            en: "Combined effects assume the linear model's additivity, not proven market truth.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: درجة حدودية بالتحقق",
          en: "Exercise: polynomial degree by CV",
        },
        prompt: {
          ar: "جرّب درجات 1 إلى 5 على بيانات العلاقة الجذرية بتحقق متقاطع واطبع MAE لكل درجة. حدد الدرجة المثلى وفسّر تدهور الدرجات العالية.",
          en: "Try degrees 1 to 5 on the square-root data with CV, print MAE per degree. Identify the best degree and explain high-degree degradation.",
        },
        requirements: {
          ar: [
            "نفس الطيّات لكل الدرجات للمقارنة العادلة.",
            "تعليق عن فرط التخصيص والضجيج.",
          ],
          en: [
            "Same folds for all degrees, fair comparison.",
            "Comment on overfitting and noise.",
          ],
        },
        solution: {
          language: "python",
          code: "for d in range(1, 6):\n    m = make_pipeline(PolynomialFeatures(d, include_bias=False),\n                      LinearRegression())\n    s = cross_val_score(m, X, sales2, cv=5,\n                        scoring='neg_mean_absolute_error')\n    print('degree', d, 'MAE', round(-s.mean(), 2))",
          explanation: {
            ar: "بعد الدرجة المثلى يبدأ النموذج بحفظ ضجيج التدريب فيتدهور التعميم.",
            en: "Past the optimal degree the model memorizes training noise and generalization degrades.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخطي مجموع موزون يُدرَّب بالمربعات الصغرى على البواقي.",
      "المعامل ارتباط مشروط بوحدة قياسه، لا سببية.",
      "MAE للتفسير، RMSE لمعاقبة الكبيرة، R² مقارنة بالمتوسط.",
      "البواقي تشخّص اللاخطية والشاذات قبل أي تعقيد.",
      "ابدأ بالخطي أساسًا مفسَّرًا وقارن كل تعقيد به.",
    ],
    takeawaysEn: [
      "Linear is a weighted sum trained by least squares on residuals.",
      "Coefficients are conditional associations in their units, not causation.",
      "MAE to interpret, RMSE to punish large errors, R² vs the mean.",
      "Residuals diagnose nonlinearity and outliers before complicating.",
      "Start linear as an interpretable baseline; measure complexity against it.",
    ],
    glossary: [
      {
        term: "Coefficient",
        definition: {
          ar: "معامل: وزن الميزة في المجموع الموزون.",
          en: "Feature weight in the weighted sum.",
        },
      },
      {
        term: "Residual",
        definition: {
          ar: "باقٍ: الفرق بين التنبؤ والحقيقة.",
          en: "Prediction minus truth.",
        },
      },
      {
        term: "MAE",
        definition: {
          ar: "متوسط الخطأ المطلق بوحدة الهدف.",
          en: "Mean absolute error in target units.",
        },
      },
      {
        term: "RMSE",
        definition: {
          ar: "جذر متوسط مربعات الخطأ.",
          en: "Root mean squared error.",
        },
      },
      {
        term: "R²",
        definition: {
          ar: "نسبة تباين الهدف المفسر مقارنة بالمتوسط.",
          en: "Share of target variance explained vs mean.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy scikit-learn\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\n# Sanad Academy — ML demo: linear regression sales\nimport numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error, r2_score\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(3); n = 400\nads = rng.uniform(0, 10, n); discount = rng.uniform(0, 30, n)\nseason = rng.choice([0, 1], n)\nsales = 50 + 8*ads + 1.2*discount + 25*season + rng.normal(0, 10, n)\nX = np.column_stack([ads, discount, season])\nX_tr, X_te, y_tr, y_te = train_test_split(X, sales, test_size=0.2, random_state=42)\nmodel = LinearRegression().fit(X_tr, y_tr)\npred = model.predict(X_te)\nprint('coefs', np.round(model.coef_, 2),\n      'MAE', round(mean_absolute_error(y_te, pred), 1),\n      'R2', round(r2_score(y_te, pred), 3))",
    quiz: [
      {
        questionAr:
          "معامل الإعلان 8 والمبيعات بالألف والإنفاق بالألف دولار. التفسير؟",
        questionEn:
          "Ad coefficient is 8; sales and spend both in thousands. Interpretation?",
        optionsAr: [
          "الإعلان يسبب حتمًا 8 أضعاف",
          "الإعلان أهم ميزة قطعًا",
          "المبيعات 8 دائمًا",
          "زيادة الإنفاق ألفًا ترتبط بزيادة مبيعات 8 آلاف مع ثبات الباقي",
        ],
        optionsEn: [
          "Ads certainly cause 8x",
          "Ads are definitely the top feature",
          "Sales always 8",
          "+1k spend associates with +8k sales holding others fixed",
        ],
        answer: 3,
        explanationAr: "ارتباط مشروط بوحدات القياس، لا سببية ولا أهمية مطلقة.",
        explanationEn:
          "Conditional association in measurement units, not causation or absolute importance.",
      },
      {
        questionAr:
          "خطأ واحد ضخم كارثي التكلفة وبقية الأخطاء صغيرة. المقياس الأنسب؟",
        questionEn:
          "One huge error is catastrophic, the rest small. Best metric?",
        optionsAr: ["RMSE", "MAE", "R² وحده", "عدد الصفوف"],
        optionsEn: ["RMSE", "MAE", "R² alone", "Row count"],
        answer: 0,
        explanationAr: "RMSE يربّع الخطأ فيعاقب الكارثي بقسوة تناسب تكلفته.",
        explanationEn:
          "RMSE squares errors, punishing the catastrophic one proportionally.",
      },
      {
        questionAr: "بواقي النموذج ترسم منحنى واضحًا ضد التنبؤات. الاستنتاج؟",
        questionEn:
          "Residuals draw a clear curve against predictions. Conclusion?",
        optionsAr: [
          "النموذج ممتاز",
          "علاقة لاخطية فاتت الخطي؛ جرّب تحويلًا أو حدودية بحذر",
          "احذف البيانات",
          "زد البذرة",
        ],
        optionsEn: [
          "Model is excellent",
          "Missed nonlinearity; try transform or polynomial carefully",
          "Delete data",
          "Change seed",
        ],
        answer: 1,
        explanationAr: "نمط البواقي يعني بنية لم يلتقطها النموذج.",
        explanationEn: "Residual patterns mean structure the model missed.",
      },
      {
        questionAr: "R² سالب على الاختبار يعني؟",
        questionEn: "Negative test R² means?",
        optionsAr: [
          "خطأ برمجي حتمًا",
          "البيانات ممتازة",
          "النموذج أسوأ من التنبؤ بمتوسط التدريب",
          "المعاملات صفر",
        ],
        optionsEn: [
          "Certainly a bug",
          "Data is excellent",
          "Model is worse than predicting the training mean",
          "Coefficients are zero",
        ],
        answer: 2,
        explanationAr: "R² يقارن بالمتوسط؛ السالب أسوأ من خط الأساس الساذج.",
        explanationEn:
          "R² compares to the mean; negative is worse than the naive baseline.",
      },
    ],
  },
];
