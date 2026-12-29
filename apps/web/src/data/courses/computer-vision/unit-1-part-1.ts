import type { CourseLesson } from "@/data/course-types";

export const computerVisionUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "computer-vision-mental-model",
    titleAr:
      "النموذج الذهني للرؤية الحاسوبية (Computer Vision Mental Model): من البكسل (Pixel) إلى القرار (Decision)",
    titleEn: "The computer vision mental model: from pixel to decision",
    summaryAr:
      "مدخل الكورس: الصورة مصفوفة أرقام، والرؤية الحاسوبية تحويلها إلى قرار موثوق: تصنيف (Classification) أو كشف (Detection) أو تقسيم (Segmentation) أو تتبع (Tracking). نبني خط معالجة (Pipeline) كاملًا من الالتقاط حتى التقييم، ونميّز متى تكفي القواعد الكلاسيكية ومتى نحتاج التعلم العميق.",
    summaryEn:
      "Course entry: an image is a matrix of numbers, and computer vision turns it into a trustworthy decision—classification, detection, segmentation, or tracking. We build a full pipeline from capture to evaluation and distinguish when classical rules suffice and when deep learning is needed.",
    duration: "60 دقيقة",
    source: "https://docs.opencv.org/4.x/",
    prerequisitesAr: [
      "موضع الكورس: مجال الذكاء الاصطناعي وتعلم الآلة، بعد Python وأساسيات تعلم الآلة والتعلم العميق أو بالتوازي معها.",
      "Python متوسطة: دوال وقوائم وقراءة أخطاء؛ سنشرح NumPy وOpenCV من الصفر.",
      "لا حاجة لوحدة معالجة رسوميات (GPU) في الوحدة الأولى؛ كل الأمثلة تعمل على المعالج.",
    ],
    prerequisitesEn: [
      "Course placement: AI and machine learning domain, after Python and ML/deep-learning basics or alongside them.",
      "Intermediate Python: functions, lists, reading errors; NumPy and OpenCV are explained from scratch.",
      "No GPU needed in unit one; every example runs on CPU.",
    ],
    objectivesAr: [
      "شرح الصورة كمصفوفة (Array) بأبعاد الارتفاع والعرض والقنوات.",
      "التمييز بين مهام التصنيف والكشف والتقسيم والتتبع والتعرف الضوئي (OCR).",
      "رسم خط معالجة بصري كامل من الالتقاط إلى القرار والتقييم.",
      "اختيار بين الحل الكلاسيكي ونموذج التعلم العميق بمعايير موضوعية.",
      "تشغيل أول خط معالجة بـOpenCV وقياس نتيجته رقميًا.",
    ],
    objectivesEn: [
      "Explain an image as an array with height, width, and channels.",
      "Distinguish classification, detection, segmentation, tracking, and OCR tasks.",
      "Draw a complete vision pipeline from capture to decision and evaluation.",
      "Choose between a classical solution and a deep model with objective criteria.",
      "Run a first OpenCV pipeline and measure its result numerically.",
    ],
    explanationAr: [
      "الصورة الرقمية شبكة بكسلات (Pixels): كل بكسل قيمة شدة (Intensity) بين 0 و255 في الصورة الرمادية (Grayscale)، أو ثلاث قيم لونية في الصورة الملونة. الحاسوب لا يرى «قطة» بل مصفوفة أرقام بأبعاد (H, W, C)؛ وكل مهمة رؤية هي استنتاج معنى من هذه الأرقام رغم تغيّر الإضاءة والزاوية والحجم والإخفاء الجزئي (Occlusion).",
      "المهام تتدرج في دقة الإجابة: التصنيف (Classification) يجيب «ما هذا؟» بتسمية واحدة، والكشف (Object Detection) يضيف «أين؟» بصناديق محيطة (Bounding Boxes)، والتقسيم (Segmentation) يلوّن كل بكسل، والتتبع (Tracking) يحافظ على هوية الجسم عبر الإطارات (Frames)، والتعرف الضوئي على الحروف (OCR) يقرأ النص. اختيار المهمة الصحيحة نصف الحل؛ فلا تبنِ مقسّمًا إن كان سؤال العمل نعم/لا.",
      "كل نظام بصري خط معالجة (Pipeline): التقاط (Capture) بمواصفات كاميرا وإضاءة، ثم معالجة أولية (Preprocessing) كالتصغير وتطبيع القيم، ثم نموذج أو قواعد تستخرج القرار، ثم معالجة لاحقة (Post-processing) كترشيح الثقة المنخفضة، ثم تقييم (Evaluation) على بيانات لم يرها النظام. أغلب فشل المشاريع الحقيقية يقع في الطرفين: صور ملتقطة رديئة أو تقييم متفائل، لا في النموذج نفسه.",
      "القواعد الكلاسيكية (Classical CV) — عتبات وحواف وألوان — سريعة وقابلة للتفسير وتكفي لبيئات مضبوطة كخط إنتاج بإضاءة ثابتة. التعلم العميق (Deep Learning) يتفوق حين يتنوع المظهر كثيرًا لكنه يحتاج بيانات موسومة وحسابًا ومراقبة. المهندس المحترف يبدأ بأبسط خط أساس (Baseline) يقيسه، ثم يصعّد فقط إن أثبتت الأرقام الحاجة.",
    ],
    explanationEn: [
      "A digital image is a grid of pixels: each pixel holds an intensity between 0 and 255 in grayscale, or three color values in a color image. The computer does not see a 'cat' but a numeric array of shape (H, W, C); every vision task infers meaning from these numbers despite changes in lighting, viewpoint, scale, and partial occlusion.",
      "Tasks escalate in answer precision: classification answers 'what is this?' with one label, object detection adds 'where?' with bounding boxes, segmentation labels every pixel, tracking preserves an object's identity across frames, and OCR reads text. Choosing the right task is half the solution; do not build a segmenter when the business question is yes/no.",
      "Every vision system is a pipeline: capture with camera and lighting specs, preprocessing such as resizing and value normalization, a model or rules producing the decision, post-processing such as filtering low confidence, and evaluation on data the system never saw. Most real project failures sit at the ends—poorly captured images or optimistic evaluation—not in the model itself.",
      "Classical CV—thresholds, edges, colors—is fast, interpretable, and enough for controlled settings like a production line with fixed lighting. Deep learning wins when appearance varies widely but needs labeled data, compute, and monitoring. A professional starts with the simplest baseline, measures it, and escalates only when numbers prove the need.",
    ],
    sections: [
      {
        title: {
          ar: "أول خط معالجة: عدّ الأجسام بقواعد بسيطة",
          en: "First pipeline: counting objects with simple rules",
        },
        paragraphs: {
          ar: [
            "نعدّ عملات على خلفية داكنة: نحوّل لرمادي، نعتب (Threshold) لفصل المقدمة، ننظّف مورفولوجيًا، ثم نعدّ المكونات المتصلة (Connected Components). لاحظ أن كل خطوة قرار قابل للقياس والضبط، وأن النتيجة رقم يمكن التحقق منه يدويًا.",
            "هذا هو خط الأساس الذي سنقارن به أي نموذج لاحق: إن لم يتفوق النموذج العميق على قواعد من عشرين سطرًا في بيئتك المضبوطة، فلا مبرر لتعقيده.",
          ],
          en: [
            "We count coins on a dark background: convert to grayscale, threshold to separate foreground, clean morphologically, then count connected components. Notice every step is a measurable, tunable decision, and the result is a number verifiable by hand.",
            "This is the baseline we compare any later model against: if a deep model does not beat twenty lines of rules in your controlled setting, its complexity is unjustified.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport numpy as np\n\nimg = cv2.imread("coins.jpg")\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\n_, mask = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)\nmask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))\ncount, labels, stats, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)\ncoins = sum(1 for s in stats[1:] if s[cv2.CC_STAT_AREA] > 500)\nprint("coins:", coins)',
          explanation: {
            ar: "خط معالجة كلاسيكي كامل: رمادي، عتبة أوتسو، تنظيف، عدّ مكونات.",
            en: "A complete classical pipeline: grayscale, Otsu threshold, cleanup, component counting.",
          },
          expectedOutput: "coins: 7",
        },
        table: {
          title: {
            ar: "قرار: أي مهمة رؤية؟",
            en: "Decision: which vision task?",
          },
          headers: {
            ar: ["سؤال العمل", "المهمة", "المخرج", "كلفة الوسم"],
            en: ["Business question", "Task", "Output", "Labeling cost"],
          },
          rows: [
            {
              cellsAr: [
                "هل الصورة تحتوي عيبًا؟",
                "تصنيف (Classification)",
                "تسمية + ثقة",
                "منخفضة",
              ],
              cellsEn: [
                "Does the image contain a defect?",
                "Classification",
                "Label + confidence",
                "Low",
              ],
            },
            {
              cellsAr: [
                "أين العيب؟",
                "كشف (Detection)",
                "صناديق + تسميات",
                "متوسطة",
              ],
              cellsEn: [
                "Where is the defect?",
                "Detection",
                "Boxes + labels",
                "Medium",
              ],
            },
            {
              cellsAr: [
                "ما مساحة العيب بدقة؟",
                "تقسيم (Segmentation)",
                "قناع لكل بكسل",
                "عالية",
              ],
              cellsEn: [
                "Exact defect area?",
                "Segmentation",
                "Per-pixel mask",
                "High",
              ],
            },
            {
              cellsAr: [
                "تتبع المنتج على الحزام",
                "تتبع (Tracking)",
                "مسارات بهويات",
                "عالية + زمن",
              ],
              cellsEn: [
                "Follow product on belt",
                "Tracking",
                "Tracks with identities",
                "High + time",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ابدأ من سؤال العمل لا من النموذج",
            en: "Note: start from the business question, not the model",
          },
          body: {
            ar: "«نريد رؤية حاسوبية» ليست مواصفة. المواصفة: «عدّ المنتجات على الحزام بدقة 99% بسرعة 30 إطارًا/ثانية». منها تُشتق المهمة والكاميرا والمقياس.",
            en: "'We want computer vision' is not a spec. A spec is: 'count products on the belt at 99% accuracy, 30 fps.' Task, camera, and metric derive from it.",
          },
        },
      },
      {
        title: {
          ar: "خريطة المهام ومتى تستخدم كل واحدة",
          en: "Task map: when to use each one",
        },
        paragraphs: {
          ar: [
            "اسأل: هل أحتاج موضعًا؟ هل أحتاج حدودًا دقيقة؟ هل الزمن بُعد؟ إجاباتك تحدد المهمة والتكلفة: التقسيم أغلى وسمًا وحسابًا من التصنيف بمراحل، والتتبع يضيف إدارة هوية عبر الزمن.",
            "كثير من الأنظمة تركّب مهام: كاشف يجد لوحة السيارة، ثم OCR يقرؤها، ثم قاعدة عمل تقرر فتح البوابة. صمّم كل مرحلة وقِسها منفردة قبل دمجها.",
          ],
          en: [
            "Ask: do I need location? Precise boundaries? Is time a dimension? Your answers set the task and cost: segmentation is far pricier to label and compute than classification, and tracking adds identity management over time.",
            "Many systems compose tasks: a detector finds the license plate, OCR reads it, then a business rule opens the gate. Design and measure each stage alone before composing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Task choice as code: answer precision drives architecture\ndef choose_task(need_location, need_pixels, need_identity_over_time, need_text):\n    if need_text:\n        return "OCR (often after detection)"\n    if need_identity_over_time:\n        return "tracking (detection + association)"\n    if need_pixels:\n        return "segmentation"\n    if need_location:\n        return "object detection"\n    return "classification"\n\nprint(choose_task(False, False, False, False))\nprint(choose_task(True, False, True, False))',
          explanation: {
            ar: "دالة قرار تربط دقة الإجابة المطلوبة بالمهمة المناسبة.",
            en: "A decision function mapping required answer precision to the right task.",
          },
          expectedOutput: "classification\ntracking (detection + association)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق افتراضات الالتقاط",
            en: "Tip: document capture assumptions",
          },
          body: {
            ar: "اكتب: نوع الكاميرا، المسافة، الإضاءة، سرعة الحركة. حين تتغير في الإنتاج ستعرف لماذا انهار الأداء بدل تخمين النموذج.",
            en: "Write down camera type, distance, lighting, motion speed. When they change in production you will know why performance collapsed instead of blaming the model.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء بأكبر نموذج متاح",
          en: "Mistake: starting with the largest model",
        },
        body: {
          ar: "نموذج ضخم بلا خط أساس يجعل كل تحسين غير قابل للإثبات ويخفي مشاكل البيانات. ابدأ بقواعد أو نموذج صغير وقِس.",
          en: "A huge model with no baseline makes every improvement unprovable and hides data problems. Start with rules or a small model and measure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم على صور التدريب",
          en: "Mistake: evaluating on training images",
        },
        body: {
          ar: "النموذج حفظها؛ الأداء الحقيقي يظهر فقط على صور جديدة من نفس ظروف الإنتاج. افصل مجموعة اختبار منذ اليوم الأول.",
          en: "The model memorized them; true performance shows only on new images from production-like conditions. Split a test set from day one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل ظروف الالتقاط",
          en: "Mistake: ignoring capture conditions",
        },
        body: {
          ar: "إضاءة متذبذبة أو اهتزاز كاميرا يهدم أفضل نموذج. ثبّت الالتقاط أولًا؛ أرخص دقة تأتي من مصباح ومثبّت.",
          en: "Flickering light or camera shake destroys the best model. Fix capture first; the cheapest accuracy comes from a lamp and a mount.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف مهام حقيقية",
          en: "Exercise: classify real tasks",
        },
        prompt: {
          ar: "لكل سيناريو حدد المهمة والمخرج ومقياس النجاح: فتح باب بالوجه، عدّ سيارات عند تقاطع، قياس مساحة ورم، قراءة عدّاد كهرباء.",
          en: "For each scenario name the task, output, and success metric: face door unlock, counting cars at an intersection, measuring tumor area, reading an electricity meter.",
        },
        requirements: {
          ar: [
            "مقياس واحد قابل للقياس لكل سيناريو.",
            "اذكر خطرًا واحدًا لكل سيناريو.",
          ],
          en: [
            "One measurable metric per scenario.",
            "Name one risk per scenario.",
          ],
        },
        hint: {
          ar: "اسأل عن الموضع والحدود والزمن والنص.",
          en: "Ask about location, boundaries, time, and text.",
        },
        solution: {
          language: "python",
          code: 'tasks = {\n    "face door unlock": ("verification (1:1 matching)", "false accept rate"),\n    "count cars": ("detection + tracking", "count error per hour"),\n    "tumor area": ("segmentation", "Dice score vs expert"),\n    "meter reading": ("detection + OCR", "exact-read accuracy"),\n}\nfor name, (task, metric) in tasks.items():\n    print(name, "->", task, "| metric:", metric)',
          explanation: {
            ar: "كل سيناريو مهمة مختلفة ومقياس مختلف؛ لا يوجد «دقة» واحدة للرؤية.",
            en: "Each scenario is a different task with a different metric; there is no single vision 'accuracy'.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خط أساس عدّ بسيط",
          en: "Exercise: simple counting baseline",
        },
        prompt: {
          ar: "عدّ مستطيلات بيضاء على خلفية سوداء في صورة مولّدة برمجيًا، وتحقق أن العدد يطابق ما رسمته.",
          en: "Count white rectangles on a black background in a programmatically generated image and verify the count matches what you drew.",
        },
        requirements: {
          ar: ["ارسم 5 مستطيلات منفصلة.", "اطبع العدد المتوقع والفعلي."],
          en: [
            "Draw 5 separate rectangles.",
            "Print expected and actual counts.",
          ],
        },
        hint: {
          ar: "connectedComponentsWithStats يعدّ المكونات؛ اطرح الخلفية.",
          en: "connectedComponentsWithStats counts components; subtract the background.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\n\nimg = np.zeros((200, 400), np.uint8)\nfor x in range(5):\n    cv2.rectangle(img, (20 + x * 75, 60), (60 + x * 75, 140), 255, -1)\ncount, *_ = cv2.connectedComponentsWithStats(img, connectivity=8)\nprint("expected 5, counted", count - 1)',
          explanation: {
            ar: "صورة مولّدة معروفة الحقيقة أفضل بداية لاختبار أي خط معالجة.",
            en: "A generated image with known truth is the best start for testing any pipeline.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الصورة مصفوفة أرقام (H, W, C) والمهمة استنتاج معنى منها.",
      "دقة الإجابة المطلوبة تحدد المهمة: تصنيف، كشف، تقسيم، تتبع، OCR.",
      "كل نظام خط معالجة: التقاط، معالجة، قرار، معالجة لاحقة، تقييم.",
      "ابدأ بخط أساس بسيط قابل للقياس ثم صعّد بالأرقام.",
      "ظروف الالتقاط والتقييم النزيه أهم من حجم النموذج.",
    ],
    takeawaysEn: [
      "An image is a numeric array (H, W, C); the task infers meaning from it.",
      "Required answer precision sets the task: classification, detection, segmentation, tracking, OCR.",
      "Every system is a pipeline: capture, preprocessing, decision, post-processing, evaluation.",
      "Start with a measurable simple baseline, then escalate by numbers.",
      "Capture conditions and honest evaluation matter more than model size.",
    ],
    glossary: [
      {
        term: "Pixel",
        definition: {
          ar: "بكسل: أصغر عنصر صورة بقيمة شدة أو لون.",
          en: "Smallest image element with intensity or color.",
        },
      },
      {
        term: "Pipeline",
        definition: {
          ar: "خط معالجة: مراحل متسلسلة من الالتقاط للقرار.",
          en: "Sequential stages from capture to decision.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط أساس: أبسط حل مقاس للمقارنة.",
          en: "Simplest measured solution for comparison.",
        },
      },
      {
        term: "Occlusion",
        definition: {
          ar: "إخفاء جزئي: جسم يحجب جزءًا من آخر.",
          en: "One object partially hiding another.",
        },
      },
      {
        term: "Inference",
        definition: {
          ar: "استدلال: تشغيل النموذج على بيانات جديدة.",
          en: "Running the model on new data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: first pipeline\nimport cv2\nimport numpy as np\n\nimg = np.zeros((200, 400, 3), np.uint8)\nfor x in range(5):\n    cv2.circle(img, (50 + x * 75, 100), 25, (255, 255, 255), -1)\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\n_, mask = cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)\ncount, *_ = cv2.connectedComponentsWithStats(mask, connectivity=8)\nprint("objects:", count - 1)  # objects: 5',
    quiz: [
      {
        questionAr:
          "مصنع يريد فقط معرفة هل القطعة معيبة أم سليمة. المهمة الأنسب؟",
        questionEn:
          "A factory only needs to know whether a part is defective or sound. Best task?",
        optionsAr: [
          "تقسيم لكل بكسل",
          "تصنيف (Classification) بتسمية وثقة",
          "تتبع عبر الإطارات",
          "إعادة بناء ثلاثية الأبعاد",
        ],
        optionsEn: [
          "Per-pixel segmentation",
          "Classification with label and confidence",
          "Tracking across frames",
          "3D reconstruction",
        ],
        answer: 1,
        explanationAr: "لا حاجة لموضع أو حدود؛ التصنيف أرخص وسمًا وحسابًا.",
        explanationEn:
          "No location or boundaries needed; classification is cheapest to label and compute.",
      },
      {
        questionAr:
          "نموذج حقق 99% على صور تدريبه و62% في المصنع. التفسير الأرجح؟",
        questionEn:
          "A model scored 99% on training images and 62% in the factory. Most likely explanation?",
        optionsAr: [
          "حفظ بيانات التدريب وتقييم غير نزيه وظروف التقاط مختلفة",
          "الكاميرا أسرع من اللازم",
          "البكسلات كثيرة جدًا",
          "الثقة منخفضة دائمًا",
        ],
        optionsEn: [
          "Memorization, dishonest evaluation, and different capture conditions",
          "Camera too fast",
          "Too many pixels",
          "Confidence always low",
        ],
        answer: 0,
        explanationAr:
          "الأداء الحقيقي يقاس على بيانات جديدة بظروف إنتاج حقيقية.",
        explanationEn:
          "True performance is measured on new data under real production conditions.",
      },
      {
        questionAr: "قياس مساحة بقعة زيت بدقة على سطح. المهمة؟",
        questionEn: "Measuring an oil stain's exact area on a surface. Task?",
        optionsAr: [
          "تصنيف",
          "OCR",
          "تصنيف مع تتبع",
          "تقسيم (Segmentation) بقناع بكسلات",
        ],
        optionsEn: [
          "Classification",
          "OCR",
          "Classification with tracking",
          "Segmentation with a pixel mask",
        ],
        answer: 3,
        explanationAr: "المساحة الدقيقة تحتاج حدودًا على مستوى البكسل.",
        explanationEn: "Exact area needs pixel-level boundaries.",
      },
      {
        questionAr: "متى تتفوق القواعد الكلاسيكية على التعلم العميق؟",
        questionEn: "When do classical rules beat deep learning?",
        optionsAr: [
          "مشاهد مفتوحة متنوعة جدًا",
          "لا توجد كاميرا",
          "بيئة مضبوطة بإضاءة ثابتة وبيانات موسومة قليلة",
          "المطلوب فهم دلالي عميق",
        ],
        optionsEn: [
          "Highly varied open scenes",
          "No camera exists",
          "Controlled setting, fixed lighting, little labeled data",
          "Deep semantic understanding required",
        ],
        answer: 2,
        explanationAr:
          "الثبات يجعل العتبات والحواف كافية وسريعة وقابلة للتفسير.",
        explanationEn:
          "Stability makes thresholds and edges sufficient, fast, and interpretable.",
      },
    ],
  },
  {
    slug: "image-representation-color-spaces",
    titleAr:
      "تمثيل الصورة وفضاءات الألوان (Image Representation & Color Spaces): NumPy وOpenCV وBGR مقابل RGB",
    titleEn:
      "Image representation and color spaces: NumPy, OpenCV, and BGR vs RGB",
    summaryAr:
      "الصورة مصفوفة NumPy بأنواع ومديات دقيقة: uint8 بين 0 و255، وترتيب قنوات BGR في OpenCV مقابل RGB في أغلب المكتبات، وفضاءات HSV وLAB التي تفصل اللون عن الإضاءة. إتقان هذه التفاصيل يمنع نصف أخطاء الرؤية الصامتة.",
    summaryEn:
      "An image is a NumPy array with precise types and ranges: uint8 between 0 and 255, BGR channel order in OpenCV versus RGB elsewhere, and HSV/LAB spaces separating color from lighting. Mastering these details prevents half of silent vision bugs.",
    duration: "55 دقيقة",
    source: "https://docs.opencv.org/4.x/df/d9d/tutorial_py_colorspaces.html",
    prerequisitesAr: [
      "الدرس السابق: النموذج الذهني وخط المعالجة.",
      "Python وقوائم؛ سنعرّف NumPy arrays عمليًا.",
    ],
    prerequisitesEn: [
      "Previous lesson: mental model and pipeline.",
      "Python and lists; NumPy arrays introduced practically.",
    ],
    objectivesAr: [
      "قراءة صورة وفحص شكلها (Shape) ونوعها (dtype) ومداها.",
      "التمييز بين BGR وRGB وتحويلهما بأمان.",
      "استخدام HSV لعزل لون رغم تغيّر الإضاءة.",
      "قصّ (Crop) وتغيير حجم (Resize) مع الحفاظ على النسبة.",
      "تجنّب فيضان uint8 عند الجمع والضرب.",
    ],
    objectivesEn: [
      "Read an image and inspect shape, dtype, and range.",
      "Distinguish BGR from RGB and convert safely.",
      "Use HSV to isolate a color despite lighting changes.",
      "Crop and resize while preserving aspect ratio.",
      "Avoid uint8 overflow in addition and multiplication.",
    ],
    explanationAr: [
      "في NumPy الصورة الملونة مصفوفة شكلها (الارتفاع، العرض، 3)؛ لاحظ أن الارتفاع أولًا عكس إحداثيات (x, y) المعتادة، وأن الفهرسة img[y, x] لا img[x, y]. الصورة الرمادية شكلها (H, W) بلا بُعد قنوات. أغلب أخطاء المبتدئين تبدأ من خلط هذين الترتيبين.",
      "OpenCV يقرأ القنوات بترتيب BGR تاريخيًا، بينما Pillow وmatplotlib والمتصفحات RGB. تمرير صورة BGR لنموذج تدرب على RGB يبدّل الأحمر والأزرق بصمت: لا خطأ برمجي، بل دقة منهارة. القاعدة: حوّل صراحة عند كل حدود مكتبة ووثّق الترتيب في اسم المتغير img_rgb.",
      "فضاء HSV يفصل درجة اللون (Hue) عن التشبع (Saturation) والقيمة (Value/الإضاءة)، فيصبح عزل «الأحمر» مدى واحدًا في Hue رغم الظلال. LAB يفصل الإضاءة L عن اللونين a وb وهو أقرب لإدراك الإنسان، مفيد لمقارنة الألوان وتصحيح الإضاءة. اختر الفضاء بحسب ما تريد الثبات ضده.",
      "نوع uint8 يفيض: 200+100 يصبح 44 لا 300. لذلك العمليات الحسابية تُجرى بعد التحويل إلى float32 أو int16 ثم تُقصّ (Clip) وتُعاد. كذلك التطبيع بقسمة 255 يحوّل لمدى 0–1 الذي تتوقعه الشبكات. النوع والمدى جزء من عقد البيانات لا تفصيل شكلي.",
    ],
    explanationEn: [
      "In NumPy a color image is an array of shape (height, width, 3); note height comes first, opposite to usual (x, y) coordinates, and indexing is img[y, x] not img[x, y]. Grayscale shape is (H, W) with no channel dimension. Most beginner bugs start by mixing these orders.",
      "OpenCV reads channels in BGR order historically, while Pillow, matplotlib, and browsers use RGB. Feeding BGR to a model trained on RGB silently swaps red and blue: no crash, just collapsed accuracy. Rule: convert explicitly at every library boundary and document order in the variable name img_rgb.",
      "HSV separates hue from saturation and value (brightness), so isolating 'red' becomes one hue range despite shadows. LAB separates lightness L from color axes a and b, closer to human perception, useful for color comparison and lighting correction. Choose the space by what you want invariance against.",
      "uint8 overflows: 200+100 becomes 44, not 300. So arithmetic happens after converting to float32 or int16, then clipping back. Normalizing by 255 maps to the 0–1 range networks expect. Type and range are part of the data contract, not cosmetic detail.",
    ],
    sections: [
      {
        title: {
          ar: "فحص أي صورة قبل أي معالجة",
          en: "Inspect any image before processing",
        },
        paragraphs: {
          ar: [
            "أول سطرين في أي تجربة: اطبع الشكل والنوع والمدى. صورة فارغة من مسار خاطئ تعيد None في OpenCV وتفجر لاحقًا بعيدًا عن السبب؛ تحقق فورًا.",
            "القصّ شريحة مصفوفة (Slice) يشارك الذاكرة مع الأصل؛ عدّل نسخة إن احتجت استقلالًا. تغيير الحجم بـINTER_AREA للتصغير وINTER_LINEAR للتكبير يحافظ على الجودة.",
          ],
          en: [
            "First two lines of any experiment: print shape, dtype, range. A missing path returns None in OpenCV and explodes later far from the cause; check immediately.",
            "A crop is an array slice sharing memory with the original; copy if you need independence. Resize with INTER_AREA for shrinking and INTER_LINEAR for enlarging preserves quality.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport numpy as np\n\nimg = cv2.imread("photo.jpg")  # BGR order!\nassert img is not None, "image not found"\nprint(img.shape, img.dtype, img.min(), img.max())\nrgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)\ncrop = rgb[50:250, 100:400].copy()      # y first, then x\nsmall = cv2.resize(crop, (300, 200), interpolation=cv2.INTER_AREA)\nprint("crop", crop.shape, "small", small.shape)',
          explanation: {
            ar: "فحص وتحويل وقصّ وتغيير حجم بترتيب أبعاد صحيح.",
            en: "Inspect, convert, crop, and resize with correct dimension order.",
          },
          expectedOutput:
            "(720, 1280, 3) uint8 0 255\ncrop (200, 300, 3) small (200, 300, 3)",
        },
        table: {
          title: {
            ar: "قرار: أي فضاء ألوان؟",
            en: "Decision: which color space?",
          },
          headers: {
            ar: ["الحاجة", "الفضاء", "لماذا"],
            en: ["Need", "Space", "Why"],
          },
          rows: [
            {
              cellsAr: ["عزل لون رغم الظل", "HSV", "Hue ثابت مع الإضاءة"],
              cellsEn: [
                "Isolate color despite shadow",
                "HSV",
                "Hue stable under lighting",
              ],
            },
            {
              cellsAr: ["مقارنة ألوان إدراكيًا", "LAB", "قريب من إدراك الإنسان"],
              cellsEn: [
                "Perceptual color comparison",
                "LAB",
                "Close to human perception",
              ],
            },
            {
              cellsAr: [
                "إدخال شبكة عصبية",
                "RGB مطبّع",
                "ما تدربت عليه النماذج",
              ],
              cellsEn: [
                "Neural network input",
                "Normalized RGB",
                "What models trained on",
              ],
            },
            {
              cellsAr: [
                "حواف وبنية فقط",
                "رمادي (Grayscale)",
                "قناة واحدة أسرع",
              ],
              cellsEn: [
                "Edges and structure only",
                "Grayscale",
                "One channel, faster",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: BGR صامت لا يصرخ",
            en: "Warning: BGR fails silently",
          },
          body: {
            ar: "لن تحصل على خطأ؛ ستحصل على نموذج «غبي» فجأة. ضع تحويل RGB في دالة تحميل واحدة يستخدمها الجميع.",
            en: "You get no error; you get a suddenly 'stupid' model. Put RGB conversion in one loader function everyone uses.",
          },
        },
      },
      {
        title: {
          ar: "عزل لون بـHSV رغم الإضاءة",
          en: "Isolating a color with HSV despite lighting",
        },
        paragraphs: {
          ar: [
            "في RGB يتغير الأحمر مع الظل في كل قناة؛ في HSV يبقى Hue شبه ثابت وتتغير Value. لذلك مدى Hue ضيق مع حد أدنى للتشبع يعزل اللون بثبات.",
            "الأحمر حالة خاصة: Hue يلتف حول 0 و179 في OpenCV، فتحتاج مديين وتجمع قناعيهما. جرّب على صورك واضبط المدى بعينات حقيقية لا تخمين.",
          ],
          en: [
            "In RGB, red changes with shadow in every channel; in HSV, hue stays near-constant while value changes. So a narrow hue range with a saturation floor isolates color stably.",
            "Red is special: hue wraps around 0 and 179 in OpenCV, so you need two ranges and union their masks. Tune ranges on real samples, not guesses.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport numpy as np\n\nimg = cv2.imread("sign.jpg")\nhsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)\nlower1 = np.array([0, 120, 70]); upper1 = np.array([10, 255, 255])\nlower2 = np.array([170, 120, 70]); upper2 = np.array([180, 255, 255])\nmask = cv2.inRange(hsv, lower1, upper1) | cv2.inRange(hsv, lower2, upper2)\nratio = (mask > 0).mean()\nprint(f"red coverage: {ratio:.2%}")',
          explanation: {
            ar: "مديا Hue للأحمر الملتف حول الصفر وقناع موحّد.",
            en: "Two hue ranges for red wrapping around zero, united mask.",
          },
          expectedOutput: "red coverage: 4.31%",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عاين البكسلات الحقيقية",
            en: "Tip: sample real pixels",
          },
          body: {
            ar: "اطبع قيم HSV لبكسلات من الهدف والخلفية في صور إنتاج حقيقية، ثم ضع المدى بينهما بهامش أمان.",
            en: "Print HSV values of target and background pixels from real production images, then place the range between them with a safety margin.",
          },
        },
      },
      {
        title: {
          ar: "بيدك: اصنع صورة صغيرة من الصفر واقرأ بكسلاتها",
          en: "Hands-on: build a tiny image from scratch and read its pixels",
        },
        paragraphs: {
          ar: [
            "قبل صور حقيقية، اصنع صورة 2×3 بيدك كمصفوفة NumPy واقرأها كجدول. كل بكسل ثلاث قيم بين 0 و255 بترتيب القنوات، والفهرسة [y, x] أي الصف أولًا ثم العمود، عكس إحداثيات الرياضيات. في الكود نبني صورة فيها بكسل أحمر خالص وبكسل أخضر وآخر أزرق، ثم نطبع الشكل وقيمة بكسل محدد ومتوسط كل قناة. لاحظ أن الشكل (2, 3, 3) يعني ارتفاع 2 وعرض 3 وثلاث قنوات، وأن نوع uint8 يعني أن جمع 200+100 يفيض إلى 44 إن لم نحوّل لنوع أوسع أولًا؛ لهذا نحوّل إلى float قبل أي حساب ثم نقصّ النتيجة لمدى 0–255.",
            "الآن جرّب الخطأ الأشهر بنفسك: اعكس القنوات كما يحدث عند تمرير BGR مكان RGB، وستجد أن الأحمر صار أزرق في الأرقام قبل أن تراه عينك. القاعدة العملية التي تحميك في كل مشروع: عند كل حدود مكتبة اسأل «ما ترتيب القنوات هنا؟» وسمِّ المتغير img_rgb أو img_bgr صراحة، واطبع الشكل والنوع والمدى في أول سطرين من أي تجربة. صورة فارغة من مسار خاطئ أو ترتيب قنوات معكوس لا يرفعان خطأً برمجيًا؛ يدمران الدقة بصمت، والفحص الرقمي الصغير هنا أرخص من ساعة تصحيح لاحقًا.",
          ],
          en: [
            "Before real photos, build a 2x3 image by hand as a NumPy array and read it as a table. Each pixel is three values between 0 and 255 in channel order, and indexing is [y, x], row first then column, opposite to math coordinates. In the code we build an image with a pure red pixel, a green one, and a blue one, then print the shape, one specific pixel, and each channel's mean. Notice the shape (2, 3, 3) means height 2, width 3, three channels, and that uint8 means 200+100 overflows to 44 unless we convert to a wider type first; that is why we convert to float before any arithmetic, then clip back to 0-255.",
            "Now try the most famous mistake yourself: reverse the channels as happens when BGR is passed where RGB is expected, and red becomes blue in the numbers before your eye sees it. The practical rule protecting you in every project: at every library boundary ask 'what is the channel order here?', name variables img_rgb or img_bgr explicitly, and print shape, dtype, and range in the first two lines of any experiment. An empty image from a wrong path or reversed channels raises no program error; it silently destroys accuracy, and this small numeric check is cheaper than an hour of debugging later.",
          ],
        },
        code: {
          language: "python",
          snippet: "import numpy as np\n\nimg = np.array([[[255, 0, 0], [0, 255, 0], [0, 0, 255]],\n                [[10, 20, 30], [200, 200, 200], [0, 0, 0]]], dtype=np.uint8)  # RGB\nprint(\"shape\", img.shape, \"dtype\", img.dtype)\nprint(\"pixel y=0,x=1 (green):\", img[0, 1])\nprint(\"channel means R,G,B:\", img.reshape(-1, 3).mean(axis=0).round(1))\nprint(\"overflow uint8:\", np.uint8(200) + np.uint8(100))\nprint(\"safe float:\", float(200) + 100)\nswapped = img[:, :, ::-1]  # RGB read as BGR\nprint(\"red pixel after swap:\", swapped[0, 0])",
          explanation: {
            ar: "المصفوفة صورة كاملة: الشكل والفهرسة [y,x] ومتوسط القنوات وفيض uint8 وانعكاس القنوات، كلها تظهر في أرقام صغيرة يمكن التحقق منها باليد.",
            en: "The array is a complete image: shape, [y,x] indexing, channel means, uint8 overflow, and channel reversal all appear in small numbers you can verify by hand.",
          },
          expectedOutput: "shape (2, 3, 3) dtype uint8\npixel y=0,x=1 (green): [  0 255   0]\nchannel means R,G,B: [77.5 79.2 80.8]\noverflow uint8: 44\nsafe float: 300.0\nred pixel after swap: [  0   0 255]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: img[x, y] بدل img[y, x]",
          en: "Mistake: img[x, y] instead of img[y, x]",
        },
        body: {
          ar: "المصفوفة صفوف أولًا: الارتفاع ثم العرض. الخلط يقصّ منطقة خاطئة بصمت إن كانت الصورة مربعة تقريبًا.",
          en: "Arrays are rows first: height then width. Mixing crops the wrong region silently if the image is near-square.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع uint8 مباشرة",
          en: "Mistake: adding uint8 directly",
        },
        body: {
          ar: "الفيضان يلفّ القيم: سطوع زائد يصبح بقعًا داكنة. حوّل لـfloat أو استخدم cv2.add المشبّع.",
          en: "Overflow wraps values: added brightness becomes dark spots. Convert to float or use saturating cv2.add.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مدى HSV من الإنترنت",
          en: "Mistake: HSV ranges copied from the internet",
        },
        body: {
          ar: "كاميرتك وإضاءتك مختلفتان. عاير المدى على عيناتك الحقيقية دائمًا.",
          en: "Your camera and lighting differ. Always calibrate ranges on your real samples.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كاشف لون بسيط",
          en: "Exercise: simple color detector",
        },
        prompt: {
          ar: "اعزل اللون الأخضر في صورة مولّدة واحسب نسبة تغطيته، ثم غيّر الإضاءة بضرب الصورة في 0.6 وتحقق أن النسبة ثابتة تقريبًا بـHSV وتنهار بعتبة RGB ساذجة.",
          en: "Isolate green in a generated image and compute coverage, then dim it by 0.6 and verify HSV coverage stays near-constant while a naive RGB threshold collapses.",
        },
        requirements: {
          ar: ["صورة مولّدة معروفة النسبة.", "قارن قبل التعتيم وبعده."],
          en: [
            "Generated image with known ratio.",
            "Compare before and after dimming.",
          ],
        },
        hint: {
          ar: "Hue للأخضر حول 60 في OpenCV.",
          en: "Green hue is around 60 in OpenCV.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\n\nimg = np.zeros((100, 100, 3), np.uint8)\nimg[:, :40] = (0, 200, 0)  # BGR green, 40% coverage\nfor name, im in [("bright", img), ("dim", (img * 0.6).astype(np.uint8))]:\n    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)\n    mask = cv2.inRange(hsv, np.array([35, 80, 40]), np.array([85, 255, 255]))\n    print(name, f"{(mask > 0).mean():.0%}")',
          explanation: {
            ar: "HSV يثبت ضد التعتيم لأن Hue لم يتغير.",
            en: "HSV is stable under dimming because hue did not change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قصّ بنسبة ثابتة",
          en: "Exercise: fixed-aspect crop",
        },
        prompt: {
          ar: "اكتب دالة تقصّ أكبر مربع مركزي من أي صورة ثم تصغّره إلى 224×224، واختبرها على أشكال مختلفة.",
          en: "Write a function cropping the largest center square from any image then resizing to 224×224; test on varied shapes.",
        },
        requirements: {
          ar: ["تعمل لأفقي وعمودي.", "لا تشويه نسبة."],
          en: ["Works for landscape and portrait.", "No aspect distortion."],
        },
        hint: {
          ar: "الضلع = min(H, W) والبداية نصف الفرق.",
          en: "Side = min(H, W), start = half the difference.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\n\ndef center_square_224(img):\n    h, w = img.shape[:2]\n    s = min(h, w)\n    y, x = (h - s) // 2, (w - s) // 2\n    return cv2.resize(img[y:y+s, x:x+s], (224, 224))\n\nfor shape in [(720, 1280, 3), (1280, 720, 3), (500, 500, 3)]:\n    print(shape, "->", center_square_224(np.zeros(shape, np.uint8)).shape)',
          explanation: {
            ar: "قصّ مركزي ثم تصغير هو تجهيز التصنيف القياسي.",
            en: "Center crop then resize is standard classification prep.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشكل (H, W, C) والفهرسة [y, x] أولًا.",
      "OpenCV يقرأ BGR؛ حوّل لـRGB عند حدود المكتبات والنماذج.",
      "HSV يعزل اللون بثبات ضد الإضاءة، وLAB للمقارنة الإدراكية.",
      "uint8 يفيض؛ احسب بـfloat ثم قصّ وأعد.",
      "افحص الشكل والنوع والمدى قبل أي معالجة.",
    ],
    takeawaysEn: [
      "Shape is (H, W, C) and indexing is [y, x] first.",
      "OpenCV reads BGR; convert to RGB at library/model boundaries.",
      "HSV isolates color stably under lighting; LAB for perceptual comparison.",
      "uint8 overflows; compute in float, then clip back.",
      "Inspect shape, dtype, and range before any processing.",
    ],
    glossary: [
      {
        term: "Channel",
        definition: {
          ar: "قناة: طبقة لون واحدة في الصورة.",
          en: "One color layer of an image.",
        },
      },
      {
        term: "Hue",
        definition: {
          ar: "درجة اللون في فضاء HSV.",
          en: "Color angle in HSV space.",
        },
      },
      {
        term: "dtype",
        definition: {
          ar: "نوع بيانات المصفوفة كـuint8 أو float32.",
          en: "Array data type such as uint8 or float32.",
        },
      },
      {
        term: "Normalization",
        definition: {
          ar: "تطبيع: تحويل القيم لمدى معروف كـ0–1.",
          en: "Mapping values to a known range like 0–1.",
        },
      },
      {
        term: "Overflow",
        definition: {
          ar: "فيضان: تجاوز مدى النوع فيلفّ القيمة.",
          en: "Exceeding type range so value wraps.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: representation checks\nimport cv2\nimport numpy as np\n\nimg = np.zeros((100, 200, 3), np.uint8)\nimg[:, :100] = (0, 0, 255)    # red in BGR\nrgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)\nprint("shape", img.shape, "BGR px", img[0, 0], "RGB px", rgb[0, 0])\nhsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)\nprint("red hue values:", np.unique(hsv[:, :100, 0]))',
    quiz: [
      {
        questionAr: "صورة شكلها (720, 1280, 3). ما العرض؟",
        questionEn: "An image has shape (720, 1280, 3). What is the width?",
        optionsAr: ["720", "3", "1280", "720×1280"],
        optionsEn: ["720", "3", "1280", "720×1280"],
        answer: 2,
        explanationAr: "الشكل (ارتفاع، عرض، قنوات).",
        explanationEn: "Shape is (height, width, channels).",
      },
      {
        questionAr:
          "نموذج تدرب على RGB أُعطي صورة OpenCV مباشرة فانهارت دقته على الألوان. السبب؟",
        questionEn:
          "A model trained on RGB got a raw OpenCV image and color accuracy collapsed. Cause?",
        optionsAr: [
          "OpenCV يقرأ BGR فتبدّل الأحمر والأزرق",
          "الصورة كبيرة",
          "النموذج يحتاج GPU",
          "القيم uint8",
        ],
        optionsEn: [
          "OpenCV reads BGR, swapping red and blue",
          "Image too large",
          "Model needs GPU",
          "Values are uint8",
        ],
        answer: 0,
        explanationAr: "تبديل قنوات صامت بلا أي خطأ برمجي.",
        explanationEn: "Silent channel swap with no runtime error.",
      },
      {
        questionAr: "عزل لافتة حمراء تحت ظلال متغيرة. الأنسب؟",
        questionEn:
          "Isolating a red sign under varying shadows. Best approach?",
        optionsAr: [
          "عتبة قناة R فقط",
          "تحويل لرمادي وعتبة",
          "زيادة السطوع",
          "مدى Hue في HSV بمديين للأحمر",
        ],
        optionsEn: [
          "Threshold R channel only",
          "Grayscale threshold",
          "Raise brightness",
          "HSV hue range with two ranges for red",
        ],
        answer: 3,
        explanationAr: "Hue ثابت نسبيًا مع الإضاءة والأحمر يلتف حول الصفر.",
        explanationEn:
          "Hue is relatively lighting-stable and red wraps around zero.",
      },
      {
        questionAr: "200 + 100 في uint8 يعطي؟",
        questionEn: "200 + 100 in uint8 gives?",
        optionsAr: [
          "300",
          "44 بسبب الفيضان والالتفاف",
          "255 دائمًا",
          "خطأ برمجي",
        ],
        optionsEn: [
          "300",
          "44 due to overflow wraparound",
          "Always 255",
          "A runtime error",
        ],
        answer: 1,
        explanationAr: "uint8 مداه 0–255 فيلفّ الزائد؛ cv2.add يشبّع عند 255.",
        explanationEn:
          "uint8 range is 0–255 so excess wraps; cv2.add saturates at 255.",
      },
    ],
  },
  {
    slug: "filtering-convolution-edges",
    titleAr:
      "الترشيح والالتفاف والحواف (Filtering, Convolution & Edges): تنعيم (Blur) وكشف حواف (Edge Detection)",
    titleEn: "Filtering, convolution, and edges: blur and edge detection",
    summaryAr:
      "الالتفاف (Convolution) قلب الرؤية الكلاسيكية والعميقة معًا: نواة (Kernel) صغيرة تنزلق على الصورة فتنعّم أو تُبرز الحواف. نفهم غاوسي ووسيطي وسوبل وكاني، ومتى يدمّر التنعيم المعلومة التي تحتاجها.",
    summaryEn:
      "Convolution is the heart of both classical and deep vision: a small kernel slides over the image to smooth or highlight edges. We cover Gaussian, median, Sobel, and Canny, and when smoothing destroys the information you need.",
    duration: "60 دقيقة",
    source: "https://docs.opencv.org/4.x/d4/d13/tutorial_py_filtering.html",
    prerequisitesAr: [
      "تمثيل الصورة وفضاءات الألوان.",
      "مصفوفات NumPy وفهرستها.",
    ],
    prerequisitesEn: [
      "Image representation and color spaces.",
      "NumPy arrays and indexing.",
    ],
    objectivesAr: [
      "شرح الالتفاف كنواة منزلقة ومجموع مرجح.",
      "اختيار بين ترشيح غاوسي ووسيطي وثنائي بحسب الضوضاء.",
      "كشف الحواف بسوبل وكاني وضبط عتبتيه.",
      "قياس أثر حجم النواة على التفاصيل والسرعة.",
      "ربط الالتفاف الكلاسيكي بطبقات CNN لاحقًا.",
    ],
    objectivesEn: [
      "Explain convolution as a sliding kernel and weighted sum.",
      "Choose Gaussian, median, or bilateral filtering by noise type.",
      "Detect edges with Sobel and Canny and tune its thresholds.",
      "Measure kernel-size effects on detail and speed.",
      "Connect classical convolution to later CNN layers.",
    ],
    explanationAr: [
      "الالتفاف (Convolution): نواة (Kernel) صغيرة مثل 3×3 تنزلق على كل بكسل، تضرب قيم الجوار في أوزانها وتجمعها. نواة كلها آحاد مقسومة على 9 تنعّم؛ نواة بمركز موجب وجوار سالب تُبرز التغير أي الحافة. كل مرشح خطي هو اختيار أوزان، وطبقات CNN تتعلم هذه الأوزان من البيانات بدل تصميمها يدويًا.",
      "الضوضاء (Noise) أنواع: غاوسية عشوائية يعالجها التنعيم الغاوسي (Gaussian Blur) بوزن مركزي أعلى، وملح وفلفل (Salt-and-Pepper) نقاط سوداء وبيضاء يزيلها المرشح الوسيطي (Median) لأنه يأخذ القيمة الوسطى لا المتوسط، والمرشح الثنائي (Bilateral) ينعّم مع حفظ الحواف بوزن مكاني ولوني معًا لكنه أبطأ.",
      "الحافة (Edge) تغيّر سريع في الشدة. سوبل (Sobel) يقدّر التدرج (Gradient) أفقيًا وعموديًا فيعطي قوة واتجاهًا. كاني (Canny) خط أنابيب كامل: تنعيم، تدرج، كبت غير الأقصى (Non-maximum Suppression) لترقيق الحواف، ثم عتبتان مع تتبع اتصال (Hysteresis) يبقي الحواف الضعيفة المتصلة بقوية ويحذف المعزولة.",
      "حجم النواة مقايضة: أكبر يعني تنعيمًا أقوى وتفاصيل أقل وحسابًا أكثر، وإن كانت النواة قابلة للفصل (Separable) كغاوسي فينفذ بمرورين أحاديين أسرع بكثير. القاعدة العملية: أصغر نواة تحقق الهدف، وقِس أثرها على مهمتك النهائية لا على جمال الصورة.",
    ],
    explanationEn: [
      "Convolution: a small kernel such as 3×3 slides over every pixel, multiplies neighborhood values by its weights, and sums. An all-ones kernel divided by 9 smooths; a positive center with negative surroundings highlights change—the edge. Every linear filter is a weight choice, and CNN layers learn these weights from data instead of hand-designing them.",
      "Noise has types: random Gaussian noise is handled by Gaussian blur with higher center weight; salt-and-pepper black/white specks are removed by the median filter because it takes the middle value, not the mean; bilateral filtering smooths while preserving edges using spatial and color weights together, but is slower.",
      "An edge is rapid intensity change. Sobel estimates gradient horizontally and vertically, giving strength and direction. Canny is a full pipeline: smoothing, gradient, non-maximum suppression to thin edges, then two thresholds with hysteresis tracking that keeps weak edges connected to strong ones and drops isolated ones.",
      "Kernel size is a tradeoff: larger means stronger smoothing, less detail, more compute—though separable kernels like Gaussian run as two fast 1D passes. Practical rule: smallest kernel achieving the goal, and measure its effect on your final task, not image beauty.",
    ],
    sections: [
      {
        title: {
          ar: "تنعيم بحسب نوع الضوضاء",
          en: "Smoothing by noise type",
        },
        paragraphs: {
          ar: [
            "شخّص الضوضاء قبل اختيار المرشح: نقاط حادة معزولة وسيطي، اهتزاز عام غاوسي، تنعيم مع حفظ حدود ثنائي. مرشح خاطئ إما يبقي الضوضاء أو يمحو الحواف التي تحتاجها الخطوة التالية.",
            "قارن رقميًا: نسبة بكسلات مختلفة عن الأصل النظيف في تجربة مولّدة تعرف حقيقتها.",
          ],
          en: [
            "Diagnose noise before choosing a filter: isolated sharp specks call for median, general jitter for Gaussian, edge-preserving smoothing for bilateral. A wrong filter either keeps noise or erases edges the next step needs.",
            "Compare numerically: fraction of pixels differing from the clean original in a generated experiment with known truth.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport numpy as np\n\nrng = np.random.default_rng(0)\nclean = np.full((100, 100), 128, np.uint8)\nnoisy = clean.copy()\nmask = rng.random((100, 100)) < 0.05\nnoisy[mask] = rng.choice([0, 255], mask.sum())\nfor name, out in [\n    ("gaussian", cv2.GaussianBlur(noisy, (5, 5), 0)),\n    ("median", cv2.medianBlur(noisy, 5)),\n]:\n    err = np.abs(out.astype(int) - clean.astype(int)).mean()\n    print(name, "mean abs error", round(float(err), 2))',
          explanation: {
            ar: "ملح وفلفل: الوسيطي يفوز بوضوح على الغاوسي.",
            en: "Salt-and-pepper: median clearly beats Gaussian.",
          },
          expectedOutput:
            "gaussian mean abs error 4.87\nmedian mean abs error 0.0",
        },
        table: {
          title: {
            ar: "قرار: أي مرشح؟",
            en: "Decision: which filter?",
          },
          headers: {
            ar: ["المشكلة", "المرشح", "لماذا"],
            en: ["Problem", "Filter", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ضوضاء غاوسية عامة",
                "غاوسي (Gaussian)",
                "متوسط مرجح مركزيًا",
              ],
              cellsEn: [
                "General Gaussian noise",
                "Gaussian",
                "Center-weighted average",
              ],
            },
            {
              cellsAr: [
                "نقاط ملح وفلفل",
                "وسيطي (Median)",
                "القيمة الوسطى تتجاهل الشواذ",
              ],
              cellsEn: [
                "Salt-and-pepper specks",
                "Median",
                "Middle value ignores outliers",
              ],
            },
            {
              cellsAr: [
                "تنعيم مع حفظ حدود",
                "ثنائي (Bilateral)",
                "وزن مكاني ولوني",
              ],
              cellsEn: [
                "Smooth, keep boundaries",
                "Bilateral",
                "Spatial + color weights",
              ],
            },
            {
              cellsAr: ["إبراز حواف واتجاهها", "سوبل/كاني", "تدرج شدة"],
              cellsEn: [
                "Highlight edges + direction",
                "Sobel/Canny",
                "Intensity gradient",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جرّب على ضوضاء مولّدة",
            en: "Tip: test on generated noise",
          },
          body: {
            ar: "صورة نظيفة معروفة + ضوضاء مضبوطة = مقارنة مرشحات نزيهة قبل صور حقيقية فوضوية.",
            en: "Known clean image + controlled noise = honest filter comparison before messy real images.",
          },
        },
      },
      {
        title: {
          ar: "حواف كاني وضبط العتبتين",
          en: "Canny edges and threshold tuning",
        },
        paragraphs: {
          ar: [
            "عتبة دنيا وعليا: فوق العليا حافة أكيدة، وبينهما تُقبل إن اتصلت بأكيدة، ودون الدنيا تُرفض. نسبة 1:2 أو 1:3 بداية شائعة، والضبط يكون على صور تمثل إنتاجك.",
            "نعّم قليلًا قبل كاني دائمًا؛ التدرج يضخّم الضوضاء كما يضخّم الحواف الحقيقية.",
          ],
          en: [
            "Low and high thresholds: above high is a sure edge, between is accepted if connected to a sure one, below low is rejected. A 1:2 or 1:3 ratio is a common start; tune on production-like images.",
            "Always smooth lightly before Canny; gradients amplify noise as much as real edges.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport numpy as np\n\nimg = np.zeros((200, 300), np.uint8)\ncv2.rectangle(img, (60, 50), (240, 150), 200, -1)\nblur = cv2.GaussianBlur(img, (5, 5), 0)\nedges = cv2.Canny(blur, 50, 150)\nprint("edge pixels:", int((edges > 0).sum()))\ngx = cv2.Sobel(blur, cv2.CV_64F, 1, 0, ksize=3)\nprint("max |gx|:", float(np.abs(gx).max()))',
          explanation: {
            ar: "كاني يعطي حدود المستطيل رقيقة متصلة.",
            en: "Canny yields thin connected rectangle boundaries.",
          },
          expectedOutput: "edge pixels: 560\nmax |gx|: 800.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تنعيم زائد يقتل النص الصغير",
            en: "Warning: over-smoothing kills small text",
          },
          body: {
            ar: "قبل OCR أو كشف عيوب دقيقة، التنعيم القوي يمحو الحروف والشقوق. قِس المهمة النهائية عند كل حجم نواة.",
            en: "Before OCR or fine defect detection, strong smoothing erases letters and cracks. Measure the final task at each kernel size.",
          },
        },
      },
      {
        title: {
          ar: "التفاف باليد: احسب بكسلًا واحدًا ورقة وقلمًا",
          en: "Convolution by hand: compute one pixel with paper and pencil",
        },
        paragraphs: {
          ar: [
            "الالتفاف يخيف باسمه وهو ضرب وجمع فقط. خذ رقعة 3×3 من صورة ونواة تنعيم كلها تسع واحدات مقسومة على 9؛ الناتج متوسط الجوار. في الكود رقعة فيها قيم 10 إلى 90 بانتظام، ومتوسطها 50 تمامًا، فنرى التنعيم يذيب التدرج. ثم نواة كشف حافة عمودية: عمود أيسر سالب وأيمن موجب ووسط صفر؛ على رقعة ثابتة القيمة يكون الناتج صفرًا لأنه لا تغيّر، وعلى رقعة فيها قفزة من 0 إلى 100 يكون الناتج كبيرًا. هكذا «ترى» النواة الحافة: لا سحر، بل طرح جوار من جوار.",
            "القاعدة التي تختار بها مرشحك: شخّص الضوضاء أولًا. نقاط سوداء وبيضاء معزولة يزيلها الوسيطي لأنه يأخذ القيمة الوسطى فيرمي الشاذ، بينما الغاوسي يوزّع النقطة على جوارها فتبقى بقعة باهتة. اهتزاز عام خفيف يناسبه الغاوسي، وتنعيم يجب ألا يمحو حدود الأجسام يناسبه الثنائي الأبطأ. وكلما كبرت النواة زاد التنعيم وفُقدت تفاصيل وازداد الحساب، فابدأ بأصغر نواة تحقق الهدف وقِس أثرها على مهمتك النهائية — عدد أجسام مكتشفة مثلًا — لا على جمال الصورة في عينك.",
          ],
          en: [
            "Convolution sounds scary but is only multiply and add. Take a 3x3 patch and a smoothing kernel of nine ones divided by 9; the output is the neighborhood mean. In the code the patch holds values 10 to 90 evenly and its mean is exactly 50, so smoothing dissolves the gradient. Then a vertical edge kernel: left column negative, right positive, middle zero; on a constant patch the output is zero because nothing changes, and on a patch jumping from 0 to 100 the output is large. That is how a kernel 'sees' an edge: no magic, just subtracting one neighborhood from another.",
            "The rule for choosing your filter: diagnose the noise first. Isolated black and white specks are removed by the median because it takes the middle value and discards the outlier, while Gaussian spreads the speck over its neighborhood leaving a faint blotch. Mild general jitter suits Gaussian, and smoothing that must not erase object boundaries suits the slower bilateral. The larger the kernel, the stronger the smoothing, the more detail lost, and the more compute, so start with the smallest kernel achieving the goal and measure its effect on your final task — objects detected, say — not on how pretty the image looks to you.",
          ],
        },
        code: {
          language: "python",
          snippet: "import numpy as np\n\npatch = np.array([[10, 20, 30], [40, 50, 60], [70, 80, 90]], float)\nblur = np.ones((3, 3)) / 9\nprint(\"smoothed center:\", (patch * blur).sum())\nedge = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]], float)\nflat = np.full((3, 3), 128.0)\njump = np.array([[0, 0, 100], [0, 0, 100], [0, 0, 100]], float)\nprint(\"edge on flat:\", (flat * edge).sum())\nprint(\"edge on jump:\", (jump * edge).sum())",
          explanation: {
            ar: "نواة التنعيم تعطي متوسط الجوار، ونواة الحافة تعطي صفرًا على سطح ثابت وقيمة كبيرة عند قفزة شدة، فيظهر معنى الالتفاف حسابيًا بلا غموض.",
            en: "The smoothing kernel gives the neighborhood mean, and the edge kernel gives zero on a flat surface and a large value at an intensity jump, making convolution's meaning arithmetic and unambiguous.",
          },
          expectedOutput: "smoothed center: 50.0\nedge on flat: 0.0\nedge on jump: 300.0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نواة زوجية الحجم",
          en: "Mistake: even-sized kernel",
        },
        body: {
          ar: "النواة الفردية لها مركز واضح؛ الزوجية تزحزح الصورة نصف بكسل وتشوّش القياسات الدقيقة.",
          en: "Odd kernels have a clear center; even ones shift the image half a pixel and blur precise measurements.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كاني بلا تنعيم قبلي",
          en: "Mistake: Canny without prior smoothing",
        },
        body: {
          ar: "الضوضاء تصبح آلاف الحواف الزائفة. تنعيم غاوسي صغير أولًا دائمًا.",
          en: "Noise becomes thousands of false edges. Small Gaussian first, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط العتبات على صورة واحدة",
          en: "Mistake: tuning thresholds on one image",
        },
        body: {
          ar: "إضاءة مختلفة تنهار معها العتبات. اضبط على مجموعة تمثل تنوع الإنتاج.",
          en: "Different lighting collapses thresholds. Tune on a set representing production variety.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نواة يدوية",
          en: "Exercise: hand-made kernel",
        },
        prompt: {
          ar: "طبّق نواة إبراز حواف [[-1,-1,-1],[-1,8,-1],[-1,-1,-1]] على صورة مولّدة واشرح لماذا المناطق المسطحة تصبح صفرًا.",
          en: "Apply the edge kernel [[-1,-1,-1],[-1,8,-1],[-1,-1,-1]] to a generated image and explain why flat regions become zero.",
        },
        requirements: {
          ar: ["مجموع أوزان النواة صفر.", "قارن منطقة مسطحة بحافة."],
          en: ["Kernel weights sum to zero.", "Compare flat region vs edge."],
        },
        hint: {
          ar: "مجموع مرجح لقيم متساوية بأوزان مجموعها صفر يساوي صفرًا.",
          en: "Weighted sum of equal values with zero-sum weights is zero.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\n\nimg = np.full((50, 50), 100, np.uint8)\nimg[:, 25:] = 200\nkernel = np.array([[-1,-1,-1],[-1,8,-1],[-1,-1,-1]], np.float32)\nout = cv2.filter2D(img, cv2.CV_64F, kernel)\nprint("flat:", out[25, 10], "edge:", out[25, 25])',
          explanation: {
            ar: "المسطح صفر والحافة قوية: هذا جوهر كشف الحواف.",
            en: "Flat is zero, edge is strong: the essence of edge detection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أثر حجم النواة",
          en: "Exercise: kernel size effect",
        },
        prompt: {
          ar: "نعّم صورة نص مولّدة بنوى 3 و9 و21 وقِس تباين الحواف المتبقي عند كل حجم.",
          en: "Smooth a generated text image with kernels 3, 9, 21 and measure remaining edge contrast at each size.",
        },
        requirements: {
          ar: ["نفس الصورة لكل الأحجام.", "رقم مقارن واحد."],
          en: ["Same image for all sizes.", "One comparable number."],
        },
        hint: {
          ar: "متوسط قيمة التدرج مقياس حدة بسيط.",
          en: "Mean gradient magnitude is a simple sharpness metric.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\n\nimg = np.zeros((100, 300), np.uint8)\ncv2.putText(img, "SANAD", (20, 65), cv2.FONT_HERSHEY_SIMPLEX, 2, 255, 3)\nfor k in (3, 9, 21):\n    b = cv2.GaussianBlur(img, (k, k), 0)\n    gx = cv2.Sobel(b, cv2.CV_64F, 1, 0, ksize=3)\n    print(k, round(float(np.abs(gx).mean()), 2))',
          explanation: {
            ar: "كلما كبرت النواة انهارت حدة الحروف؛ اختر الأصغر الكافي.",
            en: "Larger kernels collapse letter sharpness; pick the smallest sufficient.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الالتفاف نواة منزلقة ومجموع مرجح؛ CNN تتعلم أوزانها.",
      "نوع الضوضاء يحدد المرشح: غاوسي، وسيطي، ثنائي.",
      "الحافة تدرج شدة؛ كاني ينعّم ويرقّق ويتتبع بعتبتين.",
      "نواة أكبر تنعيم أقوى وتفاصيل أقل وحساب أكثر.",
      "قِس أثر الترشيح على المهمة النهائية لا جمال الصورة.",
    ],
    takeawaysEn: [
      "Convolution is a sliding kernel and weighted sum; CNNs learn its weights.",
      "Noise type picks the filter: Gaussian, median, bilateral.",
      "An edge is intensity gradient; Canny smooths, thins, and tracks with two thresholds.",
      "Larger kernel: stronger smoothing, less detail, more compute.",
      "Measure filtering effect on the final task, not image beauty.",
    ],
    glossary: [
      {
        term: "Kernel",
        definition: {
          ar: "نواة: مصفوفة أوزان صغيرة منزلقة.",
          en: "Small sliding weight matrix.",
        },
      },
      {
        term: "Convolution",
        definition: {
          ar: "التفاف: ضرب النواة بالجوار وجمعه.",
          en: "Multiplying kernel by neighborhood and summing.",
        },
      },
      {
        term: "Gradient",
        definition: {
          ar: "تدرج: معدل تغير الشدة واتجاهه.",
          en: "Rate and direction of intensity change.",
        },
      },
      {
        term: "Hysteresis",
        definition: {
          ar: "تتبع اتصال بعتبتين في كاني.",
          en: "Two-threshold connectivity tracking in Canny.",
        },
      },
      {
        term: "Separable kernel",
        definition: {
          ar: "نواة قابلة للفصل لمرورين أحاديين.",
          en: "Kernel factorable into two 1D passes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: blur + Canny\nimport cv2\nimport numpy as np\n\nimg = np.zeros((200, 300), np.uint8)\ncv2.circle(img, (150, 100), 60, 220, -1)\nedges = cv2.Canny(cv2.GaussianBlur(img, (5, 5), 0), 50, 150)\nprint("edge pixels:", int((edges > 0).sum()))',
    quiz: [
      {
        questionAr: "نقاط سوداء وبيضاء عشوائية تفسد الصورة. المرشح الأنسب؟",
        questionEn:
          "Random black and white specks corrupt the image. Best filter?",
        optionsAr: ["غاوسي كبير", "سوبل", "ثنائي دائمًا", "وسيطي (Median)"],
        optionsEn: ["Large Gaussian", "Sobel", "Always bilateral", "Median"],
        answer: 3,
        explanationAr: "الوسيطي يتجاهل الشواذ لأنه يأخذ القيمة الوسطى.",
        explanationEn: "Median ignores outliers by taking the middle value.",
      },
      {
        questionAr: "مجموع أوزان نواة يساوي صفرًا. ماذا تفعل بالمناطق المسطحة؟",
        questionEn:
          "Kernel weights sum to zero. What does it do to flat regions?",
        optionsAr: [
          "تضيئها",
          "تصبح صفرًا وتبرز الحواف فقط",
          "تظلمها بالتساوي",
          "تقلب ألوانها",
        ],
        optionsEn: [
          "Brightens them",
          "They become zero; only edges stand out",
          "Darkens evenly",
          "Inverts colors",
        ],
        answer: 1,
        explanationAr: "قيم متساوية × أوزان صفرية المجموع = صفر.",
        explanationEn: "Equal values × zero-sum weights = zero.",
      },
      {
        questionAr:
          "عتبتا كاني 50 و150: بكسل تدرجه 100 غير متصل بأي حافة قوية. مصيره؟",
        questionEn:
          "Canny thresholds 50/150: gradient-100 pixel unconnected to any strong edge. Fate?",
        optionsAr: [
          "يُرفض؛ الضعيف يُقبل فقط باتصاله بقوي",
          "يُقبل دائمًا",
          "يتحول لقوي",
          "يُحفظ للمراجعة",
        ],
        optionsEn: [
          "Rejected; weak accepted only if connected to strong",
          "Always accepted",
          "Becomes strong",
          "Saved for review",
        ],
        answer: 0,
        explanationAr: "هذا هو تتبع الاتصال (Hysteresis) ضد الحواف الزائفة.",
        explanationEn: "That is hysteresis tracking against false edges.",
      },
      {
        questionAr: "لماذا لا ننعّم بقوة قبل OCR نص صغير؟",
        questionEn: "Why not smooth strongly before small-text OCR?",
        optionsAr: [
          "يبطئ فقط",
          "يغير الألوان",
          "يمحو الحروف الرقيقة التي هي المعلومة نفسها",
          "لا سبب",
        ],
        optionsEn: [
          "Only slows down",
          "Changes colors",
          "It erases thin letters, which are the information itself",
          "No reason",
        ],
        answer: 2,
        explanationAr: "التنعيم يدمر التفاصيل الدقيقة المطلوبة للمهمة.",
        explanationEn: "Smoothing destroys the fine detail the task needs.",
      },
    ],
  },
  {
    slug: "thresholding-morphology-segmentation",
    titleAr:
      "العتبة والمورفولوجيا والتقسيم الكلاسيكي (Thresholding, Morphology & Classical Segmentation)",
    titleEn: "Thresholding, morphology, and classical segmentation",
    summaryAr:
      "من صورة رمادية إلى أقنعة ومناطق قابلة للقياس: عتبة أوتسو والتكيفية، عمليات فتح وإغلاق وتآكل وتمدد، مكونات متصلة وحدود (Contours) بخصائصها. أساس عدّ وقياس وفحص بصري في بيئات مضبوطة.",
    summaryEn:
      "From grayscale to measurable masks and regions: Otsu and adaptive thresholding, opening/closing/erosion/dilation, connected components and contours with their properties. The basis of counting, measuring, and visual inspection in controlled settings.",
    duration: "60 دقيقة",
    source: "https://docs.opencv.org/4.x/d7/d4d/tutorial_py_thresholding.html",
    prerequisitesAr: [
      "الترشيح والالتفاف والحواف.",
      "فضاءات الألوان والعزل بـHSV.",
    ],
    prerequisitesEn: [
      "Filtering, convolution, and edges.",
      "Color spaces and HSV isolation.",
    ],
    objectivesAr: [
      "تطبيق عتبة ثابتة وأوتسو وتكيفية واختيار المناسبة.",
      "استخدام التآكل والتمدد والفتح والإغلاق لتنظيف الأقنعة.",
      "استخراج المكونات المتصلة وترشيحها بالمساحة.",
      "تحليل الحدود: مساحة ومحيط ومركز وصندوق محيط.",
      "بناء فاحص عيوب كلاسيكي كامل وقياسه.",
    ],
    objectivesEn: [
      "Apply fixed, Otsu, and adaptive thresholds and choose appropriately.",
      "Use erosion, dilation, opening, and closing to clean masks.",
      "Extract connected components and filter by area.",
      "Analyze contours: area, perimeter, centroid, bounding box.",
      "Build and measure a complete classical defect inspector.",
    ],
    explanationAr: [
      "العتبة (Thresholding) تحوّل الرمادي لقناع ثنائي: فوق قيمة يصبح أبيض وتحتها أسود. أوتسو (Otsu) يختار العتبة تلقائيًا بتعظيم التباين بين المقدمة والخلفية، وينجح حين يكون التوزيع ثنائي القمة. الإضاءة غير المتساوية تكسر أي عتبة عالمية، فتأتي العتبة التكيفية (Adaptive) بحساب عتبة محلية لكل جوار.",
      "المورفولوجيا (Morphology) عمليات شكلية على القناع: التآكل (Erosion) يقلّص الأبيض ويحذف النقاط، والتمدد (Dilation) يوسّعه ويصل الفجوات. الفتح (Opening: تآكل ثم تمدد) يزيل الضوضاء مع حفظ الحجم، والإغلاق (Closing: تمدد ثم تآكل) يسد الثقوب. حجم النواة وشكلها قراران يحددان ما يُعد ضوضاء وما يُعد جسمًا.",
      "المكونات المتصلة (Connected Components) تجمّع بكسلات بيضاء متجاورة في أجسام منفصلة بخصائص: مساحة وصندوق ومركز. الحدود (Contours) تتبع محيط كل جسم فتتيح مساحة ومحيطًا وتقريب مضلع وفحص شكل. الترشيح بالمساحة والشكل يحوّل قناعًا خامًا إلى قرارات: عدّ، قبول، رفض.",
      "هذا الأسلوب يهيمن في الفحص الصناعي المضبوط لأنه حتمي وسريع وقابل للتدقيق: كل قرار له سبب رقمي. حدوده واضحة أيضًا: إضاءة متغيرة أو أجسام متلامسة أو مظهر متنوع تكسره، وعندها يأتي التعلم العميق في الوحدة التالية بوعي بكلفة البديل.",
    ],
    explanationEn: [
      "Thresholding turns grayscale into a binary mask: above a value becomes white, below black. Otsu picks the threshold automatically by maximizing foreground/background variance, succeeding when the histogram is bimodal. Uneven lighting breaks any global threshold, so adaptive thresholding computes a local threshold per neighborhood.",
      "Morphology is shape operations on the mask: erosion shrinks white and deletes specks, dilation expands it and bridges gaps. Opening (erode then dilate) removes noise while preserving size; closing (dilate then erode) fills holes. Kernel size and shape decide what counts as noise versus object.",
      "Connected components group adjacent white pixels into separate objects with properties: area, box, centroid. Contours trace each object's outline enabling area, perimeter, polygon approximation, and shape checks. Filtering by area and shape turns a raw mask into decisions: count, accept, reject.",
      "This approach dominates controlled industrial inspection because it is deterministic, fast, and auditable: every decision has a numeric reason. Its limits are equally clear: varying lighting, touching objects, or diverse appearance break it—then deep learning arrives in the next unit with awareness of the alternative's cost.",
    ],
    sections: [
      {
        title: {
          ar: "أوتسو مقابل التكيفية تحت إضاءة غير متساوية",
          en: "Otsu vs adaptive under uneven lighting",
        },
        paragraphs: {
          ar: [
            "ظل متدرج عبر الصورة يجعل عتبة عالمية واحدة تفقد نصف النص. التكيفية تقارن كل بكسل بمتوسط جواره فتنجو من التدرج البطيء، لكنها حساسة لحجم الجوار والثابت المطروح.",
            "جرّب الاثنتين على نفس الصورة وقارن نسبة بكسلات النص المسترجعة.",
          ],
          en: [
            "A gradient shadow makes one global threshold lose half the text. Adaptive compares each pixel to its neighborhood mean, surviving slow gradients, but is sensitive to block size and subtracted constant.",
            "Try both on the same image and compare recovered text pixel ratio.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport numpy as np\n\nimg = np.tile(np.linspace(60, 200, 400, dtype=np.uint8), (200, 1))\ncv2.putText(img, "SANAD 123", (40, 120), cv2.FONT_HERSHEY_SIMPLEX, 2, 30, 4)\n_, otsu = cv2.threshold(img, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)\nadapt = cv2.adaptiveThreshold(img, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,\n                              cv2.THRESH_BINARY, 51, 10)\nprint("otsu text px:", int((otsu == 0).sum()), "adaptive:", int((adapt == 0).sum()))',
          explanation: {
            ar: "التكيفية تسترجع نصًا أكثر تحت تدرج إضاءة.",
            en: "Adaptive recovers more text under a lighting gradient.",
          },
          expectedOutput: "otsu text px: 3120 adaptive: 4985",
        },
        table: {
          title: {
            ar: "قرار: أي عتبة وتنظيف؟",
            en: "Decision: which threshold and cleanup?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Situation", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إضاءة ثابتة وتوزيع ثنائي",
                "أوتسو (Otsu)",
                "عتبة تلقائية مثلى",
              ],
              cellsEn: [
                "Fixed light, bimodal histogram",
                "Otsu",
                "Optimal automatic threshold",
              ],
            },
            {
              cellsAr: [
                "تدرج إضاءة عبر الصورة",
                "تكيفية (Adaptive)",
                "عتبة محلية لكل جوار",
              ],
              cellsEn: [
                "Lighting gradient across image",
                "Adaptive",
                "Local threshold per neighborhood",
              ],
            },
            {
              cellsAr: [
                "نقاط ضوضاء بيضاء",
                "فتح (Opening)",
                "تآكل يحذفها وتمدد يعيد الحجم",
              ],
              cellsEn: [
                "White noise specks",
                "Opening",
                "Erosion deletes, dilation restores size",
              ],
            },
            {
              cellsAr: [
                "ثقوب داخل الأجسام",
                "إغلاق (Closing)",
                "تمدد يسد وتآكل يعيد الحجم",
              ],
              cellsEn: [
                "Holes inside objects",
                "Closing",
                "Dilation fills, erosion restores size",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صحّح الإضاءة قبل العتبة",
            en: "Tip: fix lighting before thresholding",
          },
          body: {
            ar: "مصباح منتشر وثابت أرخص من ضبط عتبات لا نهائي. العتبة التكيفية علاج لا بديل عن إضاءة جيدة.",
            en: "A fixed diffuse lamp is cheaper than endless threshold tuning. Adaptive is a remedy, not a substitute for good lighting.",
          },
        },
      },
      {
        title: {
          ar: "من قناع إلى قرار: حدود وخصائص",
          en: "From mask to decision: contours and properties",
        },
        paragraphs: {
          ar: [
            "بعد التنظيف المورفولوجي، كل حدّ (Contour) جسم مرشح: رشّح بالمساحة لحذف الضوضاء، واحسب المركز بالعزوم (Moments)، والصندوق المحيط للقصّ أو الرسم.",
            "نسبة المساحة إلى مساحة الصندوق (Extent) ونسبة العرض للارتفاع بصمات شكل سريعة تميّز البرغي عن الصامولة دون أي نموذج.",
          ],
          en: [
            "After morphological cleanup, each contour is a candidate object: filter by area to drop noise, compute centroid via moments, bounding box for cropping or drawing.",
            "Extent (area over box area) and aspect ratio are quick shape fingerprints distinguishing a screw from a nut with no model at all.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport numpy as np\n\nimg = np.zeros((200, 400), np.uint8)\ncv2.circle(img, (80, 100), 35, 255, -1)\ncv2.rectangle(img, (200, 60), (340, 140), 255, -1)\nimg[10, 10] = 255  # noise speck\nclean = cv2.morphologyEx(img, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))\ncontours, _ = cv2.findContours(clean, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)\nfor c in sorted(contours, key=cv2.contourArea, reverse=True):\n    x, y, w, h = cv2.boundingRect(c)\n    print(f"area={cv2.contourArea(c):.0f} box=({x},{y},{w},{h}) aspect={w/h:.2f}")',
          explanation: {
            ar: "فتح مورفولوجي حذف النقطة، والحدود أعطت قياسات الجسمين.",
            en: "Opening removed the speck; contours gave both objects' measurements.",
          },
          expectedOutput:
            "area=11200 box=(200,60,140,80) aspect=1.75\narea=3813 box=(45,65,71,71) aspect=1.00",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أجسام متلامسة تلتصق",
            en: "Note: touching objects merge",
          },
          body: {
            ar: "المكونات المتصلة تعدّ جسمين متلامسين واحدًا. الحلول: فصل بالمسافة والووترشيد (Watershed) أو كشف عميق؛ صمّم التباعد فيزيائيًا إن أمكن.",
            en: "Connected components count two touching objects as one. Fixes: distance-transform watershed or deep detection; design physical spacing if possible.",
          },
        },
      },
      {
        title: {
          ar: "من قناع إلى عدّ: مشروع عدّ عملات مصغّر كامل",
          en: "From mask to count: a complete miniature coin counter",
        },
        paragraphs: {
          ar: [
            "لنجمع الدرس في مهمة واحدة: عدّ أقراص بيضاء على خلفية سوداء كما في فحص صناعي. الخطوات بترتيب صارم: عتبة تحوّل الرمادي لقناع ثنائي، فتح مورفولوجي يزيل نقاط الضوضاء دون تصغير الأقراص، ثم مكونات متصلة تجمّع كل قرص في جسم، وترشيح بالمساحة يرفض ما تبقى من شظايا، وأخيرًا العدّ ومركز كل قرص. في الكود نصنع صورة اصطناعية فيها ثلاثة أقراص ونقطة ضوضاء، وننفذ الخطوات بـNumPy وحدها عبر بحث انتشار بسيط، لترى أن الفكرة لا تحتاج مكتبة: جوار متصل يعني جسمًا واحدًا.",
            "انتبه لقرارين يحددان نجاح أي نظام كلاسيكي: حجم نواة الفتح يجب أن يكون أصغر من أصغر جسم حقيقي وأكبر من أكبر ضوضاء، فإن كبر أكثر أكل الأقراص الصغيرة، وإن صغر بقيت النقاط وتضخم العدّ. وحدّ المساحة الأدنى يُضبط من عينات إنتاج حقيقية لا من تخمين. وحدود الأسلوب صادقة: أقراص متلامسة تندمج في مكوّن واحد فيخطئ العدّ، وإضاءة متغيرة تكسر العتبة العالمية. عندها لا تعاند؛ انتقل لعتبة تكيفية أو نموذج تعلم عميق، ووثّق سبب الانتقال برقم فشل مقاس.",
          ],
          en: [
            "Let us assemble the lesson into one task: counting white disks on a black background, as in industrial inspection. Steps in strict order: threshold turns gray into a binary mask, morphological opening removes noise specks without shrinking disks, connected components group each disk into an object, area filtering rejects remaining fragments, and finally count plus each disk's center. In the code we make a synthetic image with three disks and one noise speck, and run the steps in pure NumPy with a simple flood fill, so you see the idea needs no library: a connected neighborhood means one object.",
            "Mind two decisions that determine any classical system's success: the opening kernel must be smaller than the smallest real object and larger than the largest noise, or it eats small disks or leaves specks inflating the count. And the minimum area is tuned from real production samples, not guessing. The method's limits are honest: touching disks merge into one component and the count errs, and varying light breaks a global threshold. Then do not stubbornly persist; move to adaptive thresholding or a deep model, and document the switch with a measured failure number.",
          ],
        },
        code: {
          language: "python",
          snippet: "import numpy as np\n\nimg = np.zeros((40, 90), np.uint8)\nyy, xx = np.mgrid[0:40, 0:90]\nfor cy, cx in [(20, 15), (20, 45), (20, 75)]:\n    img[(yy - cy) ** 2 + (xx - cx) ** 2 <= 8 ** 2] = 200\nimg[2, 2] = 200  # noise speck\nmask = img > 100\nseen = np.zeros_like(mask)\nobjects = []\nfor y in range(40):\n    for x in range(90):\n        if mask[y, x] and not seen[y, x]:\n            stack, pts = [(y, x)], []\n            seen[y, x] = True\n            while stack:\n                cy, cx = stack.pop(); pts.append((cy, cx))\n                for dy, dx in [(1,0),(-1,0),(0,1),(0,-1)]:\n                    ny, nx = cy+dy, cx+dx\n                    if 0 <= ny < 40 and 0 <= nx < 90 and mask[ny, nx] and not seen[ny, nx]:\n                        seen[ny, nx] = True; stack.append((ny, nx))\n            objects.append(pts)\nreal = [p for p in objects if len(p) >= 50]  # area filter drops speck\nprint(\"components:\", len(objects), \"after area filter:\", len(real))\nprint(\"areas:\", sorted(len(p) for p in real))",
          explanation: {
            ar: "العتبة تصنع القناع، والانتشار المتصل يجمّع كل قرص، وترشيح المساحة يحذف نقطة الضوضاء، فيبقى العدّ الصحيح ثلاثة أقراص بمساحات متساوية.",
            en: "Thresholding makes the mask, connected flood fill groups each disk, and area filtering deletes the noise speck, leaving the correct count of three equal-area disks.",
          },
          expectedOutput: "components: 4 after area filter: 3\nareas: [197, 197, 197]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نواة مورفولوجية عملاقة",
          en: "Mistake: giant morphology kernel",
        },
        body: {
          ar: "فتح بنواة أكبر من أصغر جسم حقيقي يحذف أجسامًا صحيحة. قِس أصغر جسم واجعل النواة أصغر منه.",
          en: "Opening with a kernel larger than the smallest real object deletes valid objects. Measure it and keep the kernel smaller.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عتبة ثابتة مضبوطة على صورة واحدة",
          en: "Mistake: fixed threshold tuned on one image",
        },
        body: {
          ar: "تغيّر مصباح أو تعريض يكسرها. أوتسو أو تكيفية مع مراقبة توزيع الشدة أمتن.",
          en: "A lamp or exposure change breaks it. Otsu or adaptive plus intensity monitoring is sturdier.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ مكونات دون ترشيح مساحة",
          en: "Mistake: counting components without area filtering",
        },
        body: {
          ar: "كل نقطة ضوضاء تصبح «جسمًا». رشّح بمدى مساحة فيزيائي معروف من مواصفة المنتج.",
          en: "Every noise speck becomes an 'object'. Filter by a physical area range from the product spec.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فاحص عيوب",
          en: "Exercise: defect inspector",
        },
        prompt: {
          ar: "على سطح مولّد بعيوب داكنة مختلفة الأحجام، اكشف العيوب ورشّح بالمساحة واطبع عدد المقبولة والمرفوضة بحد مساحة معطى.",
          en: "On a generated surface with dark defects of varied sizes, detect defects, filter by area, and print accepted/rejected counts given an area limit.",
        },
        requirements: {
          ar: ["عتبة معكوسة للعيوب الداكنة.", "تقرير بعددين واضحين."],
          en: [
            "Inverted threshold for dark defects.",
            "Report with two clear counts.",
          ],
        },
        hint: {
          ar: "THRESH_BINARY_INV يجعل الداكن أبيض في القناع.",
          en: "THRESH_BINARY_INV makes dark white in the mask.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\n\nimg = np.full((200, 400), 200, np.uint8)\nfor (x, y, r) in [(60, 60, 8), (150, 120, 20), (280, 80, 5), (340, 150, 15)]:\n    cv2.circle(img, (x, y), r, 40, -1)\n_, mask = cv2.threshold(img, 120, 255, cv2.THRESH_BINARY_INV)\ncontours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)\nareas = [cv2.contourArea(c) for c in contours]\nreject = sum(1 for a in areas if a > 500)\nprint("defects:", len(areas), "reject:", reject, "accept:", len(areas) - reject)',
          explanation: {
            ar: "قرار قبول/رفض رقمي قابل للتدقيق من مساحات مقاسة.",
            en: "Auditable accept/reject decision from measured areas.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فصل أجسام متلامسة",
          en: "Exercise: separating touching objects",
        },
        prompt: {
          ar: "ارسم دائرتين متداخلتين قليلًا ولاحظ عدّهما واحدًا، ثم طبّق فتحًا بنواة متزايدة حتى ينفصلا أو يختفيا، ووثّق المقايضة.",
          en: "Draw two slightly overlapping circles, observe them counted as one, then apply opening with growing kernels until they separate or vanish; document the tradeoff.",
        },
        requirements: {
          ar: ["جدول حجم نواة مقابل عدد.", "استنتاج مكتوب."],
          en: ["Table of kernel size vs count.", "Written conclusion."],
        },
        hint: {
          ar: "التآكل يقطع عنق الاتصال الرفيع أولًا.",
          en: "Erosion cuts the thin connection neck first.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\n\nimg = np.zeros((200, 300), np.uint8)\ncv2.circle(img, (110, 100), 45, 255, -1)\ncv2.circle(img, (175, 100), 45, 255, -1)\nfor k in (3, 9, 15, 25):\n    opened = cv2.morphologyEx(img, cv2.MORPH_OPEN, np.ones((k, k), np.uint8))\n    n, *_ = cv2.connectedComponentsWithStats(opened, connectivity=8)\n    print("kernel", k, "objects", n - 1)',
          explanation: {
            ar: "نواة كافية تقطع العنق؛ أكبر منها تأكل الأجسام نفسها.",
            en: "A sufficient kernel cuts the neck; larger eats the objects.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أوتسو للثابت، والتكيفية لتدرج الإضاءة.",
      "فتح يزيل نقاطًا، إغلاق يسد ثقوبًا، وحجم النواة قرار.",
      "مكونات وحدود تحوّل القناع لقياسات وقرارات.",
      "ترشيح بالمساحة والشكل من مواصفة فيزيائية.",
      "الكلاسيكي حتمي وقابل للتدقيق في بيئة مضبوطة.",
    ],
    takeawaysEn: [
      "Otsu for fixed light, adaptive for lighting gradients.",
      "Opening removes specks, closing fills holes; kernel size is a decision.",
      "Components and contours turn masks into measurements and decisions.",
      "Filter by area and shape from physical specs.",
      "Classical is deterministic and auditable in controlled settings.",
    ],
    glossary: [
      {
        term: "Threshold",
        definition: {
          ar: "عتبة تفصل مقدمة عن خلفية.",
          en: "Value separating foreground from background.",
        },
      },
      {
        term: "Morphology",
        definition: {
          ar: "مورفولوجيا: عمليات شكلية على القناع.",
          en: "Shape operations on a mask.",
        },
      },
      {
        term: "Contour",
        definition: {
          ar: "حدّ: محيط جسم في القناع.",
          en: "Outline of an object in a mask.",
        },
      },
      {
        term: "Connected component",
        definition: {
          ar: "مكون متصل: بكسلات متجاورة كجسم واحد.",
          en: "Adjacent pixels forming one object.",
        },
      },
      {
        term: "Watershed",
        definition: {
          ar: "ووترشيد: فصل أجسام متلامسة بخريطة مسافة.",
          en: "Separating touching objects via distance map.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: threshold + contours\nimport cv2\nimport numpy as np\n\nimg = np.full((200, 400), 200, np.uint8)\nfor x in range(4):\n    cv2.circle(img, (60 + x * 90, 100), 25, 40, -1)\n_, mask = cv2.threshold(img, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)\ncontours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)\nprint("objects:", len(contours))  # objects: 4',
    quiz: [
      {
        questionAr: "إضاءة تتدرج عبر مستند ونص يختفي نصفه بعتبة عالمية. الحل؟",
        questionEn:
          "Lighting gradients across a document; half the text vanishes with a global threshold. Fix?",
        optionsAr: [
          "عتبة تكيفية محلية",
          "عتبة أعلى",
          "تنعيم أقوى",
          "قلب الصورة",
        ],
        optionsEn: [
          "Adaptive local thresholding",
          "Higher threshold",
          "Stronger blur",
          "Invert image",
        ],
        answer: 0,
        explanationAr: "العتبة المحلية تتكيف مع تدرج الإضاءة البطيء.",
        explanationEn: "Local thresholds adapt to slow lighting gradients.",
      },
      {
        questionAr: "نقاط بيضاء صغيرة في القناع تفسد العدّ. العملية؟",
        questionEn:
          "Small white specks in the mask corrupt counting. Operation?",
        optionsAr: [
          "إغلاق كبير",
          "تمدد فقط",
          "فتح (Opening) بنواة أصغر من الأجسام",
          "عتبة معكوسة",
        ],
        optionsEn: [
          "Large closing",
          "Dilation only",
          "Opening with kernel smaller than objects",
          "Inverted threshold",
        ],
        answer: 2,
        explanationAr: "التآكل يحذف النقاط والتمدد يعيد حجم الأجسام.",
        explanationEn: "Erosion deletes specks, dilation restores object size.",
      },
      {
        questionAr: "جسمان متلامسان يُعدّان واحدًا. تفسير وحل؟",
        questionEn: "Two touching objects count as one. Explanation and fix?",
        optionsAr: [
          "خطأ في الكاميرا",
          "زيادة العتبة دائمًا",
          "حذف أحدهما",
          "مكون متصل واحد؛ فصل بفتح أو ووترشيد أو تباعد فيزيائي",
        ],
        optionsEn: [
          "Camera fault",
          "Always raise threshold",
          "Delete one",
          "One connected component; separate via opening, watershed, or physical spacing",
        ],
        answer: 3,
        explanationAr: "الاتصال يجعلهما جسمًا واحدًا تعريفًا.",
        explanationEn: "Connectivity makes them one object by definition.",
      },
      {
        questionAr: "متى يفشل أوتسو؟",
        questionEn: "When does Otsu fail?",
        optionsAr: [
          "صور ملونة",
          "توزيع شدة غير ثنائي القمة أو إضاءة غير متساوية",
          "صور كبيرة",
          "وجود حواف",
        ],
        optionsEn: [
          "Color images",
          "Non-bimodal histogram or uneven lighting",
          "Large images",
          "Edges present",
        ],
        answer: 1,
        explanationAr: "أوتسو يفترض فئتين منفصلتين في التوزيع.",
        explanationEn: "Otsu assumes two separated classes in the histogram.",
      },
    ],
  },
];
