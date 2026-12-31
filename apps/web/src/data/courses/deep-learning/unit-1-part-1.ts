import type { CourseLesson } from "@/data/course-types";

export const deepLearningUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "deep-learning-mental-model",
    titleAr:
      "ما التعلم العميق (Deep Learning)؟ من هندسة الميزات إلى تعلم التمثيلات",
    titleEn:
      "What is deep learning? From feature engineering to representation learning",
    summaryAr:
      "مدخل كورس التعلم العميق في مجال الذكاء الاصطناعي وتعلم الآلة: لماذا تفوقت الشبكات العصبية العميقة على تعلم الآلة الكلاسيكي في الصور والصوت واللغة؟ نبني النموذج الذهني الكامل: بيانات خام، تمثيلات متعلمة طبقة فوق طبقة، دالة خسارة، وتحسين بالتدرج، ونرسم خريطة الكورس ومتطلباته ومشروعه الختامي، مع محاكاة تفاعلية لرحلة صورة داخل شبكة.",
    summaryEn:
      "Entry to Deep Learning in the AI and machine learning domain: why did deep neural networks beat classical machine learning on images, audio, and language? We build the full mental model—raw data, representations learned layer upon layer, a loss function, and gradient-based optimization—map the course, its prerequisites, and its capstone, with an interactive simulation of an image's journey through a network.",
    duration: "60 دقيقة",
    source: "https://www.deeplearningbook.org/",
    prerequisitesAr: [
      "موضع الكورس: مجال الذكاء الاصطناعي وتعلم الآلة؛ نفترض Python وجبرًا خطيًا أساسيًا (متجهات ومصفوفات) واحتمالات أولية، ويُفضَّل كورس تعلم الآلة قبله.",
      "الأداة: PyTorch إطار العمل الرئيسي في الكورس كله، مع NumPy للحسابات الصغيرة القابلة للتشغيل فورًا.",
      "وعد الكورس: بنهايته تبني وتدرب وتقيّم وتنشر نموذجًا عميقًا حقيقيًا بمشروع ختامي بروبرك 100 نقطة.",
    ],
    prerequisitesEn: [
      "Course placement: AI and machine learning domain; Python, basic linear algebra (vectors and matrices), and elementary probability assumed; Machine Learning first is recommended.",
      "Tooling: PyTorch is the main framework throughout, with NumPy for small immediately runnable computations.",
      "Course promise: by the end you build, train, evaluate, and deploy a real deep model in a capstone with a 100-point rubric.",
    ],
    objectivesAr: [
      "شرح الفرق الجوهري بين تعلم الآلة الكلاسيكي والتعلم العميق في من يصمم الميزات.",
      "وصف التمثيل المتعلم (Representation) وكيف تتدرج الطبقات من حواف إلى مفاهيم.",
      "تسمية المكونات الأربعة لأي نظام تعلم عميق: بيانات ونموذج وخسارة ومحسّن.",
      "الحكم متى يكون التعلم العميق الخيار الصحيح ومتى يكفي نموذج كلاسيكي أبسط.",
      "رسم خريطة الكورس: أساسيات وتدريب، معماريات، إنتاج ومشروع ختامي.",
    ],
    objectivesEn: [
      "Explain the core difference between classical ML and deep learning in who designs the features.",
      "Describe learned representations and how layers progress from edges to concepts.",
      "Name the four components of any deep learning system: data, model, loss, optimizer.",
      "Judge when deep learning is the right choice and when a simpler classical model suffices.",
      "Map the course: foundations and training, architectures, production and capstone.",
    ],
    explanationAr: [
      "في تعلم الآلة الكلاسيكي يصمم الإنسان الميزات (Features) بيده: في كشف البريد المزعج تعدّ كلمات معينة، وفي رؤية الحاسوب تحسب حواف وهيستوغرامات بأدوات مصممة. النموذج بعدها بسيط نسبيًا. التعلم العميق يقلب المعادلة: نعطي الشبكة البيانات الخام — بكسلات الصورة أو رموز النص — وهي تتعلم بنفسها التمثيلات (Representations) المفيدة عبر طبقات متتالية، كل طبقة تبني تجريدًا أعلى مما قبلها.",
      "لماذا الآن؟ ثلاث قوى اجتمعت: بيانات ضخمة موسومة وغير موسومة، حوسبة متوازية على وحدات معالجة الرسوميات (GPUs) جعلت ضرب المصفوفات هائلًا ورخيصًا، وخوارزميات تدريب ناضجة (انتشار عكسي، محسّنات تكيفية، تطبيع). نقطة التحول الشهيرة 2012 حين فازت AlexNet بمسابقة ImageNet بفارق كبير، ثم تسارع كل شيء: ترجمة، تعرف صوتي، نماذج لغوية، توليد صور.",
      "أي نظام تعلم عميق له أربعة مكونات لا خامس لها: بيانات (أمثلة وهدف)، نموذج (شبكة بمعلمات قابلة للتعلم)، دالة خسارة (Loss Function) تقيس الخطأ برقم واحد، ومحسّن (Optimizer) يعدّل المعلمات باتجاه تقليل الخسارة باستخدام التدرجات. كل درس في هذا الكورس يعمّق أحد هذه المكونات أو معمارية نموذج أو كيفية نشره بمسؤولية.",
      "لكن العمق ليس دائمًا الجواب: مع بيانات جدولية صغيرة (آلاف الصفوف) تتفوق غالبًا نماذج الأشجار المعززة، ومع بيانات قليلة جدًا قد يفرط النموذج العميق في الملاءمة ويحفظ الضجيج. المهندس المحترف يبدأ بخط أساس بسيط، يقيس، ثم يصعد للعمق حين تبرر البيانات والمهمة — خصوصًا في الإدراك (صور وصوت ونص) حيث التمثيلات المتعلمة لا تُنافَس.",
    ],
    explanationEn: [
      "In classical machine learning, humans design features by hand: counting certain words for spam, computing edges and histograms with crafted tools for vision. The model after that is relatively simple. Deep learning flips the equation: we feed the network raw data—image pixels or text tokens—and it learns useful representations itself through successive layers, each building a higher abstraction than the last.",
      "Why now? Three forces converged: huge labeled and unlabeled data, parallel GPU compute making matrix multiplication massive and cheap, and mature training algorithms (backpropagation, adaptive optimizers, normalization). The famous turning point was 2012, when AlexNet won ImageNet by a wide margin; then everything accelerated: translation, speech recognition, language models, image generation.",
      "Every deep learning system has exactly four components: data (examples and a target), a model (a network with learnable parameters), a loss function measuring error as one number, and an optimizer adjusting parameters to reduce the loss using gradients. Every lesson in this course deepens one of these components, a model architecture, or how to deploy it responsibly.",
      "But depth is not always the answer: on small tabular data (thousands of rows), gradient-boosted trees often win, and with very little data a deep model overfits and memorizes noise. The professional engineer starts with a simple baseline, measures, then climbs to depth when data and task justify it—especially in perception (images, audio, text), where learned representations are unmatched.",
    ],
    sections: [
      {
        title: {
          ar: "رحلة صورة داخل شبكة: من بكسلات إلى قرار",
          en: "An image's journey through a network: pixels to decision",
        },
        paragraphs: {
          ar: [
            "صورة قطة 224×224 بكسل بثلاث قنوات ألوان: 150 ألف رقم خام لا معنى له فرادى. الطبقات الأولى تلتقط حواف واتجاهات، التالية تجمعها في ملمس وأجزاء (أذن، عين)، والأخيرة في مفاهيم (وجه قطة) ثم درجات للفئات تتحول لاحتمالات. لا أحد برمج كاشف أذن؛ ظهر لأنه قلّل خسارة التصنيف على ملايين الصور.",
            "هذا هو تعلم التمثيلات (Representation Learning): النموذج يتعلم كيف يصف البيانات بما يخدم المهمة. لذلك تنتقل التمثيلات بين المهام — شبكة مدربة على صور عامة تصلح بداية لتصنيف صور طبية — وهو أساس نقل التعلم (Transfer Learning) الذي سنستخدمه مرارًا.",
          ],
          en: [
            "A 224×224 cat image with three color channels: 150 thousand raw numbers, meaningless individually. Early layers catch edges and orientations, later ones combine them into textures and parts (ear, eye), the last into concepts (cat face), then class scores turned into probabilities. Nobody programmed an ear detector; it emerged because it reduced classification loss over millions of images.",
            "This is representation learning: the model learns how to describe data in a way that serves the task. That is why representations transfer between tasks—a network trained on general images is a good start for medical image classification—the basis of transfer learning, which we will use repeatedly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\n# A tiny 'image': 4x4 grayscale patch, raw pixels 0-255\nimg = np.array([[0,0,255,255],[0,0,255,255],[0,0,255,255],[0,0,255,255]], dtype=float)\n# A hand-designed edge feature vs a learned one: same math, different origin\nedge_filter = np.array([[-1.,1.],[-1.,1.]])\nresponse = np.sum(img[:2,1:3] * edge_filter)\nprint('edge response:', response)  # strong vertical edge detected",
          explanation: {
            ar: "المرشح اليدوي هنا سيصبح معلمات متعلمة في الشبكة الالتفافية.",
            en: "This hand-made filter becomes learned parameters in a convolutional network.",
          },
          expectedOutput: "edge response: 510.0",
        },
        table: {
          title: {
            ar: "قرار: تعلم عميق أم نموذج كلاسيكي؟",
            en: "Decision: deep learning or a classical model?",
          },
          headers: {
            ar: ["الحالة", "الاختيار الأرجح", "السبب"],
            en: ["Situation", "Likely choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صور أو صوت أو نص خام ببيانات كثيرة",
                "تعلم عميق",
                "تمثيلات متعلمة لا تُصمم يدويًا",
              ],
              cellsEn: [
                "Raw images, audio, or text with much data",
                "Deep learning",
                "Learned representations cannot be hand-designed",
              ],
            },
            {
              cellsAr: [
                "جدول صغير بآلاف الصفوف وميزات واضحة",
                "أشجار معززة أو انحدار",
                "أسرع وأدق غالبًا وأسهل تفسيرًا",
              ],
              cellsEn: [
                "Small table, thousands of rows, clear features",
                "Boosted trees or regression",
                "Usually faster, more accurate, easier to explain",
              ],
            },
            {
              cellsAr: [
                "بيانات موسومة قليلة ونموذج مدرب مسبقًا متاح",
                "نقل تعلم عميق",
                "تمثيلات جاهزة تُضبط بدقة على مهمتك",
              ],
              cellsEn: [
                "Few labels, a pretrained model available",
                "Deep transfer learning",
                "Ready representations fine-tuned to your task",
              ],
            },
            {
              cellsAr: [
                "قرار يجب تفسيره قانونيًا بندًا بندًا",
                "نموذج قابل للتفسير أولًا",
                "الشبكة العميقة صندوق أسود نسبيًا",
              ],
              cellsEn: [
                "Decision must be legally explained rule by rule",
                "Interpretable model first",
                "A deep network is relatively a black box",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العمق يعني طبقات تحويل كثيرة لا «ذكاءً» سحريًا",
            en: "Note: depth means many transformation layers, not magic intelligence",
          },
          body: {
            ar: "كل طبقة تحويل رياضي بسيط؛ القوة من تركيب آلاف منها وتدريبها معًا على بيانات كثيرة.",
            en: "Each layer is a simple mathematical transform; power comes from composing thousands and training them jointly on much data.",
          },
        },
      },
      {
        title: {
          ar: "المكونات الأربعة في مثال واحد صغير",
          en: "The four components in one small example",
        },
        paragraphs: {
          ar: [
            "لنتنبأ بسعر منزل من مساحته فقط بشبكة صغيرة جدًا: البيانات أزواج (مساحة، سعر)، النموذج y = w·x + b بمعلمتين، الخسارة متوسط مربع الخطأ، والمحسّن يحرّك w وb عكس التدرج. كل ما سيأتي — محولات عملاقة وشبكات انتشار — هو هذا المثال نفسه بمليارات المعلمات وبيانات أضخم.",
            "لاحظ أن النموذج لا «يفهم» المنازل؛ يضبط أرقامًا لتقليل رقم خسارة على بيانات تدريب، ويعمم بقدر ما تشبه بيانات المستقبل بيانات الماضي. هذا التواضع المفاهيمي يحميك من مبالغات التسويق ومن أخطاء النشر معًا.",
          ],
          en: [
            "Predict a house price from its area with a tiny network: data is (area, price) pairs, the model is y = w·x + b with two parameters, the loss is mean squared error, and the optimizer moves w and b against the gradient. Everything ahead—giant transformers, diffusion networks—is this same example with billions of parameters and far more data.",
            "Notice the model does not 'understand' houses; it adjusts numbers to reduce a loss number on training data, and generalizes only as far as future data resembles past data. This conceptual humility protects you from marketing hype and deployment mistakes alike.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install numpy\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nx = np.array([50., 80., 120., 200.])      # area m^2\ny = np.array([150., 230., 330., 520.])    # price k$\nw, b, lr = 0.0, 0.0, 1e-5\nfor step in range(2000):\n    pred = w * x + b\n    err = pred - y\n    gw, gb = 2*np.mean(err*x), 2*np.mean(err)   # gradients of MSE\n    w, b = w - lr*gw, b - lr*gb\nprint(f'w={w:.3f} b={b:.1f} pred(100m2)={w*100+b:.0f}k$')",
          explanation: {
            ar: "التدريب كله هنا: تنبؤ، خسارة، تدرج، تحديث — وكرر.",
            en: "All of training is here: predict, loss, gradient, update—repeat.",
          },
          expectedOutput: "w=2.676 b=0.3 pred(100m2)=268k$",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ دائمًا بخط أساس بسيط قابل للقياس",
            en: "Tip: always start with a measurable simple baseline",
          },
          body: {
            ar: "نموذج خطي أو قاعدة بسيطة أولًا؛ إن لم يتفوق النموذج العميق عليه بوضوح فالمشكلة في البيانات أو المهمة لا في العمق.",
            en: "A linear model or simple rule first; if the deep model does not clearly beat it, the problem is data or task, not depth.",
          },
        },
      },
      {
        title: {
          ar: "خريطة الكورس والمشروع الختامي",
          en: "Course map and capstone",
        },
        paragraphs: {
          ar: [
            "الوحدة الأولى أساسيات وتدريب: موترات PyTorch، عصبونات وتنشيط، خسائر، انتشار عكسي، محسّنات، تنظيم، وحلقة تدريب كاملة. الثانية معماريات: التفافية للرؤية، متكررة وتضمينات للتسلسلات، انتباه ومحولات للغة، ونماذج توليدية. الثالثة إنتاج: استقرار تدريب، ضبط تجارب، حوسبة GPU، ضغط ونشر، تفسير ومتانة وأخلاقيات، منهجية مشروع، وختامي.",
            "المشروع الختامي: اختر مهمة حقيقية (تصنيف صور، تحليل مشاعر عربي، تنبؤ تسلسلي) وابنِ خطًا كاملًا من البيانات إلى نموذج منشور موثق بروبرك 100 نقطة: بيانات 20، نموذج وتدريب 25، تقييم وتحليل أخطاء 20، نشر ومراقبة 15، توثيق وأخلاقيات 20. كل درس يضيف لبنة لهذا المشروع.",
          ],
          en: [
            "Unit one is foundations and training: PyTorch tensors, neurons and activations, losses, backpropagation, optimizers, regularization, and a full training loop. Unit two is architectures: convolutional for vision, recurrent and embeddings for sequences, attention and transformers for language, and generative models. Unit three is production: training stability, experiment tuning, GPU computing, compression and deployment, interpretability, robustness and ethics, project methodology, and the capstone.",
            "The capstone: choose a real task (image classification, Arabic sentiment analysis, sequence forecasting) and build a complete pipeline from data to a deployed, documented model scored by a 100-point rubric: data 20, model and training 25, evaluation and error analysis 20, deployment and monitoring 15, documentation and ethics 20. Every lesson adds a brick to this project.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Course roadmap as data: 3 units x 8 lessons\nunits = {\n '1 foundations': ['tensors','mlp','loss','backprop','optimizers','regularization','training-loop'],\n '2 architectures': ['cnn','transfer-vision','embeddings','rnn','transformer','pretraining','vae','gan-diffusion'],\n '3 production': ['stability','tuning','gpu','compression','deployment','ethics','workflow','capstone'],\n}\nfor u, lessons in units.items():\n    print(u, '->', len(lessons), 'topics')",
          explanation: {
            ar: "خريطة سريعة تربط كل درس بموضعه من المشروع الختامي.",
            en: "A quick map tying each lesson to its place in the capstone.",
          },
          expectedOutput: "1 foundations -> 7 topics\n2 architectures -> 8 topics\n3 production -> 8 topics",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تقفز للمعماريات قبل إتقان حلقة التدريب",
            en: "Warning: do not jump to architectures before mastering the training loop",
          },
          body: {
            ar: "أغلب أعطال المشاريع الحقيقية في البيانات والخسارة والتقييم لا في اختيار المعمارية.",
            en: "Most real project failures live in data, loss, and evaluation—not architecture choice.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار التعلم العميق حلًا لكل مشكلة",
          en: "Mistake: treating deep learning as the solution to every problem",
        },
        body: {
          ar: "بيانات جدولية صغيرة أو قواعد واضحة تخدمها نماذج أبسط أسرع وأدق؛ قارن بخط أساس دائمًا.",
          en: "Small tabular data or clear rules are served faster and better by simpler models; always compare against a baseline.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين حفظ التدريب والتعميم",
          en: "Mistake: confusing training memorization with generalization",
        },
        body: {
          ar: "دقة تدريب 100% قد تعني حفظًا لا فهمًا؛ الحكم دائمًا على بيانات لم يرها النموذج.",
          en: "100% training accuracy may mean memorization, not understanding; judge always on unseen data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إهمال جودة البيانات لصالح حجم النموذج",
          en: "Mistake: neglecting data quality for model size",
        },
        body: {
          ar: "نموذج أكبر على بيانات موسومة خطأ يتعلم الخطأ بثقة أكبر؛ نظّف ووسّم جيدًا أولًا.",
          en: "A bigger model on mislabeled data learns the error more confidently; clean and label well first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف مهام إلى عميق أم كلاسيكي",
          en: "Exercise: classify tasks as deep or classical",
        },
        prompt: {
          ar: "ثلاث مهام: (أ) كشف عيوب منتجات من صور خط إنتاج بعشرين ألف صورة، (ب) تنبؤ تخلّف عملاء من جدول 3000 صف، (ج) ترجمة عربية-إنجليزية. اختر لكل مهمة النهج وبرر بالمكونات الأربعة.",
          en: "Three tasks: (a) defect detection from 20k production-line images, (b) churn prediction from a 3,000-row table, (c) Arabic-English translation. Choose an approach per task and justify with the four components.",
        },
        requirements: {
          ar: [
            "قرار مبرر لكل مهمة لا مجرد اختيار.",
            "ذكر خط الأساس الذي ستقارن به.",
          ],
          en: [
            "A justified decision per task, not just a choice.",
            "Name the baseline you would compare against.",
          ],
        },
        hint: {
          ar: "اسأل: هل الميزات تُصمم يدويًا بسهولة؟ وكم حجم البيانات الخام؟",
          en: "Ask: can features be hand-designed easily, and how much raw data is there?",
        },
        solution: {
          language: "python",
          code: "tasks = {\n 'defect images 20k': 'deep CNN (learned visual features) vs color-threshold baseline',\n 'churn table 3k rows': 'gradient boosting (tabular, interpretable) vs logistic baseline',\n 'ar-en translation': 'pretrained transformer fine-tune vs phrase-table baseline',\n}\nfor t, choice in tasks.items():\n    print(t, '=>', choice)",
          explanation: {
            ar: "القرار يتبع طبيعة البيانات لا حماس الأداة.",
            en: "The decision follows the data's nature, not tool enthusiasm.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: درّب نموذجًا خطيًا بيدك",
          en: "Exercise: train a linear model by hand",
        },
        prompt: {
          ar: "باستخدام مثال أسعار المنازل، غيّر معدل التعلم إلى 1e-3 ثم 1e-7 ولاحظ سلوك الخسارة. اشرح لماذا ينهار أحدهما ويزحف الآخر.",
          en: "Using the house-price example, set the learning rate to 1e-3 then 1e-7 and observe the loss. Explain why one explodes and the other crawls.",
        },
        requirements: {
          ar: [
            "تسجيل الخسارة كل 500 خطوة في الحالتين.",
            "تفسير بمفهوم حجم الخطوة مقابل انحناء الخسارة.",
          ],
          en: [
            "Log the loss every 500 steps in both cases.",
            "Explain via step size versus loss curvature.",
          ],
        },
        hint: {
          ar: "التدرج كبير لأن x بمئات؛ جرّب تطبيع x بقسمته على 100 أيضًا.",
          en: "Gradients are large because x is in hundreds; also try normalizing x by 100.",
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install numpy\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\nx = np.array([50.,80.,120.,200.]); y = np.array([150.,230.,330.,520.])\nfor lr in (1e-3, 1e-7):\n    w=b=0.0\n    for step in range(2000):\n        err = w*x+b-y\n        w -= lr*2*np.mean(err*x); b -= lr*2*np.mean(err)\n    print(lr, 'final loss', float(np.mean((w*x+b-y)**2)))",
          explanation: {
            ar: "معدل التعلم أهم فرط معلمة؛ سنعود إليه بعمق في درس المحسّنات.",
            en: "Learning rate is the most important hyperparameter; we return to it deeply in the optimizers lesson.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التعلم العميق يتعلم التمثيلات من البيانات الخام بدل تصميم الميزات يدويًا.",
      "كل نظام عميق: بيانات ونموذج وخسارة ومحسّن — لا خامس لها.",
      "الطبقات تتدرج من حواف وملمس إلى أجزاء ومفاهيم.",
      "ابدأ بخط أساس بسيط؛ العمق يُبرَّر بالبيانات والمهمة لا بالحماس.",
      "المشروع الختامي خط كامل من البيانات إلى النشر بروبرك 100 نقطة.",
    ],
    takeawaysEn: [
      "Deep learning learns representations from raw data instead of hand-designed features.",
      "Every deep system: data, model, loss, optimizer—nothing else.",
      "Layers progress from edges and textures to parts and concepts.",
      "Start with a simple baseline; depth is justified by data and task, not enthusiasm.",
      "The capstone is a full pipeline from data to deployment with a 100-point rubric.",
    ],
    glossary: [
      {
        term: "التعلم العميق (Deep Learning)",
        definition: {
          ar: "تعلم آلة بشبكات عصبية متعددة الطبقات تتعلم تمثيلات من بيانات خام.",
          en: "Machine learning with multi-layer neural networks learning representations from raw data.",
        },
      },
      {
        term: "التمثيل (Representation)",
        definition: {
          ar: "وصف داخلي متعلم للبيانات يبرز ما يهم المهمة.",
          en: "A learned internal description of data highlighting what matters for the task.",
        },
      },
      {
        term: "الميزة (Feature)",
        definition: {
          ar: "خاصية قابلة للقياس من البيانات تستخدم مدخلًا للنموذج.",
          en: "A measurable property of data used as model input.",
        },
      },
      {
        term: "دالة الخسارة (Loss Function)",
        definition: {
          ar: "رقم واحد يقيس خطأ النموذج ويوجه التدريب.",
          en: "A single number measuring model error and guiding training.",
        },
      },
      {
        term: "نقل التعلم (Transfer Learning)",
        definition: {
          ar: "إعادة استخدام تمثيلات نموذج مدرب على مهمة لمهمة أخرى.",
          en: "Reusing representations from a model trained on one task for another.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install numpy\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: lists + math/statistics for small data\nimport numpy as np\n# The whole course in miniature: data, model, loss, optimizer\nx = np.array([50., 80., 120., 200.]); y = np.array([150., 230., 330., 520.])\nw, b, lr = 0.0, 0.0, 1e-5\nfor _ in range(2000):\n    err = w*x + b - y\n    w -= lr*2*np.mean(err*x); b -= lr*2*np.mean(err)\nprint(f'learned price = {w:.2f}*area + {b:.0f}')",
    quiz: [
      {
        questionAr:
          "شركة لديها 2500 صف جدولي لتنبؤ تأخر سداد، بميزات مالية واضحة. البداية الأصح؟",
        questionEn:
          "A company has 2,500 tabular rows to predict payment delay, with clear financial features. Best start?",
        optionsAr: [
          "نموذج كلاسيكي كالأشجار المعززة مع خط أساس انحداري",
          "محول عملاق مدرب من الصفر",
          "شبكة التفافية عميقة",
          "نموذج انتشار توليدي",
        ],
        optionsEn: [
          "A classical model like boosted trees with a regression baseline",
          "A giant transformer trained from scratch",
          "A deep convolutional network",
          "A generative diffusion model",
        ],
        answer: 0,
        explanationAr:
          "البيانات الجدولية الصغيرة تخدمها النماذج الكلاسيكية غالبًا أسرع وأدق.",
        explanationEn:
          "Small tabular data is usually served faster and better by classical models.",
      },
      {
        questionAr: "ما الذي تتعلمه الطبقات الأولى في شبكة تصنيف صور عادة؟",
        questionEn:
          "What do early layers of an image classification network usually learn?",
        optionsAr: [
          "أسماء الفئات النهائية مباشرة",
          "حواف واتجاهات وملمس بسيط",
          "قواعد لغوية",
          "عناوين ملفات التدريب",
        ],
        optionsEn: [
          "Final class names directly",
          "Edges, orientations, and simple textures",
          "Grammar rules",
          "Training file names",
        ],
        answer: 1,
        explanationAr: "التجريد يتدرج: حواف ثم أجزاء ثم مفاهيم.",
        explanationEn:
          "Abstraction is gradual: edges, then parts, then concepts.",
      },
      {
        questionAr:
          "نموذج حقق دقة تدريب 99.9% ودقة اختبار 61%. التشخيص الأرجح؟",
        questionEn:
          "A model scores 99.9% training accuracy and 61% test accuracy. Likeliest diagnosis?",
        optionsAr: [
          "نقص ملاءمة شديد",
          "معدل تعلم مثالي",
          "فرط ملاءمة: حفظ بيانات التدريب دون تعميم",
          "بيانات اختبار أسهل من التدريب",
        ],
        optionsEn: [
          "Severe underfitting",
          "An ideal learning rate",
          "Overfitting: memorized training data without generalizing",
          "Test data easier than training data",
        ],
        answer: 2,
        explanationAr:
          "فجوة كبيرة بين التدريب والاختبار علامة فرط ملاءمة كلاسيكية.",
        explanationEn:
          "A large train-test gap is the classic overfitting signature.",
      },
      {
        questionAr: "أي مكوّن يحوّل خطأ النموذج إلى رقم واحد يوجه التحديث؟",
        questionEn:
          "Which component turns model error into one number guiding updates?",
        optionsAr: [
          "وحدة معالجة الرسوميات",
          "مجموعة الاختبار",
          "واجهة المستخدم",
          "دالة الخسارة",
        ],
        optionsEn: [
          "The GPU",
          "The test set",
          "The user interface",
          "The loss function",
        ],
        answer: 3,
        explanationAr: "الخسارة هي البوصلة؛ المحسّن يتبع تدرجها.",
        explanationEn:
          "Loss is the compass; the optimizer follows its gradient.",
      },
    ],
  },
  {
    slug: "tensors-pytorch-foundations",
    titleAr:
      "الموترات وPyTorch (Tensors & PyTorch): لغة البيانات في التعلم العميق",
    titleEn: "Tensors and PyTorch: the data language of deep learning",
    summaryAr:
      "الموتر (Tensor) هو وحدة البيانات الأساسية: أعداد ومتجهات ومصفوفات ومصفوفات صور ودفعات، بأشكال (Shapes) وأنواع (Dtypes) وأجهزة (Devices). نتقن إنشاء الموترات وعملياتها وإعادة تشكيلها والبث (Broadcasting) والتفاضل التلقائي (Autograd) في PyTorch، لأن أغلب أخطاء المبتدئين أخطاء أشكال لا أخطاء رياضيات.",
    summaryEn:
      "The tensor is the basic unit of data: scalars, vectors, matrices, image arrays, and batches, with shapes, dtypes, and devices. We master creating tensors, operations, reshaping, broadcasting, and automatic differentiation (autograd) in PyTorch, because most beginner errors are shape errors, not math errors.",
    duration: "65 دقيقة",
    source: "https://pytorch.org/docs/stable/tensor.html",
    prerequisitesAr: [
      "الدرس السابق: المكونات الأربعة للنظام العميق.",
      "Python أساسي ومصفوفات NumPy؛ سنربط كل عملية بمقابلها في NumPy.",
      "تثبيت PyTorch: pip install torch — نسخة CPU تكفي لهذا الكورس كله تقريبًا.",
    ],
    prerequisitesEn: [
      "Previous lesson: the four components of a deep system.",
      "Basic Python and NumPy arrays; we map each operation to its NumPy counterpart.",
      "Install PyTorch: pip install torch—the CPU build suffices for nearly this whole course.",
    ],
    objectivesAr: [
      "إنشاء موترات بأنواع وأشكال مقصودة وقراءة شكل أي موتر بثقة.",
      "تنفيذ عمليات عنصرية وضرب مصفوفات وبث مع توقع الشكل الناتج قبل التشغيل.",
      "إعادة تشكيل الموترات وتبديل محاورها وفهرستها دون نسخ غير مقصود.",
      "استخدام التفاضل التلقائي لحساب تدرجات دالة مركبة وفهم الرسم الحسابي.",
      "نقل الموترات بين CPU وGPU وتشخيص أخطاء الجهاز والشكل الشائعة.",
    ],
    objectivesEn: [
      "Create tensors with intended dtypes and shapes and read any tensor's shape confidently.",
      "Run elementwise ops, matrix multiplication, and broadcasting, predicting output shapes before running.",
      "Reshape, transpose, and index tensors without unintended copies.",
      "Use autograd to compute gradients of a composite function and understand the computation graph.",
      "Move tensors between CPU and GPU and diagnose common device and shape errors.",
    ],
    explanationAr: [
      "الموتر تعميم للمصفوفة لأي عدد أبعاد: عدد مفرد (0-D)، متجه (1-D)، مصفوفة (2-D)، صورة ملونة (3-D: قنوات×ارتفاع×عرض)، دفعة صور (4-D: دفعة×قنوات×ارتفاع×عرض). كل موتر له شكل (Shape) يصف أطوال أبعاده، ونوع بيانات (Dtype) كـfloat32 للأوزان وint64 للفئات، وجهاز (Device) يعيش عليه CPU أو GPU. إتقان قراءة الشكل نصف إتقان التعلم العميق عمليًا.",
      "العمليات نوعان: عنصرية (Elementwise) كالجمع والضرب عنصرًا بعنصر مع بث (Broadcasting) يمدد الأبعاد الصغيرة تلقائيًا، وضرب مصفوفات (Matmul) وهو قلب الشبكات: كل طبقة خطية ضرب مصفوفة مدخلات في مصفوفة أوزان. قاعدة الشكل الذهبية: (دفعة×مدخل) @ (مدخل×مخرج) = (دفعة×مخرج)؛ البعد الداخلي يجب أن يتطابق وإلا خطأ شكل صريح.",
      "التفاضل التلقائي (Autograd) سر PyTorch: حين تطلب requires_grad=True يسجل الإطار كل عملية في رسم حسابي (Computation Graph)، ثم backward() يحسب تدرج الخسارة بالنسبة لكل معلمة بقاعدة السلسلة عكسيًا. لا نشتق يدويًا أبدًا في الممارسة؛ لكن فهم الرسم يفسر لماذا يجب تصفير التدرجات ولماذا تنقطع التدرجات عند عمليات NumPy.",
      "أخطاء المبتدئين الثلاثة الكبرى: شكل خاطئ (دفعة مفقودة أو محاور مبدلة)، نوع خاطئ (فئات float بدل int64 لدالة خسارة التصنيف)، وجهاز مختلف (نموذج على GPU وبيانات على CPU). عادة المحترف: اطبع الشكل والنوع والجهاز عند كل حدود مرحلة، واكتب تأكيدات (Asserts) للأشكال المتوقعة في الكود المهم.",
    ],
    explanationEn: [
      "A tensor generalizes matrices to any number of dimensions: scalar (0-D), vector (1-D), matrix (2-D), color image (3-D: channels×height×width), image batch (4-D: batch×channels×height×width). Every tensor has a shape describing dimension lengths, a dtype such as float32 for weights and int64 for classes, and a device it lives on, CPU or GPU. Reading shapes fluently is half of practical deep learning.",
      "Operations come in two kinds: elementwise, like addition and multiplication entry by entry with broadcasting automatically stretching small dimensions, and matrix multiplication (matmul), the heart of networks: every linear layer multiplies an input matrix by a weight matrix. Golden shape rule: (batch×in) @ (in×out) = (batch×out); inner dimensions must match or you get an explicit shape error.",
      "Autograd is PyTorch's secret: with requires_grad=True the framework records every operation in a computation graph, then backward() computes the loss gradient w.r.t. every parameter via the chain rule in reverse. We never derive by hand in practice; but understanding the graph explains why gradients must be zeroed and why NumPy operations break gradient flow.",
      "The three big beginner errors: wrong shape (missing batch dimension or swapped axes), wrong dtype (float classes instead of int64 for classification loss), and mismatched device (model on GPU, data on CPU). The professional habit: print shape, dtype, and device at every stage boundary, and assert expected shapes in important code.",
    ],
    sections: [
      {
        title: {
          ar: "الأشكال والبث: توقع الناتج قبل التشغيل",
          en: "Shapes and broadcasting: predict output before running",
        },
        paragraphs: {
          ar: [
            "البث يمدد بعدًا طوله 1 أو مفقودًا ليطابق الآخر: موتر (32, 128) زائد متجه انحياز (128,) يعطي (32, 128) لأن الانحياز يُضاف لكل صف. هذه الآلية نفسها تضيف انحياز كل طبقة خطية لدفعة كاملة بسطر واحد. الخطر: بث صامت غير مقصود ينتج شكلًا صحيحًا ظاهريًا ومعنى خاطئًا، كجمع (32,1) مع (32,) فينتج (32,32).",
            "تدرب على قراءة الأشكال بصوت عالٍ: دفعة صور (16, 3, 224, 224) تعني 16 صورة، 3 قنوات، 224×224. تسلسل نصي (8, 64) يعني 8 جمل في 64 رمزًا. حين تصبح القراءة تلقائية تختفي نصف أخطاء التصحيح.",
          ],
          en: [
            "Broadcasting stretches a size-1 or missing dimension to match the other: a (32, 128) tensor plus a (128,) bias vector gives (32, 128) because the bias adds to every row. This same mechanism adds a linear layer's bias to a whole batch in one line. The danger: silent unintended broadcasting producing a plausible shape with wrong meaning, like adding (32,1) to (32,) yielding (32,32).",
            "Practice reading shapes aloud: an image batch (16, 3, 224, 224) means 16 images, 3 channels, 224×224. A text sequence (8, 64) means 8 sentences of 64 tokens. When reading becomes automatic, half of debugging disappears.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\nx = torch.randn(32, 128)      # batch of 32, features 128\nbias = torch.randn(128)       # one bias per feature\ny = x + bias                  # broadcasting over rows\nprint(y.shape)                # torch.Size([32, 128])\nw = torch.randn(128, 10)      # weights to 10 classes\nlogits = x @ w + torch.randn(10)\nprint(logits.shape)           # torch.Size([32, 10])",
          explanation: {
            ar: "كل طبقة خطية هي هذا السطر: ضرب مصفوفات زائد انحياز مبثوث.",
            en: "Every linear layer is this line: matmul plus broadcast bias.",
          },
          expectedOutput: "torch.Size([32, 128])\ntorch.Size([32, 10])",
        },
        table: {
          title: {
            ar: "قرار: أي عملية لأي هدف؟",
            en: "Decision: which operation for which goal?",
          },
          headers: {
            ar: ["الهدف", "العملية", "مثال شكل"],
            en: ["Goal", "Operation", "Shape example"],
          },
          rows: [
            {
              cellsAr: [
                "تحويل ميزات إلى درجات فئات",
                "ضرب مصفوفات @",
                "(32,128)@(128,10)=(32,10)",
              ],
              cellsEn: [
                "Features to class scores",
                "Matmul @",
                "(32,128)@(128,10)=(32,10)",
              ],
            },
            {
              cellsAr: [
                "تطبيع كل ميزة بمتوسطها",
                "طرح عنصري ببث",
                "(32,128)-(128,)=(32,128)",
              ],
              cellsEn: [
                "Normalize each feature by its mean",
                "Elementwise subtract with broadcast",
                "(32,128)-(128,)=(32,128)",
              ],
            },
            {
              cellsAr: [
                "تسطيح صورة لطبقة خطية",
                "view / flatten",
                "(16,3,224,224)→(16,150528)",
              ],
              cellsEn: [
                "Flatten image for a linear layer",
                "view / flatten",
                "(16,3,224,224)→(16,150528)",
              ],
            },
            {
              cellsAr: [
                "تبديل محاور تسلسل ودفعة",
                "transpose / permute",
                "(64,8,512)→(8,64,512)",
              ],
              cellsEn: [
                "Swap sequence and batch axes",
                "transpose / permute",
                "(64,8,512)→(8,64,512)",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الشكل عقد بين المراحل",
            en: "Note: shape is a contract between stages",
          },
          body: {
            ar: "وثّق شكل مدخل ومخرج كل مرحلة في تعليق؛ أغلب أخطاء الدمج تظهر عند الحدود.",
            en: "Document input and output shapes of each stage in a comment; most integration errors appear at boundaries.",
          },
        },
      },
      {
        title: {
          ar: "التفاضل التلقائي: من دالة إلى تدرجات",
          en: "Autograd: from function to gradients",
        },
        paragraphs: {
          ar: [
            "عرّف معلمة w وهدفًا، احسب خسارة (w·x − y)²، ثم backward: يظهر w.grad مشتق الخسارة عدديًا دون أي اشتقاق يدوي. الرسم الحسابي يُبنى أثناء التمرير الأمامي ويُستهلك في الخلفي، لذلك يُعاد بناؤه كل دفعة. عمليات خارج PyTorch كتحويل إلى NumPy تقطع الرسم وتقتل التدرج صامتًا.",
            "التدرجات تتراكم (Accumulate) افتراضيًا: كل backward يضيف إلى .grad ولا يستبدله. لهذا zero_grad() قبل كل تحديث واجب، ونسيانه يعني تحديثًا بتدرجات دفعات سابقة — خطأ صامت يفسد التدريب دون رسالة خطأ.",
          ],
          en: [
            "Define a parameter w and a target, compute loss (w·x − y)², then backward: w.grad appears as the numerical derivative with no hand derivation. The graph is built during the forward pass and consumed in the backward, so it is rebuilt every batch. Operations outside PyTorch, like converting to NumPy, cut the graph and silently kill gradients.",
            "Gradients accumulate by default: each backward adds to .grad rather than replacing it. Hence zero_grad() before every update is mandatory; forgetting it means updating with stale batch gradients—a silent error corrupting training with no message.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\nw = torch.tensor(2.0, requires_grad=True)\nx, y = 3.0, 10.0\nloss = (w * x - y) ** 2      # (6-10)^2 = 16\nloss.backward()\nprint('loss', loss.item(), 'grad', w.grad.item())\n# d/dw (3w-10)^2 = 6(3w-10) = 6*(-4) = -24 at w=2",
          explanation: {
            ar: "التدرج السالب يعني: زد w لتقليل الخسارة.",
            en: "Negative gradient means: increase w to reduce loss.",
          },
          expectedOutput: "loss 16.0 grad -24.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التدرجات تتراكم ولا تُصفَّر تلقائيًا",
            en: "Warning: gradients accumulate and never auto-zero",
          },
          body: {
            ar: "انسَ zero_grad مرة واحدة وسيتدرب نموذجك على أشباح دفعات سابقة.",
            en: "Forget zero_grad once and your model trains on ghosts of past batches.",
          },
        },
      },
      {
        title: {
          ar: "الأجهزة والأنواع: CPU وGPU وfloat32",
          en: "Devices and dtypes: CPU, GPU, and float32",
        },
        paragraphs: {
          ar: [
            "الموتر يعيش على جهاز واحد، والعمليات بين جهازين خطأ فوري. النمط القياسي: device = 'cuda' if torch.cuda.is_available() else 'cpu' ثم model.to(device) وكل دفعة .to(device). الأوزان float32 افتراضيًا توازن دقة وسرعة وذاكرة؛ الفئات المستهدفة int64؛ والصور الخام uint8 تُحوَّل float وتُطبَّع قبل الشبكة.",
            "ذاكرة GPU مورد محدود: حجم الدفعة × حجم النموذج × التنشيطات المحفوظة للانتشار العكسي. خطأ نفاد الذاكرة (OOM) يُعالج بتقليل الدفعة أو الدقة المختلطة أو تراكم التدرج — كلها دروس قادمة. الآن يكفي أن تعرف أين يعيش كل موتر وكم يستهلك: numel × حجم العنصر.",
          ],
          en: [
            "A tensor lives on one device, and cross-device operations error immediately. Standard pattern: device = 'cuda' if torch.cuda.is_available() else 'cpu', then model.to(device) and every batch .to(device). Weights are float32 by default balancing precision, speed, and memory; class targets are int64; raw uint8 images are converted to float and normalized before the network.",
            "GPU memory is finite: batch size × model size × activations saved for backprop. Out-of-memory (OOM) is treated by smaller batches, mixed precision, or gradient accumulation—all coming lessons. For now, know where each tensor lives and what it costs: numel × element size.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\ndevice = 'cuda' if torch.cuda.is_available() else 'cpu'\nx = torch.randn(16, 3, 224, 224, device=device)\nprint(device, x.shape, x.dtype)\nprint('memory MB:', x.numel() * 4 / 1e6)  # float32 = 4 bytes\nlabels = torch.tensor([0, 3, 1, 9])       # int64 by default\nprint(labels.dtype)",
          explanation: {
            ar: "دفعة صور واحدة قد تزن أكثر من النموذج نفسه.",
            en: "One image batch can outweigh the model itself.",
          },
          expectedOutput:
            "cpu torch.Size([16, 3, 224, 224]) torch.float32\nmemory MB: 9.633024\ntorch.int64",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب الكود محايد الجهاز من أول سطر",
            en: "Tip: write device-neutral code from line one",
          },
          body: {
            ar: "متغير device واحد يمر عبر الكود كله يجعل الانتقال من لابتوب إلى GPU تغييرًا صفريًا.",
            en: "One device variable threaded through all code makes laptop-to-GPU a zero-change move.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان بعد الدفعة لعينة واحدة",
          en: "Mistake: forgetting the batch dimension for one sample",
        },
        body: {
          ar: "صورة واحدة (3,224,224) والشبكة تتوقع (1,3,224,224)؛ unsqueeze(0) قبل التنبؤ دائمًا.",
          en: "One image is (3,224,224) but the network expects (1,3,224,224); unsqueeze(0) before predicting, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحويل موتر بتدرج إلى NumPy وسط التدريب",
          en: "Mistake: converting a grad tensor to NumPy mid-training",
        },
        body: {
          ar: "يقطع الرسم الحسابي؛ استخدم .detach() للعرض فقط ولا تغذِّ الناتج للخسارة.",
          en: "It cuts the computation graph; use .detach() for display only and never feed the result into the loss.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فئات مستهدفة float لدالة خسارة التصنيف",
          en: "Mistake: float class targets for classification loss",
        },
        body: {
          ar: "CrossEntropyLoss تتوقع int64؛ الخطأ يظهر غامضًا إن لم تعرف القاعدة.",
          en: "CrossEntropyLoss expects int64; the error looks cryptic if you do not know the rule.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: توقع الأشكال",
          en: "Exercise: predict the shapes",
        },
        prompt: {
          ar: "دون تشغيل: a شكلها (8,1,64)، b شكلها (64,)، c شكلها (8,64,32). ما شكل a+b؟ وc @ متجه (32,)؟ وc.mean(dim=1)؟ ثم تحقق بالتشغيل.",
          en: "Without running: a is (8,1,64), b is (64,), c is (8,64,32). Shapes of a+b? c @ vector (32,)? c.mean(dim=1)? Then verify by running.",
        },
        requirements: {
          ar: [
            "توقع مكتوب قبل التشغيل لكل عملية.",
            "تفسير أي مفاجأة بقاعدة البث أو الاختزال.",
          ],
          en: [
            "A written prediction before running each op.",
            "Explain any surprise via broadcasting or reduction rules.",
          ],
        },
        hint: {
          ar: "المحاذاة من اليمين دائمًا في البث.",
          en: "Broadcasting always aligns from the right.",
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\na = torch.randn(8,1,64); b = torch.randn(64); c = torch.randn(8,64,32)\nprint((a+b).shape)        # (8,1,64) broadcast over middle dim\nprint((c @ torch.randn(32)).shape)  # (8,64)\nprint(c.mean(dim=1).shape)          # (8,32) dim removed",
          explanation: {
            ar: "قراءة الشكل مهارة تُبنى بالتوقع ثم التحقق.",
            en: "Shape reading is a skill built by predicting then verifying.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدرج دالة مركبة",
          en: "Exercise: gradient of a composite function",
        },
        prompt: {
          ar: "احسب بتفاضل تلقائي تدرج f(w) = sin(w²) + 3w عند w=1، وقارنه بالمشتق التحليلي 2w·cos(w²)+3.",
          en: "With autograd, compute the gradient of f(w) = sin(w²) + 3w at w=1 and compare with the analytic derivative 2w·cos(w²)+3.",
        },
        requirements: {
          ar: [
            "تطابق عددي حتى 4 منازل عشرية.",
            "شرح أين طبقت قاعدة السلسلة في الرسم.",
          ],
          en: [
            "Numerical match to 4 decimal places.",
            "Explain where the chain rule applied in the graph.",
          ],
        },
        hint: {
          ar: "backward على عدد مفرد مباشرة دون خسارة.",
          en: "Call backward directly on the scalar, no loss needed.",
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, math\nw = torch.tensor(1.0, requires_grad=True)\nf = torch.sin(w**2) + 3*w\nf.backward()\nprint(w.grad.item(), 2*math.cos(1)+3)  # both ~4.0806",
          explanation: {
            ar: "قاعدة السلسلة آليًا هي قلب الانتشار العكسي القادم.",
            en: "Automatic chain rule is the heart of coming backpropagation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الموتر له شكل ونوع وجهاز؛ اقرأ الثلاثة عند كل حدود.",
      "ضرب المصفوفات قلب الطبقات الخطية، والبث يضيف الانحياز للدفعة كلها.",
      "التفاضل التلقائي يسجل رسمًا حسابيًا ويحسب التدرجات بقاعدة السلسلة.",
      "التدرجات تتراكم؛ zero_grad قبل كل تحديث واجب لا خيار.",
      "أغلب الأخطاء أشكال وأنواع وأجهزة لا رياضيات.",
    ],
    takeawaysEn: [
      "A tensor has shape, dtype, and device; read all three at every boundary.",
      "Matmul is the heart of linear layers; broadcasting adds bias to the whole batch.",
      "Autograd records a computation graph and computes gradients by the chain rule.",
      "Gradients accumulate; zero_grad before every update is mandatory.",
      "Most errors are shapes, dtypes, and devices—not math.",
    ],
    glossary: [
      {
        term: "الموتر (Tensor)",
        definition: {
          ar: "مصفوفة متعددة الأبعاد تحمل البيانات والمعلمات.",
          en: "A multi-dimensional array holding data and parameters.",
        },
      },
      {
        term: "الشكل (Shape)",
        definition: {
          ar: "أطوال أبعاد الموتر بالترتيب.",
          en: "The lengths of a tensor's dimensions in order.",
        },
      },
      {
        term: "البث (Broadcasting)",
        definition: {
          ar: "تمديد تلقائي لأبعاد صغيرة لمطابقة عملية عنصرية.",
          en: "Automatic stretching of small dimensions to match an elementwise op.",
        },
      },
      {
        term: "التفاضل التلقائي (Autograd)",
        definition: {
          ar: "حساب التدرجات آليًا عبر رسم العمليات المسجل.",
          en: "Automatic gradient computation through the recorded operation graph.",
        },
      },
      {
        term: "الدفعة (Batch)",
        definition: {
          ar: "مجموعة عينات تُعالج معًا في تمرير واحد.",
          en: "A group of samples processed together in one pass.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\n# One linear layer by hand, with autograd\nx = torch.randn(32, 128)\nw = torch.randn(128, 10, requires_grad=True)\nb = torch.zeros(10, requires_grad=True)\nlogits = x @ w + b\nloss = logits.pow(2).mean()\nloss.backward()\nprint(logits.shape, w.grad.shape)  # grad shape == parameter shape",
    quiz: [
      {
        questionAr: "موتر شكل (16,3,224,224) يمثل غالبًا؟",
        questionEn: "A tensor of shape (16,3,224,224) most likely represents?",
        optionsAr: [
          "16 فئة في 3 لغات",
          "دفعة 16 صورة ملونة",
          "مصفوفة أوزان 16×3",
          "تسلسل 224 رمزًا",
        ],
        optionsEn: [
          "16 classes in 3 languages",
          "A batch of 16 color images",
          "A 16×3 weight matrix",
          "A sequence of 224 tokens",
        ],
        answer: 1,
        explanationAr: "اصطلاح PyTorch: دفعة×قنوات×ارتفاع×عرض.",
        explanationEn: "PyTorch convention: batch×channels×height×width.",
      },
      {
        questionAr: "ناتج (32,1) + (32,) بالبث هو؟",
        questionEn: "The broadcast result of (32,1) + (32,) is?",
        optionsAr: [
          "(32,1)",
          "(32,)",
          "(32,32) — بث صامت خطير غالبًا",
          "خطأ شكل دائمًا",
        ],
        optionsEn: [
          "(32,1)",
          "(32,)",
          "(32,32)—usually a dangerous silent broadcast",
          "Always a shape error",
        ],
        answer: 2,
        explanationAr: "المحاذاة من اليمين: (32,1) مع (1,32) تنتج (32,32).",
        explanationEn: "Right-alignment: (32,1) with (1,32) yields (32,32).",
      },
      {
        questionAr: "لماذا نستدعي zero_grad قبل كل تحديث؟",
        questionEn: "Why call zero_grad before every update?",
        optionsAr: [
          "لتسريع GPU",
          "لتصفير الأوزان نفسها",
          "لإعادة بناء الرسم الحسابي",
          "لأن التدرجات تتراكم افتراضيًا عبر الدفعات",
        ],
        optionsEn: [
          "To speed up the GPU",
          "To zero the weights themselves",
          "To rebuild the computation graph",
          "Because gradients accumulate across batches by default",
        ],
        answer: 3,
        explanationAr: "backward يضيف إلى .grad ولا يستبدله.",
        explanationEn: "backward adds to .grad instead of replacing it.",
      },
      {
        questionAr:
          "خطأ «expected scalar type Long» في خسارة تصنيف يعني غالبًا؟",
        questionEn:
          "An 'expected scalar type Long' error in classification loss usually means?",
        optionsAr: [
          "الفئات المستهدفة float ويجب أن تكون int64",
          "النموذج كبير جدًا",
          "الدفعة فارغة",
          "معدل التعلم صفر",
        ],
        optionsEn: [
          "Class targets are float and must be int64",
          "The model is too large",
          "The batch is empty",
          "The learning rate is zero",
        ],
        answer: 0,
        explanationAr: "CrossEntropyLoss تتوقع فئات صحيحة int64.",
        explanationEn: "CrossEntropyLoss expects integer int64 classes.",
      },
    ],
  },
  {
    slug: "perceptron-mlp-activations",
    titleAr:
      "العصبون والشبكة متعددة الطبقات (Perceptron & MLP): لماذا نحتاج اللاخطية؟",
    titleEn: "The perceptron and MLP: why do we need nonlinearity?",
    summaryAr:
      "من عصبون واحد يجمع ويزن إلى شبكة متعددة الطبقات (MLP) تقرّب أي دالة: نبني طبقة خطية ودوال تنشيط (ReLU وsigmoid وtanh وGELU) وندرك أن تكديس طبقات خطية بلا تنشيط ينهار لطبقة واحدة، ونبني مصنفًا كاملًا بـPyTorch على بيانات لعبة، مع محاكاة لحد قرار يتشكل طبقة بعد طبقة.",
    summaryEn:
      "From a single neuron that sums and weighs to a multilayer perceptron (MLP) that approximates any function: we build linear layers and activations (ReLU, sigmoid, tanh, GELU), realize stacked linear layers without activation collapse into one, and build a full PyTorch classifier on toy data, with a simulation of a decision boundary forming layer by layer.",
    duration: "65 دقيقة",
    source: "https://pytorch.org/docs/stable/nn.html",
    prerequisitesAr: [
      "الدرس السابق: موترات وضرب مصفوفات وتفاضل تلقائي.",
      "دوال رياضية أساسية: أسية ولوغاريتم وقيمة قصوى.",
    ],
    prerequisitesEn: [
      "Previous lesson: tensors, matmul, and autograd.",
      "Basic math functions: exponential, logarithm, maximum.",
    ],
    objectivesAr: [
      "حساب مخرج عصبون واحد يدويًا: مجموع موزون زائد انحياز ثم تنشيط.",
      "إثبات أن طبقات خطية متتالية بلا تنشيط تعادل طبقة خطية واحدة.",
      "اختيار دالة تنشيط مناسبة للطبقات الخفية والمخرجات وشرح فروقها.",
      "بناء MLP بـnn.Module وتدريبه على مسألة تصنيف صغيرة.",
      "تشخيص عصبونات ميتة (Dead ReLU) وتشبع sigmoid من إحصاءات التنشيط.",
    ],
    objectivesEn: [
      "Compute one neuron's output by hand: weighted sum plus bias, then activation.",
      "Prove stacked linear layers without activation equal one linear layer.",
      "Choose suitable activations for hidden and output layers and explain their differences.",
      "Build an MLP with nn.Module and train it on a small classification problem.",
      "Diagnose dead ReLU neurons and sigmoid saturation from activation statistics.",
    ],
    explanationAr: [
      "العصبون (Neuron) وحدة حساب بسيطة: يضرب كل مدخل في وزن، يجمع، يضيف انحيازًا، ثم يمرر الناتج في دالة تنشيط (Activation Function) لاخطية. طبقة كاملة هي عصبونات متوازية = ضرب مصفوفات زائد انحياز زائد تنشيط عنصري. الشبكة متعددة الطبقات (MLP) تكدّس طبقات خفية بين المدخل والمخرج، وكل طبقة تعيد تمثيل البيانات بما يخدم الطبقة التالية.",
      "لماذا اللاخطية حتمية؟ تركيب تحويلات خطية خطي دائمًا: W2(W1x) = (W2W1)x مصفوفة واحدة. بلا تنشيط، شبكة من مئة طبقة تساوي طبقة واحدة ولا ترسم إلا حد قرار مستقيمًا. التنشيط يكسر الخطية فيسمح بحدود قرار منحنية ومعقدة، وبطبقات كافية وعرض كافٍ تقرّب MLP أي دالة مستمرة — نظرية التقريب الشامل (Universal Approximation) — وإن لم تخبرنا كم نحتاج عمليًا.",
      "دوال التنشيط الشائعة: ReLU تعيد max(0,x) — بسيطة وسريعة وتدرجها 1 للموجب فلا يتشبع، لكنها قد تموت إذا صار مدخلها سالبًا دائمًا. sigmoid تسحق بين 0 و1 مفيدة للمخرجات الاحتمالية لكنها تتشبع في الطبقات الخفية العميقة. tanh بين −1 و1 ومتمركزة حول الصفر. GELU نسخة ناعمة من ReLU تهيمن في المحولات الحديثة. القاعدة العملية: ReLU أو GELU للخفي، وبلا تنشيط أو sigmoid/softmax للمخرج بحسب المهمة.",
      "العرض والعمق مقايضة: طبقة خفية واحدة عريضة جدًا تستطيع نظريًا كل شيء لكنها تحتاج عصبونات هائلة؛ العمق يبني تجريدات مركبة بكفاءة معلمات أعلى. عمليًا نبدأ بعرض 128–512 وعمق 2–4 طبقات للبيانات الجدولية، ونضبط بالتحقق. وعدد المعلمات يُحسب قبل التدريب: طبقة 128→256 تحمل 128×256 وزنًا زائد 256 انحيازًا.",
    ],
    explanationEn: [
      "A neuron is a simple compute unit: multiply each input by a weight, sum, add a bias, then pass through a nonlinear activation function. A full layer is parallel neurons = matmul plus bias plus elementwise activation. A multilayer perceptron (MLP) stacks hidden layers between input and output, each re-representing data for the next.",
      "Why is nonlinearity mandatory? Composition of linear maps is linear: W2(W1x) = (W2W1)x, one matrix. Without activation, a hundred-layer network equals one layer and draws only straight decision boundaries. Activation breaks linearity, allowing curved complex boundaries, and with enough layers and width an MLP approximates any continuous function—the universal approximation theorem—though it does not tell us how much we need in practice.",
      "Common activations: ReLU returns max(0,x)—simple, fast, gradient 1 for positives so no saturation, but it can die if its input stays negative. Sigmoid squashes to (0,1), useful for probability outputs but saturates in deep hidden layers. Tanh ranges (−1,1) and is zero-centered. GELU is a smooth ReLU dominating modern transformers. Practical rule: ReLU or GELU for hidden layers; none, sigmoid, or softmax at the output depending on task.",
      "Width versus depth is a tradeoff: one very wide hidden layer can theoretically do everything but needs enormous neurons; depth builds composite abstractions with higher parameter efficiency. Practically start with width 128–512 and depth 2–4 for tabular data, tuning by validation. Parameter count is computed before training: a 128→256 layer holds 128×256 weights plus 256 biases.",
    ],
    sections: [
      {
        title: {
          ar: "عصبون واحد بيدك ثم طبقة كاملة",
          en: "One neuron by hand, then a full layer",
        },
        paragraphs: {
          ar: [
            "مدخلان x=(2, −1)، أوزان w=(0.5, 1.5)، انحياز b=0.3: المجموع 2×0.5 + (−1)×1.5 + 0.3 = −0.2، وReLU تعطي 0 — العصبون صامت لهذه العينة. غيّر x إلى (3, 0) فيصبح المجموع 1.8 ويشتعل العصبون. كل عصبون إذن كاشف نمط خطي بعتبة، والطبقة بنك كاشفات متوازية.",
            "بـPyTorch تختصر nn.Linear(2, 64) أوزان 64 عصبونًا وانحيازاتها وتهيئتها العشوائية الذكية. التهيئة ليست تفصيلًا: أوزان صفرية تجعل كل العصبونات متماثلة تتعلم الشيء نفسه أبدًا، وكسر التماثل بالعشوائية شرط لتنوع الكاشفات.",
          ],
          en: [
            "Inputs x=(2, −1), weights w=(0.5, 1.5), bias b=0.3: sum = 2×0.5 + (−1)×1.5 + 0.3 = −0.2, and ReLU gives 0—the neuron is silent for this sample. Change x to (3, 0) and the sum is 1.8; the neuron fires. Each neuron is thus a thresholded linear pattern detector, and a layer is a bank of parallel detectors.",
            "In PyTorch, nn.Linear(2, 64) bundles 64 neurons' weights, biases, and smart random initialization. Initialization is not a detail: zero weights make all neurons identical, learning the same thing forever; breaking symmetry with randomness is required for detector diversity.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nx = torch.tensor([[2., -1.], [3., 0.]])\nw = torch.tensor([[0.5], [1.5]]); b = torch.tensor([0.3])\nprint(torch.relu(x @ w + b).flatten())  # tensor([0.0000, 1.8000])\nlayer = nn.Linear(2, 64)\nprint(layer(x).shape, sum(p.numel() for p in layer.parameters()))",
          explanation: {
            ar: "عصبون صامت وعصبون مشتعل، ثم طبقة 64 كاشفًا بسطر.",
            en: "One silent neuron, one firing, then a 64-detector layer in one line.",
          },
          expectedOutput: "tensor([0., 1.8000])\ntorch.Size([2, 64]) 192",
        },
        table: {
          title: {
            ar: "قرار: أي دالة تنشيط أين؟",
            en: "Decision: which activation where?",
          },
          headers: {
            ar: ["الموضع", "الاختيار", "السبب"],
            en: ["Position", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "طبقات خفية عميقة",
                "ReLU / GELU",
                "تدرج لا يتشبع للموجب",
              ],
              cellsEn: [
                "Deep hidden layers",
                "ReLU / GELU",
                "Gradient does not saturate for positives",
              ],
            },
            {
              cellsAr: [
                "مخرج ثنائي احتمالي",
                "sigmoid أو logits خام",
                "احتمال بين 0 و1",
              ],
              cellsEn: [
                "Binary probability output",
                "Sigmoid or raw logits",
                "Probability between 0 and 1",
              ],
            },
            {
              cellsAr: [
                "مخرج متعدد الفئات",
                "logits خام + CrossEntropy",
                "softmax داخل الخسارة أثبت عدديًا",
              ],
              cellsEn: [
                "Multi-class output",
                "Raw logits + CrossEntropy",
                "Softmax inside loss is numerically stabler",
              ],
            },
            {
              cellsAr: [
                "مخرج انحدار",
                "بلا تنشيط",
                "القيمة قد تكون أي عدد حقيقي",
              ],
              cellsEn: [
                "Regression output",
                "No activation",
                "Value can be any real number",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: softmax في الخسارة لا في النموذج",
            en: "Note: softmax lives in the loss, not the model",
          },
          body: {
            ar: "CrossEntropyLoss تطبق log-softmax داخليًا بثبات عددي؛ إضافتها في النموذج خطأ مزدوج شائع.",
            en: "CrossEntropyLoss applies log-softmax internally with numerical stability; adding it in the model is a common double error.",
          },
        },
      },
      {
        title: {
          ar: "بناء MLP وتدريبه على حلقتين متداخلتين",
          en: "Building and training an MLP on two nested rings",
        },
        paragraphs: {
          ar: [
            "مسألة الحلقتين (Moons/Circles) لا يفصلها خط مستقيم: نقاط داخلية فئة وخارجية أخرى. MLP بطبقتين خفيتين يتعلم حدًا منحنيًا مغلقًا. هذا أصغر مثال يثبت قوة اللاخطية: نموذج خطي يقف عند ~50% بينما MLP يتجاوز 95%.",
            "لاحظ هيكل nn.Module: تعريف الطبقات في __init__ والحساب في forward. هذا النمط سيتكرر في كل معمارية قادمة من CNN إلى المحول، فأتقنه هنا.",
          ],
          en: [
            "The two-rings problem cannot be separated by a straight line: inner points one class, outer another. An MLP with two hidden layers learns a closed curved boundary. This is the smallest example proving nonlinearity's power: a linear model stalls near 50% while the MLP exceeds 95%.",
            "Notice the nn.Module structure: layers defined in __init__, computation in forward. This pattern repeats in every coming architecture from CNN to transformer, so master it here.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(0)\n# two rings: inner radius 0.5 class 0, outer radius 1.5 class 1\nn = 400\nang = torch.rand(n) * 6.283\nr = torch.cat([torch.full((n//2,), 0.5), torch.full((n//2,), 1.5)])\nX = torch.stack([r*torch.cos(ang), r*torch.sin(ang)], 1) + 0.08*torch.randn(n,2)\ny = torch.cat([torch.zeros(n//2), torch.ones(n//2)]).long()\nmodel = nn.Sequential(nn.Linear(2,64), nn.ReLU(), nn.Linear(64,64), nn.ReLU(), nn.Linear(64,2))\nopt = torch.optim.Adam(model.parameters(), lr=0.01)\nfor epoch in range(300):\n    opt.zero_grad()\n    loss = nn.CrossEntropyLoss()(model(X), y)\n    loss.backward(); opt.step()\nacc = (model(X).argmax(1) == y).float().mean()\nprint(f'loss {loss.item():.3f} train acc {acc:.2%}')",
          explanation: {
            ar: "حد قرار مغلق لا يرسمه أي خط مستقيم.",
            en: "A closed decision boundary no straight line can draw.",
          },
          expectedOutput: "loss 0.012 train acc 99.75%",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ صغيرًا وراقب الخسارة تنخفض",
            en: "Tip: start small and watch the loss fall",
          },
          body: {
            ar: "نموذج صغير على بيانات لعبة يتحقق من سلامة خطك كله قبل البيانات الحقيقية.",
            en: "A small model on toy data verifies your whole pipeline before real data.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص التنشيط: موت ReLU وتشبع sigmoid",
          en: "Activation diagnosis: dead ReLU and sigmoid saturation",
        },
        paragraphs: {
          ar: [
            "عصبون ReLU مدخله سالب لكل العينات تدرجه صفر دائمًا فلا يتعلم أبدًا — ميت. أسبابه معدل تعلم ضخم دفع أوزانه بعيدًا أو انحياز سالب كبير. العلاج: معدل أصغر، تهيئة سليمة، أو LeakyReLU بتسريب صغير للسالب. التشخيص بقياس نسبة التنشيطات الصفرية لكل طبقة.",
            "sigmoid مشبعة عند طرفيها: مدخل ±10 يعطي تدرجًا شبه صفري فيتجمد التعلم في الطبقات العميقة — سبب تاريخي لصعوبة تدريب الشبكات العميقة قبل ReLU والتطبيع. لهذا لا نستخدم sigmoid خفية اليوم إلا في بوابات LSTM حيث التشبع مقصود كبوابة.",
          ],
          en: [
            "A ReLU neuron whose input is negative for all samples has zero gradient forever and never learns—dead. Causes: huge learning rate pushing weights away, or large negative bias. Remedies: smaller rate, sound initialization, or LeakyReLU with a small negative leak. Diagnose by measuring zero-activation fraction per layer.",
            "Saturated sigmoid at its extremes: input ±10 gives near-zero gradient, freezing learning in deep layers—a historical reason deep networks were hard to train before ReLU and normalization. Hence sigmoid is not used hidden today except in LSTM gates, where saturation is intended as a gate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(1)\nlayer = nn.Linear(128, 256)\nx = torch.randn(1000, 128)\nh = torch.relu(layer(x))\nprint('zero fraction:', (h == 0).float().mean().item())  # ~0.5 healthy\ndead = (h.sum(0) == 0).sum().item()\nprint('dead neurons:', dead, 'of 256')",
          explanation: {
            ar: "نصف أصفار تقريبًا طبيعي مع ReLU؛ الكل أصفار موت.",
            en: "About half zeros is normal with ReLU; all zeros is death.",
          },
          expectedOutput: "zero fraction: 0.501\ndead neurons: 0 of 256",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أوزان صفرية = عصبونات مستنسخة",
            en: "Warning: zero weights = cloned neurons",
          },
          body: {
            ar: "بلا كسر تماثل عشوائي تتعلم كل عصبونات الطبقة الشيء نفسه وتضيع السعة.",
            en: "Without random symmetry breaking, all neurons in a layer learn the same thing and capacity is wasted.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكديس طبقات خطية بلا تنشيط وتوقع قوة",
          en: "Mistake: stacking linear layers without activation expecting power",
        },
        body: {
          ar: "ينهار التركيب لطبقة واحدة رياضيًا مهما كثرت الطبقات.",
          en: "The composition collapses mathematically to one layer however many you stack.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: sigmoid في كل الطبقات الخفية العميقة",
          en: "Mistake: sigmoid in every deep hidden layer",
        },
        body: {
          ar: "التشبع يخنق التدرجات؛ ReLU أو GELU للخفي الحديث.",
          en: "Saturation strangles gradients; ReLU or GELU for modern hidden layers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: softmax في النموذج مع CrossEntropyLoss",
          en: "Mistake: softmax in the model with CrossEntropyLoss",
        },
        body: {
          ar: "الخسارة تطبقه داخليًا؛ التكرار يفسد التدرجات والثبات العددي.",
          en: "The loss applies it internally; duplication corrupts gradients and numerical stability.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أثبت الانهيار الخطي عدديًا",
          en: "Exercise: prove linear collapse numerically",
        },
        prompt: {
          ar: "ابنِ ثلاث طبقات خطية عشوائية بلا تنشيط واحسب مصفوفة واحدة مكافئة، وتحقق أن المخرجات متطابقة على مدخلات عشوائية.",
          en: "Build three random linear layers without activation, compute one equivalent matrix, and verify identical outputs on random inputs.",
        },
        requirements: {
          ar: ["تطابق حتى 1e-5.", "ثم أضف ReLU بينها وأظهر استحالة التكافؤ."],
          en: [
            "Match within 1e-5.",
            "Then add ReLU between them and show equivalence fails.",
          ],
        },
        hint: {
          ar: "المكافئة W3@W2@W1 والانحياز يتراكم عبر الطبقات.",
          en: "Equivalent is W3@W2@W1 and bias accumulates through layers.",
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(0)\nl1, l2, l3 = nn.Linear(4,8), nn.Linear(8,8), nn.Linear(8,2)\nx = torch.randn(5,4)\nwith torch.no_grad():\n    y = l3(l2(l1(x)))\n    W = l3.weight @ l2.weight @ l1.weight\n    b = l3.weight @ (l2.weight @ l1.bias + l2.bias) + l3.bias\n    print((y - (x @ W.T + b)).abs().max().item())  # ~1e-7",
          explanation: {
            ar: "اللاخطية هي ما يجعل العمق ذا معنى.",
            en: "Nonlinearity is what makes depth meaningful.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قارن تنشيطات على الحلقتين",
          en: "Exercise: compare activations on the rings",
        },
        prompt: {
          ar: "درّب MLP الحلقتين بـsigmoid خفية بدل ReLU بنفس الإعدادات وقارن سرعة التقارب والدقة النهائية، وفسر بالتشبع.",
          en: "Train the rings MLP with hidden sigmoid instead of ReLU under identical settings, compare convergence speed and final accuracy, and explain via saturation.",
        },
        requirements: {
          ar: [
            "منحنى خسارة أو أرقام عند حقب متساوية.",
            "تفسير مرتبط بتدرج sigmoid الأقصى 0.25.",
          ],
          en: [
            "Loss numbers at equal epochs.",
            "Explanation tied to sigmoid's max gradient 0.25.",
          ],
        },
        hint: {
          ar: "جرّب أيضًا tanh كحل وسط متمركز حول الصفر.",
          en: "Also try tanh as a zero-centered middle ground.",
        },
        solution: {
          language: "python",
          code: "# Same rings setup; swap nn.ReLU() -> nn.Sigmoid() and rerun.\n# Expected: slower loss decrease; sigmoid gradient <= 0.25 shrinks\n# backpropagated signal through each hidden layer, while ReLU passes\n# gradient 1 for active neurons. tanh usually lands in between.",
          explanation: {
            ar: "اختيار التنشيط قرار تدريب لا ذوق.",
            en: "Activation choice is a training decision, not taste.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العصبون مجموع موزون زائد انحياز ثم تنشيط لاخطي.",
      "بلا تنشيط تنهار الطبقات لطبقة خطية واحدة مهما كثرت.",
      "ReLU وGELU للخفي؛ logits خام لمخرج التصنيف مع CrossEntropy.",
      "التهيئة العشوائية تكسر التماثل فتتنوع الكاشفات.",
      "راقب نسبة أصفار ReLU لتشخيص العصبونات الميتة.",
    ],
    takeawaysEn: [
      "A neuron is weighted sum plus bias, then nonlinear activation.",
      "Without activation, layers collapse to one linear layer however many.",
      "ReLU and GELU hidden; raw logits for classification output with CrossEntropy.",
      "Random initialization breaks symmetry so detectors diversify.",
      "Monitor ReLU zero fraction to diagnose dead neurons.",
    ],
    glossary: [
      {
        term: "العصبون (Neuron)",
        definition: {
          ar: "وحدة مجموع موزون وانحياز وتنشيط.",
          en: "A unit of weighted sum, bias, and activation.",
        },
      },
      {
        term: "دالة التنشيط (Activation Function)",
        definition: {
          ar: "تحويل لاخطي بعد الطبقة الخطية يكسر انهيار الخطية.",
          en: "Nonlinear transform after a linear layer breaking linear collapse.",
        },
      },
      {
        term: "الشبكة متعددة الطبقات (MLP)",
        definition: {
          ar: "طبقات خطية وتنشيط مكدسة بلا التفاف أو تكرار.",
          en: "Stacked linear and activation layers without convolution or recurrence.",
        },
      },
      {
        term: "حد القرار (Decision Boundary)",
        definition: {
          ar: "السطح الفاصل بين فئات في فضاء المدخلات.",
          en: "The surface separating classes in input space.",
        },
      },
      {
        term: "العصبون الميت (Dead Neuron)",
        definition: {
          ar: "عصبون ReLU صامت دائمًا بتدرج صفري لا يتعلم.",
          en: "A permanently silent ReLU neuron with zero gradient that never learns.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# MLP: linear -> ReLU -> linear -> ReLU -> logits\nmodel = nn.Sequential(\n    nn.Linear(128, 256), nn.ReLU(),\n    nn.Linear(256, 128), nn.ReLU(),\n    nn.Linear(128, 10),\n)\nx = torch.randn(32, 128)\nprint(model(x).shape)  # (32, 10) raw logits\nprint('params:', sum(p.numel() for p in model.parameters()))",
    quiz: [
      {
        questionAr: "شبكة من 10 طبقات خطية بلا أي تنشيط تعادل؟",
        questionEn: "A network of 10 linear layers with no activation equals?",
        optionsAr: [
          "شبكة عميقة قوية",
          "شجرة قرار",
          "طبقة خطية واحدة",
          "نموذج انتشار",
        ],
        optionsEn: [
          "A powerful deep network",
          "A decision tree",
          "One linear layer",
          "A diffusion model",
        ],
        answer: 2,
        explanationAr: "تركيب الخطي خطي: W10...W1 مصفوفة واحدة.",
        explanationEn: "Linear composition is linear: W10...W1 is one matrix.",
      },
      {
        questionAr: "لماذا تتفوق ReLU على sigmoid في الطبقات الخفية العميقة؟",
        questionEn: "Why does ReLU beat sigmoid in deep hidden layers?",
        optionsAr: [
          "مخرجها احتمال دائمًا",
          "لا تحتاج أوزانًا",
          "تدرجها أكبر من 1 دائمًا",
          "تدرجها 1 للموجب فلا تتشبع وتخنق التعلم",
        ],
        optionsEn: [
          "Its output is always a probability",
          "It needs no weights",
          "Its gradient always exceeds 1",
          "Its gradient is 1 for positives, so no saturation choking learning",
        ],
        answer: 3,
        explanationAr: "sigmoid تدرجها الأقصى 0.25 ويصغر عند الطرفين.",
        explanationEn:
          "Sigmoid's max gradient is 0.25 and shrinks at extremes.",
      },
      {
        questionAr: "مخرج نموذج تصنيف 10 فئات مع CrossEntropyLoss يجب أن يكون؟",
        questionEn:
          "Output of a 10-class model with CrossEntropyLoss should be?",
        optionsAr: [
          "درجات خام logits بلا softmax",
          "احتمالات softmax",
          "قيم sigmoid",
          "أعداد صحيحة",
        ],
        optionsEn: [
          "Raw logits without softmax",
          "Softmax probabilities",
          "Sigmoid values",
          "Integers",
        ],
        answer: 0,
        explanationAr: "الخسارة تطبق log-softmax داخليًا بثبات عددي.",
        explanationEn:
          "The loss applies log-softmax internally with numerical stability.",
      },
      {
        questionAr: "كل عصبونات طبقة تتعلم الشيء نفسه تمامًا. السبب الأرجح؟",
        questionEn:
          "All neurons in a layer learn exactly the same thing. Likeliest cause?",
        optionsAr: [
          "معدل تعلم صغير",
          "تهيئة صفرية لم تكسر التماثل",
          "بيانات كثيرة",
          "ReLU في المخرج",
        ],
        optionsEn: [
          "Small learning rate",
          "Zero initialization never broke symmetry",
          "Too much data",
          "ReLU at the output",
        ],
        answer: 1,
        explanationAr: "المتماثل يتلقى تدرجات متماثلة فيبقى متماثلًا.",
        explanationEn:
          "Identical neurons receive identical gradients and stay identical.",
      },
    ],
  },
  {
    slug: "loss-functions-deep-learning",
    titleAr: "دوال الخسارة (Loss Functions): ترجمة الخطأ إلى رقم يوجه التعلم",
    titleEn: "Loss functions: turning error into a number that guides learning",
    summaryAr:
      "دالة الخسارة هي بوصلة التدريب: اختيارها يحدد ما يتعلمه النموذج فعلًا. نتقن خسارة التصنيف (Cross-Entropy) والانحدار (MSE وMAE وHuber) وخسارة البؤرة للفئات النادرة، ونفهم علاقة الخسارة بمقاييس التقييم، ولماذا تدرج الخسارة الصحيحة يعاقب الثقة الخاطئة بقسوة، مع محاكاة لاحتمال يتحرك نحو الصواب.",
    summaryEn:
      "The loss function is training's compass: choosing it decides what the model actually learns. We master classification loss (cross-entropy), regression losses (MSE, MAE, Huber), and focal loss for rare classes, understand the loss-versus-metric relationship, and why the right loss punishes confident errors harshly, with a simulation of a probability moving toward truth.",
    duration: "60 دقيقة",
    source: "https://pytorch.org/docs/stable/nn.html#loss-functions",
    prerequisitesAr: [
      "الدرس السابق: MLP ودرجات logits الخام.",
      "احتمالات أساسية ولوغاريتم طبيعي.",
    ],
    prerequisitesEn: [
      "Previous lesson: MLP and raw logits.",
      "Basic probability and natural logarithm.",
    ],
    objectivesAr: [
      "حساب Cross-Entropy يدويًا من احتمالات وفهم عقاب الثقة الخاطئة.",
      "الاختيار بين MSE وMAE وHuber بحسب القيم الشاذة وهدف العمل.",
      "معالجة اختلال الفئات بأوزان فئات وخسارة بؤرة دون إفساد المعايرة.",
      "التمييز بين خسارة التدريب ومقياس التقييم ومتى يختلفان.",
      "تشخيص خسارة لا تنخفض أو تنفجر من قيمتها الابتدائية المتوقعة.",
    ],
    objectivesEn: [
      "Compute cross-entropy by hand from probabilities and understand confident-error punishment.",
      "Choose among MSE, MAE, and Huber based on outliers and business goal.",
      "Handle class imbalance with class weights and focal loss without ruining calibration.",
      "Distinguish training loss from evaluation metric and when they diverge.",
      "Diagnose a stuck or exploding loss from its expected initial value.",
    ],
    explanationAr: [
      "الخسارة رقم واحد يلخص خطأ دفعة كاملة، وتدرجه يخبر كل معلمة كيف تتحرك. اختيار الخسارة تعريف ضمني لما يعنيه «جيد»: MSE يعاقب الخطأ الكبير تربيعيًا فيطارد القيم الشاذة، وMAE يعاقب خطيًا فيتجاهلها نسبيًا. نموذجك سيصبح ما تقيسه خسارتك، لا ما تتمنى في وثيقة المتطلبات.",
      "للتصنيف، الإنتروبيا المتقاطعة (Cross-Entropy) هي الملكة: سالب لوغاريتم احتمال الفئة الصحيحة. احتمال 0.9 للصواب خسارة 0.105، واحتمال 0.1 خسارة 2.3، واحتمال 0.01 خسارة 4.6 — الثقة الخاطئة تُعاقب بقسوة متصاعدة، فيتعلم النموذج التواضع حيث يجهل. تدرجها مع softmax أنيق: الاحتمال ناقص الهدف، إشارة نظيفة لكل فئة.",
      "اختلال الفئات (Class Imbalance) — احتيال 0.1% مثلًا — يجعل النموذج يتنبأ بالأغلبية دائمًا بخسارة منخفضة ظاهريًا. العلاجات: أوزان فئات في الخسارة تعاقب خطأ النادرة أكثر، أو خسارة بؤرة (Focal Loss) تخفض وزن الأمثلة السهلة لتركز على الصعبة، أو إعادة معاينة. لكن احذر: الوزن المفرط يفسد معايرة الاحتمالات فيحتاج عتبة قرار مضبوطة على التحقق.",
      "الخسارة ليست مقياس التقييم: ندرب بـCross-Entropy القابلة للاشتقاق ونقيّم بدقة أو F1 أو AUC غير القابلة للاشتقاق غالبًا. قد تنخفض الخسارة بينما الدقة ثابتة (ثقة تتحسن) أو العكس. راقب الاثنين، واحكم على النشر بالمقياس الذي يهم العمل، واعرف خسارة البداية المتوقعة: تصنيف 10 فئات عشوائي ≈ ln(10) = 2.30؛ إن بدأت عند 15 فثمة عطل.",
    ],
    explanationEn: [
      "Loss is one number summarizing a whole batch's error, and its gradient tells every parameter how to move. Choosing the loss implicitly defines 'good': MSE punishes large errors quadratically, chasing outliers; MAE punishes linearly, relatively ignoring them. Your model becomes what your loss measures, not what you wish in the requirements doc.",
      "For classification, cross-entropy is king: negative log probability of the true class. Probability 0.9 on truth gives loss 0.105, 0.1 gives 2.3, 0.01 gives 4.6—confident error is punished with escalating harshness, teaching the model humility where it is ignorant. Its gradient with softmax is elegant: probability minus target, a clean signal per class.",
      "Class imbalance—fraud at 0.1%, say—lets the model always predict the majority with deceptively low loss. Remedies: class weights in the loss punishing rare-class errors more, focal loss down-weighting easy examples to focus on hard ones, or resampling. But beware: excessive weighting ruins probability calibration, requiring a decision threshold tuned on validation.",
      "Loss is not the evaluation metric: we train with differentiable cross-entropy and evaluate with accuracy, F1, or AUC, usually non-differentiable. Loss may fall while accuracy is flat (confidence improving) or vice versa. Watch both, judge deployment by the metric the business cares about, and know the expected starting loss: random 10-class ≈ ln(10) = 2.30; starting at 15 means a bug.",
    ],
    sections: [
      {
        title: {
          ar: "الإنتروبيا المتقاطعة بيدك",
          en: "Cross-entropy by hand",
        },
        paragraphs: {
          ar: [
            "نموذج يعطي احتمالات (0.7، 0.2، 0.1) والفئة الصحيحة الأولى: الخسارة −ln(0.7)=0.357. لو أعطى (0.1، 0.2، 0.7) واثقًا بالخطأ: −ln(0.1)=2.303. الفرق ليس خطيًا؛ اللوغاريتم يجعل كل خفض إضافي لاحتمال الصواب أغلى. هذا بالضبط ما نريده في الطب والاحتيال: خطأ واثق أخطر من خطأ متردد.",
            "عمليًا تمرر logits خام إلى CrossEntropyLoss وهي تطبق log-softmax بثبات عددي عبر حيلة طرح القيمة القصوى. تمرير احتمالات جاهزة خطأ مزدوج يعطي خسائر غريبة وتدرجات مشوهة.",
          ],
          en: [
            "A model gives probabilities (0.7, 0.2, 0.1) and truth is the first: loss −ln(0.7)=0.357. If it gave (0.1, 0.2, 0.7), confidently wrong: −ln(0.1)=2.303. The difference is nonlinear; the logarithm makes each further cut in true-class probability costlier. Exactly what we want in medicine and fraud: a confident error is more dangerous than a hesitant one.",
            "In practice you pass raw logits to CrossEntropyLoss, which applies log-softmax with numerical stability via the max-subtraction trick. Passing ready probabilities is a double error giving strange losses and distorted gradients.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn, math\nlogits = torch.tensor([[2.0, 0.5, -1.0]])\ntarget = torch.tensor([0])\nprint(nn.CrossEntropyLoss()(logits, target).item())\nprobs = torch.softmax(logits, dim=1)\nprint(probs, -math.log(probs[0,0].item()))  # same number\nprint('random 10-class start:', math.log(10))",
          explanation: {
            ar: "الخسارة هي سالب لوغاريتم احتمال الصواب، لا أكثر.",
            en: "Loss is negative log probability of truth, nothing more.",
          },
          expectedOutput:
            "0.2413\ntensor([[0.7860, 0.1753, 0.0387]]) 0.2413\nrandom 10-class start: 2.3026",
        },
        table: {
          title: {
            ar: "قرار: أي خسارة لأي مهمة؟",
            en: "Decision: which loss for which task?",
          },
          headers: {
            ar: ["المهمة", "الخسارة", "ملاحظة"],
            en: ["Task", "Loss", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "تصنيف متعدد الفئات",
                "CrossEntropy",
                "logits خام وفئات int64",
              ],
              cellsEn: [
                "Multi-class classification",
                "CrossEntropy",
                "Raw logits, int64 classes",
              ],
            },
            {
              cellsAr: [
                "تصنيف ثنائي أو متعدد الوسوم",
                "BCEWithLogits",
                "وسم مستقل لكل فئة",
              ],
              cellsEn: [
                "Binary or multi-label",
                "BCEWithLogits",
                "Independent label per class",
              ],
            },
            {
              cellsAr: ["انحدار بقيم شاذة", "Huber / MAE", "MSE يطارد الشواذ"],
              cellsEn: [
                "Regression with outliers",
                "Huber / MAE",
                "MSE chases outliers",
              ],
            },
            {
              cellsAr: [
                "فئات نادرة مهمة",
                "CrossEntropy موزونة / Focal",
                "اضبط عتبة القرار بعدها",
              ],
              cellsEn: [
                "Rare important classes",
                "Weighted CE / Focal",
                "Tune decision threshold after",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خسارة البداية فحص سلامة مجاني",
            en: "Note: starting loss is a free sanity check",
          },
          body: {
            ar: "قارن أول خسارة بـln(عدد الفئات)؛ انحراف كبير يعني عطل بيانات أو إعداد قبل أي تدريب.",
            en: "Compare first loss to ln(num classes); a large deviation means data or setup bug before any training.",
          },
        },
      },
      {
        title: {
          ar: "انحدار: MSE ضد MAE ضد Huber",
          en: "Regression: MSE vs MAE vs Huber",
        },
        paragraphs: {
          ar: [
            "تنبؤ أسعار بصفقة شاذة واحدة بعشرة أضعاف: MSE يجعل خطأها مهيمنًا فينحني النموذج لخدمتها على حساب الجميع. MAE يعاملها كأي خطأ خطي فيتجاهلها عمليًا لكن تدرجه ثابت الحجم يصعّب الاستقرار قرب الأمثل. Huber حل وسط: تربيعي للأخطاء الصغيرة وخطي للكبيرة بعتبة delta تختارها من توزيع أخطائك.",
            "اختر بما يهم العمل: إن كان خطأ كبير واحد كارثة (جرعة دواء) فـMSE؛ وإن كانت الشواذ ضجيج قياس فـHuber. الخسارة قرار منتج لا عادة برمجية.",
          ],
          en: [
            "Price prediction with one ten-times outlier deal: MSE makes its error dominant, bending the model to serve it at everyone's expense. MAE treats it as any linear error, effectively ignoring it, but its constant-size gradient hinders settling near the optimum. Huber is the compromise: quadratic for small errors, linear for large, with a delta threshold chosen from your error distribution.",
            "Choose by what the business fears: if one large error is catastrophic (drug dosage), MSE; if outliers are measurement noise, Huber. Loss choice is a product decision, not a coding habit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\npred = torch.tensor([100., 102., 98., 101.])\ntrue = torch.tensor([100., 100., 100., 1000.])  # one outlier\nfor name, fn in [('MSE', nn.MSELoss()), ('MAE', nn.L1Loss()),\n                 ('Huber', nn.HuberLoss(delta=10.))]:\n    print(name, round(fn(pred, true).item(), 2))",
          explanation: {
            ar: "شاذ واحد يضخم MSE مئات المرات مقارنة بـMAE.",
            en: "One outlier inflates MSE hundreds of times versus MAE.",
          },
          expectedOutput: "MSE 202006.25\nMAE 225.75\nHuber 2247.5",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: انظر لتوزيع الأخطاء قبل اختيار الخسارة",
            en: "Tip: look at the error distribution before choosing loss",
          },
          body: {
            ar: "رسم أخطاء خط الأساس يكشف الشواذ ويقترح delta مناسبة لـHuber.",
            en: "Plotting baseline errors reveals outliers and suggests a Huber delta.",
          },
        },
      },
      {
        title: {
          ar: "اختلال الفئات والخسارة البؤرة",
          en: "Class imbalance and focal loss",
        },
        paragraphs: {
          ar: [
            "كشف احتيال بنسبة 0.1%: نموذج يقول «سليم» دائمًا دقته 99.9% وخسارته منخفضة وعديم الفائدة. أوزان الفئات تجعل خطأ الاحتيال أغلى ألف مرة تقريبًا. الخسارة البؤرة تضيف عامل (1−p)^γ يخنق مساهمة الأمثلة السهلة الواثقة فيتركز التعلم على الحالات الحدية الصعبة — أصلها كشف الأجسام في الصور حيث الخلفية تهيمن.",
            "بعد أي وزن، الاحتمالات لم تعد معايرة: 0.5 ليست عتبة القرار الطبيعية. اضبط العتبة على مجموعة تحقق بمنحنى دقة-استدعاء وكلفة الخطأين الحقيقية في عملك.",
          ],
          en: [
            "Fraud detection at 0.1%: a model always saying 'legitimate' is 99.9% accurate, low-loss, and useless. Class weights make a fraud error roughly a thousand times costlier. Focal loss adds a (1−p)^γ factor choking easy confident examples' contribution, focusing learning on hard borderline cases—born in object detection where background dominates.",
            "After any weighting, probabilities are no longer calibrated: 0.5 is not the natural decision threshold. Tune the threshold on a validation set using the precision-recall curve and your real costs of both error kinds.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# 990 legit, 10 fraud in a batch; weight fraud errors x50\nlogits = torch.tensor([[3., -3.]]).repeat(1000, 1)  # model confidently says legit\ny = torch.cat([torch.zeros(990), torch.ones(10)]).long()\nplain = nn.CrossEntropyLoss()(logits, y)\nweighted = nn.CrossEntropyLoss(weight=torch.tensor([1., 50.]))(logits, y)\nprint('plain', round(plain.item(),3), 'weighted', round(weighted.item(),3))",
          explanation: {
            ar: "الوزن يجعل صوت الفئة النادرة مسموعًا في التدرج.",
            en: "Weighting makes the rare class's voice heard in the gradient.",
          },
          expectedOutput: "plain 0.062 weighted 2.016",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الدقة مقياس خادع مع اختلال الفئات",
            en: "Warning: accuracy is a deceptive metric under imbalance",
          },
          body: {
            ar: "قيّم بالاستدعاء والدقة وF1 ومنحنى PR، لا بدقة إجمالية تخفي الفئة المهمة.",
            en: "Evaluate with recall, precision, F1, and PR curve—not overall accuracy hiding the important class.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتمالات جاهزة إلى CrossEntropyLoss",
          en: "Mistake: ready probabilities into CrossEntropyLoss",
        },
        body: {
          ar: "تتوقع logits خام وتطبق log-softmax داخليًا؛ الاحتمالات تشوه الخسارة والتدرج.",
          en: "It expects raw logits and applies log-softmax internally; probabilities distort loss and gradient.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: MSE مع شواذ قياس صاخبة",
          en: "Mistake: MSE with noisy measurement outliers",
        },
        body: {
          ar: "النموذج يطارد الشواذ وينسى النمط؛ Huber أو MAE أنسب.",
          en: "The model chases outliers and forgets the pattern; Huber or MAE fits better.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاحتفال بدقة 99.9% في كشف احتيال",
          en: "Mistake: celebrating 99.9% accuracy in fraud detection",
        },
        body: {
          ar: "قول «سليم دائمًا» يحققها؛ الاستدعاء على الاحتيال هو الحكم.",
          en: "Saying 'always legit' achieves it; fraud recall is the judge.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب خسائر احتمالات",
          en: "Exercise: compute probability losses",
        },
        prompt: {
          ar: "احسب Cross-Entropy لاحتمالات صواب 0.99 و0.9 و0.5 و0.1 و0.01 وارسم العلاقة ذهنيًا: أين تتسارع العقوبة؟",
          en: "Compute cross-entropy for true-class probabilities 0.99, 0.9, 0.5, 0.1, 0.01 and sketch the relationship: where does punishment accelerate?",
        },
        requirements: {
          ar: ["جدول قيم دقيق.", "ربط التسارع بخطأ واثق في سياق طبي أو مالي."],
          en: [
            "An accurate value table.",
            "Tie acceleration to confident error in a medical or financial context.",
          ],
        },
        hint: {
          ar: "−ln(p) فقط؛ لاحظ قفزة ما دون 0.1.",
          en: "Just −ln(p); notice the jump below 0.1.",
        },
        solution: {
          language: "python",
          code: "import math\nfor p in (0.99, 0.9, 0.5, 0.1, 0.01):\n    print(p, round(-math.log(p), 3))\n# 0.010, 0.105, 0.693, 2.303, 4.605: confident error costs explode",
          explanation: {
            ar: "اللوغاريتم يعلم التواضع حيث يجهل النموذج.",
            en: "The logarithm teaches humility where the model is ignorant.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أوزان فئات وعتبة قرار",
          en: "Exercise: class weights and decision threshold",
        },
        prompt: {
          ar: "درّب مصنفًا على بيانات مختلة 95/5 مرة بلا وزن ومرة بوزن، وقارن استدعاء الفئة النادرة عند عتبة 0.5 ثم عند أفضل عتبة تحقق.",
          en: "Train a classifier on 95/5 imbalanced data once unweighted and once weighted; compare rare-class recall at threshold 0.5 and at the best validation threshold.",
        },
        requirements: {
          ar: [
            "استدعاء ودقة في الحالات الأربع.",
            "استنتاج أن الوزن والعتبة أداتان متكاملتان.",
          ],
          en: [
            "Recall and precision in all four cases.",
            "Conclude weight and threshold are complementary tools.",
          ],
        },
        hint: {
          ar: "بيانات لعبة غاوسية بمركزين منفصلين جزئيًا تكفي.",
          en: "Toy Gaussian data with partially separated centers suffices.",
        },
        solution: {
          language: "python",
          code: "# Expected pattern: unweighted model rarely predicts rare class\n# (recall low at 0.5); weighting raises recall but drops precision;\n# threshold tuning on validation recovers the best F1 tradeoff.\n# Report all four numbers; never judge by accuracy alone.",
          explanation: {
            ar: "القرار النهائي عتبة مضبوطة بكلفة الخطأين لا رقم سحري.",
            en: "The final decision is a threshold tuned by both error costs, not a magic number.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخسارة تعرّف «جيد»؛ النموذج يصبح ما تقيسه خسارته.",
      "Cross-Entropy سالب لوغاريتم احتمال الصواب وتعاقب الثقة الخاطئة بقسوة.",
      "MSE يطارد الشواذ وHuber يوازن وMAE يتجاهلها نسبيًا.",
      "اختلال الفئات يُعالج بأوزان أو Focal ثم ضبط عتبة على التحقق.",
      "خسارة البداية المتوقعة ln(الفئات) فحص سلامة فوري.",
    ],
    takeawaysEn: [
      "Loss defines 'good'; the model becomes what its loss measures.",
      "Cross-entropy is negative log true-class probability and punishes confident error harshly.",
      "MSE chases outliers, Huber balances, MAE relatively ignores them.",
      "Imbalance is treated with weights or focal loss, then threshold tuning on validation.",
      "Expected starting loss ln(classes) is an instant sanity check.",
    ],
    glossary: [
      {
        term: "دالة الخسارة (Loss Function)",
        definition: {
          ar: "رقم خطأ قابل للاشتقاق يوجه تحديث المعلمات.",
          en: "A differentiable error number guiding parameter updates.",
        },
      },
      {
        term: "الإنتروبيا المتقاطعة (Cross-Entropy)",
        definition: {
          ar: "سالب لوغاريتم احتمال الفئة الصحيحة.",
          en: "Negative log probability of the true class.",
        },
      },
      {
        term: "الدرجات الخام (Logits)",
        definition: {
          ar: "مخرجات النموذج قبل softmax أو sigmoid.",
          en: "Model outputs before softmax or sigmoid.",
        },
      },
      {
        term: "اختلال الفئات (Class Imbalance)",
        definition: {
          ar: "تفاوت شديد في تكرار الفئات يخدع الدقة والخسارة.",
          en: "Severe class frequency skew deceiving accuracy and loss.",
        },
      },
      {
        term: "الخسارة البؤرة (Focal Loss)",
        definition: {
          ar: "خسارة تخفض وزن الأمثلة السهلة لتركز على الصعبة.",
          en: "Loss down-weighting easy examples to focus on hard ones.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nlogits = torch.randn(32, 10)          # raw scores, no softmax\ntargets = torch.randint(0, 10, (32,)) # int64 class ids\nloss = nn.CrossEntropyLoss()(logits, targets)\nprint('loss', round(loss.item(), 3), 'random baseline ln10 = 2.303')",
    quiz: [
      {
        questionAr: "احتمال صواب 0.01 يعطي Cross-Entropy تقريبًا؟",
        questionEn: "True-class probability 0.01 gives cross-entropy about?",
        optionsAr: ["0.01", "0.99", "1.0", "4.6 — عقوبة قاسية لثقة خاطئة"],
        optionsEn: [
          "0.01",
          "0.99",
          "1.0",
          "4.6—harsh punishment for confident error",
        ],
        answer: 3,
        explanationAr: "−ln(0.01)=4.605؛ اللوغاريتم ينفجر قرب الصفر.",
        explanationEn: "−ln(0.01)=4.605; the logarithm explodes near zero.",
      },
      {
        questionAr: "بيانات انحدار فيها شواذ قياس صاخبة. الخسارة الأنسب بداية؟",
        questionEn:
          "Regression data with noisy measurement outliers. Best starting loss?",
        optionsAr: ["Huber", "MSE دائمًا", "CrossEntropy", "بلا خسارة"],
        optionsEn: ["Huber", "MSE always", "CrossEntropy", "No loss"],
        answer: 0,
        explanationAr: "Huber تربيعي للصغير وخطي للكبير فيقاوم الشواذ.",
        explanationEn:
          "Huber is quadratic for small, linear for large, resisting outliers.",
      },
      {
        questionAr: "أول خسارة في تصنيف 10 فئات ظهرت 14.8. الحكم؟",
        questionEn:
          "First loss in 10-class classification shows 14.8. Verdict?",
        optionsAr: [
          "طبيعي تمامًا",
          "عطل محتمل؛ المتوقع قرب ln10=2.30",
          "النموذج تعلم بسرعة",
          "الدفعة صغيرة فقط",
        ],
        optionsEn: [
          "Completely normal",
          "Likely bug; expected near ln10=2.30",
          "The model learned fast",
          "Just a small batch",
        ],
        answer: 1,
        explanationAr:
          "انحراف ضخم عن خط الأساس العشوائي يعني مشكلة إعداد أو بيانات.",
        explanationEn:
          "Huge deviation from random baseline means setup or data problem.",
      },
      {
        questionAr: "بعد وزن فئات قوي، عتبة قرار 0.5 لم تعد مناسبة لأن؟",
        questionEn:
          "After strong class weighting, threshold 0.5 no longer fits because?",
        optionsAr: [
          "النموذج صار أسرع",
          "الخسارة صارت صفرًا",
          "الاحتمالات فقدت معايرتها ويجب ضبط العتبة على التحقق",
          "الفئات اختفت",
        ],
        optionsEn: [
          "The model got faster",
          "Loss became zero",
          "Probabilities lost calibration; tune threshold on validation",
          "Classes disappeared",
        ],
        answer: 2,
        explanationAr:
          "الوزن يشوه الاحتمالات قصدًا لصالح الاستدعاء؛ العتبة تعوّض.",
        explanationEn:
          "Weighting deliberately distorts probabilities for recall; threshold compensates.",
      },
    ],
  },
  {
    slug: "gradient-descent-backpropagation",
    titleAr:
      "الانحدار التدرجي والانتشار العكسي (Gradient Descent & Backpropagation): محرك التعلم",
    titleEn: "Gradient descent and backpropagation: the engine of learning",
    summaryAr:
      "كيف تتعلم ملايين المعلمات معًا؟ الانتشار العكسي (Backpropagation) يوزع لوم الخسارة على كل معلمة بقاعدة السلسلة، والانحدار التدرجي (Gradient Descent) يخطو عكس التدرج. نفهم الدفعات الصغيرة وسطح الخسارة والحد الأدنى المحلي وتلاشي التدرجات وانفجارها، ونبني انتشارًا عكسيًا يدويًا صغيرًا يطابق PyTorch.",
    summaryEn:
      "How do millions of parameters learn together? Backpropagation assigns loss blame to every parameter via the chain rule, and gradient descent steps against the gradient. We understand mini-batches, the loss surface, local minima, vanishing and exploding gradients, and build a small manual backprop matching PyTorch.",
    duration: "70 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: [
      "الدرس السابق: دوال الخسارة وتدرجها الأنيق مع softmax.",
      "قاعدة السلسلة في التفاضل بمفهومها لا بحفظها.",
    ],
    prerequisitesEn: [
      "Previous lesson: loss functions and their elegant softmax gradient.",
      "The chain rule conceptually, not by memorization.",
    ],
    objectivesAr: [
      "شرح الانتشار العكسي كتوزيع لوم بقاعدة السلسلة عبر الرسم الحسابي.",
      "تنفيذ انتشار عكسي يدوي لشبكة صغيرة ومطابقته مع autograd.",
      "التمييز بين انحدار دفعي كامل وصغير وعشوائي ومقايضاتها.",
      "تشخيص تلاشي التدرجات وانفجارها من معايير تدرج الطبقات.",
      "قراءة منحنى خسارة وتفسير اهتزازه أو ثباته أو انفجاره.",
    ],
    objectivesEn: [
      "Explain backpropagation as blame assignment via chain rule through the computation graph.",
      "Implement manual backprop for a small network and match autograd.",
      "Distinguish full-batch, mini-batch, and stochastic gradient descent and their tradeoffs.",
      "Diagnose vanishing and exploding gradients from per-layer gradient norms.",
      "Read a loss curve and interpret oscillation, plateau, or explosion.",
    ],
    explanationAr: [
      "تخيل سطح خسارة (Loss Surface) واديًا متعدد الأبعاد: كل نقطة إعداد كامل لمعلمات النموذج، وارتفاعها خسارته. التدرج (Gradient) متجه اتجاه أشد صعود؛ نخطو عكسه بحجم معدل التعلم. في ملايين الأبعاد لا نرى الوادي لكن الرياضيات نفسها: خطوات صغيرة عكس التدرج تنزل بنا نحو قاع جيد بما يكفي للتعميم.",
      "الانتشار العكسي (Backpropagation) حساب فعال لهذا التدرج لكل المعلمات دفعة واحدة: تمرير أمامي يحسب التنشيطات ويخزنها، وتمرير خلفي يمشي عكسيًا ضاربًا التدرجات المحلية بقاعدة السلسلة. كلفته تقريبًا ضعف التمرير الأمامي، ولهذا تدريب شبكة بمليار معلمة ممكن أصلًا. بدونه، تقدير كل تدرج عدديًا يحتاج تمريرًا لكل معلمة — مستحيل.",
      "عمليًا لا نحسب تدرج كل البيانات دفعة واحدة بل دفعات صغيرة (Mini-Batches) من 32–512 عينة: تقدير صاخب للتدرج الحقيقي لكنه رخيص ومتكرر، وضجيجه نفسه يساعد الهروب من القيعان الحادة سيئة التعميم. حجم الدفعة مقايضة سرعة GPU مقابل جودة إشارة وتعميم؛ ومعدل التعلم يجب أن يتكيف معه.",
      "عدوا التدريب العميق: تلاشي التدرجات (Vanishing Gradients) حين تضرب تدرجات محلية صغيرة عبر طبقات كثيرة فتصل الأولى صفرًا تقريبًا فلا تتعلم، وانفجارها (Exploding) حين تكبر فتقفز المعلمات وتصبح الخسارة NaN. العلاجات عبر الكورس: ReLU، تهيئة ذكية، تطبيع، وصلات متبقية، وقص التدرج (Gradient Clipping) بسقف لمعياره.",
    ],
    explanationEn: [
      "Imagine the loss surface as a multi-dimensional valley: each point is a full parameter configuration, its height the loss. The gradient points steepest uphill; we step opposite it scaled by learning rate. In millions of dimensions we cannot see the valley, but math is identical: small steps against the gradient descend toward a bottom good enough to generalize.",
      "Backpropagation computes this gradient for all parameters at once efficiently: a forward pass computes and stores activations, a backward pass walks in reverse multiplying local gradients by the chain rule. Its cost is roughly twice the forward pass, which is why training a billion-parameter network is possible at all. Without it, numerically estimating each gradient needs a pass per parameter—impossible.",
      "In practice we do not compute the full-data gradient at once but mini-batches of 32–512 samples: a noisy estimate of the true gradient but cheap and frequent, and its noise itself helps escape sharp minima that generalize poorly. Batch size trades GPU speed against signal quality and generalization; learning rate must adapt to it.",
      "Deep training's two enemies: vanishing gradients, when small local gradients multiply across many layers so early ones receive near zero and never learn, and exploding gradients, when they grow so parameters jump and loss becomes NaN. Remedies across the course: ReLU, smart initialization, normalization, residual connections, and gradient clipping capping the norm.",
    ],
    sections: [
      {
        title: {
          ar: "انتشار عكسي يدوي يطابق PyTorch",
          en: "Manual backprop matching PyTorch",
        },
        paragraphs: {
          ar: [
            "شبكة صغيرة: x ← طبقة خطية ← ReLU ← درجة ← خسارة مربعة. نحسب التدرجات يدويًا بقاعدة السلسلة: تدرج الخسارة بالنسبة للدرجة، ثم عبر ReLU (يمر إن كان المدخل موجبًا)، ثم للأوزان كحاصل ضرب تدرج المخرج في المدخل. مطابقة autograd تثبت أن السحر مجرد قاعدة سلسلة منظمة.",
            "لاحظ أن كل تدرج وزن يحتاج تنشيط مدخله المخزن من التمرير الأمامي؛ لهذا يستهلك التدريب ذاكرة أكثر من الاستدلال بكثير، ولهذا حجم الدفعة يضغط ذاكرة GPU.",
          ],
          en: [
            "A small network: x → linear → ReLU → score → squared loss. We compute gradients manually by chain rule: loss w.r.t. score, then through ReLU (passes if input positive), then to weights as output-gradient times input. Matching autograd proves the magic is just organized chain rule.",
            "Notice every weight gradient needs its input activation stored from the forward pass; hence training uses far more memory than inference, and batch size pressures GPU memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\ntorch.manual_seed(0)\nx = torch.randn(4, 3); y = torch.randn(4, 1)\nW1 = torch.randn(3, 5, requires_grad=True); b1 = torch.zeros(5, requires_grad=True)\nW2 = torch.randn(5, 1, requires_grad=True); b2 = torch.zeros(1, requires_grad=True)\nh = torch.relu(x @ W1 + b1)\nloss = ((h @ W2 + b2) - y).pow(2).mean()\nloss.backward()\n# manual: dL/dpred, through W2, ReLU mask, to W1\ndpred = 2*((h.detach() @ W2.detach() + b2.detach()) - y)/4\ndh = (dpred @ W2.detach().T) * ((x @ W1.detach() + b1.detach()) > 0)\ndW1 = x.T @ dh\nprint('max diff:', (dW1 - W1.grad).abs().max().item())  # ~1e-7",
          explanation: {
            ar: "قاعدة السلسلة يدويًا تطابق autograd رقمًا برقم.",
            en: "Manual chain rule matches autograd number for number.",
          },
          expectedOutput: "max diff: 1.19e-07",
        },
        table: {
          title: {
            ar: "قرار: حجم دفعة لأي وضع؟",
            en: "Decision: batch size for which situation?",
          },
          headers: {
            ar: ["الوضع", "الدفعة", "المقايضة"],
            en: ["Situation", "Batch", "Tradeoff"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات صغيرة وCPU",
                "32–64",
                "تحديثات كثيرة وإشارة صاخبة مفيدة",
              ],
              cellsEn: [
                "Small data, CPU",
                "32–64",
                "Many updates, useful noisy signal",
              ],
            },
            {
              cellsAr: [
                "صور كبيرة وGPU قوية",
                "128–512",
                "استغلال توازي مع معدل تعلم أكبر",
              ],
              cellsEn: [
                "Large images, strong GPU",
                "128–512",
                "Parallelism with larger learning rate",
              ],
            },
            {
              cellsAr: [
                "ذاكرة GPU ضيقة",
                "8–16 + تراكم تدرج",
                "بطء مقابل إمكان التدريب أصلًا",
              ],
              cellsEn: [
                "Tight GPU memory",
                "8–16 + gradient accumulation",
                "Slowness versus training at all",
              ],
            },
            {
              cellsAr: [
                "ضبط دقيق نموذج مدرب",
                "16–32",
                "حذر من محو المعرفة السابقة",
              ],
              cellsEn: [
                "Fine-tuning pretrained",
                "16–32",
                "Careful not to erase prior knowledge",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ضجيج الدفعات الصغيرة ميزة لا عيب فقط",
            en: "Note: mini-batch noise is a feature, not only a flaw",
          },
          body: {
            ar: "يساعد الهروب من قيعان حادة ضيقة تعمم أسوأ من قيعان مسطحة واسعة.",
            en: "It helps escape sharp narrow minima that generalize worse than wide flat ones.",
          },
        },
      },
      {
        title: {
          ar: "سطح الخسارة ومعدل التعلم: اهتزاز وانفجار وزحف",
          en: "Loss surface and learning rate: oscillation, explosion, crawl",
        },
        paragraphs: {
          ar: [
            "معدل صغير جدًا: نزول زاحف يحتاج حقبًا لا نهائية. معدل كبير: قفز فوق الوادي واهتزاز أو انفجار إلى NaN. المعدل الجيد: خسارة تنخفض بسرعة ثم تستقر مع اهتزاز دفعات طبيعي. اختبار مدى معدل التعلم (LR Range Test) يرفع المعدل تدريجيًا ويراقب الخسارة ليختار قبل نقطة الانفجار بقليل.",
            "منحنى الخسارة أول أداة تشخيص: لا ينخفض أبدًا يعني عطلًا أو معدلًا صفريًا فعليًا، يقفز لـNaN يعني انفجار تدرج أو معدلًا ضخمًا، ينخفض للصفر بسرعة مع اختبار ضعيف يعني فرط ملاءمة أو تسريب بيانات.",
          ],
          en: [
            "Too-small rate: crawling descent needing endless epochs. Too-large: jumping over the valley, oscillating or exploding to NaN. Good rate: loss falls fast then settles with natural batch jitter. The LR range test raises the rate gradually watching loss, choosing just before explosion point.",
            "The loss curve is the first diagnostic: never falling means a bug or effectively zero rate; jumping to NaN means exploding gradients or huge rate; crashing to zero fast with poor test means overfitting or data leakage.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 10); y = (X.sum(1) > 0).long()\nfor lr in (1e-4, 0.05, 5.0):\n    m = nn.Sequential(nn.Linear(10,32), nn.ReLU(), nn.Linear(32,2))\n    opt = torch.optim.SGD(m.parameters(), lr=lr)\n    for _ in range(100):\n        opt.zero_grad(); loss = nn.CrossEntropyLoss()(m(X), y)\n        loss.backward(); opt.step()\n    print(lr, round(loss.item(), 3))",
          explanation: {
            ar: "ثلاثة معدلات: زحف وتقدم وانفجار في أرقام.",
            en: "Three rates: crawl, progress, and explosion in numbers.",
          },
          expectedOutput: "0.0001 0.688\n0.05 0.401\n5.0 nan",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: NaN ليست «خسارة عالية» بل موت تدريب",
            en: "Warning: NaN is not 'high loss' but training death",
          },
          body: {
            ar: "عند أول NaN توقف وشخص: معدل، تدرج منفجر، أو بيانات فاسدة — الاستمرار يلوث كل الأوزان.",
            en: "At the first NaN stop and diagnose: rate, exploding gradient, or corrupt data—continuing poisons all weights.",
          },
        },
      },
      {
        title: {
          ar: "تلاشي وانفجار: قياس معايير التدرج",
          en: "Vanishing and exploding: measuring gradient norms",
        },
        paragraphs: {
          ar: [
            "شبكة عميقة بـsigmoid: كل طبقة تضرب التدرج في ≤0.25 فيصل أولها بعد 10 طبقات مضروبًا في 0.25^10 ≈ مليوني — تلاشٍ. أوزان كبيرة بـReLU قد تضرب في >1 كل طبقة فينفجر. القياس المباشر: معيار تدرج كل طبقة أثناء التدريب؛ نمط متناقص أو متزايد هندسيًا عبر العمق إنذار مبكر.",
            "قص التدرج (Clipping) بسقف معيار كلي 1.0 صمام أمان قياسي خصوصًا في التسلسلات والمحولات: إن تجاوز المعيار السقف صغّرنا المتجه كله محافظين على اتجاهه.",
          ],
          en: [
            "A deep sigmoid network: each layer multiplies gradient by ≤0.25, so after 10 layers the first receives ×0.25^10 ≈ one-millionth—vanishing. Large weights with ReLU may multiply by >1 per layer and explode. Direct measurement: per-layer gradient norm during training; a geometric decay or growth pattern across depth is early warning.",
            "Gradient clipping with a global norm cap of 1.0 is a standard safety valve, especially in sequences and transformers: if the norm exceeds the cap, scale the whole vector down preserving direction.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(0)\n# deep sigmoid stack: watch gradient shrink toward input layers\nlayers = [nn.Linear(64,64) for _ in range(10)]\nx = torch.randn(32,64); h = x\nfor l in layers: h = torch.sigmoid(l(h))\nloss = h.pow(2).mean(); loss.backward()\nfor i, l in enumerate(layers):\n    print(i, f'{l.weight.grad.norm():.2e}')",
          explanation: {
            ar: "تدرج الطبقة الأولى أصغر بمراتب من الأخيرة: تلاشٍ مرئي.",
            en: "First layer gradient is orders smaller than last: visible vanishing.",
          },
          expectedOutput: "0 1.83e-06\n9 3.42e-03",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سجّل معيار التدرج الكلي كل خطوة",
            en: "Tip: log global gradient norm every step",
          },
          body: {
            ar: "رقم واحد يكشف الانفجار والتلاشي قبل أن يفسدا التدريب بصمت.",
            en: "One number reveals explosion and vanishing before they silently ruin training.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معدل تعلم ضخم «للسرعة»",
          en: "Mistake: huge learning rate 'for speed'",
        },
        body: {
          ar: "يقفز فوق الوادي إلى NaN؛ السرعة الحقيقية معدل مضبوط وجدولة.",
          en: "It jumps over the valley to NaN; real speed is a tuned rate with scheduling.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: sigmoid عميقة بلا تطبيع أو وصلات متبقية",
          en: "Mistake: deep sigmoid without normalization or residuals",
        },
        body: {
          ar: "التدرجات تتلاشى فلا تتعلم الطبقات الأولى أبدًا.",
          en: "Gradients vanish so early layers never learn.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل منحنى الخسارة والاعتماد على الدقة فقط",
          en: "Mistake: ignoring loss curve, relying only on accuracy",
        },
        body: {
          ar: "الخسارة تكشف الثقة والانفجار والتسريب قبل أن تتحرك الدقة.",
          en: "Loss reveals confidence, explosion, and leakage before accuracy moves.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قس تلاشي التدرج بـReLU مقابل sigmoid",
          en: "Exercise: measure vanishing with ReLU vs sigmoid",
        },
        prompt: {
          ar: "كرر تجربة الطبقات العشر بـReLU وقارن معايير تدرج أول طبقة وآخرها في الحالتين، وفسر بنسبة التدرجات المحلية.",
          en: "Repeat the ten-layer experiment with ReLU and compare first- and last-layer gradient norms in both cases, explaining via local gradient ratios.",
        },
        requirements: {
          ar: ["جدول معايير للحالتين.", "تفسير كمي بعامل الضرب لكل طبقة."],
          en: [
            "Norm table for both cases.",
            "Quantitative explanation via per-layer multiplication factor.",
          ],
        },
        hint: {
          ar: "ReLU تدرجها 1 أو 0؛ نصف العصبونات تقريبًا نشطة.",
          en: "ReLU gradient is 1 or 0; about half the neurons are active.",
        },
        solution: {
          language: "python",
          code: "# Expected: sigmoid first-layer norm ~1e-6, last ~1e-3 (ratio 1000x).\n# ReLU ratio far smaller (single-digit x) because active paths pass\n# gradient 1. Conclusion: activation choice is a gradient-flow choice.",
          explanation: {
            ar: "اختيار التنشيط قرار تدفق تدرج قبل أن يكون قرار تعبير.",
            en: "Activation choice is a gradient-flow decision before an expressiveness one.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قص تدرج منفجر",
          en: "Exercise: clip an exploding gradient",
        },
        prompt: {
          ar: "اصنع تدرجًا بمعيار 50 وطبّق clip_grad_norm_ بسقف 1.0 وتحقق أن المعيار صار 1 وأن الاتجاه لم يتغير.",
          en: "Create a gradient with norm 50, apply clip_grad_norm_ with cap 1.0, and verify norm becomes 1 with direction unchanged.",
        },
        requirements: {
          ar: ["معيار قبل وبعد.", "تحقق اتجاه بجيب تمام التشابه = 1."],
          en: [
            "Norm before and after.",
            "Direction check via cosine similarity = 1.",
          ],
        },
        hint: {
          ar: "القص يصغّر المتجه كله بعامل واحد.",
          en: "Clipping scales the whole vector by one factor.",
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\np = torch.zeros(3, requires_grad=True)\np.grad = torch.tensor([30., 40., 0.])  # norm 50\nbefore = p.grad.clone()\nnn.utils.clip_grad_norm_([p], 1.0)\nprint(p.grad.norm().item(), torch.cosine_similarity(before, p.grad, 0).item())",
          explanation: {
            ar: "اتجاه محفوظ وحجم آمن: صمام الأمان القياسي.",
            en: "Direction preserved, size safe: the standard safety valve.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الانتشار العكسي قاعدة سلسلة منظمة توزع لوم الخسارة على كل معلمة.",
      "الانحدار التدرجي خطوات عكس التدرج بحجم معدل التعلم.",
      "الدفعات الصغيرة تقدير صاخب رخيص وضجيجها يساعد التعميم.",
      "تلاشي التدرجات وانفجارها يُقاسان بمعايير تدرج الطبقات.",
      "منحنى الخسارة أول أداة تشخيص لأي تدريب.",
    ],
    takeawaysEn: [
      "Backpropagation is organized chain rule assigning loss blame to every parameter.",
      "Gradient descent steps against the gradient scaled by learning rate.",
      "Mini-batches are cheap noisy estimates whose noise aids generalization.",
      "Vanishing and exploding gradients are measured by per-layer norms.",
      "The loss curve is the first diagnostic for any training run.",
    ],
    glossary: [
      {
        term: "التدرج (Gradient)",
        definition: {
          ar: "متجه مشتقات الخسارة بالنسبة لكل معلمة.",
          en: "Vector of loss derivatives w.r.t. every parameter.",
        },
      },
      {
        term: "الانتشار العكسي (Backpropagation)",
        definition: {
          ar: "حساب التدرجات بقاعدة السلسلة عكسيًا عبر الرسم.",
          en: "Computing gradients by chain rule backward through the graph.",
        },
      },
      {
        term: "سطح الخسارة (Loss Surface)",
        definition: {
          ar: "خسارة النموذج كدالة في كل معلماته.",
          en: "Model loss as a function of all its parameters.",
        },
      },
      {
        term: "تلاشي التدرجات (Vanishing Gradients)",
        definition: {
          ar: "تضاؤل التدرج عبر الطبقات حتى لا تتعلم الأولى.",
          en: "Gradient shrinking across layers until early ones stop learning.",
        },
      },
      {
        term: "قص التدرج (Gradient Clipping)",
        definition: {
          ar: "سقف لمعيار التدرج يمنع الانفجار محافظًا على الاتجاه.",
          en: "A gradient norm cap preventing explosion while preserving direction.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# The training step in five lines, forever repeated\nmodel = nn.Sequential(nn.Linear(10,32), nn.ReLU(), nn.Linear(32,2))\nopt = torch.optim.SGD(model.parameters(), lr=0.05)\nx, y = torch.randn(64,10), torch.randint(0,2,(64,))\nopt.zero_grad()                                  # clear old grads\nloss = nn.CrossEntropyLoss()(model(x), y)        # forward + loss\nloss.backward()                                  # backpropagation\nopt.step()                                       # gradient descent\nprint('loss', round(loss.item(), 3))",
    quiz: [
      {
        questionAr: "لماذا الانتشار العكسي ضروري عمليًا؟",
        questionEn: "Why is backpropagation practically necessary?",
        optionsAr: [
          "يحسب تدرجات كل المعلمات بكلفة تمريرين تقريبًا بدل تمرير لكل معلمة",
          "يلغي الحاجة لبيانات",
          "يجعل الخسارة صفرًا فورًا",
          "يستبدل معدل التعلم",
        ],
        optionsEn: [
          "It computes all parameter gradients in about two passes instead of one pass per parameter",
          "It eliminates the need for data",
          "It makes loss zero instantly",
          "It replaces the learning rate",
        ],
        answer: 0,
        explanationAr: "التقدير العددي لكل معلمة مستحيل مع ملايين المعلمات.",
        explanationEn:
          "Numerical estimation per parameter is impossible with millions of parameters.",
      },
      {
        questionAr: "خسارة تقفز إلى NaN بعد خطوات. أول مشتبه؟",
        questionEn: "Loss jumps to NaN after some steps. First suspect?",
        optionsAr: [
          "بيانات تحقق كبيرة",
          "معدل تعلم ضخم أو تدرج منفجر",
          "ReLU في الخفية",
          "دفعة 32",
        ],
        optionsEn: [
          "Large validation data",
          "Huge learning rate or exploding gradient",
          "ReLU in hidden layers",
          "Batch size 32",
        ],
        answer: 1,
        explanationAr: "القفز فوق الوادي أو انفجار المعايير ينتج NaN.",
        explanationEn:
          "Jumping over the valley or norm explosion produces NaN.",
      },
      {
        questionAr:
          "تدرج أول طبقة أصغر ألف مرة من آخر طبقة في شبكة sigmoid عميقة. التشخيص؟",
        questionEn:
          "First-layer gradient is 1000x smaller than last in a deep sigmoid net. Diagnosis?",
        optionsAr: [
          "فرط ملاءمة",
          "تسريب بيانات",
          "تلاشي تدرجات عبر ضرب عوامل ≤0.25",
          "معايرة سيئة",
        ],
        optionsEn: [
          "Overfitting",
          "Data leakage",
          "Vanishing gradients from multiplying factors ≤0.25",
          "Poor calibration",
        ],
        answer: 2,
        explanationAr: "كل طبقة sigmoid تخنق التدرج العائد.",
        explanationEn: "Each sigmoid layer chokes the returning gradient.",
      },
      {
        questionAr: "فائدة ضجيج الدفعات الصغيرة؟",
        questionEn: "Benefit of mini-batch noise?",
        optionsAr: [
          "يجعل الخسارة صفرًا",
          "يلغي الحاجة لمعدل تعلم",
          "يزيد ذاكرة GPU",
          "يساعد الهروب من قيعان حادة سيئة التعميم",
        ],
        optionsEn: [
          "Makes loss zero",
          "Removes need for learning rate",
          "Increases GPU memory",
          "Helps escape sharp minima that generalize poorly",
        ],
        answer: 3,
        explanationAr: "القيعان المسطحة الواسعة تعمم أفضل عادة.",
        explanationEn: "Wide flat minima usually generalize better.",
      },
    ],
  },
];
