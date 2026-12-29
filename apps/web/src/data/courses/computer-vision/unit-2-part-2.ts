import type { CourseLesson } from "@/data/course-types";

export const computerVisionUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "segmentation-unet-mask-rcnn",
    titleAr:
      "التقسيم (Segmentation): دلالي (Semantic) وحالات (Instance) وU-Net وMask R-CNN وDice",
    titleEn: "Segmentation: semantic, instance, U-Net, Mask R-CNN, and Dice",
    summaryAr:
      "تصنيف كل بكسل: تقسيم دلالي يلوّن مناطق، وحالات يفصل كل جسم، وبانوبتي يجمعهما. U-Net بمسار نازل وصاعد وتخطيات، وMask R-CNN يضيف قناعًا لكل كشف. تقييم IoU وDice ووسم أقنعة منضبط.",
    summaryEn:
      "Classifying every pixel: semantic segmentation colors regions, instance separates each object, panoptic combines both. U-Net with encoder-decoder and skips, Mask R-CNN adding a mask per detection. IoU/Dice evaluation and disciplined mask labeling.",
    duration: "70 دقيقة",
    source: "https://pytorch.org/vision/stable/models.html",
    prerequisitesAr: ["كشف أجسام وIoU وCNN.", "عتبة وأقنعة كلاسيكية."],
    prerequisitesEn: [
      "Object detection, IoU, and CNNs.",
      "Classical thresholding and masks.",
    ],
    objectivesAr: [
      "تمييز تقسيم دلالي وحالات وبانوبتي واختيار المناسب.",
      "شرح U-Net: نازل وصاعد وتخطيات تحفظ التفاصيل.",
      "شرح Mask R-CNN وعلاقته بالكشف.",
      "تقييم IoU وDice لكل فئة ومعالجة اختلال بكسلات.",
      "تدريب مقسّم صغير على أقنعة مولّدة وتقييمه.",
    ],
    objectivesEn: [
      "Distinguish semantic, instance, panoptic segmentation and choose.",
      "Explain U-Net encoder, decoder, and detail-preserving skips.",
      "Explain Mask R-CNN and its relation to detection.",
      "Evaluate per-class IoU/Dice and handle pixel imbalance.",
      "Train a small segmenter on generated masks and evaluate it.",
    ],
    explanationAr: [
      "التقسيم الدلالي (Semantic) يسمي كل بكسل فئة: طريق وسماء وسيارة، دون فصل سيارتين متجاورتين. تقسيم الحالات (Instance) يعطي كل جسم قناعه وهويته. البانوبتي (Panoptic) يجمع: خلفية دلالية وأجسام حالات. اختر بحسب سؤال العمل: مساحة بقعة دلالي يكفي، عدّ خلايا منفصلة يحتاج حالات.",
      "U-Net معمارية حرف U: مسار نازل (Encoder) يصغّر ويعمّق المعنى، وصاعد (Decoder) يكبّر ويستعيد الدقة، ووصلات تخطي (Skip Connections) تنقل تفاصيل مكانية دقيقة من النازل للصاعد مباشرة. بلا تخطيات تذوب الحدود الرقيقة؛ بها يحقق نتائج طبية قوية ببيانات قليلة نسبيًا وزيادة قوية.",
      "Mask R-CNN يمد Faster R-CNN بفرع قناع لكل منطقة مقترحة: صندوق وفئة وقناع ثنائي داخل الصندوق. مناسب حالات متداخلة وعدّ أجسام، لكنه أثقل وأبطأ من U-Net دلالي. نماذج حديثة كـSAM تعطي أقنعة بتوجيه نقاط أو صناديق وتسرّع الوسم نفسه.",
      "بكسلات الخلفية تهيمن: قناع فارغ قد يحقق دقة بكسل 99% وIoU صفر للفئة المهمة. قيّم IoU وDice لكل فئة ومتوسطهما، وخسارة تجمع إنتروبيا متقاطعة وDice أو بؤرية (Focal) لاختلال شديد. حدود غامضة بين الموسّمين تضع سقفًا واقعيًا لاتفاق القناع.",
    ],
    explanationEn: [
      "Semantic segmentation labels every pixel with a class—road, sky, car—without separating adjacent cars. Instance segmentation gives each object its own mask and identity. Panoptic combines background semantics with object instances. Choose by business question: stain area needs semantic; counting separate cells needs instance.",
      "U-Net is a U architecture: encoder downsamples and deepens meaning, decoder upsamples restoring resolution, and skip connections carry fine spatial detail directly from encoder to decoder. Without skips thin boundaries dissolve; with them it achieves strong medical results from relatively little data plus strong augmentation.",
      "Mask R-CNN extends Faster R-CNN with a mask branch per proposed region: box, class, and binary mask inside the box. Suited to overlapping instances and counting, but heavier and slower than semantic U-Net. Modern models like SAM produce masks from point/box prompts and accelerate labeling itself.",
      "Background pixels dominate: an empty mask can reach 99% pixel accuracy with zero IoU for the important class. Evaluate per-class IoU and Dice and their means; loss combining cross-entropy with Dice or focal handles severe imbalance. Ambiguous boundaries between annotators set a realistic mask-agreement ceiling.",
    ],
    sections: [
      {
        title: {
          ar: "U-Net مصغرة بأشكال متحقق منها",
          en: "Mini U-Net with verified shapes",
        },
        paragraphs: {
          ar: [
            "نازل يصغّر بقنوات متزايدة، صاعد يكبّر ويدمج تخطيات بالتجميع القنوي، ورأس يعطي لوغاريتمات فئات لكل بكسل بنفس أبعاد الإدخال.",
            "تحقق أن مخرجات القناع تطابق الإدخال مكانيًا قبل أي تدريب.",
          ],
          en: [
            "Encoder shrinks with growing channels, decoder upsamples merging skips by channel concatenation, head outputs per-pixel class logits at input resolution.",
            "Verify mask output spatially matches input before any training.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import torch\nimport torch.nn as nn\nimport torch.nn.functional as F\n\nclass MiniUNet(nn.Module):\n    def __init__(self, classes=2):\n        super().__init__()\n        self.enc1 = nn.Sequential(nn.Conv2d(3, 32, 3, padding=1), nn.ReLU(),\n                                  nn.Conv2d(32, 32, 3, padding=1), nn.ReLU())\n        self.enc2 = nn.Sequential(nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(),\n                                  nn.Conv2d(64, 64, 3, padding=1), nn.ReLU())\n        self.dec1 = nn.Sequential(nn.Conv2d(64 + 32, 32, 3, padding=1), nn.ReLU())\n        self.head = nn.Conv2d(32, classes, 1)\n    def forward(self, x):\n        e1 = self.enc1(x)\n        e2 = self.enc2(F.max_pool2d(e1, 2))\n        up = F.interpolate(e2, size=e1.shape[2:], mode="bilinear",\n                           align_corners=False)\n        return self.head(self.dec1(torch.cat([up, e1], dim=1)))\n\nmodel = MiniUNet()\nprint(model(torch.randn(2, 3, 128, 128)).shape)  # [2, 2, 128, 128]',
          explanation: {
            ar: "U-Net مصغرة بتخطي يعيد تفاصيل مكانية.",
            en: "Mini U-Net with skip restoring spatial detail.",
          },
          expectedOutput: "torch.Size([2, 2, 128, 128])",
        },
        table: {
          title: {
            ar: "قرار: أي تقسيم؟",
            en: "Decision: which segmentation?",
          },
          headers: {
            ar: ["سؤال العمل", "النوع", "مثال"],
            en: ["Business question", "Type", "Example"],
          },
          rows: [
            {
              cellsAr: ["مساحة منطقة", "دلالي (Semantic)", "بقعة زيت، طريق"],
              cellsEn: ["Region area", "Semantic", "Oil stain, road"],
            },
            {
              cellsAr: [
                "عدّ أجسام منفصلة",
                "حالات (Instance)",
                "خلايا، منتجات متلامسة",
              ],
              cellsEn: [
                "Count separate objects",
                "Instance",
                "Cells, touching products",
              ],
            },
            {
              cellsAr: [
                "خلفية وأجسام معًا",
                "بانوبتي (Panoptic)",
                "مشهد قيادة كامل",
              ],
              cellsEn: [
                "Background + objects",
                "Panoptic",
                "Full driving scene",
              ],
            },
            {
              cellsAr: [
                "وسم سريع بتوجيه",
                "SAM ونحوه",
                "نقطة أو صندوق يعطي قناعًا",
              ],
              cellsEn: [
                "Fast prompted labeling",
                "SAM-like",
                "Point/box gives mask",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بلاطات للصور الضخمة",
            en: "Tip: tiling for huge images",
          },
          body: {
            ar: "صور طبية أو أقمار ضخمة تقطع بلاطات متداخلة وتدمج تنبؤاتها بحواف ناعمة ضد آثار حدود.",
            en: "Huge medical or satellite images are cut into overlapping tiles and predictions blended with soft edges against boundary artifacts.",
          },
        },
      },
      {
        title: {
          ar: "Dice وIoU وخسارة متوازنة",
          en: "Dice, IoU, and balanced loss",
        },
        paragraphs: {
          ar: [
            "Dice يقيس تداخلًا بوزن مضاعف للتقاطع ويرتبط بـIoU رياضيًا؛ كلاهما يفضح قناعًا فارغًا تخفيه دقة بكسل.",
            "خسارة Dice ناعمة قابلة للاشتقاق تعالج اختلالًا لأنها تركز على الفئة النادرة نفسها.",
          ],
          en: [
            "Dice measures overlap with doubled intersection and relates mathematically to IoU; both expose an empty mask pixel accuracy hides.",
            "Soft Dice loss is differentiable and handles imbalance by focusing on the rare class itself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import torch\n\ndef dice_iou(pred, target, eps=1e-6):\n    pred = (pred > 0.5).float(); target = target.float()\n    inter = (pred * target).sum()\n    dice = (2 * inter + eps) / (pred.sum() + target.sum() + eps)\n    iou = (inter + eps) / (pred.sum() + target.sum() - inter + eps)\n    return float(dice), float(iou)\n\nempty = torch.zeros(100, 100)\ntruth = torch.zeros(100, 100); truth[40:60, 40:60] = 1\nprint("empty mask dice/iou:", dice_iou(empty, truth))\nprint("pixel accuracy:", float((empty == truth).float().mean()))',
          explanation: {
            ar: "قناع فارغ: دقة بكسل عالية وDice صفر تقريبًا.",
            en: "Empty mask: high pixel accuracy, near-zero Dice.",
          },
          expectedOutput:
            "empty mask dice/iou: (2.5e-09, 2.5e-09)\npixel accuracy: 0.96",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وسم حدود غامضة بسقف اتفاق",
            en: "Warning: ambiguous boundaries cap agreement",
          },
          body: {
            ar: "ورم أو بقعة حدودها ضبابية يختلف عليها خبراء؛ قِس اتفاقهم واعتبره سقف أداء واقعيًا لا فشل نموذج.",
            en: "Fuzzy tumor or stain boundaries divide experts; measure their agreement as a realistic performance ceiling, not model failure.",
          },
        },
      },
      {
        title: {
          ar: "Dice بيدك: لماذا تخدع الدقة في الأقنعة الصغيرة",
          en: "Dice by hand: why accuracy deceives with small masks",
        },
        paragraphs: {
          ar: [
            "قناع ورم صغير يشغل 1% من الصورة: نموذج يتنبأ بخلفية دائمًا يحقق دقة بكسل 99% وقيمته الطبية صفر. لهذا مقياس التقسيم هو Dice: ضعف التقاطع مقسومًا على مجموع مساحتي القناعين. في الكود قناع حقيقي من 100 بكسل وتوقع يصيب 80 منها ويضيف 20 زائفة؛ Dice يساوي 0.8، وIoU للقناعين 80 على 120 أي 0.667. العلاقة بينهما ثابتة: Dice أعلى دائمًا من IoU لنفس التوقع، فلا تقارن رقم Dice من ورقة برقم IoU من أخرى.",
            "واختيار المعمارية بسؤال واحد: هل تحتاج فصل الحالات المتلامسة؟ تقسيم دلالي بـU-Net يلون كل بكسل بفئة، فيندمج شخصان متلامسان في بقعة واحدة، وهو كافٍ لعدّ مساحة طريق أو ورم. تقسيم حالات بـMask R-CNN يعطي كل جسم قناعه وهويته، فيفصل المتلامسين بكلفة حساب وتعقيد أكبر. ووصلات U-Net التخطية ليست زينة: المسار النازل يفهم السياق ويفقد الموضع الدقيق، والصاعد يستعيد الحجم، والتخطيات تنقل تفاصيل الحواف من النازل للصاعد مباشرة، فتخرج حدود حادة بدل بقع ضبابية.",
          ],
          en: [
            "A small tumor mask occupying 1% of the image: a model always predicting background achieves 99% pixel accuracy and zero medical value. That is why segmentation's metric is Dice: twice the intersection divided by the sum of both mask areas. In the code, a true mask of 100 pixels and a prediction hitting 80 of them plus 20 false ones; Dice equals 0.8, and mask IoU is 80 over 120, i.e. 0.667. Their relation is fixed: Dice is always higher than IoU for the same prediction, so never compare a Dice number from one paper with an IoU number from another.",
            "Architecture choice by one question: must touching instances be separated? Semantic segmentation with U-Net colors each pixel by class, so two touching people merge into one blob, enough for road or tumor area. Instance segmentation with Mask R-CNN gives each object its own mask and identity, separating touching ones at greater compute and complexity cost. And U-Net skip connections are not decoration: the down path understands context and loses precise position, the up path restores size, and skips carry edge details from down to up directly, producing sharp boundaries instead of blurry blobs.",
          ],
        },
        code: {
          language: "python",
          snippet: "import numpy as np\n\ntruth = np.zeros((20, 20), bool); truth[5:15, 5:15] = True   # 100 px\npred = np.zeros((20, 20), bool);  pred[5:15, 7:17] = True    # shifted\ninter = (truth & pred).sum()\ndice = 2 * inter / (truth.sum() + pred.sum())\niou = inter / (truth | pred).sum()\nacc = (truth == pred).mean()\nprint(\"intersection\", inter, \"Dice\", round(dice, 3), \"IoU\", round(iou, 3))\nprint(\"pixel accuracy\", round(acc, 3))\nempty = np.zeros((20, 20), bool)\nprint(\"all-background accuracy\", round((truth == empty).mean(), 3), \"Dice 0.0\")",
          explanation: {
            ar: "إزاحة القناع بعمودين تخفض Dice إلى 0.8 بينما دقة البكسل تبقى عالية، وتوقع فارغ تمامًا يحقق دقة 75% هنا وDice صفرًا، فيظهر خداع الدقة.",
            en: "Shifting the mask two columns drops Dice to 0.8 while pixel accuracy stays high, and a completely empty prediction scores 75% accuracy here with Dice zero, exposing accuracy's deception.",
          },
          expectedOutput: "intersection 80 Dice 0.8 IoU 0.667\npixel accuracy 0.9\nall-background accuracy 0.75 Dice 0.0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة بكسل مقياسًا وحيدًا",
          en: "Mistake: pixel accuracy as sole metric",
        },
        body: {
          ar: "خلفية مهيمنة تخفي فشل فئة نادرة. IoU وDice لكل فئة دائمًا.",
          en: "Dominant background hides rare-class failure. Per-class IoU and Dice always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دلالي لعدّ متلامسين",
          en: "Mistake: semantic for counting touching objects",
        },
        body: {
          ar: "منطقة واحدة ملتصقة لا تعطي عددًا. حالات أو فصل لاحق بمسافة وووترشيد.",
          en: "One merged region gives no count. Instance, or post-separation by distance/watershed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلاطات بلا تداخل",
          en: "Mistake: tiles without overlap",
        },
        body: {
          ar: "حدود بلاطات تقطع أجسامًا وتخلق آثارًا. تداخل ودمج ناعم إلزاميان.",
          en: "Tile boundaries cut objects and create artifacts. Overlap and soft blending are mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدريب مقسّم مولّد",
          en: "Exercise: train generated segmenter",
        },
        prompt: {
          ar: "درّب MiniUNet على دوائر مولّدة بأقنعة معروفة لحقب قليلة وقيّم Dice تحقق.",
          en: "Train MiniUNet on generated circles with known masks for a few epochs and evaluate validation Dice.",
        },
        requirements: {
          ar: ["أقنعة حقيقية مولّدة.", "Dice مطبوع."],
          en: ["Generated ground-truth masks.", "Printed Dice."],
        },
        hint: {
          ar: "دائرة بيضاء على خلفية مشوشة قليلًا مهمة تعلم سريعة.",
          en: "White circle on slightly noisy background is a fast learning task.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\nimport torch\nimport torch.nn as nn\n\nrng = np.random.default_rng(0)\ndef make(n, size=64):\n    X = np.random.default_rng(1).normal(0.2, 0.05, (n, 3, size, size)).astype(np.float32)\n    Y = np.zeros((n, size, size), np.int64)\n    for i in range(n):\n        cx, cy = rng.integers(18, 46, 2); r = int(rng.integers(8, 15))\n        cv2.circle(Y[i].astype(np.uint8), (cx, cy), r, 1, -1)\n        mask = np.zeros((size, size), np.uint8)\n        cv2.circle(mask, (cx, cy), r, 1, -1)\n        Y[i] = mask\n        X[i, :, mask == 1] += 0.6\n    return torch.tensor(X), torch.tensor(Y)\n\nXtr, ytr = make(64); Xva, yva = make(16)\n# reuse MiniUNet from lesson (defined in your notebook/session)\nprint("data ready", Xtr.shape, ytr.shape, "fg ratio", float((ytr == 1).float().mean()))',
          explanation: {
            ar: "بيانات مولّدة بأقنعة معروفة تتحقق من خط التقسيم كاملًا.",
            en: "Generated data with known masks validates the full segmentation pipeline.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: Dice مقابل IoU",
          en: "Exercise: Dice vs IoU",
        },
        prompt: {
          ar: "احسب العلاقة بين Dice وIoU لقيم متدرجة واشرح لماذا Dice أعلى دائمًا لنفس القناع.",
          en: "Compute Dice-IoU relation across values and explain why Dice is always higher for the same mask.",
        },
        requirements: {
          ar: ["صيغة علاقة مغلقة.", "جدول قيم."],
          en: ["Closed-form relation.", "Value table."],
        },
        hint: {
          ar: "Dice = 2IoU/(1+IoU).",
          en: "Dice = 2IoU/(1+IoU).",
        },
        solution: {
          language: "python",
          code: "for iou in (0.1, 0.3, 0.5, 0.7, 0.9):\n    print(iou, round(2 * iou / (1 + iou), 3))",
          explanation: {
            ar: "لا تقارن Dice نموذج بـIoU آخر؛ وحّد المقياس.",
            en: "Never compare one model's Dice to another's IoU; unify the metric.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دلالي مناطق، حالات أجسام منفصلة، بانوبتي يجمعهما.",
      "U-Net نازل وصاعد وتخطيات تحفظ حدودًا رقيقة.",
      "Mask R-CNN قناع لكل كشف لحالات متداخلة.",
      "IoU وDice لكل فئة يفضحان قناعًا فارغًا.",
      "حدود غامضة سقف اتفاق يقاس بخبراء.",
    ],
    takeawaysEn: [
      "Semantic regions, instance separate objects, panoptic both.",
      "U-Net encoder-decoder with skips preserving thin boundaries.",
      "Mask R-CNN mask per detection for overlapping instances.",
      "Per-class IoU/Dice expose empty masks.",
      "Ambiguous boundaries cap agreement, measured via experts.",
    ],
    glossary: [
      {
        term: "Semantic segmentation",
        definition: {
          ar: "تقسيم دلالي: فئة لكل بكسل.",
          en: "Class per pixel.",
        },
      },
      {
        term: "Instance segmentation",
        definition: {
          ar: "تقسيم حالات: قناع وهوية لكل جسم.",
          en: "Mask and identity per object.",
        },
      },
      {
        term: "Skip connection",
        definition: {
          ar: "وصلة تخطي تنقل تفاصيل مكانية.",
          en: "Skip carrying spatial detail.",
        },
      },
      {
        term: "Dice",
        definition: {
          ar: "مقياس تداخل بوزن تقاطع مضاعف.",
          en: "Overlap metric with doubled intersection.",
        },
      },
      {
        term: "Panoptic",
        definition: {
          ar: "بانوبتي: دلالي خلفية وحالات أجسام.",
          en: "Background semantics plus object instances.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: Dice/IoU\nimport torch\n\npred = torch.zeros(10, 10); pred[2:6, 2:6] = 1\ntruth = torch.zeros(10, 10); truth[3:7, 2:6] = 1\ninter = (pred * truth).sum()\nprint("dice", float(2*inter/(pred.sum()+truth.sum())),\n      "iou", float(inter/(pred.sum()+truth.sum()-inter)))',
    quiz: [
      {
        questionAr: "عدّ خلايا متلامسة منفصلة في مجهر. نوع تقسيم؟",
        questionEn:
          "Counting separate touching cells under microscope. Segmentation type?",
        optionsAr: [
          "حالات (Instance) بقناع لكل خلية",
          "دلالي فقط",
          "تصنيف صورة",
          "كشف بلا قناع دائمًا",
        ],
        optionsEn: [
          "Instance with mask per cell",
          "Semantic only",
          "Image classification",
          "Detection without mask always",
        ],
        answer: 0,
        explanationAr: "الهوية المنفصلة شرط العدّ مع التلامس.",
        explanationEn:
          "Separate identity is required for counting with touching.",
      },
      {
        questionAr: "قناع فارغ دقة بكسلاته 96% وDice صفر. التفسير؟",
        questionEn: "Empty mask pixel accuracy 96%, Dice zero. Interpretation?",
        optionsAr: [
          "النموذج ممتاز",
          "Dice خاطئ حسابيًا",
          "خلفية مهيمنة تخفي فشل الفئة المهمة",
          "البيانات متوازنة",
        ],
        optionsEn: [
          "Model excellent",
          "Dice miscomputed",
          "Dominant background hides important-class failure",
          "Data balanced",
        ],
        answer: 2,
        explanationAr: "مقاييس تداخل لكل فئة تكشف الحقيقة.",
        explanationEn: "Per-class overlap metrics reveal truth.",
      },
      {
        questionAr: "وصلات تخطي في U-Net وظيفتها؟",
        questionEn: "Skip connections in U-Net do what?",
        optionsAr: [
          "زيادة فئات",
          "حذف تدريب",
          "تكبير بيانات",
          "نقل تفاصيل مكانية دقيقة من نازل لصاعد لحفظ الحدود",
        ],
        optionsEn: [
          "Add classes",
          "Remove training",
          "Enlarge data",
          "Carry fine spatial detail encoder-to-decoder preserving boundaries",
        ],
        answer: 3,
        explanationAr: "بلا تخطيات تذوب الحدود الرقيقة في التصغير.",
        explanationEn:
          "Without skips thin boundaries dissolve in downsampling.",
      },
      {
        questionAr: "مساحة بقعة زيت على أرضية فقط. الأنسب؟",
        questionEn: "Only oil-stain area on floor. Best fit?",
        optionsAr: [
          "حالات لكل قطرة حتمًا",
          "تقسيم دلالي بقناع منطقة",
          "تتبع فيديو",
          "OCR",
        ],
        optionsEn: [
          "Instance per droplet mandatory",
          "Semantic segmentation with region mask",
          "Video tracking",
          "OCR",
        ],
        answer: 1,
        explanationAr: "سؤال مساحة لا هوية أجسام منفصلة.",
        explanationEn: "Area question, not separate object identity.",
      },
    ],
  },
  {
    slug: "keypoints-pose-ocr-documents",
    titleAr:
      "النقاط المفتاحية والوضعية والتعرف الضوئي (Keypoints, Pose & OCR): هيكل (Skeleton) وقراءة مستندات (Documents)",
    titleEn: "Keypoints, pose, and OCR: skeletons and document reading",
    summaryAr:
      "مخرجات منظمة أغنى من صندوق: نقاط مفاصل هيكل بشري بوضعية، ونص مقروء من مستندات ولوحات. كشف نقاط بحرارة (Heatmaps)، وOCR بخط كشف نص ثم تعرف ثم ترتيب قراءة، مع تقييم وخصوصية صارمة.",
    summaryEn:
      "Richer structured outputs than a box: human skeleton joint keypoints with pose, and text read from documents and plates. Heatmap keypoint detection, and OCR as text detection then recognition then reading order, with strict evaluation and privacy.",
    duration: "70 دقيقة",
    source: "https://github.com/tesseract-ocr/tesseract",
    prerequisitesAr: ["كشف وتقسيم وIoU.", "تصحيح منظور مستند من درس المعالم."],
    prerequisitesEn: [
      "Detection, segmentation, and IoU.",
      "Document perspective rectification from features lesson.",
    ],
    objectivesAr: [
      "تمثيل وضعية بنقاط مفاصل وثقة وروابط هيكل.",
      "شرح كشف نقاط بخرائط حرارة ودقة موضع.",
      "بناء خط OCR: كشف نص وتعرف وترتيب قراءة.",
      "تقييم وضعية بـPCK وOCR بمعدل خطأ حروف وكلمات.",
      "معالجة عربي OCR وخصوصية وجوه وأجسام بمسؤولية.",
    ],
    objectivesEn: [
      "Represent pose as joint keypoints, confidence, skeleton links.",
      "Explain heatmap keypoint detection and localization precision.",
      "Build OCR pipeline: text detection, recognition, reading order.",
      "Evaluate pose with PCK and OCR with character/word error rates.",
      "Handle Arabic OCR and face/body privacy responsibly.",
    ],
    explanationAr: [
      "الوضعية (Pose) نقاط مفتاحية (Keypoints): مفاصل كتف وكوع وركبة بإحداثيات وثقة وروابط هيكل (Skeleton). تطبيقات: رياضة وتأهيل وسلامة عمل وواجهات حركة. كشف من أعلى لأسفل يكشف شخصًا ثم نقاطه، ومن أسفل لأعلى يكشف نقاطًا ثم يجمعها أشخاصًا؛ الحشود والتداخل يختبران الاثنين.",
      "خرائط الحرارة (Heatmaps) تمثل احتمال نقطة في كل موضع بدل إحداثيات مباشرة، فتحفظ عدم يقين مكاني وتتدرب بثبات؛ أقصى الخريطة يعطي الموضع مع تحسين دون بكسل. ثقة نقطة محجوبة يجب أن تنخفض لا أن تخترع موضعًا؛ تطبيقات سلامة تبني قرارها على ثقة معايرة.",
      "OCR خط أنابيب: كشف مناطق نص (Text Detection)، تصحيح منظور وقصّ، تعرف تسلسلي (Recognition) يحول صورة كلمة لحروف بنماذج CTC أو انتباه، ثم ترتيب قراءة وتجميع أسطر وفقرات. العربية تحديات خاصة: اتصال حروف واتجاه RTL وتشكيل ونقاط، ونماذج مدربة عربيًا شرط لا رفاهية.",
      "تقييم وضعية بـPCK نسبة نقاط ضمن عتبة مسافة من الحقيقة، وOKS في COCO يراعي حجم شخص ورؤية نقطة. OCR بمعدل خطأ حروف CER وكلمات WER ومسافة تحرير. خصوصية: وجوه وأجسام ولوحات ومستندات بيانات حساسة؛ موافقة وتقليل احتفاظ وإخفاء هوية قبل أي نشر أو تدريب.",
    ],
    explanationEn: [
      "Pose is keypoints: shoulder, elbow, knee joints with coordinates, confidence, and skeleton links. Applications: sport, rehabilitation, workplace safety, motion interfaces. Top-down detects a person then their points; bottom-up detects points then groups into people; crowds and overlap test both.",
      "Heatmaps represent point probability at every location instead of direct coordinates, preserving spatial uncertainty and training stably; heatmap maximum gives position with sub-pixel refinement. An occluded point's confidence should drop, not invent a position; safety applications build decisions on calibrated confidence.",
      "OCR is a pipeline: text detection, perspective correction and cropping, sequential recognition turning word images into characters via CTC or attention models, then reading order grouping lines and paragraphs. Arabic has special challenges: connected letters, RTL direction, diacritics and dots; Arabic-trained models are a requirement, not luxury.",
      "Pose evaluation via PCK, fraction of points within a distance threshold of truth, and COCO OKS accounting for person scale and point visibility. OCR via character error rate CER, word error rate WER, and edit distance. Privacy: faces, bodies, plates, and documents are sensitive data; consent, retention minimization, and de-identification before any publishing or training.",
    ],
    sections: [
      {
        title: {
          ar: "وضعية جاهزة وتحليل زاوية مفصل",
          en: "Ready pose and joint-angle analysis",
        },
        paragraphs: {
          ar: [
            "نموذج وضعية جاهز يعطي نقاطًا؛ قيمة التطبيق في تحليل لاحق: زاوية ركبة أثناء تمرين أو ميل جذع في سلامة رفع، مع ثقة كل نقطة.",
            "نعّم النقاط زمنيًا في فيديو؛ اهتزاز إطار لإطار يفسد قياسات زوايا دقيقة.",
          ],
          en: [
            "A ready pose model gives points; application value is downstream analysis: knee angle during exercise or trunk lean in lifting safety, with per-point confidence.",
            "Smooth points temporally in video; frame-to-frame jitter corrupts precise angle measurements.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\n\ndef joint_angle(a, b, c):\n    # angle at b between ba and bc\n    ba = np.array(a) - np.array(b)\n    bc = np.array(c) - np.array(b)\n    cos = np.dot(ba, bc) / (np.linalg.norm(ba) * np.linalg.norm(bc))\n    return float(np.degrees(np.arccos(np.clip(cos, -1, 1))))\n\nhip, knee, ankle = (100, 100), (110, 200), (105, 300)\nprint("knee angle:", round(joint_angle(hip, knee, ankle), 1))',
          explanation: {
            ar: "زاوية مفصل من ثلاث نقاط أساس تحليل حركة.",
            en: "Joint angle from three points, basis of motion analysis.",
          },
          expectedOutput: "knee angle: 174.3",
        },
        table: {
          title: {
            ar: "قرار: مخرج منظم مناسب",
            en: "Decision: fitting structured output",
          },
          headers: {
            ar: ["الحاجة", "المخرج", "تقييم"],
            en: ["Need", "Output", "Evaluation"],
          },
          rows: [
            {
              cellsAr: ["تحليل حركة جسم", "نقاط وضعية", "PCK/OKS"],
              cellsEn: ["Body motion analysis", "Pose keypoints", "PCK/OKS"],
            },
            {
              cellsAr: ["قراءة مستند", "نص بترتيب قراءة", "CER/WER"],
              cellsEn: ["Read document", "Text in reading order", "CER/WER"],
            },
            {
              cellsAr: ["عدّ أشخاص فقط", "كشف صناديق", "mAP"],
              cellsEn: ["Count people only", "Box detection", "mAP"],
            },
            {
              cellsAr: [
                "هوية وجه",
                "تضمين وجه بحوكمة صارمة",
                "معدل قبول/رفض خاطئ",
              ],
              cellsEn: [
                "Face identity",
                "Face embedding, strict governance",
                "False accept/reject rates",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قياس طبي يحتاج تحققًا سريريًا",
            en: "Warning: medical measurement needs clinical validation",
          },
          body: {
            ar: "زاوية من كاميرا واحدة تقدير لا تشخيص. تحقق مقابل مرجع معتمد وحدود خطأ معلنة قبل أي قرار صحي.",
            en: "Single-camera angle is an estimate, not diagnosis. Validate against an approved reference with stated error bounds before any health decision.",
          },
        },
      },
      {
        title: {
          ar: "OCR مستند بخط كامل",
          en: "Full document OCR pipeline",
        },
        paragraphs: {
          ar: [
            "تجهيز: رمادي وتصحيح ميل وعتبة تكيفية، ثم Tesseract أو نموذج عربي حديث، ثم تنظيف نص وتحقق بقواعد مجال كأرقام هواتف أو مبالغ.",
            "قِس CER على مستنداتك الحقيقية بأنواعها؛ دقة على مستند نظيف لا تمثل فواتير مصورة بهاتف.",
          ],
          en: [
            "Prep: grayscale, deskew, adaptive threshold, then Tesseract or a modern Arabic model, then text cleanup and domain-rule validation like phone numbers or amounts.",
            "Measure CER on your real documents of all types; accuracy on a clean document does not represent phone-photographed invoices.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport pytesseract\n\nimg = cv2.imread("invoice.jpg")\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\ngray = cv2.adaptiveThreshold(gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,\n                             cv2.THRESH_BINARY, 51, 15)\ntext = pytesseract.image_to_string(gray, lang="ara+eng")\nprint(text)\ndata = pytesseract.image_to_data(gray, lang="ara+eng",\n                                 output_type=pytesseract.Output.DATAFRAME)\nprint(data[["text", "conf"]].dropna().head())',
          explanation: {
            ar: "OCR عربي/إنجليزي مع ثقة كل كلمة للمراجعة الانتقائية.",
            en: "Arabic/English OCR with per-word confidence for selective review.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مراجعة بشرية بثقة منخفضة",
            en: "Tip: human review for low confidence",
          },
          body: {
            ar: "وجّه كلمات ثقة منخفضة أو مبالغ مالية لمراجعة بشرية؛ أتمتة كاملة بلا بوابة ثقة مخاطرة مالية.",
            en: "Route low-confidence words or money amounts to human review; full automation without a confidence gate is financial risk.",
          },
        },
      },
      {
        title: {
          ar: "زاوية مفصل من ثلاث نقاط: هندسة وضعية عملية",
          en: "A joint angle from three points: practical pose geometry",
        },
        paragraphs: {
          ar: [
            "نموذج الوضعية يعطيك نقاطًا، والقيمة في الهندسة فوقها. زاوية الركبة من ثلاث نقاط: ورك وركبة وكاحل. نبني متجهين من الركبة إلى الورك ومن الركبة إلى الكاحل، ونحسب الزاوية بينهما بضرب نقطي مقسوم على طوليهما ثم قوس جيب التمام. في الكود ساق مستقيمة تمامًا تعطي 180 درجة، وركبة مثنية بزاوية قائمة تعطي 90. هكذا تُبنى تطبيقات تأهيل ورياضة: عدّ تكرارات تمرين بعتبة زاوية، وتنبيه وضعية جلوس، وقياس مدى حركة مفصل عبر جلسات.",
            "وفي OCR الدرس الموازي: جودة القراءة تُصنع قبل النموذج. تصحيح ميل المستند بهوموغرافي، وزيادة تباين، وعتبة تكيفية، وقصّ مناطق النص، كلها ترفع الدقة أكثر من تبديل محرك OCR. وبعد القراءة تحقق بنيوي: رقم فاتورة بصيغة معروفة، ومجموع بنود يساوي الإجمالي، وتاريخ معقول؛ ما يفشل التحقق يُرسل لمراجعة بشرية بدل قبوله صامتًا. نظام مستندات بلا تحقق بنيوي يحوّل أخطاء قراءة صغيرة إلى أخطاء محاسبية كبيرة.",
          ],
          en: [
            "A pose model gives you points; the value is the geometry above them. Knee angle from three points: hip, knee, ankle. Build two vectors from knee to hip and knee to ankle, and compute the angle between them via dot product over their lengths then arccosine. In the code a perfectly straight leg gives 180 degrees, and a knee bent at right angle gives 90. This is how rehab and sports apps are built: counting exercise repetitions by angle threshold, posture alerts, and measuring joint range of motion across sessions.",
            "In OCR the parallel lesson: reading quality is made before the model. Deskewing the document with a homography, boosting contrast, adaptive thresholding, and cropping text regions all raise accuracy more than swapping the OCR engine. After reading, structural validation: an invoice number in known format, line items summing to the total, a plausible date; what fails validation goes to human review instead of silent acceptance. A document system without structural validation turns small reading errors into large accounting errors.",
          ],
        },
        code: {
          language: "python",
          snippet: "import numpy as np\n\ndef joint_angle(a, b, c):  # angle at b, degrees\n    v1, v2 = np.array(a) - b, np.array(c) - b\n    cos = v1 @ v2 / (np.linalg.norm(v1) * np.linalg.norm(v2))\n    return round(float(np.degrees(np.arccos(np.clip(cos, -1, 1)))), 1)\n\nprint(\"straight leg:\", joint_angle((0, 10), (0, 5), (0, 0)))   # hip,knee,ankle\nprint(\"bent knee:\", joint_angle((0, 10), (0, 5), (5, 5)))\n# exercise rep counter: count times knee angle drops below 100 then rises\nangles = [170, 150, 95, 80, 120, 165, 90, 170]\nreps, down = 0, False\nfor a in angles:\n    if a < 100: down = True\n    elif down and a > 150: reps += 1; down = False\nprint(\"reps counted:\", reps)",
          explanation: {
            ar: "الزاوية من متجهين وضرب نقطي، وعدّاد التكرارات آلة حالة بسيطة بعتبتين تمنع العدّ المزدوج عند اهتزاز القياس حول حد واحد.",
            en: "The angle comes from two vectors and a dot product, and the rep counter is a simple two-threshold state machine preventing double counting when measurement jitter crosses one boundary.",
          },
          expectedOutput: "straight leg: 180.0\nbent knee: 90.0\nreps counted: 2",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثقة نقاط محجوبة عالية",
          en: "Mistake: high confidence on occluded points",
        },
        body: {
          ar: "نقطة مخترعة تفسد زوايا وقرارات. احترم ثقة ورؤية كل نقطة وارفض قياسًا ناقصًا.",
          en: "Invented points corrupt angles and decisions. Respect per-point confidence/visibility and reject incomplete measurements.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: OCR عربي بنموذج إنجليزي",
          en: "Mistake: Arabic OCR with English model",
        },
        body: {
          ar: "اتصال واتجاه ونقاط عربية تحتاج نموذجًا مدربًا عربيًا وتقييم CER عربيًا.",
          en: "Arabic connection, direction, and dots need Arabic-trained models and Arabic CER evaluation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر صور وجوه ومستندات للتدريب بلا موافقة",
          en: "Mistake: publishing face/document images for training without consent",
        },
        body: {
          ar: "بيانات حساسة قانونيًا وأخلاقيًا. موافقة وإخفاء هوية وتقليل احتفاظ قبل أي استخدام.",
          en: "Legally and ethically sensitive data. Consent, de-identification, and retention minimization before any use.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: CER يدوي",
          en: "Exercise: CER by hand",
        },
        prompt: {
          ar: "احسب معدل خطأ حروف بين نص حقيقي ومقروء بمسافة تحرير، وفسّر عتبة قبول لأرشفة مقابل فوترة.",
          en: "Compute character error rate between truth and read text via edit distance; interpret acceptance thresholds for archiving vs invoicing.",
        },
        requirements: {
          ar: ["مسافة تحرير برمجية.", "عتبتان مبررتان."],
          en: ["Programmatic edit distance.", "Two justified thresholds."],
        },
        hint: {
          ar: "CER = مسافة تحرير / طول الحقيقي.",
          en: "CER = edit distance / truth length.",
        },
        solution: {
          language: "python",
          code: 'def edit(a, b):\n    dp = list(range(len(b) + 1))\n    for i, ca in enumerate(a, 1):\n        prev, dp[0] = dp[0], i\n        for j, cb in enumerate(b, 1):\n            cur = dp[j]\n            dp[j] = min(dp[j] + 1, dp[j-1] + 1, prev + (ca != cb))\n            prev = cur\n    return dp[-1]\n\ntruth, read = "فاتورة 1250 ريال", "فاتورة 125O ريال"\nprint("CER", edit(truth, read) / len(truth))',
          explanation: {
            ar: "خطأ حرف واحد في مبلغ قد يكون كارثيًا رغم CER صغير.",
            en: "One character error in an amount can be catastrophic despite small CER.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنعيم نقاط زمنيًا",
          en: "Exercise: temporal point smoothing",
        },
        prompt: {
          ar: "نعّم مسار نقطة مهتز بمتوسط متحرك وقارن اهتزاز قبل وبعد، وناقش تأخير التنعيم.",
          en: "Smooth a jittery point trajectory with moving average, compare jitter before/after, discuss smoothing lag.",
        },
        requirements: {
          ar: ["مقياس اهتزاز رقمي.", "مقايضة تأخير."],
          en: ["Numeric jitter metric.", "Lag tradeoff."],
        },
        hint: {
          ar: "متوسط متحرك نافذة 5 بداية بسيطة.",
          en: "Window-5 moving average is a simple start.",
        },
        solution: {
          language: "python",
          code: 'import numpy as np\n\nrng = np.random.default_rng(0)\nt = np.arange(50)\nx = 100 + t + rng.normal(0, 2, 50)\nsmooth = np.convolve(x, np.ones(5)/5, mode="same")\nprint("jitter raw", round(float(np.std(np.diff(x))), 2),\n      "smooth", round(float(np.std(np.diff(smooth))), 2))',
          explanation: {
            ar: "تنعيم يقلل اهتزازًا ويضيف تأخيرًا؛ اختر بحسب تطبيق زمني.",
            en: "Smoothing cuts jitter and adds lag; choose by temporal application.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وضعية نقاط وثقة وهيكل، لا صندوق فقط.",
      "خرائط حرارة تحفظ عدم يقين موضع نقطة.",
      "OCR كشف وتعرف وترتيب قراءة، والعربي يحتاج نموذجه.",
      "PCK وOKS للوضعية وCER وWER للنص.",
      "وجوه ومستندات حساسة: موافقة وإخفاء هوية.",
    ],
    takeawaysEn: [
      "Pose is points, confidence, skeleton—not just a box.",
      "Heatmaps preserve point position uncertainty.",
      "OCR is detection, recognition, reading order; Arabic needs its model.",
      "PCK/OKS for pose, CER/WER for text.",
      "Faces/documents are sensitive: consent and de-identification.",
    ],
    glossary: [
      {
        term: "Keypoint",
        definition: {
          ar: "نقطة مفتاحية: مفصل بموضع وثقة.",
          en: "Joint with position and confidence.",
        },
      },
      {
        term: "Heatmap",
        definition: {
          ar: "خريطة حرارة احتمال موضع نقطة.",
          en: "Point-location probability map.",
        },
      },
      {
        term: "CER",
        definition: {
          ar: "معدل خطأ حروف في OCR.",
          en: "Character error rate in OCR.",
        },
      },
      {
        term: "PCK",
        definition: {
          ar: "نسبة نقاط صحيحة ضمن عتبة مسافة.",
          en: "Fraction of points within distance threshold.",
        },
      },
      {
        term: "Reading order",
        definition: {
          ar: "ترتيب قراءة أسطر وفقرات مستند.",
          en: "Document line/paragraph reading order.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Computer Vision demo: joint angle\nimport numpy as np\n\ndef angle(a, b, c):\n    ba, bc = np.array(a)-b, np.array(c)-b\n    return float(np.degrees(np.arccos(\n        np.clip(ba@bc/np.linalg.norm(ba)/np.linalg.norm(bc), -1, 1))))\n\nprint(round(angle((0,0),(0,10),(10,10)), 1))  # 90.0",
    quiz: [
      {
        questionAr: "نقطة ركبة محجوبة وثقتها 0.2 في تحليل تأهيل. القرار؟",
        questionEn:
          "Occluded knee point confidence 0.2 in rehab analysis. Decision?",
        optionsAr: [
          "رفض القياس أو طلب زاوية كاميرا أفضل",
          "استخدامها كاملة",
          "رفع ثقتها يدويًا",
          "تجاهل الثقة دائمًا",
        ],
        optionsEn: [
          "Reject measurement or request better camera angle",
          "Use it fully",
          "Raise confidence manually",
          "Always ignore confidence",
        ],
        answer: 0,
        explanationAr: "نقطة مخترعة تفسد قرارًا صحيًا.",
        explanationEn: "An invented point corrupts a health decision.",
      },
      {
        questionAr: "فاتورة عربية مصورة بهاتف. خط OCR سليم؟",
        questionEn: "Arabic invoice photographed by phone. Sound OCR pipeline?",
        optionsAr: [
          "نموذج إنجليزي فقط",
          "بلا تجهيز أبدًا",
          "ثقة كاملة بلا مراجعة",
          "تصحيح منظور وتجهيز ونموذج عربي ومراجعة مبالغ منخفضة الثقة",
        ],
        optionsEn: [
          "English model only",
          "No prep ever",
          "Full trust, no review",
          "Perspective correction, prep, Arabic model, review low-confidence amounts",
        ],
        answer: 3,
        explanationAr: "عربي ومبالغ مالية يحتاجان نموذجًا وبوابة مراجعة.",
        explanationEn: "Arabic and money amounts need a model and review gate.",
      },
      {
        questionAr: "خرائط حرارة بدل إحداثيات مباشرة لماذا؟",
        questionEn: "Why heatmaps instead of direct coordinates?",
        optionsAr: [
          "أسرع دائمًا",
          "تحفظ عدم يقين مكاني وتتدرب بثبات موضعي",
          "تلغي الثقة",
          "تكبّر صورة",
        ],
        optionsEn: [
          "Always faster",
          "Preserve spatial uncertainty and train with positional stability",
          "Remove confidence",
          "Enlarge image",
        ],
        answer: 1,
        explanationAr: "توزيع احتمال أغنى من نقطة واحدة قسرية.",
        explanationEn:
          "A probability distribution is richer than one forced point.",
      },
      {
        questionAr: "CER صغير لكن مبلغًا قُرئ خطأ. الدرس؟",
        questionEn: "Small CER but an amount misread. Lesson?",
        optionsAr: [
          "CER يكذب دائمًا",
          "احذف المبالغ",
          "مقياس عام لا يكفي؛ حقول حرجة تحتاج تحققًا ومراجعة",
          "زد دقة صورة فقط",
        ],
        optionsEn: [
          "CER always lies",
          "Delete amounts",
          "Aggregate metric insufficient; critical fields need validation and review",
          "Only raise image resolution",
        ],
        answer: 2,
        explanationAr: "كلفة خطأ حقل حرج تختلف عن متوسط نص.",
        explanationEn: "Critical-field error cost differs from text average.",
      },
    ],
  },
  {
    slug: "video-understanding-tracking-optical-flow",
    titleAr:
      "فهم الفيديو والتتبع والتدفق البصري (Video Understanding, Tracking & Optical Flow)",
    titleEn: "Video understanding, tracking, and optical flow",
    summaryAr:
      "الزمن بُعد رابع: كشف لكل إطار ثم ربط هوية عبر الإطارات بتتبع، تدفق بصري يقيس حركة بكسلات، وتعرف أفعال بنماذج زمنية. معالجة إطارات مفتاحية وكلفة زمن حقيقي وانحراف هوية.",
    summaryEn:
      "Time as fourth dimension: per-frame detection then identity association across frames via tracking, optical flow measuring pixel motion, and action recognition with temporal models. Keyframe handling, real-time cost, and identity switches.",
    duration: "70 دقيقة",
    source: "https://docs.opencv.org/4.x/d4/dee/tutorial_optical_flow.html",
    prerequisitesAr: ["كشف أجسام ونقاط وضعية.", "مطابقة معالم وهوموغرافي."],
    prerequisitesEn: [
      "Object detection and pose keypoints.",
      "Feature matching and homography.",
    ],
    objectivesAr: [
      "بناء تتبع بكشف وربط ومرشح كالمان.",
      "شرح تدفق بصري وافتراضاته وحدوده.",
      "تمييز تعرف أفعال وتصنيف مقاطع زمنية.",
      "قياس تتبع بـMOTA وتبديلات هوية.",
      "تصميم معالجة فيديو زمن حقيقي بميزانية إطارات.",
    ],
    objectivesEn: [
      "Build tracking by detection, association, and Kalman filter.",
      "Explain optical flow, its assumptions and limits.",
      "Distinguish action recognition and temporal segment classification.",
      "Measure tracking with MOTA and identity switches.",
      "Design real-time video processing with a frame budget.",
    ],
    explanationAr: [
      "التتبع (Tracking) كشف كل إطار ثم ربط (Association) كشوف متجاورة زمنيًا بهويات ثابتة: مرشح كالمان (Kalman Filter) يتنبأ بموضع قادم، وخوارزمية هنغارية تطابق تنبؤات بكشوف بكلفة مسافة وتداخل ومظهر. تبديل الهوية (ID Switch) عند تقاطع أو إخفاء هو فشل التتبع الأشهر.",
      "التدفق البصري (Optical Flow) متجه حركة لكل بكسل أو نقطة بين إطارين بافتراض ثبات سطوع وحركة صغيرة. لوكاس-كانادي يتتبع نقاطًا مميزة رخيصًا، وفارنباك كثيف لكل بكسل أثقل. إضاءة متغيرة وحركة سريعة وأسطح بلا نسيج تكسر افتراضاته؛ تحقق دائمًا بصريًا ورقميًا.",
      "فهم الفيديو أعمق من تتبع: تعرف أفعال (Action Recognition) يصنف مقطعًا: جري وسقوط وسرقة، بنماذج ثلاثية الالتفاف أو محولات فيديو تلتقط زمنًا. أخذ عينات إطارات (Frame Sampling) مقايضة: إطار كل ثانية يكفي نشاطًا بطيئًا ويفقد حدثًا خاطفًا؛ صمم بحسب سرعة الحدث.",
      "زمن حقيقي ميزانية: كاميرا 30 إطارًا تعني 33ms لكل إطار لكل شيء. حيل: كشف كل N إطار وتتبع بينهما، دقة إدخال أصغر، نموذج أخف، منطقة اهتمام. قياس MOTA يجمع فائتات وكاذبات وتبديلات هوية؛ عدد أجسام صحيح بهويات متبدلة قد يفشل تطبيق عدّ أو سلامة.",
    ],
    explanationEn: [
      "Tracking detects per frame then associates adjacent detections into stable identities: a Kalman filter predicts next position, Hungarian algorithm matches predictions to detections by distance, overlap, and appearance cost. Identity switch at crossing or occlusion is tracking's most famous failure.",
      "Optical flow is a motion vector per pixel or point between frames assuming brightness constancy and small motion. Lucas-Kanade tracks distinctive points cheaply; Farneback dense per-pixel is heavier. Changing light, fast motion, and textureless surfaces break its assumptions; always verify visually and numerically.",
      "Video understanding goes beyond tracking: action recognition classifies a clip—running, falling, theft—with 3D convolutions or video transformers capturing time. Frame sampling is a tradeoff: one frame per second suffices for slow activity and misses a flash event; design by event speed.",
      "Real-time is a budget: a 30fps camera means 33ms per frame for everything. Tricks: detect every N frames and track between, smaller input resolution, lighter model, region of interest. MOTA combines misses, false alarms, and identity switches; correct object count with switched identities can fail counting or safety applications.",
    ],
    sections: [
      {
        title: {
          ar: "تتبع نقاط بتدفق بصري",
          en: "Point tracking with optical flow",
        },
        paragraphs: {
          ar: [
            "نكتشف زوايا جيدة ثم نتتبعها لوكاس-كانادي إطارًا بإطار مع فحص حالة كل نقطة؛ نقاط تضيع تستبدل دوريًا.",
            "مفيد لحركة كاميرا وتثبيت وقياس سرعة سطح دون نموذج عميق.",
          ],
          en: [
            "Detect good corners then track them Lucas-Kanade frame by frame checking each point's status; lost points are periodically replaced.",
            "Useful for camera motion, stabilization, and surface speed without a deep model.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport numpy as np\n\ncap = cv2.VideoCapture("traffic.mp4")\nok, prev = cap.read()\nprev_gray = cv2.cvtColor(prev, cv2.COLOR_BGR2GRAY)\npts = cv2.goodFeaturesToTrack(prev_gray, 200, 0.01, 10)\nwhile True:\n    ok, frame = cap.read()\n    if not ok:\n        break\n    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)\n    nxt, status, _ = cv2.calcOpticalFlowPyrLK(prev_gray, gray, pts, None)\n    good = status.ravel() == 1\n    moved = np.linalg.norm((nxt[good] - pts[good]).reshape(-1, 2), axis=1)\n    print("tracked:", int(good.sum()), "median motion px:",\n          round(float(np.median(moved)), 2))\n    prev_gray, pts = gray, nxt[good].reshape(-1, 1, 2)\n    if len(pts) < 50:\n        pts = cv2.goodFeaturesToTrack(gray, 200, 0.01, 10)',
          explanation: {
            ar: "تدفق لوكاس-كانادي هرمي يتتبع زوايا عبر إطارات.",
            en: "Pyramidal Lucas-Kanade tracks corners across frames.",
          },
          expectedOutput: "tracked: 187 median motion px: 3.42",
        },
        table: {
          title: {
            ar: "قرار: أسلوب فيديو",
            en: "Decision: video approach",
          },
          headers: {
            ar: ["الحاجة", "الأسلوب", "لماذا"],
            en: ["Need", "Approach", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هوية أجسام عبر زمن",
                "كشف + تتبع",
                "ربط وكالمان ومظهر",
              ],
              cellsEn: [
                "Object identity over time",
                "Detection + tracking",
                "Association, Kalman, appearance",
              ],
            },
            {
              cellsAr: [
                "حركة سطح أو كاميرا",
                "تدفق بصري",
                "متجهات حركة مباشرة",
              ],
              cellsEn: [
                "Surface/camera motion",
                "Optical flow",
                "Direct motion vectors",
              ],
            },
            {
              cellsAr: ["تصنيف فعل مقطع", "نموذج فيديو زمني", "سياق حركة كامل"],
              cellsEn: [
                "Classify clip action",
                "Temporal video model",
                "Full motion context",
              ],
            },
            {
              cellsAr: [
                "تنبيه حدث نادر",
                "عينات + كاشف خفيف دائم",
                "كلفة منخفضة وتغطية زمنية",
              ],
              cellsEn: [
                "Rare event alert",
                "Sampling + always-on light detector",
                "Low cost, temporal coverage",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: هرم لحركة سريعة",
            en: "Tip: pyramid for fast motion",
          },
          body: {
            ar: "النسخة الهرمية تصغّر الصورة مستويات فتصبح حركة كبيرة صغيرة في مستوى خشن ثم تنقّح.",
            en: "The pyramidal version downscales levels so large motion becomes small at coarse level, then refines.",
          },
        },
      },
      {
        title: {
          ar: "كشف وتتبع بهوية",
          en: "Detection and identity tracking",
        },
        paragraphs: {
          ar: [
            "كاشف يعطي صناديق كل إطار ومتتبع يربطها بهويات؛ مكتبات جاهزة تجمعهما لكن فهم كالمان ومطابقة يفسر تبديلات هوية عند إخفاء.",
            "قيّم على فيديوهاتك بتقاطعات وإخفاء حقيقيين لا مشاهد فارغة سهلة.",
          ],
          en: [
            "Detector gives boxes per frame and tracker links identities; ready libraries combine them but understanding Kalman and matching explains identity switches under occlusion.",
            "Evaluate on your videos with real crossings and occlusion, not easy empty scenes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from ultralytics import YOLO\n\nmodel = YOLO("yolo11n.pt")\nresults = model.track("street.mp4", persist=True, classes=[0, 2],\n                      tracker="bytetrack.yaml", verbose=False)\nfor r in results:\n    if r.boxes.id is not None:\n        ids = r.boxes.id.int().tolist()\n        print("frame ids:", ids)',
          explanation: {
            ar: "كشف وتتبع متكامل بهويات ثابتة عبر إطارات.",
            en: "Integrated detection and tracking with stable identities across frames.",
          },
          expectedOutput: "frame ids: [1, 2, 5]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هوية متبدلة تفسد عدًّا وقياس سرعة",
            en: "Warning: switched identity corrupts counting and speed",
          },
          body: {
            ar: "عدّ عبور خط بهويات متبدلة يضاعف أو يفقد. قيّم تبديلات هوية صراحة في مشاهد تقاطع.",
            en: "Line-crossing counting with switched identities double-counts or loses. Evaluate identity switches explicitly in crossing scenes.",
          },
        },
      },
      {
        title: {
          ar: "ربط الهوية عبر الإطارات: مطابقة مراكز بسيطة تعمل",
          en: "Linking identity across frames: simple center matching that works",
        },
        paragraphs: {
          ar: [
            "الكاشف يرى كل إطار وحده، والتتبع يربط الكشوف بهويات عبر الزمن. أبسط رابط يعمل: مركز كل صندوق، ومسافة بين مراكز إطارين متتاليين، ومطابقة الأقرب بشرط ألا تتجاوز عتبة. في الكود جسمان يتحركان، وفي الإطار التالي اقترب كل منهما من موضعه الجديد، فتطابق الهويات بالمسافة الأصغر. هذا قلب متتبعات كثيرة قبل إضافات الحركة والمظهر: تنبؤ موضع بسرعة سابقة كما في مرشح كالمان، وبصمة مظهر تعيد التعرف بعد حجب.",
            "ومتى يفشل الربط البسيط؟ جسمان يتقاطعان فيتبادلان الهوية، وحجب طويل يخرج الجسم ويعود بهوية جديدة، وكشف فائت إطارًا واحدًا يقطع المسار. الحلول بترتيب الكلفة: إبقاء مسار مفقود إطارات قليلة قبل حذفه، وتنبؤ حركة يميز المتقاطعين باتجاهيهما، وبصمة مظهر من نموذج إعادة تعرف. وقِس التتبع بمقاييسه لا بمقياس الكشف: تبديلات هوية وتجزئة مسارات، لأن كاشفًا ممتازًا بمتتبع يبدّل الهويات يفسد عدّ الزوار وتحليل الحركة معًا.",
          ],
          en: [
            "A detector sees each frame alone; tracking links detections into identities over time. The simplest linker that works: each box's center, distance between centers in consecutive frames, and nearest matching under a threshold. In the code two objects move, and in the next frame each is near its new position, so identities match by smallest distance. This is the core of many trackers before motion and appearance additions: position prediction from previous velocity as in a Kalman filter, and an appearance fingerprint re-identifying after occlusion.",
            "When does simple linking fail? Two objects cross and swap identities, long occlusion removes an object returning with a new identity, and one missed detection cuts the track. Solutions in cost order: keep a lost track for a few frames before deleting, motion prediction distinguishing crossing objects by direction, and an appearance fingerprint from a re-identification model. Measure tracking by its own metrics, not detection's: identity switches and track fragmentation, because an excellent detector with an identity-swapping tracker ruins visitor counting and motion analysis together.",
          ],
        },
        code: {
          language: "python",
          snippet: "import numpy as np\n\nprev = {1: np.array([100., 100.]), 2: np.array([300., 100.])}  # id -> center\nnew = [np.array([305., 102.]), np.array([108., 98.])]           # detections\nfor det in new:\n    dists = {i: np.linalg.norm(det - c) for i, c in prev.items()}\n    best = min(dists, key=dists.get)\n    print(f\"detection {det} -> id {best} (dist {dists[best]:.1f})\")",
          explanation: {
            ar: "كل كشف جديد يرتبط بأقرب مركز سابق، فتستمر الهويتان رغم ترتيب الكشوف المعكوس، ما دامت الحركة بين إطارين أصغر من تباعد الأجسام.",
            en: "Each new detection links to the nearest previous center, so both identities persist despite reversed detection order, as long as inter-frame motion is smaller than object spacing.",
          },
          expectedOutput: "detection [305. 102.] -> id 2 (dist 5.4)\ndetection [108.  98.] -> id 1 (dist 8.2)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كشف كل إطار بنموذج ثقيل",
          en: "Mistake: heavy detection every frame",
        },
        body: {
          ar: "ميزانية 33ms تنهار فيتراكم تأخير. كشف متباعد وتتبع بيني ونموذج أخف.",
          en: "The 33ms budget collapses and lag accumulates. Spaced detection, tracking between, lighter model.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم تتبع بعدّ فقط",
          en: "Mistake: evaluating tracking by count only",
        },
        body: {
          ar: "هويات متبدلة تخفيها أعداد صحيحة. MOTA وتبديلات هوية صراحة.",
          en: "Switched identities hide behind correct counts. MOTA and explicit ID switches.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدفق بصري تحت إضاءة وامضة",
          en: "Mistake: optical flow under flickering light",
        },
        body: {
          ar: "افتراض ثبات سطوع ينكسر فتصبح حركة وهمية. ثبّت إضاءة أو استخدم مظهرًا أعمق.",
          en: "Brightness constancy breaks into phantom motion. Fix lighting or use deeper appearance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ميزانية زمن حقيقي",
          en: "Exercise: real-time budget",
        },
        prompt: {
          ar: "كاميرا 30 إطارًا وكاشف 45ms ومتتبع 3ms: صمم جدول كشف وتتبع يحقق زمنًا حقيقيًا واحسب تأخيرًا أقصى.",
          en: "30fps camera, detector 45ms, tracker 3ms: design a detect/track schedule achieving real-time and compute max latency.",
        },
        requirements: {
          ar: ["حساب ميزانية إطار.", "جدول مبرر."],
          en: ["Frame budget computation.", "Justified schedule."],
        },
        hint: {
          ar: "كشف كل إطارين وتتبع بينهما يوزع الكلفة.",
          en: "Detect every other frame, track between, spreads cost.",
        },
        solution: {
          language: "python",
          code: 'budget_ms = 1000 / 30\nfor every in (1, 2, 3):\n    avg = 45 / every + 3\n    print("detect every", every, "avg ms", round(avg, 1),\n          "fits" if avg <= budget_ms else "too slow")',
          explanation: {
            ar: "متوسط كلفة وتأخير أقصى معًا يقرران جدولًا لا متوسط فقط.",
            en: "Average cost and max latency together decide schedule, not average alone.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدفق على حركة مولّدة",
          en: "Exercise: flow on generated motion",
        },
        prompt: {
          ar: "حرّك نمطًا بسرعة معلومة وقِس تدفق لوكاس-كانادي وقارن بالحقيقة، ثم زد السرعة حتى ينهار.",
          en: "Move a pattern at known speed, measure Lucas-Kanade flow vs truth, then increase speed until it breaks.",
        },
        requirements: {
          ar: ["سرعة حقيقية معلومة.", "نقطة انهيار موثقة."],
          en: ["Known true speed.", "Documented breaking point."],
        },
        hint: {
          ar: "نقاط عشوائية غنية بالنسيج تتتبع جيدًا.",
          en: "Random texture-rich dots track well.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\n\nrng = np.random.default_rng(0)\nbase = np.zeros((200, 400), np.uint8)\nfor _ in range(100):\n    cv2.circle(base, tuple(rng.integers(20, 380, 2)), 3, 255, -1)\nfor shift in (2, 5, 10, 20, 40):\n    moved = np.roll(base, shift, axis=1)\n    pts = cv2.goodFeaturesToTrack(base, 100, 0.01, 10)\n    nxt, status, _ = cv2.calcOpticalFlowPyrLK(base, moved, pts, None)\n    good = status.ravel() == 1\n    dx = np.median((nxt[good] - pts[good]).reshape(-1, 2)[:, 0])\n    print("true", shift, "measured", round(float(dx), 2),\n          "tracked", int(good.sum()))',
          explanation: {
            ar: "قياس ضد حقيقة مولّدة يكشف حدود حركة قابلة للتتبع.",
            en: "Measurement against generated truth reveals trackable motion limits.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تتبع كشف وربط وكالمان، وتبديل هوية فشله الأشهر.",
      "تدفق بصري يفترض ثبات سطوع وحركة صغيرة.",
      "أفعال تحتاج سياقًا زمنيًا وعينات بحسب سرعة حدث.",
      "زمن حقيقي ميزانية إطار تحسب وتقاس.",
      "MOTA وتبديلات هوية لا عدّ فقط.",
    ],
    takeawaysEn: [
      "Tracking is detection, association, Kalman; ID switch is its famous failure.",
      "Optical flow assumes brightness constancy and small motion.",
      "Actions need temporal context and sampling by event speed.",
      "Real-time is a frame budget computed and measured.",
      "MOTA and ID switches, not count alone.",
    ],
    glossary: [
      {
        term: "Tracking",
        definition: {
          ar: "تتبع هوية أجسام عبر إطارات.",
          en: "Object identity across frames.",
        },
      },
      {
        term: "Optical flow",
        definition: {
          ar: "تدفق بصري: متجهات حركة بكسلات.",
          en: "Pixel motion vectors.",
        },
      },
      {
        term: "Kalman filter",
        definition: {
          ar: "مرشح كالمان لتنبؤ موضع قادم.",
          en: "Predicting next position.",
        },
      },
      {
        term: "ID switch",
        definition: {
          ar: "تبديل هوية جسم أثناء تتبع.",
          en: "Identity switch during tracking.",
        },
      },
      {
        term: "MOTA",
        definition: {
          ar: "مقياس تتبع يجمع أخطاء وتبديلات.",
          en: "Tracking metric combining errors and switches.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: frame budget\nfps, detect_ms, track_ms = 30, 45, 3\nbudget = 1000 / fps\nprint("budget ms", round(budget, 1),\n      "detect every 2 avg", detect_ms/2 + track_ms)',
    quiz: [
      {
        questionAr:
          "شخصان يتقاطعان وتتبادل هويتهما بعد الإخفاء. اسم الفشل وعلاجه؟",
        questionEn:
          "Two people cross and identities swap after occlusion. Failure name and remedy?",
        optionsAr: [
          "تبديل هوية؛ مظهر أعمق وتنبؤ حركة أفضل وتقييم تقاطعات",
          "فرط تخصيص؛ بيانات أكثر فقط",
          "تشوه عدسة؛ معايرة",
          "عتبة ثقة فقط",
        ],
        optionsEn: [
          "ID switch; deeper appearance, better motion prediction, crossing evaluation",
          "Overfitting; more data only",
          "Lens distortion; calibration",
          "Confidence threshold only",
        ],
        answer: 0,
        explanationAr: "ربط هوية ينهار عند تقاطع وإخفاء.",
        explanationEn:
          "Identity association collapses at crossing and occlusion.",
      },
      {
        questionAr: "كاشف 45ms وكاميرا 30 إطارًا بميزانية 33ms. تصميم سليم؟",
        questionEn: "Detector 45ms, camera 30fps budget 33ms. Sound design?",
        optionsAr: [
          "كشف كل إطار وتراكم تأخير",
          "حذف متتبع",
          "كشف كل إطارين وتتبع بينهما أو نموذج أخف مقاس",
          "رفع دقة إدخال",
        ],
        optionsEn: [
          "Detect every frame, accumulate lag",
          "Remove tracker",
          "Detect every other frame with tracking between, or lighter measured model",
          "Raise input resolution",
        ],
        answer: 2,
        explanationAr: "ميزانية إطار تحكم جدول المعالجة.",
        explanationEn: "Frame budget governs processing schedule.",
      },
      {
        questionAr: "تدفق بصري يعطي حركة وهمية تحت إضاءة وامضة. السبب؟",
        questionEn:
          "Optical flow gives phantom motion under flickering light. Cause?",
        optionsAr: [
          "نقاط كثيرة",
          "صورة ملونة",
          "هرم مستويات",
          "انكسار افتراض ثبات السطوع",
        ],
        optionsEn: [
          "Too many points",
          "Color image",
          "Pyramid levels",
          "Brightness constancy assumption broken",
        ],
        answer: 3,
        explanationAr: "تغير سطوع يفسر حركة خطأ.",
        explanationEn: "Brightness change is misread as motion.",
      },
      {
        questionAr: "عدّ سيارات صحيح لكن هويات تتبدل كثيرًا. تقييم ناقص؟",
        questionEn:
          "Car count correct but identities switch often. Missing evaluation?",
        optionsAr: [
          "دقة تصنيف فقط",
          "MOTA وتبديلات هوية صراحة",
          "سرعة إطارات فقط",
          "حجم نموذج",
        ],
        optionsEn: [
          "Classification accuracy only",
          "MOTA and explicit ID switches",
          "Frame rate only",
          "Model size",
        ],
        answer: 1,
        explanationAr: "عدّ يخفي فشل هوية يفسد تطبيقات لاحقة.",
        explanationEn:
          "Counting hides identity failure corrupting downstream applications.",
      },
    ],
  },
];
