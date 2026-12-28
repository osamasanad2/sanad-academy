import type { CourseLesson } from "@/data/course-types";

export const cloudSecurityUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "cloud-devsecops-supply-chain",
    titleAr:
      "DevSecOps وسلسلة الإمداد (DevSecOps & Supply Chain): خط نشر لا يثق ولا يُخترق بصمت",
    titleEn:
      "DevSecOps and supply chain: a pipeline that neither trusts blindly nor falls silently",
    summaryAr:
      "خط النشر مفتاح الإنتاج، وسلسلة الإمداد بابها الخلفي إن أُهملت. درس DevSecOps: فحوص أمنية في خط النشر (SAST/SCA/DAST ومسح أسرار وصور)، قائمة مكونات برمجية (SBOM)، توقيع ومصدر بناء موثوق (Provenance/SLSA)، تبعيات مثبتة ومراجعة، وهوية نشر OIDC ضيقة، حتى يعرف كل إصدار مما بُني ومن بناه وهل عُبث به.",
    summaryEn:
      "The pipeline is the production key, and the supply chain its back door if neglected. This DevSecOps lesson covers pipeline security checks (SAST, SCA, DAST, secret and image scanning), software bill of materials (SBOM), signing and trusted build provenance (SLSA), pinned reviewed dependencies, and narrow OIDC deploy identity—so every release knows what it was built from, who built it, and whether it was tampered with.",
    duration: "75 دقيقة",
    source: "https://slsa.dev/spec/v1.0/",
    prerequisitesAr: [
      "دروس IaC وOIDC وحاويات موقعة؛ هنا خط النشر كله سلسلة ثقة واحدة.",
      "أمن تطبيقات الويب: SAST وDAST وSCA من درس الاختبار الأمني.",
    ],
    prerequisitesEn: [
      "IaC, OIDC, and signed containers lessons; here the whole pipeline is one trust chain.",
      "Web security: SAST, DAST, and SCA from the security testing lesson.",
    ],
    objectivesAr: [
      "دمج فحوص SAST وSCA ومسح أسرار وصور في خط نشر ببوابات رفض واضحة.",
      "إنتاج قائمة مكونات SBOM لكل إصدار وربطها بثغرات مكتشفة لاحقًا.",
      "توقيع مخرجات البناء وإثبات مصدرها بمعايير Provenance وSLSA.",
      "تثبيت تبعيات ومراجعة تحديثاتها ضد اختراق حزم وانتحال أسماء.",
      "حماية خط النشر نفسه بهوية OIDC ضيقة وصلاحيات فروع ومراجعة إعداداته.",
    ],
    objectivesEn: [
      "Integrate SAST, SCA, secret, and image scanning into the pipeline with clear refusal gates.",
      "Produce an SBOM per release and link it to later-discovered vulnerabilities.",
      "Sign build outputs and prove their origin with provenance and SLSA standards.",
      "Pin dependencies and review updates against package compromise and typosquatting.",
      "Protect the pipeline itself with narrow OIDC identity, branch rights, and reviewed configuration.",
    ],
    explanationAr: [
      "DevSecOps يعني فحوص أمن آلية داخل خط النشر لا مراجعة أخيرة قبل الإطلاق: تحليل كود ثابت (SAST) يصيد أنماط ثغرات، تحليل مكونات (SCA) يفحص تبعيات معروفة الثغرات، مسح أسرار وصور وبنية ككود، واختبار ديناميكي (DAST) على بيئة اختبار. بوابات رفض بمعايير واضحة: حرج مستغل يوقف، ومتوسط يوثق بمهلة، حتى لا يتحول الفحص ضجيجًا يُتجاوز.",
      "قائمة المكونات البرمجية (SBOM) جرد مكونات كل إصدار بإصداراتها وبصماتها. عند إعلان ثغرة في مكتبة شعبية، سؤال «هل نستخدمها وأين؟» يجيب في دقائق من SBOM بدل بحث محموم في مستودعات. SBOM بلا ربط بتنبيهات ثغرات ومالك إصلاح أرشيف؛ مربوطًا بهما نظام استجابة سريع.",
      "مصدر البناء الموثوق (Provenance) يثبت أن مخرجًا بُني من كود وخط ومدخلات محددة، بتوقيع يتحقق منه النشر قبل القبول. إطار SLSA يرتب مستويات نضج من توثيق البناء حتى بناء معزول مقاوم للعبث. بدونه قد يدخل مخرج معبث به من جهاز مطور مخترق أو خط مخترق إلى إنتاج موقّعًا ظاهريًا بثقة كاملة.",
      "التبعيات كود غيرك يعمل بصلاحياتك: ثبّت إصدارات وبصمات، راجع تحديثات كتغيير كود، احذر انتحال أسماء حزم (Typosquatting) وحزمًا مهجورة أو مالكًا تغير فجأة، وقلّل عدد التبعيات أصلًا. وخط النشر نفسه هدف: إعداداته كود يُراجع، فروعه محمية، هويته OIDC ضيقة، وأسراره معدومة أو خزنة قصيرة.",
    ],
    explanationEn: [
      "DevSecOps means automated security checks inside the pipeline, not a final review before launch: static analysis (SAST) hunting flaw patterns, component analysis (SCA) checking dependencies with known vulnerabilities, secret/image/IaC scanning, and dynamic testing (DAST) on a test environment. Refusal gates with clear criteria: exploitable critical stops, medium documented with a window—so scanning does not become bypassed noise.",
      "A software bill of materials (SBOM) inventories every release's components with versions and hashes. When a popular library flaw is announced, 'do we use it and where?' answers in minutes from the SBOM instead of frantic repo searching. An SBOM unlinked to vulnerability alerts and a repair owner is an archive; linked to both, it is a rapid-response system.",
      "Build provenance proves an output was built from specific code, pipeline, and inputs, with a signature deployment verifies before acceptance. The SLSA framework orders maturity levels from documented builds to isolated tamper-resistant building. Without it, a tampered output from a compromised developer machine or pipeline can enter production apparently signed with full trust.",
      "Dependencies are others' code running with your privileges: pin versions and hashes, review updates as code changes, beware typosquatting and abandoned packages or suddenly changed owners, and reduce dependency count in the first place. The pipeline itself is a target: its configuration is reviewed code, branches protected, identity narrow OIDC, secrets nonexistent or short-lived vault values.",
    ],
    sections: [
      {
        title: {
          ar: "بوابات فحص في خط النشر بمعايير رفض",
          en: "Pipeline scan gates with refusal criteria",
        },
        paragraphs: {
          ar: [
            "رتب الفحوص بسرعتها وقيمتها: مسح أسرار وSAST سريع عند كل التزام، SCA وصور وبنية عند بناء، DAST على بيئة اختبار قبل إنتاج. كل بوابة بمعيار: ما يوقف النشر، ما يوثق بمهلة ومالك، وما يتجاهل بتعليل. بوابة توقف كل شيء تُلغى، وبوابة لا توقف شيئًا تجميل.",
            "نتائج فحص بلا مالك ومهلة تتراكم حتى تصبح خلفية. لوحة واحدة تجمع ثغرات كود وتبعيات وصور وبنية بمالك وخطورة واستغلال ومهلة، وتراجع أسبوعيًا كعمل منتج لا هواية أمنية.",
          ],
          en: [
            "Order checks by speed and value: secret scanning and fast SAST per commit, SCA/images/IaC at build, DAST on a test environment before production. Each gate with criteria: what stops deploy, what documents with window and owner, what ignores with justification. A gate stopping everything gets disabled; a gate stopping nothing is decoration.",
            "Scan findings without owner and window accumulate into background. One board gathers code, dependency, image, and IaC vulnerabilities with owner, severity, exploitation, and window, reviewed weekly as product work, not a security hobby.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# Pipeline security gates (conceptual stages)\nstages: [scan-secrets, sast, sca, build, scan-image, dast, deploy]\nscan-secrets: {script: "gitleaks detect --redact"}\nsast:         {script: "semgrep ci --error"}\nsca:          {script: "osv-scanner --lockfile=package-lock.json"}\nscan-image:   {script: "trivy image --exit-code 1 --severity CRITICAL app:$CI_COMMIT_SHA"}\n# Critical exploitable findings fail the pipeline',
          explanation: {
            ar: "بوابات فحص متدرجة توقف الحرج المستغل قبل النشر.",
            en: "Layered scan gates stopping exploitable critical findings before deploy.",
          },
          expectedOutput: "Pipeline passed: all gates green",
        },
        table: {
          title: {
            ar: "قرار: أي فحص لأي مرحلة؟",
            en: "Decision: which check at which stage?",
          },
          headers: {
            ar: ["المرحلة", "الفحص", "يوقف النشر عند"],
            en: ["Stage", "Check", "Stops deploy on"],
          },
          rows: [
            {
              cellsAr: [
                "كل التزام",
                "مسح أسرار وSAST سريع",
                "سر مكشوف أو نمط حقن واضح",
              ],
              cellsEn: [
                "Every commit",
                "Secret scan, fast SAST",
                "Exposed secret or clear injection pattern",
              ],
            },
            {
              cellsAr: [
                "البناء",
                "SCA وفحص صورة وبنية ككود",
                "ثغرة حرجة مستغلة في تبعية أو صورة",
              ],
              cellsEn: [
                "Build",
                "SCA, image and IaC scanning",
                "Exploitable critical flaw in dependency or image",
              ],
            },
            {
              cellsAr: [
                "قبل إنتاج",
                "DAST على بيئة اختبار وتوقيع ومصدر",
                "ثغرة ديناميكية عالية أو مخرج غير موقّع",
              ],
              cellsEn: [
                "Pre-production",
                "DAST on test env, signature and provenance",
                "High dynamic flaw or unsigned output",
              ],
            },
            {
              cellsAr: [
                "بعد النشر",
                "مطابقة SBOM بتنبيهات ومراقبة وقت تشغيل",
                "ثغرة مكتبة جديدة في إصدار حي",
              ],
              cellsEn: [
                "Post-deploy",
                "SBOM alert matching, runtime monitoring",
                "New library flaw in a live release",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فحص بلا بوابة رفض تقرير لا ضابط",
            en: "Note: scanning without a refusal gate is a report, not a control",
          },
          body: {
            ar: "حدد ما يوقف النشر كتابة، وإلا مر الحرج مع ضغط إطلاق.",
            en: "Define in writing what stops deploy, or critical findings pass under launch pressure.",
          },
        },
      },
      {
        title: {
          ar: "SBOM وتوقيع ومصدر بناء موثوق",
          en: "SBOM, signing, and trusted build provenance",
        },
        paragraphs: {
          ar: [
            "يولّد خط البناء SBOM لكل مخرج ويربطه ببصمة الصورة أو الحزمة، وينشره مع الإصدار في سجل مكونات قابل للبحث. تنبيه ثغرة مكتبة يطابق SBOMs حية فيحدد خدمات متأثرة ومالكيها خلال دقائق.",
            "توقيع المخرج ومصدر بنائه يتحقق منهما النشر: صورة غير موقعة أو مصدرها خط غريب ترفض قبولًا. مستويات SLSA تدرج النضج؛ ابدأ بتوثيق وتوقيع، ثم بناء معزول بمدخلات مثبتة وبلا وصول شبكي حر أثناء البناء.",
          ],
          en: [
            "The build pipeline generates an SBOM per output, links it to the image or package digest, and publishes it with the release in a searchable component registry. A library-flaw alert matches live SBOMs, identifying affected services and owners within minutes.",
            "Output signature and build provenance are verified by deployment: an unsigned image or one from a foreign pipeline is refused admission. SLSA levels grade maturity; start with documentation and signing, then isolated building with pinned inputs and no free network access during build.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Generate SBOM + sign image (conceptual, your pipeline)\nsyft registry.example/app:v1.4.2 -o spdx-json > sbom.spdx.json\ncosign sign registry.example/app@sha256:abc123\ncosign verify registry.example/app@sha256:abc123 \\\n  --certificate-identity-regexp 'https://github.com/org/app/.*' \\\n  --certificate-oidc-issuer https://token.actions.githubusercontent.com",
          explanation: {
            ar: "SBOM وتوقيع هوية خط بناء يتحقق منه النشر.",
            en: "SBOM and pipeline-identity signing verified by deployment.",
          },
          expectedOutput:
            "Verification for registry.example/app@sha256:abc123 --\nThe following checks were performed: signature, identity, transparency log",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اربط SBOM بتنبيه ثغرات ومالك",
            en: "Tip: link the SBOM to flaw alerts and an owner",
          },
          body: {
            ar: "SBOM لا يطابق تنبيهات ولا يملكه أحد أرشيف؛ مربوطًا بهما استجابة دقائق.",
            en: "An SBOM matching no alerts and owned by nobody is an archive; linked to both, minutes-fast response.",
          },
        },
      },
      {
        title: {
          ar: "تبعيات مثبتة وخط نشر محمي نفسه",
          en: "Pinned dependencies and a protected pipeline itself",
        },
        paragraphs: {
          ar: [
            "ملفات قفل (Lockfiles) تثبت إصدارات وبصمات تبعيات، وتحديثات آلية مقترحة بطلبات مراجعة تفحص تغيير مالك أو سكربتات تثبيت مشبوهة. تثبيت حزمة بسكربت يعمل عند التثبيت بصلاحيات بناء كاملة يستحق حذر كود إنتاج نفسه.",
            "حماية خط النشر: فروع محمية بمراجعة، إعدادات خط ككود مراجع، هوية OIDC بشروط فرع وبيئة، وصلاحيات خط لا تتجاوز نشر خدمته. مخترق خط نشر بصلاحيات شاملة يملك إنتاجًا موقّعًا بثقة، فعامل الخط كخدمة إنتاج حساسة.",
          ],
          en: [
            "Lockfiles pin dependency versions and hashes, and automated update proposals arrive as review requests checking owner changes or suspicious install scripts. Installing a package whose script runs at install time with full build rights deserves production-code caution itself.",
            "Pipeline protection: protected branches with review, pipeline configuration as reviewed code, OIDC identity conditioned on branch and environment, and pipeline rights not exceeding deploying its service. A compromised pipeline with sweeping rights owns trusted-signed production, so treat the pipeline as a sensitive production service.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Audit dependency freshness + known flaws (Node example)\nnpm audit --audit-level=high\nnpm outdated | head -10\n# Lockfile must be committed; installs use npm ci (exact pins)",
          explanation: {
            ar: "فحص تبعيات مثبتة بملف قفل عن ثغرات معروفة.",
            en: "Checking lockfile-pinned dependencies for known vulnerabilities.",
          },
          expectedOutput: "found 0 high severity vulnerabilities",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحديث تبعية تلقائي بلا مراجعة باب خلفي",
            en: "Warning: unreviewed automatic dependency updates are a back door",
          },
          body: {
            ar: "حزمة مخترقة تنشر إصدارًا جديدًا يصلك تلقائيًا إن قبلت كل تحديث صامتًا؛ راجع واختبر ودرّج.",
            en: "A compromised package publishes a new version reaching you automatically if every update is silently accepted; review, test, stage.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحوص بلا بوابات رفض ومالكين",
          en: "Mistake: scans without refusal gates and owners",
        },
        body: {
          ar: "نتائج تتراكم خلفية حتى يمر الحرج؛ معايير مكتوبة ومهل ولوحة واحدة.",
          en: "Findings accumulate into background until critical passes; written criteria, windows, one board.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تبعيات غير مثبتة وتحديث صامت",
          en: "Mistake: unpinned dependencies and silent updates",
        },
        body: {
          ar: "بناء اليوم غير بناء الغد وحزمة مخترقة تصلك تلقائيًا؛ قفل ومراجعة وتدرج.",
          en: "Today's build differs from tomorrow's and a compromised package reaches you automatically; lock, review, stage.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: خط نشر بصلاحيات شاملة وأسرار دائمة",
          en: "Mistake: pipeline with sweeping rights and permanent secrets",
        },
        body: {
          ar: "اختراق خط واحد يملك إنتاجًا موثوقًا؛ OIDC ضيق وفروع محمية وإعدادات مراجعة.",
          en: "One pipeline compromise owns trusted production; narrow OIDC, protected branches, reviewed configuration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بوابات خط نشر خدمة ويب",
          en: "Exercise: web service pipeline gates",
        },
        prompt: {
          ar: "صمّم مراحل خط نشر خدمة ويب بفحوص وبوابات رفض ومهل إصلاح بحسب خطورة.",
          en: "Design pipeline stages for a web service with checks, refusal gates, and severity repair windows.",
        },
        requirements: {
          ar: [
            "فحص أسرار وSAST وSCA وصورة وDAST مواضعها.",
            "ما يوقف النشر وما يوثق بمهلة.",
          ],
          en: [
            "Placement of secret, SAST, SCA, image, and DAST checks.",
            "What stops deploy versus documents with a window.",
          ],
        },
        hint: {
          ar: "سريع مبكرًا وشامل قبل إنتاج؛ بوابة توقف كل شيء تُلغى.",
          en: "Fast early, comprehensive pre-production; a gate stopping everything gets disabled.",
        },
        solution: {
          language: "bash",
          code: "cat > pipeline-gates.txt <<'EOF'\nCommit: secret scan + SAST (block: secret, injection)\nBuild: SCA + image scan + IaC scan\n  block: exploitable critical; ticket: high 14d\nPre-prod: DAST on staging + signature/provenance verify\nDeploy: OIDC narrow role, protected branch only\nPost: SBOM alert matching, runtime monitoring\nEOF\ncat pipeline-gates.txt",
          explanation: {
            ar: "بوابات متدرجة بمعايير رفض ومهل مكتوبة.",
            en: "Layered gates with written refusal criteria and windows.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استجابة ثغرة مكتبة شعبية",
          en: "Exercise: popular library flaw response",
        },
        prompt: {
          ar: "أعلنت ثغرة حرجة مستغلة في مكتبة تسجيل شعبية. باستخدام SBOM رتّب ساعة الاستجابة الأولى.",
          en: "An exploited critical flaw is announced in a popular logging library. Using SBOMs, order the first response hour.",
        },
        requirements: {
          ar: [
            "تحديد خدمات متأثرة من SBOM لا بحث يدوي.",
            "تحديث أو تخفيف وتراجع موثق لكل خدمة.",
          ],
          en: [
            "Identifying affected services from SBOMs, not manual searching.",
            "Update or mitigation and documented rollback per service.",
          ],
        },
        hint: {
          ar: "سؤال أين نستخدمها يجب أن يجيب بدقائق وإلا فـSBOM أرشيف.",
          en: "Where do we use it must answer in minutes, or the SBOM is an archive.",
        },
        solution: {
          language: "python",
          code: 'hour = [\n    "query SBOM registry: services with lib + version",\n    "rank by internet exposure + data sensitivity",\n    "patch or mitigate exposed first, staged deploy",\n    "verify signatures + SBOM of new releases",\n    "hunt exploitation signs in logs since disclosure",\n    "report status per service with owners",\n]\nfor i, step in enumerate(hour, 1):\n    print(i, step)',
          explanation: {
            ar: "SBOM مربوط بتنبيه ومالك يحول ذعرًا لخطة دقائق.",
            en: "SBOM linked to alerts and owners turns panic into a minutes plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فحوص DevSecOps بوابات رفض بمعايير ومهل ومالكين لا تقارير خلفية.",
      "SBOM لكل إصدار مربوط بتنبيهات ثغرات يجيب أين نتأثر بدقائق.",
      "توقيع ومصدر بناء SLSA يثبتان مخرجًا من كود وخط موثوقين.",
      "تبعيات مثبتة ببصمات وتحديثات مراجعة ضد حزم مخترقة.",
      "خط النشر خدمة إنتاج حساسة: OIDC ضيق وفروع محمية وإعدادات مراجعة.",
    ],
    takeawaysEn: [
      "DevSecOps checks are refusal gates with criteria, windows, and owners—not background reports.",
      "An SBOM per release linked to flaw alerts answers where we are affected in minutes.",
      "Signing and SLSA provenance prove output from trusted code and pipeline.",
      "Dependencies pinned by hash with reviewed updates against compromised packages.",
      "The pipeline is a sensitive production service: narrow OIDC, protected branches, reviewed configuration.",
    ],
    glossary: [
      {
        term: "قائمة المكونات البرمجية (SBOM)",
        definition: {
          ar: "جرد مكونات إصدار بإصداراتها وبصماتها للاستجابة للثغرات.",
          en: "Inventory of a release's components with versions and hashes for flaw response.",
        },
      },
      {
        term: "مصدر البناء (Provenance)",
        definition: {
          ar: "إثبات موقّع أن مخرجًا بُني من كود وخط ومدخلات محددة.",
          en: "Signed proof an output was built from specific code, pipeline, and inputs.",
        },
      },
      {
        term: "إطار SLSA (SLSA Framework)",
        definition: {
          ar: "مستويات نضج لسلامة سلسلة إمداد برمجية من توثيق لعزل بناء.",
          en: "Maturity levels for software supply-chain integrity, from documentation to isolated building.",
        },
      },
      {
        term: "تحليل المكونات (SCA)",
        definition: {
          ar: "فحص تبعيات معروفة الثغرات والتراخيص في كودك.",
          en: "Checking dependencies for known vulnerabilities and licenses in your code.",
        },
      },
      {
        term: "انتحال أسماء الحزم (Typosquatting)",
        definition: {
          ar: "حزمة خبيثة باسم يشبه حزمة شعبية لاصطياد خطأ كتابي.",
          en: "A malicious package named like a popular one to catch typos.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Generate SBOM + sign image (conceptual, your pipeline)\nsyft registry.example/app:v1.4.2 -o spdx-json > sbom.spdx.json\ncosign sign registry.example/app@sha256:abc123\ncosign verify registry.example/app@sha256:abc123 \\\n  --certificate-identity-regexp 'https://github.com/org/app/.*' \\\n  --certificate-oidc-issuer https://token.actions.githubusercontent.com",
    quiz: [
      {
        questionAr:
          "ثغرة حرجة مستغلة أعلنت في مكتبة تسجيل شعبية. أسرع طريقة لمعرفة خدماتك المتأثرة؟",
        questionEn:
          "An exploited critical flaw is announced in a popular logging library. Fastest way to know your affected services?",
        optionsAr: [
          "بحث يدوي في كل مستودع",
          "سؤال العملاء إن تأثروا",
          "انتظار فحص سنوي",
          "مطابقة تنبيه الثغرة مع SBOM إصدارات حية بمالكيها خلال دقائق",
        ],
        optionsEn: [
          "Manual search in every repo",
          "Asking customers if affected",
          "Waiting for an annual scan",
          "Matching the flaw alert against live releases' SBOMs with owners within minutes",
        ],
        answer: 3,
        explanationAr: "SBOM مربوط بتنبيه ومالك نظام استجابة لا أرشيف.",
        explanationEn:
          "An SBOM linked to alerts and owners is a response system, not an archive.",
      },
      {
        questionAr:
          "مخرج بناء وصل إنتاجًا موقّعًا لكن مصدره خط غريب لا خطك المعتمد. قبول النشر؟",
        questionEn:
          "A build output reached production signed but its provenance is a foreign pipeline, not your approved one. Admission?",
        optionsAr: [
          "رفض: التوقيع وحده لا يكفي؛ مصدر بناء موثوق بهوية خط معتمد شرط قبول",
          "قبول لأن التوقيع موجود",
          "قبول إن عملت الخدمة",
          "قبول ليلًا فقط",
        ],
        optionsEn: [
          "Refuse: signature alone is insufficient; trusted provenance from an approved pipeline identity is an admission condition",
          "Accept because a signature exists",
          "Accept if the service works",
          "Accept only at night",
        ],
        answer: 0,
        explanationAr: "Provenance يثبت من بنى ومن أي كود ومدخلات.",
        explanationEn:
          "Provenance proves who built it and from what code and inputs.",
      },
      {
        questionAr:
          "تحديث تبعية تلقائي صامت كل ليلة بلا مراجعة. الخطر البنيوي؟",
        questionEn:
          "Silent automatic dependency updates nightly without review. Structural risk?",
        optionsAr: [
          "بطء بناء فقط",
          "حزمة مخترقة تنشر إصدارًا خبيثًا يصلك تلقائيًا بصلاحيات بناء وإنتاج",
          "أسماء إصدارات أطول",
          "لا خطر ما دامت حديثة",
        ],
        optionsEn: [
          "Slow builds only",
          "A compromised package publishes a malicious version reaching you automatically with build and production rights",
          "Longer version names",
          "No risk while up to date",
        ],
        answer: 1,
        explanationAr: "تبعيات مثبتة وتحديثات مراجعة ومدرجة تحصر سلسلة إمداد.",
        explanationEn:
          "Pinned dependencies with reviewed staged updates contain the supply chain.",
      },
      {
        questionAr:
          "فحوص خط نشر تنتج 300 نتيجة بلا بوابات ولا مالكين والفريق يتجاوزها. الإصلاح؟",
        questionEn:
          "Pipeline scans produce 300 findings with no gates or owners and the team bypasses them. The fix?",
        optionsAr: [
          "إيقاف كل الفحوص",
          "مضاعفة الفحوص بلا بوابات",
          "معايير رفض مكتوبة: حرج مستغل يوقف، وباقٍ بمهل ومالكين ولوحة واحدة تراجع أسبوعيًا",
          "إخفاء النتائج عن الفريق",
        ],
        optionsEn: [
          "Disable all scans",
          "Double scans without gates",
          "Written refusal criteria: exploitable critical stops, the rest with windows, owners, and one weekly-reviewed board",
          "Hide findings from the team",
        ],
        answer: 2,
        explanationAr: "بوابة بمعايير ومهل ضابط؛ نتائج بلا مالك ضجيج خلفي.",
        explanationEn:
          "A gate with criteria and windows is a control; ownerless findings are background noise.",
      },
    ],
  },
  {
    slug: "cloud-database-storage-resilience",
    titleAr:
      "أمن قواعد البيانات والتخزين والنسخ (Database, Storage & Backup Security): ضد التسريب والفدية",
    titleEn:
      "Database, storage, and backup security: against leakage and ransomware",
    summaryAr:
      "قواعد البيانات والتخزين قلب البيانات وهدف التسريب والفدية الأول. درس حمايتها العميقة: وصول خاص وهوية ضيقة، تشفير ونسخ (Snapshots) محمية من المشاركة الخاطئة، روابط مؤقتة وسياسات تخزين، نسخ احتياطي معزول مقفل الاحتفاظ (Immutable Backup) مجرب الاستعادة، واستعادة زمنية (Point-in-Time Recovery) تحسم حادث حذف أو تشفير فدية.",
    summaryEn:
      "Databases and storage are the data heart and the first target of leakage and ransomware. This lesson covers their deep protection: private access and narrow identity, encryption and snapshots protected from mistaken sharing, temporary links and storage policies, isolated retention-locked immutable backups with tested restores, and point-in-time recovery deciding a deletion or ransomware-encryption incident.",
    duration: "70 دقيقة",
    source:
      "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.Security.html",
    prerequisitesAr: [
      "درس حماية البيانات: تصنيف وتشفير مغلف وحظر عمومية تخزين.",
      "شبكة خاصة وهوية ضيقة وسجلات مركزية أساس هذا الدرس.",
    ],
    prerequisitesEn: [
      "Data protection lesson: classification, envelope encryption, public-storage blocking.",
      "Private networking, narrow identity, and central logs underpin this lesson.",
    ],
    objectivesAr: [
      "عزل قواعد البيانات شبكيًا وهوية بأقل امتياز لكل تطبيق وإنسان.",
      "حماية نسخ ولقطات من مشاركة عامة أو عابرة للحسابات بالخطأ.",
      "تصميم نسخ احتياطي معزول مقفل الاحتفاظ مجرب الاستعادة دوريًا.",
      "استخدام استعادة زمنية دقيقة للعودة قبل حذف أو تشفير فدية.",
      "مراقبة قراءات جماعية وحذف نسخ وتغيير سياسات تخزين بتنبيه فوري.",
    ],
    objectivesEn: [
      "Isolate databases by network and identity with least privilege per app and human.",
      "Protect copies and snapshots from mistaken public or cross-account sharing.",
      "Design isolated retention-locked backups with periodically tested restores.",
      "Use point-in-time recovery to return before deletion or ransomware encryption.",
      "Monitor bulk reads, backup deletion, and storage policy changes with instant alerts.",
    ],
    explanationAr: [
      "قاعدة بيانات آمنة طبقات: شبكة خاصة عميقة بلا عنوان عام، هوية تطبيق ضيقة بجداول وعمليات محددة لا مسؤول قاعدة، مصادقة قوية أو هوية سحابية، تشفير سكون ونقل، وسجلات استعلام حساسة تراجع. إنسان يدير القاعدة عبر هوية مؤقتة بموافقة وسجل جلسة، لا حساب مسؤول مشترك كلمة مروره في محادثة فريق.",
      "اللقطات والنسخ (Snapshots) بيانات كاملة متنكرة: مشاركة لقطة قاعدة علنًا أو لحساب غريب تسريب كامل بضغطة. حواجز تمنع مشاركة عامة، وسياسات تسمي حسابات وجهة معتمدة، وتشفير نسخ بمفاتيح لا تفتحها وجهة غير مصرحة. راجع مشاركات نسخ قائمة دوريًا؛ نسخة منسية مشتركة منذ مشروع قديم باب مفتوح منسي.",
      "نسخ احتياطي يقاوم فدية وحذفًا متعمدًا: حساب نسخ منفصل بهوية لا يملكها فريق التطبيق، قفل احتفاظ (Immutable/WORM) يمنع حذف أو تعديل نسخ قبل مدتها حتى بصلاحيات مسروقة، تشفير ونسخ جغرافية، واستعادة مجربة مجدولة تقيس زمنًا فعليًا. نسخة لم تُستعد في تمرين قد تكتشف فسادها يوم الكارثة.",
      "استعادة زمنية (Point-in-Time Recovery) تعيد قاعدة لدقيقة قبل حذف جماعي أو تشفير فدية، بسجلات معاملات محفوظة محمية كالنسخ نفسها. أهداف استعادة مكتوبة: كم بيانات نقبل فقدها (RPO) وكم توقفًا نتحمل (RTO)، تقاس بتمارين لا بوعود مزوّد. خطة استعادة بلا أرقام مجربة أمنية لا خطة.",
    ],
    explanationEn: [
      "A secure database is layers: deep private network with no public address, narrow app identity with specific tables and operations not database admin, strong authentication or cloud identity, encryption at rest and in transit, and reviewed sensitive-query logs. Humans administer via temporary approved identity with session logging, not a shared admin account whose password lives in team chat.",
      "Snapshots and copies are full data in disguise: sharing a database snapshot publicly or to a strange account is a complete leak in one click. Guardrails block public sharing, policies name approved destination accounts, and copy encryption uses keys unauthorized destinations cannot open. Review existing copy shares periodically; a forgotten shared copy from an old project is a forgotten open door.",
      "Backups resisting ransomware and deliberate deletion: a separate backup account with identity the app team does not own, retention lock (immutable/WORM) preventing deleting or modifying copies before their duration even with stolen rights, encryption and geographic copies, and scheduled tested restores measuring actual time. A backup never restored in a drill may reveal its corruption on disaster day.",
      "Point-in-time recovery returns a database to the minute before mass deletion or ransomware encryption, with transaction logs protected like the backups themselves. Written recovery objectives: how much data loss we accept (RPO) and how much downtime we tolerate (RTO), measured by drills not provider promises. A recovery plan without tested numbers is a wish, not a plan.",
    ],
    sections: [
      {
        title: {
          ar: "قاعدة معزولة بهوية ضيقة",
          en: "Isolated database with narrow identity",
        },
        paragraphs: {
          ar: [
            "موضع شبكي عميق خاص، قبول من مجموعة أمان التطبيق فقط، وهوية تطبيق بعمليات وجداول محددة. حسابات بشرية مؤقتة بموافقة لمهام إدارة، وكل جلسة مسجلة. مسؤول قاعدة دائم مشترك يلغي المساءلة ويوسع ضرر تسريب واحد.",
            "تشفير سكون بمفتاح مخصص ونقل TLS إلزامي، ونسخ ولقطات مشفرة بالمفتاح نفسه أو مفاتيح وجهة معتمدة. مفتاح تعطيله بلا حاجز قد يقتل قاعدة ونسخها معًا، فاحمِ عمليات المفاتيح بموافقة مزدوجة وتنبيه.",
          ],
          en: [
            "Deep private network placement, acceptance from the app security group only, and app identity with specific operations and tables. Temporary approved human accounts for admin tasks, every session logged. A permanent shared database admin abolishes accountability and widens one leak's damage.",
            "Encryption at rest with a dedicated key and mandatory TLS in transit, copies and snapshots encrypted with the same key or approved destination keys. A key whose disabling lacks guardrails can kill database and backups together, so protect key operations with dual approval and alerting.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Audit YOUR database exposure (AWS RDS example)\naws rds describe-db-instances \\\n  --query 'DBInstances[].{Id:DBInstanceIdentifier,Public:PubliclyAccessible,Encrypted:StorageEncrypted}'\n# Expect: Public false, Encrypted true for every row",
          explanation: {
            ar: "فحص تعرض وتشفير قواعد حسابك أنت.",
            en: "Checking exposure and encryption of your own account's databases.",
          },
          expectedOutput:
            '[{"Id": "orders-prod", "Public": false, "Encrypted": true}]',
        },
        table: {
          title: {
            ar: "قرار: أي حماية لأي نسخة بيانات؟",
            en: "Decision: which protection for which data copy?",
          },
          headers: {
            ar: ["النسخة", "الخطر الأول", "الضابط الحاسم"],
            en: ["Copy", "First risk", "Decisive control"],
          },
          rows: [
            {
              cellsAr: [
                "قاعدة إنتاج حية",
                "تعرض شبكي وصلاحيات واسعة",
                "شبكة خاصة عميقة وهوية تطبيق ضيقة",
              ],
              cellsEn: [
                "Live production database",
                "Network exposure, broad rights",
                "Deep private network, narrow app identity",
              ],
            },
            {
              cellsAr: [
                "لقطات ونسخ يدوية",
                "مشاركة عامة أو غريبة بالخطأ",
                "حاجز منع مشاركة وجرد دوري",
              ],
              cellsEn: [
                "Manual snapshots/copies",
                "Mistaken public or foreign sharing",
                "Sharing-block guardrail, periodic inventory",
              ],
            },
            {
              cellsAr: [
                "نسخ احتياطية",
                "حذف متعمد أو فدية",
                "حساب منفصل وقفل احتفاظ واستعادة مجربة",
              ],
              cellsEn: [
                "Backups",
                "Deliberate deletion or ransomware",
                "Separate account, retention lock, tested restore",
              ],
            },
            {
              cellsAr: [
                "نسخ اختبار",
                "بيانات عملاء حقيقية فضفاضة",
                "تقنيع بيانات وبيئة معزولة ومدة قصيرة",
              ],
              cellsEn: [
                "Test copies",
                "Loose real customer data",
                "Data masking, isolated env, short duration",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قاعدة خاصة بكلمة مرور ضعيفة نصف حماية",
            en: "Note: a private database with a weak password is half protection",
          },
          body: {
            ar: "شبكة خاصة وهوية قوية وتشفير وسجلات طبقات؛ طبقة واحدة قوية لا تعوض غياب الباقي.",
            en: "Private network, strong identity, encryption, and logs are layers; one strong layer does not compensate for missing rest.",
          },
        },
      },
      {
        title: {
          ar: "لقطات ونسخ لا تتشارك بالخطأ",
          en: "Snapshots and copies never shared by mistake",
        },
        paragraphs: {
          ar: [
            "حواجز منظمة تمنع مشاركة لقطات ونسخ علنًا، وسياسات تسمي حسابات وجهة نسخ معتمدة فقط. مشاركة مشروعة لحساب تحليلات تمر بمراجعة وتصنيف ومدة انتهاء، وتسجل وتنبّه.",
            "جرد دوري لمشاركات قائمة ونسخ قديمة: نسخة مشتركة منسية تحذف مشاركتها، ونسخ تجاوزت احتفاظها تمحى بأمان موثق. كل نسخة بيانات كاملة بمسؤولية كاملة مهما صغر اسمها.",
          ],
          en: [
            "Organization guardrails block public snapshot and copy sharing, and policies name only approved copy-destination accounts. Legitimate sharing to an analytics account passes review, classification, and expiry, and is logged and alerted.",
            "Periodic inventory of existing shares and old copies: a forgotten shared copy loses its sharing, and copies past retention are securely erased with documentation. Every copy is full data with full responsibility however small its name.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Find publicly shared snapshots in YOUR account (AWS example)\naws ec2 describe-snapshot-attribute --snapshot-id snap-0123456789abcdef0 \\\n  --attribute createVolumePermission\n# Expect: no 'all' group; only named approved accounts if any",
          explanation: {
            ar: "فحص مشاركة لقطة في حسابك عن عمومية خطرة.",
            en: "Checking a snapshot share in your account for dangerous public access.",
          },
          expectedOutput: '{"CreateVolumePermissions": []}',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: انسخ لبيئة اختبار ببيانات مقنّعة",
            en: "Tip: copy to test environments with masked data",
          },
          body: {
            ar: "تقنيع بيانات شخصية قبل نسخ اختبار يحفظ فائدة واقعية بلا تسريب مؤجل.",
            en: "Masking personal data before test copies keeps realistic value without delayed leakage.",
          },
        },
      },
      {
        title: {
          ar: "نسخ مقفل واستعادة مجربة بأرقام",
          en: "Locked backups and tested recovery with numbers",
        },
        paragraphs: {
          ar: [
            "حساب نسخ منفصل وقفل احتفاظ وهوية نسخ لا يملكها مهاجم إنتاج. حذف نسخ أو تقصير احتفاظها أفعال حساسة تنبّه فورًا وتحتاج موافقة مزدوجة. فدية تشفر إنتاجًا وتطلب مالًا تفقد ورقتها حين تعود من نسخ مقفلة نظيفة.",
            "تمرين استعادة ربع سنوي لخدمة حقيقية في بيئة معزولة يقيس RPO وRTO فعليين ويوثق ثغرات إجراء. استعادة زمنية لدقيقة قبل حادث تختبر أيضًا. خطة لم تتمرن ستتعلمها تحت ضغط فدية وصحافة، وهو أسوأ معلم.",
          ],
          en: [
            "A separate backup account, retention lock, and backup identity a production attacker does not own. Deleting backups or shortening retention are sensitive actions alerting instantly and needing dual approval. Ransomware encrypting production and demanding money loses its card when you return from clean locked backups.",
            "A quarterly restore drill for a real service in an isolated environment measures actual RPO and RTO and documents procedure gaps. Point-in-time recovery to a minute before an incident is tested too. An undrilled plan will be learned under ransomware and press pressure—the worst teacher.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Recovery objectives vs drill results\nobjectives = {"RPO_minutes": 15, "RTO_minutes": 120}\ndrill = {"RPO_minutes": 10, "RTO_minutes": 95}\nfor metric, target in objectives.items():\n    actual = drill[metric]\n    print(metric, "target", target, "actual", actual,\n          "OK" if actual <= target else "GAP")',
          explanation: {
            ar: "أهداف استعادة تقاس بتمرين فعلي لا بوعود.",
            en: "Recovery objectives measured by actual drill, not promises.",
          },
          expectedOutput: "RTO_minutes target 120 actual 95 OK",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسخ في حساب الإنتاج بهوية الإنتاج ليست حماية فدية",
            en: "Warning: backups in the production account with production identity are not ransomware protection",
          },
          body: {
            ar: "مهاجم إنتاج يحذف النسخ قبل التشفير؛ عزل وقفل وهوية منفصلة هي الفارق.",
            en: "A production attacker deletes backups before encrypting; isolation, lock, and separate identity are the difference.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ احتياطي قابل للحذف بهوية إنتاج",
          en: "Mistake: backups deletable by production identity",
        },
        body: {
          ar: "فدية وحذف متعمد يبدآن بالنسخ؛ عزل وقفل احتفاظ وهوية منفصلة.",
          en: "Ransomware and deliberate deletion start with backups; isolation, retention lock, separate identity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطة قاعدة مشتركة علنًا «مؤقتًا»",
          en: "Mistake: database snapshot publicly shared 'temporarily'",
        },
        body: {
          ar: "لقطة واحدة تسريب قاعدة كاملة؛ حاجز مشاركة وجرد مشاركات دوري.",
          en: "One snapshot is a whole database leak; sharing guardrail and periodic share inventory.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: استعادة لم تُجرب يومًا",
          en: "Mistake: a restore never tested",
        },
        body: {
          ar: "فساد نسخ وثغرات إجراء تكتشف يوم كارثة؛ تمرين ربع سنوي بأرقام RPO وRTO.",
          en: "Backup corruption and procedure gaps surface on disaster day; quarterly drill with RPO/RTO numbers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم نسخ مقاوم للفدية",
          en: "Exercise: ransomware-resistant backup design",
        },
        prompt: {
          ar: "صمّم نسخ قاعدة طلبات: حساب و قفل واحتفاظ وتشفير واستعادة زمنية وتمرين، بأهداف RPO وRTO.",
          en: "Design orders-database backups: account, lock, retention, encryption, point-in-time recovery, and drill, with RPO/RTO objectives.",
        },
        requirements: {
          ar: [
            "هوية نسخ منفصلة عن إنتاج وقفل احتفاظ.",
            "تمرين استعادة بقياس فعلي مجدول.",
          ],
          en: [
            "Backup identity separate from production, retention lock.",
            "Scheduled restore drill with actual measurement.",
          ],
        },
        hint: {
          ar: "افترض مهاجمًا يملك إنتاجًا كاملًا؛ ما الذي لا يستطيع لمسه؟",
          en: "Assume an attacker owns all production; what can they not touch?",
        },
        solution: {
          language: "bash",
          code: "cat > backup-design.txt <<'EOF'\nBackup account separate; prod identity cannot delete\nRetention lock 35d immutable; encrypted, cross-region copy\nPoint-in-time recovery: 15-min RPO objective\nRestore drill quarterly to isolated env; RTO target 2h\nAlerts: backup delete, retention shorten, job failure\nEOF\ncat backup-design.txt",
          explanation: {
            ar: "تصميم يفترض سقوط إنتاج ويحفظ طريق عودة نظيفًا.",
            en: "A design assuming production falls, preserving a clean return path.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق مشاركات نسخ",
          en: "Exercise: copy-sharing audit",
        },
        prompt: {
          ar: "جرد أظهر لقطة مشتركة لحساب غريب، نسخة اختبار ببيانات حقيقية، ونسخًا قديمة بلا مالك. رتّب إصلاحًا فوريًا.",
          en: "Inventory shows a snapshot shared to a foreign account, a test copy with real data, and old ownerless copies. Order immediate repair.",
        },
        requirements: {
          ar: [
            "إلغاء مشاركة غريبة وتحقيق وصولها أولًا.",
            "تقنيع أو حذف نسخة اختبار وتوثيق.",
          ],
          en: [
            "Revoke foreign sharing and investigate its access first.",
            "Mask or delete the test copy with documentation.",
          ],
        },
        hint: {
          ar: "مشاركة غريبة قد تكون تسريبًا واقعًا لا خطرًا نظريًا.",
          en: "Foreign sharing may be an actual leak, not a theoretical risk.",
        },
        solution: {
          language: "python",
          code: 'actions = [\n    (1, "revoke foreign snapshot share, check access logs"),\n    (2, "isolate test copy, mask or securely delete"),\n    (3, "owner + retention review for old copies"),\n    (4, "guardrail: block public/foreign sharing org-wide"),\n]\nfor prio, action in actions:\n    print(prio, action)',
          explanation: {
            ar: "إصلاح مرتب باحتمال تسريب واقع قبل ترتيب إداري.",
            en: "Repair ordered by likely actual leakage before administrative tidiness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قاعدة خاصة عميقة بهوية ضيقة وتشفير وسجلات طبقات متكاملة.",
      "لقطة مشتركة بالخطأ تسريب كامل؛ حواجز مشاركة وجرد دوري.",
      "نسخ معزولة مقفلة الاحتفاظ بهوية منفصلة تقاوم فدية وحذفًا.",
      "استعادة زمنية وأهداف RPO/RTO تقاس بتمارين لا وعود.",
      "قراءات جماعية وحذف نسخ وتغيير سياسات أفعال تنبّه فورًا.",
    ],
    takeawaysEn: [
      "Deep private database with narrow identity, encryption, and logs as complementary layers.",
      "A mistakenly shared snapshot is a complete leak; sharing guardrails and periodic inventory.",
      "Isolated retention-locked backups with separate identity resist ransomware and deletion.",
      "Point-in-time recovery and RPO/RTO objectives measured by drills, not promises.",
      "Bulk reads, backup deletion, and policy changes alert instantly.",
    ],
    glossary: [
      {
        term: "اللقطة (Snapshot)",
        definition: {
          ar: "نسخة نقطة زمنية كاملة من قاعدة أو قرص بمسؤولية بيانات كاملة.",
          en: "A full point-in-time copy of a database or disk with full data responsibility.",
        },
      },
      {
        term: "قفل الاحتفاظ (Retention Lock / WORM)",
        definition: {
          ar: "منع حذف أو تعديل نسخ قبل مدتها حتى بصلاحيات واسعة.",
          en: "Preventing backup deletion or modification before its duration, even with broad rights.",
        },
      },
      {
        term: "الاستعادة الزمنية (Point-in-Time Recovery)",
        definition: {
          ar: "إعادة قاعدة لدقيقة محددة قبل حذف أو تشفير حادث.",
          en: "Returning a database to a specific minute before a deletion or encryption incident.",
        },
      },
      {
        term: "هدف نقطة الاستعادة (RPO)",
        definition: {
          ar: "أقصى فقد بيانات مقبول زمنيًا عند استعادة.",
          en: "Maximum acceptable data loss in time upon recovery.",
        },
      },
      {
        term: "هدف زمن الاستعادة (RTO)",
        definition: {
          ar: "أقصى توقف مقبول حتى عودة خدمة بعد حادث.",
          en: "Maximum acceptable downtime until service returns after an incident.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Find publicly shared snapshots in YOUR account (AWS example)\naws ec2 describe-snapshot-attribute --snapshot-id snap-0123456789abcdef0 \\\n  --attribute createVolumePermission\n# Expect: no 'all' group; only named approved accounts if any",
    quiz: [
      {
        questionAr:
          "مهاجم يملك هوية إنتاج كاملة ويحاول حذف نسخ احتياطية قبل تشفير قاعدة. ما الذي يحفظ العودة؟",
        questionEn:
          "An attacker owns full production identity and tries deleting backups before encrypting the database. What preserves return?",
        optionsAr: [
          "نسخ في حساب منفصل بقفل احتفاظ وهوية نسخ لا يملكها إنتاج، مع تنبيه حذف فوري",
          "نسخ أكثر في حساب الإنتاج نفسه",
          "كلمة مرور قاعدة أطول",
          "إخفاء أسماء النسخ",
        ],
        optionsEn: [
          "Backups in a separate account with retention lock and a backup identity production does not own, plus instant deletion alerting",
          "More backups in the production account itself",
          "A longer database password",
          "Hiding backup names",
        ],
        answer: 0,
        explanationAr: "عزل وقفل وهوية منفصلة تفصل طريق عودة عن مسرح هجوم.",
        explanationEn:
          "Isolation, lock, and separate identity separate the return path from the attack scene.",
      },
      {
        questionAr:
          "لقطة قاعدة بيانات مشتركة علنًا منذ مشروع قديم منسي. تصنيف الخطر؟",
        questionEn:
          "A database snapshot publicly shared since a forgotten old project. Risk classification?",
        optionsAr: [
          "خطر تجميلي لأنها لقطة قديمة",
          "تسريب قاعدة كاملة محتمل واقع؛ إلغاء مشاركة وتحقيق وصول وحاجز منع فوري",
          "لا خطر بلا اسم واضح",
          "خطر كلفة تخزين فقط",
        ],
        optionsEn: [
          "Cosmetic risk because it is an old snapshot",
          "Possible actual whole-database leak; revoke sharing, investigate access, and add a blocking guardrail immediately",
          "No risk without a clear name",
          "Storage cost risk only",
        ],
        answer: 1,
        explanationAr: "كل نسخة بيانات كاملة بمسؤولية كاملة مهما قدمت.",
        explanationEn:
          "Every copy is full data with full responsibility however old.",
      },
      {
        questionAr:
          "نسخ احتياطية ناجحة يوميًا منذ سنة ولم تُستعد يومًا. الحكم على خطة الاستعادة؟",
        questionEn:
          "Daily backups succeeding for a year, never restored once. Verdict on the recovery plan?",
        optionsAr: [
          "خطة ممتازة لأن النسخ تنجح",
          "تكفي تقارير نجاح النسخ",
          "أمل لا خطة: تمرين استعادة مجدول يقيس RPO وRTO ويكشف فسادًا وثغرات إجراء",
          "الاستعادة مضمونة من المزوّد دائمًا",
        ],
        optionsEn: [
          "Excellent plan because backups succeed",
          "Backup success reports suffice",
          "Hope, not a plan: a scheduled restore drill measures RPO/RTO and exposes corruption and procedure gaps",
          "Restore is always provider-guaranteed",
        ],
        answer: 2,
        explanationAr: "استعادة مجربة بأرقام هي الخطة؛ نجاح نسخ وحده نصفها.",
        explanationEn:
          "A drilled restore with numbers is the plan; backup success alone is half of it.",
      },
      {
        questionAr:
          "حذف جماعي لطلبات حدث قبل 20 دقيقة واكتشف الآن. أي قدرة تحسم الضرر؟",
        questionEn:
          "Mass order deletion happened 20 minutes ago, discovered now. Which capability decides damage?",
        optionsAr: [
          "نسخة أسبوعية فقط",
          "إعادة إدخال يدوية من ذاكرة فريق",
          "اعتذار عملاء بلا بيانات",
          "استعادة زمنية لدقيقة قبل الحذف بسجلات معاملات محمية ومجربة",
        ],
        optionsEn: [
          "A weekly backup only",
          "Manual re-entry from team memory",
          "Customer apology without data",
          "Point-in-time recovery to a minute before deletion with protected, drilled transaction logs",
        ],
        answer: 3,
        explanationAr: "PITR يعيد زمنًا دقيقًا قبل حادث لا أسبوعًا قبله.",
        explanationEn:
          "PITR returns to a precise minute before an incident, not a week before.",
      },
    ],
  },
  {
    slug: "cloud-resilience-cost-security",
    titleAr:
      "المرونة وأمن الكلفة (Resilience & Cost Security): توافر لا ينهار وفاتورة لا تُستغل",
    titleEn:
      "Resilience and cost security: availability that holds and a bill that cannot be exploited",
    summaryAr:
      "التوافر ركن أمني، والكلفة السحابية سطح هجوم مالي. درس المرونة وأمن الكلفة: توزيع عبر مناطق توافر ومناطق جغرافية، حدود وحصص وميزانيات وتنبيهات شذوذ، حماية DDoS وتدهور رشيق (Graceful Degradation)، خطط استمرارية واستعادة كوارث (DR) مجربة، ومنع تعدين عملات وإساءة موارد بهوية مسرّبة قبل أن تصبح فاتورة كارثية.",
    summaryEn:
      "Availability is a security pillar, and cloud cost is a financial attack surface. This lesson covers resilience and cost security: distribution across availability zones and regions, limits, quotas, budgets, and anomaly alerts, DDoS protection and graceful degradation, tested continuity and disaster-recovery plans, and preventing crypto-mining and resource abuse via leaked identity before they become a catastrophic bill.",
    duration: "65 دقيقة",
    source:
      "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html",
    prerequisitesAr: [
      "نسخ مقفلة واستعادة زمنية وأهداف RPO/RTO من الدرس السابق.",
      "حواجز مناطق وفوترة وتنبيهات من درس المنظمات.",
    ],
    prerequisitesEn: [
      "Locked backups, point-in-time recovery, and RPO/RTO objectives from the previous lesson.",
      "Region guardrails, billing, and alerts from the organizations lesson.",
    ],
    objectivesAr: [
      "توزيع خدمة عبر مناطق توافر بلا نقطة فشل واحدة خفية.",
      "ضبط حصص وميزانيات وتنبيهات شذوذ تحصر إساءة كلفة وتعدينًا.",
      "تصميم تدهور رشيق وحماية DDoS يحفظان جوهر خدمة تحت هجوم.",
      "بناء خطة استعادة كوارث جغرافية مجربة بأهداف زمن وبيانات.",
      "كشف موارد تعدين وإساءة بهوية مسرّبة من كلفة وسلوك وسجلات.",
    ],
    objectivesEn: [
      "Distribute a service across availability zones with no hidden single point of failure.",
      "Set quotas, budgets, and anomaly alerts containing cost abuse and mining.",
      "Design graceful degradation and DDoS protection preserving core service under attack.",
      "Build a tested geographic disaster-recovery plan with time and data objectives.",
      "Detect mining and abuse resources via leaked identity from cost, behavior, and logs.",
    ],
    explanationAr: [
      "منطقة توافر (Availability Zone) مركز بيانات معزول داخل منطقة جغرافية؛ توزيع خدمة وقاعدة عبر منطقتين أو ثلاث بموازن حمل ونسخ متزامن أو شبه متزامن يجعل سقوط مركز حدثًا عابرًا لا انقطاعًا. نقطة فشل واحدة خفية — قاعدة وحيدة، منطقة وحيدة، مزوّد هوية وحيد بلا بديل طوارئ — تكتشف في تصميم وتمرين لا في حادث.",
      "أمن الكلفة ضوابط مالية بهوية أمنية: ميزانيات وتنبيهات شذوذ لكل حساب وخدمة، حصص موارد (Quotas) معقولة تمنع إطلاق ألف خادم تعدين، حواجز مناطق وأنواع موارد غالية، وإطفاء تلقائي لبيئات مختبر. هوية مسرّبة بلا حدود كلفة قد تولد فاتورة أشهر في ليلة تعدين واحدة.",
      "حماية DDoS طبقات حافة ومزوّد وحدود معدل، وتدهور رشيق (Graceful Degradation) يحفظ جوهر خدمة عند ضغط: قراءة من ذاكرة مؤقتة، تعطيل ميزات ثقيلة غير جوهرية، طوابير بدل انهيار. خدمة تصمم انهيارها الجزئي بكرامة أفضل من خدمة تعمل كاملة أو تموت كاملة.",
      "استعادة كوارث (Disaster Recovery) جغرافية مستويات كلفة وسرعة: نسخ احتياطي بعيد أرخص وأبطأ، إضاءة تجريبية (Pilot Light) نواة صغيرة جاهزة تتوسع، دافئ احتياطي (Warm Standby) قدرة جزئية تعمل، نشط-نشط (Active-Active) منطقتان تخدمان معًا أغلى وأسرع. اختيار بمخاطر وRTO/RPO وكلفة، وتمرين دوري يثبت أن خطة الورق تعمل ببيانات وشبكة وهوية حقيقية.",
    ],
    explanationEn: [
      "An availability zone is an isolated data center within a geographic region; distributing service and database across two or three zones with load balancing and synchronous or near-synchronous replication makes one center's fall a passing event, not an outage. A hidden single point of failure—one database, one zone, one identity provider with no emergency alternative—is discovered in design and drills, not in an incident.",
      "Cost security is financial controls with a security identity: budgets and anomaly alerts per account and service, sane resource quotas preventing a thousand mining servers launching, guardrails on regions and expensive resource types, and automatic sandbox shutdown. A leaked identity without cost limits can generate months of bill in one mining night.",
      "DDoS protection layers edge, provider, and rate limits, while graceful degradation preserves core service under pressure: reading from cache, disabling heavy non-essential features, queues instead of collapse. A service designing its partial failure with dignity beats one that works fully or dies fully.",
      "Geographic disaster recovery has cost/speed tiers: distant backup cheapest and slowest, pilot light a small ready core that expands, warm standby partial capacity running, active-active two regions serving together priciest and fastest. Choose by risk, RTO/RPO, and cost, with periodic drills proving the paper plan works with real data, network, and identity.",
    ],
    sections: [
      {
        title: {
          ar: "توزيع بلا نقطة فشل واحدة",
          en: "Distribution without a single point of failure",
        },
        paragraphs: {
          ar: [
            "خريطة اعتماديات خدمة تكشف نقاط وحيدة: قاعدة، طابور، مزوّد هوية، منطقة، شهادة تنتهي. كل نقطة إما تكرر عبر مناطق توافر أو تقبل مخاطرتها كتابة بمالك وموعد معالجة. قبول صامت ليس قرارًا بل مفاجأة مؤجلة.",
            "موازن حمل وفحص صحة وإعادة توجيه آلي عند سقوط منطقة، وقاعدة بنسخ احتياطية تلقائية الترقية مجربة. تمرين إطفاء منطقة في بيئة اختبار يكشف اعتماديات خفية قبل أن يكشفها عطل حقيقي أمام عملاء.",
          ],
          en: [
            "A service dependency map exposes single points: database, queue, identity provider, region, expiring certificate. Each point either replicates across availability zones or has its risk accepted in writing with owner and treatment date. Silent acceptance is not a decision but a delayed surprise.",
            "Load balancing, health checks, and automatic rerouting on zone failure, with a database whose standby promotion is drilled. A zone-shutdown drill in a test environment exposes hidden dependencies before a real failure exposes them before customers.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Map YOUR service spread across zones (AWS example)\naws ec2 describe-instances \\\n  --query 'Reservations[].Instances[].Placement.AvailabilityZone' \\\n  --output text | tr '\\t' '\\n' | sort | uniq -c\n# All instances in one zone = single point of failure",
          explanation: {
            ar: "توزيع خوادمك عبر مناطق توافر في نظرة واحدة.",
            en: "Your servers' spread across availability zones in one view.",
          },
          expectedOutput: "     12 eu-west-1a\n     12 eu-west-1b",
        },
        table: {
          title: {
            ar: "قرار: مستوى استعادة كوارث بحسب مخاطر وكلفة",
            en: "Decision: disaster-recovery tier by risk and cost",
          },
          headers: {
            ar: ["المستوى", "الاستعادة", "يناسب"],
            en: ["Tier", "Recovery", "Suits"],
          },
          rows: [
            {
              cellsAr: [
                "نسخ بعيد (Backup & Restore)",
                "ساعات، أرخص",
                "خدمات داخلية تتحمل توقفًا",
              ],
              cellsEn: [
                "Backup and restore",
                "Hours, cheapest",
                "Internal services tolerating downtime",
              ],
            },
            {
              cellsAr: [
                "إضاءة تجريبية (Pilot Light)",
                "نواة جاهزة تتوسع، دقائق-ساعة",
                "منتج نامٍ بميزانية حذرة",
              ],
              cellsEn: [
                "Pilot light",
                "Ready core expands, minutes-hour",
                "Growing product, careful budget",
              ],
            },
            {
              cellsAr: [
                "دافئ احتياطي (Warm Standby)",
                "قدرة جزئية تعمل، دقائق",
                "خدمة عملاء مهمة",
              ],
              cellsEn: [
                "Warm standby",
                "Partial capacity running, minutes",
                "Important customer service",
              ],
            },
            {
              cellsAr: [
                "نشط-نشط (Active-Active)",
                "منطقتان تخدمان، ثوانٍ، أغلى",
                "خدمة حرجة لا تتحمل انقطاعًا",
              ],
              cellsEn: [
                "Active-active",
                "Two regions serving, seconds, priciest",
                "Critical service tolerating no outage",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نسخ متزامن بلا تمرين ترقية أمل",
            en: "Note: synchronous replication without a promotion drill is hope",
          },
          body: {
            ar: "اختبر ترقية قاعدة احتياطية وعودة تطبيق إليها زمنيًا قبل اعتمادها خطة.",
            en: "Test standby database promotion and app reconnection timing before trusting it as a plan.",
          },
        },
      },
      {
        title: {
          ar: "حصص وميزانيات ضد تعدين وإساءة",
          en: "Quotas and budgets against mining and abuse",
        },
        paragraphs: {
          ar: [
            "حصص موارد لكل حساب ومنطقة بحجم عمل حقيقي بهامش نمو، وحواجز ترفض أنواع موارد غالية أو مناطق غريبة، وتنبيه شذوذ كلفة يومي لا شهري. مختبرات بإطفاء ليلي وحد إنفاق قاسٍ لأنها بيئة تعلم وأخطاء.",
            "كشف تعدين بإشارات متقاطعة: كلفة قفزت، خوادم GPU جديدة في منطقة غريبة، هوية أنشأت موارد ليلًا، خروج لعناوين تجمعات تعدين. تنبيه واحد قد يكون إطلاقًا ناجحًا؛ تقاطع إشارات تحقيق فوري وإلغاء هوية مشبوهة.",
          ],
          en: [
            "Resource quotas per account and region sized to real work with growth margin, guardrails refusing expensive resource types or strange regions, and daily—not monthly—cost anomaly alerts. Sandboxes with nightly shutdown and hard spend caps because they are learning-and-mistake environments.",
            "Mining detection via crossed signals: cost jumped, new GPU servers in a strange region, an identity creating resources at night, egress to mining-pool addresses. One signal may be a successful launch; crossed signals mean instant investigation and suspicious-identity revocation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Cost anomaly check per account/day\nspend = {"prod": 420, "dev": 85, "sandbox": 940}\nbaseline = {"prod": 400, "dev": 80, "sandbox": 60}\nfor account, today in spend.items():\n    ratio = today / baseline[account]\n    print(account, f"{ratio:.1f}x baseline",\n          "ALERT" if ratio > 2 else "ok")',
          explanation: {
            ar: "شذوذ كلفة يومي يكشف تعدينًا قبل فاتورة شهرية.",
            en: "Daily cost anomaly exposes mining before a monthly bill.",
          },
          expectedOutput: "sandbox 15.7x baseline ALERT",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حد إنفاق قاسٍ للمختبرات",
            en: "Tip: hard spend caps for sandboxes",
          },
          body: {
            ar: "مختبر تعلم بحد إنفاق وإطفاء تلقائي يحمي فاتورة وحرية تجريب معًا.",
            en: "A learning sandbox with spend cap and auto-shutdown protects both bill and experimentation freedom.",
          },
        },
      },
      {
        title: {
          ar: "تدهور رشيق واستعادة كوارث مجربة",
          en: "Graceful degradation and drilled disaster recovery",
        },
        paragraphs: {
          ar: [
            "عند ضغط أو هجوم: ذاكرة مؤقتة لقراءات شعبية، تعطيل تقارير ثقيلة وتوصيات، طوابير لكتابة غير عاجلة، ورسائل حالة صادقة للعملاء. جوهر خدمة يعمل ببطء أفضل من انهيار كامل صامت.",
            "خطة DR بمستوى مختار وتمرين نصف سنوي: تشغيل خدمة من منطقة بديلة ببيانات حقيقية وقياس زمن وفقد. تمرين يكشف شهادات وDNS وهوية وحدود حصص منسية في منطقة البديل قبل كارثة تحتاجها.",
          ],
          en: [
            "Under pressure or attack: cache for popular reads, disable heavy reports and recommendations, queues for non-urgent writes, and honest status messages to customers. Core service running slowly beats total silent collapse.",
            "A DR plan at a chosen tier with semiannual drills: running service from an alternate region with real data, measuring time and loss. Drills expose forgotten certificates, DNS, identity, and quota limits in the alternate region before a disaster needs them.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# DR drill checklist sketch\ncat <<'EOF'\nDrill: serve from alternate region, isolated test first\nMeasure: RTO actual vs target, RPO actual vs target\nCheck: DNS, TLS certs, identity, quotas, secrets vault\nDocument gaps with owners + dates; repeat in 6 months\nEOF",
          explanation: {
            ar: "تمرين DR يقيس زمنًا وفقدًا فعليين ويكشف منسيات بديل.",
            en: "A DR drill measuring actual time and loss, exposing alternate-region forgetfulness.",
          },
          expectedOutput: "Drill: serve from alternate region",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خطة DR لم تُتمرن وثيقة أمنيات",
            en: "Warning: an undrilled DR plan is a wish document",
          },
          body: {
            ar: "شهادة منتهية أو حصة ناقصة في منطقة بديلة تكتشف بتمرين هادئ أو كارثة صاخبة؛ اختر التمرين.",
            en: "An expired certificate or missing quota in the alternate region is discovered by calm drill or loud disaster; choose the drill.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خدمة كاملة في منطقة توافر واحدة",
          en: "Mistake: whole service in one availability zone",
        },
        body: {
          ar: "عطل مركز واحد انقطاع كامل؛ توزيع وموازنة وترقية قاعدة مجربة.",
          en: "One center failure is total outage; distribution, balancing, drilled database promotion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا حصص ولا تنبيه كلفة يومي",
          en: "Mistake: no quotas or daily cost alerts",
        },
        body: {
          ar: "هوية مسرّبة تعدّن ليلة بفاتورة أشهر؛ حصص وحواجز وشذوذ يومي.",
          en: "A leaked identity mines one night for months of bill; quotas, guardrails, daily anomaly.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: خطة DR ورقية لم تُتمرن",
          en: "Mistake: paper DR plan never drilled",
        },
        body: {
          ar: "منسيات منطقة بديلة تظهر يوم كارثة؛ تمرين نصف سنوي بأرقام.",
          en: "Alternate-region forgetfulness appears on disaster day; semiannual drill with numbers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة نقاط فشل وحيدة",
          en: "Exercise: single-point-of-failure map",
        },
        prompt: {
          ar: "خدمة ويب بقاعدة وحيدة ومنطقة واحدة ومزوّد هوية وحيد وشهادة تنتهي قريبًا. رتّب معالجات بكلفة وأثر.",
          en: "A web service with one database, one region, one identity provider, and a soon-expiring certificate. Order treatments by cost and impact.",
        },
        requirements: {
          ar: ["معالجة أو قبول مخاطرة موثق لكل نقطة.", "تمرين يثبت كل معالجة."],
          en: [
            "Treatment or documented risk acceptance per point.",
            "A drill proving each treatment.",
          ],
        },
        hint: {
          ar: "شهادة منتهية أرخص إصلاحًا وأقرب كارثة زمنيًا غالبًا.",
          en: "An expiring certificate is often the cheapest fix and nearest disaster in time.",
        },
        solution: {
          language: "python",
          code: 'points = [\n    ("TLS cert expires 12d", "automate renewal now"),\n    ("single AZ", "spread app+DB standby across 2 AZs"),\n    ("single DB", "replica + drilled promotion"),\n    ("single IdP", "break-glass accounts + status plan"),\n]\nfor point, fix in points:\n    print(point, "->", fix)',
          explanation: {
            ar: "خريطة نقاط فشل بمعالجات مرتبة وتمرين إثبات.",
            en: "A failure-point map with ordered treatments and proof drills.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حدود كلفة ضد تعدين",
          en: "Exercise: cost limits against mining",
        },
        prompt: {
          ar: "شركة بهوية مسرّبة محتملة وحسابات إنتاج ومختبر. صمّم حصصًا وميزانيات وتنبيهات وحواجز مناطق وأنواع موارد.",
          en: "A company with possible leaked identity and production/sandbox accounts. Design quotas, budgets, alerts, and region/resource-type guardrails.",
        },
        requirements: {
          ar: [
            "حد قاسٍ للمختبر وتنبيه شذوذ يومي للإنتاج.",
            "حاجز أنواع موارد غالية ومناطق غريبة.",
          ],
          en: [
            "Hard sandbox cap and daily anomaly alert for production.",
            "Guardrail on expensive resource types and strange regions.",
          ],
        },
        hint: {
          ar: "حصص بحجم عمل حقيقي بهامش نمو لا بحجم خيال مهاجم.",
          en: "Quotas sized to real work with growth margin, not attacker imagination.",
        },
        solution: {
          language: "bash",
          code: "cat > cost-guardrails.txt <<'EOF'\nSandbox: hard spend cap, nightly auto-shutdown\nProd: daily anomaly alert >2x baseline, budget alerts 50/80/100%\nQuotas: GPU/large instances near zero unless approved\nGuardrail: approved regions only, expensive types denied\nAlert cross-check: new resources + night identity + egress\nEOF\ncat cost-guardrails.txt",
          explanation: {
            ar: "ضوابط كلفة تحصر تعدينًا قبل فاتورة كارثية.",
            en: "Cost controls containing mining before a catastrophic bill.",
          },
        },
      },
    ],
    takeawaysAr: [
      "توزيع عبر مناطق توافر بلا نقطة فشل واحدة خفية أو مقبولة صامتًا.",
      "حصص وميزانيات وشذوذ كلفة يومي تحصر تعدينًا وإساءة هوية مسرّبة.",
      "DDoS وتدهور رشيق يحفظان جوهر خدمة تحت هجوم وضغط.",
      "DR بمستوى مخاطر وكلفة وتمرين نصف سنوي بأرقام فعلية.",
      "توافر وكلفة وجهان أمنيان لا رفاهية تشغيل لاحقة.",
    ],
    takeawaysEn: [
      "Distribution across availability zones with no hidden or silently accepted single failure point.",
      "Quotas, budgets, and daily cost anomaly contain mining and leaked-identity abuse.",
      "DDoS protection and graceful degradation preserve core service under attack and pressure.",
      "DR at a risk/cost tier with semiannual drills and actual numbers.",
      "Availability and cost are security faces, not later operational luxury.",
    ],
    glossary: [
      {
        term: "منطقة التوافر (Availability Zone)",
        definition: {
          ar: "مركز بيانات معزول داخل منطقة جغرافية لتوزيع خدمة.",
          en: "An isolated data center within a geographic region for service distribution.",
        },
      },
      {
        term: "نقطة فشل واحدة (Single Point of Failure)",
        definition: {
          ar: "مكوّن وحيد سقوطه يسقط خدمة كاملة.",
          en: "A lone component whose fall drops the whole service.",
        },
      },
      {
        term: "التدهور الرشيق (Graceful Degradation)",
        definition: {
          ar: "حفظ جوهر خدمة بتعطيل ثقيل غير جوهري عند ضغط.",
          en: "Preserving core service by disabling heavy non-essentials under pressure.",
        },
      },
      {
        term: "استعادة الكوارث (Disaster Recovery)",
        definition: {
          ar: "عودة خدمة من منطقة بديلة بعد كارثة جغرافية أو شاملة.",
          en: "Returning service from an alternate region after geographic or total disaster.",
        },
      },
      {
        term: "حصص الموارد (Resource Quotas)",
        definition: {
          ar: "حدود قصوى لموارد حساب ومنطقة تحصر إساءة وكلفة.",
          en: "Maximum resource limits per account and region containing abuse and cost.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Cost anomaly check per account/day\nspend = {"prod": 420, "dev": 85, "sandbox": 940}\nbaseline = {"prod": 400, "dev": 80, "sandbox": 60}\nfor account, today in spend.items():\n    ratio = today / baseline[account]\n    print(account, f"{ratio:.1f}x baseline",\n          "ALERT" if ratio > 2 else "ok")',
    quiz: [
      {
        questionAr:
          "خدمة كاملة في منطقة توافر واحدة وقاعدة وحيدة. عطل مركز بيانات واحد يعني؟",
        questionEn:
          "A whole service in one availability zone with one database. One data-center failure means?",
        optionsAr: [
          "بطء بسيط فقط",
          "انقطاع كامل؛ توزيع عبر مناطق وترقية قاعدة مجربة يجعلان سقوط مركز حدثًا عابرًا",
          "لا أثر لأن السحابة لا تسقط",
          "تغير فاتورة فقط",
        ],
        optionsEn: [
          "Slight slowness only",
          "Total outage; multi-zone distribution and drilled database promotion make a center fall a passing event",
          "No effect because the cloud never falls",
          "Bill change only",
        ],
        answer: 1,
        explanationAr: "نقطة فشل واحدة خفية تكتشف بتصميم وتمرين لا حادث.",
        explanationEn:
          "A hidden single failure point is discovered by design and drill, not incident.",
      },
      {
        questionAr:
          "هوية مسرّبة أطلقت خوادم GPU كثيرة ليلًا في منطقة غريبة بلا حصص. الضوابط الغائبة؟",
        questionEn:
          "A leaked identity launched many GPU servers at night in a strange region with no quotas. Missing controls?",
        optionsAr: [
          "شهادة TLS أحدث",
          "صورة حاوية أصغر",
          "حصص موارد وحواجز مناطق وأنواع غالية وتنبيه شذوذ كلفة يومي وإلغاء هوية",
          "اسم حساب أوضح",
        ],
        optionsEn: [
          "A newer TLS certificate",
          "A smaller container image",
          "Resource quotas, region and expensive-type guardrails, daily cost-anomaly alerting, and identity revocation",
          "A clearer account name",
        ],
        answer: 2,
        explanationAr: "أمن كلفة يحصر تعدين هوية مسرّبة قبل فاتورة كارثية.",
        explanationEn:
          "Cost security contains leaked-identity mining before a catastrophic bill.",
      },
      {
        questionAr:
          "تحت هجوم DDoS وضغط، خدمة تعطّل تقارير ثقيلة وتحفظ شراءً أساسيًا بذاكرة مؤقتة. المبدأ؟",
        questionEn:
          "Under DDoS and pressure, a service disables heavy reports and preserves core purchasing via cache. The principle?",
        optionsAr: [
          "إيقاف كل شيء بعدل",
          "إخفاء حالة عن عملاء",
          "منح مهاجم موارد أكثر",
          "تدهور رشيق: جوهر خدمة يعمل ببطء أفضل من انهيار كامل صامت",
        ],
        optionsEn: [
          "Stopping everything fairly",
          "Hiding status from customers",
          "Giving the attacker more resources",
          "Graceful degradation: core service running slowly beats total silent collapse",
        ],
        answer: 3,
        explanationAr: "انهيار جزئي مصمم بكرامة جزء من مرونة أمنية.",
        explanationEn:
          "Designed partial failure with dignity is part of security resilience.",
      },
      {
        questionAr:
          "خطة DR لمنطقة بديلة لم تُتمرن وفيها شهادة منتهية وحصة ناقصة. متى تكتشف؟",
        questionEn:
          "A DR plan for an alternate region never drilled, with an expired certificate and missing quota. When discovered?",
        optionsAr: [
          "يوم كارثة إن لم تمرن؛ تمرين نصف سنوي يكشف منسيات بديل بهدوء وأرقام",
          "أبدًا لأن الخطة مكتوبة",
          "عند أول عميل فقط",
          "في فاتورة شهرية",
        ],
        optionsEn: [
          "On disaster day if undrilled; a semiannual drill exposes alternate-region forgetfulness calmly with numbers",
          "Never, because the plan is written",
          "Only at the first customer",
          "In a monthly bill",
        ],
        answer: 0,
        explanationAr: "خطة DR ورقية أمنيات؛ تمرين بأرقام خطة حقيقية.",
        explanationEn:
          "A paper DR plan is wishes; a drilled plan with numbers is real.",
      },
    ],
  },
];
