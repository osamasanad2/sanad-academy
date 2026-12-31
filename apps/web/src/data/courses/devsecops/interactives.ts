import type { LessonInteractive } from "@/data/lesson-interactives";

/** محاكاة تفاعلية لدروس DevSecOps: بوابات الأنابيب، وSBOM والتوقيع، ومستويات SLSA وغيرها. */
export const devsecopsLessonInteractives: Record<string, LessonInteractive> = {
  "devsecops/devsecops-shift-left-first-gate": {
    title: {
      ar: "محاكاة: رحلة تغيير عبر بوابات الإزاحة لليسار",
      en: "Simulation: a change journey through shift-left gates",
    },
    intro: {
      ar: "شغّل الرحلة وتابع تعديل شيفرة من كتابته إلى نشره: فحص أسرار وشيفرة وتبعيات وصورة، وبوابة تمنع سرًا مسربًا ثم تسمح بعد إصلاحه.",
      en: "Play the journey and follow a code change from writing to release: secrets, code, dependency, and image checks, with a gate blocking a leaked secret then allowing after its fix.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "كتابة الشيفرة (Coding)",
          en: "Coding",
        },
        role: {
          ar: "مطور يعدل ميزة",
          en: "A developer edits a feature",
        },
        detail: {
          ar: "يبدأ الأمان هنا لا عند الإطلاق: قواعد محرر وخطاف قبل التزام يلتقطان أخطاء رخيصة مبكرًا.",
          en: "Security starts here, not at launch: editor rules and pre-commit hooks catch cheap mistakes early.",
        },
        examples: ["editor", "pre-commit", "shift-left"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "بوابة الأسرار (Secrets Gate)",
          en: "Secrets gate",
        },
        role: {
          ar: "gitleaks يفحص طلب السحب",
          en: "gitleaks scans the pull request",
        },
        detail: {
          ar: "مفتاح مزيف بصيغة حقيقية يفشل البوابة ويمنع الدمج؛ إزالته وتدويره إن كان حقيقيًا يفتح الطريق.",
          en: "A fake key in real format fails the gate and blocks merging; removing it and rotating if real opens the way.",
        },
        examples: ["gitleaks", "BLOCKED", "rotate"],
        hue: 235,
      },
      {
        id: "node-3",
        label: {
          ar: "فحص الشيفرة والتبعيات (SAST + SCA)",
          en: "SAST + SCA",
        },
        role: {
          ar: "Semgrep وTrivy بعتبة عالية",
          en: "Semgrep and Trivy at high threshold",
        },
        detail: {
          ar: "أنماط خطرة وثغرات مكتبات معروفة تفرز بمواعيد؛ عالية قابلة للإصلاح تمنع، وما دونها يوثق ويراقب.",
          en: "Dangerous patterns and known library flaws are triaged with dates; fixable highs block, lower ones are documented and watched.",
        },
        examples: ["Semgrep", "Trivy", "HIGH gate"],
        hue: 205,
      },
      {
        id: "node-4",
        label: {
          ar: "بناء وصورة وSBOM (Build + SBOM)",
          en: "Build + SBOM",
        },
        role: {
          ar: "صورة نحيفة وجرد مكونات",
          en: "Slim image and component inventory",
        },
        detail: {
          ar: "بناء واحد ينتج صورة ببصمة وجرد مكوناتها، فيعرف كل إصدار ما بداخله عند حادث مستقبلي.",
          en: "One build produces a digest-pinned image and its component inventory, so every release knows its contents at a future incident.",
        },
        examples: ["digest", "SBOM", "Syft"],
        hue: 175,
      },
      {
        id: "node-5",
        label: {
          ar: "توقيع ونشر محمي (Sign + Deploy)",
          en: "Sign + deploy",
        },
        role: {
          ar: "Cosign ومنشأ وبيئة محمية",
          en: "Cosign, provenance, protected environment",
        },
        detail: {
          ar: "توقيع هوية أنبوب وإثبات منشأ يربطان القطعة ببنائها، ونشر محمي يتحقق قبل تشغيل.",
          en: "Pipeline-identity signature and provenance bind the artifact to its build; protected deployment verifies before running.",
        },
        examples: ["Cosign", "SLSA", "verified"],
        hue: 145,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كتابة الشيفرة (Coding)",
          en: "1 · Coding",
        },
        body: {
          ar: "يبدأ الأمان هنا لا عند الإطلاق: قواعد محرر وخطاف قبل التزام يلتقطان أخطاء رخيصة مبكرًا.",
          en: "Security starts here, not at launch: editor rules and pre-commit hooks catch cheap mistakes early.",
        },
        nodeIndex: 0,
        payload: "change started",
      },
      {
        title: {
          ar: "2 · بوابة الأسرار (Secrets Gate)",
          en: "2 · Secrets gate",
        },
        body: {
          ar: "مفتاح مزيف بصيغة حقيقية يفشل البوابة ويمنع الدمج؛ إزالته وتدويره إن كان حقيقيًا يفتح الطريق.",
          en: "A fake key in real format fails the gate and blocks merging; removing it and rotating if real opens the way.",
        },
        nodeIndex: 1,
        payload: "secret blocked",
      },
      {
        title: {
          ar: "3 · فحص الشيفرة والتبعيات (SAST + SCA)",
          en: "3 · SAST + SCA",
        },
        body: {
          ar: "أنماط خطرة وثغرات مكتبات معروفة تفرز بمواعيد؛ عالية قابلة للإصلاح تمنع، وما دونها يوثق ويراقب.",
          en: "Dangerous patterns and known library flaws are triaged with dates; fixable highs block, lower ones are documented and watched.",
        },
        nodeIndex: 2,
        payload: "scans passed",
      },
      {
        title: {
          ar: "4 · بناء وصورة وSBOM (Build + SBOM)",
          en: "4 · Build + SBOM",
        },
        body: {
          ar: "بناء واحد ينتج صورة ببصمة وجرد مكوناتها، فيعرف كل إصدار ما بداخله عند حادث مستقبلي.",
          en: "One build produces a digest-pinned image and its component inventory, so every release knows its contents at a future incident.",
        },
        nodeIndex: 3,
        payload: "image + SBOM",
      },
      {
        title: {
          ar: "5 · توقيع ونشر محمي (Sign + Deploy)",
          en: "5 · Sign + deploy",
        },
        body: {
          ar: "توقيع هوية أنبوب وإثبات منشأ يربطان القطعة ببنائها، ونشر محمي يتحقق قبل تشغيل.",
          en: "Pipeline-identity signature and provenance bind the artifact to its build; protected deployment verifies before running.",
        },
        nodeIndex: 4,
        payload: "deployed verified",
      },
    ],
  },
  "devsecops/threat-modeling-stride-sdlc": {
    title: {
      ar: "محاكاة: نموذج تهديدات STRIDE لتطبيق ملاحظات",
      en: "Simulation: STRIDE threat model for a notes app",
    },
    intro: {
      ar: "تابع طلب ملاحظة عبر حدود ثقة واسأل STRIDE عند كل عبور حتى تتحول مخاوف عامة لتهديدات وتخفيفات واختبارات محددة.",
      en: "Follow a note request across trust boundaries asking STRIDE at each crossing until vague worries become specific threats, mitigations, and tests.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "مستخدم خارجي (External User)",
          en: "External user",
        },
        role: {
          ar: "كيان خارج حدود ثقتنا",
          en: "Entity outside our trust",
        },
        detail: {
          ar: "طلب يأتي من إنترنت لا نثق به: هوية وصلاحية وسلامة بيانات تفحص عند كل عبور.",
          en: "A request arrives from an untrusted internet: identity, authorization, and data integrity are checked at every crossing.",
        },
        examples: ["internet", "untrusted"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "حد ثقة الإنترنت (Internet Boundary)",
          en: "Internet boundary",
        },
        role: {
          ar: "مصادقة وتشفير نقل",
          en: "Authentication and transport encryption",
        },
        detail: {
          ar: "انتحال جلسة وكشف بيانات يهددان هنا؛ رموز قصيرة وHTTPS ومصادقة قوية تخفف.",
          en: "Session spoofing and data disclosure threaten here; short tokens, HTTPS, and strong auth mitigate.",
        },
        examples: ["HTTPS", "session", "spoofing"],
        hue: 235,
      },
      {
        id: "node-3",
        label: {
          ar: "عملية API (API Process)",
          en: "API process",
        },
        role: {
          ar: "فحص ملكية كل طلب",
          en: "Ownership check on every request",
        },
        detail: {
          ar: "تغيير معرّف ملاحظة لقراءة ملاحظة غيرك رفع امتياز وكشف؛ فحص ملكية خادمي يمنعه.",
          en: "Changing a note ID to read another's note is elevation and disclosure; server-side ownership checks block it.",
        },
        examples: ["IDOR", "ownership", "404"],
        hue: 205,
      },
      {
        id: "node-4",
        label: {
          ar: "مخزن بيانات (Data Store)",
          en: "Data store",
        },
        role: {
          ar: "تشفير وأقل صلاحية وسجلات",
          en: "Encryption, least privilege, logs",
        },
        detail: {
          ar: "عبث وكشف وإنكار يهددون المخزن؛ تشفير وصلاحيات ضيقة وسجلات تدقيق تخفف وتكشف.",
          en: "Tampering, disclosure, and repudiation threaten the store; encryption, narrow rights, and audit logs mitigate and reveal.",
        },
        examples: ["encryption", "audit", "least privilege"],
        hue: 175,
      },
      {
        id: "node-5",
        label: {
          ar: "تهديدات واختبارات (Threats + Tests)",
          en: "Threats + tests",
        },
        role: {
          ar: "تخفيف ومالك واختبار قبول",
          en: "Mitigation, owner, acceptance test",
        },
        detail: {
          ar: "كل تهديد عالٍ يتحول مهمة واختبارًا آليًا قبل كتابة ميزة، فيولد أمان من تصميم لا ترقيع لاحق.",
          en: "Each high threat becomes a task and automated test before feature coding, so security is born from design, not later patching.",
        },
        examples: ["STRIDE", "mitigation", "test"],
        hue: 145,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مستخدم خارجي (External User)",
          en: "1 · External user",
        },
        body: {
          ar: "طلب يأتي من إنترنت لا نثق به: هوية وصلاحية وسلامة بيانات تفحص عند كل عبور.",
          en: "A request arrives from an untrusted internet: identity, authorization, and data integrity are checked at every crossing.",
        },
        nodeIndex: 0,
        payload: "request arrives",
      },
      {
        title: {
          ar: "2 · حد ثقة الإنترنت (Internet Boundary)",
          en: "2 · Internet boundary",
        },
        body: {
          ar: "انتحال جلسة وكشف بيانات يهددان هنا؛ رموز قصيرة وHTTPS ومصادقة قوية تخفف.",
          en: "Session spoofing and data disclosure threaten here; short tokens, HTTPS, and strong auth mitigate.",
        },
        nodeIndex: 1,
        payload: "boundary crossed",
      },
      {
        title: {
          ar: "3 · عملية API (API Process)",
          en: "3 · API process",
        },
        body: {
          ar: "تغيير معرّف ملاحظة لقراءة ملاحظة غيرك رفع امتياز وكشف؛ فحص ملكية خادمي يمنعه.",
          en: "Changing a note ID to read another's note is elevation and disclosure; server-side ownership checks block it.",
        },
        nodeIndex: 2,
        payload: "ownership checked",
      },
      {
        title: {
          ar: "4 · مخزن بيانات (Data Store)",
          en: "4 · Data store",
        },
        body: {
          ar: "عبث وكشف وإنكار يهددون المخزن؛ تشفير وصلاحيات ضيقة وسجلات تدقيق تخفف وتكشف.",
          en: "Tampering, disclosure, and repudiation threaten the store; encryption, narrow rights, and audit logs mitigate and reveal.",
        },
        nodeIndex: 3,
        payload: "stored safely",
      },
      {
        title: {
          ar: "5 · تهديدات واختبارات (Threats + Tests)",
          en: "5 · Threats + tests",
        },
        body: {
          ar: "كل تهديد عالٍ يتحول مهمة واختبارًا آليًا قبل كتابة ميزة، فيولد أمان من تصميم لا ترقيع لاحق.",
          en: "Each high threat becomes a task and automated test before feature coding, so security is born from design, not later patching.",
        },
        nodeIndex: 4,
        payload: "model actionable",
      },
    ],
  },
  "devsecops/secrets-management-gitleaks": {
    title: {
      ar: "محاكاة: تسرب سر من اكتشاف لتدوير كامل",
      en: "Simulation: secret leak from discovery to full rotation",
    },
    intro: {
      ar: "تابع مفتاحًا مسربًا في تاريخ Git: لماذا الحذف لا يكفي، وكيف التدوير والفحص والمنع يغلقون الحادث ويمنعون تكراره.",
      en: "Follow a leaked key in Git history: why deletion is not enough, and how rotation, scanning, and prevention close the incident and stop recurrence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "سر في التزام (Secret Committed)",
          en: "Secret committed",
        },
        role: {
          ar: "مفتاح يدخل تاريخ Git",
          en: "Key enters Git history",
        },
        detail: {
          ar: "حذف السطر لاحقًا يبقي السر في التزامات قديمة وكل نسخة مستنسخة؛ التاريخ ذاكرة لا تنسى.",
          en: "Deleting the line later leaves the secret in old commits and every clone; history is unforgiving memory.",
        },
        examples: ["git history", "clones"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "بوتات مسح (Scanning Bots)",
          en: "Scanning bots",
        },
        role: {
          ar: "التقاط خلال دقائق",
          en: "Harvested within minutes",
        },
        detail: {
          ar: "بوتات تمسح مستودعات عامة باستمرار وتستغل مفاتيح مسربة سريعًا في تعدين أو سرقة.",
          en: "Bots continuously scan public repos and rapidly abuse leaked keys for mining or theft.",
        },
        examples: ["bots", "minutes", "abuse"],
        hue: 235,
      },
      {
        id: "node-3",
        label: {
          ar: "تدوير فوري (Immediate Rotation)",
          en: "Immediate rotation",
        },
        role: {
          ar: "إلغاء قديم وإصدار جديد",
          en: "Revoke old, issue new",
        },
        detail: {
          ar: "الإلغاء أولًا يجعل النسخة المسربة عديمة قيمة أينما بقيت؛ تنظيف تاريخ تجميل لاحق.",
          en: "Revocation first makes the leaked copy worthless wherever it remains; history cleaning is later cosmetics.",
        },
        examples: ["revoke", "rotate", "worthless copy"],
        hue: 205,
      },
      {
        id: "node-4",
        label: {
          ar: "فحص آثار (Impact Check)",
          en: "Impact check",
        },
        role: {
          ar: "سجلات استخدام وفوترة",
          en: "Usage and billing logs",
        },
        detail: {
          ar: "فحص موارد غريبة وفوترة واستخدام يكشف نطاق استغلال قبل إعلان إغلاق حادث.",
          en: "Checking strange resources, billing, and usage reveals exploitation scope before declaring closure.",
        },
        examples: ["billing", "logs", "scope"],
        hue: 175,
      },
      {
        id: "node-5",
        label: {
          ar: "منع تكرار (Prevention)",
          en: "Prevention",
        },
        role: {
          ar: "خطاف وبوابة ومدير أسرار",
          en: "Hook, gate, secret manager",
        },
        detail: {
          ar: "gitleaks قبل التزام وفي أنبوب، وأسرار في مدير بحقن وقت تشغيل، فلا سر ثابت يتسرب أصلًا.",
          en: "gitleaks pre-commit and in pipeline, secrets in a manager with runtime injection, so no static secret leaks at all.",
        },
        examples: ["gitleaks", "Vault", "OIDC"],
        hue: 145,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سر في التزام (Secret Committed)",
          en: "1 · Secret committed",
        },
        body: {
          ar: "حذف السطر لاحقًا يبقي السر في التزامات قديمة وكل نسخة مستنسخة؛ التاريخ ذاكرة لا تنسى.",
          en: "Deleting the line later leaves the secret in old commits and every clone; history is unforgiving memory.",
        },
        nodeIndex: 0,
        payload: "leak in history",
      },
      {
        title: {
          ar: "2 · بوتات مسح (Scanning Bots)",
          en: "2 · Scanning bots",
        },
        body: {
          ar: "بوتات تمسح مستودعات عامة باستمرار وتستغل مفاتيح مسربة سريعًا في تعدين أو سرقة.",
          en: "Bots continuously scan public repos and rapidly abuse leaked keys for mining or theft.",
        },
        nodeIndex: 1,
        payload: "harvested fast",
      },
      {
        title: {
          ar: "3 · تدوير فوري (Immediate Rotation)",
          en: "3 · Immediate rotation",
        },
        body: {
          ar: "الإلغاء أولًا يجعل النسخة المسربة عديمة قيمة أينما بقيت؛ تنظيف تاريخ تجميل لاحق.",
          en: "Revocation first makes the leaked copy worthless wherever it remains; history cleaning is later cosmetics.",
        },
        nodeIndex: 2,
        payload: "rotated",
      },
      {
        title: {
          ar: "4 · فحص آثار (Impact Check)",
          en: "4 · Impact check",
        },
        body: {
          ar: "فحص موارد غريبة وفوترة واستخدام يكشف نطاق استغلال قبل إعلان إغلاق حادث.",
          en: "Checking strange resources, billing, and usage reveals exploitation scope before declaring closure.",
        },
        nodeIndex: 3,
        payload: "impact scoped",
      },
      {
        title: {
          ar: "5 · منع تكرار (Prevention)",
          en: "5 · Prevention",
        },
        body: {
          ar: "gitleaks قبل التزام وفي أنبوب، وأسرار في مدير بحقن وقت تشغيل، فلا سر ثابت يتسرب أصلًا.",
          en: "gitleaks pre-commit and in pipeline, secrets in a manager with runtime injection, so no static secret leaks at all.",
        },
        nodeIndex: 4,
        payload: "leak prevented",
      },
    ],
  },
  "devsecops/sbom-syft-spdx-cyclonedx": {
    title: {
      ar: "محاكاة: SBOM وتوقيع من بناء لتحقق عميل",
      en: "Simulation: SBOM and signing from build to customer verification",
    },
    intro: {
      ar: "تابع صورة من بنائها: جرد مكونات وتوقيع هوية أنبوب وإثبات منشأ، ثم عميل يتحقق بنفسه قبل تشغيل ويرفض نسخة معدلة.",
      en: "Follow an image from build: component inventory, pipeline-identity signature, and provenance, then a customer verifying independently before running and rejecting a modified copy.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "بناء واحد (Build Once)",
          en: "Build once",
        },
        role: {
          ar: "صورة نحيفة ببصمة",
          en: "Slim image with digest",
        },
        detail: {
          ar: "قطعة واحدة مفحوصة ترقى ببصمتها عبر بيئات، فتلتصق بها كل شهادة لاحقة بدقة.",
          en: "One scanned artifact promotes by digest across environments, so every later attestation sticks to it precisely.",
        },
        examples: ["digest", "slim", "non-root"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "جرد SBOM (SBOM Inventory)",
          en: "SBOM inventory",
        },
        role: {
          ar: "Syft يعدد مكونات وتراخيص",
          en: "Syft lists components and licenses",
        },
        detail: {
          ar: "مكونات متعدية وحزم نظام بإصدارات دقيقة تجيب عند حادث: مصابون أم لا وأين.",
          en: "Transitive components and OS packages at exact versions answer at incident time: affected or not, and where.",
        },
        examples: ["Syft", "CycloneDX", "SPDX"],
        hue: 235,
      },
      {
        id: "node-3",
        label: {
          ar: "توقيع Cosign (Cosign Signing)",
          en: "Cosign signing",
        },
        role: {
          ar: "هوية OIDC بلا مفتاح طويل",
          en: "OIDC identity, no long-lived key",
        },
        detail: {
          ar: "شهادة دقائق وسجل شفافية يربطان بصمة بهوية أنبوب إصدار محددة بلا سر توقيع يسرق.",
          en: "A minutes-lived certificate and transparency log bind the digest to a specific release-pipeline identity with no stealable signing secret.",
        },
        examples: ["Cosign", "Fulcio", "Rekor"],
        hue: 205,
      },
      {
        id: "node-4",
        label: {
          ar: "إثبات منشأ (Provenance)",
          en: "Provenance",
        },
        role: {
          ar: "مستودع والتزام وبانٍ موقع",
          en: "Signed repo, commit, builder",
        },
        detail: {
          ar: "وثيقة موقعة تجيب من أي شيفرة وبأي أنبوب ولدت القطعة، فتكمل أسئلة ثقة ثلاثة.",
          en: "A signed document answers from what code and by which pipeline the artifact was born, completing three trust questions.",
        },
        examples: ["SLSA", "commit", "builder"],
        hue: 175,
      },
      {
        id: "node-5",
        label: {
          ar: "تحقق عميل (Customer Verify)",
          en: "Customer verification",
        },
        role: {
          ar: "هوية حرفية أو رفض",
          en: "Literal identity or rejection",
        },
        detail: {
          ar: "عميل يتحقق بنفسه قبل تشغيل؛ نسخة معدلة أو هوية غريبة ترفض ولو توقيعها سليم تشفيريًا.",
          en: "The customer verifies independently before running; a modified copy or foreign identity is rejected even if cryptographically valid.",
        },
        examples: ["verify", "identity", "REJECT tampered"],
        hue: 145,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بناء واحد (Build Once)",
          en: "1 · Build once",
        },
        body: {
          ar: "قطعة واحدة مفحوصة ترقى ببصمتها عبر بيئات، فتلتصق بها كل شهادة لاحقة بدقة.",
          en: "One scanned artifact promotes by digest across environments, so every later attestation sticks to it precisely.",
        },
        nodeIndex: 0,
        payload: "image built",
      },
      {
        title: {
          ar: "2 · جرد SBOM (SBOM Inventory)",
          en: "2 · SBOM inventory",
        },
        body: {
          ar: "مكونات متعدية وحزم نظام بإصدارات دقيقة تجيب عند حادث: مصابون أم لا وأين.",
          en: "Transitive components and OS packages at exact versions answer at incident time: affected or not, and where.",
        },
        nodeIndex: 1,
        payload: "SBOM generated",
      },
      {
        title: {
          ar: "3 · توقيع Cosign (Cosign Signing)",
          en: "3 · Cosign signing",
        },
        body: {
          ar: "شهادة دقائق وسجل شفافية يربطان بصمة بهوية أنبوب إصدار محددة بلا سر توقيع يسرق.",
          en: "A minutes-lived certificate and transparency log bind the digest to a specific release-pipeline identity with no stealable signing secret.",
        },
        nodeIndex: 2,
        payload: "signed keyless",
      },
      {
        title: {
          ar: "4 · إثبات منشأ (Provenance)",
          en: "4 · Provenance",
        },
        body: {
          ar: "وثيقة موقعة تجيب من أي شيفرة وبأي أنبوب ولدت القطعة، فتكمل أسئلة ثقة ثلاثة.",
          en: "A signed document answers from what code and by which pipeline the artifact was born, completing three trust questions.",
        },
        nodeIndex: 3,
        payload: "provenance attested",
      },
      {
        title: {
          ar: "5 · تحقق عميل (Customer Verify)",
          en: "5 · Customer verification",
        },
        body: {
          ar: "عميل يتحقق بنفسه قبل تشغيل؛ نسخة معدلة أو هوية غريبة ترفض ولو توقيعها سليم تشفيريًا.",
          en: "The customer verifies independently before running; a modified copy or foreign identity is rejected even if cryptographically valid.",
        },
        nodeIndex: 4,
        payload: "verified or rejected",
      },
    ],
  },
  "devsecops/slsa-provenance-levels": {
    title: {
      ar: "محاكاة: صعود مستويات SLSA من يدوي لمعزول",
      en: "Simulation: climbing SLSA levels from manual to isolated",
    },
    intro: {
      ar: "اصعد بمنتج من بناء يدوي على حاسوب مطور إلى بناء مستضاف موقّع الإثبات ثم معزول مقاوم عبث، بمعايير تحقق لكل مرحلة.",
      en: "Climb a product from manual laptop build to hosted signed-provenance build to isolated tamper-resistant build, with verification criteria per stage.",
    },
    layout: "stack",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "بناء يدوي (Manual Build)",
          en: "Manual build",
        },
        role: {
          ar: "حاسوب مطور بلا إثبات",
          en: "Developer laptop, no provenance",
        },
        detail: {
          ar: "لا يعرف عميل من بنى قطعة ولا من أي شيفرة؛ ثقة ادعاء شخصي لا دليل قابل فحص.",
          en: "Customers cannot know who built an artifact or from what code; trust is personal claim, not checkable evidence.",
        },
        examples: ["laptop", "unknown"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "إثبات موثق (Documented Provenance)",
          en: "Documented provenance",
        },
        role: {
          ar: "وثيقة بناء ومصدر",
          en: "Build and source document",
        },
        detail: {
          ar: "إثبات منشأ يوثق مستودعًا والتزامًا وبانيًا فيبدأ سؤال منشأ بجواب قابل مراجعة.",
          en: "Provenance documents repository, commit, and builder, so origin questions gain a reviewable answer.",
        },
        examples: ["provenance", "commit"],
        hue: 235,
      },
      {
        id: "node-3",
        label: {
          ar: "بناء مستضاف موقّع (Hosted Signed)",
          en: "Hosted signed build",
        },
        role: {
          ar: "أنبوب موثوق يوقع إثباتًا",
          en: "Trusted pipeline signs provenance",
        },
        detail: {
          ar: "خدمة بناء مستضافة تولد وتوقع إثباتًا يصعب تزويره ويربط هوية أنبوب بقطعة.",
          en: "A hosted build service generates and signs provenance hard to forge, binding pipeline identity to artifact.",
        },
        examples: ["hosted", "signed", "OIDC"],
        hue: 205,
      },
      {
        id: "node-4",
        label: {
          ar: "بناء معزول محصّن (Isolated Hardened)",
          en: "Isolated hardened build",
        },
        role: {
          ar: "مقاومة عبث داخلي",
          en: "Insider-tamper resistance",
        },
        detail: {
          ar: "عزل وخطوات محكمة وفصل صلاحيات يصعبان حقن خبث حتى من داخل عملية بناء.",
          en: "Isolation, hardened steps, and separated privileges make malice injection hard even from inside the build process.",
        },
        examples: ["isolated", "hardened"],
        hue: 175,
      },
      {
        id: "node-5",
        label: {
          ar: "تحقق مستقل (Independent Verify)",
          en: "Independent verification",
        },
        role: {
          ar: "عميل يفحص ادعاء مستوى",
          en: "Customer checks level claim",
        },
        detail: {
          ar: "مستوى يدعى فقط بعد تحقق بأدوات منشورة كما يفعل عميل؛ مبالغة مخاطرة قانونية وسمعة.",
          en: "A level is claimed only after verification with published tools as a customer would; exaggeration is legal and reputational risk.",
        },
        examples: ["verify", "claim", "audit"],
        hue: 145,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بناء يدوي (Manual Build)",
          en: "1 · Manual build",
        },
        body: {
          ar: "لا يعرف عميل من بنى قطعة ولا من أي شيفرة؛ ثقة ادعاء شخصي لا دليل قابل فحص.",
          en: "Customers cannot know who built an artifact or from what code; trust is personal claim, not checkable evidence.",
        },
        nodeIndex: 0,
        payload: "no provenance",
      },
      {
        title: {
          ar: "2 · إثبات موثق (Documented Provenance)",
          en: "2 · Documented provenance",
        },
        body: {
          ar: "إثبات منشأ يوثق مستودعًا والتزامًا وبانيًا فيبدأ سؤال منشأ بجواب قابل مراجعة.",
          en: "Provenance documents repository, commit, and builder, so origin questions gain a reviewable answer.",
        },
        nodeIndex: 1,
        payload: "documented",
      },
      {
        title: {
          ar: "3 · بناء مستضاف موقّع (Hosted Signed)",
          en: "3 · Hosted signed build",
        },
        body: {
          ar: "خدمة بناء مستضافة تولد وتوقع إثباتًا يصعب تزويره ويربط هوية أنبوب بقطعة.",
          en: "A hosted build service generates and signs provenance hard to forge, binding pipeline identity to artifact.",
        },
        nodeIndex: 2,
        payload: "signed provenance",
      },
      {
        title: {
          ar: "4 · بناء معزول محصّن (Isolated Hardened)",
          en: "4 · Isolated hardened build",
        },
        body: {
          ar: "عزل وخطوات محكمة وفصل صلاحيات يصعبان حقن خبث حتى من داخل عملية بناء.",
          en: "Isolation, hardened steps, and separated privileges make malice injection hard even from inside the build process.",
        },
        nodeIndex: 3,
        payload: "tamper resistant",
      },
      {
        title: {
          ar: "5 · تحقق مستقل (Independent Verify)",
          en: "5 · Independent verification",
        },
        body: {
          ar: "مستوى يدعى فقط بعد تحقق بأدوات منشورة كما يفعل عميل؛ مبالغة مخاطرة قانونية وسمعة.",
          en: "A level is claimed only after verification with published tools as a customer would; exaggeration is legal and reputational risk.",
        },
        nodeIndex: 4,
        payload: "level verified",
      },
    ],
  },
  "devsecops/admission-control-kyverno-opa": {
    title: {
      ar: "محاكاة: حارس قبول يرفض مخالفًا عند باب عنقود",
      en: "Simulation: admission guard rejecting violations at the cluster door",
    },
    intro: {
      ar: "تابع طلبات تشغيل عند باب Kubernetes: صورة غريبة وحاوية جذرية ترفضان، وصورة موقعة غير جذرية بحدود موارد تمر لتشغيل.",
      en: "Follow run requests at the Kubernetes door: a foreign image and root container are rejected, while a signed non-root image with resource limits passes to run.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "طلب تشغيل (Run Request)",
          en: "Run request",
        },
        role: {
          ar: "مورد يطلب إنشاء",
          en: "Resource requests creation",
        },
        detail: {
          ar: "طلب قد يأتي من أنبوب أو يدويًا أو أداة أخرى؛ حارس قبول يفحصه قبل وجود فعلي.",
          en: "A request may come from pipeline, manually, or another tool; the admission guard checks it before actual existence.",
        },
        examples: ["Pod", "request"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "سياسة مصدر وتوقيع (Source + Signature)",
          en: "Source and signature policy",
        },
        role: {
          ar: "سجل موثوق وهوية أنبوب",
          en: "Trusted registry, pipeline identity",
        },
        detail: {
          ar: "صورة غريبة أو غير موقعة من أنبوبك ترفض عند باب ولو تجاوزت كل أنابيب سابقة.",
          en: "A foreign image or one not signed by your pipeline is rejected at the door even if it bypassed all earlier pipelines.",
        },
        examples: ["Kyverno", "Cosign", "REJECT"],
        hue: 235,
      },
      {
        id: "node-3",
        label: {
          ar: "سياسة صلاحية (Privilege Policy)",
          en: "Privilege policy",
        },
        role: {
          ar: "لا جذري ولا تصعيد",
          en: "No root, no escalation",
        },
        detail: {
          ar: "حاوية جذرية ترفض برسالة تعليمية؛ غير جذرية صراحة تمر فلا اختراق تطبيق سيطرة كاملة.",
          en: "A root container is rejected with a teaching message; explicitly non-root passes so app breach is not total control.",
        },
        examples: ["runAsNonRoot", "REJECT root"],
        hue: 205,
      },
      {
        id: "node-4",
        label: {
          ar: "حدود موارد (Resource Limits)",
          en: "Resource limits",
        },
        role: {
          ar: "معالج وذاكرة معلنان",
          en: "Declared CPU and memory",
        },
        detail: {
          ar: "حاوية بلا حدود قد تستنزف عقدة كاملة؛ إعلان حدود شرط قبول يحمي جيرانها.",
          en: "A container without limits can exhaust a whole node; declared limits as admission condition protect its neighbors.",
        },
        examples: ["cpu", "memory", "limits"],
        hue: 175,
      },
      {
        id: "node-5",
        label: {
          ar: "تشغيل ممتثل (Compliant Run)",
          en: "Compliant run",
        },
        role: {
          ar: "صورة موقعة محروسة تعمل",
          en: "Signed guarded image runs",
        },
        detail: {
          ar: "ممتثل يمر بصمت لحارس تشغيل وكشف سلوك؛ سياسة ناجحة لا تزعج شرعيًا وتمنع مخالفًا.",
          en: "Compliant passes silently to runtime detection; successful policy does not annoy legitimate work and blocks violations.",
        },
        examples: ["ADMIT", "Falco", "running"],
        hue: 145,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب تشغيل (Run Request)",
          en: "1 · Run request",
        },
        body: {
          ar: "طلب قد يأتي من أنبوب أو يدويًا أو أداة أخرى؛ حارس قبول يفحصه قبل وجود فعلي.",
          en: "A request may come from pipeline, manually, or another tool; the admission guard checks it before actual existence.",
        },
        nodeIndex: 0,
        payload: "request arrives",
      },
      {
        title: {
          ar: "2 · سياسة مصدر وتوقيع (Source + Signature)",
          en: "2 · Source and signature policy",
        },
        body: {
          ar: "صورة غريبة أو غير موقعة من أنبوبك ترفض عند باب ولو تجاوزت كل أنابيب سابقة.",
          en: "A foreign image or one not signed by your pipeline is rejected at the door even if it bypassed all earlier pipelines.",
        },
        nodeIndex: 1,
        payload: "foreign rejected",
      },
      {
        title: {
          ar: "3 · سياسة صلاحية (Privilege Policy)",
          en: "3 · Privilege policy",
        },
        body: {
          ar: "حاوية جذرية ترفض برسالة تعليمية؛ غير جذرية صراحة تمر فلا اختراق تطبيق سيطرة كاملة.",
          en: "A root container is rejected with a teaching message; explicitly non-root passes so app breach is not total control.",
        },
        nodeIndex: 2,
        payload: "root rejected",
      },
      {
        title: {
          ar: "4 · حدود موارد (Resource Limits)",
          en: "4 · Resource limits",
        },
        body: {
          ar: "حاوية بلا حدود قد تستنزف عقدة كاملة؛ إعلان حدود شرط قبول يحمي جيرانها.",
          en: "A container without limits can exhaust a whole node; declared limits as admission condition protect its neighbors.",
        },
        nodeIndex: 3,
        payload: "limits checked",
      },
      {
        title: {
          ar: "5 · تشغيل ممتثل (Compliant Run)",
          en: "5 · Compliant run",
        },
        body: {
          ar: "ممتثل يمر بصمت لحارس تشغيل وكشف سلوك؛ سياسة ناجحة لا تزعج شرعيًا وتمنع مخالفًا.",
          en: "Compliant passes silently to runtime detection; successful policy does not annoy legitimate work and blocks violations.",
        },
        nodeIndex: 4,
        payload: "admitted running",
      },
    ],
  },
  "devsecops/runtime-security-falco": {
    title: {
      ar: "محاكاة: كشف تشغيل من صدفة حاوية لعزل محقق",
      en: "Simulation: runtime detection from container shell to investigated isolation",
    },
    intro: {
      ar: "تابع صدفة تفتح داخل حاوية ويب إنتاجية فجرًا: تنبيه Falco وعزل حافظ أدلة وفرز سياق وقرار إعادة إصدار نظيف.",
      en: "Follow a shell opening inside a production web container at dawn: Falco alert, evidence-preserving isolation, context triage, and clean re-release decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "سلوك شاذ (Anomalous Behavior)",
          en: "Anomalous behavior",
        },
        role: {
          ar: "صدفة داخل حاوية ويب",
          en: "Shell inside web container",
        },
        detail: {
          ar: "خادم ويب شرعي لا يفتح صدفة؛ حدث فجر بلا صيانة إشارة اختراق محتمل قوية.",
          en: "A legitimate web server never opens a shell; a dawn event with no maintenance is a strong possible-breach signal.",
        },
        examples: ["bash", "3am", "no maintenance"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تنبيه Falco (Falco Alert)",
          en: "Falco alert",
        },
        role: {
          ar: "سياق حاوية وصورة وأمر",
          en: "Container, image, command context",
        },
        detail: {
          ar: "استدعاء نظام يطابق قاعدة سلوك فينبه بسياق غني يبدأ تحقيقًا لا حكمًا نهائيًا.",
          en: "A system call matches a behavior rule and alerts with rich context starting investigation, not a final verdict.",
        },
        examples: ["syscall", "rule", "context"],
        hue: 235,
      },
      {
        id: "node-3",
        label: {
          ar: "عزل حافظ أدلة (Isolate + Preserve)",
          en: "Isolate and preserve",
        },
        role: {
          ar: "قطع شبكي وسجلات محفوظة",
          en: "Network cut, logs preserved",
        },
        detail: {
          ar: "عزل يوقف انتشارًا وسرقة دون محو سجلات ولقطات يحتاجها تحديد نطاق وسبب جذري.",
          en: "Isolation stops spread and theft without erasing logs and snapshots needed for scoping and root cause.",
        },
        examples: ["isolate", "evidence", "logs"],
        hue: 205,
      },
      {
        id: "node-4",
        label: {
          ar: "فرز وتحقيق (Triage + Investigate)",
          en: "Triage and investigate",
        },
        role: {
          ar: "تشخيص موثق أم اختراق؟",
          en: "Documented diagnosis or breach?",
        },
        detail: {
          ar: "من ومتى وأي بصمة واتصالات تحسم طبيعة حدث ونطاق وصول وبيانات معرضة.",
          en: "Who, when, which digest, and connections decide event nature, access scope, and exposed data.",
        },
        examples: ["who", "digest", "scope"],
        hue: 175,
      },
      {
        id: "node-5",
        label: {
          ar: "قرار وإصدار نظيف (Decision + Clean Release)",
          en: "Decision and clean release",
        },
        role: {
          ar: "تدوير وإعادة بناء موقعة",
          en: "Rotation and signed rebuild",
        },
        detail: {
          ar: "أسرار معرضة تدوّر وحاوية مصابة تستبدل بقطعة نظيفة موقعة موثقة ودروس نظامية تتبع.",
          en: "Exposed secrets rotate and the affected container is replaced by a clean signed documented artifact with systemic lessons tracked.",
        },
        examples: ["rotate", "clean release", "lessons"],
        hue: 145,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سلوك شاذ (Anomalous Behavior)",
          en: "1 · Anomalous behavior",
        },
        body: {
          ar: "خادم ويب شرعي لا يفتح صدفة؛ حدث فجر بلا صيانة إشارة اختراق محتمل قوية.",
          en: "A legitimate web server never opens a shell; a dawn event with no maintenance is a strong possible-breach signal.",
        },
        nodeIndex: 0,
        payload: "shell detected",
      },
      {
        title: {
          ar: "2 · تنبيه Falco (Falco Alert)",
          en: "2 · Falco alert",
        },
        body: {
          ar: "استدعاء نظام يطابق قاعدة سلوك فينبه بسياق غني يبدأ تحقيقًا لا حكمًا نهائيًا.",
          en: "A system call matches a behavior rule and alerts with rich context starting investigation, not a final verdict.",
        },
        nodeIndex: 1,
        payload: "alert fired",
      },
      {
        title: {
          ar: "3 · عزل حافظ أدلة (Isolate + Preserve)",
          en: "3 · Isolate and preserve",
        },
        body: {
          ar: "عزل يوقف انتشارًا وسرقة دون محو سجلات ولقطات يحتاجها تحديد نطاق وسبب جذري.",
          en: "Isolation stops spread and theft without erasing logs and snapshots needed for scoping and root cause.",
        },
        nodeIndex: 2,
        payload: "isolated preserved",
      },
      {
        title: {
          ar: "4 · فرز وتحقيق (Triage + Investigate)",
          en: "4 · Triage and investigate",
        },
        body: {
          ar: "من ومتى وأي بصمة واتصالات تحسم طبيعة حدث ونطاق وصول وبيانات معرضة.",
          en: "Who, when, which digest, and connections decide event nature, access scope, and exposed data.",
        },
        nodeIndex: 3,
        payload: "scope known",
      },
      {
        title: {
          ar: "5 · قرار وإصدار نظيف (Decision + Clean Release)",
          en: "5 · Decision and clean release",
        },
        body: {
          ar: "أسرار معرضة تدوّر وحاوية مصابة تستبدل بقطعة نظيفة موقعة موثقة ودروس نظامية تتبع.",
          en: "Exposed secrets rotate and the affected container is replaced by a clean signed documented artifact with systemic lessons tracked.",
        },
        nodeIndex: 4,
        payload: "recovered clean",
      },
    ],
  },
  "devsecops/capstone-secure-pipeline-sample-app": {
    title: {
      ar: "محاكاة: رحلة قطعة ختامية من فكرة لتشغيل محروس",
      en: "Simulation: capstone artifact journey from idea to guarded runtime",
    },
    intro: {
      ar: "تابع تطبيقًا نموذجيًا عبر منظومة كاملة: نموذج تهديدات وبوابات وبناء موثوق وسلسلة ثقة وقبول وكشف وحوكمة، كل طبقة بدليل ورفض موثق.",
      en: "Follow a sample app through the complete system: threat model, gates, trusted build, trust chain, admission, detection, and governance, each layer with evidence and documented rejection.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "نموذج وبوابات (Model + Gates)",
          en: "Model and gates",
        },
        role: {
          ar: "STRIDE وفحوص قبل بناء",
          en: "STRIDE and pre-build scans",
        },
        detail: {
          ar: "تهديدات تبرر بوابات أسرار وشيفرة وتبعيات وبنية، واختبارات منع تثبت أنها ترفض فعلًا.",
          en: "Threats justify secrets, code, dependency, and infrastructure gates, and block tests prove they truly reject.",
        },
        examples: ["STRIDE", "gates", "baseline"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "بناء موثوق واحد (Trusted Build)",
          en: "Trusted build",
        },
        role: {
          ar: "محصّن بهوية OIDC وبصمة",
          en: "Hardened, OIDC identity, digest",
        },
        detail: {
          ar: "صورة نحيفة غير جذرية ببصمة واحدة تربط فحصًا وSBOM وتوقيعًا ومنشأ ونشرًا.",
          en: "A slim non-root image with one digest binds scanning, SBOM, signing, provenance, and deployment.",
        },
        examples: ["OIDC", "digest", "pinned"],
        hue: 235,
      },
      {
        id: "node-3",
        label: {
          ar: "سلسلة ثقة (Trust Chain)",
          en: "Trust chain",
        },
        role: {
          ar: "SBOM وتوقيع ومنشأ وديناميكي",
          en: "SBOM, signing, provenance, dynamic",
        },
        detail: {
          ar: "جرد وتوقيع وإثبات وفحص نسخة مؤقتة بعد نجاح فحوص، وثلاثة رفض سلسلة موثقة.",
          en: "Inventory, signing, provenance, and ephemeral dynamic scan after scans pass, with three documented chain rejections.",
        },
        examples: ["SBOM", "Cosign", "SLSA", "ZAP"],
        hue: 205,
      },
      {
        id: "node-4",
        label: {
          ar: "تشغيل محروس (Guarded Runtime)",
          en: "Guarded runtime",
        },
        role: {
          ar: "قبول Kyverno وكشف Falco",
          en: "Kyverno admission, Falco detection",
        },
        detail: {
          ar: "نشر محمي يتحقق حرفيًا، وقبول يرفض غريبًا وجذريًا، وكشف سلوك يرصد ما تسلل.",
          en: "Protected deployment verifies literally, admission rejects foreign and root, and behavior detection watches what slipped through.",
        },
        examples: ["Kyverno", "Falco", "protected"],
        hue: 175,
      },
      {
        id: "node-5",
        label: {
          ar: "حوكمة واستجابة (Governance + Response)",
          en: "Governance and response",
        },
        role: {
          ar: "مقاييس وSLA وتمرين حادث",
          en: "Metrics, SLA, incident drill",
        },
        detail: {
          ar: "لوحة صادقة واستثناءات تنتهي وتمرين مكون مخترق يبقون منظومة حية بعد تسليم.",
          en: "An honest dashboard, expiring exceptions, and a compromised-component drill keep the system alive after delivery.",
        },
        examples: ["metrics", "SLA", "drill"],
        hue: 145,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نموذج وبوابات (Model + Gates)",
          en: "1 · Model and gates",
        },
        body: {
          ar: "تهديدات تبرر بوابات أسرار وشيفرة وتبعيات وبنية، واختبارات منع تثبت أنها ترفض فعلًا.",
          en: "Threats justify secrets, code, dependency, and infrastructure gates, and block tests prove they truly reject.",
        },
        nodeIndex: 0,
        payload: "gates proven",
      },
      {
        title: {
          ar: "2 · بناء موثوق واحد (Trusted Build)",
          en: "2 · Trusted build",
        },
        body: {
          ar: "صورة نحيفة غير جذرية ببصمة واحدة تربط فحصًا وSBOM وتوقيعًا ومنشأ ونشرًا.",
          en: "A slim non-root image with one digest binds scanning, SBOM, signing, provenance, and deployment.",
        },
        nodeIndex: 1,
        payload: "built once",
      },
      {
        title: {
          ar: "3 · سلسلة ثقة (Trust Chain)",
          en: "3 · Trust chain",
        },
        body: {
          ar: "جرد وتوقيع وإثبات وفحص نسخة مؤقتة بعد نجاح فحوص، وثلاثة رفض سلسلة موثقة.",
          en: "Inventory, signing, provenance, and ephemeral dynamic scan after scans pass, with three documented chain rejections.",
        },
        nodeIndex: 2,
        payload: "chain attested",
      },
      {
        title: {
          ar: "4 · تشغيل محروس (Guarded Runtime)",
          en: "4 · Guarded runtime",
        },
        body: {
          ar: "نشر محمي يتحقق حرفيًا، وقبول يرفض غريبًا وجذريًا، وكشف سلوك يرصد ما تسلل.",
          en: "Protected deployment verifies literally, admission rejects foreign and root, and behavior detection watches what slipped through.",
        },
        nodeIndex: 3,
        payload: "running guarded",
      },
      {
        title: {
          ar: "5 · حوكمة واستجابة (Governance + Response)",
          en: "5 · Governance and response",
        },
        body: {
          ar: "لوحة صادقة واستثناءات تنتهي وتمرين مكون مخترق يبقون منظومة حية بعد تسليم.",
          en: "An honest dashboard, expiring exceptions, and a compromised-component drill keep the system alive after delivery.",
        },
        nodeIndex: 4,
        payload: "system living",
      },
    ],
  },
};
