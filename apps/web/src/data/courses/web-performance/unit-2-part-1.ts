import type { CourseLesson } from "@/data/course-types";

export const webPerformanceUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "bundle-analysis-code-splitting",
    titleAr:
      "تحليل الحزمة وتقسيم الكود (Bundle Analysis & Code Splitting): ما يُنزَّل ولماذا",
    titleEn: "Bundle analysis and code splitting: what downloads and why",
    summaryAr:
      "حزمة JavaScript (Bundle) ملف أو ملفات يجمعها نظام البناء من كودك ومكتباتك؛ كل بايت فيها يُنزَّل ويُحلَّل ويُنفَّذ على جهاز المستخدم قبل التفاعل. نحلل الحزمة بأدوات بصرية لنرى أكبر المساهمين، ونقسم الكود (Code Splitting) حسب المسار والمكون حتى لا تنزّل صفحة المنتج كود لوحة الإدارة، ونوازن بين تقسيم مفيد وتفتيت يضاعف الطلبات.",
    summaryEn:
      "A JavaScript bundle is the file or files your build system assembles from your code and libraries; every byte downloads, parses, and executes on the user's device before interaction. We analyze the bundle with visual tools to see the largest contributors, split code by route and component so the product page does not download admin-panel code, and balance useful splitting against fragmentation that multiplies requests.",
    duration: "100 دقيقة",
    source:
      "https://web.dev/articles/reduce-javascript-payloads-with-code-splitting",
    prerequisitesAr: [
      "وحدة القياس: LCP وINP وTBT والمسار الحرج.",
      "JavaScript ووحدات import من كورسها، وفكرة نظام بناء مثل Vite أو webpack.",
    ],
    prerequisitesEn: [
      "Measurement unit: LCP, INP, TBT, and the critical path.",
      "JavaScript and import modules from its course, and the idea of a build system like Vite or webpack.",
    ],
    objectivesAr: [
      "تحليل حزمة بأداة بصرية وتسمية أكبر مساهميها كودًا ومكتبات.",
      "التمييز بين حجم الحزمة الخام والمضغوط وزمن تحليلها وتنفيذها.",
      "تقسيم الكود حسب المسار بحيث تُنزَّل كل صفحة حاجتها فقط.",
      "تقسيم مكونات ثقيلة عند الطلب باستيراد ديناميكي مع حالة تحميل.",
      "موازنة التقسيم: حدود التفتيت وطلبات الشلال والكاش المشترك.",
    ],
    objectivesEn: [
      "Analyze a bundle with a visual tool and name its largest contributors, code and libraries.",
      "Distinguish raw bundle size, compressed size, and its parse and execution time.",
      "Split code by route so each page downloads only what it needs.",
      "Split heavy components on demand with dynamic import and a loading state.",
      "Balance splitting: fragmentation limits, request waterfalls, and shared cache.",
    ],
    explanationAr: [
      "نظام البناء يجمع وحدات كودك ومكتباتك في حزم؛ المتصفح ينزّلها مضغوطة ثم يفك ضغطها ويحللها (Parse) إلى بنى داخلية وينفذها، وكل ذلك على معالج جوال جمهورك لا جهازك. لهذا حجم JavaScript أغلى من حجم صورة مساوٍ: الصورة تُفك ترميزها غالبًا خارج الخيط الرئيسي، بينما السكربت يحجز الخيط الرئيسي تحليلًا وتنفيذًا فيؤخر التفاعل ويرفع TBT وINP. قاعدة عملية: كل مكتبة تضيفها قرار أداء يدفعه كل زائر في كل زيارة أولى، فاسأل عن بديل أصغر أو كتابة الحاجة الصغيرة بنفسك.",
      "التحليل قبل الحذف: أدوات مثل محلل حزم Vite أو webpack-bundle-analyzer ترسم خريطة مساحات كل وحدة بحجمها، فترى مكتبة تواريخ ضخمة لتنسيق واحد، أو مكتبة رسوم كاملة في صفحة لا رسوم فيها، أو نسختين من مكتبة واحدة بإصدارين. رتّب المساهمين حجمًا واسأل عن كل: هل يحتاجه أول تفاعل؟ هل بديل أصغر؟ هل يُحمَّل عند الحاجة فقط؟ الحذف الأعمى يكسر ميزات؛ التحليل يسمي المرشحين والقياس يحكم.",
      "تقسيم الكود يجعل الحزمة حزمًا تُنزَّل عند الحاجة: حسب المسار (Route-based) فصفحة المنتج لا تنزل كود الإدارة والدفع حتى يزورهما، وحسب المكون (Component-based) فمحرر نصوص ثقيل أو خريطة تفاعلية يُستورد ديناميكيًا عند فتحهما. الاستيراد الديناميكي import() يعيد وعدًا بتحميل الوحدة، ويحتاج حالة تحميل وخطأ محترمة. حدود التقسيم: تفتيت مفرط يضاعف طلبات وسلاسل اكتشاف، ووحدات مشتركة يجب أن تبقى حزمة مشتركة قابلة للكاش عبر الصفحات لا مكررة في كل مسار.",
    ],
    explanationEn: [
      "The build system assembles your modules and libraries into bundles; the browser downloads them compressed, then decompresses, parses them into internal structures, and executes them, all on your audience's phone CPU, not yours. That is why JavaScript size is more expensive than equal image size: an image usually decodes off the main thread, while a script occupies the main thread parsing and executing, delaying interaction and raising TBT and INP. Practical rule: every library you add is a performance decision every visitor pays on every first visit, so ask about a smaller alternative or writing the small need yourself.",
      "Analysis before deletion: tools like Vite's bundle visualizer or webpack-bundle-analyzer draw an area map of each module by size, revealing a huge date library for one format, a full charting library on a page with no charts, or two versions of one library. Rank contributors by size and ask of each: does first interaction need it? Is there a smaller alternative? Can it load only when needed? Blind deletion breaks features; analysis names candidates and measurement judges.",
      "Code splitting turns one bundle into bundles downloaded when needed: route-based, so the product page does not download admin and checkout code until visited, and component-based, so a heavy text editor or interactive map is dynamically imported when opened. Dynamic import() returns a promise loading the module and needs a respectable loading and error state. Splitting limits: excessive fragmentation multiplies requests and discovery chains, and shared modules should stay a shared cacheable bundle across pages, not duplicated per route.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — استيراد ديناميكي لمكون ثقيل خطوة بخطوة",
          en: "Start here: an easy example first — dynamic import of a heavy component, step by step",
        },
        paragraphs: {
          ar: [
            "(1) صفحة منتج خفيفة فيها زر «عرض خريطة المتجر». (2) كود الخريطة الثقيل لا يُستورد في أعلى الملف، بل داخل معالج النقر باستيراد ديناميكي. (3) عند أول نقرة يظهر مؤشر تحميل صغير بينما تُنزَّل وحدة الخريطة. (4) تصل الوحدة فتُبنى الخريطة ويختفي المؤشر. (5) نقرات لاحقة فورية لأن الوحدة صارت في ذاكرة الصفحة وكاش المتصفح. النتيجة المتوقعة وصفًا: تحميل أول أخف وأسرع تفاعلًا لمعظم الزوار الذين لا يفتحون الخريطة أصلًا، وكلفة صغيرة عند أول فتح لمن يحتاجها.",
            "لاحظ حالة التحميل والخطأ: تقسيم بلا تغذية راجعة يجعل النقرة تبدو ميتة، وهو ضرر INP محسوس حتى لو كان القياس التقني جيدًا.",
          ],
          en: [
            "(1) A light product page has a 'Show store map' button. (2) Heavy map code is not imported at the top of the file, but inside the click handler with dynamic import. (3) On first click a small loading indicator shows while the map module downloads. (4) The module arrives, the map builds, the indicator disappears. (5) Later clicks are instant because the module is in page memory and browser cache. Expected result, described: a lighter first load and faster interaction for most visitors who never open the map, and a small cost at first open for those who need it.",
            "Note the loading and error state: splitting without feedback makes the click feel dead, a felt INP harm even if the technical measurement looks good.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'const btn = document.getElementById("map-btn");\nconst slot = document.getElementById("map-slot");\nbtn.addEventListener("click", async () => {\n  slot.textContent = "جارٍ تحميل الخريطة…";\n  try {\n    const { renderMap } = await import("./heavy-map.js");\n    slot.textContent = "";\n    renderMap(slot);\n  } catch {\n    slot.textContent = "تعذر تحميل الخريطة، حاول مجددًا.";\n  }\n});',
          explanation: {
            ar: "الاستيراد الديناميكي داخل النقر يؤجل تنزيل وحدة الخريطة الثقيلة حتى الحاجة، مع حالة تحميل وخطأ واضحة للمستخدم.",
            en: "Dynamic import inside the click defers downloading the heavy map module until needed, with clear loading and error states for the user.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: حزمة أولى أخف، وعند النقر مؤشر ثم خريطة؛ فشل الشبكة يعرض رسالة لا فراغًا.",
        },
      },
      {
        title: {
          ar: "تحليل حزمة حقيقية: أكبر المساهمين وقرار لكل منهم",
          en: "Analyzing a real bundle: largest contributors and a decision for each",
        },
        paragraphs: {
          ar: [
            "شغّل محلل الحزم في مشروعك وافتح خريطته: المساحات الكبيرة مرشحون. مرشحون نمطيون: مكتبة تواريخ كاملة بكل اللغات لتنسيق عربي واحد، مكتبة أيقونات كاملة لعشر أيقونات، مكتبة رسوم في الحزمة المشتركة رغم أنها لصفحة تقارير واحدة، ونسختان من مكتبة واحدة بسبب اعتماديات متداخلة. قرارات نمطية: بديل أصغر أو استيراد جزئي، نقل لصفحة الحاجة بتقسيم مسار، توحيد إصدار، أو قبول واعٍ موثق لأن القيمة تستحق.",
            "قارن الحجم المضغوط المنقول (gzip أو Brotli) لا الخام فقط عند الحكم على الشبكة، وتذكر أن التحليل والتنفيذ يتبعان الحجم الخام بعد فك الضغط؛ مكتبة تنضغط جيدًا قد تظل غالية تحليلًا على معالج ضعيف.",
          ],
          en: [
            "Run your project's bundle analyzer and open its map: large areas are candidates. Typical candidates: a full date library with all locales for one Arabic format, a full icon library for ten icons, a charting library in the shared bundle though only for one reports page, and two versions of one library from nested dependencies. Typical decisions: smaller alternative or partial import, move to the needing page via route splitting, unify version, or conscious documented acceptance because the value is worth it.",
            "Compare compressed transferred size (gzip or Brotli), not only raw, when judging network, and remember parsing and execution follow raw size after decompression; a well-compressing library can still be parse-expensive on a weak CPU.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: مساهم كبير في الحزمة وقراره",
            en: "Decision table: a large bundle contributor and its decision",
          },
          headers: {
            ar: ["المساهم", "السؤال", "القرار النمطي"],
            en: ["Contributor", "Question", "Typical decision"],
          },
          rows: [
            {
              cellsAr: [
                "مكتبة لصفحة واحدة في الحزمة المشتركة",
                "من يحتاجها فعلًا؟",
                "تقسيم مسار: تُنزَّل مع صفحتها فقط",
              ],
              cellsEn: [
                "One-page library in shared bundle",
                "Who truly needs it?",
                "Route split: downloads with its page only",
              ],
            },
            {
              cellsAr: [
                "مكتبة ضخمة لاستخدام صغير",
                "بديل أصغر أو كتابة ذاتية؟",
                "استبدال أو استيراد جزئي",
              ],
              cellsEn: [
                "Huge library for tiny use",
                "Smaller alternative or own code?",
                "Replace or partial import",
              ],
            },
            {
              cellsAr: [
                "نسختان من مكتبة واحدة",
                "لماذا لم تتوحد الاعتماديات؟",
                "توحيد إصدار في نظام البناء",
              ],
              cellsEn: [
                "Two versions of one library",
                "Why didn't dependencies unify?",
                "Unify version in build system",
              ],
            },
            {
              cellsAr: [
                "مكون ثقيل نادر الفتح",
                "هل يحتاجه أول تفاعل؟",
                "استيراد ديناميكي عند الفتح مع حالة تحميل",
              ],
              cellsEn: [
                "Heavy rarely-opened component",
                "Does first interaction need it?",
                "Dynamic import on open with loading state",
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
          ar: "خطأ: تقسيم مفرط يفتت كل شيء",
          en: "Mistake: excessive splitting fragmenting everything",
        },
        body: {
          ar: "مئات الحزم الصغيرة سلاسل طلبات واكتشاف؛ قسّم عند حدود مسار ومكون ثقيل لا كل دالة.",
          en: "Hundreds of tiny bundles mean request and discovery chains; split at route and heavy-component boundaries, not every function.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحكم بالحجم الخام فقط",
          en: "Mistake: judging by raw size only",
        },
        body: {
          ar: "الشبكة تدفع المضغوط والمعالج يدفع التحليل؛ انظر الرقمين معًا وسياق جهاز الجمهور.",
          en: "Network pays compressed and CPU pays parsing; look at both numbers with audience device context.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إضافة مكتبة بلا سؤال بديل",
          en: "Mistake: adding a library without asking for alternatives",
        },
        body: {
          ar: "كل مكتبة كلفة على كل زائر؛ بديل أصغر أو عشرون سطرًا ذاتية قد تكفي.",
          en: "Every library costs every visitor; a smaller alternative or twenty own lines may suffice.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قرارات من خريطة حزمة معطاة",
          en: "Exercise: decisions from a given bundle map",
        },
        prompt: {
          ar: "خريطة تمرين: مكتبة رسوم 40% من الحزمة المشتركة وتستخدم في صفحة تقارير فقط، مكتبة تواريخ 15% لتنسيق واحد، كود تطبيقك 30%، نسختان من مكتبة أدوات 15%. اكتب قرارًا لكل مساهم وترتيب تنفيذ.",
          en: "Exercise map: charting library 40% of shared bundle used only on reports page, date library 15% for one format, your app code 30%, two versions of a utility library 15%. Write a decision per contributor and execution order.",
        },
        requirements: {
          ar: ["قرار مبرر لكل مساهم من الأربعة.", "ترتيب بأثر متوقع وجهد."],
          en: [
            "A justified decision for each of the four contributors.",
            "Order by expected impact and effort.",
          ],
        },
        hint: {
          ar: "الأكبر والأوضح أولًا: رسوم لصفحة واحدة تخرج من المشتركة بتقسيم مسار.",
          en: "Largest and clearest first: one-page charts leave the shared bundle via route splitting.",
        },
        solution: {
          language: "text",
          code: "1) Charts 40%: route-split to reports page only.\n2) Duplicate utility 15%: unify to one version.\n3) Date lib 15%: smaller alternative or Intl.DateTimeFormat.\n4) App code 30%: keep; split heavy rare components later.\nVerify: bundle map + Lighthouse TBT + field INP p75.",
          explanation: {
            ar: "قرارات تخرج ما لا يحتاجه أول تفاعل من الحزمة المشتركة وتوحد المكرر وتستبدل الضخم لاستخدام صغير.",
            en: "Decisions removing what first interaction does not need from the shared bundle, unifying duplicates, and replacing huge-for-tiny.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقسيم مسار بمكون مؤجل",
          en: "Exercise: route split with a deferred component",
        },
        prompt: {
          ar: "اكتب كودًا يحمّل محرر نصوص ثقيلًا عند نقر زر تحرير فقط، مع حالة تحميل وخطأ ومنع نقرات متكررة أثناء التحميل.",
          en: "Write code loading a heavy text editor only on edit-button click, with loading and error states and guarding repeated clicks during load.",
        },
        requirements: {
          ar: ["استيراد ديناميكي لا ثابت.", "حالتا تحميل وخطأ ومنع تكرار."],
          en: [
            "Dynamic, not static, import.",
            "Loading and error states and repeat guard.",
          ],
        },
        hint: {
          ar: "عطّل الزر أثناء التحميل وأعد تفعيله عند الخطأ.",
          en: "Disable the button during load and re-enable it on error.",
        },
        solution: {
          language: "javascript",
          code: 'const btn = document.getElementById("edit-btn");\nbtn.addEventListener("click", async () => {\n  btn.disabled = true;\n  btn.textContent = "جارٍ تحميل المحرر…";\n  try {\n    const { openEditor } = await import("./heavy-editor.js");\n    openEditor();\n    btn.textContent = "تحرير";\n  } catch {\n    btn.textContent = "تعذر التحميل، حاول مجددًا";\n  } finally {\n    btn.disabled = false;\n  }\n});',
          explanation: {
            ar: "محرر ثقيل خارج الحزمة الأولى، وتغذية راجعة فورية، وحماية من نقرات متكررة وفشل شبكة.",
            en: "Heavy editor outside the first bundle, immediate feedback, and protection from repeated clicks and network failure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "JavaScript أغلى بايتًا من صورة: تنزيل وتحليل وتنفيذ على خيط رئيسي.",
      "حلّل الحزمة بصريًا وسمِّ أكبر المساهمين قبل أي حذف.",
      "قسّم حسب المسار والمكون الثقيل حتى تنزّل كل صفحة حاجتها فقط.",
      "استيراد ديناميكي يحتاج حالة تحميل وخطأ محترمة.",
      "تفتيت مفرط مرض آخر؛ المشترك يبقى حزمة مشتركة قابلة للكاش.",
    ],
    takeawaysEn: [
      "JavaScript bytes cost more than image bytes: download, parse, and execute on the main thread.",
      "Analyze the bundle visually and name largest contributors before any deletion.",
      "Split by route and heavy component so each page downloads only its need.",
      "Dynamic import needs respectable loading and error states.",
      "Excessive fragmentation is another disease; shared code stays a shared cacheable bundle.",
    ],
    glossary: [
      {
        term: "الحزمة (Bundle)",
        definition: {
          ar: "ملفات يجمعها نظام البناء من الكود والمكتبات للتنزيل.",
          en: "Files the build system assembles from code and libraries for download.",
        },
      },
      {
        term: "تقسيم الكود (Code splitting)",
        definition: {
          ar: "تجزئة الحزمة لتُنزَّل أجزاؤها عند الحاجة.",
          en: "Splitting the bundle so parts download when needed.",
        },
      },
      {
        term: "الاستيراد الديناميكي (Dynamic import)",
        definition: {
          ar: "تحميل وحدة عند الطلب بـimport() يعيد وعدًا.",
          en: "Loading a module on demand with import() returning a promise.",
        },
      },
      {
        term: "تحليل الحزمة (Bundle analysis)",
        definition: {
          ar: "خريطة بصرية بمساهمة كل وحدة في حجم الحزمة.",
          en: "Visual map of each module's contribution to bundle size.",
        },
      },
      {
        term: "الحزمة المشتركة (Shared chunk)",
        definition: {
          ar: "كود مشترك بين مسارات يُنزَّل مرة ويُكاش.",
          en: "Code shared across routes, downloaded once and cached.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// مكون ثقيل خارج الحزمة الأولى حتى يُطلب\nbtn.addEventListener("click", async () => {\n  const { renderMap } = await import("./heavy-map.js");\n  renderMap(slot);\n});',
    quiz: [
      {
        questionAr: "لماذا بايت JavaScript أغلى أداءً من بايت صورة مساوٍ؟",
        questionEn:
          "Why is a JavaScript byte more performance-expensive than an equal image byte?",
        optionsAr: [
          "لأنه أثقل فيزيائيًا",
          "لأن الصور مجانية",
          "لا فرق إطلاقًا",
          "يُنزَّل ويُحلَّل ويُنفَّذ على الخيط الرئيسي فيحجب التفاعل",
        ],
        optionsEn: [
          "Because it is physically heavier",
          "Because images are free",
          "No difference at all",
          "It downloads, parses, and executes on the main thread, blocking interaction",
        ],
        answer: 3,
        explanationAr: "كلفة السكربت شبكة ومعالج خيط رئيسي معًا.",
        explanationEn: "Script cost is network plus main-thread CPU together.",
      },
      {
        questionAr:
          "مكتبة رسوم ضخمة في الحزمة المشتركة تستخدم في صفحة تقارير فقط. القرار؟",
        questionEn:
          "A huge charting library in the shared bundle used only on the reports page. Decision?",
        optionsAr: [
          "تقسيم مسار: تُنزَّل مع صفحة التقارير فقط",
          "إبقاؤها ليعتادها الزوار",
          "نسخها في كل صفحة",
          "حذف صفحة التقارير",
        ],
        optionsEn: [
          "Route split: it downloads with the reports page only",
          "Keep it so visitors get used to it",
          "Copy it into every page",
          "Delete the reports page",
        ],
        answer: 0,
        explanationAr: "لا يدفع زائر المنتج كلفة كود لا يراه.",
        explanationEn:
          "A product visitor should not pay for code they never see.",
      },
      {
        questionAr: "استيراد ديناميكي بلا حالة تحميل مشكلته المحسوسة؟",
        questionEn:
          "The felt problem with dynamic import without a loading state?",
        optionsAr: [
          "يكسر الكاش",
          "النقرة تبدو ميتة حتى تصل الوحدة فيظن المستخدم أن شيئًا لم يحدث",
          "يضاعف الحزمة",
          "لا مشكلة",
        ],
        optionsEn: [
          "It breaks cache",
          "The click feels dead until the module arrives, so the user thinks nothing happened",
          "It doubles the bundle",
          "No problem",
        ],
        answer: 1,
        explanationAr: "رد فعل فوري جزء من الاستجابة المحسوسة وINP العملي.",
        explanationEn:
          "Immediate feedback is part of felt responsiveness and practical INP.",
      },
      {
        questionAr: "تقسيم كل دالة صغيرة حزمة مستقلة نتيجته المرجحة؟",
        questionEn:
          "Splitting every small function into its own bundle likely results in?",
        optionsAr: [
          "سرعة قصوى دائمًا",
          "كاش مثالي",
          "طلبات وسلاسل اكتشاف كثيرة تلتهم مكسب التقسيم",
          "إلغاء التحليل",
        ],
        optionsEn: [
          "Maximum speed always",
          "Perfect cache",
          "Many requests and discovery chains eating the splitting gain",
          "No parsing at all",
        ],
        answer: 2,
        explanationAr: "التقسيم عند حدود مسار ومكون ثقيل لا تفتيت كل شيء.",
        explanationEn:
          "Split at route and heavy-component boundaries, not fragment everything.",
      },
    ],
  },
  {
    slug: "lazy-loading-tree-shaking",
    titleAr:
      "التحميل الكسول وهز الشجرة (Lazy Loading & Tree Shaking): لا تحمّل ما لا يُستخدم",
    titleEn: "Lazy loading and tree shaking: do not load what is not used",
    summaryAr:
      "مبدآن متكاملان: التحميل الكسول يؤجل موارد أسفل الشاشة أو عند الحاجة — صور وإطارات ومكونات — حتى تقترب من العرض أو تُطلب، وهز الشجرة (Tree Shaking) يحذف من الحزمة كودًا ميتًا لا يُستورد ولا يعمل بفضل وحدات ES الثابتة التحليل. نتعلم حدود كل منهما: كسل صورة LCP خطأ، وكود ذو آثار جانبية يقاوم الهز، وقياس الأثر قبل وبعد.",
    summaryEn:
      "Two complementary principles: lazy loading defers below-the-fold or on-demand resources — images, iframes, components — until they near the viewport or are requested, and tree shaking removes dead code from the bundle that is never imported or run, thanks to statically analyzable ES modules. We learn each one's limits: lazy-loading the LCP image is a mistake, side-effectful code resists shaking, and measuring impact before and after.",
    duration: "95 دقيقة",
    source: "https://web.dev/articles/browser-level-image-lazy-loading",
    prerequisitesAr: [
      "درس تحليل الحزمة وتقسيم الكود.",
      "وحدات ES واستيراد وتصدير في JavaScript.",
    ],
    prerequisitesEn: [
      "Bundle analysis and code splitting lesson.",
      "ES modules, import and export in JavaScript.",
    ],
    objectivesAr: [
      "تحميل صور وإطارات أسفل الشاشة كسولًا بسمة loading الأصلية.",
      "حماية صورة LCP وأعلى الشاشة من الكسل ورفع أولويتها.",
      "شرح هز الشجرة وشرطه: وحدات ES وتحليل ثابت وآثار جانبية معلنة.",
      "استيراد جزئي من مكتبات بدل استيرادها كاملة لتفعيل الهز.",
      "قياس أثر الكسل والهز على الحزمة والمقاييس قبل وبعد.",
    ],
    objectivesEn: [
      "Lazy-load below-the-fold images and iframes with the native loading attribute.",
      "Protect the LCP and above-the-fold image from laziness and raise its priority.",
      "Explain tree shaking and its conditions: ES modules, static analysis, declared side effects.",
      "Import partially from libraries instead of wholly to enable shaking.",
      "Measure lazy loading and shaking impact on bundle and metrics before and after.",
    ],
    explanationAr: [
      'التحميل الكسول الأصلي في المتصفح بسيط: loading="lazy" على صورة أو إطار أسفل الشاشة يؤجل تنزيله حتى يقترب من إطار العرض أثناء التمرير، فيوفر شبكة ومعالجًا للزائر الذي لا يصل إليه أصلًا، ويحرر أولوية لموارد أعلى الشاشة. حدوده صارمة: صورة LCP وأي محتوى مرئي فورًا لا يُكسَّل أبدًا لأنه يؤخر اكتشافه وتنزيله فيرفع LCP، والأبعاد المحجوزة واجبة مع الكسل حتى لا يقفز التخطيط عند وصول الصورة. مكونات ثقيلة أسفل الشاشة تُكسَّل باستيراد ديناميكي عند اقترابها بمراقب تقاطع (IntersectionObserver) أو عند طلبها.',
      "هز الشجرة حذف كود ميت أثناء البناء: نظام البناء يحلل استيرادات وحدات ES الثابتة (import وexport معلنة لا ديناميكية غامضة) فيعرف أي دوال مستخدمة فعلًا ويحذف الباقي من الحزمة. شروطه: مكتبة مبنية بوحدات ES، واستيراد مسمى جزئي بدل استيراد كل شيء، وحزمة تعلن خلوها من الآثار الجانبية (sideEffects) أو تحدد ملفاتها ذات الأثر، لأن كودًا ينفذ شيئًا عند الاستيراد وحده لا يمكن حذفه بأمان. استيراد مكتبة كاملة ككائن واحد قد يهزم الهز في أنظمة كثيرة؛ الاستيراد المسمى الدقيق صديقه.",
      "المبدآن يلتقيان في سؤال واحد لكل مورد: هل يحتاجه هذا الزائر في هذه اللحظة؟ إن لا، فإما لا يُبنى في الحزمة أصلًا (هز)، أو لا يُنزَّل حتى الحاجة (كسل وتقسيم). وقياسهما: حجم حزمة قبل وبعد الهز من خريطة التحليل، وطلبات شلال قبل وبعد الكسل، ومقاييس ميدانية تؤكد أن التوفير وصل للمستخدم لا للملف فقط.",
    ],
    explanationEn: [
      'Native browser lazy loading is simple: loading="lazy" on a below-the-fold image or iframe defers its download until it nears the viewport during scrolling, saving network and CPU for visitors who never reach it and freeing priority for above-the-fold resources. Its limits are strict: the LCP image and any immediately visible content are never lazy-loaded because that delays discovery and download, raising LCP, and reserved dimensions are mandatory with laziness so layout does not shift when the image arrives. Heavy below-the-fold components are lazied with dynamic import when they approach via IntersectionObserver or when requested.',
      "Tree shaking removes dead code at build time: the build system analyzes static ES module imports (declared import/export, not opaque dynamic ones), knows which functions are actually used, and drops the rest from the bundle. Its conditions: a library built with ES modules, named partial imports instead of importing everything, and a package declaring itself side-effect-free (sideEffects) or naming its side-effectful files, because code that does something merely on import cannot be safely removed. Importing a whole library as one object can defeat shaking in many setups; precise named imports are its friend.",
      "Both principles meet in one question per resource: does this visitor need it at this moment? If not, either it is not built into the bundle at all (shaking), or not downloaded until needed (laziness and splitting). Measuring them: bundle size before/after shaking from the analysis map, waterfall requests before/after laziness, and field metrics confirming the saving reached the user, not only the file.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — صور كسولة صحيحة وصورة بطل محمية خطوة بخطوة",
          en: "Start here: an easy example first — correct lazy images and a protected hero, step by step",
        },
        paragraphs: {
          ar: [
            '(1) صورة البطل أعلى الشاشة: أبعاد محجوزة وأولوية عالية ولا كسل. (2) صور منتجات أسفل الشاشة: loading="lazy" مع أبعاد محجوزة أيضًا. (3) إطار فيديو مضمّن أسفل الصفحة: loading="lazy" فيؤجل ثقله حتى الاقتراب. (4) افتح Network ومرّر ببطء: طلبات الصور الكسولة تبدأ عند اقترابها من العرض لا عند فتح الصفحة. (5) قارن بشلال قبل الكسل: طلبات أولى أقل وأولوية مركزة على البطل. النتيجة المتوقعة وصفًا: تحميل أول أخف، ولا قفز تخطيط لأن الأبعاد محجوزة في الحالتين.',
            "المسافة التي يبدأ عندها التحميل الكسول قبل الظهور يقررها المتصفح حسب الشبكة؛ لا تحاول ضبطها يدويًا بلا سبب مقاس.",
          ],
          en: [
            '(1) Hero image above the fold: reserved dimensions, high priority, no laziness. (2) Product images below the fold: loading="lazy" with reserved dimensions too. (3) An embedded video iframe down the page: loading="lazy" deferring its weight until approach. (4) Open Network and scroll slowly: lazy image requests start as they near the viewport, not at page open. (5) Compare with a pre-laziness waterfall: fewer initial requests and priority focused on the hero. Expected result, described: lighter first load, and no layout shift because dimensions are reserved in both cases.',
            "The distance at which lazy loading starts before appearance is decided by the browser per network; do not hand-tune it without a measured reason.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<!-- بطل: لا كسل أبدًا -->\n<img src="hero.webp" width="1200" height="800"\n     fetchpriority="high" alt="المنتج الرئيسي">\n<!-- أسفل الشاشة: كسل مع أبعاد محجوزة -->\n<img src="product-2.webp" width="600" height="400"\n     loading="lazy" alt="منتج ثانٍ">\n<iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID"\n        loading="lazy" title="فيديو توضيحي"></iframe>',
          explanation: {
            ar: "تمييز صارم: أعلى الشاشة فوري عالي الأولوية، وأسفلها كسول، والأبعاد محجوزة دائمًا ضد قفز التخطيط.",
            en: "Strict distinction: above the fold immediate and high priority, below it lazy, dimensions always reserved against layout shift.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا في Network: البطل أولًا، والصور الكسولة والإطار عند الاقتراب بالتمرير.",
        },
      },
      {
        title: {
          ar: "هز الشجرة عمليًا: استيراد مسمى وآثار جانبية",
          en: "Tree shaking in practice: named imports and side effects",
        },
        paragraphs: {
          ar: [
            "استيراد دالة واحدة مسماة من مكتبة وحدات ES يسمح لنظام البناء بحذف بقية دوالها غير المستخدمة؛ استيراد المكتبة كلها ككائن واستخدام خاصية واحدة قد يبقيها كلها. بعض المكتبات توفر مسارات استيراد جزئية مباشرة لوحداتها؛ وثائقها تذكرها. وبعد أي تغيير استيراد، خريطة تحليل الحزمة هي الحكم: هل صغرت الحزمة فعلًا أم بقيت؟",
            "الآثار الجانبية (Side Effects) كود يعمل بمجرد الاستيراد: تسجيل عام، تعديل نموذج أولي، حقن أنماط. حزمة تعلن sideEffects: false تخبر نظام البناء أن حذف غير المستخدم آمن؛ وحزمة لا تعلن قد تُبقى كلها احتياطًا. عند كتابة مكتبتك الخاصة أعلنها بصدق، ولا تخف أثرًا جانبيًا خلف إعلان كاذب فينكسر سلوك عند الحذف.",
          ],
          en: [
            "Importing one named function from an ES-module library lets the build system drop its other unused functions; importing the whole library as an object and using one property may keep it all. Some libraries offer direct partial import paths to their modules; their docs mention them. After any import change, the bundle analysis map is the judge: did the bundle actually shrink or not?",
            "Side effects are code that runs merely on import: global registration, prototype modification, style injection. A package declaring sideEffects: false tells the build system dropping unused code is safe; an undeclared package may be kept whole out of caution. When writing your own library declare honestly, and never hide a side effect behind a false declaration or behavior breaks when shaken.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: مورد وسؤال الحاجة وآليته",
            en: "Decision table: a resource, the need question, and its mechanism",
          },
          headers: {
            ar: ["المورد", "يحتاجه أول عرض؟", "الآلية"],
            en: ["Resource", "Needed at first view?", "Mechanism"],
          },
          rows: [
            {
              cellsAr: [
                "صورة بطل LCP",
                "نعم فورًا",
                "فوري عالي الأولوية، لا كسل",
              ],
              cellsEn: [
                "LCP hero image",
                "Yes immediately",
                "Immediate high priority, no laziness",
              ],
            },
            {
              cellsAr: [
                "صور أسفل الشاشة",
                "عند التمرير إليها",
                "loading=lazy مع أبعاد",
              ],
              cellsEn: [
                "Below-fold images",
                "When scrolled to",
                "loading=lazy with dimensions",
              ],
            },
            {
              cellsAr: [
                "دوال مكتبة غير مستخدمة",
                "أبدًا في هذه الصفحة",
                "هز شجرة باستيراد مسمى",
              ],
              cellsEn: [
                "Unused library functions",
                "Never on this page",
                "Tree shaking via named imports",
              ],
            },
            {
              cellsAr: [
                "مكون ثقيل نادر الفتح",
                "عند طلبه فقط",
                "استيراد ديناميكي عند الفتح",
              ],
              cellsEn: [
                "Heavy rarely-opened component",
                "Only when requested",
                "Dynamic import on open",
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
          ar: "خطأ: كسل صورة LCP",
          en: "Mistake: lazy-loading the LCP image",
        },
        body: {
          ar: "يؤخر اكتشاف أكبر محتوى وتنزيله فيرفع LCP؛ الكسل لأسفل الشاشة فقط.",
          en: "It delays discovery and download of the largest content, raising LCP; laziness is below-the-fold only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كسل بلا أبعاد محجوزة",
          en: "Mistake: laziness without reserved dimensions",
        },
        body: {
          ar: "صورة كسولة بلا أبعاد تقفز بالتخطيط عند وصولها فتفسد CLS.",
          en: "A lazy image without dimensions shifts layout on arrival, ruining CLS.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض الهز يعمل دائمًا",
          en: "Mistake: assuming shaking always works",
        },
        body: {
          ar: "مكتبة غير وحدات ES أو استيراد كلي أو آثار جانبية غير معلنة قد تبقي كل شيء؛ تحقق بخريطة الحزمة.",
          en: "A non-ES-module library, whole import, or undeclared side effects may keep everything; verify with the bundle map.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصنيف موارد صفحة مقال",
          en: "Exercise: classify an article page's resources",
        },
        prompt: {
          ar: "صفحة مقال فيها صورة بطل، عشر صور داخل النص أسفل الشاشة، إطار تعليقات، ومكتبة تنسيق تواريخ تستخدم دالة واحدة. صنّف كل مورد بآليته وبرر.",
          en: "An article page has a hero image, ten in-text below-fold images, a comments iframe, and a date library using one function. Classify each resource by mechanism and justify.",
        },
        requirements: {
          ar: [
            "آلية لكل مورد من الأربعة.",
            "حماية صريحة لصورة البطل من الكسل.",
          ],
          en: [
            "A mechanism for each of the four resources.",
            "Explicit protection of the hero image from laziness.",
          ],
        },
        hint: {
          ar: "بطل فوري، أسفل كسول، دالة واحدة استيراد مسمى وهز أو بديل مدمج.",
          en: "Hero immediate, below lazy, one function named import and shaking or a built-in alternative.",
        },
        solution: {
          language: "html",
          code: '<img src="hero.webp" width="1200" height="675" fetchpriority="high" alt="">\n<img src="in-text.webp" width="800" height="450" loading="lazy" alt="">\n<iframe src="comments.html" loading="lazy" title="التعليقات"></iframe>\n<script type="module">\n  import { formatDate } from "date-lib"; // استيراد مسمى يفعّل الهز\n</script>',
          explanation: {
            ar: "كل مورد بآلية حاجته: فوري للبطل، كسل لأسفل الشاشة، وهز لدالة واحدة من مكتبة.",
            en: "Each resource by its need mechanism: immediate hero, lazy below fold, shaking for one library function.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحقق هز بخريطة حزمة",
          en: "Exercise: verify shaking with a bundle map",
        },
        prompt: {
          ar: "غيّر استيراد مكتبة من كلي إلى مسمى في مشروع تجريبي، وقارن حجم الحزمة المضغوط قبل وبعد من محلل الحزم، ووثق السياق.",
          en: "Change a library import from whole to named in a trial project, compare compressed bundle size before and after from the bundle analyzer, and document context.",
        },
        requirements: {
          ar: [
            "حجمان موثقان قبل وبعد بنفس إعدادات البناء.",
            "تفسير إن لم تصغر الحزمة.",
          ],
          en: [
            "Two documented sizes before/after with same build settings.",
            "Explanation if the bundle did not shrink.",
          ],
        },
        hint: {
          ar: "إن لم تصغر: مكتبة غير وحدات ES أو آثار جانبية أو استيراد آخر كلي في مكان ثانٍ.",
          en: "If it did not shrink: non-ES-module library, side effects, or another whole import elsewhere.",
        },
        solution: {
          language: "javascript",
          code: '// قبل: استيراد كلي قد يبقي المكتبة كلها\n// import * as utils from "utils-lib";\n// بعد: استيراد مسمى يسمح بهز غير المستخدم\nimport { debounce } from "utils-lib";\nconst onResize = debounce(() => render(), 150);',
          explanation: {
            ar: "استيراد مسمى دقيق شرط الهز؛ خريطة الحزمة قبل وبعد هي دليل نجاحه لا الافتراض.",
            en: "Precise named import is shaking's condition; the before/after bundle map is proof of success, not assumption.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الكسل لأسفل الشاشة فقط؛ صورة LCP فورية عالية الأولوية دائمًا.",
      "أبعاد محجوزة مع كل كسل حتى لا يقفز التخطيط.",
      "هز الشجرة يحذف كودًا ميتًا بشرط وحدات ES واستيراد مسمى وآثار معلنة.",
      "تحقق من الهز والكسل بخريطة حزمة وشلال لا بالافتراض.",
      "سؤال كل مورد: هل يحتاجه هذا الزائر في هذه اللحظة؟",
    ],
    takeawaysEn: [
      "Laziness is below-the-fold only; the LCP image is always immediate and high priority.",
      "Reserved dimensions with every lazy resource so layout does not shift.",
      "Tree shaking removes dead code given ES modules, named imports, and declared side effects.",
      "Verify shaking and laziness with bundle map and waterfall, not assumption.",
      "Every resource's question: does this visitor need it at this moment?",
    ],
    glossary: [
      {
        term: "التحميل الكسول (Lazy loading)",
        definition: {
          ar: "تأجيل مورد حتى يقترب من العرض أو يُطلب.",
          en: "Deferring a resource until it nears view or is requested.",
        },
      },
      {
        term: "هز الشجرة (Tree shaking)",
        definition: {
          ar: "حذف كود ميت من الحزمة أثناء البناء بتحليل الاستيرادات.",
          en: "Removing dead code from the bundle at build time via import analysis.",
        },
      },
      {
        term: "الآثار الجانبية (Side effects)",
        definition: {
          ar: "كود يعمل بمجرد استيراد وحدته.",
          en: "Code that runs merely on importing its module.",
        },
      },
      {
        term: "وحدات ES",
        definition: {
          ar: "نظام import وexport الثابت التحليل في JavaScript.",
          en: "JavaScript's statically analyzable import/export system.",
        },
      },
      {
        term: "مراقب التقاطع (IntersectionObserver)",
        definition: {
          ar: "واجهة تنبه عند اقتراب عنصر من إطار العرض.",
          en: "API notifying when an element nears the viewport.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '<img src="hero.webp" width="1200" height="800" fetchpriority="high" alt="">\n<img src="below.webp" width="600" height="400" loading="lazy" alt="">',
    quiz: [
      {
        questionAr: "أي صورة لا تُحمّل كسولًا أبدًا؟",
        questionEn: "Which image is never lazy-loaded?",
        optionsAr: [
          "صورة البطل LCP أعلى الشاشة",
          "صورة في ذيل المقال",
          "صورة منتج أسفل الشاشة",
          "إطار فيديو أسفل الصفحة",
        ],
        optionsEn: [
          "The LCP hero image above the fold",
          "An image at the article's tail",
          "A below-the-fold product image",
          "A video iframe down the page",
        ],
        answer: 0,
        explanationAr: "كسل البطل يؤخر أكبر محتوى ويرفع LCP.",
        explanationEn: "Lazy hero delays the largest content and raises LCP.",
      },
      {
        questionAr: "شرط أساسي لعمل هز الشجرة؟",
        questionEn: "A basic condition for tree shaking to work?",
        optionsAr: [
          "حزمة أكبر",
          "وحدات ES باستيرادات ثابتة واستيراد مسمى جزئي",
          "كاش أطول",
          "صور أصغر",
        ],
        optionsEn: [
          "A larger bundle",
          "ES modules with static imports and named partial importing",
          "Longer cache",
          "Smaller images",
        ],
        answer: 1,
        explanationAr:
          "التحليل الثابت للاستيرادات هو ما يعرف الكود الميت بأمان.",
        explanationEn:
          "Static import analysis is what safely identifies dead code.",
      },
      {
        questionAr:
          "صورة كسولة بلا أبعاد وصلت فقفز النص. المقياس المتضرر والإصلاح؟",
        questionEn:
          "A dimensionless lazy image arrived and text jumped. Harmed metric and fix?",
        optionsAr: [
          "INP؛ حذف الصورة",
          "TTFB؛ خادم أسرع",
          "CLS؛ أبعاد أو نسبة أبعاد تحجز مساحتها قبل الوصول",
          "لا ضرر",
        ],
        optionsEn: [
          "INP; delete the image",
          "TTFB; faster server",
          "CLS; dimensions or aspect ratio reserving its space before arrival",
          "No harm",
        ],
        answer: 2,
        explanationAr: "حجز المساحة يجعل وصول الصورة الكسولة بلا قفزة.",
        explanationEn:
          "Reserving space makes the lazy image's arrival shift-free.",
      },
      {
        questionAr: "غيّرت الاستيراد لمسمى ولم تصغر الحزمة. أول تحقق؟",
        questionEn:
          "You changed to named import and the bundle did not shrink. First check?",
        optionsAr: [
          "حذف نظام البناء",
          "تكبير الحزمة عمدًا",
          "تجاهل خريطة الحزمة",
          "هل المكتبة وحدات ES وآثارها معلنة ولا استيراد كلي آخر يبقيها؟",
        ],
        optionsEn: [
          "Delete the build system",
          "Deliberately enlarge the bundle",
          "Ignore the bundle map",
          "Is the library ES modules with declared side effects and no other whole import keeping it?",
        ],
        answer: 3,
        explanationAr:
          "الهز مشروط؛ خريطة الحزمة والتحقق من شروطه يفسران النتيجة.",
        explanationEn:
          "Shaking is conditional; the bundle map and checking its conditions explain the result.",
      },
    ],
  },
  {
    slug: "modern-responsive-images",
    titleAr:
      "الصور الحديثة والمتجاوبة (Modern Responsive Images): تنسيق وحجم واتجاه فني",
    titleEn: "Modern responsive images: format, size, and art direction",
    summaryAr:
      "الصور غالبًا أثقل موارد الصفحة وأكبر محتواها المرئي، فهي رافعة LCP الأولى وكلفة شبكة جمهور الجوال. نتعلم تنسيقات حديثة AVIF وWebP ببدائل آمنة، وأحجامًا متجاوبة بـsrcset وsizes حتى لا ينزّل الجوال صورة سطح مكتب، واتجاهًا فنيًا بـpicture لقص مختلف حسب الشاشة، وضغطًا بجودة مدروسة، وكل ذلك مع أبعاد محجوزة وأولوية صحيحة لصورة البطل.",
    summaryEn:
      "Images are usually a page's heaviest resources and its largest visible content, making them the first LCP lever and a mobile audience's network cost. We learn modern AVIF and WebP formats with safe fallbacks, responsive sizes with srcset and sizes so phones do not download desktop images, art direction with picture for different crops per screen, and compression at considered quality, all with reserved dimensions and correct hero priority.",
    duration: "100 دقيقة",
    source: "https://web.dev/articles/serve-responsive-images",
    prerequisitesAr: [
      "درسا التحميل الكسول وCore Web Vitals.",
      "HTML صور وأساسيات CSS تجاوب.",
    ],
    prerequisitesEn: [
      "Lazy loading and Core Web Vitals lessons.",
      "HTML images and responsive CSS basics.",
    ],
    objectivesAr: [
      "اختيار تنسيق صورة حديث AVIF أو WebP ببديل آمن للمتصفحات القديمة.",
      "بناء srcset وsizes صحيحة حتى يختار المتصفح حجمًا يناسب الشاشة وكثافتها.",
      "اتجاه فني بـpicture لقص وتركيب مختلف على الجوال وسطح المكتب.",
      "ضغط بجودة مدروسة وموازنة حجم مقابل وضوح مرئي.",
      "حماية LCP وCLS معًا: أولوية بطل وأبعاد محجوزة وكسل أسفل الشاشة.",
    ],
    objectivesEn: [
      "Choose a modern AVIF or WebP image format with a safe fallback for older browsers.",
      "Build correct srcset and sizes so the browser picks a size fitting screen and density.",
      "Art-direct with picture for different crop and composition on mobile and desktop.",
      "Compress at considered quality balancing size against visible clarity.",
      "Protect LCP and CLS together: hero priority, reserved dimensions, below-fold laziness.",
    ],
    explanationAr: [
      "تنسيقات حديثة كـAVIF وWebP تضغط صورًا فوتوغرافية أصغر بكثير من JPEG بجودة مرئية مقاربة غالبًا، وPNG للرسوم ذات الشفافية والحواف الحادة، وSVG للشعارات والأيقونات المتجهة بحجم ضئيل وحدة كاملة. عنصر picture بمصادر مرتبة يقدم الأحدث أولًا وبديلًا آمنًا أخيرًا فيختار المتصفح أول ما يدعمه. لا توجد نسبة توفير مضمونة لكل صورة؛ قارن ملفاتك أنت بجودة ترضاها عينك على شاشة جمهورك، فالضغط الزائد يشوه منتجًا يبيعه وضوحه.",
      "الصورة المتجاوبة تعني ملفات متعددة الأحجام من الصورة نفسها: srcset يعدد المرشحين بعروضهم، وsizes يخبر المتصفح بعرض عرض الصورة الفعلي في التخطيط عند كل نقطة قطع، فيختار المتصفح مرشحًا يناسب عرض الشاشة وكثافة بكسلاتها. خطأ شائع: srcset بلا sizes صحيحة فيفترض المتصفح عرض الشاشة كاملًا وينزّل أكبر من الحاجة، أو sizes لا تطابق التخطيط الفعلي. جوال بعرض 400 بكسل وكثافة 2 يحتاج صورة بعرض 800 تقريبًا لحدة كاملة، لا صورة 2400 لسطح مكتب.",
      "الاتجاه الفني (Art Direction) مختلف عن تغيير الحجم: قص وتركيب مختلفان حسب الشاشة، كبطل عريض على سطح مكتب وقص عمودي يركز المنتج على الجوال، ويتحقق بـpicture ومصادر بشروط وسائط. ومع كل صورة: أبعاد أو نسبة أبعاد تحجز مساحتها ضد CLS، ونص بديل وصفي للإتاحة وSEO، وكسل لأسفل الشاشة وأولوية عالية لبطل LCP. توليد الأحجام والتنسيقات يجب أن يكون آليًا في خط بناء أو خدمة صور، لا عملًا يدويًا لكل صورة ينشرها فريق محتوى.",
    ],
    explanationEn: [
      "Modern formats like AVIF and WebP compress photographic images much smaller than JPEG at usually comparable visible quality, PNG suits graphics with transparency and sharp edges, and SVG suits logos and vector icons at tiny size and full sharpness. The picture element with ordered sources offers newest first and a safe fallback last, and the browser picks the first it supports. No saving ratio is guaranteed for every image; compare your own files at quality your eye accepts on your audience's screen, because over-compression distorts a product whose clarity sells it.",
      "Responsive images mean multiple sized files of the same image: srcset lists candidates with their widths, and sizes tells the browser the image's actual display width in the layout at each breakpoint, so it picks a candidate fitting screen width and pixel density. A common mistake: srcset without correct sizes, so the browser assumes full viewport width and downloads larger than needed, or sizes not matching the real layout. A 400px-wide phone at density 2 needs roughly an 800px image for full sharpness, not a 2400px desktop image.",
      "Art direction differs from resizing: different crop and composition per screen, like a wide hero on desktop and a vertical crop focusing the product on mobile, achieved with picture and media-conditioned sources. With every image: dimensions or aspect ratio reserving space against CLS, descriptive alt text for accessibility and SEO, laziness below the fold and high priority for the LCP hero. Generating sizes and formats must be automated in a build pipeline or image service, not manual work per image a content team publishes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — صورة بطل متجاوبة كاملة خطوة بخطوة",
          en: "Start here: an easy example first — a complete responsive hero image, step by step",
        },
        paragraphs: {
          ar: [
            "(1) جهّز ثلاث نسخ من صورة البطل بعروض 480 و800 و1200 بتنسيق WebP وبديل JPEG. (2) srcset يعدد النسخ بعروضها الحقيقية. (3) sizes يقول: على شاشة حتى 600 بكسل تعرض الصورة بعرض الشاشة كاملًا، وإلا 1200 بكسل كحد أقصى في التخطيط. (4) المتصفح يحسب حاجته من عرض العرض وكثافة البكسل ويختار أصغر مرشح كافٍ. (5) أبعاد width وheight تحجز النسبة، وfetchpriority يرفع أولوية البطل، ولا كسل. جرّب في DevTools بمحاكاة جوال وراقب في Network أي نسخة نزلت؛ النتيجة المتوقعة وصفًا نسخة تناسب المحاكاة لا أكبر نسخة دائمًا.",
            "غيّر sizes خطأً إلى قيمة ضخمة ولاحظ تنزيل نسخة أكبر بلا فائدة مرئية؛ sizes الكاذبة تلغي مكسب srcset.",
          ],
          en: [
            "(1) Prepare three hero versions at widths 480, 800, 1200 in WebP with JPEG fallback. (2) srcset lists versions with their real widths. (3) sizes says: on screens up to 600px the image displays at full viewport width, otherwise at most 1200px in layout. (4) The browser computes its need from display width and pixel density and picks the smallest sufficient candidate. (5) width and height reserve the ratio, fetchpriority raises hero priority, no laziness. Try in DevTools with mobile emulation and watch Network for which version downloaded; expected result, described, is a version fitting the emulation, not always the largest.",
            "Deliberately set sizes to a huge wrong value and notice a larger version downloading with no visible benefit; lying sizes cancels srcset's gain.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<picture>\n  <source type="image/webp"\n    srcset="hero-480.webp 480w, hero-800.webp 800w, hero-1200.webp 1200w"\n    sizes="(max-width: 600px) 100vw, 1200px">\n  <img src="hero-800.jpg"\n    srcset="hero-480.jpg 480w, hero-800.jpg 800w, hero-1200.jpg 1200w"\n    sizes="(max-width: 600px) 100vw, 1200px"\n    width="1200" height="675" fetchpriority="high"\n    alt="منتج سند الرئيسي على خلفية فاتحة">\n</picture>',
          explanation: {
            ar: "مصدر WebP حديث ببديل JPEG، ومرشحون بعروض حقيقية، وsizes تطابق التخطيط، وأبعاد محجوزة وأولوية بطل.",
            en: "Modern WebP source with JPEG fallback, candidates at real widths, sizes matching layout, reserved dimensions, and hero priority.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: المتصفح ينزّل نسخة واحدة تناسب شاشته وكثافتها وتنسيقًا يدعمه.",
        },
      },
      {
        title: {
          ar: "اتجاه فني وضغط وأتمتة: قرارات ما بعد الأساسيات",
          en: "Art direction, compression, and automation: decisions beyond basics",
        },
        paragraphs: {
          ar: [
            "حين يصغر البطل العريض على الجوال يصبح المنتج نقطة صغيرة؛ قص عمودي جوال يركز المنتج ويملأ الشاشة. picture بمصدر شرط وسائط للجوال وآخر لسطح المكتب يحقق قصين مختلفين لا حجمين فقط. وازن كلفة إنتاج قصين مقابل أثر بصري وتحويل؛ صفحات بطل رئيسية تستحق، وصور مقال عادية يكفيها تغيير حجم.",
            "جودة الضغط قرار عين وسياق: صورة منتج تباع بتفاصيلها تحتاج جودة أعلى من خلفية زخرفية. قارن نسخًا بجودات متدرجة على شاشة جوال حقيقية واختر أصغر ما لا يلاحظ فرقه جمهورك. وأتمت التوليد: خط بناء أو خدمة صور CDN تولد التنسيقات والأحجام من أصل واحد، فلا يعتمد الأداء على ذاكرة من يرفع الصورة.",
          ],
          en: [
            "When a wide hero shrinks on mobile the product becomes a tiny dot; a vertical mobile crop focuses the product and fills the screen. picture with a media-conditioned mobile source and a desktop one achieves two different crops, not just two sizes. Weigh producing two crops against visual and conversion impact; main hero pages deserve it, ordinary article images need only resizing.",
            "Compression quality is an eye-and-context decision: a product image sold by its details needs higher quality than a decorative background. Compare versions at graded qualities on a real phone screen and choose the smallest whose difference your audience will not notice. Automate generation: a build pipeline or image CDN service generates formats and sizes from one original, so performance does not depend on the uploader's memory.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: نوع صورة وتنسيقها ومعالجتها",
            en: "Decision table: image type, its format, and treatment",
          },
          headers: {
            ar: ["النوع", "التنسيق", "المعالجة"],
            en: ["Type", "Format", "Treatment"],
          },
          rows: [
            {
              cellsAr: [
                "صورة فوتوغرافية بطل",
                "AVIF أو WebP ببديل JPEG",
                "srcset وsizes وأولوية عالية وأبعاد",
              ],
              cellsEn: [
                "Photographic hero",
                "AVIF or WebP with JPEG fallback",
                "srcset, sizes, high priority, dimensions",
              ],
            },
            {
              cellsAr: [
                "شعار وأيقونات",
                "SVG",
                "متجه حاد بحجم ضئيل، بلا srcset",
              ],
              cellsEn: [
                "Logo and icons",
                "SVG",
                "Sharp vector at tiny size, no srcset",
              ],
            },
            {
              cellsAr: [
                "رسوم بشفافية وحواف حادة",
                "PNG أو WebP بشفافية",
                "أبعاد محجوزة وكسل إن أسفل الشاشة",
              ],
              cellsEn: [
                "Graphics with transparency, sharp edges",
                "PNG or WebP with transparency",
                "Reserved dimensions, lazy if below fold",
              ],
            },
            {
              cellsAr: [
                "بطل قصه يختلف جوالًا ومكتبيًا",
                "picture بقصين",
                "اتجاه فني بشرط وسائط لكل قص",
              ],
              cellsEn: [
                "Hero cropped differently mobile/desktop",
                "picture with two crops",
                "Art direction with media condition per crop",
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
          ar: "خطأ: صورة سطح مكتب ضخمة للجوال",
          en: "Mistake: a huge desktop image for mobile",
        },
        body: {
          ar: "بلا srcset وsizes ينزّل الجوال أثقل نسخة؛ أحجام متجاوبة تقطع الكلفة بلا فرق مرئي.",
          en: "Without srcset and sizes the phone downloads the heaviest version; responsive sizes cut cost with no visible difference.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: sizes لا تطابق التخطيط",
          en: "Mistake: sizes not matching the layout",
        },
        body: {
          ar: "sizes كاذبة تجعل المتصفح يختار مرشحًا أكبر من الحاجة أو أصغر مشوشًا.",
          en: "Lying sizes makes the browser pick an oversized candidate or a blurry undersized one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضغط يشوه منتجًا يباع بوضوحه",
          en: "Mistake: compression distorting a product sold by clarity",
        },
        body: {
          ar: "أصغر ملف ليس هدفًا إن قتل التفاصيل التي تقنع المشتري؛ جودة بعين على شاشة جمهور.",
          en: "Smallest file is not the goal if it kills details convincing the buyer; quality by eye on audience screens.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: srcset وsizes لبطاقة منتج",
          en: "Exercise: srcset and sizes for a product card",
        },
        prompt: {
          ar: "بطاقة منتج تعرض بعرض نصف الشاشة على جوال حتى 600 بكسل، و300 بكسل على سطح مكتب. اكتب img بثلاثة مرشحين وsizes صحيحة وأبعاد وكسل مناسب.",
          en: "A product card displays at half screen width on mobile up to 600px, and 300px on desktop. Write an img with three candidates, correct sizes, dimensions, and appropriate laziness.",
        },
        requirements: {
          ar: [
            "sizes تعكس عرض العرض الفعلي في الحالتين.",
            "كسل إن كانت أسفل الشاشة وأبعاد محجوزة.",
          ],
          en: [
            "sizes reflecting actual display width in both cases.",
            "Lazy if below fold, with reserved dimensions.",
          ],
        },
        hint: {
          ar: "نصف الشاشة على جوال يعني 50vw في sizes.",
          en: "Half screen on mobile means 50vw in sizes.",
        },
        solution: {
          language: "html",
          code: '<img src="card-600.webp"\n  srcset="card-300.webp 300w, card-600.webp 600w, card-900.webp 900w"\n  sizes="(max-width: 600px) 50vw, 300px"\n  width="600" height="450" loading="lazy" alt="منتج">',
          explanation: {
            ar: "sizes صادقة عن التخطيط تجعل المتصفح يختار مرشحًا كافيًا بلا إسراف، وكسل وأبعاد لبطاقة أسفل الشاشة.",
            en: "Honest sizes about the layout let the browser pick a sufficient candidate without waste, with laziness and dimensions for a below-fold card.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اتجاه فني لبطل",
          en: "Exercise: art direction for a hero",
        },
        prompt: {
          ar: "اكتب picture بقص عمودي للجوال حتى 600 بكسل وقص عريض لسطح المكتب، مع بديل وأبعاد وأولوية بطل.",
          en: "Write a picture with a vertical crop for mobile up to 600px and a wide crop for desktop, with fallback, dimensions, and hero priority.",
        },
        requirements: {
          ar: [
            "مصدران بشرط وسائط مختلفين قصًا لا حجمًا فقط.",
            "بديل img كامل بأبعاد وأولوية.",
          ],
          en: [
            "Two media-conditioned sources differing in crop, not only size.",
            "Complete img fallback with dimensions and priority.",
          ],
        },
        hint: {
          ar: "media على source يختار القص؛ img أخيرًا هو البديل والمعروض فعليًا.",
          en: "media on source selects the crop; the final img is fallback and actual display.",
        },
        solution: {
          language: "html",
          code: '<picture>\n  <source media="(max-width: 600px)" srcset="hero-vertical.webp">\n  <source media="(min-width: 601px)" srcset="hero-wide.webp">\n  <img src="hero-wide.jpg" width="1200" height="675"\n       fetchpriority="high" alt="المنتج الرئيسي">\n</picture>',
          explanation: {
            ar: "قصان مختلفان لسياقين مختلفين، وبديل آمن، وأولوية بطل بلا كسل.",
            en: "Two different crops for two contexts, safe fallback, and hero priority without laziness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "AVIF وWebP ببديل آمن، وSVG للمتجهات، وPNG لشفافية وحواف حادة.",
      "srcset مرشحون وsizes عرض فعلي؛ كذب sizes يلغي المكسب.",
      "اتجاه فني قص مختلف لا حجم مختلف فقط، بـpicture وشروط وسائط.",
      "جودة ضغط بعين على شاشة جمهور، وتوليد آلي لا يدوي.",
      "بطل فوري عالي أولوية وأبعاد محجوزة وكسل أسفل الشاشة معًا.",
    ],
    takeawaysEn: [
      "AVIF and WebP with safe fallback, SVG for vectors, PNG for transparency and sharp edges.",
      "srcset candidates and sizes actual display width; lying sizes cancels the gain.",
      "Art direction is different crop, not only size, via picture and media conditions.",
      "Compression quality by eye on audience screens, generation automated not manual.",
      "Immediate high-priority hero, reserved dimensions, and below-fold laziness together.",
    ],
    glossary: [
      {
        term: "srcset",
        definition: {
          ar: "قائمة مرشحي صورة بعروضهم يختار المتصفح منها.",
          en: "List of image candidates with widths the browser chooses from.",
        },
      },
      {
        term: "sizes",
        definition: {
          ar: "عرض عرض الصورة الفعلي في التخطيط عند كل شرط.",
          en: "The image's actual display width in layout per condition.",
        },
      },
      {
        term: "الاتجاه الفني (Art direction)",
        definition: {
          ar: "قص وتركيب مختلفان حسب سياق الشاشة.",
          en: "Different crop and composition per screen context.",
        },
      },
      {
        term: "AVIF وWebP",
        definition: {
          ar: "تنسيقا صور حديثان بضغط أصغر من JPEG غالبًا.",
          en: "Modern image formats usually compressing smaller than JPEG.",
        },
      },
      {
        term: "كثافة البكسل (Pixel density)",
        definition: {
          ar: "نسبة بكسلات الجهاز لبكسلات CSS في الشاشة.",
          en: "Ratio of device pixels to CSS pixels on screen.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '<img src="hero-800.webp"\n  srcset="hero-480.webp 480w, hero-800.webp 800w, hero-1200.webp 1200w"\n  sizes="(max-width: 600px) 100vw, 1200px"\n  width="1200" height="675" fetchpriority="high" alt="">',
    quiz: [
      {
        questionAr:
          "جوال عرض عرضه 400 وكثافته 2 وصورة تعرض بعرض الشاشة. مرشح كافٍ لحدة كاملة تقريبًا؟",
        questionEn:
          "A phone with 400 display width and density 2, image at full width. Sufficient candidate for near-full sharpness?",
        optionsAr: [
          "400 بكسل بالضبط دائمًا",
          "نحو 800 بكسل عرضًا",
          "2400 بكسل",
          "أصغر مرشح مهما كان",
        ],
        optionsEn: [
          "Exactly 400px always",
          "About 800px wide",
          "2400px",
          "Smallest candidate whatever it is",
        ],
        answer: 1,
        explanationAr: "عرض العرض × الكثافة يحدد حاجة البكسلات الفعلية.",
        explanationEn: "Display width × density determines actual pixel need.",
      },
      {
        questionAr: "srcset موجود وsizes غائبة لصورة تعرض بربع الشاشة. الخطر؟",
        questionEn:
          "srcset present, sizes absent, for an image displaying at quarter screen. The risk?",
        optionsAr: [
          "الصورة لا تظهر",
          "CLS يختفي",
          "المتصفح يفترض عرض شاشة كاملًا فينزّل أكبر من الحاجة",
          "لا خطر",
        ],
        optionsEn: [
          "The image never shows",
          "CLS disappears",
          "The browser assumes full viewport width and downloads larger than needed",
          "No risk",
        ],
        answer: 2,
        explanationAr:
          "بلا sizes صادقة يختار المتصفح بافتراض أكبر من التخطيط الفعلي.",
        explanationEn:
          "Without honest sizes the browser chooses assuming larger than the real layout.",
      },
      {
        questionAr: "قص عمودي للجوال وعريض للمكتبي اسمه وآليته؟",
        questionEn:
          "Vertical crop for mobile and wide for desktop: name and mechanism?",
        optionsAr: [
          "تحميل كسول",
          "هز شجرة",
          "ضغط فقط",
          "اتجاه فني بـpicture ومصادر شرط وسائط",
        ],
        optionsEn: [
          "Lazy loading",
          "Tree shaking",
          "Compression only",
          "Art direction with picture and media-conditioned sources",
        ],
        answer: 3,
        explanationAr: "اختلاف قص وتركيب لا مجرد حجم.",
        explanationEn: "Different crop and composition, not merely size.",
      },
      {
        questionAr: "شعار متجه بسيط أفضل تنسيق له؟",
        questionEn: "Best format for a simple vector logo?",
        optionsAr: ["SVG حاد بحجم ضئيل", "PNG ضخم", "JPEG مضغوط بقوة", "فيديو"],
        optionsEn: [
          "SVG, sharp at tiny size",
          "Huge PNG",
          "Heavily compressed JPEG",
          "Video",
        ],
        answer: 0,
        explanationAr: "المتجهات توصف رياضيًا فتتدرج بلا فقد وبحجم صغير.",
        explanationEn:
          "Vectors are described mathematically, scaling losslessly at small size.",
      },
    ],
  },
  {
    slug: "web-fonts-preload-resource-hints",
    titleAr:
      "خطوط الويب وتلميحات الموارد (Web Fonts & Resource Hints): preload وpreconnect بلا إسراف",
    titleEn:
      "Web fonts and resource hints: preload and preconnect without waste",
    summaryAr:
      "خط ويب متأخر يبدل نصًا ظاهرًا فيقفز التخطيط أو يخفيه، وتلميحات موارد — preload وpreconnect وprefetch — تعلن للمتصفح مبكرًا ما سيحتاجه فيقصّر سلاسل الاكتشاف. نتعلم تحميل خطوط عربية وإنجليزية بأوزان قليلة وتنسيق woff2 وfont-display مدروس، وتلميحات دقيقة لا تتحول إلى إسراف ينافس موارد أهم.",
    summaryEn:
      "A late web font swaps visible text, shifting layout or hiding it, and resource hints — preload, preconnect, prefetch — tell the browser early what it will need, shortening discovery chains. We learn loading Arabic and English fonts with few weights, woff2 format, and considered font-display, plus precise hints that do not become waste competing with more important resources.",
    duration: "95 دقيقة",
    source: "https://web.dev/articles/font-best-practices",
    prerequisitesAr: [
      "دروس المسار الحرج والصور المتجاوبة وCLS.",
      "CSS خطوط وأساسيات HTML رأس المستند.",
    ],
    prerequisitesEn: [
      "Critical path, responsive images, and CLS lessons.",
      "CSS fonts and HTML head basics.",
    ],
    objectivesAr: [
      "تحميل خطوط بأوزان وأنماط قليلة لازمة وتنسيق woff2 ومجموعات فرعية.",
      "اختيار font-display يوازن ظهور نص مبكر وقفز تبديل خط.",
      "تقليل قفز تبديل الخط بخط احتياطي قريب المقاسات وتعديلات مقاييس.",
      "استخدام preload لمورد حرج مكتشف متأخرًا دون إسراف منافس.",
      "تمييز preconnect وdns-prefetch وprefetch وموضع كل منها.",
    ],
    objectivesEn: [
      "Load fonts with few needed weights and styles, woff2 format, and subsets.",
      "Choose font-display balancing early text appearance and font-swap shift.",
      "Reduce font-swap shift with a metric-close fallback and metric overrides.",
      "Use preload for a late-discovered critical resource without competing waste.",
      "Distinguish preconnect, dns-prefetch, and prefetch and each one's place.",
    ],
    explanationAr: [
      "كل وزن ونمط خط ملف ينزّله الزائر: عائلة بأربعة أوزان ومائلين ثمانية ملفات قد لا يستخدم تصميمك نصفها. ابدأ بحاجة حقيقية — وزن نص ووزن عنوان غالبًا — وتنسيق woff2 الأصغر حديثًا، ومجموعة فرعية (Subset) بحروف لغتك إن أمكن، واستضافة ذاتية أو خدمة خطوط موثوقة بوعي كاش وخصوصية. خط عربي جميل هوية للمنصة العربية، لكنه مورد أداء يدفع كلفته كل زائر؛ الحرفة هوية بأقل ملفات.",
      "font-display يقرر سلوك النص أثناء انتظار الخط: swap يعرض خطًا احتياطيًا فورًا ثم يبدل عند وصول الخط الحقيقي — نص مقروء مبكرًا لكن تبديل قد يقفز إن اختلفت المقاسات؛ optional يعطي الخط فرصة قصيرة جدًا فإن تأخر بقي الاحتياطي لهذه الزيارة — بلا قفز لكن هوية خط قد تغيب؛ block يخفي النص فترة قصيرة انتظارًا — خطر نص غير مرئي. تقليل قفز swap بخط احتياطي قريب المقاسات وتعديلات مقاييس CSS مثل size-adjust يجعل التبديل شبه غير مرئي. لا اختيار واحد لكل موقع؛ نص مقال طويل غير عنوان بطل.",
      "تلميحات الموارد إعلانات مبكرة: preload يجبر تنزيل مورد حرج الآن لأنه سيُحتاج قريبًا ويُكتشف متأخرًا عادة — خط رئيسي أو صورة LCP خلفية — ويجب أن يطابق نوعه وعبوره ليعاد استخدامه لا ينزّل مرتين. preconnect يفتح اتصالًا مبكرًا بخادم أصل آخر ستحتاجه قريبًا (DNS وTLS مقدمًا) لخدمة خطوط أو API حرج. prefetch ينزّل مورد صفحة تالية محتملة بأولوية منخفضة وقت الخمول. إسراف التلميحات ينافس الموارد الحرجة نفسها: preload لكل شيء يعني لا أولوية لشيء.",
    ],
    explanationEn: [
      "Every font weight and style is a file the visitor downloads: a family with four weights and italics is eight files your design may half-use. Start from real need — usually a text weight and a heading weight — woff2 smallest modern format, a subset of your language's glyphs when possible, and self-hosting or a trusted font service with cache and privacy awareness. A beautiful Arabic font is identity for an Arabic platform, but it is a performance resource every visitor pays for; the craft is identity with fewest files.",
      "font-display decides text behavior while waiting for the font: swap shows a fallback immediately then swaps when the real font arrives — readable text early but swap may shift if metrics differ; optional gives the font a very short chance and if late keeps fallback for this visit — no shift but font identity may be absent; block hides text briefly waiting — invisible-text risk. Reducing swap shift with a metric-close fallback and CSS metric overrides like size-adjust makes swapping nearly invisible. No single choice fits every site; long article text differs from a hero heading.",
      "Resource hints are early declarations: preload forces downloading a critical resource now because it will be needed soon and is usually discovered late — a main font or background LCP image — and must match its type and CORS mode to be reused, not downloaded twice. preconnect opens an early connection to another origin you will need soon (DNS and TLS ahead) for a font service or critical API. prefetch downloads a likely next-page resource at low priority in idle time. Hint waste competes with critical resources themselves: preloading everything means prioritizing nothing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خط عربي واحد محمّل بعناية خطوة بخطوة",
          en: "Start here: an easy example first — one Arabic font loaded carefully, step by step",
        },
        paragraphs: {
          ar: [
            "(1) اختر وزنًا واحدًا للنص ووزنًا للعناوين من عائلة عربية واحدة. (2) ملفات woff2 بمجموعة حروف عربية ولاتينية لازمة فقط. (3) preload لملف وزن النص الحرج لأنه يكتشف عادة داخل CSS متأخرًا، مع as=font وcrossorigin مطابقة لطلب الخط الفعلي حتى يعاد استخدامه. (4) font-display: swap فيظهر نص احتياطي مقروء فورًا ثم يبدل. (5) خط احتياطي نظامي قريب المقاسات يقلل قفزة التبديل. راقب في Network بدء الخط مبكرًا وعدم تنزيله مرتين؛ تنزيل مكرر يعني عدم تطابق preload مع طلب CSS.",
            "لا preload لكل الأوزان: وزن عناوين أسفل الشاشة أو نمط مائل نادر لا يستحق منافسة صورة البطل على الشبكة الأولى.",
          ],
          en: [
            "(1) Choose one text weight and one heading weight from one Arabic family. (2) woff2 files subset to needed Arabic and Latin glyphs only. (3) preload the critical text-weight file because it is usually discovered late inside CSS, with as=font and crossorigin matching the actual font request so it is reused. (4) font-display: swap so readable fallback text shows immediately then swaps. (5) A metric-close system fallback reduces swap shift. Watch Network for the font starting early and not downloading twice; a duplicate download means preload mismatches the CSS request.",
            "Do not preload every weight: a below-the-fold heading weight or rare italic does not deserve competing with the hero image on the first network.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<link rel="preload" href="/fonts/plex-arabic-400.woff2"\n      as="font" type="font/woff2" crossorigin>\n<style>\n  @font-face {\n    font-family: "Plex Arabic";\n    src: url("/fonts/plex-arabic-400.woff2") format("woff2");\n    font-weight: 400;\n    font-display: swap;\n  }\n  body { font-family: "Plex Arabic", system-ui, sans-serif; }\n</style>',
          explanation: {
            ar: "preload مطابق لطلب الخط فيعيد المتصفح استخدام التنزيل، وswap يعرض نصًا مقروءًا فورًا، واحتياطي نظامي قريب يخفف قفزة التبديل.",
            en: "Preload matching the font request lets the browser reuse the download, swap shows readable text immediately, and a close system fallback softens swap shift.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: خط يبدأ مبكرًا مرة واحدة، ونص ظاهر قبل اكتماله ثم تبديل هادئ.",
        },
      },
      {
        title: {
          ar: "تلميحات بلا إسراف: preload وpreconnect وprefetch",
          en: "Hints without waste: preload, preconnect, and prefetch",
        },
        paragraphs: {
          ar: [
            "preconnect لأصل خارجي حرج قريب الاستخدام: خدمة خطوط ستطلب ملفاتها بعد CSS، أو API يغذي محتوى أول الشاشة. كل preconnect اتصال يكلف موارد خادم ومتصفح؛ اثنان أو ثلاثة لأصول حرجة معقول، وعشرة لأصول قد لا تستخدم إسراف. dns-prefetch أخف: يحل اسم النطاق فقط مقدمًا، بديلًا أرخص حين لا تتأكد من الحاجة. prefetch لصفحة تالية مرجحة جدًا — خطوة دفع بعد سلة — بأولوية خمول، ولا تستخدمه لموارد الصفحة الحالية الحرجة فذاك preload.",
            "تحقق من كل تلميح بشلال قبل وبعد: هل بدأ المورد أبكر فعلًا؟ هل نافس موردًا أهم فأخره؟ هل نُزّل مرتين لعدم تطابق؟ تلميح لا يغير الشلال للأفضل يحذف.",
          ],
          en: [
            "preconnect for a critical external origin used soon: a font service whose files CSS will request, or an API feeding above-the-fold content. Each preconnect is a connection costing server and browser resources; two or three for critical origins is reasonable, ten for maybe-unused origins is waste. dns-prefetch is lighter: resolves the domain name only ahead, a cheaper alternative when need is uncertain. prefetch for a highly likely next page — checkout after cart — at idle priority, never for current-page critical resources; that is preload.",
            "Verify each hint with before/after waterfalls: did the resource actually start earlier? Did it compete with a more important one and delay it? Was it downloaded twice from mismatch? A hint not improving the waterfall gets deleted.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: تلميح مورد وموضعه الصحيح",
            en: "Decision table: a resource hint and its correct place",
          },
          headers: {
            ar: ["التلميح", "متى", "خطر الإسراف"],
            en: ["Hint", "When", "Waste risk"],
          },
          rows: [
            {
              cellsAr: [
                "preload",
                "مورد حرج للصفحة الحالية مكتشف متأخرًا",
                "منافسة موارد أهم وتنزيل مكرر عند عدم تطابق",
              ],
              cellsEn: [
                "preload",
                "Current-page critical resource discovered late",
                "Competing with more important resources, duplicate on mismatch",
              ],
            },
            {
              cellsAr: [
                "preconnect",
                "أصل خارجي حرج سيستخدم قريبًا جدًا",
                "اتصالات مفتوحة لأصول قد لا تستخدم",
              ],
              cellsEn: [
                "preconnect",
                "Critical external origin used very soon",
                "Open connections to maybe-unused origins",
              ],
            },
            {
              cellsAr: [
                "dns-prefetch",
                "أصل محتمل غير مؤكد الحاجة",
                "أخف كلفة لكنه بلا فائدة إن لم يستخدم",
              ],
              cellsEn: [
                "dns-prefetch",
                "Possible origin, uncertain need",
                "Cheaper but useless if never used",
              ],
            },
            {
              cellsAr: [
                "prefetch",
                "صفحة تالية مرجحة جدًا وقت خمول",
                "تنزيل صفحات لا يزورها المستخدم يهدر بياناته",
              ],
              cellsEn: [
                "prefetch",
                "Highly likely next page in idle time",
                "Downloading unvisited pages wastes user data",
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
          ar: "خطأ: preload لكل شيء",
          en: "Mistake: preloading everything",
        },
        body: {
          ar: "أولوية لكل شيء لا أولوية لشيء؛ preload للحرج المكتشف متأخرًا فقط وبعدد قليل.",
          en: "Priority for everything is priority for nothing; preload only late-discovered critical resources, few in number.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أوزان خط كثيرة بلا حاجة",
          en: "Mistake: many font weights without need",
        },
        body: {
          ar: "كل وزن ملف يدفعه الزائر؛ وزن نص وعنوان غالبًا يكفيان بداية.",
          en: "Each weight is a file the visitor pays for; text and heading weights usually suffice to start.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: font-display block لنص طويل",
          en: "Mistake: font-display block for long text",
        },
        body: {
          ar: "إخفاء نص مقال انتظار خط تجربة أسوأ من احتياطي مقروء يبدل بهدوء.",
          en: "Hiding article text waiting for a font is worse than a readable fallback swapping quietly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة خطوط لمدونة عربية",
          en: "Exercise: font plan for an Arabic blog",
        },
        prompt: {
          ar: "مدونة عربية بعناوين ونص وكود لاتيني. اكتب خطة خطوط: عائلات وأوزان وتنسيق ومجموعات وfont-display وpreload واحد مبرر.",
          en: "An Arabic blog with headings, text, and Latin code. Write a font plan: families, weights, format, subsets, font-display, and one justified preload.",
        },
        requirements: {
          ar: [
            "أوزان قليلة مبررة بالاستخدام الفعلي.",
            "preload واحد فقط مع سبب اكتشاف متأخر.",
          ],
          en: [
            "Few weights justified by actual use.",
            "Exactly one preload with a late-discovery reason.",
          ],
        },
        hint: {
          ar: "وزن نص ووزن عنوان وخط كود واحد؛ preload لوزن النص لأنه يرسم المقال.",
          en: "Text weight, heading weight, one code font; preload text weight because it paints the article.",
        },
        solution: {
          language: "text",
          code: "Family: one Arabic family, weights 400 (text) + 700 (headings)\nCode: one monospace 400, Latin subset\nFormat: woff2, Arabic+Latin subsets only\nfont-display: swap with metric-close system fallback\nPreload: Arabic 400 only (paints article, discovered in CSS late)",
          explanation: {
            ar: "هوية خط عربية بأقل ملفات، وpreload واحد للحرج فعلًا لا لكل وزن.",
            en: "Arabic font identity with fewest files, and one preload for the truly critical weight, not every weight.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار تلميحات لصفحة منتج",
          en: "Exercise: choose hints for a product page",
        },
        prompt: {
          ar: "صفحة منتج: خط من خدمة خارجية، صورة بطل خلفية في CSS، وخطوة دفع تالية مرجحة. اختر تلميحًا لكل حالة وبرر واذكر ما لا تلمّح له.",
          en: "Product page: font from an external service, hero background image in CSS, likely checkout next step. Choose a hint per case, justify, and state what you would not hint.",
        },
        requirements: {
          ar: [
            "ثلاثة تلميحات مختلفة بمواضع صحيحة.",
            "ذكر مورد لا يستحق تلميحًا وسبب.",
          ],
          en: [
            "Three different hints in correct places.",
            "Name a resource not deserving a hint and why.",
          ],
        },
        hint: {
          ar: "خدمة خطوط preconnect، بطل خلفية preload، دفع prefetch خمول.",
          en: "Font service preconnect, background hero preload, checkout prefetch at idle.",
        },
        solution: {
          language: "html",
          code: '<link rel="preconnect" href="https://fonts.example.com" crossorigin>\n<link rel="preload" href="hero.webp" as="image" fetchpriority="high">\n<link rel="prefetch" href="/checkout">\n<!-- لا تلميح لصور أسفل الشاشة الكسولة: تلميحها يلغي كسلها -->',
          explanation: {
            ar: "كل تلميح في موضعه: اتصال مبكر لخدمة، تنزيل فوري لحرج مكتشف متأخرًا، وخمول لصفحة تالية مرجحة.",
            en: "Each hint in its place: early connection for a service, immediate download for late-discovered critical, idle for a likely next page.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أوزان خط قليلة وwoff2 ومجموعات فرعية: هوية بأقل ملفات.",
      "font-display swap لنص مقروء مبكرًا مع احتياطي قريب المقاسات ضد القفز.",
      "preload لحرج مكتشف متأخرًا فقط ومطابق حتى لا ينزّل مرتين.",
      "preconnect لأصل حرج قريب، وprefetch لصفحة تالية مرجحة وقت خمول.",
      "تحقق من كل تلميح بشلال قبل وبعد؛ ما لا يحسّن يحذف.",
    ],
    takeawaysEn: [
      "Few font weights, woff2, and subsets: identity with fewest files.",
      "font-display swap for early readable text with metric-close fallback against shift.",
      "Preload only late-discovered critical resources, matched so they never download twice.",
      "Preconnect for a soon-used critical origin, prefetch for a likely next page at idle.",
      "Verify each hint with before/after waterfalls; what does not improve gets deleted.",
    ],
    glossary: [
      {
        term: "font-display",
        definition: {
          ar: "سلوك النص أثناء انتظار خط الويب: تبديل أو إخفاء أو اختياري.",
          en: "Text behavior while waiting for a web font: swap, block, or optional.",
        },
      },
      {
        term: "preload",
        definition: {
          ar: "تلميح تنزيل فوري لمورد حرج للصفحة الحالية.",
          en: "Hint to download a current-page critical resource immediately.",
        },
      },
      {
        term: "preconnect",
        definition: {
          ar: "فتح اتصال مبكر بأصل خارجي سيستخدم قريبًا.",
          en: "Opening an early connection to an external origin used soon.",
        },
      },
      {
        term: "prefetch",
        definition: {
          ar: "تنزيل خمول منخفض أولوية لمورد صفحة تالية محتملة.",
          en: "Idle low-priority download of a likely next-page resource.",
        },
      },
      {
        term: "المجموعة الفرعية (Subset)",
        definition: {
          ar: "ملف خط بحروف لغة أو نطاق لازم فقط.",
          en: "Font file with only needed language or range glyphs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '<link rel="preload" href="/fonts/arabic-400.woff2" as="font"\n      type="font/woff2" crossorigin>\n<link rel="preconnect" href="https://fonts.example.com" crossorigin>',
    quiz: [
      {
        questionAr: "preload لخط نزل مرتين في الشلال. السبب المرجح؟",
        questionEn:
          "A preloaded font downloaded twice in the waterfall. Likely cause?",
        optionsAr: [
          "الخط كبير",
          "الكاش يعمل",
          "عدم تطابق preload مع طلب الخط الفعلي في النوع أو crossorigin",
          "المتصفح يكرر عمدًا",
        ],
        optionsEn: [
          "The font is large",
          "Cache is working",
          "Preload mismatching the actual font request in type or crossorigin",
          "The browser duplicates deliberately",
        ],
        answer: 2,
        explanationAr:
          "إعادة استخدام preload تتطلب تطابقًا دقيقًا مع الطلب الحقيقي.",
        explanationEn:
          "Preload reuse requires exact matching with the real request.",
      },
      {
        questionAr: "font-display: swap أثره على النص والقفز؟",
        questionEn: "Effect of font-display: swap on text and shift?",
        optionsAr: [
          "نص مخفي حتى يصل الخط دائمًا",
          "لا تبديل أبدًا",
          "خط أصغر حجمًا",
          "نص احتياطي مقروء فورًا ثم تبديل قد يقفز إن اختلفت المقاسات",
        ],
        optionsEn: [
          "Text hidden until the font arrives, always",
          "No swap ever",
          "Smaller font file",
          "Readable fallback text immediately, then a swap that may shift if metrics differ",
        ],
        answer: 3,
        explanationAr:
          "swap يوازن قراءة مبكرة مقابل قفز تبديل يخفف باحتياطي قريب المقاسات.",
        explanationEn:
          "Swap balances early reading against swap shift softened by a metric-close fallback.",
      },
      {
        questionAr: "أصل خارجي قد يستخدم وقد لا، وغير مؤكد. تلميح أخف مناسب؟",
        questionEn:
          "An external origin that may or may not be used, uncertain. Suitable lighter hint?",
        optionsAr: [
          "dns-prefetch يحل الاسم فقط مقدمًا",
          "preload لكل موارده",
          "prefetch لصفحاته كلها",
          "preconnectات متعددة",
        ],
        optionsEn: [
          "dns-prefetch resolving the name only ahead",
          "Preload all its resources",
          "Prefetch all its pages",
          "Multiple preconnects",
        ],
        answer: 0,
        explanationAr: "كلفة أخف لاحتمال غير مؤكد بدل اتصال كامل قد يهدر.",
        explanationEn:
          "Cheaper cost for an uncertain possibility instead of a full connection that may waste.",
      },
      {
        questionAr: "preload لعشرين موردًا في رأس الصفحة نتيجته؟",
        questionEn: "Preloading twenty resources in the page head results in?",
        optionsAr: [
          "سرعة قصوى مضمونة",
          "منافسة تلغي الأولوية وتؤخر الحرجة فعلًا بينها",
          "كاش مثالي",
          "إلغاء الشبكة",
        ],
        optionsEn: [
          "Guaranteed maximum speed",
          "Competition canceling priority and delaying the truly critical among them",
          "Perfect cache",
          "No network needed",
        ],
        answer: 1,
        explanationAr: "الأولوية مورد نادر؛ إسرافها يضر أصحابها الحقيقيين.",
        explanationEn:
          "Priority is a scarce resource; wasting it harms its true owners.",
      },
    ],
  },
];
