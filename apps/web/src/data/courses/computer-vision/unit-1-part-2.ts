import type { CourseLesson } from "@/data/course-types";

export const computerVisionUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "features-matching-homography",
    titleAr:
      "المعالم والمطابقة والهوموغرافي (Features, Matching & Homography): زوايا (Corners) وORB وSIFT وتسجيل الصور (Registration)",
    titleEn:
      "Features, matching, and homography: corners, ORB, SIFT, and image registration",
    summaryAr:
      "نقاط مميزة ثابتة ضد الدوران والحجم تتيح مطابقة صورتين لنفس المشهد: كشف زوايا هاريس، واصفات ORB وSIFT، مطابقة وترشيح RANSAC، وهوموغرافي يحوّل منظورًا لآخر. أساس البانوراما والتتبع والواقع المعزز.",
    summaryEn:
      "Distinctive points stable under rotation and scale let us match two views of one scene: Harris corners, ORB and SIFT descriptors, matching with RANSAC filtering, and homography mapping one perspective to another. The basis of panoramas, tracking, and augmented reality.",
    duration: "65 دقيقة",
    source: "https://docs.opencv.org/4.x/dc/dc3/tutorial_py_matcher.html",
    prerequisitesAr: [
      "الحواف والتدرج من درس الترشيح.",
      "مصفوفات وضربها بشكل أساسي.",
    ],
    prerequisitesEn: [
      "Edges and gradients from the filtering lesson.",
      "Basic matrices and multiplication.",
    ],
    objectivesAr: [
      "شرح لماذا الزاوية معلم جيد والحافة والمسطح لا.",
      "استخراج واصفات ORB وSIFT ومقارنة خصائصهما.",
      "مطابقة واصفات وترشيحها بنسبة لوي وRANSAC.",
      "تقدير هوموغرافي وتحويل منظور صورة.",
      "بناء مسجّل صور أو بانوراما بسيطة وتقييم خطئها.",
    ],
    objectivesEn: [
      "Explain why corners are good features and edges/flat areas are not.",
      "Extract ORB and SIFT descriptors and compare their properties.",
      "Match descriptors and filter with Lowe ratio and RANSAC.",
      "Estimate a homography and warp an image perspective.",
      "Build a simple image registrar or panorama and evaluate its error.",
    ],
    explanationAr: [
      "المعلم (Feature) نقطة يمكن العثور عليها مجددًا في صورة أخرى: المنطقة المسطحة لا هوية لها، والحافة تنزلق على طولها فموضعها غامض، أما الزاوية (Corner) فتتغير الشدة حولها في كل الاتجاهات فموضعها محدد. هاريس (Harris) وشي-توماسي يقيسان هذا بتدرجات الجوار.",
      "الواصف (Descriptor) بصمة رقمية لجوار المعلم تسمح بمقارنته بغيره: SIFT متجه 128 عددًا عشريًا ثابت ضد الحجم والدوران والإضاءة جزئيًا لكنه أثقل، وORB ثنائي سريع بمقارنة هامينغ (Hamming) مناسب للزمن الحقيقي والهواتف. الاختيار مقايضة دقة وسرعة وترخيص تاريخي انتهى لصالح الاستخدام الحر عمليًا.",
      "المطابقة (Matching) تربط كل واصف بأقرب جار في الصورة الأخرى، لكن كثيرًا منها خاطئ. اختبار نسبة لوي (Lowe Ratio) يرفض المطابقة إن كان ثاني أقرب قريبًا من الأقرب، وRANSAC يقدّر نموذجًا هندسيًا من عينات عشوائية ويبقي المتفقين (Inliers) فقط. بلا ترشيح، هوموغرافي واحد خاطئ يشوّه كل شيء.",
      "الهوموغرافي (Homography) مصفوفة 3×3 تحوّل نقاط مستوى لمستوى آخر: صورة جدار من زاويتين، أو أرضية من كاميرا مائلة لخريطة علوية. يفترض مشهدًا مستويًا أو دوران كاميرا فقط؛ مشهد ثلاثي الأبعاد عميق يحتاج هندسة أوسع نراها في درس الكاميرا والعمق.",
    ],
    explanationEn: [
      "A feature is a point findable again in another image: flat regions have no identity, edges slide along themselves so position is ambiguous, but corners change intensity in every direction so position is pinned. Harris and Shi-Tomasi measure this from neighborhood gradients.",
      "A descriptor is a numeric fingerprint of a feature's neighborhood enabling comparison: SIFT is a 128-float vector invariant to scale, rotation, and partly lighting but heavier; ORB is binary and fast with Hamming distance, suited to real-time and phones. Choice trades accuracy, speed, and a historical patent now expired in practice.",
      "Matching links each descriptor to its nearest neighbor in the other image, but many are wrong. Lowe's ratio test rejects a match if the second-nearest is nearly as close as the nearest, and RANSAC estimates a geometric model from random samples keeping only inliers. Without filtering, one wrong homography warps everything.",
      "A homography is a 3×3 matrix mapping points from one plane to another: a wall from two angles, or a tilted camera's floor to a top-down map. It assumes a planar scene or pure camera rotation; deep 3D scenes need broader geometry seen in the camera and depth lessons.",
    ],
    sections: [
      {
        title: {
          ar: "مطابقة ORB وترشيحها",
          en: "ORB matching and filtering",
        },
        paragraphs: {
          ar: [
            "نستخرج معالم صورتين، نطابق بمسافة هامينغ، نرشّح بفحص متقاطع (Cross-check) أو نسبة، ثم نرسم أفضل المطابقات للفحص البصري قبل أي هندسة.",
            "عدد المطابقات وحده لا يعني جودة؛ عشر مطابقات صحيحة خير من مئة نصفها زائف.",
          ],
          en: [
            "Extract features from both images, match by Hamming distance, filter by cross-check or ratio, then draw top matches for visual inspection before any geometry.",
            "Match count alone is not quality; ten correct matches beat a hundred half false.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\n\nimg1 = cv2.imread("scene_a.jpg", cv2.IMREAD_GRAYSCALE)\nimg2 = cv2.imread("scene_b.jpg", cv2.IMREAD_GRAYSCALE)\norb = cv2.ORB_create(nfeatures=1000)\nkp1, des1 = orb.detectAndCompute(img1, None)\nkp2, des2 = orb.detectAndCompute(img2, None)\nbf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)\nmatches = sorted(bf.match(des1, des2), key=lambda m: m.distance)\nprint("keypoints:", len(kp1), len(kp2), "matches:", len(matches))\nprint("best distance:", matches[0].distance)',
          explanation: {
            ar: "ORB سريع وثنائي؛ الفحص المتقاطع يرفض المطابقات أحادية الاتجاه.",
            en: "ORB is fast and binary; cross-check rejects one-way matches.",
          },
          expectedOutput: "keypoints: 842 791 matches: 213\nbest distance: 18",
        },
        table: {
          title: {
            ar: "قرار: أي واصف؟",
            en: "Decision: which descriptor?",
          },
          headers: {
            ar: ["الحاجة", "الواصف", "لماذا"],
            en: ["Need", "Descriptor", "Why"],
          },
          rows: [
            {
              cellsAr: ["زمن حقيقي وهاتف", "ORB", "ثنائي سريع بهامينغ"],
              cellsEn: ["Real-time and phone", "ORB", "Fast binary Hamming"],
            },
            {
              cellsAr: ["أقصى ثبات حجم ودوران", "SIFT", "واصف غني 128 بُعدًا"],
              cellsEn: [
                "Maximum scale/rotation invariance",
                "SIFT",
                "Rich 128-dim descriptor",
              ],
            },
            {
              cellsAr: [
                "زوايا فقط للتتبع",
                "شي-توماسي + تدفق بصري",
                "خفيف ودقيق موضعيًا",
              ],
              cellsEn: [
                "Corners only for tracking",
                "Shi-Tomasi + optical flow",
                "Light and positionally precise",
              ],
            },
            {
              cellsAr: [
                "تعلم عميق حديث",
                "SuperPoint ونحوه",
                "واصفات متعلمة أمتن",
              ],
              cellsEn: [
                "Modern deep learning",
                "SuperPoint-like",
                "Learned descriptors, more robust",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم المطابقات دائمًا",
            en: "Tip: always draw matches",
          },
          body: {
            ar: "عينك تكشف مطابقة خاطئة في ثانية ما تخفيه الأرقام ساعة. خطوط متقاطعة عشوائية تعني ترشيحًا ناقصًا.",
            en: "Your eye spots a wrong match in a second that numbers hide for an hour. Random crossing lines mean insufficient filtering.",
          },
        },
      },
      {
        title: {
          ar: "هوموغرافي بـRANSAC وتحويل منظور",
          en: "Homography with RANSAC and perspective warp",
        },
        paragraphs: {
          ar: [
            "من المطابقات المرشحة يقدّر RANSAC هوموغرافي يفسر أغلبها ويصنّف الباقي شواذ. ثم warpPerspective ينقل الصورة لمنظور الأخرى أو يصحح ميل مستند.",
            "قيّم بعدد المتفقين وخطأ إعادة الإسقاط (Reprojection Error) لا بمظهر النتيجة فقط.",
          ],
          en: [
            "From filtered matches RANSAC estimates a homography explaining most, marking the rest outliers. Then warpPerspective moves the image to the other's viewpoint or rectifies a document.",
            "Evaluate by inlier count and reprojection error, not just visual result.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport numpy as np\n\n# kp1, kp2, matches from previous step\nsrc = np.float32([kp1[m.queryIdx].pt for m in matches]).reshape(-1, 1, 2)\ndst = np.float32([kp2[m.trainIdx].pt for m in matches]).reshape(-1, 1, 2)\nH, inliers = cv2.findHomography(src, dst, cv2.RANSAC, 5.0)\nprint("inliers:", int(inliers.sum()), "/", len(matches))\nwarped = cv2.warpPerspective(img1, H, (img2.shape[1], img2.shape[0]))\ncv2.imwrite("registered.jpg", warped)',
          explanation: {
            ar: "RANSAC يبقي المتفقين هندسيًا ويحذف المطابقات الزائفة.",
            en: "RANSAC keeps geometric inliers and drops false matches.",
          },
          expectedOutput: "inliers: 176 / 213",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هوموغرافي لمشهد غير مستوٍ",
            en: "Warning: homography on a non-planar scene",
          },
          body: {
            ar: "غرفة بأعماق مختلفة لا يفسرها تحويل مستوٍ واحد؛ النتيجة تشوهات موضعية. تحقق من فرض المستوى قبل الاستخدام.",
            en: "A room with varied depths is not explained by one planar transform; result is local warping. Verify the planarity assumption first.",
          },
        },
      },
      {
        title: {
          ar: "لماذا تنجح المطابقة وتفشل؟ تجربة واصفات مصغّرة",
          en: "Why matching succeeds and fails: a miniature descriptor experiment",
        },
        paragraphs: {
          ar: [
            "تخيّل واصف كل معلم بصمة من أربعة أرقام تصف جواره. المطابقة تبحث لكل بصمة في الصورة الأولى عن أقرب بصمة في الثانية بمسافة إقليدية. في الكود ثلاث بصمات: الأولى تجد توأمها شبه المطابق، والثانية تجد قريبًا واضحًا، والثالثة — وهي الدرس — أقرب جار لها بعيد أصلًا، فمطابقتها زائفة رغم أنها «الأقرب» شكليًا. لهذا لا يكفي الأقرب؛ نطبق اختبار نسبة لوي: إن لم يكن الأقرب أقرب بكثير من الثاني فالمطابقة غامضة وتُرفض، ونضيف عتبة مسافة قصوى.",
            "ثم يأتي RANSAC حارسًا هندسيًا: حتى المطابقات الناجية من اختبار النسبة قد تخالف هندسة المشهد، فيقدّر الهوموغرافي من عينات صغيرة ويبقي المتفقين مع نموذج واحد. قاعدة عملية عند تصحيح أي مطابقة فاشلة: ارسم المطابقات قبل الهندسة وافحصها بعينك، وعدّ المتفقين لا المطابقات الكلية، واعرض خطأ إعادة الإسقاط رقمًا. عشر مطابقات صحيحة متفق عليها تبني بانوراما، ومئة نصفها زائف تشوّهها. وعند فشل متكرر اسأل عن السبب الجذري: ملمس قليل كجدار أبيض، أو دوران وحجم خارج ثبات الواصف، أو إضاءة قلبت التدرجات.",
          ],
          en: [
            "Imagine each feature's descriptor as a fingerprint of four numbers describing its neighborhood. Matching seeks, for each fingerprint in image one, the nearest in image two by Euclidean distance. In the code there are three fingerprints: the first finds its near-twin, the second a clear relative, and the third — the lesson — its nearest neighbor is far anyway, so its match is false despite being formally 'nearest'. That is why nearest is not enough; we apply Lowe's ratio test: if the nearest is not much nearer than the second, the match is ambiguous and rejected, plus a maximum distance threshold.",
            "Then RANSAC stands as geometric guard: even matches surviving the ratio test may violate scene geometry, so it estimates the homography from small samples and keeps only inliers agreeing with one model. A practical rule when debugging failed matching: draw matches before geometry and inspect them visually, count inliers not total matches, and report reprojection error as a number. Ten correct agreeing matches build a panorama; a hundred half-false ones warp it. On repeated failure ask for the root cause: little texture like a white wall, rotation or scale beyond descriptor invariance, or lighting that flipped gradients.",
          ],
        },
        code: {
          language: "python",
          snippet: "import numpy as np\n\nA = np.array([[1., 0, 0, 0], [0, 1, 0, 0], [0.5, 0.5, 0.5, 0.5]])\nB = np.array([[0.95, 0.05, 0, 0], [0, 0.9, 0.1, 0], [0, 0, 1, 0]])\nfor i, a in enumerate(A):\n    d = np.linalg.norm(B - a, axis=1)\n    order = np.argsort(d)\n    ratio = d[order[0]] / d[order[1]]\n    verdict = \"accept\" if ratio < 0.75 else \"reject (ambiguous)\"\n    print(f\"A{i} nearest B{order[0]} dist={d[order[0]]:.3f} ratio={ratio:.2f} {verdict}\")",
          explanation: {
            ar: "المسافة وحدها لا تكفي؛ نسبة الأقرب إلى الثاني تكشف المطابقة الغامضة فتُرفض قبل أن تفسد الهندسة، وهذا جوهر اختبار لوي.",
            en: "Distance alone is not enough; the nearest-to-second ratio exposes the ambiguous match so it is rejected before corrupting geometry, the essence of Lowe's test.",
          },
          expectedOutput: "A0 nearest B0 dist=0.071 ratio=0.05 accept\nA1 nearest B1 dist=0.141 ratio=0.11 accept\nA2 nearest B1 dist=0.906 ratio=0.95 reject (ambiguous)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثقة بكل المطابقات",
          en: "Mistake: trusting all matches",
        },
        body: {
          ar: "المطابقة الأقرب ليست صحيحة بالضرورة. نسبة لوي وRANSAC إلزاميان قبل الهندسة.",
          en: "Nearest match is not necessarily correct. Lowe ratio and RANSAC are mandatory before geometry.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالم على نسيج متكرر",
          en: "Mistake: features on repetitive texture",
        },
        body: {
          ar: "نوافذ مبنى متطابقة تطابق بعضها خطأ. أضف سياقًا هندسيًا أو معالم أوسع جوارًا.",
          en: "Identical building windows match each other wrongly. Add geometric context or wider-context features.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هوموغرافي من 4 نقاط فقط بلا تحقق",
          en: "Mistake: homography from exactly 4 points unverified",
        },
        body: {
          ar: "أي خطأ في نقطة يشوّه الكل. استخدم نقاطًا كثيرة وRANSAC وقيّم المتفقين.",
          en: "Any point error warps everything. Use many points, RANSAC, and evaluate inliers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تسجيل صورتين مولّدتين",
          en: "Exercise: register two generated images",
        },
        prompt: {
          ar: "ارسم نمطًا غنيًا بالزوايا، دوّره وأزحه بتحويل معروف، ثم استرجع التحويل بـORB وRANSAC وقارن بالحقيقة.",
          en: "Draw a corner-rich pattern, rotate and shift it by a known transform, then recover the transform with ORB and RANSAC and compare to truth.",
        },
        requirements: {
          ar: ["تحويل معروف مسبقًا.", "عدد متفقين مطبوع."],
          en: ["Known transform in advance.", "Printed inlier count."],
        },
        hint: {
          ar: "نقاط عشوائية ومستطيلات تعطي زوايا كثيرة مميزة.",
          en: "Random dots and rectangles give many distinctive corners.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\n\nrng = np.random.default_rng(1)\nimg = np.zeros((300, 400), np.uint8)\nfor _ in range(80):\n    x, y = rng.integers(20, 380), rng.integers(20, 280)\n    cv2.circle(img, (x, y), int(rng.integers(3, 10)), 255, -1)\nM = cv2.getRotationMatrix2D((200, 150), 15, 1.0)\nM[0, 2] += 20\nrot = cv2.warpAffine(img, M, (400, 300))\norb = cv2.ORB_create(1000)\nkp1, d1 = orb.detectAndCompute(img, None)\nkp2, d2 = orb.detectAndCompute(rot, None)\nmatches = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d1, d2)\nsrc = np.float32([kp1[m.queryIdx].pt for m in matches]).reshape(-1, 1, 2)\ndst = np.float32([kp2[m.trainIdx].pt for m in matches]).reshape(-1, 1, 2)\nH, inl = cv2.findHomography(src, dst, cv2.RANSAC, 5.0)\nprint("matches", len(matches), "inliers", int(inl.sum()))',
          explanation: {
            ar: "استرجاع تحويل معروف يتحقق من خط المطابقة كاملًا.",
            en: "Recovering a known transform validates the whole matching pipeline.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تصحيح منظور مستند",
          en: "Exercise: document perspective rectification",
        },
        prompt: {
          ar: "حدد زوايا مستند مائل يدويًا في صورة مولّدة وحوّله لمستطيل مستقيم بـgetPerspectiveTransform.",
          en: "Manually specify tilted document corners in a generated image and warp it to a straight rectangle with getPerspectiveTransform.",
        },
        requirements: {
          ar: ["أربع زوايا مرتبة.", "مخرج بأبعاد ثابتة."],
          en: ["Four ordered corners.", "Fixed-size output."],
        },
        hint: {
          ar: "ترتيب الزوايا: أعلى-يسار، أعلى-يمين، أسفل-يمين، أسفل-يسار.",
          en: "Corner order: top-left, top-right, bottom-right, bottom-left.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\n\nimg = np.zeros((400, 500), np.uint8)\nsrc = np.float32([[80, 60], [420, 40], [450, 340], [60, 360]])\ncv2.fillPoly(img, [src.astype(int)], 200)\ndst = np.float32([[0, 0], [400, 0], [400, 300], [0, 300]])\nH = cv2.getPerspectiveTransform(src, dst)\nflat = cv2.warpPerspective(img, H, (400, 300))\nprint("rectified mean:", round(float(flat.mean()), 1))',
          explanation: {
            ar: "تصحيح المنظور خطوة أساسية قبل OCR المستندات.",
            en: "Perspective rectification is a key step before document OCR.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الزاوية معلم محدد الموضع، المسطح والحافة لا.",
      "ORB سريع ثنائي، SIFT أغنى وأثقل.",
      "مطابقة بلا نسبة لوي وRANSAC غير موثوقة.",
      "الهوموغرافي يحوّل مستويًا لمستوٍ فقط.",
      "قيّم بالمتفقين وخطأ إعادة الإسقاط.",
    ],
    takeawaysEn: [
      "Corners are positionally pinned; flat areas and edges are not.",
      "ORB is fast and binary; SIFT is richer and heavier.",
      "Matching without Lowe ratio and RANSAC is untrustworthy.",
      "Homography maps plane to plane only.",
      "Evaluate by inliers and reprojection error.",
    ],
    glossary: [
      {
        term: "Keypoint",
        definition: {
          ar: "نقطة مفتاحية: معلم مكتشف بموضع وحجم.",
          en: "Detected feature with position and scale.",
        },
      },
      {
        term: "Descriptor",
        definition: {
          ar: "واصف: بصمة رقمية لجوار المعلم.",
          en: "Numeric fingerprint of a feature neighborhood.",
        },
      },
      {
        term: "RANSAC",
        definition: {
          ar: "تقدير متين بعينات عشوائية ومتفقين.",
          en: "Robust estimation via random samples and inliers.",
        },
      },
      {
        term: "Homography",
        definition: {
          ar: "هوموغرافي: تحويل منظور بين مستويين.",
          en: "Perspective transform between two planes.",
        },
      },
      {
        term: "Inlier",
        definition: {
          ar: "متفق: مطابقة توافق النموذج الهندسي.",
          en: "Match agreeing with the geometric model.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: ORB matching\nimport cv2\nimport numpy as np\n\nrng = np.random.default_rng(0)\nimg = np.zeros((300, 400), np.uint8)\nfor _ in range(60):\n    cv2.circle(img, tuple(rng.integers(20, 380, 2)), 6, 255, -1)\nshifted = np.roll(img, 15, axis=1)\norb = cv2.ORB_create(500)\nkp1, d1 = orb.detectAndCompute(img, None)\nkp2, d2 = orb.detectAndCompute(shifted, None)\nmatches = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d1, d2)\nprint("keypoints", len(kp1), "matches", len(matches))',
    quiz: [
      {
        questionAr: "لماذا الزاوية معلم أفضل من الحافة؟",
        questionEn: "Why is a corner a better feature than an edge?",
        optionsAr: [
          "موضعها محدد في كل الاتجاهات والحافة تنزلق على طولها",
          "ألمع دائمًا",
          "أكبر حجمًا",
          "ملونة",
        ],
        optionsEn: [
          "Its position is pinned in all directions; an edge slides along itself",
          "Always brighter",
          "Larger",
          "Colored",
        ],
        answer: 0,
        explanationAr: "تغير الشدة حول الزاوية في كل اتجاه يثبّت موضعها.",
        explanationEn:
          "Intensity change around a corner in every direction pins its position.",
      },
      {
        questionAr: "تطبيق هاتف زمن حقيقي لمطابقة معالم. الأنسب؟",
        questionEn: "Real-time phone feature matching. Best choice?",
        optionsAr: [
          "SIFT دائمًا",
          "مطابقة بكسلات خام",
          "هوموغرافي بلا معالم",
          "ORB لسرعته الثنائية",
        ],
        optionsEn: [
          "Always SIFT",
          "Raw pixel matching",
          "Homography without features",
          "ORB for binary speed",
        ],
        answer: 3,
        explanationAr: "واصفات ثنائية ومسافة هامينغ سريعة على عتاد محدود.",
        explanationEn:
          "Binary descriptors and Hamming distance are fast on limited hardware.",
      },
      {
        questionAr: "مطابقات كثيرة لكن الهوموغرافي مشوه. الخطوة الناقصة غالبًا؟",
        questionEn: "Many matches but warped homography. Likely missing step?",
        optionsAr: [
          "صور أكبر",
          "ترشيح بنسبة لوي وRANSAC قبل التقدير",
          "ألوان أكثر",
          "نواة تنعيم أكبر",
        ],
        optionsEn: [
          "Larger images",
          "Lowe ratio and RANSAC filtering before estimation",
          "More colors",
          "Larger blur kernel",
        ],
        answer: 1,
        explanationAr: "مطابقات زائفة تسمم التقدير الهندسي.",
        explanationEn: "False matches poison geometric estimation.",
      },
      {
        questionAr: "متى يفشل الهوموغرافي بنيويًا؟",
        questionEn: "When does homography fail structurally?",
        optionsAr: [
          "صورة جدار",
          "مستند مائل",
          "مشهد ثلاثي الأبعاد بأعماق متنوعة غير مستوٍ",
          "أرضية مستوية",
        ],
        optionsEn: [
          "Wall image",
          "Tilted document",
          "Non-planar 3D scene with varied depths",
          "Flat floor",
        ],
        answer: 2,
        explanationAr: "التحويل يفترض مستوى واحدًا أو دورانًا فقط.",
        explanationEn: "The transform assumes one plane or pure rotation.",
      },
    ],
  },
  {
    slug: "camera-geometry-calibration",
    titleAr:
      "هندسة الكاميرا والمعايرة (Camera Geometry & Calibration): إسقاط (Projection) وعدسة (Lens) وتشوه (Distortion)",
    titleEn:
      "Camera geometry and calibration: projection, lens, and distortion",
    summaryAr:
      "كيف تتحول نقطة ثلاثية الأبعاد إلى بكسل: نموذج الثقب (Pinhole)، مصفوفة داخلية (Intrinsics) ببعد بؤري ونقطة رئيسية، خارجية (Extrinsics) بدوران وانتقال، وتشوه عدسة يُعايَر بلوحة شطرنج. أساس القياس والعمق والواقع المعزز.",
    summaryEn:
      "How a 3D point becomes a pixel: the pinhole model, intrinsic matrix with focal length and principal point, extrinsics with rotation and translation, and lens distortion calibrated with a chessboard. The basis of measurement, depth, and augmented reality.",
    duration: "65 دقيقة",
    source: "https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html",
    prerequisitesAr: ["الهوموغرافي والمطابقة.", "مصفوفات ومثلثات أساسية."],
    prerequisitesEn: [
      "Homography and matching.",
      "Basic matrices and triangles.",
    ],
    objectivesAr: [
      "شرح نموذج الثقب والإسقاط المنظوري.",
      "قراءة المصفوفة الداخلية وبعدها البؤري ونقطتها الرئيسية.",
      "التمييز بين معاملات داخلية وخارجية.",
      "معايرة كاميرا بلوحة شطرنج وتقييم خطأ إعادة الإسقاط.",
      "تصحيح تشوه العدسة وقياس مسافات حقيقية من صورة.",
    ],
    objectivesEn: [
      "Explain the pinhole model and perspective projection.",
      "Read the intrinsic matrix, focal length, and principal point.",
      "Distinguish intrinsic from extrinsic parameters.",
      "Calibrate a camera with a chessboard and evaluate reprojection error.",
      "Undistort lens distortion and measure real distances from an image.",
    ],
    explanationAr: [
      "نموذج الثقب (Pinhole): أشعة من نقاط العالم تمر بمركز بصري واحد وتسقط على مستوى صورة. نقطة (X, Y, Z) تُسقط إلى (f·X/Z, f·Y/Z) حيث f البعد البؤري (Focal Length) بالبكسل. القسمة على العمق Z هي سبب صغر البعيد، وفقدان العمق في الصورة الواحدة: كل نقاط شعاع واحد تسقط لبكسل واحد.",
      "المصفوفة الداخلية (Intrinsics) K تجمع fx وfy والنقطة الرئيسية (cx, cy) حيث يخترق المحور البصري الصورة. الخارجية (Extrinsics) دوران R وانتقال t يصفان موضع الكاميرا واتجاهها في العالم. الإسقاط الكامل: بكسل = K·[R|t]·نقطة عالم. فصل الداخلي عن الخارجي يتيح نقل كاميرا معايرة لأي موضع.",
      "العدسات الحقيقية تشوّه: خطوط مستقيمة تنحني خاصة قرب الحواف (تشوه شعاعي Radial) وميلان طفيف (مماسي Tangential). المعايرة (Calibration) تصوّر لوحة شطرنج معروفة الأبعاد من زوايا كثيرة وتحلّ K ومعاملات التشوه بتصغير خطأ إعادة الإسقاط (Reprojection Error)؛ خطأ دون بكسل واحد هدف جيد.",
      "بعد المعايرة تصبح الصورة أداة قياس: تصحيح التشوه (Undistortion)، قياس أطوال على مستوى معروف، تقدير وضعية جسم (Pose) من نقاطه، وبناء عمق ستيريو لاحقًا. بلا معايرة كل قياس متري تخمين، ولهذا تبدأ مشاريع القياس والروبوتات بها دائمًا.",
    ],
    explanationEn: [
      "Pinhole model: rays from world points pass through one optical center onto an image plane. Point (X, Y, Z) projects to (f·X/Z, f·Y/Z) where f is focal length in pixels. Division by depth Z is why distant things shrink, and why one image loses depth: all points on one ray project to one pixel.",
      "The intrinsic matrix K bundles fx, fy, and principal point (cx, cy) where the optical axis pierces the image. Extrinsics rotation R and translation t describe camera position and orientation in the world. Full projection: pixel = K·[R|t]·world point. Separating intrinsic from extrinsic lets a calibrated camera move anywhere.",
      "Real lenses distort: straight lines bend especially near edges (radial distortion) with slight tilt (tangential). Calibration photographs a known chessboard from many angles and solves K and distortion coefficients by minimizing reprojection error; sub-pixel error is a good target.",
      "After calibration the image becomes a measuring tool: undistortion, measuring lengths on a known plane, estimating object pose from its points, and later stereo depth. Without calibration every metric measurement is a guess, which is why measurement and robotics projects always start here.",
    ],
    sections: [
      {
        title: {
          ar: "إسقاط نقاط ثلاثية يدويًا",
          en: "Projecting 3D points by hand",
        },
        paragraphs: {
          ar: [
            "بمصفوفة K معروفة نسقط نقاط مكعب ونرى أثر العمق: نفس الحجم الفيزيقي يصغر مع Z. هذه الدالة نفسها قلب كل رسم ثلاثي وواقع معزز.",
            "لاحظ أن مضاعفة X وZ معًا لا تغير البكسل: العمق المطلق مفقود من صورة واحدة.",
          ],
          en: [
            "With a known K we project cube points and see depth's effect: same physical size shrinks with Z. This same function is the heart of all 3D rendering and AR.",
            "Note doubling X and Z together leaves the pixel unchanged: absolute depth is lost in one image.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\n\nK = np.array([[800, 0, 320], [0, 800, 240], [0, 0, 1]], float)\ndef project(P):\n    p = K @ P\n    return p[:2] / p[2]\n\nfor Z in (1.0, 2.0, 4.0):\n    print("Z", Z, "pixel", project(np.array([0.1, 0.0, Z])))\nprint("same ray:", project(np.array([0.2, 0.0, 2.0])))',
          explanation: {
            ar: "إسقاط ثقب: القسمة على العمق تصغّر البعيد.",
            en: "Pinhole projection: division by depth shrinks the distant.",
          },
          expectedOutput:
            "Z 1.0 pixel [400. 240.]\nZ 2.0 pixel [360. 240.]\nZ 4.0 pixel [340. 240.]\n same ray: [360. 240.]",
        },
        table: {
          title: {
            ar: "قرار: أي معاملات تحتاج؟",
            en: "Decision: which parameters do you need?",
          },
          headers: {
            ar: ["الهدف", "تحتاج", "الأداة"],
            en: ["Goal", "You need", "Tool"],
          },
          rows: [
            {
              cellsAr: [
                "قياس أطوال من صورة",
                "K + تشوه + مستوى معروف",
                "معايرة + هوموغرافي",
              ],
              cellsEn: [
                "Measure lengths from image",
                "K + distortion + known plane",
                "Calibration + homography",
              ],
            },
            {
              cellsAr: [
                "وضعية جسم في العالم",
                "K + نقاط جسم ثلاثية",
                "solvePnP",
              ],
              cellsEn: [
                "Object pose in world",
                "K + 3D object points",
                "solvePnP",
              ],
            },
            {
              cellsAr: ["عمق ستيريو", "K للكاميرتين + أساس", "معايرة ستيريو"],
              cellsEn: [
                "Stereo depth",
                "Both K + baseline",
                "Stereo calibration",
              ],
            },
            {
              cellsAr: ["تصنيف صور فقط", "لا شيء غالبًا", "شبكة تتحمل التشوه"],
              cellsEn: [
                "Image classification only",
                "Usually nothing",
                "Network tolerates distortion",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البعد البؤري بالبكسل",
            en: "Note: focal length in pixels",
          },
          body: {
            ar: "f بالبكسل يدمج عدسة وحجم حساس ودقة صورة؛ تصغير الصورة للنصف ينصّف f وcx وcy معًا.",
            en: "f in pixels fuses lens, sensor size, and resolution; halving the image halves f, cx, and cy together.",
          },
        },
      },
      {
        title: {
          ar: "معايرة بلوحة شطرنج",
          en: "Chessboard calibration",
        },
        paragraphs: {
          ar: [
            "صوّر لوحة 9×6 زوايا داخلية من 15–25 زاوية ومسافة تغطي الإطار كله وخاصة الحواف حيث التشوه أقصى. calibrateCamera يحلّ K والتشوه ووضعية كل صورة.",
            "احفظ النتيجة ملفًا مع رقم الكاميرا وتاريخها؛ إعادة معايرة عند تغيير عدسة أو تركيز أو دقة.",
          ],
          en: [
            "Photograph a 9×6 inner-corner board from 15–25 angles and distances covering the whole frame, especially edges where distortion peaks. calibrateCamera solves K, distortion, and each view's pose.",
            "Save results in a file with camera id and date; recalibrate when lens, focus, or resolution changes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import cv2\nimport glob\nimport numpy as np\n\npattern = (9, 6)\nobjp = np.zeros((9 * 6, 3), np.float32)\nobjp[:, :2] = np.mgrid[0:9, 0:6].T.reshape(-1, 2) * 0.025  # 25mm squares\nobjpoints, imgpoints = [], []\nfor fname in sorted(glob.glob("calib/*.jpg")):\n    img = cv2.imread(fname, cv2.IMREAD_GRAYSCALE)\n    ok, corners = cv2.findChessboardCorners(img, pattern)\n    if ok:\n        corners = cv2.cornerSubPix(img, corners, (11, 11), (-1, -1),\n            (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 0.001))\n        objpoints.append(objp); imgpoints.append(corners)\nerr, K, dist, rvecs, tvecs = cv2.calibrateCamera(\n    objpoints, imgpoints, img.shape[::-1], None, None)\nprint("views:", len(objpoints), "reprojection error px:", round(err, 3))\nprint("K:", K.tolist())',
          explanation: {
            ar: "معايرة كاملة: نقاط لوحة معروفة تحلّ الداخلية والتشوه.",
            en: "Full calibration: known board points solve intrinsics and distortion.",
          },
          expectedOutput:
            "views: 20 reprojection error px: 0.32\nK: [[812.4, 0, 318.2], [0, 810.9, 241.7], [0, 0, 1]]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لوحة مغطية المركز فقط",
            en: "Warning: board covering only the center",
          },
          body: {
            ar: "تشوه الحواف يبقى غير مقاس فينفجر عند الاستخدام الكامل. غطِّ الإطار كله بزوايا مائلة متنوعة.",
            en: "Edge distortion stays unmeasured and explodes in full-frame use. Cover the whole frame with varied tilted views.",
          },
        },
      },
      {
        title: {
          ar: "قياس طول حقيقي من صورة واحدة معايرة",
          en: "Measuring a real length from one calibrated image",
        },
        paragraphs: {
          ar: [
            "بعد المعايرة تصبح الكاميرا مسطرة. الفكرة بسطر واحد: طول حقيقي على مستوى موازٍ للصورة يساوي طوله بالبكسل مضروبًا في العمق ومقسومًا على البعد البؤري بالبكسل. في الكود بعد بؤري 800 بكسل وجسم على بعد مترين يمتد 200 بكسل، فيكون طوله الحقيقي نصف متر. غيّر العمق وحده وسترى أن نفس البكسلات تعني طولًا مختلفًا؛ لهذا قياس بلا عمق معروف أو مستوى مرجعي معروف الأبعاد تخمين متنكّر في صورة رقم.",
            "عمليًا ضع مرجعًا معلومًا في المشهد — ورقة A4 أو مسطرة — في نفس مستوى الجسم، وقِس نسبة البكسلات، فتلغي العمق والبعد البؤري معًا من المعادلة. وصحّح تشوه العدسة قبل القياس خاصة قرب الحواف حيث تنحني الخطوط، وإلا قست الانحناء لا الجسم. وسجّل مع كل قياس: رقم الكاميرا وتاريخ المعايرة وخطأ إعادة الإسقاط والعمق المفترض؛ قياس بلا هذه البيانات لا يمكن تدقيقه ولا تكراره، وفي مشاريع الروبوتات والفحص هذا الفرق بين أداة ولعبة.",
          ],
          en: [
            "After calibration the camera becomes a ruler. The idea in one line: a real length on a plane parallel to the image equals its pixel length times depth divided by focal length in pixels. In the code, focal length 800 pixels and an object 2 meters away spanning 200 pixels gives a real length of half a meter. Change only the depth and the same pixels mean a different length; that is why measurement without known depth or a known-size reference plane is guessing disguised as a number.",
            "Practically, place a known reference in the scene — an A4 sheet or ruler — in the same plane as the object, and measure the pixel ratio, cancelling depth and focal length from the equation together. Correct lens distortion before measuring, especially near edges where lines bend, or you measure the bending, not the object. Record with every measurement: camera id, calibration date, reprojection error, and assumed depth; a measurement without this data cannot be audited or repeated, and in robotics and inspection projects that is the difference between a tool and a toy.",
          ],
        },
        code: {
          language: "python",
          snippet: "f_px = 800.0          # calibrated focal length, pixels\ndepth_m = 2.0         # distance to the object's plane\nlength_px = 200.0     # measured in the image\nlength_m = length_px * depth_m / f_px\nprint(f\"real length = {length_m:.2f} m\")\n# same pixels, twice the depth -> twice the real length\nprint(f\"at 4 m depth = {length_px * 4.0 / f_px:.2f} m\")\n# reference trick: A4 width 0.21 m spans 84 px in same plane\nprint(f\"via A4 reference = {200 / 84 * 0.21:.2f} m\")",
          explanation: {
            ar: "الطول الحقيقي يتناسب مع العمق ويعاكس البعد البؤري، والمرجع المعلوم في نفس المستوى يلغي المجهولين معًا فيعطي النتيجة نفسها.",
            en: "Real length scales with depth and inversely with focal length, and a known reference in the same plane cancels both unknowns, giving the same result.",
          },
          expectedOutput: "real length = 0.50 m\nat 4 m depth = 1.00 m\nvia A4 reference = 0.50 m",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: استخدام K بعد تصغير الصورة",
          en: "Mistake: using K after resizing",
        },
        body: {
          ar: "التصغير يغيّر f والنقطة الرئيسية بنفس النسبة؛ حدّث K أو عاير على الدقة المستخدمة فعليًا.",
          en: "Resizing scales f and principal point equally; update K or calibrate at the actually used resolution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة شطرنج مطبوعة بمقياس خاطئ",
          en: "Mistake: chessboard printed at wrong scale",
        },
        body: {
          ar: "كل القياسات المترية تنحرف بنفس النسبة. قِس مربعًا مطبوعًا بالمسطرة وأدخل القيمة الحقيقية.",
          en: "All metric measurements skew by that ratio. Measure a printed square with a ruler and enter the true value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطأ إعادة إسقاط كبير مقبول",
          en: "Mistake: accepting large reprojection error",
        },
        body: {
          ar: "فوق بكسل يعني لوحة أو كشف زوايا رديئًا. أعد التصوير بإضاءة وتركيز أفضل.",
          en: "Above a pixel means poor board or corner detection. Re-shoot with better light and focus.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قياس عرض جسم",
          en: "Exercise: measuring object width",
        },
        prompt: {
          ar: "ببعد بؤري 800 بكسل وجسم عرضه 160 بكسل على عمق مترين، احسب عرضه الحقيقي، ثم تحقق بتغيير العمق.",
          en: "With focal length 800 px and an object 160 px wide at 2 m depth, compute its real width, then verify by changing depth.",
        },
        requirements: {
          ar: ["استخدم علاقة التشابه.", "اذكر الافتراضات."],
          en: ["Use similar triangles.", "State assumptions."],
        },
        hint: {
          ar: "العرض الحقيقي = عرض البكسل × العمق / f.",
          en: "Real width = pixel width × depth / f.",
        },
        solution: {
          language: "python",
          code: 'f = 800  # pixels\nfor depth, px in [(2.0, 160), (4.0, 80), (1.0, 320)]:\n    print(depth, "m ->", px * depth / f, "m")',
          explanation: {
            ar: "نفس الجسم يتناسب عكسيًا مع العمق في البكسلات.",
            en: "Same object scales inversely with depth in pixels.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحديث K بعد تصغير",
          en: "Exercise: updating K after resize",
        },
        prompt: {
          ar: "اكتب دالة تحدّث مصفوفة K عند تصغير صورة بعامل معلوم، واختبر إسقاط نقطة قبل وبعد.",
          en: "Write a function updating K when resizing by a known factor; test projecting a point before and after.",
        },
        requirements: {
          ar: ["عاملان أفقي وعمودي.", "تحقق عددي."],
          en: ["Horizontal and vertical factors.", "Numeric verification."],
        },
        hint: {
          ar: "اضرب الصف الأول في sx والثاني في sy.",
          en: "Multiply first row by sx, second by sy.",
        },
        solution: {
          language: "python",
          code: 'import numpy as np\n\ndef scale_K(K, sx, sy):\n    K2 = K.copy()\n    K2[0] *= sx; K2[1] *= sy\n    return K2\n\nK = np.array([[800,0,320],[0,800,240],[0,0,1]], float)\nP = np.array([0.1, 0.05, 2.0])\np = K @ P; print("before", p[:2]/p[2])\np2 = scale_K(K, 0.5, 0.5) @ P; print("after", p2[:2]/p2[2])',
          explanation: {
            ar: "البكسل يتنصّف تمامًا مع الصورة كما يجب.",
            en: "Pixel exactly halves with the image, as it must.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإسقاط قسمة على العمق؛ صورة واحدة تفقد العمق المطلق.",
      "K داخلية للكاميرا، R وt خارجية لموضعها.",
      "المعايرة بلوحة شطرنج تحلّ K والتشوه بخطأ دون بكسل.",
      "تصغير الصورة يستلزم تحديث K بنفس العامل.",
      "بلا معايرة لا قياس متري موثوق.",
    ],
    takeawaysEn: [
      "Projection divides by depth; one image loses absolute depth.",
      "K is camera-intrinsic; R and t are pose-extrinsic.",
      "Chessboard calibration solves K and distortion sub-pixel.",
      "Resizing requires scaling K by the same factor.",
      "No calibration, no trustworthy metric measurement.",
    ],
    glossary: [
      {
        term: "Intrinsics",
        definition: {
          ar: "معاملات داخلية: بعد بؤري ونقطة رئيسية.",
          en: "Focal length and principal point.",
        },
      },
      {
        term: "Extrinsics",
        definition: {
          ar: "معاملات خارجية: دوران وانتقال الكاميرا.",
          en: "Camera rotation and translation.",
        },
      },
      {
        term: "Distortion",
        definition: {
          ar: "تشوه عدسة ينحني بالخطوط المستقيمة.",
          en: "Lens bending of straight lines.",
        },
      },
      {
        term: "Reprojection error",
        definition: {
          ar: "خطأ إعادة إسقاط: فرق مقاس ومتوقع بالبكسل.",
          en: "Measured vs predicted pixel difference.",
        },
      },
      {
        term: "Pose",
        definition: {
          ar: "وضعية: موضع واتجاه جسم أو كاميرا.",
          en: "Position and orientation of object/camera.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: pinhole projection\nimport numpy as np\n\nK = np.array([[800, 0, 320], [0, 800, 240], [0, 0, 1]], float)\ncube = np.array([[x, y, 2.0] for x in (-0.2, 0.2) for y in (-0.2, 0.2)])\nfor P in cube:\n    p = K @ P\n    print(P, "->", (p[:2] / p[2]).round(1))',
    quiz: [
      {
        questionAr: "نقطتان على نفس الشعاع بأعماق مختلفة. أين تسقطان؟",
        questionEn:
          "Two points on the same ray at different depths. Where do they project?",
        optionsAr: [
          "نفس البكسل؛ العمق المطلق مفقود",
          "بكسلان متباعدان",
          "خارج الصورة",
          "حسب اللون",
        ],
        optionsEn: [
          "Same pixel; absolute depth is lost",
          "Two distant pixels",
          "Outside image",
          "By color",
        ],
        answer: 0,
        explanationAr: "القسمة على Z تلغي المقياس على طول الشعاع.",
        explanationEn: "Division by Z cancels scale along the ray.",
      },
      {
        questionAr: "صغّرت صورة للنصف واستخدمت K الأصلية للقياس. النتيجة؟",
        questionEn:
          "You halved the image and used original K for measurement. Result?",
        optionsAr: [
          "لا أثر",
          "دقة أعلى",
          "تشوه أقل",
          "قياسات خاطئة بمعامل اثنين تقريبًا",
        ],
        optionsEn: [
          "No effect",
          "Higher accuracy",
          "Less distortion",
          "Measurements wrong by about a factor of two",
        ],
        answer: 3,
        explanationAr: "f والنقطة الرئيسية يتنصّفان مع الصورة.",
        explanationEn: "f and principal point halve with the image.",
      },
      {
        questionAr: "خطأ إعادة إسقاط 2.5 بكسل بعد معايرة. القرار؟",
        questionEn: "Reprojection error 2.5 px after calibration. Decision?",
        optionsAr: [
          "قبولها دائمًا",
          "إعادة تصوير اللوحة بجودة وتغطية أفضل",
          "زيادة حدة الصورة",
          "تجاهل التشوه",
        ],
        optionsEn: [
          "Always accept",
          "Re-shoot the board with better quality and coverage",
          "Sharpen image",
          "Ignore distortion",
        ],
        answer: 1,
        explanationAr:
          "هدف جيد دون بكسل واحد؛ الكبير يعني بيانات معايرة رديئة.",
        explanationEn:
          "Good target is sub-pixel; large means poor calibration data.",
      },
      {
        questionAr: "أيها معامل خارجي؟",
        questionEn: "Which is an extrinsic parameter?",
        optionsAr: [
          "البعد البؤري",
          "النقطة الرئيسية",
          "دوران وانتقال الكاميرا في العالم",
          "تشوه العدسة",
        ],
        optionsEn: [
          "Focal length",
          "Principal point",
          "Camera rotation and translation in the world",
          "Lens distortion",
        ],
        answer: 2,
        explanationAr: "الخارجي يصف موضع الكاميرا لا بصرياتها.",
        explanationEn: "Extrinsics describe camera pose, not its optics.",
      },
    ],
  },
  {
    slug: "datasets-annotation-metrics",
    titleAr:
      "البيانات والوسم والمقاييس (Datasets, Annotation & Metrics): تقسيم (Splits) وتسرب (Leakage) ودقة وIoU",
    titleEn:
      "Datasets, annotation, and metrics: splits, leakage, accuracy, and IoU",
    summaryAr:
      "النموذج مرآة بياناته: جمع ووسم منضبط، تقسيم تدريب وتحقق واختبار بلا تسرب، ومقاييس صادقة لكل مهمة: دقة متوازنة وF1 وIoU وmAP. هنا تُكسب المشاريع الحقيقية أو تُخسر قبل أي نموذج.",
    summaryEn:
      "The model mirrors its data: disciplined collection and labeling, train/validation/test splits without leakage, and honest metrics per task: balanced accuracy, F1, IoU, mAP. Real projects are won or lost here before any model.",
    duration: "60 دقيقة",
    source: "https://scikit-learn.org/stable/modules/model_evaluation.html",
    prerequisitesAr: [
      "مهام الرؤية وخط المعالجة من الدرس الأول.",
      "أساسيات احتمال ونسب.",
    ],
    prerequisitesEn: [
      "Vision tasks and pipeline from lesson one.",
      "Basic probability and ratios.",
    ],
    objectivesAr: [
      "تصميم جمع بيانات يمثل ظروف الإنتاج الحقيقية.",
      "وسم بتعليمات واضحة وقياس اتفاق الموسّمين.",
      "تقسيم بلا تسرب على مستوى المشهد أو الشخص.",
      "اختيار مقياس لكل مهمة وفهم مصفوفة الالتباس.",
      "كشف اختلال الفئات ومعالجته قبل التدريب.",
    ],
    objectivesEn: [
      "Design data collection representing real production conditions.",
      "Label with clear guidelines and measure annotator agreement.",
      "Split without leakage at scene or person level.",
      "Choose a metric per task and read a confusion matrix.",
      "Detect class imbalance and handle it before training.",
    ],
    explanationAr: [
      "البيانات يجب أن تمثل الإنتاج لا المختبر: نفس الكاميرات والإضاءة والزوايا والفئات النادرة والأخطاء. مجموعة نظيفة سهلة تعطي دقة وهمية تنهار ميدانيًا. وثّق مصدر كل صورة وترخيصها وظروفها؛ بيانات بلا نسب (Provenance) عبء قانوني وعلمي.",
      "الوسم (Annotation) تعليمات مكتوبة بأمثلة حدودية: هل الصندوق يضم الظل؟ هل الجسم المحجوب جزئيًا يُوسم؟ اتفاق موسّمين مستقلين على عينة يقيس وضوح التعليمات؛ اختلاف عالٍ يعني تعليمات غامضة لا موسّمين كسالى. جودة الوسم سقف جودة النموذج.",
      "التقسيم (Split): تدريب يتعلم، تحقق (Validation) يضبط قرارات، اختبار (Test) يُلمس مرة أخيرة. التسرب (Leakage) أن تصل معلومة الاختبار للتدريب: إطارات متجاورة من نفس الفيديو في الطرفين، أو نفس الشخص، أو تطبيع محسوب على الكل. قسّم على مستوى المشهد أو الشخص أو اليوم لا الصورة المفردة.",
      "المقياس بحسب المهمة والكلفة: دقة (Accuracy) تخدع مع اختلال فئات، فاستخدم دقة متوازنة وF1 ومصفوفة التباس (Confusion Matrix). للكشف والتقسيم IoU يقيس تداخل صندوق أو قناع، وmAP يلخص دقة-استدعاء عبر عتبات. مقياس واحد بلا سياق كلفة خطأ رقم تسويقي لا هندسي.",
    ],
    explanationEn: [
      "Data must represent production, not the lab: same cameras, lighting, angles, rare classes, and failures. A clean easy set gives illusory accuracy collapsing in the field. Document each image's source, license, and conditions; data without provenance is a legal and scientific liability.",
      "Annotation needs written guidelines with edge-case examples: does the box include the shadow? Is a partially occluded object labeled? Independent annotator agreement on a sample measures guideline clarity; high disagreement means ambiguous guidelines, not lazy annotators. Label quality caps model quality.",
      "Splits: training learns, validation tunes decisions, test is touched once at the end. Leakage is test information reaching training: adjacent frames from one video on both sides, the same person, or normalization computed on everything. Split by scene, person, or day—not individual image.",
      "Metric follows task and cost: accuracy deceives under class imbalance, so use balanced accuracy, F1, and a confusion matrix. For detection and segmentation IoU measures box or mask overlap, and mAP summarizes precision-recall across thresholds. One metric without error-cost context is marketing, not engineering.",
    ],
    sections: [
      {
        title: {
          ar: "تسرب الإطارات المتجاورة",
          en: "Adjacent-frame leakage",
        },
        paragraphs: {
          ar: [
            "فيديو 30 إطارًا/ثانية: إطارات متجاورة شبه متطابقة. تقسيم عشوائي يضع توائم في التدريب والاختبار فيحفظ النموذج المشهد لا المهمة، ودقة 99% وهمية.",
            "قسّم بمجموعات (Group Split): كل فيديو أو مشهد أو شخص في طرف واحد فقط، وتحقق برمجيًا من عدم تقاطع المجموعات.",
          ],
          en: [
            "At 30 fps adjacent frames are near-identical. Random splitting puts twins in train and test; the model memorizes the scene, not the task, and 99% is illusory.",
            "Split by groups: each video, scene, or person on one side only, and verify programmatically that groups do not intersect.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\nfrom sklearn.model_selection import GroupShuffleSplit\n\n# 10 videos x 100 frames each\ngroups = np.repeat(np.arange(10), 100)\nX = np.random.default_rng(0).random((1000, 4))\ny = np.random.default_rng(1).integers(0, 2, 1000)\nsplit = GroupShuffleSplit(n_splits=1, test_size=0.2, random_state=0)\ntrain_idx, test_idx = next(split.split(X, y, groups))\nprint("train videos:", sorted(set(groups[train_idx])))\nprint("test videos:", sorted(set(groups[test_idx])))\nassert not set(groups[train_idx]) & set(groups[test_idx])',
          explanation: {
            ar: "تقسيم بالمجموعات يمنع تسرب المشهد بين الطرفين.",
            en: "Group splitting prevents scene leakage between sides.",
          },
          expectedOutput:
            "train videos: [0, 1, 3, 4, 5, 6, 7, 9]\ntest videos: [2, 8]",
        },
        table: {
          title: {
            ar: "قرار: أي مقياس؟",
            en: "Decision: which metric?",
          },
          headers: {
            ar: ["المهمة", "المقياس", "لماذا"],
            en: ["Task", "Metric", "Why"],
          },
          rows: [
            {
              cellsAr: ["تصنيف متوازن", "دقة + F1 كلي", "صورة عامة عادلة"],
              cellsEn: [
                "Balanced classification",
                "Accuracy + macro F1",
                "Fair overall picture",
              ],
            },
            {
              cellsAr: [
                "عيوب نادرة",
                "استدعاء عيب + دقة إنذار",
                "كلفة الخطأين منفصلة",
              ],
              cellsEn: [
                "Rare defects",
                "Defect recall + alarm precision",
                "Separate error costs",
              ],
            },
            {
              cellsAr: ["كشف أجسام", "mAP عند IoU معلوم", "موضع وتسمية معًا"],
              cellsEn: [
                "Object detection",
                "mAP at stated IoU",
                "Location and label together",
              ],
            },
            {
              cellsAr: ["تقسيم", "IoU وDice لكل فئة", "تداخل أقنعة"],
              cellsEn: [
                "Segmentation",
                "IoU and Dice per class",
                "Mask overlap",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختبار يُلمس كل يوم ليس اختبارًا",
            en: "Warning: a test touched daily is not a test",
          },
          body: {
            ar: "ضبط قرارات على الاختبار يحوّله لتحقق مقنّع. قراراتك على التحقق، والاختبار مرة أخيرة للتقرير.",
            en: "Tuning decisions on test turns it into disguised validation. Decide on validation; test once for reporting.",
          },
        },
      },
      {
        title: {
          ar: "مقاييس صادقة تحت اختلال فئات",
          en: "Honest metrics under class imbalance",
        },
        paragraphs: {
          ar: [
            "عيوب 1% من الإنتاج: نموذج يقول «سليم دائمًا» دقته 99% وقيمته صفر. الاستدعاء (Recall) للعيب والدقة (Precision) للإنذارات ومصفوفة الالتباس تكشف الحقيقة.",
            "اختر عتبة قرار بكلفة الخطأين: عيب فائت أغلى من إنذار كاذب عادة في الفحص، والعكس في إيقاف خط إنتاج.",
          ],
          en: [
            "Defects are 1% of production: a model always saying 'sound' is 99% accurate and worthless. Defect recall, alarm precision, and the confusion matrix reveal truth.",
            "Pick the decision threshold by both error costs: a missed defect usually costs more than a false alarm in inspection, and vice versa for stopping a line.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from sklearn.metrics import confusion_matrix, classification_report\n\ny_true = [1]*10 + [0]*990          # 10 defects, 990 sound\ny_pred = [0]*1000                  # always "sound"\nprint("accuracy:", sum(a == b for a, b in zip(y_true, y_pred)) / 1000)\nprint(confusion_matrix(y_true, y_pred))\nprint(classification_report(y_true, y_pred, digits=3, zero_division=0))',
          explanation: {
            ar: "دقة 99% واستدعاء عيب صفر: المقياس الخاطئ يكذب.",
            en: "99% accuracy, zero defect recall: the wrong metric lies.",
          },
          expectedOutput: "accuracy: 0.99\n[[990   0]\n [ 10   0]]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط أساس الأغلبية أولًا",
            en: "Tip: majority baseline first",
          },
          body: {
            ar: "قارن أي نموذج بتخمين الفئة الغالبة؛ إن لم يتفوق بوضوح على مقياس المهمة الحقيقي فلا قيمة له.",
            en: "Compare any model to guessing the majority class; if it does not clearly win on the real task metric, it has no value.",
          },
        },
      },
      {
        title: {
          ar: "احسب IoU وF1 بيدك قبل أن تصدق أي لوحة مؤشرات",
          en: "Compute IoU and F1 by hand before trusting any dashboard",
        },
        paragraphs: {
          ar: [
            "المقاييس تُفهم من أرقام صغيرة. صندوقان متداخلان جزئيًا: تقاطعهما مساحة مشتركة واتحادهما مجموع المساحتين ناقص التقاطع، وIoU نسبتهما. في الكود صندوق متوقع من (0,0) إلى (10,10) وحقيقي من (5,0) إلى (15,10)؛ التقاطع 50 والاتحاد 150 فالنتيجة ثلث، وهي دون عتبة 0.5 الشائعة فيُعد الكشف خاطئًا رغم أنه وجد الجسم تقريبًا. لهذا تُقرأ mAP دائمًا مع عتبة IoU التي حُسبت عندها؛ رقم بلا عتبة نصف معلومة.",
            "وفي التصنيف، مصفوفة الالتباس أصدق من الدقة: من عشر حالات عيب حقيقية كشف النموذج ثمانية وأصدر إنذارين كاذبين، فالدقة بمعنى Precision ثمانية من عشرة إنذارات، والاستدعاء ثمانية من عشرة عيوب، وF1 متوسطهما التوافقي. اختر عتبة القرار بكلفة الخطأين في مجالك: عيب فائت في فحص سلامة أغلى من إنذار كاذب، وإيقاف خط إنتاج بإنذارات كاذبة أغلى في سياق آخر. وسجّل دائمًا على أي تقسيم حُسب المقياس؛ مقياس على بيانات تدريب أو مسربة رقم تسويقي لا هندسي.",
          ],
          en: [
            "Metrics are understood from small numbers. Two partially overlapping boxes: their intersection is shared area and union is both areas minus intersection, and IoU is their ratio. In the code a predicted box from (0,0) to (10,10) and truth from (5,0) to (15,10); intersection 50, union 150, result one third, below the common 0.5 threshold so the detection counts wrong despite roughly finding the object. That is why mAP is always read with the IoU threshold it was computed at; a number without its threshold is half information.",
            "In classification, the confusion matrix is honester than accuracy: of ten real defects the model caught eight and raised two false alarms, so precision is eight of ten alarms, recall eight of ten defects, and F1 their harmonic mean. Choose the decision threshold by the cost of both errors in your domain: a missed defect in safety inspection costs more than a false alarm, while stopping a production line on false alarms costs more in another context. Always record which split the metric was computed on; a metric on training or leaked data is a marketing number, not an engineering one.",
          ],
        },
        code: {
          language: "python",
          snippet: "def iou(a, b):\n    x0, y0 = max(a[0], b[0]), max(a[1], b[1])\n    x1, y1 = min(a[2], b[2]), min(a[3], b[3])\n    inter = max(0, x1 - x0) * max(0, y1 - y0)\n    area = lambda r: (r[2] - r[0]) * (r[3] - r[1])\n    return inter / (area(a) + area(b) - inter)\n\nprint(\"IoU:\", round(iou((0,0,10,10), (5,0,15,10)), 3))\ntp, fp, fn = 8, 2, 2\nprecision, recall = tp/(tp+fp), tp/(tp+fn)\nprint(\"precision\", precision, \"recall\", recall,\n      \"F1\", round(2*precision*recall/(precision+recall), 3))",
          explanation: {
            ar: "IoU ثلث يعني كشفًا مرفوضًا عند عتبة 0.5 رغم التداخل، وPrecision وRecall وF1 تروي قصة العيوب والإنذارات التي تخفيها الدقة العامة.",
            en: "IoU of one third means a rejected detection at the 0.5 threshold despite overlap, and precision, recall, and F1 tell the defect-and-alarm story overall accuracy hides.",
          },
          expectedOutput: "IoU: 0.333\nprecision 0.8 recall 0.8 F1 0.8",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم عشوائي لإطارات فيديو",
          en: "Mistake: random split of video frames",
        },
        body: {
          ar: "توائم متجاورة في الطرفين تضخّم الدقة. قسّم بالمشهد أو الفيديو أو الشخص.",
          en: "Adjacent twins on both sides inflate accuracy. Split by scene, video, or person.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وسم بلا تعليمات حدودية",
          en: "Mistake: labeling without edge-case guidelines",
        },
        body: {
          ar: "كل موسّم يخترع قواعده فيتعلم النموذج ضجيجًا. تعليمات مصورة واتفاق مقاس.",
          en: "Each annotator invents rules; the model learns noise. Illustrated guidelines and measured agreement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة واحدة لفئات مختلة",
          en: "Mistake: single accuracy for imbalanced classes",
        },
        body: {
          ar: "الأغلبية تخفي فشل الأقلية المهمة. مصفوفة التباس ومقاييس لكل فئة دائمًا.",
          en: "Majority hides failure on the important minority. Confusion matrix and per-class metrics always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كشف تسرب",
          en: "Exercise: leakage audit",
        },
        prompt: {
          ar: "لديك صور بأسماء video_id وframe؛ اكتب فحصًا يؤكد عدم اشتراك أي فيديو بين تدريب واختبار، وجرّبه على تقسيم عشوائي ساذج لتراه يفشل.",
          en: "Given images named by video_id and frame, write a check asserting no video is shared between train and test; try it on a naive random split to see it fail.",
        },
        requirements: {
          ar: ["فحص قابل لإعادة الاستخدام.", "عرض فشل الساذج."],
          en: ["Reusable check.", "Show naive split failing."],
        },
        hint: {
          ar: "مجموعتا معرفات وتقاطعهما يجب أن يكون فارغًا.",
          en: "Two id sets; their intersection must be empty.",
        },
        solution: {
          language: "python",
          code: 'import numpy as np\n\nrng = np.random.default_rng(0)\nvideos = np.repeat(np.arange(10), 50)\nidx = rng.permutation(len(videos))\ntrain, test = videos[idx[:400]], videos[idx[400:]]\nshared = set(train) & set(test)\nprint("shared videos in naive split:", sorted(shared))\nassert shared, "expected leakage in naive split"\nprint("leakage confirmed: split by video instead")',
          explanation: {
            ar: "فحص آلي بسيط يمنع أشهر كذبة تقييم في الرؤية.",
            en: "A simple automated check prevents vision's most common evaluation lie.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: IoU صندوقين",
          en: "Exercise: box IoU",
        },
        prompt: {
          ar: "احسب IoU لصندوقين متقاطعين يدويًا وبرمجيًا، وفسّر قيمة 0.5 كعتبة قبول شائعة في الكشف.",
          en: "Compute IoU for two overlapping boxes manually and in code; interpret 0.5 as a common detection acceptance threshold.",
        },
        requirements: {
          ar: ["صندوقا xyxy.", "تحقق بحالة تطابق وعدم تقاطع."],
          en: ["xyxy boxes.", "Verify identical and disjoint cases."],
        },
        hint: {
          ar: "IoU = تقاطع / اتحاد.",
          en: "IoU = intersection / union.",
        },
        solution: {
          language: "python",
          code: "def iou(a, b):\n    x1, y1 = max(a[0], b[0]), max(a[1], b[1])\n    x2, y2 = min(a[2], b[2]), min(a[3], b[3])\n    inter = max(0, x2 - x1) * max(0, y2 - y1)\n    area_a = (a[2]-a[0]) * (a[3]-a[1])\n    area_b = (b[2]-b[0]) * (b[3]-b[1])\n    return inter / (area_a + area_b - inter)\n\nprint(round(iou((0,0,10,10), (5,0,15,10)), 3))   # 0.333\nprint(iou((0,0,10,10), (0,0,10,10)), iou((0,0,5,5), (10,10,15,15)))",
          explanation: {
            ar: "IoU لغة مشتركة لجودة الموضع في الكشف والتقسيم.",
            en: "IoU is the shared language of localization quality in detection and segmentation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البيانات تمثل الإنتاج أو الدقة وهمية.",
      "وسم بتعليمات واتفاق مقاس سقف الجودة.",
      "قسّم بالمشهد أو الشخص ضد التسرب.",
      "مقياس بحسب المهمة وكلفة الخطأ لا دقة واحدة.",
      "اختبار يُلمس مرة أخيرة فقط.",
    ],
    takeawaysEn: [
      "Data represents production or accuracy is illusory.",
      "Guidelines and measured agreement cap label quality.",
      "Split by scene or person against leakage.",
      "Metric by task and error cost, not single accuracy.",
      "Test is touched once, at the end.",
    ],
    glossary: [
      {
        term: "Leakage",
        definition: {
          ar: "تسرب: معلومة اختبار تصل التدريب.",
          en: "Test information reaching training.",
        },
      },
      {
        term: "IoU",
        definition: {
          ar: "تقاطع على اتحاد لقياس تداخل.",
          en: "Intersection over union measuring overlap.",
        },
      },
      {
        term: "Recall",
        definition: {
          ar: "استدعاء: نسبة الحقيقي المكتشف.",
          en: "Fraction of real cases found.",
        },
      },
      {
        term: "Precision",
        definition: {
          ar: "دقة إنذار: نسبة الإنذارات الصحيحة.",
          en: "Fraction of alarms that are correct.",
        },
      },
      {
        term: "Provenance",
        definition: {
          ar: "نسب البيانات: مصدرها وترخيصها وظروفها.",
          en: "Data source, license, and conditions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: honest metrics\nfrom sklearn.metrics import confusion_matrix\n\ny_true = [1]*10 + [0]*90\ny_pred = [1]*8 + [0]*2 + [1]*5 + [0]*85\ntn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\nprint(f"precision {tp/(tp+fp):.2f} recall {tp/(tp+fn):.2f}")',
    quiz: [
      {
        questionAr: "دقة 99% ونموذج لا يكتشف أي عيب نادر. المشكلة؟",
        questionEn: "99% accuracy and the model finds no rare defect. Problem?",
        optionsAr: [
          "اختلال فئات يجعل الدقة مقياسًا كاذبًا",
          "البيانات كثيرة",
          "العتبة عالية دائمًا",
          "الكاميرا سريعة",
        ],
        optionsEn: [
          "Class imbalance makes accuracy a lying metric",
          "Too much data",
          "Threshold always high",
          "Fast camera",
        ],
        answer: 0,
        explanationAr: "تخمين الأغلبية يحقق 99%؛ انظر لاستدعاء العيب.",
        explanationEn: "Majority guessing achieves 99%; look at defect recall.",
      },
      {
        questionAr: "إطارات فيديو واحد موزعة عشوائيًا تدريبًا واختبارًا. الخطر؟",
        questionEn: "Frames of one video randomly split train/test. Risk?",
        optionsAr: [
          "بطء تدريب",
          "ذاكرة ممتلئة",
          "تسرب توائم متجاورة يضخّم الأداء",
          "ألوان مختلفة",
        ],
        optionsEn: [
          "Slow training",
          "Full memory",
          "Adjacent-twin leakage inflates performance",
          "Different colors",
        ],
        answer: 2,
        explanationAr: "إطارات متجاورة شبه متطابقة؛ قسّم بالمشهد.",
        explanationEn: "Adjacent frames are near-identical; split by scene.",
      },
      {
        questionAr: "موسّمان يختلفان 40% على حدود الصناديق. الاستنتاج؟",
        questionEn:
          "Two annotators disagree 40% on box boundaries. Conclusion?",
        optionsAr: [
          "الموسّمان كسولان حتمًا",
          "البيانات فاسدة كلها",
          "النموذج سيصلحها",
          "تعليمات الوسم غامضة وتحتاج أمثلة حدودية",
        ],
        optionsEn: [
          "Annotators surely lazy",
          "All data corrupt",
          "Model will fix it",
          "Labeling guidelines are ambiguous and need edge-case examples",
        ],
        answer: 3,
        explanationAr: "الاتفاق يقيس وضوح التعليمات قبل الأشخاص.",
        explanationEn: "Agreement measures guideline clarity before people.",
      },
      {
        questionAr: "مقياس جودة موضع صندوق كشف؟",
        questionEn: "Metric for detection box localization quality?",
        optionsAr: [
          "دقة تصنيف فقط",
          "IoU تقاطع على اتحاد",
          "سرعة إطارات",
          "حجم نموذج",
        ],
        optionsEn: [
          "Classification accuracy only",
          "IoU, intersection over union",
          "Frame rate",
          "Model size",
        ],
        answer: 1,
        explanationAr: "IoU يقيس تداخل المتوقع والحقيقي.",
        explanationEn: "IoU measures predicted vs true overlap.",
      },
    ],
  },
];
