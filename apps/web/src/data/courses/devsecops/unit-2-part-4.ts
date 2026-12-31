import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit2Part4Lessons: CourseLesson[] = [
  {
    slug: "unit2-project-artifact-trust-pipeline",
    titleAr: "مشروع الوحدة الثانية: أنبوب ثقة قطع كامل من الصفر",
    titleEn: "Unit 2 Project: A Complete Artifact-Trust Pipeline from Zero",
    summaryAr:
      "مشروع يجمع الوحدة: أنبوب إصدار محصّن يفحص بنية IaC، يبني صورة، يولد SBOM، يوقع بCosign بلا مفاتيح، يصدر إثبات منشأ SLSA، يفحص ديناميكيًا نسخة مؤقتة، ويتحقق من كل ذلك قبل نشر ببيئة محمية — مع اختبارات منع سلبية وتقرير ثقة للمستهلك.",
    summaryEn:
      "A unit-combining project: a hardened release pipeline scanning IaC, building an image, generating an SBOM, signing keyless with Cosign, issuing SLSA provenance, dynamically scanning an ephemeral copy, and verifying all of it before protected-environment deployment — with negative block tests and a consumer trust report.",
    duration: "150 دقيقة",
    source: "https://slsa.dev/",
    prerequisitesAr: [
      "دروس الوحدة الثانية الستة ومشروع الوحدة الأولى.",
      "مستودع مشروع الوحدة الأولى أو تطبيق نموذجي جديد.",
    ],
    prerequisitesEn: [
      "The six unit-two lessons and the unit-one project.",
      "Your unit-one project repository or a new sample app.",
    ],
    objectivesAr: [
      "تركيب أنبوب إصدار بمراحل فحص وبناء وتوقيع وإثبات وتحقق.",
      "ضبط صلاحيات دنيا وفصل وظائف بناء وتوقيع ونشر.",
      "ربط SBOM وتوقيع وإثبات منشأ ببصمة صورة واحدة.",
      "اختبار منع سلبي: صورة غريبة أو معدلة ترفض قبل النشر.",
      "كتابة تقرير ثقة مستهلك يشرح كيف يتحقق عميل بنفسه.",
    ],
    objectivesEn: [
      "Assemble a release pipeline with scan, build, sign, attest, and verify stages.",
      "Set least-privilege permissions and separate build, sign, and deploy jobs.",
      "Bind SBOM, signature, and provenance to one image digest.",
      "Negative block test: a foreign or modified image is rejected before deployment.",
      "Write a consumer trust report explaining how a customer verifies independently.",
    ],
    explanationAr: [
      "مشروع الوحدة الثانية يركب سلسلة ثقة كاملة: كل درس أعطى حلقة — فحص بنية، تحصين أنبوب، جرد مكونات، توقيع، إثبات منشأ، فحص ديناميكي — والمشروع يصلها بسلسلة واحدة لا تنكسر بصمت. القطعة النهائية صورة ببصمة واحدة تحمل SBOM موقعة وإثبات منشأ موقعًا، وبوابة تحقق قبل نشر محمي ترفض أي انحراف. هذا هو الفرق بين أدوات متفرقة ومنظومة ثقة.",
      "ترتيب المراحل قرار أمني: افحص البنية والشيفرة والتبعيات قبل البناء، ابنِ مرة واحدة، افحص الصورة وولّد SBOM من القطعة نفسها، افحص نسخة مؤقتة ديناميكيًا، وقّع واثبت المنشأ للبصمة المفحوصة، تحقق بهوية حرفية، ثم انشر ببيئة محمية. بناء القطعة مرة واحدة وترقيتها عبر البيئات ببصمتها — لا إعادة بناء لكل بيئة — شرط أن يعني التوقيع شيئًا.",
      "ومعيار النجاح اختبارات منع سلبية موثقة: صورة معدلة بايتًا ترفض، توقيع هوية غريبة يرفض، إثبات منشأ مفقود يرفض. سلسلة ثقة لم ترها ترفض شيئًا سلسلة غير مختبرة، وتقرير مستهلك يشرح لعميلك كيف يتحقق بنفسه بأوامر منشورة هو المنتج النهائي الحقيقي للمشروع.",
    ],
    explanationEn: [
      "The unit-two project assembles a complete trust chain: each lesson gave a link — IaC scanning, pipeline hardening, component inventory, signing, provenance, dynamic scanning — and the project connects them into one chain that cannot break silently. The final artifact is an image with one digest carrying a signed SBOM and signed provenance, and a verification gate before protected deployment rejecting any deviation. That is the difference between scattered tools and a trust system.",
      "Stage order is a security decision: scan infrastructure, code, and dependencies before building; build once; scan the image and generate the SBOM from the artifact itself; dynamically scan an ephemeral copy; sign and attest the scanned digest; verify with literal identity; then deploy behind a protected environment. Building the artifact once and promoting it across environments by digest — never rebuilding per environment — is the condition for the signature to mean anything.",
      "Success criteria are documented negative block tests: a one-byte-modified image rejected, a foreign-identity signature rejected, missing provenance rejected. A trust chain never seen rejecting anything is untested, and a consumer report explaining how your customer verifies independently with published commands is the project's real final product.",
    ],
    sections: [
      {
        title: {
          ar: "المرحلة 1-2: فحوص ما قبل البناء والبناء الواحد",
          en: "Stages 1-2: pre-build scans and build-once",
        },
        paragraphs: {
          ar: [
            "أنبوبك يبدأ بفحوص طلب سحب الوحدة الأولى مضافًا إليها Checkov للبنية، ثم وظيفة بناء واحدة تنتج صورة بوسم بصمة الالتزام وتصدر بصمتها مخرجًا رسميًا تستهلكه كل المراحل اللاحقة. لا مرحلة لاحقة تعيد البناء أو تثق بوسم متحرك؛ البصمة هي هوية القطعة عبر السلسلة كلها.",
            "ملاحظة صدق: المشروع ينفذ على حسابك وأدواتك؛ الإعدادات هنا هيكل موجه والمخرجات توضيحية الشكل.",
          ],
          en: [
            "Your pipeline starts with unit-one pull-request scans plus Checkov for infrastructure, then one build job producing an image tagged with the commit SHA and emitting its digest as an official output consumed by every later stage. No later stage rebuilds or trusts a moving tag; the digest is the artifact's identity across the whole chain.",
            "Honesty note: the project runs on your account and tools; configs here are a guided skeleton with illustrative output.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# هيكل أنبوب ثقة القطع — وظائف منفصلة بصلاحيات دنيا\nname: release-trust\non: { push: { branches: [main] } }\npermissions: {}\njobs:\n  scan:            # فحوص شيفرة وتبعيات وبنية وأسرار\n    permissions: { contents: read, security-events: write }\n    runs-on: ubuntu-latest\n    steps: [{ uses: actions/checkout@v4 }]  # + خطوات الفحص من الدروس\n  build:           # بناء واحد وتصدير بصمة\n    needs: scan\n    permissions: { contents: read, packages: write }\n    runs-on: ubuntu-latest\n    outputs: { digest: "${{ steps.build.outputs.digest }}" }\n    steps: [{ uses: actions/checkout@v4 }]  # + بناء ودفع صورة',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) صفر صلاحيات افتراضية ووظائف منفصلة. (2) فحص قبل بناء بصلاحيات قراءة وتقارير. (3) بناء واحد يصدر بصمة تربط المراحل اللاحقة كلها. لم يُشغّل هنا؛ هيكل موجه لمشروعك.",
            en: "Line by line: (1) zero default permissions, separated jobs. (2) scan before build with read and report permissions. (3) one build emitting a digest binding all later stages. Not run here; a guided skeleton for your project.",
          },
          expectedOutput:
            "# مخرجات توضيحية: فحوص خضراء وصورة ببصمة مصدرة\n# كل مرحلة لاحقة تستهلك البصمة نفسها حرفيًا",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ابنِ مرة ورقِّ بالبصمة",
            en: "Build once, promote by digest",
          },
          body: {
            ar: "إعادة بناء لكل بيئة تنتج قطعًا مختلفة لم تفحص ولم توقع. قطعة واحدة مفحوصة موقعة ترقى عبر البيئات ببصمتها.",
            en: "Rebuilding per environment produces different artifacts never scanned or signed. One scanned signed artifact promotes across environments by digest.",
          },
        },
      },
      {
        title: {
          ar: "المرحلة 3-4: SBOM وديناميكي وتوقيع وإثبات",
          en: "Stages 3-4: SBOM, dynamic scan, sign, attest",
        },
        paragraphs: {
          ar: [
            "من بصمة الصورة: فحص Trivy أخير، SBOM بSyft بصيغتين، نسخة مؤقتة لفحص ZAP أساسي، ثم توقيع Cosign بلا مفاتيح وإثبات منشأ SLSA وإرفاق SBOM شهادة موقعة — كلها مربوطة بالبصمة نفسها وبهوية أنبوب إصدارك. ترتيب التوقيع بعد كل الفحوص يجعل التوقيع شهادة على قطعة مفحوصة موثقة لا وعدًا مبكرًا.",
            "وظيفة التوقيع منفصلة بصلاحية هوية ودفع توقيع فقط، لا أسرار نشر ولا صلاحيات كتابة شيفرة؛ فصل الوظائف يحد أثر اختراق أي مرحلة.",
          ],
          en: [
            "From the image digest: final Trivy scan, Syft SBOM in both formats, ephemeral copy for ZAP baseline, then keyless Cosign signing, SLSA provenance attestation, and SBOM attached as signed attestation — all bound to the same digest and your release pipeline identity. Signing after all scans makes the signature attest a scanned documented artifact, not an early promise.",
            "The signing job is separate with only identity and signature-push permissions, no deployment secrets or code-write rights; job separation limits any stage compromise's impact.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# وظيفة توقيع وإثبات منفصلة بأقل صلاحية\n  sign-attest:\n    needs: build\n    permissions:\n      id-token: write        # هوية توقيع وإثبات مؤقتة\n      packages: write        # دفع توقيعات وشهادات بجانب الصورة\n      attestations: write\n    runs-on: ubuntu-latest\n    steps:\n      - uses: sigstore/cosign-installer@v3\n      # cosign sign بصمة الصورة + إرفاق SBOM + إثبات منشأ SLSA\n      # كلها مربوطة ببصمة وظيفة البناء المصدرة",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) وظيفة لاحقة للبناء بصلاحيات هوية وشهادات فقط. (2) توقيع وإرفاق وإثبات للبصمة نفسها. (3) لا أسرار نشر هنا إطلاقًا. لم يُشغّل هنا؛ هيكل موجه.",
            en: "Line by line: (1) a post-build job with only identity and attestation permissions. (2) sign, attach, and attest the same digest. (3) no deployment secrets here at all. Not run here; guided skeleton.",
          },
          expectedOutput:
            "# مخرجات توضيحية: توقيع وSBOM وإثبات مسجلة بجانب الصورة\n# سجل شفافية يوثق هوية أنبوب الإصدار والتوقيت",
        },
        callout: {
          kind: "security",
          title: {
            ar: "وقّع بعد الفحص لا قبله",
            en: "Sign after scanning, not before",
          },
          body: {
            ar: "توقيع مبكر يشهد لقطعة لم تفحص بعد. الترتيب الصحيح يجعل التوقيع خلاصة فحوص ناجحة موثقة.",
            en: "Early signing attests an artifact not yet scanned. Correct order makes the signature the summary of passed documented scans.",
          },
        },
      },
      {
        title: {
          ar: "المرحلة 5: تحقق ونشر محمي واختبارات منع",
          en: "Stage 5: verification, protected deploy, block tests",
        },
        paragraphs: {
          ar: [
            "وظيفة نشر أخيرة ببيئة إنتاج محمية وموافقة بشرية: تتحقق أولًا من توقيع وإثبات وSBOM بهوية حرفية وبصمة متوقعة، فإن فشل أي تحقق توقف النشر وتنبيه، وإن نجح نشر بالبصمة نفسها عبر OIDC بلا مفتاح ثابت. ثم اختبارات منعك السلبية الثلاثة موثقة: معدل وغريب ومفقود الإثبات — كلها مرفوضة قبل أي تشغيل.",
            "تقرير ثقة المستهلك يختم المشروع: أوامر تحقق منشورة يستطيع عميل تنفيذها بنفسه، هوية متوقعة حرفية، ومواضع SBOM وإثبات كل إصدار. ثقة لا يستطيع العميل فحصها بنفسه ادعاء لا منظومة.",
          ],
          en: [
            "A final deploy job behind a protected production environment with human approval: first verify signature, provenance, and SBOM with literal identity and expected digest; any failure stops deployment with an alert; success deploys the same digest via OIDC with no static key. Then your three documented negative block tests: modified, foreign, and provenance-missing — all rejected before any run.",
            "A consumer trust report closes the project: published verification commands a customer can run independently, literal expected identity, and locations of each release's SBOM and provenance. Trust a customer cannot check themselves is a claim, not a system.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# تحقق قبل نشر — بوابة لا تقبل التجاوز\ncosign verify ghcr.io/org/myapp@sha256:<digest> \\\n  --certificate-identity-regexp "https://github.com/org/my-app/.github/workflows/release.yml@refs/heads/main" \\\n  --certificate-oidc-issuer "https://token.actions.githubusercontent.com"\ngh attestation verify oci://ghcr.io/org/myapp@sha256:<digest> --repo org/my-app\n# نجاح الاثنين شرط نشر؛ فشل أي منهما إيقاف وتنبيه',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تحقق توقيع بهوية أنبوب إصدار حرفية. (2) تحقق إثبات منشأ من المستودع المتوقع. (3) شرطا نشر متزامنان لا بديلان. لم يُشغّل هنا؛ أوامر موجهة لمشروعك وتقرير مستهلكك.",
            en: "Line by line: (1) verify signature with literal release-pipeline identity. (2) verify provenance from the expected repository. (3) two simultaneous deployment conditions, not alternatives. Not run here; guided commands for your project and consumer report.",
          },
          expectedOutput:
            "# مخرجات توضيحية: تحققان ناجحان ثم نشر محمي\n# اختبار منع: صورة معدلة تفشل التحقق ويرفض نشرها موثقًا",
        },
        callout: {
          kind: "note",
          title: {
            ar: "تقرير المستهلك منتج لا ملحق",
            en: "The consumer report is a product, not an appendix",
          },
          body: {
            ar: "عميل يستطيع التحقق بنفسه بأوامر منشورة يثق بمنظومتك لا بوعودك. اكتب التقرير كما لو كان وثيقة منتج رسمية.",
            en: "A customer who can verify independently with published commands trusts your system, not your promises. Write the report as an official product document.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "معايير تقييم مشروع الوحدة الثانية (100 نقطة)",
          en: "Unit 2 project rubric (100 points)",
        },
        headers: {
          ar: ["العنصر", "النقاط", "دليل الإنجاز"],
          en: ["Element", "Points", "Evidence"],
        },
        rows: [
          {
            cellsAr: [
              "فحوص قبل بناء تشمل IaC وبوابات الوحدة الأولى",
              "15",
              "أنبوب أخضر وتقارير مرفقة",
            ],
            cellsEn: [
              "Pre-build scans including IaC and unit-one gates",
              "15",
              "Green pipeline, attached reports",
            ],
          },
          {
            cellsAr: [
              "بناء واحد وبصمة تربط كل المراحل",
              "15",
              "بصمة مصدرة مستهلكة حرفيًا لاحقًا",
            ],
            cellsEn: [
              "Build once, digest binding all stages",
              "15",
              "Emitted digest consumed literally later",
            ],
          },
          {
            cellsAr: [
              "SBOM وتوقيع وإثبات مربوطة بالبصمة",
              "25",
              "شهادات مسجلة بجانب الصورة",
            ],
            cellsEn: [
              "SBOM, signature, provenance bound to digest",
              "25",
              "Attestations recorded beside image",
            ],
          },
          {
            cellsAr: [
              "فحص ديناميكي نسخة مؤقتة وفرز موثق",
              "15",
              "تقرير ZAP وفرز تنبيهات",
            ],
            cellsEn: [
              "Ephemeral dynamic scan, documented triage",
              "15",
              "ZAP report and alert triage",
            ],
          },
          {
            cellsAr: [
              "تحقق حرفي ونشر محمي وثلاثة اختبارات منع",
              "20",
              "رفض موثق لمعدل وغريب ومفقود إثبات",
            ],
            cellsEn: [
              "Literal verification, protected deploy, three block tests",
              "20",
              "Documented rejection of modified, foreign, missing-provenance",
            ],
          },
          {
            cellsAr: [
              "تقرير ثقة مستهلك بأوامر تحقق منشورة",
              "10",
              "وثيقة يستطيع عميل تنفيذها بنفسه",
            ],
            cellsEn: [
              "Consumer trust report with published verify commands",
              "10",
              "Document a customer can execute independently",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إعادة بناء لكل بيئة",
          en: "Rebuilding per environment",
        },
        body: {
          ar: "قطع مختلفة لكل بيئة لم تفحص ولم توقع. بناء واحد وترقية بالبصمة عبر البيئات كلها.",
          en: "Different artifacts per environment, never scanned or signed. Build once and promote by digest across all environments.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توقيع قبل اكتمال الفحوص",
          en: "Signing before scans complete",
        },
        body: {
          ar: "شهادة مبكرة لقطعة مجهولة الحالة. وقّع خلاصة فحوص ناجحة موثقة فقط.",
          en: "An early certificate for an artifact of unknown state. Sign only the summary of passed documented scans.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تحقق هوية واسع عند النشر",
          en: "Broad identity verification at deployment",
        },
        body: {
          ar: "قبول أي موقع يفرغ السلسلة كلها. هوية مستودع وأنبوب وفرع حرفية عند بوابة النشر.",
          en: "Accepting any signer empties the whole chain. Literal repository, workflow, and branch identity at the deploy gate.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ثلاثة اختبارات منع موثقة",
          en: "Three documented block tests",
        },
        prompt: {
          ar: "نفذ ووثق رفض: صورة معدلة، توقيع هوية غريبة، قطعة بلا إثبات منشأ. كل رفض بدليل بوابة تحقق وموضع توقف.",
          en: "Execute and document rejection of: modified image, foreign-identity signature, artifact without provenance. Each rejection with verification-gate evidence and stop position.",
        },
        requirements: {
          ar: [
            "ثلاث حالات رفض موثقة بأدلة",
            "موضع توقف كل حالة في الأنبوب",
            "ملاحظة في تقرير ثقة المستهلك",
          ],
          en: [
            "Three documented rejections with evidence",
            "Stop position of each in the pipeline",
            "Note in the consumer trust report",
          ],
        },
        hint: {
          ar: "استخدم صور اختبار وبصمات مزيفة الشكل في بيئة معزولة؛ الهدف إثبات الرفض لا تعريض إنتاج.",
          en: "Use test images and shape-fake digests in an isolated environment; the goal is proving rejection, not exposing production.",
        },
        solution: {
          language: "text",
          code: "# معدل: بصمة لا تطابق توقيعًا — رفض تحقق\n# غريب: توقيع سليم بهوية مستودع آخر — رفض هوية\n# مفقود إثبات: لا شهادة منشأ — رفض سياسة قبول\n# الثلاثة توقف قبل نشر وتوثق في التقرير",
          explanation: {
            ar: "اختبارات المنع تثبت أن السلسلة ترفض فعلًا لا أنها خضراء مصادفة، وهي أقوى أدلة تقرير ثقتك.",
            en: "Block tests prove the chain truly rejects rather than being green by chance — your trust report's strongest evidence.",
          },
        },
      },
      {
        title: {
          ar: "صفحة ثقة لعميل مؤسسي",
          en: "Enterprise customer trust page",
        },
        prompt: {
          ar: "اكتب صفحة لعميل مؤسسي يقيم منتجك: سلسلة الثقة، أوامر تحقق، مواضع SBOM وإثبات، مستوى SLSA مدعوم بتحقق، وحدود صادقة.",
          en: "Write a page for an enterprise customer evaluating your product: trust chain, verification commands, SBOM and provenance locations, verification-backed SLSA level, and honest limits.",
        },
        requirements: {
          ar: [
            "أوامر تحقق قابلة للتنفيذ المستقل",
            "ادعاء مستوى مدعوم بتحقق لا مبالغة",
            "حدود صادقة لما لا تثبته السلسلة",
          ],
          en: [
            "Independently executable verification commands",
            "Verification-backed level claim, no exaggeration",
            "Honest limits of what the chain does not prove",
          ],
        },
        hint: {
          ar: "العميل المؤسسي يختبر ادعاءاتك بأدواته؛ صفحة صادقة قابلة للفحص تتفوق على وعود لامعة تنهار عند التدقيق.",
          en: "Enterprise customers test your claims with their tools; an honest checkable page beats shiny promises collapsing at audit.",
        },
        solution: {
          language: "text",
          code: "# كل إصدار: صورة ببصمة وSBOM موقعة وإثبات منشأ موقع\n# تحقق بنفسك بالأوامر المنشورة والهوية الحرفية المتوقعة\n# حدودنا: السلسلة تثبت مصدرًا وسلامة، لا خلو شيفرة من كل ثغرة",
          explanation: {
            ar: "الصدق في الحدود يبني ثقة مؤسسية أعمق من ادعاء كمال؛ العميل الخبير يميز منظومة ناضجة من تسويق.",
            en: "Honesty about limits builds deeper enterprise trust than perfection claims; expert customers distinguish mature systems from marketing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سلسلة ثقة كاملة: فحص وبناء واحد وSBOM وتوقيع وإثبات وتحقق ونشر محمي.",
      "بصمة واحدة تربط كل المراحل والشهادات، وإعادة البناء لكل بيئة تهدم المعنى.",
      "توقيع بعد الفحوص شهادة على قطعة مفحوصة موثقة المكونات والمنشأ.",
      "ثلاثة اختبارات منع موثقة تثبت أن السلسلة ترفض لا أنها خضراء مصادفة.",
      "تقرير مستهلك بأوامر تحقق منشورة يحول ثقتك من ادعاء لمنظومة قابلة للفحص.",
    ],
    takeawaysEn: [
      "A complete trust chain: scan, build once, SBOM, sign, attest, verify, protected deploy.",
      "One digest binds all stages and attestations; rebuilding per environment destroys meaning.",
      "Signing after scans attests a scanned artifact with documented components and provenance.",
      "Three documented block tests prove the chain rejects, not merely green by chance.",
      "A consumer report with published verification commands turns your trust from claim into checkable system.",
    ],
    glossary: [
      {
        term: "Trust Chain",
        termAr: "سلسلة الثقة",
        definition: {
          ar: "حلقات فحص وتوقيع وإثبات وتحقق متصلة ببصمة واحدة.",
          en: "Connected scan, sign, attest, and verify links bound by one digest.",
        },
      },
      {
        term: "Build Once",
        termAr: "البناء الواحد",
        definition: {
          ar: "بناء قطعة واحدة وترقيتها بالبصمة عبر البيئات.",
          en: "Building one artifact and promoting it by digest across environments.",
        },
      },
      {
        term: "Promotion",
        termAr: "الترقية",
        definition: {
          ar: "نقل قطعة مفحوصة موقعة لبيئة تالية ببصمتها نفسها.",
          en: "Moving a scanned signed artifact to the next environment by same digest.",
        },
      },
      {
        term: "Verification Gate",
        termAr: "بوابة التحقق",
        definition: {
          ar: "شرط آلي يرفض قطعة غير مطابقة التوقيع أو الإثبات.",
          en: "An automated condition rejecting non-matching signature or provenance.",
        },
      },
      {
        term: "Consumer Trust Report",
        termAr: "تقرير ثقة المستهلك",
        definition: {
          ar: "وثيقة أوامر تحقق مستقل وهوية متوقعة وحدود صادقة.",
          en: "A document of independent verification commands, expected identity, and honest limits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# محاكاة بوابة تحقق سلسلة ثقة قبل نشر\nartifact = {"digest": "sha256:abc", "signed_by": "org/my-app/release.yml", "provenance": True, "sbom": True}\nexpected = "org/my-app/release.yml"\nchecks = [\n    ("signature identity", artifact["signed_by"] == expected),\n    ("provenance present", artifact["provenance"]),\n    ("sbom attached", artifact["sbom"]),\n]\nfor name, ok in checks:\n    print(f"{name}: {\'PASS\' if ok else \'FAIL\'}")\nprint("DEPLOY" if all(ok for _, ok in checks) else "BLOCKED")\n# المخرجات الحرفية عند التشغيل:\n# signature identity: PASS\n# provenance present: PASS\n# sbom attached: PASS\n# DEPLOY',
    quiz: [
      {
        questionAr: "بناء القطعة مرة واحدة وترقيتها بالبصمة مهم لأن:",
        questionEn: "Building once and promoting by digest matters because:",
        optionsAr: [
          "التوقيع والفحص يلتصقان بقطعة بعينها لا بنسخ معاد بناؤها مختلفة",
          "يوفر وقت شبكة فقط",
          "يلغي الحاجة لبيئات اختبار",
          "يجعل الوسم أجمل",
        ],
        optionsEn: [
          "Signature and scans stick to an exact artifact, not different rebuilt copies",
          "It only saves network time",
          "It eliminates test environments",
          "It makes the tag prettier",
        ],
        answer: 0,
        explanationAr:
          "إعادة البناء تنتج قطعة أخرى لم تفحص ولم توقع، فتنكسر سلسلة الثقة بصمت.",
        explanationEn:
          "Rebuilding produces another artifact never scanned or signed, silently breaking the trust chain.",
      },
      {
        questionAr: "ترتيب التوقيع الصحيح في السلسلة:",
        questionEn: "Correct signing position in the chain:",
        optionsAr: [
          "قبل أي فحص لتسريع النشر، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "بعد اكتمال الفحوص وSBOM والديناميكي على البصمة نفسها",
          "بعد نشر الإنتاج بأسبوع، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "عند طلب العميل فقط، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Before any scan to speed deployment in all cases and contexts without any exception",
          "After scans, SBOM, and dynamic checks complete on the same digest",
          "A week after production deployment whatever the system size or runtime environment",
          "Only when a customer asks as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "التوقيع خلاصة شهادة على قطعة مفحوصة موثقة، لا وعد مبكر مجهول الحالة.",
        explanationEn:
          "The signature summarizes attestation of a scanned documented artifact, not an early promise of unknown state.",
      },
      {
        questionAr: "أقوى دليل أن سلسلة الثقة تعمل:",
        questionEn: "Strongest evidence the trust chain works:",
        optionsAr: [
          "أنبوب أخضر دائمًا، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "عدد أدوات مثبتة كبير، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "اختبارات منع موثقة لمعدل وغريب ومفقود إثبات",
          "شعارات أمان على الموقع، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "An always-green pipeline in all cases and contexts without any exception",
          "Many installed tools whatever the system size or runtime environment",
          "Documented block tests for modified, foreign, and provenance-missing artifacts",
          "Security badges on the website as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr:
          "سلسلة لم ترها ترفض شيئًا غير مختبرة؛ الرفض الموثق دليل عمل حقيقي.",
        explanationEn:
          "A chain never seen rejecting is untested; documented rejection is real working evidence.",
      },
      {
        questionAr: "تقرير ثقة المستهلك الناضج يتضمن:",
        questionEn: "A mature consumer trust report includes:",
        optionsAr: [
          "وعود كمال بلا حدود، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "أسرار أنبوب داخلية كاملة، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "أسماء كل مطور وعناوينهم، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "أوامر تحقق مستقل وهوية حرفية وحدود صادقة لما لا تثبته السلسلة",
        ],
        optionsEn: [
          "Perfection promises without limits in all cases and contexts without any exception",
          "Full internal pipeline secrets whatever the system size or runtime environment",
          "Every developer's name and address as an absolute rule allowing no tuning, graduation, or review",
          "Independent verification commands, literal identity, and honest limits of what the chain does not prove",
        ],
        answer: 3,
        explanationAr:
          "ثقة قابلة للفحص المستقل وصدق في الحدود يميزان منظومة ناضجة من تسويق.",
        explanationEn:
          "Independently checkable trust and honest limits distinguish a mature system from marketing.",
      },
    ],
  },
];
