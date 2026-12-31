import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit2Part3Lessons: CourseLesson[] = [
  {
    slug: "slsa-provenance-levels",
    titleAr: "إثبات المنشأ ومستويات SLSA: من بنى هذا وكيف؟ من الصفر",
    titleEn: "Provenance and SLSA Levels: Who Built This and How? From Zero",
    summaryAr:
      "إثبات المنشأ (Provenance) وثيقة موقعة تجيب: من بنى هذه القطعة، من أي شيفرة، وبأي أنبوب وخطوات؟ إطار SLSA بمستوياته المتدرجة يقيس نضج حماية سلسلة إمدادك من البناء اليدوي إلى بناء معزول مقاوم للعبث. تتعلم توليد إثبات المنشأ في GitHub Actions والتحقق منه واختيار مستوى واقعي.",
    summaryEn:
      "Provenance is a signed document answering: who built this artifact, from what code, with which pipeline and steps? The SLSA framework's graduated levels measure your supply-chain protection maturity from manual builds to isolated tamper-resistant builds. You learn generating provenance in GitHub Actions, verifying it, and choosing a realistic level.",
    duration: "90 دقيقة",
    source: "https://slsa.dev/",
    prerequisitesAr: [
      "درسا SBOM والتوقيع بCosign وهوية الأنبوب.",
      "درس تحصين CI: فصل البناء عن النشر وأقل صلاحية.",
    ],
    prerequisitesEn: [
      "SBOM and Cosign signing lessons and pipeline identity.",
      "CI hardening: build/deploy separation and least privilege.",
    ],
    objectivesAr: [
      "شرح إثبات المنشأ وحقول وثيقته الأساسية.",
      "تمييز مستويات SLSA ومتطلبات كل مستوى عمليًا.",
      "توليد إثبات منشأ موقع في GitHub Actions.",
      "التحقق من إثبات منشأ قطعة قبل قبولها.",
      "اختيار مستوى SLSA هدف واقعي لمنتجك وخطة صعود.",
    ],
    objectivesEn: [
      "Explain provenance and its document's core fields.",
      "Distinguish SLSA levels and each level's practical requirements.",
      "Generate signed provenance in GitHub Actions.",
      "Verify an artifact's provenance before accepting it.",
      "Choose a realistic target SLSA level and an ascent plan.",
    ],
    explanationAr: [
      "إثبات المنشأ (Provenance) شهادة ميلاد القطعة البرمجية: وثيقة موقعة تقول إن الصورة ذات البصمة الفلانية بُنيت من المستودع الفلاني عند التزام محدد، بأنبوب إصدار معين وخطوات موثقة ومواد بناء معلومة. SBOM تجيب «ما المكونات؟» والتوقيع يجيب «من وقّع؟» وإثبات المنشأ يجيب «كيف وُلدت هذه القطعة ومن أي شيفرة؟» — الأسئلة الثلاثة معًا تصنع ثقة سلسلة إمداد قابلة للتحقق لا ادعاءات تسويقية.",
      "إطار SLSA — ينطق «سالسا»، اختصار مستويات سلسلة إمداد للقطع البرمجية (Supply-chain Levels for Software Artifacts) من Google ومجتمع مفتوح — يرتب النضج مستويات متدرجة: من بناء موثق بإثبات منشأ، إلى بناء مستضاف موقّع الإثبات، إلى بناء معزول مقاوم لعبث الداخليين وخطواته محكمة. الفكرة ليست مطاردة أعلى مستوى فورًا بل معرفة أين تقف بصدق وما الخطوة التالية الأعلى قيمة لمنتجك ومخاطرك.",
      "في GitHub Actions توليد إثبات منشأ موقع صار خطوات معدودة بأدوات SLSA الرسمية أو شهادات GitHub المدمجة (Artifact Attestations)، يربط القطعة بالمستودع والالتزام والأنبوب تشفيريًا ويسجل في سجل شفافية. والمستهلك يتحقق بأمر واحد قبل القبول. ما كان مشروع شهور صار إعداد أنبوب، فلم يعد غيابه عذرًا مقنعًا لمنتج يوزع لعملاء.",
    ],
    explanationEn: [
      "Provenance is the software artifact's birth certificate: a signed document stating the image with a given digest was built from a specific repository at a specific commit, by a named release pipeline with documented steps and known build materials. The SBOM answers 'what components?', the signature 'who signed?', and provenance 'how was this artifact born and from what code?' — together making verifiable supply-chain trust, not marketing claims.",
      "The SLSA framework — pronounced 'salsa', supply-chain levels for software artifacts, from Google and an open community — ranks maturity in graduated levels: from documented builds with provenance, to hosted builds with signed provenance, to isolated builds resistant to insider tampering with hardened steps. The point is not chasing the top level immediately but knowing honestly where you stand and the next highest-value step for your product and risks.",
      "In GitHub Actions, generating signed provenance is now a few steps with official SLSA tooling or GitHub's built-in artifact attestations, binding the artifact to repository, commit, and pipeline cryptographically and logging to a transparency log. Consumers verify with one command before acceptance. What was a months-long project became pipeline configuration, so its absence is no longer a convincing excuse for a customer-distributed product.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: وثيقة إثبات منشأ مبسّطة",
          en: "From zero: a miniature provenance document",
        },
        paragraphs: {
          ar: [
            "اقرأ وثيقة إثبات منشأ مبسطة: موضوعها بصمة القطعة، وبانيها أنبوب محدد، وموادها مستودع والتزام. كل حقل سؤال تحقيق مستقبلي مجاب سلفًا: هل بُنيت من فرعنا الرئيسي؟ من التزام راجعناه؟ بأنبوب إصدارنا لا حاسوب مطور؟ غياب أي حقل ثغرة في قصة الثقة.",
            "المحاكاة مشغّلة فعليًا؛ أدوات SLSA الرسمية غير مثبّتة هنا ومخرجات الأنبوب لاحقًا توضيحية الشكل.",
          ],
          en: [
            "Read a simplified provenance document: its subject is the artifact digest, its builder a named pipeline, its materials a repository and commit. Each field pre-answers a future investigation question: built from our main branch? From a reviewed commit? By our release pipeline, not a developer laptop? Any missing field is a hole in the trust story.",
            "The simulation actually ran; official SLSA tools are not installed here and later pipeline output is illustrative in shape.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# وثيقة إثبات منشأ مبسّطة وتحقق من حقولها\nimport json\nprovenance = {\n    "subject": {"name": "myapp", "digest": "sha256:abc123"},\n    "builder": "github-actions/release.yml",\n    "source": {"repo": "org/my-app", "commit": "9f31c2e", "branch": "main"},\n}\nprint(json.dumps(provenance, ensure_ascii=False))\nchecks = {\n    "builder is release pipeline": provenance["builder"].endswith("release.yml"),\n    "branch is main": provenance["source"]["branch"] == "main",\n    "commit recorded": len(provenance["source"]["commit"]) >= 7,\n}\nfor name, ok in checks.items():\n    print(f"{name}: {\'PASS\' if ok else \'FAIL\'}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) وثيقة بموضوع وبانٍ ومصدر. (2) طباعتها JSON. (3) ثلاثة فحوص قبول: أنبوب إصدار وفرع رئيسي والتزام مسجل. التحقق الحقيقي يضيف توقيعًا تشفيريًا على الوثيقة كلها وهوية موقع دقيقة.",
            en: "Line by line: (1) a document with subject, builder, source. (2) print as JSON. (3) three acceptance checks: release pipeline, main branch, recorded commit. Real verification adds a cryptographic signature over the whole document and precise signer identity.",
          },
          expectedOutput:
            '{"subject": {"name": "myapp", "digest": "sha256:abc123"}, "builder": "github-actions/release.yml", "source": {"repo": "org/my-app", "commit": "9f31c2e", "branch": "main"}}\nbuilder is release pipeline: PASS\nbranch is main: PASS\ncommit recorded: PASS',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "إثبات المنشأ يكشف البناء اليدوي",
            en: "Provenance exposes manual builds",
          },
          body: {
            ar: "قطعة بلا إثبات أو بإثبات من حاسوب مطور علامة عملية إصدار غير محكومة. الأنبوب المستضاف الموثق هو الحد الأدنى المهني.",
            en: "An artifact with no provenance or laptop-built provenance signals an ungoverned release process. A documented hosted pipeline is the professional minimum.",
          },
        },
      },
      {
        title: {
          ar: "مستويات SLSA بلا مبالغة",
          en: "SLSA levels without exaggeration",
        },
        paragraphs: {
          ar: [
            "بتبسيط مسؤول: المستوى الأول إثبات منشأ موجود يوثق البناء. الثاني بناء مستضاف بإثبات موقع من خدمة بناء موثوقة يصعب تزويره. الثالث بناء معزول بخطوات محكمة مقاوم لعبث من داخل عملية البناء نفسها. أسماء المستويات وتفاصيلها تتطور بإصدارات الإطار، فارجع دائمًا لوثائق slsa.dev الحالية عند ادعاء مستوى رسميًا لعميل أو جهة.",
            "معظم الفرق تقفز للمستوى الثاني بأدوات GitHub الجاهزة بجهد أيام، والثالث استثمار منصات للمنتجات عالية المخاطر. ادعاء مستوى لم تتحقق منه بأدوات تحقق مستقلة تسويق خطير قانونيًا وسمعة.",
          ],
          en: [
            "With responsible simplification: level one, provenance exists documenting the build. Level two, hosted build with signed provenance from a trusted build service hard to forge. Level three, isolated build with hardened steps resistant to tampering from inside the build process itself. Level names and details evolve with framework versions, so always consult current slsa.dev docs when officially claiming a level to a customer or regulator.",
            "Most teams jump to level two with ready GitHub tools in days of effort; level three is platform investment for high-risk products. Claiming a level you have not verified with independent verification tooling is legally and reputationally dangerous marketing.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# إثبات منشأ SLSA في GitHub Actions — شكل مبسط\njobs:\n  build:\n    permissions:\n      id-token: write        # هوية توقيع الإثبات\n      attestations: write    # كتابة شهادة الإثبات\n      packages: write\n    steps:\n      - uses: actions/checkout@v4\n      # بناء الصورة وفحصها وتوليد SBOM هنا\n      - uses: actions/attest-build-provenance@v2\n        with:\n          subject-name: ghcr.io/org/myapp\n          subject-digest: sha256:<digest>  # بصمة القطعة المبنية",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) صلاحيات هوية وكتابة إثبات ودفع قطعة فقط. (2) بناء وفحص قبل الإثبات. (3) خطوة الإثبات تربط بصمة الصورة بالمستودع والالتزام والأنبوب وتوقعها. البصمة عنصر نائب. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) only identity, attestation-write, and package-push permissions. (2) build and scan before attesting. (3) the attestation step binds image digest to repository, commit, and pipeline and signs it. Digest is a placeholder. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: إثبات منشأ موقع مسجل بجانب الصورة\n# المستهلك يتحقق بأمر واحد قبل القبول أو النشر",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "ادعاء مستوى SLSA بلا تحقق مستقل",
            en: "Claiming an SLSA level without independent verification",
          },
          body: {
            ar: "المستوى ادعاء قابل للفحص بأدوات تحقق منشورة. تحقق بنفسك كما سيتحقق عميلك قبل إعلان أي مستوى.",
            en: "A level is a claim checkable with published verification tools. Verify yourself as your customer will before announcing any level.",
          },
        },
      },
      {
        title: {
          ar: "التحقق وقبول القطع بسياسة",
          en: "Verification and policy-based artifact acceptance",
        },
        paragraphs: {
          ar: [
            "المستهلك — أنت عند نشر صورة مورد أو عميلك عند نشر صورتك — يتحقق: إثبات موجود وموقع، بانٍ هو الأنبوب المتوقع، مصدر هو المستودع والفرع المتوقعان. سياسة قبول مكتوبة تحول ذلك لبوابة آلية: لا إثبات مطابق لا تشغيل. هنا تلتقي دروس التوقيع وSBOM والمنشأ في قرار قبول واحد.",
            "وابدأ بمنتجاتك الأعلى توزيعًا ومخاطرة، واطلب الإثبات من مورديك الحرجين بمهلة تعاقدية؛ السوق يتحرك بطلب العملاء الموثق لا بالأمنيات.",
          ],
          en: [
            "The consumer — you deploying a vendor image or your customer deploying yours — verifies: provenance exists and is signed, builder is the expected pipeline, source is the expected repository and branch. A written acceptance policy turns that into an automated gate: no matching provenance, no run. Here signing, SBOM, and provenance lessons meet in one acceptance decision.",
            "Start with your most distributed, highest-risk products, and require provenance from critical vendors with a contractual deadline; markets move by documented customer demand, not wishes.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تحقق مستهلك من إثبات منشأ قطعة — للقراءة الموجهة\ngh attestation verify oci://ghcr.io/org/myapp@sha256:<digest> \\\n  --repo org/my-app\n# أو بأداة SLSA الرسمية مع سياسة قبول مكتوبة\n# النتيجة: قبول فقط إن طابق الباني والمصدر توقعاتك",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تحقق من إثبات صورة ببصمتها من مستودع متوقع. (2) بديل أداة SLSA بسياسة قبول. (3) القبول مشروط بمطابقة الباني والمصدر لا مجرد وجود توقيع. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) verify an image's attestation by digest from an expected repository. (2) alternative SLSA tool with acceptance policy. (3) acceptance requires builder and source match, not mere signature presence. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: إثبات صالح، بانٍ ومصدر مطابقان — قبول\n# إثبات من مستودع آخر: رفض رغم سلامة التوقيع",
        },
        callout: {
          kind: "note",
          title: {
            ar: "المنشأ لا يثبت سلامة الشيفرة",
            en: "Provenance does not prove code safety",
          },
          body: {
            ar: "إثبات منشأ صادق لشيفرة مثقوبة يوثق بدقة أنها بنيت من شيفرة مثقوبة. الفحوص والمراجعة مسؤولية موازية لا يغني عنها المنشأ.",
            en: "Honest provenance for vulnerable code precisely documents it was built from vulnerable code. Scanning and review are parallel duties provenance never replaces.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أسئلة الثقة الثلاثة وأدواتها",
          en: "The three trust questions and their tools",
        },
        headers: {
          ar: ["السؤال", "الأداة", "دليل الجواب"],
          en: ["Question", "Tool", "Evidence"],
        },
        rows: [
          {
            cellsAr: [
              "ما المكونات داخل القطعة؟",
              "SBOM بSyft",
              "قائمة مكونات بإصدارات وتراخيص",
            ],
            cellsEn: [
              "What components are inside?",
              "SBOM via Syft",
              "Component list with versions and licenses",
            ],
          },
          {
            cellsAr: [
              "من وقّع القطعة وهل عُبث بها؟",
              "توقيع Cosign",
              "توقيع هوية أنبوب وسجل شفافية",
            ],
            cellsEn: [
              "Who signed it and was it tampered?",
              "Cosign signing",
              "Pipeline-identity signature, transparency log",
            ],
          },
          {
            cellsAr: [
              "من أي شيفرة وبأي أنبوب بُنيت؟",
              "إثبات منشأ SLSA",
              "وثيقة موقعة بمستودع والتزام وبانٍ",
            ],
            cellsEn: [
              "From what code and pipeline was it built?",
              "SLSA provenance",
              "Signed document with repo, commit, builder",
            ],
          },
          {
            cellsAr: [
              "هل نقبل تشغيلها؟",
              "سياسة قبول وتحقق",
              "بوابة ترفض غير المطابق آليًا",
            ],
            cellsEn: [
              "Do we accept running it?",
              "Acceptance policy and verification",
              "Gate rejecting non-matching automatically",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إثبات منشأ بلا تحقق مستهلك",
          en: "Provenance with no consumer verification",
        },
        body: {
          ar: "وثيقة لا يفحصها أحد عند القبول أرشيف لا حماية. بوابة تحقق قبل النشر والتشغيل.",
          en: "A document nobody checks at acceptance is archive, not protection. A verification gate before deploy and runtime.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ادعاء مستوى أعلى من الواقع",
          en: "Claiming a higher level than reality",
        },
        body: {
          ar: "مستوى SLSA ادعاء قابل للفحص المستقل؛ المبالغة مخاطرة قانونية وسمعة. ادع ما تتحقق منه فقط.",
          en: "An SLSA level is independently checkable; exaggeration is legal and reputational risk. Claim only what you verify.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "اعتبار المنشأ شهادة سلامة شيفرة",
          en: "Treating provenance as a code-safety certificate",
        },
        body: {
          ar: "المنشأ يوثق البناء لا جودة الشيفرة أو خلوها من الثغرات. فحوص ومراجعة موازية دائمًا.",
          en: "Provenance documents the build, not code quality or flawlessness. Scanning and review always in parallel.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خطة صعود SLSA لمنتج",
          en: "SLSA ascent plan for a product",
        },
        prompt: {
          ar: "منتج يبنى يدويًا على حاسوب مطور ويوزع لعملاء: اكتب خطة صعود مرحلية لمستوى ثانٍ بمهام ومهل ومعايير تحقق مستقل.",
          en: "A product built manually on a developer laptop and distributed to customers: write a staged ascent plan to level two with tasks, deadlines, and independent verification criteria.",
        },
        requirements: {
          ar: [
            "مراحل من يدوي لأنبوب مستضاف موقع الإثبات",
            "مهل ومالك لكل مرحلة",
            "تحقق مستقل كما يفعله عميل",
          ],
          en: [
            "Stages from manual to hosted signed-provenance pipeline",
            "Deadlines and owner per stage",
            "Independent verification as a customer would",
          ],
        },
        hint: {
          ar: "ابدأ بنقل البناء لأنبوب مستضاف واحد محكوم، ثم توقيع وSBOM وإثبات، ثم بوابة تحقق عند العميل التجريبي.",
          en: "Start by moving the build to one governed hosted pipeline, then signing, SBOM, and provenance, then a verification gate at a pilot customer.",
        },
        solution: {
          language: "text",
          code: "# مرحلة 1: بناء أنبوب مستضاف وحيد، منع إصدارات يدوية\n# مرحلة 2: SBOM وتوقيع وإثبات منشأ في كل إصدار\n# مرحلة 3: تحقق مستقل موثق وادعاء مستوى مدروس بوثائق الإطار الحالية",
          explanation: {
            ar: "التدرج يبني قدرة حقيقية قابلة للإثبات بدل قفزة ادعاء تنهار عند أول تدقيق عميل جاد.",
            en: "Gradual ascent builds real provable capability instead of a claim leap collapsing at the first serious customer audit.",
          },
        },
      },
      {
        title: {
          ar: "سياسة قبول قطع موردين",
          en: "Vendor artifact acceptance policy",
        },
        prompt: {
          ar: "اكتب سياسة قبول صور وحزم موردين: إثبات وتوقيع وSBOM وشروط هوية، واستثناءات موثقة بمهلة، وعواقب عدم الامتثال تعاقديًا.",
          en: "Write a vendor image and package acceptance policy: provenance, signature, SBOM, identity conditions, documented time-boxed exceptions, and contractual non-compliance consequences.",
        },
        requirements: {
          ar: [
            "شروط قبول قابلة للتحقق الآلي",
            "استثناء موثق بمهلة ومالك",
            "عاقبة تعاقدية واضحة",
          ],
          en: [
            "Automatically verifiable acceptance conditions",
            "Documented time-boxed exception with owner",
            "Clear contractual consequence",
          ],
        },
        hint: {
          ar: "سياسة بلا بوابة آلية تتحقق تتحول لأمنية؛ اربط كل شرط بأداة تحقق وموضع بوابة.",
          en: "A policy without an automated verification gate becomes a wish; bind each condition to a verification tool and gate position.",
        },
        solution: {
          language: "text",
          code: "# قبول: توقيع هوية متوقعة + إثبات منشأ مطابق + SBOM حديثة مفحوصة\n# استثناء: قرار مكتوب بمهلة 90 يومًا ومالك وخطة امتثال\n# عدم امتثال بعد المهلة: إيقاف ترقيات المورد حتى الامتثال",
          explanation: {
            ar: "السياسة النافذة تجمع شرطًا تقنيًا قابلًا للآلة وعاقبة تجارية واضحة، فلا يبقى الامتثال تطوعًا بلا ثمن.",
            en: "An effective policy combines a machine-checkable technical condition with a clear commercial consequence, so compliance is not costless volunteering.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إثبات المنشأ شهادة ميلاد القطعة: مستودع والتزام وأنبوب وبانٍ بوثيقة موقعة.",
      "SLSA مستويات نضج متدرجة؛ اعرف موقفك بصدق واصعد بالأعلى قيمة أولًا.",
      "أدوات GitHub جعلت إثباتًا موقعًا إعداد أنبوب لا مشروع شهور.",
      "قبول القطع بسياسة تحقق آلية: بانٍ ومصدر مطابقان أو رفض.",
      "المنشأ يوثق البناء لا سلامة الشيفرة؛ الفحوص والمراجعة موازية دائمًا.",
    ],
    takeawaysEn: [
      "Provenance is the artifact's birth certificate: repository, commit, pipeline, and builder in a signed document.",
      "SLSA is graduated maturity levels; know your position honestly and climb highest-value first.",
      "GitHub tooling made signed provenance pipeline configuration, not a months-long project.",
      "Accept artifacts by automated verification policy: matching builder and source or rejection.",
      "Provenance documents the build, not code safety; scanning and review always in parallel.",
    ],
    glossary: [
      {
        term: "Provenance",
        termAr: "إثبات المنشأ",
        definition: {
          ar: "وثيقة موقعة بمصدر قطعة وبانيها وخطوات بنائها.",
          en: "A signed document of an artifact's source, builder, and build steps.",
        },
      },
      {
        term: "SLSA",
        termAr: "إطار مستويات سلسلة الإمداد",
        definition: {
          ar: "مستويات نضج متدرجة لحماية بناء القطع البرمجية.",
          en: "Graduated maturity levels for software artifact build protection.",
        },
      },
      {
        term: "Builder",
        termAr: "الباني",
        definition: {
          ar: "خدمة أو أنبوب البناء الموثوق المذكور في الإثبات.",
          en: "The trusted build service or pipeline named in provenance.",
        },
      },
      {
        term: "Attestation",
        termAr: "الشهادة",
        definition: {
          ar: "بيان موقع مرفق بقطعة كإثبات منشأ أو SBOM.",
          en: "A signed statement attached to an artifact like provenance or SBOM.",
        },
      },
      {
        term: "Acceptance Policy",
        termAr: "سياسة القبول",
        definition: {
          ar: "شروط تحقق آلية لقبول قطعة أو رفض تشغيلها.",
          en: "Automated verification conditions for accepting or rejecting an artifact.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص وثيقة إثبات منشأ مبسّطة\nprovenance = {"builder": "github-actions/release.yml", "source": {"repo": "org/my-app", "branch": "main", "commit": "9f31c2e"}}\nchecks = [\n    ("release pipeline builder", provenance["builder"].endswith("release.yml")),\n    ("main branch source", provenance["source"]["branch"] == "main"),\n    ("commit recorded", len(provenance["source"]["commit"]) >= 7),\n]\nfor name, ok in checks:\n    print(f"{name}: {\'PASS\' if ok else \'FAIL\'}")\n# المخرجات الحرفية عند التشغيل:\n# release pipeline builder: PASS\n# main branch source: PASS\n# commit recorded: PASS',
    quiz: [
      {
        questionAr: "إثبات المنشأ يجيب أساسًا عن:",
        questionEn: "Provenance primarily answers:",
        optionsAr: [
          "من أي شيفرة وبأي أنبوب بُنيت القطعة؟",
          "ما ألوان واجهة المنتج؟، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "كم سعر الاشتراك الشهري؟، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "من كتب وثائق التسويق؟، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "From what code and by which pipeline was the artifact built?",
          "What are the product interface colors? in all cases and contexts without any exception",
          "What is the monthly subscription price? whatever the system size or runtime environment",
          "Who wrote the marketing documents? as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "شهادة ميلاد القطعة: مصدر والتزام وبانٍ وخطوات بوثيقة موقعة قابلة للتحقق.",
        explanationEn:
          "The artifact's birth certificate: source, commit, builder, and steps in a verifiable signed document.",
      },
      {
        questionAr: "ادعاء مستوى SLSA مسؤول يتطلب:",
        questionEn: "A responsible SLSA level claim requires:",
        optionsAr: [
          "شعارًا جميلًا على الموقع، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "تحققًا مستقلًا بأدوات منشورة كما يفعل العميل",
          "موافقة قسم التسويق وحده، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "مرور سنة على المنتج، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "A beautiful website badge in all cases and contexts without any exception",
          "Independent verification with published tools as a customer would",
          "Marketing department approval alone whatever the system size or runtime environment",
          "The product being a year old as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "المستوى ادعاء قابل للفحص؛ المبالغة مخاطرة قانونية وسمعة عند أول تدقيق.",
        explanationEn:
          "A level is a checkable claim; exaggeration is legal and reputational risk at first audit.",
      },
      {
        questionAr: "إثبات منشأ صادق لشيفرة مثقوبة يعني:",
        questionEn: "Honest provenance for vulnerable code means:",
        optionsAr: [
          "الشيفرة صارت آمنة بالتوقيع، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "الثغرة أصلحت تلقائيًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "وثق بدقة أنها بنيت من شيفرة مثقوبة، والفحص مسؤولية موازية",
          "لا حاجة لمراجعة شيفرة بعدها، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "The code became safe by signing in all cases and contexts without any exception",
          "The flaw fixed itself automatically whatever the system size or runtime environment",
          "It precisely documents building from vulnerable code; scanning is a parallel duty",
          "No code review needed afterward as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr:
          "المنشأ يوثق البناء لا جودة الشيفرة؛ طبقات الحماية تكمل بعضها ولا تستبدل.",
        explanationEn:
          "Provenance documents the build, not code quality; protection layers complement, never replace.",
      },
      {
        questionAr: "قبول قطعة مورد بسياسة نافذة يجمع:",
        questionEn: "Effective vendor artifact acceptance combines:",
        optionsAr: [
          "وعدًا شفهيًا بالجودة، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "ثقة شخصية بمندوب المبيعات، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "أرخص سعر متاح دائمًا، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "شروط تحقق آلية وعاقبة تعاقدية واستثناء موثق بمهلة",
        ],
        optionsEn: [
          "A verbal quality promise in all cases and contexts without any exception",
          "Personal trust in the sales representative whatever the system size or runtime environment",
          "Always the cheapest available price as an absolute rule allowing no tuning, graduation, or review",
          "Automated verification conditions, contractual consequence, and time-boxed documented exceptions",
        ],
        answer: 3,
        explanationAr:
          "شرط تقني قابل للآلة وعاقبة تجارية واضحة يجعلان الامتثال حقيقيًا لا تطوعيًا.",
        explanationEn:
          "A machine-checkable technical condition plus clear commercial consequence make compliance real, not voluntary.",
      },
    ],
  },
  {
    slug: "dast-owasp-zap-basics",
    titleAr: "الفحص الديناميكي DAST: OWASP ZAP من الصفر",
    titleEn: "Dynamic Application Security Testing (DAST): OWASP ZAP from Zero",
    summaryAr:
      "الفحص الديناميكي لأمن التطبيقات (Dynamic Application Security Testing, DAST) يهاجم تطبيقك العامل من الخارج كما يفعل مهاجم حقيقي، دون رؤية شيفرته. تتعلم OWASP ZAP: زحف وفحص سلبي ونشط، ومصادقة جلسات، وفرز تنبيهات، ودمجه في الأنبوب على بيئة اختبار آمنة بلا إيذاء إنتاج.",
    summaryEn:
      "Dynamic application security testing (DAST) attacks your running application from outside as a real attacker would, without seeing its code. You learn OWASP ZAP: crawling, passive and active scanning, session authentication, alert triage, and pipeline integration against a safe test environment without harming production.",
    duration: "85 دقيقة",
    source: "https://www.zaproxy.org/",
    prerequisitesAr: [
      "درس SAST للتمييز بين فحص الشيفرة ومهاجمة التطبيق العامل.",
      "فهم أساسي لطلبات الويب والجلسات وملفات تعريف الارتباط.",
    ],
    prerequisitesEn: [
      "The SAST lesson to distinguish code scanning from attacking the running app.",
      "Basic grasp of web requests, sessions, and cookies.",
    ],
    objectivesAr: [
      "شرح DAST وحدوده مقارنة بSAST واختبار الاختراق البشري.",
      "تشغيل فحص ZAP أساسي على تطبيق اختبار وقراءة تنبيهاته.",
      "التمييز بين الفحص السلبي والنشط ومخاطر كل منهما.",
      "إعداد فحص مصادق بجلسة مستخدم اختبار مخصص.",
      "دمج DAST في الأنبوب على بيئة مؤقتة بعتبة تنبيهات.",
    ],
    objectivesEn: [
      "Explain DAST and its limits versus SAST and human penetration testing.",
      "Run a basic ZAP scan on a test application and read its alerts.",
      "Distinguish passive and active scanning and each one's risks.",
      "Set up authenticated scanning with a dedicated test-user session.",
      "Integrate DAST into the pipeline on an ephemeral environment with an alert threshold.",
    ],
    explanationAr: [
      "الفحص الديناميكي لأمن التطبيقات (Dynamic Application Security Testing, DAST) ينظر لتطبيقك من عين مهاجم خارجي: يرسل طلبات ويب حقيقية لتطبيق عامل، يزحف على صفحاته وروابطه، ويجرب مدخلات خبيثة ويراقب الردود بحثًا عن ثغرات كحقن ونصوص عابرة للمواقع (Cross-Site Scripting, XSS) وترويسات أمان غائبة. لا يرى الشيفرة ولا يعرف لغتها، فيجد ما يراه المهاجم فعلًا بما فيه أخطاء إعداد الخادم والنشر التي يعمي عنها SAST.",
      "أداة OWASP ZAP — مشروع مفتوح من منظمة OWASP لأمن تطبيقات الويب — أشهر فاحص DAST مجاني. عمله مرحلتان: فحص سلبي (Passive Scan) يحلل حركة مرور عادية دون هجوم فيكشف ترويسات غائبة وملفات ارتباط غير آمنة، وفحص نشط (Active Scan) يرسل هجمات تجريبية فعلية فيكشف حقنًا وXSS لكنه قد يعدل بيانات أو يثقل خادمًا، فلا يشغّل على إنتاج أبدًا بلا تخطيط وموافقة. الفرق بين المرحلتين فرق بين مراقبة ومهاجمة، وحكمهما التشغيلي مختلف تمامًا.",
      "حدود DAST صريحة: لا يصل ما خلف مصادقة معقدة أو خطوات متعددة بسهولة، ولا يفهم منطق أعمالك فيفوته خصم يطبق مرتين أو صلاحية تتسرب بين مستخدمين بلا إعداد جلسات مدروس، ونتائجه تحتاج فرزًا بشريًا ككل فاحص. هو طبقة هجوم آلي متكرر رخيص يكمل SAST واختبار اختراق بشري دوري، لا بديل عن أي منهما.",
    ],
    explanationEn: [
      "Dynamic application security testing (DAST) views your app through an external attacker's eyes: it sends real web requests to a running application, crawls its pages and links, tries malicious inputs, and watches responses for flaws like injection, cross-site scripting (XSS), and missing security headers. It sees no code and knows no language, finding what attackers actually see including server and deployment misconfigurations SAST is blind to.",
      "OWASP ZAP — an open project from the OWASP web security organization — is the best-known free DAST scanner. It works in two phases: passive scanning analyzes normal traffic without attacking, revealing missing headers and insecure cookies; active scanning sends actual trial attacks revealing injection and XSS but may modify data or burden a server, so never runs on production without planning and approval. The difference is watching versus attacking, with completely different operational judgment.",
      "DAST limits are explicit: it struggles behind complex authentication or multi-step flows, does not understand your business logic so misses double-applied discounts or cross-user authorization leaks without careful session setup, and its results need human triage like every scanner. It is a cheap repeatable automated-attack layer complementing SAST and periodic human penetration testing, replacing neither.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فحص أساسي آمن على بيئة اختبار",
          en: "From zero: a safe baseline scan on a test environment",
        },
        paragraphs: {
          ar: [
            "فحص ZAP الأساسي (Baseline Scan) زحف قصير وفحص سلبي فقط: آمن نسبيًا وسريع ومناسب بوابة أنبوب أولى. يشغّل على بيئة اختبار أو نسخة مؤقتة من التطبيق بنيت للفحص، لا على إنتاج يخدم عملاء. النتائج تنبيهات بخطورة وروابط أدلة: ترويسة حماية غائبة، ملف ارتباط بلا علم أمان، إصدار خادم مكشوف.",
            "ملاحظة صدق: ZAP غير مثبّت في بيئة الدرس؛ الأوامر للقراءة الموجهة والمخرجات توضيحية الشكل، وستشغله على تطبيق اختبار تملكه فقط — فحص أنظمة غيرك بلا إذن مكتوب ممنوع قانونيًا وأخلاقيًا.",
          ],
          en: [
            "The ZAP baseline scan is a short crawl plus passive scanning only: relatively safe, fast, and fit as a first pipeline gate. It runs on a test environment or ephemeral app copy built for scanning, never on customer-serving production. Results are alerts with severity and evidence URLs: missing protection header, cookie without security flags, exposed server version.",
            "Honesty note: ZAP is not installed in the lesson environment; commands are for guided reading with illustrative output, and you will run it only on a test app you own — scanning others' systems without written permission is legally and ethically forbidden.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# فحص ZAP أساسي على بيئة اختبار تملكها فقط\nzap-baseline.py -t https://staging.example.internal \\\n  -r zap-report.html \\\n  -J zap-report.json\n# زحف قصير + فحص سلبي: ترويسات وملفات ارتباط وإفشاء معلومات\n# لا هجمات نشطة في الفحص الأساسي",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) هدف بيئة اختبار داخلية لا إنتاج. (2) تقارير HTML للبشر وJSON للأنبوب والفرز الآلي. (3) فحص سلبي فقط بلا هجمات معدلة للبيانات. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) target is an internal test environment, not production. (2) HTML report for humans, JSON for pipeline and automated triage. (3) passive only, no data-modifying attacks. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: تنبيهات: ترويسة CSP غائبة (متوسطة)\n# ملف ارتباط بلا HttpOnly (منخفضة) — لا تنبيهات عالية",
        },
        callout: {
          kind: "security",
          title: {
            ar: "إذن مكتوب قبل أي فحص نشط",
            en: "Written permission before any active scan",
          },
          body: {
            ar: "فحص أنظمة لا تملكها بلا إذن مكتوب قد يكون جريمة في بلدان كثيرة ولو بنية حسنة. بيئاتك وحدها، أو إذن صريح موثق بالنطاق والوقت.",
            en: "Scanning systems you do not own without written permission can be a crime in many countries even with good intent. Your environments only, or explicit documented permission with scope and timing.",
          },
        },
      },
      {
        title: {
          ar: "الفحص النشط والمصادق: عمق بحذر",
          en: "Active and authenticated scanning: depth with care",
        },
        paragraphs: {
          ar: [
            "الفحص النشط يجرب هجمات حقيقية على مدخلات مكتشفة: حقن SQL وXSS وتنفيذ أوامر، فيكشف ثغرات لا يراها السلبي، لكنه قد ينشئ حسابات ويمسح بيانات اختبار ويثقل الخادم. مكانه بيئة اختبار معزولة ببيانات وهمية ونسخة قابلة لإعادة البناء، وبموافقة مالك النظام ووقت محدد.",
            "والمصادقة تفتح عمق التطبيق الحقيقي: جلسة مستخدم اختبار مخصص منخفض الصلاحية، وسياق ZAP يعرف صفحات الدخول والخروج حتى لا ينهي جلسته بنفسه. فحص بلا مصادقة يرى واجهة المتجر فقط؛ بمصادقة يرى حساب العميل وسلة الشراء حيث البيانات والخطر.",
          ],
          en: [
            "Active scanning tries real attacks on discovered inputs: SQL injection, XSS, command execution, revealing flaws passive scanning cannot see, but may create accounts, delete test data, and burden the server. Its place is an isolated test environment with dummy data and rebuildable state, with system-owner approval and a defined window.",
            "Authentication opens the app's real depth: a dedicated low-privilege test-user session, and a ZAP context knowing login and logout pages so it does not end its own session. Unauthenticated scanning sees only the shop window; authenticated sees the customer account and cart where data and danger live.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# فحص نشط كامل على بيئة اختبار معزولة فقط\nzap-full-scan.py -t https://staging.example.internal \\\n  -r zap-full-report.html\n# تحذير: هجمات تجريبية قد تعدل بيانات الاختبار وتثقل الخادم\n# يتطلب إذن مالك وبيانات وهمية وبيئة قابلة لإعادة البناء",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) فحص كامل نشط لهدف اختبار داخلي. (2) تحذير صريح بآثار جانبية محتملة. (3) شروط تشغيله الأخلاقية والتشغيلية. لم يُشغّل هنا؛ المخرجات توضيحية الشكل.",
            en: "Line by line: (1) full active scan of an internal test target. (2) explicit warning of possible side effects. (3) its ethical and operational running conditions. Not run here; output illustrative in shape.",
          },
          expectedOutput:
            "# مخرجات توضيحية: تنبيه عالٍ محتمل XSS في بحث — يحتاج تحققًا بشريًا\n# تنبيهات متوسطة ترويسات — فرز بمواعيد إصلاح",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "النشط على الإنتاج مقامرة تشغيلية",
            en: "Active scanning production is an operational gamble",
          },
          body: {
            ar: "هجمات تجريبية على إنتاج حي قد تعدل بيانات عملاء أو تسقط خدمة. بيئة اختبار معزولة دائمًا، أو نافذة صيانة موافق عليها صراحة.",
            en: "Trial attacks on live production may modify customer data or drop service. Always an isolated test environment, or an explicitly approved maintenance window.",
          },
        },
      },
      {
        title: {
          ar: "DAST في الأنبوب وفرز التنبيهات",
          en: "DAST in the pipeline and alert triage",
        },
        paragraphs: {
          ar: [
            "في الأنبوب: ابنِ نسخة مؤقتة من التطبيق ببيانات وهمية، شغّل فحصًا أساسيًا سريعًا عند طلب السحب وفحصًا نشطًا مجدولًا ليليًا على بيئة اختبار، بعتبة تنبيهات عالية مانعة ومتوسطة موثقة بمواعيد. بيئة مؤقتة تولد وتموت مع الأنبوب تلغي خطر إيذاء بيانات حقيقية وتجعل الفحص قابلًا للتكرار كل تغيير.",
            "وفرز تنبيهات DAST بتحقق بشري: أعد إنتاج التنبيه العالي يدويًا قبل إعلان ثغرة، فبعضها إيجابيات كاذبة بسياق آمن. تنبيه مؤكد يتحول مهمة إصلاح باختبار رجوع، وكاذب يوثق بسبب في إعداد الفحص لا قمع صامت.",
          ],
          en: [
            "In the pipeline: build an ephemeral app copy with dummy data, run a fast baseline scan on pull requests and a scheduled nightly active scan on the test environment, with high alerts blocking and mediums documented with dates. An ephemeral environment born and dying with the pipeline eliminates real-data harm and makes scanning repeatable every change.",
            "Triage DAST alerts with human verification: reproduce a high alert manually before declaring a vulnerability, as some are contextually safe false positives. A confirmed alert becomes a fix task with a regression test; a false one is documented with reason in scan configuration, not silent suppression.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# DAST أساسي في الأنبوب على نسخة مؤقتة\n- name: تشغيل نسخة اختبار مؤقتة\n  run: docker compose -f compose.test.yml up -d\n- name: فحص ZAP الأساسي\n  uses: zaproxy/action-baseline@v0.12.0\n  with:\n    target: http://localhost:8080   # نسخة الأنبوب المؤقتة لا إنتاج\n    fail_action: true               # تنبيهات مانعة بحسب الإعداد",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) نسخة اختبار مؤقتة ببيانات وهمية داخل الأنبوب. (2) فحص أساسي سلبي على المنفذ المحلي. (3) فشل مانع عند عتبة الإعداد. لم يُشغّل هنا لغياب الأدوات؛ المخرجات توضيحية.",
            en: "Line by line: (1) ephemeral test copy with dummy data inside the pipeline. (2) passive baseline scan on the local port. (3) blocking failure at configured threshold. Not run here without tools; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: فحص أساسي اكتمل، لا تنبيهات عالية\n# تقرير مرفق بطلب السحب للفرز والتوثيق",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أساسي سريع كل طلب، نشط عميق مجدول",
            en: "Fast baseline every PR, deep active scheduled",
          },
          body: {
            ar: "إيقاعان يوازنان السرعة والعمق: سلبي دقائق عند كل تغيير، ونشط مصادق ليلي أو أسبوعي على بيئة اختبار معزولة.",
            en: "Two rhythms balance speed and depth: passive minutes on every change, authenticated active nightly or weekly on an isolated test environment.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "SAST مقابل DAST مقابل اختبار اختراق بشري",
          en: "SAST vs DAST vs human penetration testing",
        },
        headers: {
          ar: ["الوجه", "SAST", "DAST", "اختراق بشري"],
          en: ["Aspect", "SAST", "DAST", "Human pentest"],
        },
        rows: [
          {
            cellsAr: [
              "المنظور",
              "شيفرة قبل التشغيل",
              "تطبيق عامل من الخارج",
              "مهاجم مبدع بسياق عمل",
            ],
            cellsEn: [
              "Viewpoint",
              "Code before running",
              "Running app from outside",
              "Creative attacker with business context",
            ],
          },
          {
            cellsAr: [
              "السرعة",
              "ثوانٍ إلى دقائق",
              "دقائق إلى ساعات",
              "أيام إلى أسابيع",
            ],
            cellsEn: [
              "Speed",
              "Seconds to minutes",
              "Minutes to hours",
              "Days to weeks",
            ],
          },
          {
            cellsAr: [
              "القوة",
              "مسارات شيفرة دقيقة مبكرة",
              "إعدادات نشر وسلوك فعلي",
              "منطق أعمال وسلاسل هجوم",
            ],
            cellsEn: [
              "Strength",
              "Precise early code paths",
              "Deployment config and real behavior",
              "Business logic and attack chains",
            ],
          },
          {
            cellsAr: [
              "العمى",
              "إعدادات خادم ونشر",
              "منطق أعمال وخلف مصادقة معقدة",
              "كلفة وتغطية لحظية فقط",
            ],
            cellsEn: [
              "Blindness",
              "Server and deployment config",
              "Business logic, complex auth depth",
              "Cost and point-in-time coverage",
            ],
          },
          {
            cellsAr: [
              "الإيقاع",
              "كل طلب سحب",
              "أساسي كل طلب ونشط مجدول",
              "دوري سنوي أو عند تغيير كبير",
            ],
            cellsEn: [
              "Cadence",
              "Every pull request",
              "Baseline per PR, active scheduled",
              "Periodic yearly or major change",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فحص نشط على إنتاج حي",
          en: "Active scanning live production",
        },
        body: {
          ar: "هجمات تجريبية قد تعدل بيانات عملاء أو تسقط خدمة. بيئة اختبار معزولة ببيانات وهمية دائمًا.",
          en: "Trial attacks may modify customer data or drop service. Always an isolated test environment with dummy data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فحص بلا مصادقة وادعاء تغطية كاملة",
          en: "Unauthenticated scanning claiming full coverage",
        },
        body: {
          ar: "واجهة المتجر فقط فُحصت؛ حساب العميل حيث الخطر لم يُرَ. جلسة مستخدم اختبار مخصص للعمق الحقيقي.",
          en: "Only the shop window was scanned; the customer account where danger lives was unseen. A dedicated test-user session for real depth.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فحص أنظمة غيرك بلا إذن مكتوب",
          en: "Scanning others' systems without written permission",
        },
        body: {
          ar: "نية حسنة لا تحمي قانونيًا. أنظمتك وحدها أو إذن صريح موثق بالنطاق والوقت والأساليب.",
          en: "Good intent is no legal shield. Your systems only, or explicit documented permission with scope, timing, and methods.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خطة DAST آمنة لتطبيق ويب",
          en: "Safe DAST plan for a web app",
        },
        prompt: {
          ar: "صمم خطة فحص ديناميكي: بيئة وبيانات وإيقاع أساسي ونشط ومصادقة وعتبات وفرز، مع حدود أمان تشغيلية صريحة.",
          en: "Design a dynamic scanning plan: environment, data, baseline and active cadence, authentication, thresholds, and triage, with explicit operational safety limits.",
        },
        requirements: {
          ar: [
            "بيئة اختبار معزولة ببيانات وهمية",
            "إيقاع أساسي ونشط ومصادقة مخصصة",
            "عتبات وفرز وتحقق بشري",
          ],
          en: [
            "Isolated test environment with dummy data",
            "Baseline and active cadence with dedicated auth",
            "Thresholds, triage, and human verification",
          ],
        },
        hint: {
          ar: "نسخة مؤقتة في الأنبوب للأساسي، وبيئة اختبار ثابتة معزولة للنشط الليلي المصادق.",
          en: "Ephemeral pipeline copy for baseline; a fixed isolated test environment for nightly authenticated active scans.",
        },
        solution: {
          language: "text",
          code: "# أساسي سلبي عند كل طلب سحب على نسخة مؤقتة — عتبة عالية مانعة\n# نشط مصادق ليلي على بيئة اختبار معزولة بمستخدم اختبار منخفض الصلاحية\n# تحقق بشري من كل عالٍ قبل إعلان ثغرة، وتوثيق كاذب بسبب",
          explanation: {
            ar: "الإيقاعان والبيئتان يفصلان السرعة عن العمق والخطر عن الإنتاج، والتحقق البشري يمنع إعلانات ثغرات كاذبة تهز الثقة.",
            en: "Two cadences and environments separate speed from depth and danger from production; human verification prevents false vulnerability declarations shaking trust.",
          },
        },
      },
      {
        title: {
          ar: "افرز تنبيهات ZAP",
          en: "Triage ZAP alerts",
        },
        prompt: {
          ar: "تنبيهات: CSP غائبة، XSS محتمل في بحث، إصدار خادم مكشوف، ملف ارتباط بلا HttpOnly. رتب وتحقق وبرر خطة إصلاح لكل منها.",
          en: "Alerts: missing CSP, possible XSS in search, exposed server version, cookie without HttpOnly. Rank, verify, and justify a fix plan for each.",
        },
        requirements: {
          ar: [
            "تحقق يدوي من XSS المحتمل أولًا",
            "ترتيب بخطورة واقعية لا اسم تنبيه",
            "إصلاح واختبار رجوع لكل مؤكد",
          ],
          en: [
            "Manual verification of possible XSS first",
            "Ranking by real severity, not alert name",
            "Fix and regression test per confirmed alert",
          ],
        },
        hint: {
          ar: "XSS المؤكد يتقدم الجميع، والترويسات والملفات إصلاحات إعداد سريعة تجمع في تغيير واحد مختبر.",
          en: "Confirmed XSS leads all; headers and cookies are quick config fixes grouped in one tested change.",
        },
        solution: {
          language: "text",
          code: "# 1) تحقق XSS يدويًا: إن تأكد إصلاح ترميز إخراج واختبار رجوع فوري\n# 2) CSP وترويسات أمان وHttpOnly: تغيير إعداد واحد مختبر\n# 3) إخفاء إصدار الخادم: نظافة معلومات منخفضة الأولوية",
          explanation: {
            ar: "الفرز يفرق بين خطر قابل للاستغلال ونظافة إعداد، فيوجه الجهد حيث يحمي مستخدمين فعلًا لا حيث يلمع التقرير.",
            en: "Triage separates exploitable danger from config hygiene, directing effort where it truly protects users, not where the report shines.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DAST يهاجم التطبيق العامل من الخارج فيرى إعدادات نشر يعمي عنها SAST.",
      "ZAP سلبي آمن نسبيًا للبوابات، ونشط هجومي لبيئات اختبار معزولة فقط.",
      "مصادقة بمستخدم اختبار مخصص تفتح عمق التطبيق حيث البيانات والخطر.",
      "إذن مكتوب قبل فحص أي نظام، وأساسي كل طلب ونشط مجدول إيقاع متوازن.",
      "DAST طبقة آلية متكررة تكمل SAST واختبار اختراق بشري لا تستبدلهما.",
    ],
    takeawaysEn: [
      "DAST attacks the running app from outside, seeing deployment configs SAST is blind to.",
      "ZAP passive is relatively safe for gates; active is offensive, for isolated test environments only.",
      "Dedicated test-user authentication opens app depth where data and danger live.",
      "Written permission before scanning any system; baseline per PR and scheduled active is the balanced rhythm.",
      "DAST is a repeatable automated layer complementing SAST and human pentesting, replacing neither.",
    ],
    glossary: [
      {
        term: "DAST",
        termAr: "الفحص الديناميكي لأمن التطبيقات",
        definition: {
          ar: "مهاجمة تطبيق عامل من الخارج بحثًا عن ثغرات قابلة للاستغلال.",
          en: "Attacking a running app from outside for exploitable flaws.",
        },
      },
      {
        term: "OWASP ZAP",
        termAr: "أداة زاب",
        definition: {
          ar: "فاحص DAST مفتوح شهير من منظمة OWASP.",
          en: "OWASP's famous open DAST scanner.",
        },
      },
      {
        term: "Passive Scan",
        termAr: "الفحص السلبي",
        definition: {
          ar: "تحليل حركة عادية دون إرسال هجمات.",
          en: "Analyzing normal traffic without sending attacks.",
        },
      },
      {
        term: "Active Scan",
        termAr: "الفحص النشط",
        definition: {
          ar: "إرسال هجمات تجريبية لمدخلات مكتشفة.",
          en: "Sending trial attacks to discovered inputs.",
        },
      },
      {
        term: "XSS",
        termAr: "النصوص العابرة للمواقع",
        definition: {
          ar: "حقن نص برمجي يعمل في متصفح ضحية عبر تطبيق مثقوب.",
          en: "Injecting script that runs in a victim's browser via a flawed app.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# محاكاة فرز تنبيهات DAST بحسب خطورة واقعية\nalerts = [\n    ("possible XSS in search", "high", True),\n    ("missing CSP header", "medium", False),\n    ("cookie without HttpOnly", "low", False),\n    ("server version exposed", "low", False),\n]\norder = {"high": 3, "medium": 2, "low": 1}\nfor name, sev, verify in sorted(alerts, key=lambda a: -order[a[1]]):\n    print(f"{sev}: {name}" + (" -> verify manually first" if verify else ""))\n# المخرجات الحرفية عند التشغيل:\n# high: possible XSS in search -> verify manually first\n# medium: missing CSP header\n# low: cookie without HttpOnly\n# low: server version exposed',
    quiz: [
      {
        questionAr: "DAST يتميز عن SAST بأنه:",
        questionEn: "DAST differs from SAST in that it:",
        optionsAr: [
          "يهاجم التطبيق العامل من الخارج فيرى إعدادات نشر فعليًا",
          "يقرأ الشيفرة أسرع، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "لا يحتاج بيئة تشغيل، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "يضمن غياب ثغرات منطق الأعمال، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Attacks the running app from outside, seeing actual deployment configuration",
          "Reads code faster in all cases and contexts without any exception",
          "Needs no runtime environment whatever the system size or runtime environment",
          "Guarantees no business-logic flaws as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "منظور المهاجم الخارجي يكشف ما يراه فعلًا بما فيه أخطاء خادم ونشر.",
        explanationEn:
          "The external attacker viewpoint reveals what they actually see, including server and deployment mistakes.",
      },
      {
        questionAr: "الفحص النشط في ZAP مكانه الصحيح:",
        questionEn: "ZAP active scanning's correct place:",
        optionsAr: [
          "إنتاج حي وقت الذروة، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "بيئة اختبار معزولة ببيانات وهمية وإذن مالك",
          "موقع منافس بلا إذن، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "حاسوب عميل دون علمه، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Live production at peak time in all cases and contexts without any exception",
          "Isolated test environment with dummy data and owner permission",
          "A competitor site without permission whatever the system size or runtime environment",
          "A customer's computer without their knowledge as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "هجمات تجريبية قد تعدل بيانات وتثقل خادمًا؛ العزل والإذن شرطان لا يقبلان التفاوض.",
        explanationEn:
          "Trial attacks may modify data and burden servers; isolation and permission are non-negotiable.",
      },
      {
        questionAr: "فحص DAST بلا مصادقة يفوته غالبًا:",
        questionEn: "Unauthenticated DAST usually misses:",
        optionsAr: [
          "الصفحة الرئيسية العامة",
          "اسم نطاق الموقع",
          "عمق حساب العميل حيث البيانات والصلاحيات والخطر",
          "شهادة تشفير الاتصال",
        ],
        optionsEn: [
          "The public home page",
          "The site domain name",
          "Customer-account depth where data, permissions, and danger live",
          "The connection encryption certificate",
        ],
        answer: 2,
        explanationAr:
          "واجهة المتجر لا تمثل التطبيق؛ جلسة اختبار مخصصة تفتح العمق الحقيقي.",
        explanationEn:
          "The shop window is not the app; a dedicated test session opens real depth.",
      },
      {
        questionAr: "تنبيه XSS عالٍ من DAST أول خطوة مهنية:",
        questionEn: "First professional step on a high DAST XSS alert:",
        optionsAr: [
          "إعلان اختراق مؤكد فورًا",
          "حذف التطبيق من الإنتاج",
          "تجاهله لأنه آلي المصدر",
          "تحقق بشري بإعادة إنتاج قبل إعلان ثغرة وخطة إصلاح",
        ],
        optionsEn: [
          "Announce a confirmed breach immediately",
          "Delete the app from production",
          "Ignore it because it is machine-sourced",
          "Human verification by reproduction before declaring a flaw and fix plan",
        ],
        answer: 3,
        explanationAr:
          "بعض التنبيهات إيجابيات كاذبة سياقية؛ التحقق يحمي الثقة ويوجه الإصلاح بدقة.",
        explanationEn:
          "Some alerts are contextual false positives; verification protects trust and directs the fix precisely.",
      },
    ],
  },
];
