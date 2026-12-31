import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "sbom-syft-spdx-cyclonedx",
    titleAr:
      "قائمة مكونات البرمجيات SBOM: Syft وصيغتا SPDX وCycloneDX من الصفر",
    titleEn:
      "Software Bill of Materials (SBOM): Syft, SPDX, and CycloneDX from Zero",
    summaryAr:
      "قائمة مكونات البرمجيات (Software Bill of Materials, SBOM) جرد رسمي بكل مكتبة وحزمة داخل منتجك بإصداراتها وتراخيصها. عند ظهور ثغرة كبرى تجيب SBOM خلال دقائق: هل نحن مصابون وأين؟ تتعلم توليدها بSyft، وصيغتي SPDX وCycloneDX، وربطها بفحص الثغرات وحفظها مع كل إصدار.",
    summaryEn:
      "A software bill of materials (SBOM) is an official inventory of every library and package inside your product with versions and licenses. When a major vulnerability drops, the SBOM answers in minutes: are we affected, and where? You learn generating it with Syft, the SPDX and CycloneDX formats, linking it to vulnerability scanning, and storing it with every release.",
    duration: "85 دقيقة",
    source: "https://www.cisa.gov/sbom",
    prerequisitesAr: [
      "درس التبعيات SCA وملفات القفل والتبعيات المتعدية.",
      "درس صور الحاويات وطبقاتها وحزم نظامها.",
    ],
    prerequisitesEn: [
      "The SCA lesson, lockfiles, and transitive dependencies.",
      "The container-image lesson, layers, and system packages.",
    ],
    objectivesAr: [
      "شرح SBOM ولماذا صارت متطلبًا تنظيميًا ومهنيًا.",
      "توليد SBOM بSyft من مشروع أو صورة حاوية.",
      "التمييز بين صيغتي SPDX وCycloneDX ومتى تختار كلًا.",
      "فحص SBOM نفسه بحثًا عن ثغرات بGrype أو Trivy.",
      "حفظ SBOM مع كل إصدار وربطه ببصمة القطعة.",
    ],
    objectivesEn: [
      "Explain SBOM and why it became a regulatory and professional requirement.",
      "Generate an SBOM with Syft from a project or container image.",
      "Distinguish SPDX and CycloneDX and when to choose each.",
      "Scan the SBOM itself for vulnerabilities with Grype or Trivy.",
      "Store the SBOM with every release bound to the artifact digest.",
    ],
    explanationAr: [
      "قائمة مكونات البرمجيات (Software Bill of Materials, SBOM) تشبه قائمة مكونات غذاء على علبة: كل مكتبة وحزمة ونظام داخل منتجك، بإصدارها الدقيق ومصدرها وترخيصها وبصمتها. دونها، عند إعلان ثغرة كبرى في مكتبة شهيرة — كما حدث مع Log4Shell — تبدأ فرق العالم بحثًا يدويًا مرعوبًا: أين نستخدمها؟ هل في منتج منسي؟ بSBOM محفوظة لكل إصدار يصبح الجواب استعلامًا في دقائق.",
      "صيغتان قياسيتان تهيمنان: SPDX من مؤسسة Linux، وُلدت لتوثيق التراخيص والامتثال القانوني وتوسعت للأمن، وCycloneDX من OWASP، وُلدت أمنية المنشأ وغنية ببيانات الثغرات والخدمات. كلتاهما JSON أو XML قابل للآلة، والاختيار غالبًا يفرضه عميل أو جهة تنظيمية؛ أدوات حديثة تولد الاثنتين من مصدر واحد فلا تجعل الاختيار معركة. الأهم من الصيغة: SBOM كاملة دقيقة مولدة آليًا من القطعة المشحونة نفسها لا مكتوبة يدويًا من ذاكرة.",
      "أداة Syft من Anchore تولد SBOM من مجلد مشروع أو صورة حاوية أو ملف أرشيف، وتقرأ مديري حزم وحزم أنظمة تشغيل معًا. ثم يفحص Grype أو Trivy الSBOM نفسه بحثًا عن ثغرات معروفة، فينفصل الجرد عن الحكم: SBOM وثيقة مكونات ثابتة لإصدار بعينه، وفحصها يعاد كلما تحدثت قواعد الثغرات دون إعادة بناء المنتج. هذا الفصل هو قوة الفكرة كلها.",
    ],
    explanationEn: [
      "A software bill of materials (SBOM) resembles a food ingredient label: every library, package, and system inside your product, with exact version, origin, license, and hash. Without it, when a major flaw in a famous library is announced — as with Log4Shell — teams worldwide begin a frightened manual hunt: where do we use it? In a forgotten product? With an SBOM stored per release, the answer is a query in minutes.",
      "Two standard formats dominate: SPDX from the Linux Foundation, born for license and legal compliance documentation and expanded into security, and CycloneDX from OWASP, security-born and rich in vulnerability and service data. Both are machine-readable JSON or XML, and choice is often dictated by a customer or regulator; modern tools generate both from one source, so do not make it a battle. More important than format: a complete accurate SBOM generated automatically from the shipped artifact itself, not hand-written from memory.",
      "Syft by Anchore generates an SBOM from a project directory, container image, or archive, reading package managers and OS packages together. Then Grype or Trivy scans the SBOM itself for known vulnerabilities, separating inventory from judgment: the SBOM is a fixed component document for an exact release, and scanning it repeats whenever vulnerability databases update without rebuilding the product. That separation is the idea's whole power.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: SBOM مبسّطة بيدك",
          en: "From zero: a miniature SBOM by hand",
        },
        paragraphs: {
          ar: [
            "قبل الأدوات، ابنِ SBOM مبسّطة بصيغة JSON لمشروع بثلاثة مكونات: اسم وإصدار وترخيص وبصمة. لاحظ أن كل مكون سجل مستقل قابل للاستعلام الآلي، وأن البصمة تربط السجل بملف بعينه لا باسم قابل للانتحال. هذا الهيكل نفسه، بمئات المكونات، ما تولده Syft آليًا.",
            "المحاكاة التالية مشغّلة فعليًا بمخرجات حرفية؛ Syft نفسه غير مثبّت في بيئة الدرس ومخرجاته لاحقًا توضيحية الشكل.",
          ],
          en: [
            "Before tools, build a miniature JSON SBOM for a three-component project: name, version, license, hash. Note each component is an independent machine-queryable record, and the hash binds the record to an exact file, not an impersonable name. This same structure, with hundreds of components, is what Syft generates automatically.",
            "The simulation below actually ran with literal output; Syft itself is not installed in the lesson environment and its later output is illustrative in shape.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# SBOM مبسّطة بصيغة CycloneDX مبسطة — توليد واستعلام\nimport json\nsbom = {\n    "bomFormat": "CycloneDX",\n    "specVersion": "1.5",\n    "components": [\n        {"name": "lodash", "version": "4.17.21", "licenses": ["MIT"]},\n        {"name": "express", "version": "4.19.2", "licenses": ["MIT"]},\n        {"name": "openssl", "version": "3.0.13", "licenses": ["Apache-2.0"]},\n    ],\n}\nprint(json.dumps(sbom, indent=2)[:120] + " ...")\n# استعلام الحادث: هل نستخدم lodash وبأي إصدار؟\nfor c in sbom["components"]:\n    if c["name"] == "lodash":\n        print(f"found: lodash {c[\'version\']} license={c[\'licenses\'][0]}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) هيكل CycloneDX بحقول الصيغة والإصدار. (2) ثلاثة مكونات باسم وإصدار وترخيص. (3) طباعة مقتطف من الوثيقة. (4) استعلام حادث يجيب فورًا عن وجود مكتبة وإصدارها — قيمة SBOM العملية في سطرين.",
            en: "Line by line: (1) CycloneDX structure with format and version fields. (2) three components with name, version, license. (3) print a document excerpt. (4) an incident query instantly answering a library's presence and version — SBOM's practical value in two lines.",
          },
          expectedOutput:
            '{\n  "bomFormat": "CycloneDX",\n  "specVersion": "1.5",\n  "components": [\n    {\n      "name": "lodash",\n ...\nfound: lodash 4.17.21 license=MIT',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "SBOM من القطعة المشحونة لا من النية",
            en: "SBOM from the shipped artifact, not intent",
          },
          body: {
            ar: "ولّد SBOM من الصورة أو الحزمة النهائية نفسها لا من ملفات تطوير قد تختلف عن المشحون. الجرد يجب أن يصف ما وصل العميل فعلًا.",
            en: "Generate the SBOM from the final image or package itself, not development files that may differ from what shipped. Inventory must describe what actually reached the customer.",
          },
        },
      },
      {
        title: {
          ar: "Syft في الأنبوب وحفظ SBOM مع الإصدار",
          en: "Syft in the pipeline and storing SBOM per release",
        },
        paragraphs: {
          ar: [
            "في الأنبوب: بعد بناء الصورة وفحصها، ولّد SBOM بSyft بصيغتيه، افحصه بGrype، واحفظه ملحقًا بالإصدار مربوطًا ببصمة الصورة. عند حادث مستقبلي تستعلم SBOM الإصدارات المنشورة كلها بدل إعادة بناء الماضي من ذاكرة الفريق.",
            "وتوقيع SBOM نفسه أو إرفاقه بتوقيع القطعة — درسنا التالي — يمنع العبث بقائمة المكونات لإخفاء مكتبة مثقوبة عن العملاء والمدققين.",
          ],
          en: [
            "In the pipeline: after building and scanning the image, generate the SBOM with Syft in both formats, scan it with Grype, and store it attached to the release bound to the image digest. At a future incident you query all published releases' SBOMs instead of reconstructing the past from team memory.",
            "Signing the SBOM itself or attaching it to the artifact signature — our next lesson — prevents tampering with the component list to hide a vulnerable library from customers and auditors.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# توليد SBOM وحفظه ملحقًا بالإصدار في الأنبوب\n- name: توليد SBOM بSyft\n  uses: anchore/sbom-action@v0\n  with:\n    image: myapp:${{ github.sha }}   # من الصورة المشحونة نفسها\n    format: cyclonedx-json\n    output-file: sbom.cdx.json\n- name: فحص SBOM بGrype\n  uses: anchore/scan-action@v6\n  with:\n    sbom: sbom.cdx.json              # فحص الجرد نفسه\n    severity-cutoff: high",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) توليد من صورة الالتزام المشحونة بصيغة CycloneDX. (2) فحص SBOM نفسه بعتبة عالية. (3) الحفظ ملحقًا بالإصدار خطوة لاحقة في أنبوبك. لم يُشغّل هنا لغياب الأدوات؛ المخرجات توضيحية.",
            en: "Line by line: (1) generate from the shipped commit image in CycloneDX. (2) scan the SBOM itself at a high cutoff. (3) storing attached to the release is a later pipeline step. Not run here without tools; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: sbom.cdx.json بمئات المكونات\n# فحص Grype: 0 عالية قابلة للإصلاح — نشر مع SBOM مرفقة",
        },
        callout: {
          kind: "note",
          title: {
            ar: "التراخيص نصف قيمة SBOM المنسي",
            en: "Licenses are SBOM's forgotten half-value",
          },
          body: {
            ar: "SBOM يكشف تراخيص مكوناتك كلها فتكتشف تعارضًا قانونيًا قبل شكوى أو تدقيق عميل، لا ثغرات فقط.",
            en: "An SBOM reveals all component licenses, surfacing legal conflicts before a complaint or customer audit — not only vulnerabilities.",
          },
        },
      },
      {
        title: {
          ar: "SPDX مقابل CycloneDX بلا تعصب",
          en: "SPDX vs CycloneDX without fanaticism",
        },
        paragraphs: {
          ar: [
            "SPDX أقدم وأقوى في توثيق التراخيص والامتثال ومتطلبات جهات حكومية كثيرة، وCycloneDX أغنى أمنيًا ببيانات ثغرات وخدمات وخصائص تشغيل. عمليًا: ولّد الصيغة التي يطلبها عملاؤك وجهاتك، أو الاثنتين معًا من Syft بكلفة شبه صفرية، وركز جهدك على اكتمال الجرد ودقته وحفظه مع كل إصدار — هناك القيمة لا في حرب الصيغ.",
            "وجودة SBOM تقاس بأسئلة: هل تشمل التبعيات المتعدية وحزم نظام التشغيل؟ هل الإصدارات دقيقة لا نطاقات؟ هل مربوطة ببصمة القطعة؟ SBOM ناقصة تعطي طمأنينة كاذبة عند الحادث أخطر من غيابها المعلن.",
          ],
          en: [
            "SPDX is older and stronger in license and compliance documentation and many government requirements; CycloneDX is security-richer with vulnerability, service, and operational property data. Practically: generate the format your customers and regulators ask for, or both from Syft at near-zero cost, and focus effort on inventory completeness, accuracy, and per-release storage — there lies the value, not format wars.",
            "SBOM quality is measured by questions: does it include transitive dependencies and OS packages? Are versions exact, not ranges? Is it bound to the artifact digest? An incomplete SBOM gives false reassurance at incident time, worse than declared absence.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# توليد الصيغتين من صورة واحدة بأمرين — للقراءة الموجهة\nsyft myapp:1.4.0 -o cyclonedx-json=sbom.cdx.json\nsyft myapp:1.4.0 -o spdx-json=sbom.spdx.json\n# ثم فحص الجرد دون إعادة بناء المنتج\ngrype sbom:sbom.cdx.json --fail-on high",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) توليد الصيغتين من الصورة نفسها. (3) فحص SBOM بعتبة عالية يفشل الأنبوب عند ثغرة قابلة للإصلاح. لم تُشغّل هنا لغياب الأدوات؛ المخرجات توضيحية الشكل.",
            en: "Line by line: (1-2) generate both formats from the same image. (3) scan the SBOM at high cutoff failing the pipeline on fixable flaws. Not run here without tools; output illustrative in shape.",
          },
          expectedOutput:
            "# مخرجات توضيحية: ملفا SBOM بمكونات متطابقة العدد\n# فحص نظيف عند العتبة — أو فشل موثق بثغرة محددة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "SBOM يدوية من الذاكرة وثيقة خيالية",
            en: "A hand-written SBOM from memory is fiction",
          },
          body: {
            ar: "الجرد اليدوي ينسى المتعدية وحزم النظام ويشيخ فورًا. توليد آلي من القطعة المشحونة في كل إصدار بلا استثناء.",
            en: "Manual inventory forgets transitive and OS packages and ages instantly. Automated generation from the shipped artifact every release, no exceptions.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "SPDX مقابل CycloneDX",
          en: "SPDX vs CycloneDX",
        },
        headers: {
          ar: ["الوجه", "SPDX", "CycloneDX"],
          en: ["Aspect", "SPDX", "CycloneDX"],
        },
        rows: [
          {
            cellsAr: [
              "المنشأ",
              "مؤسسة Linux، تراخيص وامتثال",
              "OWASP، أمن من المنشأ",
            ],
            cellsEn: [
              "Origin",
              "Linux Foundation, licenses and compliance",
              "OWASP, security-born",
            ],
          },
          {
            cellsAr: [
              "القوة",
              "توثيق تراخيص ومتطلبات حكومية",
              "بيانات ثغرات وخدمات غنية",
            ],
            cellsEn: [
              "Strength",
              "License docs, government requirements",
              "Rich vulnerability and service data",
            ],
          },
          {
            cellsAr: ["الصيغ", "JSON وXML ونصي", "JSON وXML وبروتوكولات أخرى"],
            cellsEn: ["Formats", "JSON, XML, tag-value", "JSON, XML, and more"],
          },
          {
            cellsAr: [
              "الاختيار العملي",
              "حين تطلبه جهة أو عميل",
              "حين التركيز أمني تشغيلي",
            ],
            cellsEn: [
              "Practical choice",
              "When a regulator or customer asks",
              "When focus is operational security",
            ],
          },
          {
            cellsAr: [
              "الحل الأسهل",
              "توليد الاثنتين من Syft",
              "توليد الاثنتين من Syft",
            ],
            cellsEn: [
              "Easiest solution",
              "Generate both from Syft",
              "Generate both from Syft",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "SBOM تولد ولا تحفظ مع الإصدار",
          en: "Generating SBOM but not storing it per release",
        },
        body: {
          ar: "عند الحادث تحتاج جرد الإصدارات المنشورة فعلًا لا أحدث بناء فقط. احفظ كل SBOM مربوطة ببصمة قطعتها.",
          en: "At incident time you need inventories of actually published releases, not only the latest build. Store every SBOM bound to its artifact digest.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "جرد ناقص المتعدية وحزم النظام",
          en: "Inventory missing transitive and OS packages",
        },
        body: {
          ar: "أخطر الثغرات تختبئ فيما لم تختره مباشرة. تأكد أن أداتك تجرد الطبقات كلها واختبر بمكون معروف.",
          en: "The worst flaws hide in what you never chose directly. Verify your tool inventories all layers and test with a known component.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "SBOM غير موقعة قابلة للعبث",
          en: "An unsigned SBOM can be tampered with",
        },
        body: {
          ar: "قائمة مكونات معدلة تخفي مكتبة مثقوبة عن مدقق. وقّع SBOM أو اربطها بتوقيع القطعة كما في الدرس التالي.",
          en: "An edited component list hides a vulnerable library from auditors. Sign the SBOM or bind it to the artifact signature as in the next lesson.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "استعلام حادث على SBOM",
          en: "Incident query on an SBOM",
        },
        prompt: {
          ar: "أُعلنت ثغرة حرجة في openssl قبل 3.0.14. اكتب استعلامًا أو خطوات على SBOM إصداراتك الثلاثة الأخيرة لتحديد المصاب منها وخطة ترقية.",
          en: "A critical flaw was announced in openssl before 3.0.14. Write a query or steps over your last three releases' SBOMs to identify affected ones and an upgrade plan.",
        },
        requirements: {
          ar: [
            "استعلام يحدد الإصدار المصاب لكل إصدار منتج",
            "خطة ترقية وإعادة إصدار",
            "إبلاغ عملاء متأثرين بصياغة مهنية",
          ],
          en: [
            "A query identifying the vulnerable version per product release",
            "Upgrade and re-release plan",
            "Professional affected-customer notification wording",
          ],
        },
        hint: {
          ar: "قارن الإصدار رقميًا لا نصيًا؛ 3.0.9 أقدم من 3.0.14 رغم مظهر النص.",
          en: "Compare versions numerically, not textually; 3.0.9 is older than 3.0.14 despite text appearance.",
        },
        solution: {
          language: "python",
          code: 'releases = {"1.4.0": "3.0.13", "1.4.1": "3.0.14", "1.3.9": "3.0.11"}\ndef ver(s): return tuple(int(x) for x in s.split("."))\nfor rel, ssl in releases.items():\n    print(rel, ssl, "مصاب" if ver(ssl) < ver("3.0.14") else "سليم")\n# المخرجات: 1.4.0 مصاب / 1.4.1 سليم / 1.3.9 مصاب',
          explanation: {
            ar: "الاستعلام الدقائقي هذا هو عائد SBOM كله: بدل بحث مرعوب أيامًا، قائمة إصدارات مصابة وخطة ترقية في جلسة واحدة.",
            en: "This minutes-long query is the SBOM's whole return: instead of a frightened multi-day hunt, a list of affected releases and an upgrade plan in one session.",
          },
        },
      },
      {
        title: {
          ar: "قيم جودة SBOM مورد",
          en: "Evaluate a vendor SBOM's quality",
        },
        prompt: {
          ar: "مورد أرسل SBOM بلا إصدارات دقيقة وبلا تبعيات متعدية وبلا بصمات. اكتب ردًا مهنيًا يطلب تحسينات محددة بمعايير قبول.",
          en: "A vendor sent an SBOM with no exact versions, no transitive dependencies, and no hashes. Write a professional reply requesting specific improvements with acceptance criteria.",
        },
        requirements: {
          ar: [
            "نواقص محددة بأثر كل منها",
            "معايير قبول قابلة للتحقق",
            "موعد وربط بتجديد العقد",
          ],
          en: [
            "Specific gaps with each one's impact",
            "Verifiable acceptance criteria",
            "A date tied to contract renewal",
          ],
        },
        hint: {
          ar: "اطلب توليدًا آليًا من القطعة المشحونة بصيغة قياسية وربطًا ببصمة الإصدار، لا وعودًا عامة بتحسين الجودة.",
          en: "Ask for automated generation from the shipped artifact in a standard format bound to the release digest, not vague quality promises.",
        },
        solution: {
          language: "text",
          code: "# نطلب: إصدارات دقيقة، تبعيات متعدية وحزم نظام، بصمات مكونات\n# صيغة SPDX أو CycloneDX مولدة آليًا من القطعة المشحونة\n# قبول: استعلام مكتبة معروفة يعيد إصدارها الدقيق خلال دقائق",
          explanation: {
            ar: "معايير قبول قابلة للاختبار تحول طلب الجودة من ذوق إلى عقد: استعلام معروف النتيجة يثبت اكتمال الجرد أو يكشف نقصه.",
            en: "Testable acceptance criteria turn a quality request from taste into contract: a known-answer query proves inventory completeness or exposes its gaps.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SBOM جرد رسمي بمكونات منتجك يجيب عند الحادث خلال دقائق: مصابون أم لا وأين.",
      "Syft يولدها آليًا من القطعة المشحونة، وGrype أو Trivy يفحص الجرد نفسه.",
      "SPDX للتراخيص والامتثال وCycloneDX للأمن، وتوليد الاثنتين أسهل من حرب الصيغ.",
      "احفظ SBOM مع كل إصدار مربوطة ببصمة القطعة ووقّعها ضد العبث.",
      "اكتمال الجرد — متعدية وحزم نظام وإصدارات دقيقة — أهم من الصيغة المختارة.",
    ],
    takeawaysEn: [
      "An SBOM is an official component inventory answering at incident time in minutes: affected or not, and where.",
      "Syft generates it automatically from the shipped artifact; Grype or Trivy scans the inventory itself.",
      "SPDX for licenses and compliance, CycloneDX for security; generating both beats format wars.",
      "Store the SBOM with every release bound to the artifact digest and sign it against tampering.",
      "Inventory completeness — transitive, OS packages, exact versions — matters more than chosen format.",
    ],
    glossary: [
      {
        term: "SBOM",
        termAr: "قائمة مكونات البرمجيات",
        definition: {
          ar: "جرد رسمي بمكونات منتج وإصداراتها وتراخيصها وبصماتها.",
          en: "An official inventory of a product's components, versions, licenses, and hashes.",
        },
      },
      {
        term: "SPDX",
        termAr: "صيغة SPDX",
        definition: {
          ar: "معيار قائمة مكونات من مؤسسة Linux قوي في التراخيص.",
          en: "Linux Foundation SBOM standard strong in licenses.",
        },
      },
      {
        term: "CycloneDX",
        termAr: "صيغة CycloneDX",
        definition: {
          ar: "معيار قائمة مكونات من OWASP غني ببيانات الأمن.",
          en: "OWASP SBOM standard rich in security data.",
        },
      },
      {
        term: "Syft",
        termAr: "أداة Syft",
        definition: {
          ar: "مولد SBOM من مشاريع وصور حاويات من Anchore.",
          en: "Anchore's SBOM generator from projects and container images.",
        },
      },
      {
        term: "Component",
        termAr: "المكون",
        definition: {
          ar: "مكتبة أو حزمة واحدة داخل منتج بإصدار دقيق.",
          en: "One library or package inside a product at an exact version.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# SBOM مبسّطة واستعلام حادث\nimport json\nsbom = {"bomFormat": "CycloneDX", "components": [\n    {"name": "lodash", "version": "4.17.21", "licenses": ["MIT"]},\n    {"name": "openssl", "version": "3.0.13", "licenses": ["Apache-2.0"]},\n]}\nprint(f"components={len(sbom[\'components\'])}")\nfor c in sbom["components"]:\n    if c["name"] == "openssl":\n        print(f"found: openssl {c[\'version\']} -> check against CVE database")\n# المخرجات الحرفية عند التشغيل:\n# components=2\n# found: openssl 3.0.13 -> check against CVE database',
    quiz: [
      {
        questionAr: "قيمة SBOM العملية الأكبر تظهر عند:",
        questionEn: "An SBOM's greatest practical value appears when:",
        optionsAr: [
          "إعلان ثغرة كبرى في مكتبة: جواب دقائق عن الإصابة ومواضعها",
          "تصميم شعار المنتج، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "كتابة وثائق التسويق، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "اختيار ألوان الواجهة، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "A major library flaw is announced: a minutes-long answer on exposure and locations",
          "Designing the product logo in all cases and contexts without any exception",
          "Writing marketing documents whatever the system size or runtime environment",
          "Choosing interface colors as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "الجرد المحفوظ لكل إصدار يحول بحثًا مرعوبًا أيامًا إلى استعلام دقائق.",
        explanationEn:
          "Per-release stored inventory turns a frightened multi-day hunt into a minutes-long query.",
      },
      {
        questionAr: "SBOM يجب أن تولد من:",
        questionEn: "An SBOM should be generated from:",
        optionsAr: [
          "ذاكرة أقدم مطور في الفريق، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "القطعة المشحونة نفسها آليًا في كل إصدار",
          "قائمة أمنيات المكونات المخططة، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "وثائق تسويق المورد، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "The oldest developer's memory in all cases and contexts without any exception",
          "The shipped artifact itself, automatically, every release",
          "A wish list of planned components whatever the system size or runtime environment",
          "Vendor marketing documents as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "الجرد يصف ما وصل العميل فعلًا بما فيه المتعدية وحزم النظام، لا النية.",
        explanationEn:
          "Inventory describes what actually reached the customer including transitive and OS packages, not intent.",
      },
      {
        questionAr: "فصل الجرد عن فحص الثغرات يعني:",
        questionEn: "Separating inventory from vulnerability scanning means:",
        optionsAr: [
          "إعادة بناء المنتج عند كل تحديث قاعدة ثغرات، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "عدم فحص الثغرات أبدًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "إعادة فحص SBOM المحفوظة كلما تحدثت القواعد دون إعادة بناء",
          "حذف SBOM بعد أول فحص، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Rebuilding the product at every database update in all cases and contexts without any exception",
          "Never scanning for vulnerabilities whatever the system size or runtime environment",
          "Rescanning the stored SBOM whenever databases update, without rebuilding",
          "Deleting the SBOM after first scan as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr:
          "وثيقة مكونات ثابتة لإصدار بعينه يعاد حكمها بمعرفة أحدث دون لمس المنتج.",
        explanationEn:
          "A fixed component document for an exact release is rejudged with newer knowledge without touching the product.",
      },
      {
        questionAr: "أخطر نقص في SBOM:",
        questionEn: "The most dangerous SBOM gap:",
        optionsAr: [
          "غياب شعار الشركة منها، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "كونها بصيغة JSON لا XML، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "طول اسم ملفها، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "نقص التبعيات المتعدية وحزم النظام فيختبئ الخطر فيما لم تختره",
        ],
        optionsEn: [
          "Missing company logo in all cases and contexts without any exception",
          "Being JSON rather than XML whatever the system size or runtime environment",
          "Its filename length as an absolute rule allowing no tuning, graduation, or review",
          "Missing transitive and OS packages, hiding danger in what you never chose",
        ],
        answer: 3,
        explanationAr:
          "طمأنينة كاذبة عند الحادث أخطر من غياب معلن؛ الاكتمال روح الجرد.",
        explanationEn:
          "False reassurance at incident time is worse than declared absence; completeness is inventory's soul.",
      },
    ],
  },
  {
    slug: "artifact-signing-cosign-sigstore",
    titleAr: "توقيع القطع والتحقق: Cosign وSigstore من الصفر",
    titleEn: "Artifact Signing and Verification: Cosign and Sigstore from Zero",
    summaryAr:
      "كيف يعرف عميلك أن الصورة التي يشغلها هي صورتك فعلًا لا نسخة عبث بها مهاجم؟ التوقيع الرقمي للقطع (Artifact Signing) يربط القطعة بهوية بانيها تشفيريًا. تتعلم Cosign من مشروع Sigstore، والتوقيع بلا مفاتيح (Keyless) بهوية OIDC وسجل شفافية، والتحقق قبل النشر والتشغيل.",
    summaryEn:
      "How does your customer know the image they run is truly yours, not a tampered copy? Artifact signing binds an artifact to its builder's identity cryptographically. You learn Cosign from the Sigstore project, keyless signing with OIDC identity and a transparency log, and verification before deployment and runtime.",
    duration: "90 دقيقة",
    source: "https://docs.sigstore.dev/",
    prerequisitesAr: [
      "درس SBOM ودرس تحصين CI وهوية OIDC المؤقتة.",
      "فكرة البصمة التشفيرية للملفات والصور.",
    ],
    prerequisitesEn: [
      "The SBOM lesson and CI hardening with temporary OIDC identity.",
      "The idea of cryptographic hashes for files and images.",
    ],
    objectivesAr: [
      "شرح التوقيع الرقمي: مفتاح خاص يوقع وعام يتحقق وبصمة تربط.",
      "توقيع صورة بCosign بلا مفاتيح بهوية الأنبوب OIDC.",
      "التحقق من توقيع بشروط هوية دقيقة قبل النشر.",
      "فهم سجل الشفافية ودوره في كشف التوقيعات المزورة.",
      "التمييز بين توقيع بمفتاح مدار وتوقيع بلا مفاتيح.",
    ],
    objectivesEn: [
      "Explain digital signatures: private key signs, public verifies, hash binds.",
      "Sign an image with Cosign keyless using pipeline OIDC identity.",
      "Verify a signature with precise identity conditions before deployment.",
      "Understand the transparency log's role in exposing forged signatures.",
      "Distinguish managed-key signing from keyless signing.",
    ],
    explanationAr: [
      "التوقيع الرقمي (Digital Signature) ختم تشفيري: مفتاح خاص (Private Key) يوقع بصمة القطعة، وأي شخص بمفتاحك العام (Public Key) يتحقق أن التوقيع صدر منك وأن القطعة لم تتغير بايتًا واحدًا منذ التوقيع. طبّق ذلك على صورة حاوية أو حزمة برمجية فيعرف المستهلك: هذه القطعة بناها من يدعي، ولم يعبث بها وسيط أو سجل مخترق. دون توقيع، الثقة اسم ووسم يمكن انتحالهما.",
      "المشكلة التاريخية إدارة المفاتيح: مفتاح خاص طويل العمر يجب حمايته وتدويره وإلغاؤه عند التسرب، وفرق كثيرة أخطأت فتسربت مفاتيح توقيعها. مشروع Sigstore قلب المعادلة بالتوقيع بلا مفاتيح (Keyless Signing): أداة Cosign تطلب شهادة قصيرة العمر لدقائق من سلطة Fulcio بناء على هوية OIDC لأنبوبك، توقع بها، وتسجل التوقيع في سجل شفافية عام (Transparency Log) اسمه Rekor لا يمكن تعديله بصمت. لا مفتاح طويل يسرق، وكل توقيع مربوط بهوية أنبوب محددة ومسجل علنًا.",
      "لكن توقيعًا لا يتحقق منه أحد زخرفة. القيمة تتحقق عند بوابات التحقق (Verification): قبل النشر يتحقق الأنبوب أو منصة التشغيل أن توقيع الصورة صادر من مستودعك وفرعك وأنبوبك تحديدًا، فيرفض أي صورة غريبة أو معدلة. توقيع بلا تحقق كقفل بلا باب، وتحقق بشروط هوية واسعة كحارس يقبل أي بطاقة.",
    ],
    explanationEn: [
      "A digital signature is a cryptographic seal: a private key signs the artifact's hash, and anyone with your public key verifies the signature came from you and the artifact has not changed one byte since signing. Apply it to a container image or software package and the consumer knows: this artifact was built by who claims, untampered by intermediary or compromised registry. Without signing, trust is a name and tag anyone can impersonate.",
      "The historical problem is key management: a long-lived private key must be protected, rotated, and revoked on leak, and many teams erred and leaked signing keys. The Sigstore project flipped the equation with keyless signing: Cosign requests a minutes-lived certificate from the Fulcio authority based on your pipeline's OIDC identity, signs with it, and records the signature in a public transparency log called Rekor that cannot be silently edited. No long-lived key to steal, and every signature binds to a specific pipeline identity, publicly logged.",
      "But a signature nobody verifies is decoration. Value materializes at verification gates: before deployment, the pipeline or runtime platform checks the image signature came from your repository, branch, and workflow specifically, rejecting any foreign or modified image. Signing without verification is a lock with no door; verification with broad identity conditions is a guard accepting any card.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: بصمة وتوقيع بمحاكاة",
          en: "From zero: hash and signature by simulation",
        },
        paragraphs: {
          ar: [
            "قبل الأدوات، افهم الربط: بصمة القطعة تتغير بأي تعديل، والتوقيع يربط البصمة بهوية الموقع. المحاكاة التالية بحساب بصمة SHA-256 لملفين متطابقين ثم معدّل، لترى حساسية البصمة بيدك. التوقيع الحقيقي يضيف تشفيرًا بالمفتاح الخاص فوق هذه البصمة وشهادة هوية فوقه.",
            "المحاكاة مشغّلة فعليًا بمخرجات حرفية؛ Cosign نفسه غير مثبّت هنا ومخرجاته لاحقًا توضيحية الشكل.",
          ],
          en: [
            "Before tools, grasp the binding: an artifact's hash changes with any modification, and the signature binds that hash to the signer's identity. The simulation computes SHA-256 hashes of identical then modified files so you see hash sensitivity by hand. Real signing adds private-key cryptography over this hash and an identity certificate above it.",
            "The simulation actually ran with literal output; Cosign itself is not installed here and its later output is illustrative in shape.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حساسية البصمة: تعديل بايت واحد يغير كل شيء\nimport hashlib\noriginal = b"myapp release 1.4.0"\ntampered = b"myapp release 1.4.0 "  # مسافة واحدة زائدة\nh1 = hashlib.sha256(original).hexdigest()\nh2 = hashlib.sha256(tampered).hexdigest()\nprint("original:", h1[:16])\nprint("tampered:", h2[:16])\nprint("match:", h1 == h2)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) محتوى أصلي ومعدل بمسافة واحدة. (2) بصمة SHA-256 لكل منهما. (3) البصمتان مختلفتان تمامًا رغم تشابه المحتوى. التوقيع يوقع البصمة الأصلية فيكشف أي عبث لاحق مهما صغر.",
            en: "Line by line: (1) original content and one-space-modified copy. (2) SHA-256 hash of each. (3) hashes differ completely despite similar content. The signature signs the original hash, exposing any later tampering however small.",
          },
          expectedOutput:
            "original: eaa717f7ff3f750e\ntampered: 62ed862df36d3992\nmatch: False",
        },
        callout: {
          kind: "note",
          title: {
            ar: "البصمة وحدها لا تثبت المصدر",
            en: "A hash alone does not prove origin",
          },
          body: {
            ar: "مهاجم يعدل القطعة ويعيد حساب بصمتها وينشرهما معًا. التوقيع بهوية موثقة هو ما يربط البصمة ببانيها الحقيقي.",
            en: "An attacker modifies the artifact, recomputes its hash, and publishes both. Identity-bound signing is what ties the hash to its real builder.",
          },
        },
      },
      {
        title: {
          ar: "Cosign بلا مفاتيح في الأنبوب",
          en: "Keyless Cosign in the pipeline",
        },
        paragraphs: {
          ar: [
            "في GitHub Actions: وظيفة نشر بصلاحية id-token تطلب هوية OIDC، وCosign يوقع بصمة الصورة بشهادة Fulcio قصيرة مربوطة بمستودعك وأنبوبك، ويسجل في Rekor، ويدفع التوقيع بجانب الصورة في السجل. لا سر توقيع مخزن في أي مكان، وهذه هي النقلة: ألغينا المفتاح الطويل الذي كان أخطر سر في المصنع.",
            "وقّع البصمة لا الوسم: الوسم يتحرك لصورة أخرى غدًا، والبصمة تثبت القطعة بعينها التي فحصتها وبنيت SBOM لها.",
          ],
          en: [
            "In GitHub Actions: a deploy job with id-token permission requests OIDC identity, Cosign signs the image digest with a short Fulcio certificate bound to your repository and workflow, logs to Rekor, and pushes the signature beside the image in the registry. No signing secret stored anywhere — that is the leap: we eliminated the long-lived key that was the factory's most dangerous secret.",
            "Sign the digest, not the tag: tags move to another image tomorrow; the digest pins the exact artifact you scanned and built an SBOM for.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# توقيع صورة بCosign بلا مفاتيح بهوية الأنبوب\njobs:\n  sign:\n    runs-on: ubuntu-latest\n    permissions:\n      id-token: write        # هوية OIDC للشهادة قصيرة العمر\n      packages: write        # دفع التوقيع بجانب الصورة\n    steps:\n      - uses: sigstore/cosign-installer@v3\n      - name: توقيع بصمة الصورة\n        run: cosign sign --yes ghcr.io/org/myapp@sha256:<digest>",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) صلاحيتا هوية ودفع توقيع فقط. (2) تثبيت Cosign. (3) توقيع بصمة الصورة بلا مفتاح مخزن، بشهادة مربوطة بهوية الأنبوب ومسجلة في سجل الشفافية. البصمة عنصر نائب توضيحي. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) only identity and signature-push permissions. (2) install Cosign. (3) sign the image digest with no stored key, certificate bound to pipeline identity, logged in the transparency log. Digest is an illustrative placeholder. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: توقيع مسجل في Rekor برقم إدخال\n# الشهادة: هوية أنبوب org/my-app فرع رئيسي — صالحة دقائق",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "وقّع SBOM وإثبات المنشأ مع الصورة",
            en: "Sign SBOM and provenance with the image",
          },
          body: {
            ar: "Cosign يرفق توقيعات وشهادات (Attestations) للSBOM وإثبات المنشأ بجانب الصورة، فيتحقق المستهلك من الحزمة كلها دفعة واحدة.",
            en: "Cosign attaches signatures and attestations for SBOM and provenance beside the image, so consumers verify the whole bundle at once.",
          },
        },
      },
      {
        title: {
          ar: "التحقق بشروط هوية دقيقة",
          en: "Verification with precise identity conditions",
        },
        paragraphs: {
          ar: [
            "أمر التحقق يحدد الهوية المتوقعة بدقة: مستودعك وأنبوب الإصدار وجهة إصدار الشهادة. صورة موقعة من مستودع آخر — ولو توقيعها سليم تشفيريًا — ترفض لأنها ليست منك. هذا هو الفرق بين «موقعة» و«موقعة منا»، وهو الفرق الذي يهم فعلًا.",
            "ضع التحقق بوابة قبل النشر وفي سياسة قبول التشغيل كما في وحدة السياسات، فيصبح التوقيع شرط تشغيل لا وثيقة أرشيف.",
          ],
          en: [
            "The verify command specifies expected identity precisely: your repository, release workflow, and certificate issuer. An image signed by another repository — even cryptographically valid — is rejected because it is not from you. That is the difference between 'signed' and 'signed by us', the difference that actually matters.",
            "Place verification as a pre-deploy gate and in runtime admission policy as in the policy unit, making signature a condition of running, not an archive document.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# تحقق دقيق الهوية قبل النشر — للقراءة الموجهة\ncosign verify ghcr.io/org/myapp@sha256:<digest> \\\n  --certificate-identity-regexp "https://github.com/org/my-app/.github/workflows/release.yml@refs/heads/main" \\\n  --certificate-oidc-issuer "https://token.actions.githubusercontent.com"',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تحقق من بصمة الصورة بعينها. (2) هوية الشهادة المتوقعة: مستودعك وأنبوب إصدارك وفرعك الرئيسي حرفيًا. (3) جهة إصدار هوية GitHub. أي انحراف يفشل التحقق ويرفض النشر. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) verify the exact image digest. (2) expected certificate identity: your repository, release workflow, and main branch literally. (3) GitHub identity issuer. Any deviation fails verification and blocks deployment. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: Verification successful — هوية مطابقة\n# صورة من مستودع آخر: فشل تحقق رغم سلامة التوقيع تشفيريًا",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحقق واسع الهوية قبول لأي موقع",
            en: "Broad-identity verification accepts any signer",
          },
          body: {
            ar: "شرط هوية مثل أي مستودع على GitHub يعني أي غريب يوقع صورته فيمر. الدقة في الهوية المتوقعة هي الأمان كله.",
            en: "An identity condition like any GitHub repository means any stranger signs their image and passes. Precision in expected identity is the whole security.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "توقيع بمفتاح مدار مقابل بلا مفاتيح",
          en: "Managed-key vs keyless signing",
        },
        headers: {
          ar: ["الوجه", "مفتاح مدار", "بلا مفاتيح Sigstore"],
          en: ["Aspect", "Managed key", "Keyless Sigstore"],
        },
        rows: [
          {
            cellsAr: [
              "السر المحفوظ",
              "مفتاح خاص طويل يجب حمايته",
              "لا مفتاح طويل أصلًا",
            ],
            cellsEn: [
              "Stored secret",
              "Long-lived private key to protect",
              "No long-lived key at all",
            ],
          },
          {
            cellsAr: [
              "الهوية",
              "مالك المفتاح ضمنيًا",
              "هوية أنبوب OIDC صريحة بشهادة",
            ],
            cellsEn: [
              "Identity",
              "Key owner implicitly",
              "Explicit pipeline OIDC identity in certificate",
            ],
          },
          {
            cellsAr: [
              "التسرب",
              "كارثة إلغاء وتدوير واسعة",
              "شهادة دقائق تموت وحدها",
            ],
            cellsEn: [
              "Leak impact",
              "Wide revocation and rotation disaster",
              "Minutes-lived certificate dies alone",
            ],
          },
          {
            cellsAr: [
              "الشفافية",
              "سجلات داخلية إن وجدت",
              "سجل Rekor عام لا يعدل بصمت",
            ],
            cellsEn: [
              "Transparency",
              "Internal logs if any",
              "Public Rekor log, not silently editable",
            ],
          },
          {
            cellsAr: [
              "الملاءمة",
              "بيئات معزولة بلا إنترنت",
              "أنابيب سحابية بهوية OIDC",
            ],
            cellsEn: [
              "Fit",
              "Air-gapped environments",
              "Cloud pipelines with OIDC identity",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توقيع بلا بوابة تحقق",
          en: "Signing with no verification gate",
        },
        body: {
          ar: "توقيع لا يفحصه أحد عند النشر أو التشغيل زخرفة أرشيف. التحقق شرط قبول القطعة.",
          en: "A signature nobody checks at deploy or runtime is archive decoration. Verification is the artifact acceptance condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توقيع الوسم المتحرك لا البصمة",
          en: "Signing the moving tag, not the digest",
        },
        body: {
          ar: "الوسم يشير غدًا لصورة أخرى لم توقعها. وقّع بصمة القطعة المفحوصة بعينها دائمًا.",
          en: "Tomorrow the tag points to another image you never signed. Always sign the exact scanned artifact digest.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "هوية تحقق واسعة النطاق",
          en: "Over-broad verification identity",
        },
        body: {
          ar: "قبول أي موقع على منصة يعني قبول الغرباء. مستودع وأنبوب وفرع وجهة إصدار بدقة حرفية.",
          en: "Accepting any signer on a platform accepts strangers. Repository, workflow, branch, and issuer with literal precision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صمم سلسلة توقيع وتحقق لإصدار",
          en: "Design a sign-and-verify release chain",
        },
        prompt: {
          ar: "صمم خطوات إصدار صورة: بناء وفحص وSBOM وتوقيع وتحقق قبل نشر، بصلاحيات كل وظيفة وهوية التحقق الدقيقة.",
          en: "Design image release steps: build, scan, SBOM, sign, verify before deploy, with each job's permissions and precise verification identity.",
        },
        requirements: {
          ar: [
            "ترتيب خطوات مبرر",
            "صلاحيات دنيا لكل وظيفة",
            "شرط هوية تحقق حرفي",
          ],
          en: [
            "Justified step order",
            "Least privilege per job",
            "Literal verification identity condition",
          ],
        },
        hint: {
          ar: "وقّع بعد الفحص لا قبله حتى يعني التوقيع قطعة مفحوصة، وتحقق قبل النشر مباشرة لا في خطوة مبكرة منسية.",
          en: "Sign after scanning so the signature means a scanned artifact; verify immediately before deployment, not in an early forgotten step.",
        },
        solution: {
          language: "text",
          code: "# بناء وفحص وSBOM بقراءة فقط ← توقيع بصمة بهوية أنبوب إصدار\n# تحقق هوية حرفية ← نشر ببيئة محمية\n# أي فشل في سلسلة: لا نشر، وتنبيه بموضع الانكسار",
          explanation: {
            ar: "الترتيب يجعل التوقيع شهادة على قطعة مفحوصة موثقة المكونات، والتحقق الأخير بوابة لا يمكن تخطيها بالنسيان.",
            en: "Ordering makes the signature attest a scanned, inventoried artifact, and final verification a gate that cannot be skipped by forgetting.",
          },
        },
      },
      {
        title: {
          ar: "سيناريو سجل مخترق",
          en: "Compromised registry scenario",
        },
        prompt: {
          ar: "سجل صور اخترق واستبدلت صورة إصدارك بنسخة خبيثة بنفس الوسم. اشرح كيف يكشف التوقيع والتحقق بالبصمة العبث، وما حدود الحماية.",
          en: "A registry was compromised and your release image replaced with a malicious copy under the same tag. Explain how digest signing and verification expose the tampering, and protection limits.",
        },
        requirements: {
          ar: [
            "كشف العبث بفشل تحقق البصمة أو الهوية",
            "حدود: ماذا لو اخترق الأنبوب نفسه",
            "إجراءات استجابة فورية",
          ],
          en: [
            "Tampering exposed by digest or identity verification failure",
            "Limits: what if the pipeline itself is compromised",
            "Immediate response actions",
          ],
        },
        hint: {
          ar: "المهاجم لا يملك هوية أنبوبك فلا يستطيع توقيعًا يمر بشرط هويتك الدقيق، لكن اختراق الأنبوب نفسه معركة أخرى.",
          en: "The attacker lacks your pipeline identity so cannot produce a signature passing your precise identity condition, but pipeline compromise itself is another battle.",
        },
        solution: {
          language: "text",
          code: "# الصورة المستبدلة بصمتها مختلفة وتوقيعها غائب أو بهوية غريبة\n# بوابة التحقق ترفض النشر وتنبه — العبث مكشوف قبل التشغيل\n# الحد: أنبوب مخترق يوقع خبثًا بهويتك؛ علاجه تحصين CI وسجل الشفافية",
          explanation: {
            ar: "التوقيع يحمي سلامة القطعة ومصدرها بعد البناء، ولا يدعي حماية بناء مخترق من المنبع؛ الطبقات تكمل بعضها.",
            en: "Signing protects artifact integrity and origin after build and does not claim to protect a source-compromised build; layers complement each other.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التوقيع يربط بصمة القطعة بهوية بانيها فيكشف أي عبث بايت واحد.",
      "Cosign بلا مفاتيح يلغي المفتاح الطويل بشهادة OIDC دقائق وسجل Rekor عام.",
      "وقّع بصمة القطعة المفحوصة لا وسمها المتحرك.",
      "التحقق بشروط هوية حرفية بوابة نشر وتشغيل، وإلا فالتوقيع زخرفة.",
      "توقيع SBOM وإثبات المنشأ مع القطعة يكمل حزمة ثقة المستهلك.",
    ],
    takeawaysEn: [
      "Signing binds artifact hash to builder identity, exposing any one-byte tampering.",
      "Keyless Cosign eliminates the long-lived key with minutes-lived OIDC certificates and public Rekor log.",
      "Sign the scanned artifact's digest, not its moving tag.",
      "Verification with literal identity conditions gates deployment and runtime, else signing is decoration.",
      "Signing SBOM and provenance with the artifact completes the consumer trust bundle.",
    ],
    glossary: [
      {
        term: "Artifact Signing",
        termAr: "توقيع القطع",
        definition: {
          ar: "ربط بصمة قطعة بهوية بانيها بتوقيع رقمي قابل للتحقق.",
          en: "Binding an artifact hash to builder identity with a verifiable digital signature.",
        },
      },
      {
        term: "Keyless Signing",
        termAr: "التوقيع بلا مفاتيح",
        definition: {
          ar: "توقيع بشهادة هوية قصيرة العمر دون مفتاح طويل محفوظ.",
          en: "Signing with a short-lived identity certificate, no stored long-lived key.",
        },
      },
      {
        term: "Sigstore / Cosign",
        termAr: "مشروع Sigstore وأداة Cosign",
        definition: {
          ar: "منظومة توقيع مفتوحة وأداتها لتوقيع القطع والتحقق.",
          en: "Open signing ecosystem and its artifact sign/verify tool.",
        },
      },
      {
        term: "Transparency Log",
        termAr: "سجل الشفافية",
        definition: {
          ar: "سجل عام لا يعدل بصمت يوثق كل توقيع كRekor.",
          en: "A public tamper-evident log recording every signature, like Rekor.",
        },
      },
      {
        term: "Attestation",
        termAr: "الشهادة المرفقة",
        definition: {
          ar: "بيان موقع مرفق بقطعة كSBOM أو إثبات منشأ.",
          en: "A signed statement attached to an artifact, like SBOM or provenance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بصمة وتوقيع محاكاة: عبث بايت واحد يكشف\nimport hashlib\ndef digest(data): return hashlib.sha256(data).hexdigest()[:16]\nartifact = b"myapp:1.4.0 layers..."\nsigned_digest = digest(artifact)\nprint("signed digest:", signed_digest)\nprint("verify original:", digest(artifact) == signed_digest)\nprint("verify tampered:", digest(artifact + b"x") == signed_digest)\n# المخرجات الحرفية عند التشغيل:\n# signed digest: a3cf6f5bc1f87c52\n# verify original: True\n# verify tampered: False',
    quiz: [
      {
        questionAr: "التوقيع الرقمي للقطعة يثبت:",
        questionEn: "An artifact digital signature proves:",
        optionsAr: [
          "مصدرها من موقع محدد وسلامتها من العبث منذ التوقيع",
          "أن القطعة خالية من الثغرات تمامًا",
          "أنها أسرع إصدار متاح",
          "أن ترخيصها مفتوح المصدر",
        ],
        optionsEn: [
          "Its origin from a specific signer and integrity since signing",
          "The artifact is completely vulnerability-free",
          "It is the fastest available release",
          "Its license is open source",
        ],
        answer: 0,
        explanationAr:
          "المصدر والسلامة لا الجودة: قطعة مثقوبة موقعة بصدق تبقى مثقوبة لكن معروفة المصدر.",
        explanationEn:
          "Origin and integrity, not quality: an honestly signed vulnerable artifact stays vulnerable but known-origin.",
      },
      {
        questionAr: "ميزة التوقيع بلا مفاتيح الجوهرية:",
        questionEn: "Keyless signing's core advantage:",
        optionsAr: [
          "لا يحتاج تحققًا من المستهلك",
          "شهادة هوية دقائق وسجل شفافية بدل مفتاح طويل يسرق",
          "يعمل بلا هوية إطلاقًا",
          "يلغي الحاجة لبصمة القطعة",
        ],
        optionsEn: [
          "Needs no consumer verification",
          "Minutes-lived identity certificate and transparency log instead of a stealable long-lived key",
          "Works with no identity at all",
          "Eliminates the artifact digest need",
        ],
        answer: 1,
        explanationAr:
          "أخطر سر في المصنع — مفتاح التوقيع الطويل — لم يعد موجودًا أصلًا.",
        explanationEn:
          "The factory's most dangerous secret — the long-lived signing key — no longer exists.",
      },
      {
        questionAr: "تحقق يقبل أي توقيع من منصة GitHub يعني:",
        questionEn:
          "Verification accepting any GitHub-platform signature means:",
        optionsAr: [
          "أمانًا أقصى بلا استثناء",
          "سرعة نشر مضاعفة",
          "قبول صور غرباء موقعة بهوياتهم كأنها منك",
          "إلغاء الحاجة لسجل شفافية",
        ],
        optionsEn: [
          "Maximum security without exception",
          "Doubled deployment speed",
          "Accepting strangers' images signed with their identities as if yours",
          "No need for a transparency log",
        ],
        answer: 2,
        explanationAr:
          "«موقعة» لا تساوي «موقعة منا»؛ دقة الهوية المتوقعة هي الأمان كله.",
        explanationEn:
          "'Signed' does not equal 'signed by us'; expected-identity precision is the whole security.",
      },
      {
        questionAr: "وقّع البصمة لا الوسم لأن:",
        questionEn: "Sign the digest, not the tag, because:",
        optionsAr: [
          "البصمة أقصر من الوسم، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "الوسوم ممنوعة في السجلات، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "البصمة تخفي اسم المنتج، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "الوسم يتحرك لصورة أخرى والبصمة تثبت القطعة بعينها",
        ],
        optionsEn: [
          "Digests are shorter than tags in all cases and contexts without any exception",
          "Tags are banned in registries whatever the system size or runtime environment",
          "Digests hide the product name as an absolute rule allowing no tuning, graduation, or review",
          "Tags move to another image while digests pin the exact artifact",
        ],
        answer: 3,
        explanationAr:
          "التوقيع يجب أن يلتصق بالقطعة المفحوصة نفسها لا باسم قابل لإعادة التوجيه.",
        explanationEn:
          "The signature must stick to the scanned artifact itself, not a repointable name.",
      },
    ],
  },
];
