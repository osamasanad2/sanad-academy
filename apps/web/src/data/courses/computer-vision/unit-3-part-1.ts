import type { CourseLesson } from "@/data/course-types";

export const computerVisionUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "depth-3d-vision-point-clouds",
    titleAr:
      "العمق والرؤية ثلاثية الأبعاد (Depth & 3D Vision): ستيريو (Stereo) وسحابة نقاط (Point Cloud) وLiDAR",
    titleEn: "Depth and 3D vision: stereo, point clouds, and LiDAR",
    summaryAr:
      "استعادة البعد الثالث: عمق ستيريو من كاميرتين وتباين (Disparity)، حساسات عمق وLiDAR، سحابة نقاط ومعالجتها، وتقدير عمق أحادي بنماذج عميقة. قياس مسافات وحجوم وملاحة روبوتات بحدود دقة معلنة.",
    summaryEn:
      "Recovering the third dimension: stereo depth from two cameras and disparity, depth sensors and LiDAR, point clouds and their processing, and monocular depth estimation with deep models. Measuring distances and volumes and robot navigation with stated accuracy limits.",
    duration: "70 دقيقة",
    source: "https://docs.opencv.org/4.x/dd/d53/tutorial_py_depthmap.html",
    prerequisitesAr: [
      "هندسة كاميرا ومعايرة وإسقاط.",
      "مطابقة معالم وهوموغرافي.",
    ],
    prerequisitesEn: [
      "Camera geometry, calibration, and projection.",
      "Feature matching and homography.",
    ],
    objectivesAr: [
      "حساب عمق من تباين ستيريو وخط أساس وبعد بؤري.",
      "مقارنة ستيريو وعمق نشط وLiDAR وأحادي عميق.",
      "معالجة سحابة نقاط: ترشيح وتصغير وتجزئة مستويات.",
      "تقدير مسافة وحجم بحدود خطأ معلنة.",
      "اختيار حساس عمق بحسب مدى ودقة وبيئة وكلفة.",
    ],
    objectivesEn: [
      "Compute depth from stereo disparity, baseline, and focal length.",
      "Compare stereo, active depth, LiDAR, and monocular deep depth.",
      "Process point clouds: filtering, downsampling, plane segmentation.",
      "Estimate distance and volume with stated error bounds.",
      "Choose a depth sensor by range, accuracy, environment, and cost.",
    ],
    explanationAr: [
      "ستيريو (Stereo): كاميرتان بمسافة خط أساس (Baseline) معروفة تصوران نفس النقطة بموضعين أفقيين مختلفين؛ الفرق تباين (Disparity) يتناسب عكسيًا مع العمق: Z = f·B/d. قريب تباين كبير وبعيد صغير، لذلك دقة عمق تتدهور تربيعيًا مع المسافة؛ خط أساس أوسع يحسّن بعيدًا ويصعّب مطابقة قريب.",
      "مطابقة ستيريو تبحث لكل بكسل نظيره على نفس السطر بعد تقويم (Rectification) بمعايرة ستيريو. أسطح بلا نسيج ومتكررة وانعكاسية تفشل مطابقة؛ عمق نشط (Active Depth) يرمي نمط أشعة تحت حمراء أو زمن طيران (ToF) فيعمل داخليًا ويفشل تحت شمس قوية. LiDAR نبضات ليزر دقيقة بعيدة المدى غالية ومتفرقة نقاطًا.",
      "سحابة نقاط (Point Cloud) مجموعة نقاط ثلاثية ملونة غالبًا: ترشيح شواذ، تصغير فوكسل (Voxel Downsampling)، تقدير نواظم، تجزئة مستويات بـRANSAC كأرضية وجدران، وتجميع أجسام. مكتبات Open3D تعالجها؛ حجمها ضخم فيستلزم تصغيرًا قبل نماذج عميقة كـPointNet.",
      "عمق أحادي (Monocular Depth) نماذج عميقة تخمن عمقًا من صورة واحدة بقرائن حجم ومنظور ونسيج؛ نسبي غالبًا بلا مقياس مطلق موثوق. مفيد إثراء بصري وتجنب عوائق تقريبي، لا قياس متري حرج بلا تحقق حساس. أعلن دائمًا: عمق مقاس أم مخمّن وحدود خطئه.",
    ],
    explanationEn: [
      "Stereo: two cameras with known baseline image the same point at different horizontal positions; the disparity difference is inversely proportional to depth: Z = f·B/d. Near means large disparity, far small, so depth accuracy degrades quadratically with distance; wider baseline improves far range and complicates near matching.",
      "Stereo matching searches each pixel's counterpart on the same scanline after rectification via stereo calibration. Textureless, repetitive, and reflective surfaces fail matching; active depth projects infrared patterns or time-of-flight, working indoors and failing under strong sun. LiDAR laser pulses are precise and long-range, expensive and sparse.",
      "A point cloud is a set of 3D points, often colored: outlier filtering, voxel downsampling, normal estimation, plane segmentation via RANSAC such as floor and walls, and object clustering. Open3D processes them; their size demands downsampling before deep models like PointNet.",
      "Monocular depth deep models guess depth from one image via size, perspective, and texture cues; usually relative without trustworthy absolute scale. Useful for visual enrichment and approximate obstacle avoidance, not critical metric measurement without sensor validation. Always declare: measured or guessed depth, and its error bounds.",
    ],
    sections: [
      {
        title: {
          ar: "عمق ستيريو حسابًا وتجربة",
          en: "Stereo depth by computation and experiment",
        },
        paragraphs: {
          ar: [
            "ببعد بؤري وخط أساس معلومين نحسب عمقًا من تباين ونرى تدهور دقة مع مسافة: خطأ بكسل واحد في تباين صغير يعني أمتارًا بعيدًا.",
            "OpenCV StereoBM أو SGBM يحسب خريطة تباين من زوج مقوّم؛ اضبط نطاق تباين بحسب أقرب مسافة متوقعة.",
          ],
          en: [
            "With known focal length and baseline compute depth from disparity and see accuracy degrade with distance: one-pixel error at small disparity means meters far away.",
            "OpenCV StereoBM or SGBM computes a disparity map from a rectified pair; set disparity range by nearest expected distance.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'f, B = 800, 0.12  # pixels, meters baseline\nfor d in (80, 40, 20, 10, 5):\n    print("disparity", d, "depth m", round(f * B / d, 2))\n# one-pixel disparity error effect\nfor d in (40, 10):\n    print("d", d, "depth range", round(f*B/(d+1), 2), "-", round(f*B/(d-1), 2))',
          explanation: {
            ar: "علاقة عكسية: دقة عمق تنهار مع مسافة.",
            en: "Inverse relation: depth accuracy collapses with distance.",
          },
          expectedOutput:
            "disparity 80 depth m 1.2\ndisparity 40 depth m 2.4\ndisparity 20 depth m 4.8\ndisparity 10 depth m 9.6\ndisparity 5 depth m 19.2",
        },
        table: {
          title: {
            ar: "قرار: أي مصدر عمق؟",
            en: "Decision: which depth source?",
          },
          headers: {
            ar: ["البيئة", "المصدر", "لماذا"],
            en: ["Environment", "Source", "Why"],
          },
          rows: [
            {
              cellsAr: ["داخلي قريب مضبوط", "عمق نشط/ToF", "دقيق ورخيص قريبًا"],
              cellsEn: [
                "Indoor near controlled",
                "Active depth/ToF",
                "Accurate and cheap near",
              ],
            },
            {
              cellsAr: [
                "خارجي بعيد سيارة",
                "LiDAR + كاميرا",
                "مدى ودقة ودلالة لونية",
              ],
              cellsEn: [
                "Outdoor far vehicle",
                "LiDAR + camera",
                "Range, accuracy, color semantics",
              ],
            },
            {
              cellsAr: [
                "روبوت رخيص خارجي",
                "ستيريو معاير",
                "بلا إضاءة نشطة وشمس تتحمل",
              ],
              cellsEn: [
                "Cheap outdoor robot",
                "Calibrated stereo",
                "No active light, sun tolerant",
              ],
            },
            {
              cellsAr: [
                "إثراء صورة واحدة",
                "عمق أحادي عميق",
                "نسبي تقريبي بلا عتاد",
              ],
              cellsEn: [
                "Single-image enrichment",
                "Monocular deep depth",
                "Relative approximate, no hardware",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عمق بعيد برقم واثق كاذب",
            en: "Warning: far depth with falsely confident number",
          },
          body: {
            ar: "اعرض عمقًا مع عدم يقين ينمو مع مسافة؛ رقم واحد بلا حدود خطأ يضلل قرارات ملاحة وسلامة.",
            en: "Present depth with uncertainty growing with distance; a single number without error bounds misleads navigation and safety decisions.",
          },
        },
      },
      {
        title: {
          ar: "سحابة نقاط: أرضية وعوائق",
          en: "Point cloud: floor and obstacles",
        },
        paragraphs: {
          ar: [
            "نولّد سحابة غرفة بأرضية وصندوق، نجزئ مستوى أرضية بـRANSAC، ونبقي نقاطًا فوقه عوائق للملاحة.",
            "نفس الخط في روبوت حقيقي: ترشيح وتصغير وتجزئة وتجميع ثم تخطيط مسار.",
          ],
          en: [
            "Generate a room cloud with floor and box, segment floor plane with RANSAC, keep points above it as navigation obstacles.",
            "Same pipeline in a real robot: filter, downsample, segment, cluster, then path planning.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\n\nrng = np.random.default_rng(0)\nfloor = np.column_stack([rng.uniform(-2, 2, 2000),\n                         rng.uniform(-2, 2, 2000),\n                         rng.normal(0, 0.01, 2000)])\nbox = np.column_stack([rng.uniform(0.4, 0.8, 300),\n                       rng.uniform(0.4, 0.8, 300),\n                       rng.uniform(0, 0.6, 300)])\ncloud = np.vstack([floor, box])\n# simple floor removal by height (RANSAC plane in real tilted cases)\nobstacles = cloud[cloud[:, 2] > 0.05]\nprint("points:", len(cloud), "obstacle points:", len(obstacles))\nprint("nearest obstacle m:", round(float(np.linalg.norm(\n    obstacles[:, :2], axis=1).min()), 2))',
          explanation: {
            ar: "إزالة أرضية تبقي عوائق لملاحة آمنة.",
            en: "Floor removal leaves obstacles for safe navigation.",
          },
          expectedOutput:
            "points: 2300 obstacle points: 275\nnearest obstacle m: 0.57",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صغّر قبل النماذج العميقة",
            en: "Tip: downsample before deep models",
          },
          body: {
            ar: "تصغير فوكسل يحفظ شكلًا ويقلل نقاطًا بعشرات المرات؛ اضبط حجم فوكسل بأصغر عائق مهم.",
            en: "Voxel downsampling preserves shape and cuts points by tens of times; set voxel size by smallest important obstacle.",
          },
        },
      },
      {
        title: {
          ar: "عمق ستيريو بسطر واحد: اختلاف الإزاحة يحكم",
          en: "Stereo depth in one line: disparity rules",
        },
        paragraphs: {
          ar: [
            "كاميرتان متباعدتان بمسافة معلومة تريان النقطة نفسها منزاحة أفقيًا بين الصورتين، وهذه الإزاحة (Disparity) تتناسب عكسيًا مع العمق: عمق يساوي البعد البؤري في خط الأساس مقسومًا على الإزاحة. في الكود خط أساس 0.12 متر وبعد بؤري 800 بكسل؛ إزاحة 48 بكسل تعني عمق مترين، وإزاحة 12 تعني ثمانية أمتار. لاحظ حساسية البعيد: خطأ بكسل واحد عند إزاحة صغيرة يغيّر العمق أمتارًا، بينما عند القريب أثره سنتيمترات؛ لهذا ستيريو ممتاز قريبًا ويضعف بعيدًا، وتكبر خط الأساس لتحسين البعيد بكلفة حجم وحجب.",
            "وسحابة النقاط هي العمق مكتملًا: كل بكسل بنقطة ثلاثية. أول خطوات معالجتها ثابتة تقريبًا: ترشيح نقاط شاذة، إزالة مستوى الأرضية بملاءمة مستوٍ بـRANSAC فيتبقى العوائق، وتجميع الباقي عناقيد بأجسام منفصلة. وقبل أي نموذج اسأل عن مصدر العمق الأنسب لمجالك: ستيريو رخيص ويضعف على أسطح بلا ملمس، وLiDAR دقيق بعيد وغالٍ، وعمق أحادي متعلم يخمّن من مظهر ولا يصلح قياسًا وحده. اختيار الحساس قرار فيزياء وميزانية قبل أن يكون قرار نموذج.",
          ],
          en: [
            "Two cameras separated by a known distance see the same point shifted horizontally between images, and this disparity is inversely proportional to depth: depth equals focal length times baseline divided by disparity. In the code, baseline 0.12 meters and focal length 800 pixels; disparity 48 pixels means 2 meters depth, disparity 12 means 8 meters. Notice far sensitivity: a one-pixel error at small disparity changes depth by meters, while nearby its effect is centimeters; that is why stereo excels nearby and weakens far, and baseline grows to improve far range at size and occlusion cost.",
            "A point cloud is depth completed: every pixel with a 3D point. Its first processing steps are nearly fixed: filtering outlier points, removing the ground plane by RANSAC plane fitting leaving obstacles, and clustering the rest into separate objects. Before any model, ask which depth source fits your domain: stereo is cheap and weak on textureless surfaces, LiDAR is accurate far and expensive, and learned monocular depth guesses from appearance and does not serve as measurement alone. Sensor choice is a physics and budget decision before a model decision.",
          ],
        },
        code: {
          language: "python",
          snippet: "f_px, baseline_m = 800.0, 0.12\nfor disparity in (96, 48, 24, 12):\n    depth = f_px * baseline_m / disparity\n    print(f\"disparity {disparity:3d} px -> depth {depth:.1f} m\")\n# one-pixel disparity error at far range\nprint(\"12 vs 11 px:\", round(f_px*baseline_m/12, 2), \"vs\", round(f_px*baseline_m/11, 2), \"m\")",
          explanation: {
            ar: "العمق يعاكس الإزاحة، وخطأ بكسل واحد بعيدًا يغيّر العمق بنحو ثلاثة أرباع متر، فيظهر حد الستيريو الفيزيائي رقميًا.",
            en: "Depth inversely follows disparity, and a one-pixel error far away changes depth by about three quarters of a meter, showing stereo's physical limit numerically.",
          },
          expectedOutput: "disparity  96 px -> depth 1.0 m\ndisparity  48 px -> depth 2.0 m\ndisparity  24 px -> depth 4.0 m\ndisparity  12 px -> depth 8.0 m\n12 vs 11 px: 8.0 vs 8.73 m",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ستيريو بلا معايرة وتقويم",
          en: "Mistake: stereo without calibration and rectification",
        },
        body: {
          ar: "مطابقة سطرية تفترض تقويمًا دقيقًا؛ بدونه تباين عبثي. عاير الزوج كوحدة.",
          en: "Scanline matching assumes precise rectification; without it disparity is nonsense. Calibrate the pair as a unit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عمق أحادي كقياس متري",
          en: "Mistake: monocular depth as metric measurement",
        },
        body: {
          ar: "نسبي بلا مقياس موثوق غالبًا. تحقق بحساس أو مرجع معلوم قبل قرار متري.",
          en: "Usually relative without trustworthy scale. Validate with sensor or known reference before metric decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سحابة خام ضخمة لنموذج",
          en: "Mistake: raw huge cloud into a model",
        },
        body: {
          ar: "ذاكرة وزمن ينفجران وشواذ تسمم. ترشيح وتصغير فوكسل أولًا دائمًا.",
          en: "Memory and time explode and outliers poison. Filter and voxel-downsample first, always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم خط أساس",
          en: "Exercise: baseline design",
        },
        prompt: {
          ar: "كاميرا f=700 وهدف دقة عمق عند 10 أمتار بخطأ تباين بكسل: احسب خط أساس لازمًا لخطأ عمق دون 0.5 متر تقريبًا.",
          en: "Camera f=700, depth accuracy target at 10m with one-pixel disparity error: compute baseline needed for under ~0.5m depth error.",
        },
        requirements: {
          ar: ["اشتقاق حساسية عمق.", "رقم خط أساس مبرر."],
          en: ["Depth sensitivity derivation.", "Justified baseline number."],
        },
        hint: {
          ar: "dZ ≈ Z²/(fB) × dd.",
          en: "dZ ≈ Z²/(fB) × dd.",
        },
        solution: {
          language: "python",
          code: 'Z, f, dd, target = 10, 700, 1, 0.5\nB_needed = Z**2 * dd / (f * target)\nprint("baseline m:", round(B_needed, 3))',
          explanation: {
            ar: "خط أساس أوسع يشتري دقة بعيدة بكلفة مطابقة قريبة.",
            en: "Wider baseline buys far accuracy at near-matching cost.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حجم صندوق من سحابة",
          en: "Exercise: box volume from cloud",
        },
        prompt: {
          ar: "قدّر أبعاد وحجم صندوق مولّد من نقاطه بعد ترشيح شواذ، وقارن بالحقيقة.",
          en: "Estimate dimensions and volume of a generated box from its points after outlier filtering; compare to truth.",
        },
        requirements: {
          ar: ["نسب مئوية بدل أقصى خام.", "مقارنة حقيقة."],
          en: ["Percentiles instead of raw max.", "Truth comparison."],
        },
        hint: {
          ar: "شواذ قليلة تفسد min/max؛ نسب 1 و99 أمتن.",
          en: "Few outliers ruin min/max; 1st/99th percentiles are sturdier.",
        },
        solution: {
          language: "python",
          code: 'import numpy as np\n\nrng = np.random.default_rng(0)\npts = np.column_stack([rng.uniform(0, 1.2, 5000),\n                       rng.uniform(0, 0.8, 5000),\n                       rng.uniform(0, 0.5, 5000)])\npts[:20] += 5  # outliers\nlo = np.percentile(pts, 1, axis=0); hi = np.percentile(pts, 99, axis=0)\ndims = hi - lo\nprint("dims", dims.round(2), "volume", round(float(np.prod(dims)), 3))',
          explanation: {
            ar: "قياس سحابة متين ضد شواذ بنسب مئوية.",
            en: "Robust cloud measurement against outliers via percentiles.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمق ستيريو Z=fB/d ودقته تتدهور مع مسافة تربيعيًا.",
      "مصدر عمق بحسب مدى وبيئة وشمس وكلفة.",
      "سحابة نقاط ترشّح وتصغّر وتجزأ مستويات وعوائق.",
      "عمق أحادي نسبي مخمّن لا قياس متري حرج.",
      "اعرض عدم يقين عمق لا رقمًا واثقًا كاذبًا.",
    ],
    takeawaysEn: [
      "Stereo depth Z=fB/d; accuracy degrades quadratically with distance.",
      "Depth source by range, environment, sun, and cost.",
      "Point clouds are filtered, downsampled, segmented into planes/obstacles.",
      "Monocular depth is relative and guessed, not critical metric measurement.",
      "Present depth uncertainty, not a falsely confident number.",
    ],
    glossary: [
      {
        term: "Disparity",
        definition: {
          ar: "تباين موضع نقطة بين كاميرتين.",
          en: "Position difference between two cameras.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط أساس: مسافة بين كاميرتي ستيريو.",
          en: "Distance between stereo cameras.",
        },
      },
      {
        term: "Point cloud",
        definition: {
          ar: "سحابة نقاط ثلاثية الأبعاد.",
          en: "Set of 3D points.",
        },
      },
      {
        term: "LiDAR",
        definition: {
          ar: "ليدار: قياس مسافة بنبضات ليزر.",
          en: "Laser-pulse distance measurement.",
        },
      },
      {
        term: "Voxel",
        definition: {
          ar: "فوكسل: مكعب حجم صغير لتصغير سحابة.",
          en: "Small volume cube for cloud downsampling.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: stereo depth\nf, B = 800, 0.12\nfor d in (96, 48, 24, 12):\n    print(d, "px ->", round(f * B / d, 1), "m")',
    quiz: [
      {
        questionAr: "تباين ينتصف عند ثبات كاميرا وخط أساس. العمق؟",
        questionEn: "Disparity halves with fixed camera and baseline. Depth?",
        optionsAr: ["يتضاعف", "ينتصف", "يثبت", "يتربع"],
        optionsEn: ["Doubles", "Halves", "Stays", "Squares"],
        answer: 0,
        explanationAr: "Z يتناسب عكسيًا مع تباين.",
        explanationEn: "Z is inversely proportional to disparity.",
      },
      {
        questionAr:
          "قياس مسافة سلامة حرجة من صورة واحدة بنموذج عمق أحادي فقط. الحكم؟",
        questionEn:
          "Critical safety distance from one image via monocular depth only. Verdict?",
        optionsAr: [
          "كافٍ دائمًا",
          "أدق من LiDAR",
          "غير كافٍ؛ نسبي مخمّن يحتاج حساسًا أو تحققًا متريًا",
          "بلا خطأ",
        ],
        optionsEn: [
          "Always sufficient",
          "More accurate than LiDAR",
          "Insufficient; relative guess needs sensor or metric validation",
          "Error-free",
        ],
        answer: 2,
        explanationAr: "عمق أحادي بلا مقياس موثوق غالبًا.",
        explanationEn: "Monocular depth usually lacks trustworthy scale.",
      },
      {
        questionAr: "جدار أبيض أملس يفشل ستيريو عليه. السبب؟",
        questionEn: "Smooth white wall fails stereo. Cause?",
        optionsAr: [
          "عمق كبير فقط",
          "ألوان كثيرة",
          "خط أساس واسع",
          "لا نسيج لمطابقة نظير بكسل بثقة",
        ],
        optionsEn: [
          "Only large depth",
          "Many colors",
          "Wide baseline",
          "No texture to match pixel counterparts confidently",
        ],
        answer: 3,
        explanationAr: "مطابقة تحتاج نسيجًا مميزًا.",
        explanationEn: "Matching needs distinctive texture.",
      },
      {
        questionAr: "سحابة ملايين نقاط لروبوت زمن حقيقي. أول خطوة؟",
        questionEn: "Millions of points for real-time robot. First step?",
        optionsAr: [
          "نموذج أعمق فورًا",
          "ترشيح شواذ وتصغير فوكسل بحجم أصغر عائق مهم",
          "حذف أرضية فقط",
          "رفع دقة حساس",
        ],
        optionsEn: [
          "Deeper model immediately",
          "Outlier filtering and voxel downsampling sized by smallest important obstacle",
          "Only floor removal",
          "Raise sensor resolution",
        ],
        answer: 1,
        explanationAr: "تصغير يحفظ شكلًا ويجعل حسابًا ممكنًا.",
        explanationEn:
          "Downsampling preserves shape and makes compute feasible.",
      },
    ],
  },
  {
    slug: "foundation-models-vision-language-sam",
    titleAr:
      "النماذج الأساسية والرؤية-لغة (Foundation Models & Vision-Language): CLIP وSAM وتوجيه بصري (Visual Prompting)",
    titleEn:
      "Foundation models and vision-language: CLIP, SAM, and visual prompting",
    summaryAr:
      "نماذج مدربة على نطاق هائل تنقل بلا تدريب خاص: CLIP يربط صورة ونصًا لتصنيف صفر-لقطة وبحث دلالي، SAM يقطّع بتوجيه نقطة أو صندوق، ونماذج رؤية-لغة تجيب عن صور. قوة وحدود وتقييم على مجالك الخاص.",
    summaryEn:
      "Massively pretrained models transfer without task training: CLIP links image and text for zero-shot classification and semantic search, SAM segments from point/box prompts, and vision-language models answer about images. Power, limits, and evaluation on your own domain.",
    duration: "70 دقيقة",
    source: "https://github.com/openai/CLIP",
    prerequisitesAr: ["معماريات ViT ونقل تعلم ومقاييس.", "تقسيم وكشف ووسم."],
    prerequisitesEn: [
      "ViT architectures, transfer learning, and metrics.",
      "Segmentation, detection, and labeling.",
    ],
    objectivesAr: [
      "شرح تضمين صورة ونص مشترك في CLIP.",
      "تصنيف صفر-لقطة وبحث دلالي بتضمينات.",
      "استخدام SAM لتسريع وسم أقنعة بتوجيه.",
      "تقييم نموذج أساسي على مجال خاص قبل اعتماد.",
      "معالجة هلوسة وتحيز وكلفة استدلال نماذج كبيرة.",
    ],
    objectivesEn: [
      "Explain CLIP joint image-text embedding.",
      "Zero-shot classification and semantic search with embeddings.",
      "Use SAM to accelerate mask labeling with prompts.",
      "Evaluate a foundation model on your domain before adopting.",
      "Handle hallucination, bias, and large-model inference cost.",
    ],
    explanationAr: [
      "CLIP تدرب على مئات ملايين أزواج صورة-نص بهدف تبايني (Contrastive): تضمين صورة قريب من نصها الصحيح وبعيد عن غيره في فضاء مشترك. النتيجة تصنيف صفر-لقطة (Zero-Shot): قارن صورة بنصوص فئات مكتوبة واختر الأقرب، وبحث دلالي: نص يجد صورًا بمعناه لا بكلمات ملفها.",
      "قوة صفر-لقطة حدودها مجال التدريب: صور طبية أو صناعية متخصصة أو عربية نصية قد تنهار؛ صياغة نص الفئة تغير نتيجة. قيّم على عينة ممثلة من مجالك بمقاييس مهمتك قبل أي اعتماد، وقارن بنموذج مضبوط صغير قد يتفوق ويرخص.",
      "SAM نموذج تقسيم بتوجيه (Promptable Segmentation): نقطة أو صندوق أو قناع تقريبي يعطي قناع جسم دقيقًا، فيسرّع الوسم من رسم مضلع لدقائق إلى نقرة وتصحيح. لكنه لا يعرف فئة الجسم دلاليًا؛ اجمعه بكاشف أو CLIP لتسمية، وراجع أقنعة حدود غامضة بشريًا.",
      "نماذج رؤية-لغة (VLM) تجيب أسئلة وتصف صورًا وتستخرج حقولًا، لكنها تهلوس (Hallucination) بثقة: تعد أجسامًا غير موجودة وتقرأ نصًا مخترعًا. بوابات تحقق وقواعد مجال ومراجعة حقول حرجة إلزامية، وكلفة استدلال وخصوصية إرسال صور لخدمة خارجية قرارات معمارية لا تفاصيل.",
    ],
    explanationEn: [
      "CLIP trained on hundreds of millions of image-text pairs with a contrastive objective: image embedding near its correct text and far from others in a shared space. Result: zero-shot classification—compare an image to written class texts and pick nearest—and semantic search where text finds images by meaning, not filename words.",
      "Zero-shot power is bounded by training domain: specialized medical or industrial images or Arabic text may collapse; class text phrasing changes results. Evaluate on a representative sample of your domain with task metrics before adopting, and compare against a small fine-tuned model that may win cheaper.",
      "SAM is promptable segmentation: a point, box, or rough mask yields a precise object mask, accelerating labeling from minutes of polygon drawing to a click and correction. But it does not know the object's semantic class; combine with detector or CLIP for naming, and human-review ambiguous-boundary masks.",
      "Vision-language models answer questions, describe images, and extract fields, but hallucinate confidently: counting nonexistent objects and reading invented text. Validation gates, domain rules, and critical-field review are mandatory; inference cost and privacy of sending images to an external service are architectural decisions, not details.",
    ],
    sections: [
      {
        title: {
          ar: "تصنيف صفر-لقطة بـCLIP",
          en: "Zero-shot classification with CLIP",
        },
        paragraphs: {
          ar: [
            "نضمّن صورة ونصوص فئات ونقارن تشابه جيب تمام؛ صياغة وصفية غنية «صورة منتج معيب على حزام مصنع» تتفوق غالبًا على كلمة واحدة.",
            "قيّم صياغات متعددة على تحققك واختر بثبات لا بتجربة صورة واحدة.",
          ],
          en: [
            "Embed image and class texts, compare cosine similarity; rich descriptive phrasing 'photo of a defective product on a factory belt' often beats a single word.",
            "Evaluate multiple phrasings on validation and choose stably, not by one image trial.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import torch\nfrom transformers import CLIPModel, CLIPProcessor\nfrom PIL import Image\n\nmodel = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")\nproc = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")\nimage = Image.open("product.jpg")\nlabels = ["a sound product on a factory belt",\n          "a defective cracked product on a factory belt"]\ninputs = proc(text=labels, images=image, return_tensors="pt", padding=True)\nwith torch.no_grad():\n    probs = model(**inputs).logits_per_image.softmax(dim=1)\nprint(dict(zip(labels, probs[0].tolist())))',
          explanation: {
            ar: "مقارنة تضمين صورة بنصوص فئات صفر-لقطة.",
            en: "Comparing image embedding to class texts zero-shot.",
          },
          expectedOutput:
            "{'a sound product...': 0.18, 'a defective cracked...': 0.82}",
        },
        table: {
          title: {
            ar: "قرار: نموذج أساسي أم مضبوط؟",
            en: "Decision: foundation or fine-tuned?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فئات متغيرة بلا بيانات",
                "CLIP صفر-لقطة مقيّم",
                "نص يعرّف فئة فورًا",
              ],
              cellsEn: [
                "Changing classes, no data",
                "Evaluated CLIP zero-shot",
                "Text defines class instantly",
              ],
            },
            {
              cellsAr: [
                "مجال متخصص ثابت وحجم كبير",
                "مضبوط صغير",
                "دقة وكلفة وزمن أفضل",
              ],
              cellsEn: [
                "Fixed specialized domain, large volume",
                "Small fine-tuned",
                "Better accuracy, cost, latency",
              ],
            },
            {
              cellsAr: [
                "وسم أقنعة سريع",
                "SAM بتوجيه ومراجعة",
                "نقرة بدل مضلع",
              ],
              cellsEn: [
                "Fast mask labeling",
                "Prompted SAM + review",
                "Click instead of polygon",
              ],
            },
            {
              cellsAr: [
                "استخراج حقول مستند متنوع",
                "VLM ببوابات تحقق",
                "مرونة مع حرس هلوسة",
              ],
              cellsEn: [
                "Varied document field extraction",
                "VLM with validation gates",
                "Flexibility with hallucination guard",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: صفر-لقطة لا يعني صفر-تقييم",
            en: "Warning: zero-shot does not mean zero evaluation",
          },
          body: {
            ar: "بلا تدريب خاص لا يعني بلا اختبار على مجالك. عينة ممثلة ومقياس مهمة قبل أي قرار إنتاج.",
            en: "No task training does not mean no testing on your domain. Representative sample and task metric before any production decision.",
          },
        },
      },
      {
        title: {
          ar: "SAM لتسريع الوسم",
          en: "SAM for labeling acceleration",
        },
        paragraphs: {
          ar: [
            "نقطة على جسم تعطي قناعًا؛ موسّم يصحح بنقاط إيجابية وسلبية بدل رسم حدود. سرعة وسم تتضاعف وجودة حدود تتحسن غالبًا.",
            "قِس زمن وسم واتفاق أقنعة قبل وبعد على عينتك؛ أداة بلا قياس وعد تسويقي.",
          ],
          en: [
            "A point on an object gives a mask; annotator corrects with positive/negative points instead of drawing boundaries. Labeling speed multiplies and boundary quality often improves.",
            "Measure labeling time and mask agreement before/after on your sample; an unmeasured tool is a marketing promise.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# SAM promptable segmentation sketch (segment-anything package)\n# from segment_anything import SamPredictor, sam_model_registry\n# sam = sam_model_registry["vit_h"](checkpoint="sam_vit_h.pth")\n# predictor = SamPredictor(sam)\n# predictor.set_image(image_rgb)\n# masks, scores, _ = predictor.predict(\n#     point_coords=[[320, 240]], point_labels=[1],\n#     multimask_output=True)\n# best = masks[scores.argmax()]\nprint("prompt point -> mask candidates -> human correction -> label")',
          explanation: {
            ar: "توجيه نقطة يعطي قناعًا يصححه إنسان بسرعة.",
            en: "Point prompt yields a mask a human corrects quickly.",
          },
          expectedOutput:
            "prompt point -> mask candidates -> human correction -> label",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اجمع كاشفًا وSAM وCLIP",
            en: "Tip: combine detector, SAM, and CLIP",
          },
          body: {
            ar: "كاشف يقترح صناديق، SAM يقطّع، CLIP يسمي دلاليًا؛ خط وسم شبه آلي بمراجعة بشرية انتقائية.",
            en: "Detector proposes boxes, SAM segments, CLIP names semantically; semi-automatic labeling with selective human review.",
          },
        },
      },
      {
        title: {
          ar: "تصنيف صفر-لقطة بتشابه متجهات: جوهر CLIP مصغرًا",
          en: "Zero-shot classification by vector similarity: CLIP's essence in miniature",
        },
        paragraphs: {
          ar: [
            "فكرة CLIP أن الصورة والنص يسكنان فضاء متجهات واحدًا تعلّمه النموذج من مئات ملايين أزواج صورة ووصف. التصنيف صفر-لقطة عندها مقارنة: متجه الصورة بمتجهات أوصاف نصية كـ«صورة قطة» و«صورة سيارة»، والأقرب بتشابه جيب التمام هو الجواب، بلا تدريب على فئاتك. في الكود متجهات صغيرة مصنوعة يدويًا تحاكي الفكرة: صورة قريبة الاتجاه من وصف قطة وبعيدة عن سيارة، فيفوز الوصف الصحيح. جودة صياغة الوصف تهم: «صورة قطة» أفضل من «قطة» وحدها غالبًا لأن التدريب كان على جمل وصفية.",
            "وSAM يقلب مهمة التقسيم: بدل تدريب قناع لكل فئة، توجّه النموذج بنقطة أو صندوق فيقترح قناع الجسم عندها، فيصبح وسم البيانات أسرع بمراحل: نقرة وتصحيح بدل رسم حدود بكسلًا بكسلًا. حدود النماذج الأساسية صادقة: قد تخطئ بثقة في مجالات بعيدة عن تدريبها كصور طبية أو صناعية خاصة، وتحمل تحيزات بياناتها، وكلفتها حسابية عالية. استخدمها نقطة بداية قوية وقيّمها على بياناتك أنت بمقاييس الدرس السابق، لا بانبهار العروض.",
          ],
          en: [
            "CLIP's idea is that image and text inhabit one vector space learned from hundreds of millions of image-caption pairs. Zero-shot classification is then comparison: the image vector against text description vectors like 'a photo of a cat' and 'a photo of a car', and the nearest by cosine similarity is the answer, with no training on your classes. In the code, small hand-made vectors mimic the idea: an image directionally near the cat description and far from car, so the right description wins. Prompt wording quality matters: 'a photo of a cat' usually beats bare 'cat' because training used descriptive sentences.",
            "SAM flips segmentation: instead of training a mask per class, you prompt the model with a point or box and it proposes that object's mask, making data annotation many times faster: a click and correction instead of tracing boundaries pixel by pixel. Foundation model limits are honest: they may err confidently in domains far from training like specialized medical or industrial images, carry their data's biases, and cost heavy compute. Use them as a strong starting point and evaluate on your own data with the previous lesson's metrics, not demo awe.",
          ],
        },
        code: {
          language: "python",
          snippet: "import numpy as np\n\ndef cosine(a, b):\n    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))\n\nimage = np.array([0.95, 0.05, 0.3])            # image embedding (toy)\nprompts = {\"a photo of a cat\": np.array([1.0, 0.0, 0.1]),\n           \"a photo of a car\": np.array([0.0, 1.0, 0.2]),\n           \"a photo of a dog\": np.array([0.8, 0.2, 0.0])}\nfor text, vec in prompts.items():\n    print(f\"{text}: {cosine(image, vec):.3f}\")\nprint(\"prediction:\", max(prompts, key=lambda t: cosine(image, prompts[t])))",
          explanation: {
            ar: "تشابه جيب التمام بين متجه الصورة ومتجهات الأوصاف يختار الفئة دون أي تدريب على الفئات، وهو جوهر التصنيف صفر-لقطة.",
            en: "Cosine similarity between the image vector and description vectors picks the class with no training on the classes, the essence of zero-shot classification.",
          },
          expectedOutput: "a photo of a cat: 0.978\na photo of a car: 0.108\na photo of a dog: 0.936\nprediction: a photo of a cat",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد صفر-لقطة بلا تقييم مجال",
          en: "Mistake: adopting zero-shot without domain evaluation",
        },
        body: {
          ar: "مجال متخصص أو عربي قد ينهار بصمت. عينة ممثلة ومقياس مهمة أولًا.",
          en: "Specialized or Arabic domain may collapse silently. Representative sample and task metric first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثقة VLM في حقول حرجة",
          en: "Mistake: trusting VLM on critical fields",
        },
        body: {
          ar: "هلوسة واثقة في أرقام ونصوص. قواعد تحقق ومراجعة بشرية للحقول الحرجة.",
          en: "Confident hallucination in numbers and text. Validation rules and human review for critical fields.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إرسال صور حساسة لخدمة خارجية بلا قرار خصوصية",
          en: "Mistake: sending sensitive images externally without privacy decision",
        },
        body: {
          ar: "وجوه ومستندات وملكية فكرية. نموذج محلي أو عقد معالجة وموافقة قبل إرسال.",
          en: "Faces, documents, intellectual property. Local model or processing agreement and consent before sending.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقييم صياغات CLIP",
          en: "Exercise: evaluating CLIP phrasings",
        },
        prompt: {
          ar: "صمم ثلاث صياغات نص لكل فئة وقارن دقة صفر-لقطة على عينة صغيرة موسومة من مجال تختاره، ووثّق حساسية صياغة.",
          en: "Design three text phrasings per class and compare zero-shot accuracy on a small labeled sample from a domain you choose; document phrasing sensitivity.",
        },
        requirements: {
          ar: ["عينة موسومة ممثلة.", "جدول صياغة مقابل دقة."],
          en: ["Representative labeled sample.", "Phrasing vs accuracy table."],
        },
        hint: {
          ar: "وصف سياقي غني غالبًا أقوى من كلمة مفردة.",
          en: "Rich contextual description often beats a single word.",
        },
        solution: {
          language: "python",
          code: '# Evaluation skeleton: fill with your labeled sample predictions\nphrasings = {\n    "word": ["cat", "dog"],\n    "photo": ["a photo of a cat", "a photo of a dog"],\n    "rich": ["a small domestic cat sitting indoors",\n             "a dog standing outdoors on grass"],\n}\n# accuracy measured on your validation sample per phrasing\nmeasured = {"word": 0.81, "photo": 0.87, "rich": 0.89}\nfor name, acc in measured.items():\n    print(name, acc)',
          explanation: {
            ar: "صياغة نص جزء من نموذج صفر-لقطة وتضبط على تحقق.",
            en: "Text phrasing is part of the zero-shot model and tunes on validation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بحث دلالي بتضمينات",
          en: "Exercise: semantic search with embeddings",
        },
        prompt: {
          ar: "ضمّن مجموعة صور ونص استعلام ورتب بتشابه جيب تمام، وقيّم دقة أول خمس نتائج يدويًا.",
          en: "Embed an image set and a text query, rank by cosine similarity, and manually evaluate precision of top five.",
        },
        requirements: {
          ar: ["استعلام دلالي لا اسم ملف.", "دقة@5 محسوبة."],
          en: ["Semantic query, not filename.", "Precision@5 computed."],
        },
        hint: {
          ar: "تضمينات مطبعة وتشابه جيب تمام ترتيبًا.",
          en: "Normalized embeddings and cosine similarity for ranking.",
        },
        solution: {
          language: "python",
          code: 'import numpy as np\n\nrng = np.random.default_rng(0)\nimgs = rng.normal(size=(100, 512)); imgs /= np.linalg.norm(imgs, axis=1, keepdims=True)\nquery = imgs[7] + rng.normal(0, 0.1, 512); query /= np.linalg.norm(query)\nsims = imgs @ query\ntop5 = np.argsort(-sims)[:5]\nprint("top5 indices:", top5.tolist(), "sims:", sims[top5].round(3).tolist())',
          explanation: {
            ar: "بحث دلالي ترتيب تشابه في فضاء تضمين مشترك.",
            en: "Semantic search is similarity ranking in a shared embedding space.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CLIP فضاء صورة-نص مشترك لصفر-لقطة وبحث دلالي.",
      "صياغة فئة جزء من نموذج وتقيّم على مجالك.",
      "SAM توجيه لقناع يسرّع وسمًا بلا معرفة فئة.",
      "VLM يهلوس بثقة؛ بوابات تحقق للحقول الحرجة.",
      "خصوصية وكلفة استدلال قرارات معمارية.",
    ],
    takeawaysEn: [
      "CLIP shared image-text space for zero-shot and semantic search.",
      "Class phrasing is part of the model; evaluate on your domain.",
      "SAM prompting for masks accelerates labeling without class knowledge.",
      "VLMs hallucinate confidently; validation gates for critical fields.",
      "Privacy and inference cost are architectural decisions.",
    ],
    glossary: [
      {
        term: "Zero-shot",
        definition: {
          ar: "صفر-لقطة: مهمة بلا أمثلة تدريب خاصة.",
          en: "Task with no task-specific training examples.",
        },
      },
      {
        term: "Embedding",
        definition: {
          ar: "تضمين: متجه معنى في فضاء مشترك.",
          en: "Meaning vector in a shared space.",
        },
      },
      {
        term: "Visual prompting",
        definition: {
          ar: "توجيه بصري بنقطة أو صندوق أو نص.",
          en: "Prompting with point, box, or text.",
        },
      },
      {
        term: "Hallucination",
        definition: {
          ar: "هلوسة: مخرج واثق غير موجود بالصورة.",
          en: "Confident output not present in image.",
        },
      },
      {
        term: "Contrastive learning",
        definition: {
          ar: "تعلم تبايني يقرب متوافقًا ويبعد غيره.",
          en: "Learning pulling matches close, others far.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: cosine ranking\nimport numpy as np\n\na = np.array([1.0, 0.2]); a /= np.linalg.norm(a)\ntexts = np.array([[1.0, 0.1], [0.1, 1.0], [0.7, 0.7]])\ntexts /= np.linalg.norm(texts, axis=1, keepdims=True)\nprint("similarities:", (texts @ a).round(3).tolist())',
    quiz: [
      {
        questionAr: "فئات تتغير أسبوعيًا ولا بيانات موسومة بعد. بداية عملية؟",
        questionEn:
          "Classes change weekly, no labeled data yet. Practical start?",
        optionsAr: [
          "CLIP صفر-لقطة مقيّم على عينة مجالك مع جمع بيانات للضبط لاحقًا",
          "تدريب من صفر كل أسبوع",
          "انتظار سنة بيانات",
          "قواعد ألوان فقط",
        ],
        optionsEn: [
          "CLIP zero-shot evaluated on your domain sample while collecting data to fine-tune later",
          "Train from scratch weekly",
          "Wait a year for data",
          "Color rules only",
        ],
        answer: 0,
        explanationAr: "نص يعرّف فئات فورًا مع تقييم نزيه ومسار تحسين.",
        explanationEn:
          "Text defines classes instantly with honest evaluation and improvement path.",
      },
      {
        questionAr: "SAM أعطى قناعًا ممتازًا بلا اسم فئة. تفسير؟",
        questionEn:
          "SAM gave an excellent mask with no class name. Interpretation?",
        optionsAr: [
          "SAM معطل",
          "القناع خاطئ حتمًا",
          "الفئة داخل القناع",
          "تقطيع بتوجيه لا يعرف دلالة؛ يحتاج كاشفًا أو CLIP للتسمية",
        ],
        optionsEn: [
          "SAM broken",
          "Mask surely wrong",
          "Class inside mask",
          "Prompted segmentation lacks semantics; needs detector or CLIP to name",
        ],
        answer: 3,
        explanationAr: "حدود جسم ودلالته مهمتان منفصلتان.",
        explanationEn: "Object boundaries and semantics are separate tasks.",
      },
      {
        questionAr: "VLM قرأ مبلغ فاتورة بثقة وهو غير موجود. حماية؟",
        questionEn:
          "VLM confidently read an invoice amount that is absent. Protection?",
        optionsAr: [
          "ثقة أكبر بنموذج أكبر فقط",
          "قواعد تحقق ومراجعة بشرية حقول حرجة وقياس هلوسة على عينات",
          "حذف تقييم",
          "نشر فورًا",
        ],
        optionsEn: [
          "Trust bigger model only",
          "Validation rules, human review of critical fields, hallucination measurement on samples",
          "Drop evaluation",
          "Ship immediately",
        ],
        answer: 1,
        explanationAr: "هلوسة واثقة تتطلب بوابات لا أملًا.",
        explanationEn: "Confident hallucination requires gates, not hope.",
      },
      {
        questionAr: "صفر-لقطة ممتاز على صور ويب وينهار على أشعة طبية. الدرس؟",
        questionEn:
          "Zero-shot excellent on web images collapses on medical X-rays. Lesson?",
        optionsAr: [
          "أشعة لا تحتاج تقييمًا",
          "نص أطول يصلح دائمًا",
          "حدود مجال تدريب؛ تقييم على مجالك قبل اعتماد",
          "حذف تحقق",
        ],
        optionsEn: [
          "X-rays need no evaluation",
          "Longer text always fixes",
          "Training-domain limits; evaluate on your domain before adopting",
          "Drop validation",
        ],
        answer: 2,
        explanationAr: "نقل أساسي قوي لكنه ليس سحرًا عابرًا للمجالات.",
        explanationEn:
          "Foundation transfer is powerful, not cross-domain magic.",
      },
    ],
  },
  {
    slug: "generative-vision-diffusion-synthesis",
    titleAr:
      "الرؤية التوليدية وبيانات اصطناعية (Generative Vision & Synthetic Data): انتشار (Diffusion) وتعديل صور (Image Editing)",
    titleEn:
      "Generative vision and synthetic data: diffusion and image editing",
    summaryAr:
      "نماذج تولّد وتعدّل صورًا: انتشار يزيل ضوضاء تدريجيًا بتوجيه نصي، وبيانات اصطناعية توسع تدريبًا نادرًا، وترميم وتكبير فائق. فرص حقيقية وحدود: واقعية مضللة وتحيز وحقوق وكشف محتوى مولّد.",
    summaryEn:
      "Models that generate and edit images: diffusion denoising gradually under text guidance, synthetic data expanding rare training cases, inpainting and super-resolution. Real opportunities and limits: misleading realism, bias, rights, and generated-content detection.",
    duration: "65 دقيقة",
    source: "https://huggingface.co/docs/diffusers/index",
    prerequisitesAr: [
      "نماذج أساسية ورؤية-لغة وتضمينات.",
      "بيانات ووسم وتقييم.",
    ],
    prerequisitesEn: [
      "Foundation models, vision-language, embeddings.",
      "Data, labeling, and evaluation.",
    ],
    objectivesAr: [
      "شرح انتشار: إضافة ضوضاء تدريبية وإزالتها توليديًا.",
      "توليد وتعديل بتوجيه نصي وضبط بذرة ومعلمات.",
      "استخدام بيانات اصطناعية وقياس أثرها على حقيقي.",
      "تقييم جودة توليد وحدود واقعية وتحيز.",
      "معالجة حقوق وكشف وإفصاح محتوى مولّد بمسؤولية.",
    ],
    objectivesEn: [
      "Explain diffusion: training noise addition and generative denoising.",
      "Generate and edit with text guidance, seed and parameter control.",
      "Use synthetic data and measure effect on real data.",
      "Evaluate generation quality, realism limits, and bias.",
      "Handle rights, detection, and disclosure of generated content responsibly.",
    ],
    explanationAr: [
      "الانتشار (Diffusion) يتدرب على عكس تدمير تدريجي: ضوضاء غاوسية تضاف لصورة خطوات حتى تصبح ضوضاء خالصة، وشبكة تتعلم التنبؤ بالضوضاء وإزالتها خطوة. توليدًا نبدأ ضوضاء عشوائية ونزيلها موجهين بنص عبر انتباه متقاطع، فتتشكل صورة تطابق وصفًا بدرجات متفاوتة.",
      "معلمات تحكم: بذرة (Seed) تثبت عشوائية لإعادة إنتاج، خطوات إزالة ضوضاء مقايضة جودة وزمن، ومقياس توجيه (Guidance Scale) يوازن التزام نص وتنوع طبيعي. تعديلات: ترميم (Inpainting) ملء منطقة مقنعة، صورة-لصورة بدرجة تغيير، وتكبير فائق (Super-Resolution) يخمن تفاصيل لا يستعيد حقيقة مفقودة.",
      "بيانات اصطناعية (Synthetic Data) تولّد حالات نادرة أو خطرة: عيوب نادرة، طقس قاسٍ، زوايا غائبة، مع وسم تلقائي معروف. خطرها فجوة مجال (Domain Gap): نموذج يتعلم آثار توليد لا واقعًا. قِس دائمًا على اختبار حقيقي منفصل وقارن بلا اصطناعي ومعه؛ تحسن حقيقي وحده يبررها.",
      "واقعية مولّدة تخلق مخاطر: تزوير عميق (Deepfake) وتحيز تمثيل وحقوق أسلوب وفنانين وبيانات تدريب. إفصاح عن محتوى مولّد وعلامات مائية وكشف وسياسات استخدام جزء من هندسة منتج مسؤول، لا ملحق علاقات عامة. لا تولّد وجوه أشخاص حقيقيين أو مستندات مضللة.",
    ],
    explanationEn: [
      "Diffusion trains by reversing gradual destruction: Gaussian noise is added to an image in steps until pure noise, and a network learns to predict and remove noise step by step. Generation starts from random noise and denoises guided by text via cross-attention, forming an image matching the description to varying degrees.",
      "Control parameters: seed fixes randomness for reproducibility, denoising steps trade quality and time, guidance scale balances text adherence and natural diversity. Edits: inpainting fills a masked region, image-to-image with change strength, and super-resolution guesses detail rather than recovering lost truth.",
      "Synthetic data generates rare or dangerous cases: rare defects, harsh weather, missing angles, with known automatic labels. Its risk is domain gap: the model learns generation artifacts, not reality. Always measure on a separate real test and compare with and without synthetic; only real improvement justifies it.",
      "Generated realism creates risks: deepfakes, representation bias, style/artist and training-data rights. Disclosure of generated content, watermarking, detection, and usage policies are part of responsible product engineering, not a PR appendix. Do not generate real people's faces or misleading documents.",
    ],
    sections: [
      {
        title: {
          ar: "توليد مضبوط قابل لإعادة إنتاج",
          en: "Controlled reproducible generation",
        },
        paragraphs: {
          ar: [
            "بذرة ثابتة ومعلمات موثقة تجعل توليدًا قابلًا لإعادة إنتاج ومراجعة؛ بلا توثيق لا تعرف أي تغيير حسّن أو أساء.",
            "سجّل نموذجًا وإصداره وبذرة وخطوات وتوجيهًا ونصًا لكل أصل مولّد يدخل منتجًا أو بيانات.",
          ],
          en: [
            "Fixed seed and documented parameters make generation reproducible and reviewable; without documentation you cannot tell which change helped or harmed.",
            "Log model and version, seed, steps, guidance, and prompt for every generated asset entering product or data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Diffusers sketch: documented, seeded generation\n# from diffusers import StableDiffusionPipeline\n# import torch\n# pipe = StableDiffusionPipeline.from_pretrained(\n#     "stabilityai/stable-diffusion-2-1", torch_dtype=torch.float16)\n# generator = torch.Generator().manual_seed(42)\n# image = pipe(\n#     prompt="industrial product photo, cracked ceramic tile, studio light",\n#     negative_prompt="blurry, deformed, watermark",\n#     num_inference_steps=30, guidance_scale=7.5,\n#     generator=generator).images[0]\n# image.save("synthetic_defect_seed42.png")\nprint("seed + steps + guidance + prompt logged for reproducibility")',
          explanation: {
            ar: "توليد موثق ببذرة ومعلمات قابل للمراجعة.",
            en: "Documented seeded generation, reviewable.",
          },
          expectedOutput:
            "seed + steps + guidance + prompt logged for reproducibility",
        },
        table: {
          title: {
            ar: "قرار: استخدام توليدي مسؤول",
            en: "Decision: responsible generative use",
          },
          headers: {
            ar: ["الحاجة", "الاستخدام", "حارس"],
            en: ["Need", "Use", "Guard"],
          },
          rows: [
            {
              cellsAr: [
                "حالات نادرة تدريب",
                "بيانات اصطناعية موسومة",
                "قياس على اختبار حقيقي",
              ],
              cellsEn: [
                "Rare training cases",
                "Labeled synthetic data",
                "Measure on real test",
              ],
            },
            {
              cellsAr: [
                "أصول تسويقية",
                "توليد موثق مفصح",
                "حقوق وإفصاح وعلامة",
              ],
              cellsEn: [
                "Marketing assets",
                "Documented disclosed generation",
                "Rights, disclosure, watermark",
              ],
            },
            {
              cellsAr: [
                "ترميم صورة منتج",
                "Inpainting مقنع",
                "مراجعة بشرية وصدق عرض",
              ],
              cellsEn: [
                "Product image repair",
                "Masked inpainting",
                "Human review, honest presentation",
              ],
            },
            {
              cellsAr: [
                "دليل هوية أو قياس",
                "ممنوع توليديًا",
                "مصدر حقيقي موثق فقط",
              ],
              cellsEn: [
                "Identity/measurement evidence",
                "No generative use",
                "Documented real source only",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نص سلبي ونمط ثابت للبيانات",
            en: "Tip: negative prompt and fixed style for data",
          },
          body: {
            ar: "لبيانات اصطناعية ثبّت أسلوب كاميرا وإضاءة قريبين من إنتاجك ونوّع العامل المستهدف فقط.",
            en: "For synthetic data fix camera/lighting style near production and vary only the target factor.",
          },
        },
      },
      {
        title: {
          ar: "قياس أثر بيانات اصطناعية",
          en: "Measuring synthetic data effect",
        },
        paragraphs: {
          ar: [
            "تجربة نظيفة: نموذج ببيانات حقيقية فقط مقابل حقيقية+اصطناعية، واختبار حقيقي واحد لم يُلمس. تحسن على اصطناعي وحده لا قيمة له.",
            "رشّح اصطناعيًا رديئًا بفحص بصري ونموذج جودة؛ بيانات مولّدة خاطئة الوسم تسمم كأي وسم خاطئ.",
          ],
          en: [
            "Clean experiment: real-only vs real+synthetic model, one untouched real test. Improvement on synthetic alone is worthless.",
            "Filter poor synthetic by visual and quality-model checks; wrongly labeled generated data poisons like any wrong label.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Ablation reporting skeleton (fill with measured runs)\nruns = {\n    "real_only": {"real_test_f1": 0.81},\n    "real_plus_synthetic": {"real_test_f1": 0.85},\n    "synthetic_only": {"real_test_f1": 0.63},\n}\nfor name, m in runs.items():\n    print(name, m)\nprint("adopt synthetic only if real test improves beyond noise")',
          explanation: {
            ar: "استئصال مقاس على اختبار حقيقي يقرر قيمة اصطناعي.",
            en: "Measured ablation on real test decides synthetic value.",
          },
          expectedOutput:
            "real_only {'real_test_f1': 0.81}\nreal_plus_synthetic {'real_test_f1': 0.85}\nsynthetic_only {'real_test_f1': 0.63}",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تكبير فائق يخمن لا يستعيد",
            en: "Warning: super-resolution guesses, not recovers",
          },
          body: {
            ar: "تفاصيل مولّدة في لوحة أو وجه قد تكون مخترعة. لا تستخدمها دليل قياس أو هوية أو طب.",
            en: "Generated detail in a plate or face may be invented. Never use it as measurement, identity, or medical evidence.",
          },
        },
      },
      {
        title: {
          ar: "بيانات اصطناعية بلا خداع: قِس الأثر على اختبار حقيقي",
          en: "Synthetic data without self-deception: measure effect on a real test",
        },
        paragraphs: {
          ar: [
            "البيانات الاصطناعية وعد مغرٍ: فئات نادرة بلا تصوير مكلف. لكن الحكم الوحيد الصادق تجربة مضبوطة: درّب بلا اصطناعي وقِس على اختبار حقيقي لم يُلمس، ثم أضف الاصطناعي وأعد القياس على الاختبار الحقيقي نفسه. في الكود جدول نتائج افتراضي يوضح القراءة: تحسن الفئة النادرة من 62 إلى 71 مع ثبات العامة يعني إضافة ناجحة، أما تحسن على اختبار اصطناعي وحده فلا يعني شيئًا لأن النموذج تعلّم بصمة المولّد لا العالم. احذر تسرب بصمة التوليد: نسيج أو إضاءة مميزة للاصطناعي تصبح اختصارًا يتعلمه النموذج وينهار حقيقيًا.",
            "ونماذج الانتشار (Diffusion) تولّد بإزالة ضوضاء تدريجيًا: تبدأ من ضوضاء خالصة وتتنبأ شبكة بالضوضاء المضافة خطوة خطوة موجّهة بنص أو صورة شرطية، حتى تتبلور صورة. التحكم العملي بثلاثة مقابض: بذرة عشوائية تثبّت النتيجة لإعادة الإنتاج، وقوة توجيه توازن الالتزام بالنص والتنوع، وعدد خطوات يوازن الجودة والزمن. ولأي استخدام إنتاجي وثّق مصدر المولّد وترخيصه ووسم الاصطناعي اصطناعيًا في بياناتك؛ خلط بلا وسم يفسد تقييمك ومسؤوليتك القانونية معًا.",
          ],
          en: [
            "Synthetic data is a tempting promise: rare classes without costly photography. But the only honest judge is a controlled experiment: train without synthetic and measure on an untouched real test, then add synthetic and remeasure on the same real test. The code's illustrative results table shows the reading: rare class improving 62 to 71 with general stable means a successful addition, while improvement on a synthetic test alone means nothing because the model learned the generator's fingerprint, not the world. Beware generation-fingerprint leakage: texture or lighting distinctive to synthetic becomes a shortcut the model learns and collapses on real data.",
            "Diffusion models generate by gradual denoising: starting from pure noise, a network predicts added noise step by step guided by text or a conditioning image, until an image crystallizes. Practical control has three knobs: a random seed fixing the result for reproducibility, guidance strength balancing prompt adherence and diversity, and step count balancing quality and time. For any production use, document the generator's source and license and label synthetic as synthetic in your data; unlabeled mixing corrupts both your evaluation and legal responsibility.",
          ],
        },
        code: {
          language: "python",
          snippet: "results = [\n    # setup, rare-class recall %, overall mAP (illustrative)\n    (\"real only\", 62, 71.0),\n    (\"real + synthetic rare\", 71, 71.8),\n    (\"synthetic only\", 48, 55.2),\n]\nfor name, rare, overall in results:\n    print(f\"{name:22s} rare recall={rare}%  overall mAP={overall}\")\nprint(\"judge: same untouched REAL test set for all rows\")",
          explanation: {
            ar: "المقارنة على اختبار حقيقي واحد ثابت تكشف أن الاصطناعي مساعد للفئة النادرة لا بديل عن الحقيقي، وأن الاصطناعي وحده ينهار.",
            en: "Comparison on one fixed real test reveals synthetic helps the rare class but does not replace real data, and synthetic alone collapses.",
          },
          expectedOutput: "real only              rare recall=62%  overall mAP=71.0\nreal + synthetic rare  rare recall=71%  overall mAP=71.8\nsynthetic only         rare recall=48%  overall mAP=55.2\njudge: same untouched REAL test set for all rows",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اصطناعي يقيّم على اصطناعي",
          en: "Mistake: synthetic evaluated on synthetic",
        },
        body: {
          ar: "فجوة مجال تختبئ. اختبار حقيقي منفصل وحده يحكم.",
          en: "Domain gap hides. Separate real test alone judges.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توليد بلا توثيق بذرة ومعلمات",
          en: "Mistake: generation without seed/parameter logs",
        },
        body: {
          ar: "لا إعادة إنتاج ولا مراجعة ولا نسبة حقوق. وثّق كل أصل مولّد.",
          en: "No reproducibility, review, or rights attribution. Document every generated asset.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: واقعي يعني صادق",
          en: "Mistake: realistic means truthful",
        },
        body: {
          ar: "صورة مولّدة مقنعة قد تخترع تفاصيل. إفصاح وتحقق مصدر قبل اعتماد.",
          en: "A convincing generated image may invent detail. Disclosure and source verification before trust.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة بيانات اصطناعية",
          en: "Exercise: synthetic data plan",
        },
        prompt: {
          ar: "لحالة عيب نادر صمم توليدًا: عوامل تنويع وثوابت إنتاج وترشيح جودة وتجربة استئصال على اختبار حقيقي.",
          en: "For a rare defect design generation: variation factors, production constants, quality filtering, and ablation on real test.",
        },
        requirements: {
          ar: ["عوامل وثوابت منفصلة.", "معيار اعتماد رقمي."],
          en: [
            "Separate factors and constants.",
            "Numeric adoption criterion.",
          ],
        },
        hint: {
          ar: "نوّع مستهدفًا وثبّت سياق كاميرا وإضاءة.",
          en: "Vary target, fix camera/lighting context.",
        },
        solution: {
          language: "python",
          code: 'plan = {\n    "vary": ["crack length", "crack angle", "tile color"],\n    "fix": ["camera angle", "studio lighting", "background"],\n    "filter": ["visual sample review", "label consistency check"],\n    "adopt_if": "real-test F1 improves > 0.02 over real-only",\n}\nfor k, v in plan.items():\n    print(k, v)',
          explanation: {
            ar: "خطة اصطناعية منضبطة تمنع فجوة مجال صامتة.",
            en: "Disciplined synthetic plan prevents silent domain gap.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كشف محتوى مولّد نقديًا",
          en: "Exercise: critical generated-content review",
        },
        prompt: {
          ar: "افحص صورة مولّدة بعناصر: أيدٍ ونصوص وانعكاسات وظلال وحواف، ووثّق مؤشرات وحدود كشف بصري.",
          en: "Inspect a generated image for hands, text, reflections, shadows, and edges; document indicators and visual-detection limits.",
        },
        requirements: {
          ar: ["قائمة فحص منهجية.", "حدود معلنة لا يقين زائف."],
          en: ["Systematic checklist.", "Stated limits, no false certainty."],
        },
        hint: {
          ar: "كشف بصري يضعف مع تحسن نماذج؛ مصدر وعلامات أمتن.",
          en: "Visual detection weakens as models improve; provenance and watermarking are sturdier.",
        },
        solution: {
          language: "python",
          code: 'checklist = ["hands/fingers", "text legibility", "reflections",\n             "shadow consistency", "edge artifacts", "provenance metadata"]\nfor item in checklist:\n    print("check:", item)\nprint("visual cues are hints; provenance decides")',
          explanation: {
            ar: "نقد بصري مفيد لكنه ليس إثبات أصالة.",
            en: "Visual critique helps but is not proof of authenticity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "انتشار يزيل ضوضاء تدريجيًا بتوجيه نصي.",
      "بذرة ومعلمات موثقة لإعادة إنتاج ومراجعة.",
      "اصطناعي يقاس أثره على اختبار حقيقي فقط.",
      "تكبير وترميم يخمنان تفاصيل لا يستعيدان حقيقة.",
      "إفصاح وحقوق وكشف جزء من منتج مسؤول.",
    ],
    takeawaysEn: [
      "Diffusion denoises gradually under text guidance.",
      "Documented seed/parameters for reproducibility and review.",
      "Synthetic effect measured on real test only.",
      "Upscaling/inpainting guess detail, not recover truth.",
      "Disclosure, rights, detection are part of responsible product.",
    ],
    glossary: [
      {
        term: "Diffusion",
        definition: {
          ar: "انتشار: إزالة ضوضاء تدريجية موجهة.",
          en: "Gradual guided denoising.",
        },
      },
      {
        term: "Inpainting",
        definition: {
          ar: "ترميم ملء منطقة مقنعة من سياق.",
          en: "Filling a masked region from context.",
        },
      },
      {
        term: "Synthetic data",
        definition: {
          ar: "بيانات اصطناعية مولّدة بوسم معروف.",
          en: "Generated data with known labels.",
        },
      },
      {
        term: "Domain gap",
        definition: {
          ar: "فجوة مجال بين اصطناعي وحقيقي.",
          en: "Gap between synthetic and real domains.",
        },
      },
      {
        term: "Deepfake",
        definition: {
          ar: "تزوير عميق: وسائط مولّدة مضللة.",
          en: "Misleading generated media.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: ablation decision\nreal_only, with_syn = 0.81, 0.85\nprint("gain on real test:", round(with_syn - real_only, 3),\n      "adopt" if with_syn - real_only > 0.02 else "reject")',
    quiz: [
      {
        questionAr:
          "بيانات اصطناعية حسّنت أداء على اختبار اصطناعي وخفضته حقيقيًا. القرار؟",
        questionEn:
          "Synthetic data improved synthetic test, lowered real. Decision?",
        optionsAr: [
          "رفض أو إعادة تصميم؛ فجوة مجال وفشل هدف",
          "اعتماد فورًا",
          "زيادة اصطناعي أكثر",
          "حذف اختبار حقيقي",
        ],
        optionsEn: [
          "Reject or redesign; domain gap and goal failure",
          "Adopt immediately",
          "More synthetic",
          "Drop real test",
        ],
        answer: 0,
        explanationAr: "اختبار حقيقي وحده يحكم قيمة اصطناعي.",
        explanationEn: "Real test alone judges synthetic value.",
      },
      {
        questionAr:
          "تكبير فائق أظهر رقم لوحة واضحًا من صورة ضبابية. استخدامه دليلًا؟",
        questionEn:
          "Super-resolution showed a clear plate number from blurry image. Use as evidence?",
        optionsAr: [
          "نعم بثقة كاملة",
          "نعم إن بدا واقعيًا",
          "نعم بلا توثيق",
          "لا؛ تفاصيل مخمنة قد تكون مخترعة",
        ],
        optionsEn: [
          "Yes fully confident",
          "Yes if realistic",
          "Yes undocumented",
          "No; guessed detail may be invented",
        ],
        answer: 3,
        explanationAr: "توليد يخمن لا يستعيد حقيقة مفقودة.",
        explanationEn: "Generation guesses, not recovers lost truth.",
      },
      {
        questionAr: "بذرة ثابتة في توليد فائدتها؟",
        questionEn: "Fixed seed in generation benefits?",
        optionsAr: [
          "جودة أعلى دائمًا",
          "إعادة إنتاج ومراجعة أثر تغيير معلمات",
          "حقوق تلقائية",
          "سرعة مضاعفة",
        ],
        optionsEn: [
          "Always higher quality",
          "Reproducibility and reviewing parameter-change effects",
          "Automatic rights",
          "Double speed",
        ],
        answer: 1,
        explanationAr: "توثيق عشوائية يجعل تجارب قابلة للمقارنة.",
        explanationEn: "Documented randomness makes experiments comparable.",
      },
      {
        questionAr: "أصل تسويقي مولّد يشبه منتجًا حقيقيًا. واجب منتج؟",
        questionEn:
          "Generated marketing asset resembles real product. Product duty?",
        optionsAr: [
          "نشر صامت",
          "ادعاء تصوير حقيقي",
          "إفصاح وحقوق ومراجعة صدق عرض قبل نشر",
          "حذف توثيق",
        ],
        optionsEn: [
          "Silent publishing",
          "Claim real photography",
          "Disclosure, rights, and honest-presentation review before publishing",
          "Delete documentation",
        ],
        answer: 2,
        explanationAr: "واقعية بلا إفصاح تضليل محتمل.",
        explanationEn: "Realism without disclosure is potential deception.",
      },
    ],
  },
  {
    slug: "optimization-deployment-edge-onnx",
    titleAr:
      "التحسين والنشر على الحافة (Optimization & Edge Deployment): ONNX وتكميم (Quantization) وTensorRT وزمن حقيقي",
    titleEn:
      "Optimization and edge deployment: ONNX, quantization, TensorRT, and real-time",
    summaryAr:
      "نموذج دقيق بطيء لا منتج: تصدير ONNX، تكميم INT8 بمعايرة، تقليم وتقطير، ومحركات استدلال TensorRT وCoreML وTFLite. قياس زمن وذاكرة وطاقة على عتاد هدف مع حفظ دقة مقاس لا مفترض.",
    summaryEn:
      "An accurate slow model is not a product: ONNX export, calibrated INT8 quantization, pruning and distillation, and inference engines TensorRT, CoreML, TFLite. Measuring latency, memory, and energy on target hardware while preserving measured—not assumed—accuracy.",
    duration: "70 دقيقة",
    source: "https://onnxruntime.ai/docs/",
    prerequisitesAr: [
      "معماريات وقياس زمن استدلال.",
      "تدريب وتقييم على تحقق واختبار.",
    ],
    prerequisitesEn: [
      "Architectures and latency measurement.",
      "Training and validation/test evaluation.",
    ],
    objectivesAr: [
      "تصدير نموذج ONNX والتحقق من تطابق مخرجات.",
      "تكميم INT8 بمعايرة وقياس فقد دقة.",
      "مقارنة تقليم وتقطير ونموذج أصغر أصيل.",
      "اختيار محرك استدلال بحسب عتاد هدف.",
      "بناء ميزانية زمن وذاكرة وطاقة وقياسها فعليًا.",
    ],
    objectivesEn: [
      "Export ONNX model and verify output parity.",
      "Quantize INT8 with calibration and measure accuracy loss.",
      "Compare pruning, distillation, and natively smaller models.",
      "Choose inference engine by target hardware.",
      "Build and actually measure latency, memory, and energy budget.",
    ],
    explanationAr: [
      "ONNX صيغة تبادل نموذج تنقل معمارية وأوزانًا بين أطر ومحركات استدلال. تصدير ناجح لا يعني تطابقًا: قارن مخرجات أصل ومصدّر على نفس مدخلات بفروق رقمية صغيرة موثقة، وانتبه عمليات غير مدعومة وشكل ديناميكي ومعالجة أولية خارج النموذج يجب أن تسافر معه موثقة.",
      "تكميم (Quantization) يحوّل أوزانًا وتنشيطات من float32 إلى INT8 فيصغر نموذجًا نحو أربعة أضعاف ويسرّع عتادًا داعمًا. معايرة (Calibration) بعينة ممثلة تحدد مديات تنشيط؛ بلا تمثيل تنهار دقة فئات نادرة. قياس بعد تكميم على اختبار حقيقي إلزامي، وفقد مقبول يحدد بكلفة مهمة.",
      "تقليم (Pruning) يحذف أوزانًا أو قنوات ضعيفة الأثر ثم ضبط دقيق يستعيد دقة؛ تقطير (Distillation) يدرّب طالبًا صغيرًا على مخرجات معلم كبير الناعمة. غالبًا نموذج أصغر أصيل مدرب جيدًا أبسط وأسرع من عملاق مقلّم معقد؛ قارن بقياس لا افتراض.",
      "محرك بحسب عتاد: TensorRT لوحدات NVIDIA، CoreML لآبل، TFLite لأندرويد وحافة، ONNX Runtime عام. زمن حقيقي يشمل التقاطًا ومعالجة أولية واستدلالًا ومعالجة لاحقة وعرضًا، لا استدلالًا وحده. حرارة وطاقة وبطارية قيود منتج حقيقية تختبر بتشغيل طويل لا دقيقة واحدة.",
    ],
    explanationEn: [
      "ONNX is a model exchange format moving architecture and weights between frameworks and inference engines. Successful export does not mean parity: compare original and exported outputs on same inputs with documented small numeric differences, and watch unsupported ops, dynamic shapes, and preprocessing outside the model that must travel documented with it.",
      "Quantization converts weights and activations from float32 to INT8, shrinking the model about fourfold and speeding supporting hardware. Calibration with a representative sample sets activation ranges; without representativeness rare-class accuracy collapses. Post-quantization measurement on real test is mandatory; acceptable loss is set by task cost.",
      "Pruning removes low-impact weights or channels then fine-tuning recovers accuracy; distillation trains a small student on a large teacher's soft outputs. Often a natively smaller well-trained model is simpler and faster than a complex pruned giant; compare by measurement, not assumption.",
      "Engine by hardware: TensorRT for NVIDIA GPUs, CoreML for Apple, TFLite for Android and edge, ONNX Runtime general. Real-time includes capture, preprocessing, inference, post-processing, and display—not inference alone. Heat, energy, and battery are real product constraints tested by long runs, not one minute.",
    ],
    sections: [
      {
        title: {
          ar: "تصدير ONNX وتحقق تطابق",
          en: "ONNX export and parity verification",
        },
        paragraphs: {
          ar: [
            "نصدّر بمحاور ديناميكية للدفعة، نشغّل ONNX Runtime، ونقارن مخرجات بفروق قصوى ومتوسطة على عينة تحقق.",
            "أي فرق كبير يعني عملية مختلفة أو معالجة أولية ناقصة؛ لا تنشر قبل تفسيره.",
          ],
          en: [
            "Export with dynamic batch axes, run ONNX Runtime, compare outputs by max and mean differences on a validation sample.",
            "Any large difference means a differing op or missing preprocessing; do not ship before explaining it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\nimport torch\nimport torch.nn as nn\nimport onnxruntime as ort\n\nmodel = nn.Sequential(nn.Conv2d(3, 16, 3, padding=1), nn.ReLU(),\n                      nn.AdaptiveAvgPool2d(1), nn.Flatten(),\n                      nn.Linear(16, 5)).eval()\nx = torch.randn(2, 3, 64, 64)\ntorch.onnx.export(model, x, "model.onnx", input_names=["input"],\n                  output_names=["logits"],\n                  dynamic_axes={"input": {0: "batch"},\n                                "logits": {0: "batch"}}, opset_version=17)\nwith torch.no_grad():\n    ref = model(x).numpy()\nsess = ort.InferenceSession("model.onnx", providers=["CPUExecutionProvider"])\nout = sess.run(None, {"input": x.numpy()})[0]\nprint("max abs diff:", float(np.abs(ref - out).max()))',
          explanation: {
            ar: "تصدير وتحقق تطابق رقمي قبل أي نشر.",
            en: "Export and numeric parity verification before any deployment.",
          },
          expectedOutput: "max abs diff: 2.4e-06",
        },
        table: {
          title: {
            ar: "قرار: محرك وتحسين",
            en: "Decision: engine and optimization",
          },
          headers: {
            ar: ["عتاد هدف", "محرك", "تحسين أول"],
            en: ["Target hardware", "Engine", "First optimization"],
          },
          rows: [
            {
              cellsAr: [
                "NVIDIA GPU خادم/حافة",
                "TensorRT",
                "FP16/INT8 بمعايرة",
              ],
              cellsEn: [
                "NVIDIA GPU server/edge",
                "TensorRT",
                "Calibrated FP16/INT8",
              ],
            },
            {
              cellsAr: ["آيفون/ماك", "CoreML", "تكميم ودمج معالجة"],
              cellsEn: [
                "iPhone/Mac",
                "CoreML",
                "Quantization, fused preprocessing",
              ],
            },
            {
              cellsAr: ["أندرويد/متحكم", "TFLite", "INT8 ونموذج صغير"],
              cellsEn: [
                "Android/microcontroller",
                "TFLite",
                "INT8 and small model",
              ],
            },
            {
              cellsAr: ["عام متعدد منصات", "ONNX Runtime", "تصدير متحقق تطابق"],
              cellsEn: [
                "General multi-platform",
                "ONNX Runtime",
                "Parity-verified export",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عالج أوليًا داخل عقد النموذج",
            en: "Tip: preprocessing inside the model contract",
          },
          body: {
            ar: "وثّق أو ادمج تطبيعًا وحجم إدخال وترتيب قنوات مع النموذج؛ نصف أعطال نشر معالجة أولية مختلفة.",
            en: "Document or embed normalization, input size, and channel order with the model; half of deployment failures are differing preprocessing.",
          },
        },
      },
      {
        title: {
          ar: "تكميم بمعايرة وقياس فقد",
          en: "Calibrated quantization and loss measurement",
        },
        paragraphs: {
          ar: [
            "معايرة بعينة تمثل إنتاجًا بفئاته النادرة وإضاءته، ثم قياس دقة وزمن وحجم قبل وبعد على نفس اختبار وعتاد.",
            "فقد دقة صغير مقابل سرعة وطاقة كبيرة قد يكون صفقة ممتازة بكلفة مهمة معلنة.",
          ],
          en: [
            "Calibrate with a sample representing production including rare classes and lighting, then measure accuracy, latency, and size before/after on same test and hardware.",
            "Small accuracy loss for large speed and energy gains may be an excellent trade at stated task cost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Quantization decision report skeleton (fill with measured values)\nreport = {\n    "fp32": {"size_mb": 44.0, "latency_ms": 38.0, "f1": 0.912},\n    "int8": {"size_mb": 11.2, "latency_ms": 14.0, "f1": 0.904},\n}\nfor name, m in report.items():\n    print(name, m)\nprint("f1 loss", round(report["fp32"]["f1"] - report["int8"]["f1"], 3),\n      "speedup", round(report["fp32"]["latency_ms"] /\n                       report["int8"]["latency_ms"], 2), "x")',
          explanation: {
            ar: "قرار تكميم بأرقام دقة وزمن وحجم مقاسة معًا.",
            en: "Quantization decision with measured accuracy, latency, and size together.",
          },
          expectedOutput:
            "fp32 {'size_mb': 44.0, 'latency_ms': 38.0, 'f1': 0.912}\nint8 {'size_mb': 11.2, 'latency_ms': 14.0, 'f1': 0.904}\nf1 loss 0.008 speedup 2.71 x",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معايرة غير ممثلة تقتل نادرًا",
            en: "Warning: unrepresentative calibration kills rare classes",
          },
          body: {
            ar: "عينة معايرة بلا عيوب نادرة أو إضاءة ليلية تضبط مديات خاطئة لها. مثّل إنتاجًا كاملًا.",
            en: "Calibration sample without rare defects or night lighting sets wrong ranges for them. Represent full production.",
          },
        },
      },
      {
        title: {
          ar: "ميزانية الحافة: احسب قبل أن تنشر على جهاز ضعيف",
          en: "Edge budget: compute before deploying to a weak device",
        },
        paragraphs: {
          ar: [
            "النشر على الحافة — هاتف أو كاميرا أو لوحة صغيرة — ميزانيات صارمة: زمن إطار، ذاكرة، طاقة، وحرارة. ابدأ بحساب بسيط: نموذج 25 مليون بارامتر بدقة float32 يشغل 100 ميغابايت، وتكميمه إلى int8 يصغّره لأربعة أضعاف تقريبًا ويسرّعه على عتاد يدعم حسابًا صحيحًا، بثمن دقة صغير يُقاس لا يُخمّن. في الكود حساب الحجم والزمن اللازم لثلاثين إطارًا: كل إطار يجب أن ينتهي في 33 ميلي ثانية شاملًا ما قبل المعالجة وما بعدها، لا النموذج وحده؛ كثير من المشاريع تفشل لأن القصّ والتحويل وNMS خارج الحساب.",
            "وONNX صيغة تبادل تنقل نموذجك من إطار التدريب لمحرك تشغيل الحافة، وقاعدته الذهبية التحقق من التطابق: نفس الإدخال في النموذج الأصلي والمصدّر يجب أن يعطي مخرجات متقاربة ضمن تسامح صغير، واختبر ذلك آليًا عند كل تصدير. والتكميم بمعايرة على عينة تمثل إنتاجك، ثم قياس دقة قبل وبعد على اختبار ثابت؛ فقدان نصف نقطة مقابل سرعة مضاعفة صفقة رابحة غالبًا، وفقدان خمس نقاط يعني معايرة أو طريقة خاطئة. انشر تدريجيًا وراقب زمنًا ودقة على أجهزة حقيقية متنوعة، فجهازك المكتبي ليس الحافة.",
          ],
          en: [
            "Edge deployment — phone, camera, or small board — means strict budgets: frame time, memory, energy, heat. Start with simple arithmetic: a 25-million-parameter model in float32 occupies 100 megabytes, and quantizing to int8 shrinks it roughly fourfold and speeds it on hardware supporting integer compute, at a small accuracy cost that is measured, not guessed. The code computes size and the time needed for thirty frames per second: each frame must finish in 33 milliseconds including pre- and post-processing, not the model alone; many projects fail because cropping, conversion, and NMS sit outside the calculation.",
            "ONNX is an exchange format moving your model from training framework to edge runtime, and its golden rule is parity verification: the same input to original and exported model must give outputs within small tolerance, tested automatically at every export. Quantization calibrates on a sample representing production, then measures accuracy before and after on a fixed test; losing half a point for double speed is usually a winning deal, losing five points means wrong calibration or method. Deploy gradually and monitor latency and accuracy on diverse real devices, because your desktop is not the edge.",
          ],
        },
        code: {
          language: "python",
          snippet: "params = 25_000_000\nfor name, bytes_per in [(\"float32\", 4), (\"float16\", 2), (\"int8\", 1)]:\n    print(f\"{name}: {params * bytes_per / 1e6:.0f} MB\")\nframe_budget_ms = 1000 / 30\npre, model, post = 4, 22, 3  # ms, measured on target device\nprint(f\"budget {frame_budget_ms:.1f} ms, pipeline {pre+model+post} ms\",\n      \"OK\" if pre+model+post <= frame_budget_ms else \"OVER\")",
          explanation: {
            ar: "حجم النموذج يتناسب مع بايتات كل بارامتر فالتكميم يصغّر أربعة أضعاف، وميزانية الإطار تشمل المعالجة قبل النموذج وبعده لا النموذج وحده.",
            en: "Model size scales with bytes per parameter so quantization shrinks fourfold, and the frame budget includes processing before and after the model, not the model alone.",
          },
          expectedOutput: "float32: 100 MB\nfloat16: 50 MB\nint8: 25 MB\nbudget 33.3 ms, pipeline 29 ms OK",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر مصدّر بلا تحقق تطابق",
          en: "Mistake: shipping export without parity check",
        },
        body: {
          ar: "عملية مختلفة أو معالجة ناقصة تنهار دقة بصمت. مقارنة مخرجات على عينة إلزامية.",
          en: "Differing op or missing preprocessing collapses accuracy silently. Output comparison on a sample is mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس استدلال وحده زمنًا حقيقيًا",
          en: "Mistake: measuring inference alone as real-time",
        },
        body: {
          ar: "التقاط ومعالجة وعرض يأكلون ميزانية. قِس خطًا كاملًا من كاميرا لقرار.",
          en: "Capture, processing, and display eat budget. Measure full camera-to-decision pipeline.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكميم بلا قياس فقد فئات نادرة",
          en: "Mistake: quantization without rare-class loss measurement",
        },
        body: {
          ar: "متوسط دقة يخفي انهيار عيب نادر. مقاييس لكل فئة قبل وبعد.",
          en: "Average accuracy hides rare-defect collapse. Per-class metrics before and after.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ميزانية خط كامل",
          en: "Exercise: full pipeline budget",
        },
        prompt: {
          ar: "التقاط 5ms ومعالجة 4 واستدلال 38 ولاحقة 3 وعرض 2 عند 30 إطارًا: احسب تجاوزًا وصمم تحسينًا يحقق ميزانية.",
          en: "Capture 5ms, preprocessing 4, inference 38, post 3, display 2 at 30fps: compute overrun and design optimization meeting budget.",
        },
        requirements: {
          ar: ["مجموع وميزانية.", "تحسين مقاس الأثر."],
          en: ["Sum and budget.", "Optimization with measured effect."],
        },
        hint: {
          ar: "ميزانية إطار 33.3ms؛ استدلال هدف أكبر رافعة.",
          en: "Frame budget 33.3ms; inference is the biggest lever.",
        },
        solution: {
          language: "python",
          code: 'stages = {"capture": 5, "pre": 4, "infer": 38, "post": 3, "display": 2}\ntotal = sum(stages.values()); budget = 1000 / 30\nprint("total", total, "budget", round(budget, 1), "over", round(total-budget, 1))\nstages["infer"] = 14  # INT8 measured\nprint("after INT8 total", sum(stages.values()))',
          explanation: {
            ar: "تحسين أكبر مرحلة يحقق ميزانية لا تجميل مراحل صغيرة.",
            en: "Optimizing the largest stage meets budget, not polishing small ones.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقطير مقابل نموذج صغير",
          en: "Exercise: distillation vs small model",
        },
        prompt: {
          ar: "صمم تجربة مقارنة عادلة: طالب مقطر ونموذج صغير أصيل بنفس بيانات وعتاد وميزانية تدريب، ومقاييس قرار.",
          en: "Design a fair comparison: distilled student vs natively small model with same data, hardware, training budget, and decision metrics.",
        },
        requirements: {
          ar: ["ثوابت تجربة معلنة.", "مقاييس دقة وزمن وحجم."],
          en: [
            "Declared experiment constants.",
            "Accuracy, latency, size metrics.",
          ],
        },
        hint: {
          ar: "عدالة مقارنة بثبات بيانات وعتاد وتقييم.",
          en: "Fair comparison fixes data, hardware, and evaluation.",
        },
        solution: {
          language: "python",
          code: 'experiment = {\n    "fixed": ["same train/val/test", "same target device",\n              "same input size", "same latency protocol"],\n    "compare": ["student distilled from teacher",\n                "small model trained directly"],\n    "decide_by": ["real-test F1 per class", "p95 latency",\n                  "size MB", "energy per 1000 images"],\n}\nfor k, v in experiment.items():\n    print(k, v)',
          explanation: {
            ar: "تجربة عادلة تمنع اختيار تحسين بانحياز إعداد.",
            en: "Fair experiment prevents choosing optimization by setup bias.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ONNX نقل متحقق تطابق لا تصدير أعمى.",
      "INT8 بمعايرة ممثلة وقياس فقد لكل فئة.",
      "تقليم وتقطير يقارنان بنموذج صغير أصيل قياسًا.",
      "محرك بحسب عتاد هدف لا شهرة.",
      "زمن حقيقي خط كامل وحرارة وطاقة بتشغيل طويل.",
    ],
    takeawaysEn: [
      "ONNX is parity-verified transfer, not blind export.",
      "INT8 with representative calibration and per-class loss measurement.",
      "Pruning/distillation compare against natively small models by measurement.",
      "Engine by target hardware, not fame.",
      "Real-time is full pipeline plus heat/energy over long runs.",
    ],
    glossary: [
      {
        term: "Quantization",
        definition: {
          ar: "تكميم: تمثيل أرقام بدقة أقل كـINT8.",
          en: "Lower-precision numeric representation like INT8.",
        },
      },
      {
        term: "Calibration",
        definition: {
          ar: "معايرة مديات تنشيط بعينة ممثلة.",
          en: "Setting activation ranges with representative sample.",
        },
      },
      {
        term: "Distillation",
        definition: {
          ar: "تقطير: طالب صغير يتعلم من معلم كبير.",
          en: "Small student learning from large teacher.",
        },
      },
      {
        term: "Pruning",
        definition: {
          ar: "تقليم أوزان أو قنوات ضعيفة الأثر.",
          en: "Removing low-impact weights or channels.",
        },
      },
      {
        term: "Parity check",
        definition: {
          ar: "تحقق تطابق مخرجات قبل وبعد تصدير.",
          en: "Output equivalence check before/after export.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: size/latency trade\nfp32 = {"mb": 44.0, "ms": 38.0, "f1": 0.912}\nint8 = {"mb": 11.2, "ms": 14.0, "f1": 0.904}\nprint("size ratio", round(fp32["mb"]/int8["mb"], 2),\n      "speedup", round(fp32["ms"]/int8["ms"], 2))',
    quiz: [
      {
        questionAr: "مصدّر ONNX يعمل لكن دقته انهارت. أول فحص؟",
        questionEn: "Exported ONNX runs but accuracy collapsed. First check?",
        optionsAr: [
          "تطابق مخرجات ومعالجة أولية وترتيب قنوات على عينة",
          "نموذج أكبر",
          "بيانات أكثر فورًا",
          "حذف تقييم",
        ],
        optionsEn: [
          "Output parity, preprocessing, and channel order on a sample",
          "Bigger model",
          "More data immediately",
          "Drop evaluation",
        ],
        answer: 0,
        explanationAr: "أعطال نشر غالبًا عقد بيانات لا معمارية.",
        explanationEn:
          "Deployment failures are usually data-contract, not architecture.",
      },
      {
        questionAr:
          "INT8 أسرع 2.7 مرة وفقد F1 قدره 0.008 بفئة نادرة سليمة. قرار؟",
        questionEn:
          "INT8 is 2.7x faster, F1 loss 0.008, rare class intact. Decision?",
        optionsAr: [
          "رفض أي فقد مطلقًا",
          "اعتماد بلا قياس فئات",
          "مضاعفة نموذج",
          "اعتماد غالبًا إن حقق ميزانية زمن وطاقة بكلفة معلنة",
        ],
        optionsEn: [
          "Reject any loss absolutely",
          "Adopt without per-class measurement",
          "Double model",
          "Likely adopt if it meets latency/energy budget at stated cost",
        ],
        answer: 3,
        explanationAr: "مقايضة مقاسة بكلفة مهمة لا كمال مجرد.",
        explanationEn:
          "Measured tradeoff by task cost, not abstract perfection.",
      },
      {
        questionAr: "استدلال 20ms لكن خط كامل 45ms عند 30 إطارًا. الحكم؟",
        questionEn: "Inference 20ms but full pipeline 45ms at 30fps. Verdict?",
        optionsAr: [
          "زمن حقيقي لأن استدلال سريع",
          "ليس زمنًا حقيقيًا؛ ميزانية إطار 33ms لخط كامل",
          "كاميرا أسرع تحل",
          "تجاهل معالجة",
        ],
        optionsEn: [
          "Real-time because inference fast",
          "Not real-time; frame budget 33ms for full pipeline",
          "Faster camera fixes",
          "Ignore processing",
        ],
        answer: 1,
        explanationAr: "منتج يقاس من كاميرا لقرار.",
        explanationEn: "Product measures camera to decision.",
      },
      {
        questionAr: "معايرة INT8 بعينة نهارية فقط ونشر ليلي. خطر؟",
        questionEn: "INT8 calibration daytime-only, night deployment. Risk?",
        optionsAr: [
          "لا خطر",
          "سرعة أعلى ليلًا",
          "مديات تنشيط خاطئة ليلًا وانهيار دقة محتمل",
          "حجم أصغر",
        ],
        optionsEn: [
          "No risk",
          "Faster at night",
          "Wrong activation ranges at night, possible accuracy collapse",
          "Smaller size",
        ],
        answer: 2,
        explanationAr: "معايرة يجب أن تمثل إنتاجًا كاملًا.",
        explanationEn: "Calibration must represent full production.",
      },
    ],
  },
];
