import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "admission-control-kyverno-opa",
    titleAr: "التحكم في القبول والسياسة كشيفرة: Kyverno وOPA من الصفر",
    titleEn: "Admission Control and Policy as Code: Kyverno and OPA from Zero",
    summaryAr:
      "بوابات الأنبوب تحمي ما تبنيه، لكن ما يصل عنقود Kubernetes فعلًا يحتاج حارس بوابة أخير: التحكم في القبول (Admission Control) يفحص كل مورد قبل إنشائه ويرفض المخالف. تتعلم السياسة كشيفرة (Policy as Code) بأداتي Kyverno وOPA/Gatekeeper: لا صور غير موقعة، لا حاويات جذرية، حدود موارد إلزامية.",
    summaryEn:
      "Pipeline gates protect what you build, but what actually reaches a Kubernetes cluster needs a final gatekeeper: admission control inspects every resource before creation and rejects violations. You learn policy as code with Kyverno and OPA/Gatekeeper: no unsigned images, no root containers, mandatory resource limits.",
    duration: "90 دقيقة",
    source: "https://kyverno.io/docs/",
    prerequisitesAr: [
      "درسا صور الحاويات والتوقيع والتحقق من الهوية.",
      "فهم أساسي أن Kubernetes يدير حاويات بموارد YAML.",
    ],
    prerequisitesEn: [
      "Container-image and signing/identity-verification lessons.",
      "Basic grasp that Kubernetes manages containers via YAML resources.",
    ],
    objectivesAr: [
      "شرح التحكم في القبول وموضعه في مسار إنشاء الموارد.",
      "كتابة سياسات Kyverno: منع جذري وحدود موارد وصور موثوقة.",
      "التمييز بين Kyverno وOPA/Gatekeeper ومتى تختار كلًا.",
      "التدرج من تدقيق وتنبيه إلى منع صلب بلا كسر إنتاج.",
      "ربط القبول بتوقيع الصور وإثبات المنشأ شرط تشغيل.",
    ],
    objectivesEn: [
      "Explain admission control and its place in resource creation.",
      "Write Kyverno policies: no root, resource limits, trusted images.",
      "Distinguish Kyverno from OPA/Gatekeeper and when to choose each.",
      "Graduate from audit and warn to hard enforcement without breaking production.",
      "Bind admission to image signature and provenance as run conditions.",
    ],
    explanationAr: [
      "عنقود Kubernetes — نظام إدارة حاويات يشغل تطبيقاتك على خوادم كثيرة — يستقبل طلبات إنشاء موارد: حاويات وخدمات وشبكات. التحكم في القبول (Admission Control) حارس يقف بين الطلب وتنفيذه: يفحص المورد المطلوب ضد سياسات مكتوبة، فيسمح أو يرفض أو يعدل قبل أن يوجد فعليًا. بوابة الأنبوب قد تتجاوز بطلب يدوي أو أداة أخرى؛ حارس القبول داخل العنقود نفسه لا يتجاوزه مسار شرعي.",
      "السياسة كشيفرة (Policy as Code) تعني قواعد الحارس ملفات مراجعة في Git مختبرة كالشيفرة، لا إعدادات يدوية منسية. أداتان تهيمنان: Kyverno سياساته YAML تشبه موارد Kubernetes نفسها فسهلة على فرق المنصات، وتتحقق وتعدل وتولد موارد. وOPA — محرك سياسات عام بلغة Rego — مع Gatekeeper داخل Kubernetes، أقوى تعبيرًا عبر أنظمة متعددة وأصعب تعلمًا. الاختيار غالبًا مهارة فريق ونطاق سياسات لا تفوق مطلق.",
      "أقوى سياسات القبول تربط التشغيل بسلسلة ثقتك: لا صورة تعمل إلا موقعة بهوية أنبوبك وبإثبات منشأ مطابق، لا حاوية جذرية أو مفرطة الصلاحية، حدود موارد إلزامية، ومصادر صور من سجلك الموثوق فقط. والتدرج الآمن: وضع تدقيق (Audit) يرصد المخالفات القائمة، ثم تنبيه، ثم منع (Enforce) بعد إصلاح القائم — منع فوري على عنقود مثقل مخالفات قد يوقف نشرًا حرجًا ويعلم الفريق كراهية السياسات.",
    ],
    explanationEn: [
      "A Kubernetes cluster — the container management system running your apps across many servers — receives resource-creation requests: containers, services, networks. Admission control is a guard between request and execution: it checks the requested resource against written policies and allows, rejects, or mutates before it actually exists. Pipeline gates can be bypassed by manual requests or other tools; the admission guard inside the cluster itself has no legitimate bypass path.",
      "Policy as code means the guard's rules are reviewed files in Git, tested like code, not forgotten manual settings. Two tools dominate: Kyverno, whose YAML policies resemble Kubernetes resources themselves, easy for platform teams, validating, mutating, and generating resources; and OPA — a general policy engine in the Rego language — with Gatekeeper inside Kubernetes, more expressive across systems and harder to learn. Choice is usually team skill and policy scope, not absolute superiority.",
      "The strongest admission policies bind runtime to your trust chain: no image runs unless signed by your pipeline identity with matching provenance, no root or over-privileged containers, mandatory resource limits, image sources only from your trusted registry. Safe graduation: audit mode observing existing violations, then warn, then enforce after fixing what exists — immediate enforcement on a violation-heavy cluster can stop critical deployment and teach the team to hate policies.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: سياسة Kyverno تمنع الجذر",
          en: "From zero: a Kyverno policy banning root",
        },
        paragraphs: {
          ar: [
            "سياسة Kyverno مورد YAML يصف: على أي موارد تنطبق، وما الشرط، وما فعل المخالفة. المثال يرفض حاويات تعمل كمستخدم جذري أو تسمح بتصعيد صلاحية. اقرأه كجملة شرطية: كل حاوية في مساحات الإنتاج يجب أن تعلن runAsNonRoot صراحة، وإلا رفض الإنشاء برسالة تعليمية.",
            "ملاحظة صدق: لا عنقود Kubernetes في بيئة الدرس؛ السياسات للقراءة الموجهة والمخرجات توضيحية الشكل، وتختبرها على عنقود تعليمي محلي كkind إن توفر لديك.",
          ],
          en: [
            "A Kyverno policy is a YAML resource describing: which resources it applies to, what condition, and the violation action. The example rejects containers running as root or allowing privilege escalation. Read it as a conditional sentence: every container in production namespaces must explicitly declare runAsNonRoot, else creation is rejected with a teaching message.",
            "Honesty note: no Kubernetes cluster in the lesson environment; policies are for guided reading with illustrative output, testable on a local learning cluster like kind if available.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# سياسة Kyverno: لا حاويات جذرية في الإنتاج\napiVersion: kyverno.io/v1\nkind: ClusterPolicy\nmetadata:\n  name: require-non-root\nspec:\n  validationFailureAction: Enforce   # رفض صلب للمخالف\n  rules:\n    - name: check-non-root\n      match:\n        any:\n          - resources: { kinds: [Pod] }\n      validate:\n        message: "الحاويات يجب أن تعمل كمستخدم غير جذري صراحة"\n        pattern:\n          spec:\n            containers:\n              - securityContext:\n                  runAsNonRoot: true\n                  allowPrivilegeEscalation: false',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) سياسة عنقودية بفعل منع صلب. (2) تنطبق على كل Pod — وحدة تشغيل الحاويات. (3) نمط مطلوب: غير جذري ولا تصعيد صلاحية، ورسالة تعلم البديل. ابدأ بوضع Audit قبل Enforce على عنقود قائم. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) cluster policy with hard enforcement. (2) applies to every Pod — the container running unit. (3) required pattern: non-root and no privilege escalation, with a teaching message. Start in Audit before Enforce on an existing cluster. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: Pod جذري مرفوض عند الإنشاء برسالة السياسة\n# Pod غير جذري ينشأ طبيعيًا — الحارس صامت عند الامتثال",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ابدأ بتدقيق ثم امنع",
            en: "Audit first, then enforce",
          },
          body: {
            ar: "وضع Audit أسبوعين يكشف مخالفات قائمة ومالكيها فتصلح بهدوء، ثم Enforce يحرس الجديد. منع مفاجئ يكسر نشرًا ويولد استثناءات غاضبة.",
            en: "Two weeks of Audit reveals existing violations and owners to fix calmly, then Enforce guards the new. Sudden enforcement breaks deployment and breeds angry exceptions.",
          },
        },
      },
      {
        title: {
          ar: "سياسات الصور الموثوقة والتوقيع",
          en: "Trusted-image and signature policies",
        },
        paragraphs: {
          ar: [
            "سياسة مصدر الصور تقصر التشغيل على سجلك الموثوق فلا صورة غريبة من إنترنت تعمل في عنقودك مصادفة أو عمدًا. وسياسة تحقق توقيع Kyverno تربط القبول بهوية أنبوبك: صورة غير موقعة أو موقعة من غريب ترفض عند باب العنقود ولو تجاوزت كل أنابيبك. هنا تكتمل سلسلة ثقة الوحدة الثانية بشرط تشغيل فعلي.",
            "وحدود الموارد سياسة تشغيل وأمن معًا: حاوية بلا حد معالج وذاكرة قد تستنزف عقدة كاملة بهجوم أو خلل، فتتحول ثغرة صغيرة لتعطل جيرانها كلهم.",
          ],
          en: [
            "An image-source policy restricts running to your trusted registry, so no foreign internet image runs in your cluster by accident or intent. Kyverno signature-verification policy binds admission to your pipeline identity: an unsigned or stranger-signed image is rejected at the cluster door even if it bypassed all your pipelines. Here unit two's trust chain completes as an actual run condition.",
            "Resource limits are an operations and security policy together: a container with no CPU or memory limit can exhaust a whole node via attack or bug, turning a small flaw into outage for all its neighbors.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# سياسة مصدر صور موثوق فقط — شكل مبسط\napiVersion: kyverno.io/v1\nkind: ClusterPolicy\nmetadata: { name: trusted-registry-only }\nspec:\n  validationFailureAction: Enforce\n  rules:\n    - name: check-image-registry\n      match: { any: [{ resources: { kinds: [Pod] } }] }\n      validate:\n        message: "الصور من سجل الشركة الموثوق فقط"\n        pattern:\n          spec:\n            containers:\n              - image: "ghcr.io/org/*"   # سجلك ومنظمتك فقط',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) سياسة منع صلب على كل Pod. (2) نمط صورة مقيد بسجل منظمتك. (3) رسالة واضحة للمخالف. سياسة توقيع مرافقة تتحقق من هوية الموقع لا المصدر فقط. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) hard-enforcement policy on every Pod. (2) image pattern restricted to your organization's registry. (3) clear message for violators. A companion signature policy verifies signer identity, not only source. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: صورة من سجل غريب مرفوضة عند القبول\n# صورة منظمتك الموقعة تمر للتشغيل",
        },
        callout: {
          kind: "security",
          title: {
            ar: "القبول آخر حارس لا الوحيد",
            en: "Admission is the last guard, not the only one",
          },
          body: {
            ar: "سياسات قبول قوية لا تعوض شيفرة مثقوبة أو أنبوبًا مخترقًا يوقع خبثًا بهويتك. طبقات: فحص وبناء موثوق وقبول صارم ومراقبة تشغيل.",
            en: "Strong admission policies do not compensate for vulnerable code or a compromised pipeline signing malice with your identity. Layers: scanning, trusted build, strict admission, runtime monitoring.",
          },
        },
      },
      {
        title: {
          ar: "OPA وRego واختبار السياسات",
          en: "OPA, Rego, and policy testing",
        },
        paragraphs: {
          ar: [
            "OPA بلغة Rego يعبر عن سياسات معقدة عبر أنظمة: Kubernetes وأنابيب وسحابة وواجهات برمجة، بقواعد منطقية قابلة لاختبار وحدات دقيق. قوته تعبيرية ونطاقه واسع، وكلفته تعلم لغة جديدة وفريق يجيدها. Kyverno أسرع بداية لفرق Kubernetes الخالصة؛ OPA أنسب حين السياسة عابرة لأنظمة متعددة بفريق منصة ناضج.",
            "وأي أداة اخترت: سياسات في Git بمراجعة واختبارات أمثلة ممتثلة ومخالفة، وتدرج تدقيق ثم منع، واستثناءات موثقة بمهلة ومالك لا ثقوب دائمة. سياسة بلا اختبار قد تمنع الإنتاج كله أو تسمح بكل شيء بصمت.",
          ],
          en: [
            "OPA in Rego expresses complex policies across systems: Kubernetes, pipelines, cloud, APIs, with precisely unit-testable logic rules. Its strength is expressiveness and scope; its cost is learning a new language with a team fluent in it. Kyverno is the faster start for pure-Kubernetes teams; OPA fits when policy spans multiple systems with a mature platform team.",
            "Whichever tool: policies in Git with review and compliant/violating example tests, audit-then-enforce graduation, and documented time-boxed exceptions with owners, not permanent holes. An untested policy may block all production or silently allow everything.",
          ],
        },
        code: {
          language: "rego",
          snippet:
            '# قاعدة OPA مبسطة: رفض حاوية جذرية — للقراءة الموجهة\npackage kubernetes.admission\n\ndeny[msg] {\n  container := input.request.object.spec.containers[_]\n  not container.securityContext.runAsNonRoot\n  msg := sprintf("container %v must run as non-root", [container.name])\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) حزمة سياسة قبول Kubernetes. (2) قاعدة رفض تنطبق على كل حاوية بلا إعلان غير جذري. (3) رسالة تحمل اسم الحاوية المخالفة. منطق قابل لاختبار وحدات بأمثلة ممتثلة ومخالفة. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) Kubernetes admission policy package. (2) deny rule applying to every container without non-root declaration. (3) message carrying the violating container's name. Logic unit-testable with compliant and violating examples. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: رفض Pod بحاوية جذرية ورسالة باسمها\n# اختبار وحدة بمثال ممتثل يمر ومخالف يرفض",
        },
        callout: {
          kind: "note",
          title: {
            ar: "استثناء بمهلة لا ثقب دائم",
            en: "Time-boxed exception, not a permanent hole",
          },
          body: {
            ar: "استثناء سياسة لخدمة قديمة بمالك ومهلة وخطة إصلاح، يراجع وينتهي. استثناء بلا انتهاء إلغاء صامت للسياسة.",
            en: "A policy exception for a legacy service with owner, deadline, and fix plan, reviewed and expiring. An exception without expiry is silent policy repeal.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "Kyverno مقابل OPA/Gatekeeper",
          en: "Kyverno vs OPA/Gatekeeper",
        },
        headers: {
          ar: ["الوجه", "Kyverno", "OPA/Gatekeeper"],
          en: ["Aspect", "Kyverno", "OPA/Gatekeeper"],
        },
        rows: [
          {
            cellsAr: [
              "لغة السياسة",
              "YAML تشبه موارد Kubernetes",
              "Rego منطقية متخصصة",
            ],
            cellsEn: [
              "Policy language",
              "YAML resembling Kubernetes resources",
              "Specialized logic language Rego",
            ],
          },
          {
            cellsAr: ["النطاق", "Kubernetes أساسًا", "أنظمة متعددة عابرة"],
            cellsEn: ["Scope", "Primarily Kubernetes", "Cross-system spanning"],
          },
          {
            cellsAr: [
              "القدرات",
              "تحقق وتعديل وتوليد وتحقق توقيع",
              "تحقق منطقي معقد قابل لاختبار دقيق",
            ],
            cellsEn: [
              "Capabilities",
              "Validate, mutate, generate, verify signatures",
              "Complex logic, precisely testable",
            ],
          },
          {
            cellsAr: [
              "منحنى التعلم",
              "أسرع لفرق المنصات",
              "أعمق ويحتاج خبرة Rego",
            ],
            cellsEn: [
              "Learning curve",
              "Faster for platform teams",
              "Deeper, needs Rego expertise",
            ],
          },
          {
            cellsAr: [
              "الاختيار",
              "عنقود Kubernetes وبداية سريعة",
              "سياسات عابرة وفريق منصة ناضج",
            ],
            cellsEn: [
              "Choice",
              "Kubernetes cluster, fast start",
              "Cross-system policy, mature platform team",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "منع صلب فوري على عنقود مثقل مخالفات",
          en: "Immediate hard enforcement on a violation-heavy cluster",
        },
        body: {
          ar: "نشر حرج ينكسر وفريق يطالب باستثناءات دائمة. تدقيق وتنبيه وإصلاح قائم ثم منع متدرج.",
          en: "Critical deployment breaks and the team demands permanent exceptions. Audit, warn, fix existing, then graduated enforcement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "سياسات بلا اختبارات أمثلة",
          en: "Policies without example tests",
        },
        body: {
          ar: "سياسة خاطئة قد تمنع الإنتاج كله أو تسمح بكل شيء. مثال ممتثل ومخالف مختبران مع كل سياسة.",
          en: "A wrong policy may block all production or allow everything. Tested compliant and violating examples with every policy.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استثناءات دائمة بلا مهلة ومالك",
          en: "Permanent exceptions with no deadline or owner",
        },
        body: {
          ar: "ثقوب تتراكم حتى تلغي السياسة فعليًا. استثناء موثق بمهلة وخطة إصلاح ومراجعة دورية.",
          en: "Holes accumulate until they effectively repeal the policy. Documented exceptions with deadline, fix plan, and periodic review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "سياسة حدود موارد إلزامية",
          en: "Mandatory resource-limits policy",
        },
        prompt: {
          ar: "اكتب سياسة Kyverno ترفض حاويات بلا حدود معالج وذاكرة، برسالة تعليمية وخطة تدرج تدقيق ثم منع.",
          en: "Write a Kyverno policy rejecting containers without CPU and memory limits, with a teaching message and audit-then-enforce graduation plan.",
        },
        requirements: {
          ar: [
            "سياسة YAML كاملة بنمط حدود",
            "رسالة تعلم البديل بقيم نموذجية",
            "خطة تدرج واستثناء موثق",
          ],
          en: [
            "Complete YAML policy with limits pattern",
            "Message teaching the alternative with sample values",
            "Graduation plan and documented exception",
          ],
        },
        hint: {
          ar: "حدود نموذجية بداية قابلة للضبط بقياس استهلاك فعلي، لا أرقام مقدسة تنسخ بلا فهم.",
          en: "Sample limits are a starting point tunable by measured consumption, not sacred numbers copied without understanding.",
        },
        solution: {
          language: "yaml",
          code: '# نمط حدود موارد مطلوب في كل حاوية\npattern:\n  spec:\n    containers:\n      - resources:\n          limits:\n            cpu: "?*"      # حد معالج معلن إلزاميًا\n            memory: "?*"   # حد ذاكرة معلن إلزاميًا\n# رسالة: أعلن حدود موارد حتى لا تستنزف حاوية عقدة كاملة',
          explanation: {
            ar: "السياسة تفرض إعلان الحدود لا قيمًا بعينها، فيختار كل فريق قيمه بقياس، ويمنع غياب الحد الذي يحول خللًا صغيرًا لتعطل عقدة.",
            en: "The policy mandates declaring limits, not specific values, so teams choose by measurement while missing limits that turn small bugs into node outages are blocked.",
          },
        },
      },
      {
        title: {
          ar: "خطة تدرج سياسات عنقود قائم",
          en: "Policy graduation plan for an existing cluster",
        },
        prompt: {
          ar: "عنقود فيه 300 مخالفة سياسات مقترحة عبر 40 خدمة: اكتب خطة تدقيق وإصلاح ومنع مرحلية بمالكين ومهل واستثناءات.",
          en: "A cluster has 300 proposed-policy violations across 40 services: write a staged audit, fix, and enforce plan with owners, deadlines, and exceptions.",
        },
        requirements: {
          ar: [
            "مراحل تدقيق وتنبيه ومنع بمعايير انتقال",
            "تصنيف مخالفات بخطورة ومالك",
            "استثناءات بمهلة لا دائمة",
          ],
          en: [
            "Audit, warn, enforce stages with transition criteria",
            "Violations classified by severity and owner",
            "Time-boxed, not permanent, exceptions",
          ],
        },
        hint: {
          ar: "ابدأ بالأخطر: جذري ومفرط صلاحية وصور غريبة، واترك نظافة حدود الموارد لمرحلة لاحقة مجمعة.",
          en: "Start with the most dangerous: root, over-privileged, foreign images; leave resource-limit hygiene for a later grouped stage.",
        },
        solution: {
          language: "text",
          code: "# أسبوعان تدقيق وتقرير مخالفات بمالكين\n# إصلاح خطير أولًا ثم تنبيه، ومنع بعد هبوط المخالفات لصفر أسبوعًا\n# استثناءات موثقة بمهلة 90 يومًا وخطة إصلاح لكل خدمة قديمة",
          explanation: {
            ar: "التدرج بمعيار رقمي يمنع كسر الإنتاج ويمنع التأجيل الأبدي معًا، ويحول السياسة من صدمة إلى برنامج تحسين محكوم.",
            en: "Graduation by numeric criteria prevents both production breakage and endless delay, turning policy from shock into a governed improvement program.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحكم في القبول حارس داخل العنقود لا يتجاوزه مسار شرعي قبل إنشاء المورد.",
      "السياسة كشيفرة قواعد مراجعة مختبرة في Git لا إعدادات يدوية منسية.",
      "Kyverno بداية سريعة YAML، وOPA/Rego تعبير عابر لأنظمة بكلفة تعلم.",
      "أقوى سياسات تربط التشغيل بتوقيع وإثبات ومصدر موثوق وغير جذري وحدود موارد.",
      "تدقيق ثم تنبيه ثم منع بمعيار رقمي، واستثناءات بمهلة ومالك فقط.",
    ],
    takeawaysEn: [
      "Admission control is a guard inside the cluster no legitimate path bypasses before resource creation.",
      "Policy as code is reviewed tested rules in Git, not forgotten manual settings.",
      "Kyverno is a fast YAML start; OPA/Rego is cross-system expression at learning cost.",
      "Strongest policies bind runtime to signature, provenance, trusted source, non-root, and resource limits.",
      "Audit, warn, then enforce by numeric criteria; exceptions only time-boxed with owners.",
    ],
    glossary: [
      {
        term: "Admission Control",
        termAr: "التحكم في القبول",
        definition: {
          ar: "فحص موارد العنقود قبل إنشائها ورفض المخالف لسياسة.",
          en: "Checking cluster resources before creation and rejecting policy violators.",
        },
      },
      {
        term: "Policy as Code",
        termAr: "السياسة كشيفرة",
        definition: {
          ar: "قواعد أمن وتشغيل ملفات مراجعة مختبرة في Git.",
          en: "Security and operations rules as reviewed tested files in Git.",
        },
      },
      {
        term: "Kyverno",
        termAr: "أداة Kyverno",
        definition: {
          ar: "محرك سياسات Kubernetes بصيغة YAML يتحقق ويعدل ويولد.",
          en: "Kubernetes policy engine in YAML that validates, mutates, generates.",
        },
      },
      {
        term: "OPA / Rego",
        termAr: "محرك OPA ولغة Rego",
        definition: {
          ar: "محرك سياسات عام عابر لأنظمة بلغة منطقية متخصصة.",
          en: "General cross-system policy engine with a specialized logic language.",
        },
      },
      {
        term: "Enforce / Audit",
        termAr: "المنع / التدقيق",
        definition: {
          ar: "رفض صلب للمخالف مقابل رصد وتنبيه دون رفض.",
          en: "Hard rejection of violators versus observing and warning without rejection.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# محاكاة حارس قبول: سياسات على موارد مطلوبة\nresources = [\n    ("pod api", {"non_root": True, "image": "ghcr.io/org/api", "limits": True}),\n    ("pod legacy", {"non_root": False, "image": "docker.io/unknown/app", "limits": False}),\n]\nfor name, r in resources:\n    violations = []\n    if not r["non_root"]: violations.append("root-container")\n    if not r["image"].startswith("ghcr.io/org/"): violations.append("untrusted-image")\n    if not r["limits"]: violations.append("no-resource-limits")\n    print(f"{name}: {\'REJECT \' + \', \'.join(violations) if violations else \'ADMIT\'}")\n# المخرجات الحرفية عند التشغيل:\n# pod api: ADMIT\n# pod legacy: REJECT root-container, untrusted-image, no-resource-limits',
    quiz: [
      {
        questionAr: "ميزة التحكم في القبول على بوابة الأنبوب:",
        questionEn: "Admission control's advantage over a pipeline gate:",
        optionsAr: [
          "حارس داخل العنقود لا يتجاوزه طلب يدوي أو أداة أخرى قبل إنشاء المورد",
          "أسرع دائمًا بلا استثناء، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "يلغي الحاجة لفحص الشيفرة، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "يعمل بلا سياسات مكتوبة، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "A guard inside the cluster no manual request or other tool bypasses before resource creation",
          "Always faster without exception in all cases and contexts without any exception",
          "Eliminates code scanning need whatever the system size or runtime environment",
          "Works with no written policies as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "آخر خط دفاع عند باب التشغيل نفسه، يمسك ما تسلل من أي مسار نشر.",
        explanationEn:
          "The last defense line at runtime's own door, catching whatever slipped through any deployment path.",
      },
      {
        questionAr: "تدرج سياسة آمن على عنقود قائم:",
        questionEn: "Safe policy graduation on an existing cluster:",
        optionsAr: [
          "منع صلب فوري مهما انكسر، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "تدقيق وتنبيه وإصلاح قائم ثم منع بمعيار رقمي",
          "إخفاء المخالفات عن التقارير، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "استثناء دائم لكل خدمة قديمة، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Immediate hard enforcement whatever breaks in all cases and contexts without any exception",
          "Audit, warn, fix existing, then enforce by numeric criteria",
          "Hiding violations from reports whatever the system size or runtime environment",
          "Permanent exception for every legacy service as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "يحمي الإنتاج من صدمة ويمنع التأجيل الأبدي بمعيار انتقال واضح.",
        explanationEn:
          "Protects production from shock and prevents endless delay with a clear transition criterion.",
      },
      {
        questionAr: "أقوى سياسة قبول تربط التشغيل ب:",
        questionEn: "The strongest admission policy binds runtime to:",
        optionsAr: [
          "اسم صورة جميل، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "وسم latest دائمًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "توقيع هوية أنبوبك وإثبات منشأ ومصدر موثوق",
          "حجم صورة صغير فقط، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "A beautiful image name in all cases and contexts without any exception",
          "Always the latest tag whatever the system size or runtime environment",
          "Your pipeline-identity signature, provenance, and trusted source",
          "Small image size only as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr:
          "سلسلة ثقة الوحدة الثانية تصبح شرط تشغيل فعلي عند باب العنقود.",
        explanationEn:
          "Unit two's trust chain becomes an actual run condition at the cluster door.",
      },
      {
        questionAr: "اختيار Kyverno مقابل OPA غالبًا يحسمه:",
        questionEn: "Kyverno versus OPA choice is usually decided by:",
        optionsAr: [
          "لون شعار الأداة، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "عدد حروف الاسم، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "قدم الأداة وحده، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "مهارة الفريق ونطاق السياسات: Kubernetes خالص أو عابر لأنظمة",
        ],
        optionsEn: [
          "Tool logo color in all cases and contexts without any exception",
          "Name letter count whatever the system size or runtime environment",
          "Tool age alone as an absolute rule allowing no tuning, graduation, or review",
          "Team skill and policy scope: pure Kubernetes or cross-system",
        ],
        answer: 3,
        explanationAr:
          "بداية YAML سريعة مقابل تعبير Rego عابر بكلفة تعلم؛ سياق فريقك يحسم.",
        explanationEn:
          "Fast YAML start versus cross-system Rego expression at learning cost; your team context decides.",
      },
    ],
  },
  {
    slug: "runtime-security-falco",
    titleAr: "الأمن أثناء التشغيل: Falco وكشف السلوك الشاذ من الصفر",
    titleEn:
      "Runtime Security: Falco and Anomalous Behavior Detection from Zero",
    summaryAr:
      "حتى مع بوابات وقبول صارم قد يخترق تطبيقك ثغرة مجهولة. الأمن أثناء التشغيل (Runtime Security) يراقب سلوك الحاويات الحي: صدفة تفتح داخل حاوية ويب، قراءة ملفات أسرار، اتصال خارجي غريب. تتعلم Falco وقواعده وتنبيهاته، وفرزها وربطها باستجابة آلية حذرة.",
    summaryEn:
      "Even with gates and strict admission, an unknown flaw may breach your app. Runtime security watches live container behavior: a shell opening inside a web container, secret-file reads, strange outbound connections. You learn Falco, its rules and alerts, triage, and careful automated response.",
    duration: "85 دقيقة",
    source: "https://falco.org/docs/",
    prerequisitesAr: [
      "درس التحكم في القبول وسياسات التشغيل الوقائية.",
      "فهم أن الحاوية عملية حية تستدعي نظام التشغيل باستمرار.",
    ],
    prerequisitesEn: [
      "Admission-control lesson and preventive runtime policies.",
      "Understanding a container is a live process constantly calling the OS.",
    ],
    objectivesAr: [
      "شرح الأمن أثناء التشغيل وموضعه بعد الوقاية والقبول.",
      "فهم كيف يراقب Falco استدعاءات النظام ويطابق قواعد سلوك.",
      "قراءة تنبيه Falco وفرزه: هجوم محتمل أم سلوك شرعي شاذ.",
      "ضبط قواعد مخصصة وقوائم سماح ضيقة بلا إغراق تنبيهات.",
      "ربط تنبيهات حرجة باستجابة: عزل وتنبيه وتحقيق بأدلة.",
    ],
    objectivesEn: [
      "Explain runtime security and its place after prevention and admission.",
      "Understand how Falco watches system calls and matches behavior rules.",
      "Read a Falco alert and triage: likely attack or odd legitimate behavior.",
      "Tune custom rules and narrow allowlists without alert flooding.",
      "Link critical alerts to response: isolation, notification, evidence-based investigation.",
    ],
    explanationAr: [
      "كل طبقاتنا السابقة وقائية: افحص، وقّع، اقبل الممتثل فقط. لكن ثغرة مجهولة (Zero-day) أو خطأ منطق قد يمنح مهاجمًا موطئ قدم داخل حاوية عاملة رغم كل ذلك. الأمن أثناء التشغيل (Runtime Security) طبقة الكشف الحي: مراقبة ما تفعله الحاويات فعلًا لحظة بلحظة ومقارنته بسلوك متوقع، فصدفة نظام (Shell) تفتح داخل حاوية خادم ويب، أو قراءة ملف مفاتيح، أو اتصال بخادم خارجي مجهول، كلها أجراس إنذار مبكر قبل سرقة بيانات أو انتشار داخلي.",
      "أداة Falco — مشروع مفتوح من مجتمع CNCF — تراقب استدعاءات النظام (System Calls) التي تطلب بها العمليات خدمات نواة Linux: فتح ملف، تنفيذ برنامج، اتصال شبكة. قواعد مكتوبة تصف سلوكًا مريبًا بسياق حاوية: عملية صدفة داخل حاوية، كتابة في مجلد نظام، قراءة ملف أسرار Kubernetes. عند المطابقة تنبيه فوري بسياق غني: حاوية وصورة وعملية وأمر ومستخدم. Falco يكشف وينبه أساسًا؛ الاستجابة — عزل أو قتل أو تحقيق — قرار منظومتك وحذرك.",
      "عدو كشف التشغيل ضجيج التنبيهات: سلوك شرعي نادر يشبه هجومًا، كمهندس يفتح صدفة تشخيص في حاوية. ضبط دقيق بقوائم سماح ضيقة موثقة وسياق بيئة، وفرز بشري سريع للحرج، وقياس نسبة كاذبة، ما يبقي الأجراس مسموعة. كاشف يصرخ مئة مرة يوميًا بلا معنى أخطر من غيابه لأنه يعلم الفريق التجاهل قبل الهجوم الحقيقي.",
    ],
    explanationEn: [
      "All previous layers are preventive: scan, sign, admit only compliant. But an unknown flaw (zero-day) or logic error may give an attacker a foothold inside a running container despite everything. Runtime security is the live detection layer: watching what containers actually do moment by moment against expected behavior, so a system shell opening inside a web-server container, reading a key file, or connecting to an unknown external server are early alarm bells before data theft or internal spread.",
      "Falco — an open CNCF community project — watches system calls by which processes request Linux kernel services: opening a file, executing a program, network connecting. Written rules describe suspicious behavior in container context: a shell process inside a container, writing to a system directory, reading a Kubernetes secrets file. On match, an immediate alert with rich context: container, image, process, command, user. Falco primarily detects and alerts; response — isolation, killing, investigation — is your system's decision and caution.",
      "Runtime detection's enemy is alert noise: rare legitimate behavior resembling attack, like an engineer opening a diagnostic shell in a container. Precise tuning with narrow documented allowlists and environment context, fast human triage of criticals, and false-rate measurement keep bells audible. A detector screaming a hundred meaningless times daily is worse than absence because it teaches ignoring before the real attack.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: قاعدة Falco وتنبيهها",
          en: "From zero: a Falco rule and its alert",
        },
        paragraphs: {
          ar: [
            "قاعدة Falco تصف حدثًا وشرطًا ومخرج تنبيه وأولوية. المثال الأشهر: صدفة تفاعلية داخل حاوية — خادم ويب شرعي لا يفتح صدفة أبدًا، ففتحها علامة اختراق أو تشخيص يدوي يجب توثيقه. اقرأ الشرط كجملة: عملية جديدة اسمها صدفة داخل حاوية ليست صورة تشخيص معروفة.",
            "ملاحظة صدق: Falco غير مثبّت في بيئة الدرس؛ القاعدة للقراءة الموجهة والمخرجات توضيحية الشكل، وتجربتها على عنقود تعليمي تملكه فقط.",
          ],
          en: [
            "A Falco rule describes an event, condition, alert output, and priority. The most famous example: an interactive shell inside a container — a legitimate web server never opens a shell, so opening one signals breach or manual diagnosis to document. Read the condition as a sentence: a new shell-named process inside a container that is not a known diagnostic image.",
            "Honesty note: Falco is not installed in the lesson environment; the rule is for guided reading with illustrative output, testable only on a learning cluster you own.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# قاعدة Falco مبسطة: صدفة داخل حاوية\n- rule: Shell in container\n  desc: صدفة تفاعلية داخل حاوية — علامة اختراق محتمل\n  condition: >\n    spawned_process and container and proc.name in (bash, sh, zsh)\n    and not container.image.repository in (debug-tools)\n  output: "صدفة داخل حاوية (حاوية=%container.name صورة=%container.image.repository أمر=%proc.cmdline)"\n  priority: WARNING',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) اسم قاعدة ووصف خطر. (2) شرط: عملية صدفة جديدة داخل حاوية ليست صورة تشخيص معروفة. (3) مخرج تنبيه بسياق حاوية وصورة وأمر للتحقيق. (4) أولوية تحذير تفرز بسرعة. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) rule name and danger description. (2) condition: new shell process inside a container not a known diagnostic image. (3) alert output with container, image, and command context for investigation. (4) warning priority triaged fast. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: WARNING صدفة داخل حاوية api صورة myapp أمر bash\n# فرز فوري: تشخيص موثق أم اختراق يحتاج عزلًا؟",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه تشغيل بداية تحقيق لا حكم نهائي",
            en: "A runtime alert starts investigation, not a final verdict",
          },
          body: {
            ar: "صدفة تشخيص شرعية وتنبيه اختراق يتشابهان أول لحظة. سياق من ومتى ولماذا يحسم، فلا تقتل إنتاجًا ولا تتجاهل جرسًا بلا فحص.",
            en: "Legitimate diagnostic shell and breach alert look alike at first moment. Who, when, and why context decides; neither kill production nor ignore a bell unchecked.",
          },
        },
      },
      {
        title: {
          ar: "قواعد عالية القيمة وضبط الضجيج",
          en: "High-value rules and noise tuning",
        },
        paragraphs: {
          ar: [
            "ابدأ بقواعد مجتمع Falco الافتراضية الناضجة ثم خصص: قراءة ملفات أسرار، كتابة مجلدات نظام، تنفيذ من مجلد مؤقت، اتصال خارجي غير معتاد، تصعيد صلاحية. كل قاعدة جديدة بوضع رصد أولًا لقياس ضجيجها على سلوكك الشرعي، ثم تفعيل تنبيه بحدود سياق ضيقة.",
            "قوائم السماح بسياق دقيق: صورة تشخيص محددة بمساحة أسماء ووقت صيانة موثق، لا تعطيل قاعدة كاملة لأنها أزعجتك مرة. سماح واسع ثقب يمر منه هجوم حقيقي بثوب تشخيص.",
          ],
          en: [
            "Start with mature default Falco community rules then customize: secret-file reads, system-directory writes, execution from temp directories, unusual outbound connections, privilege escalation. Each new rule in observe mode first to measure noise against your legitimate behavior, then alerting with narrow context bounds.",
            "Allowlists with precise context: a specific diagnostic image in a namespace during a documented maintenance window, never disabling a whole rule because it annoyed you once. Broad allowlisting is a hole a real attack passes through dressed as diagnosis.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# قائمة سماح ضيقة السياق — شكل مبسط\n- rule: Shell in container\n  exceptions:\n    - name: diagnostic-image-maintenance\n      fields: [container.image.repository, k8s.ns.name]\n      comps: [=, =]\n      values:\n        - [debug-tools, maintenance]  # صورة ومساحة محددتان فقط\n# أي صدفة أخرى في أي مكان آخر تنبه كالمعتاد",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) استثناء لقاعدة الصدفة. (2) حقول صورة ومساحة أسماء مقيدة معًا. (3) قيمة واحدة محددة للتشخيص والصيانة. ضيق السياق يحفظ حساسية القاعدة لبقية العنقود. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) exception to the shell rule. (2) image and namespace fields bound together. (3) one specific diagnostic-maintenance value. Narrow context preserves rule sensitivity for the rest of the cluster. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: صدفة تشخيص في مساحة صيانة صامتة موثقة\n# صدفة في مساحة إنتاج تنبه فورًا كالمعتاد",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قِس نسبة الكاذبة أسبوعيًا",
            en: "Measure the false rate weekly",
          },
          body: {
            ar: "تنبيهات كاذبة متكررة من سلوك شرعي معروف تضبط بسياق ضيق موثق، لا بتجاهل جماعي. هدف ضجيج منخفض يبقي الحرج مسموعًا.",
            en: "Repeated false alerts from known legitimate behavior get narrow documented context tuning, not collective ignoring. A low-noise target keeps criticals audible.",
          },
        },
      },
      {
        title: {
          ar: "من تنبيه لاستجابة محكومة",
          en: "From alert to governed response",
        },
        paragraphs: {
          ar: [
            "تنبيه حرج مؤكد يستدعي خطة استجابة مكتوبة سلفًا: عزل حاوية شبكيًا مع حفظ أدلة، لقطة سياق عملية واتصالات، تنبيه مناوب، قرار قتل أو إبقاء مراقب بحسب تحقيق. أتمتة عزل حذرة لتنبيهات عالية الثقة قد توقف انتشارًا بدقائق، وأتمتة قتل متسرعة قد تسقط إنتاجًا بتنبيه كاذب — تدرج أتمتة بثقة القاعدة وأثر الفعل.",
            "وأدلة التشغيل تربط بسلسلة ثقتك: أي صورة ببصمة أي إصدار اخترقت؟ SBOM وإثبات منشأ يجاوبان عن مكوناتها ومصدرها فيسرعان التحقيق والإصلاح وإعادة الإصدار النظيف.",
          ],
          en: [
            "A confirmed critical alert invokes a pre-written response plan: network-isolate the container while preserving evidence, snapshot process and connection context, notify on-call, decide kill or monitored keep by investigation. Careful isolation automation for high-confidence alerts can stop spread in minutes; hasty kill automation can drop production on a false alert — graduate automation by rule confidence and action impact.",
            "Runtime evidence links to your trust chain: which image digest of which release was breached? SBOM and provenance answer its components and source, speeding investigation, fixing, and clean re-release.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# خطة استجابة تنبيه حرج — ملخص تشغيلي\n# 1) تنبيه مناوب بسياق حاوية وصورة وعملية وأمر\n# 2) عزل شبكي للحاوية مع حفظ أدلة وسجلات\n# 3) تحقيق: تشخيص موثق أم اختراق؟ نطاق وصول وبيانات\n# 4) قتل وإعادة إصدار نظيف من بصمة موثوقة أو إبقاء مراقب بقرار",
          explanation: {
            ar: "شرح سطرًا سطرًا: تنبيه بسياق، عزل يحفظ أدلة، تحقيق يحسم طبيعة الحدث، وإجراء نهائي بقرار موثق. ترتيب يحمي بيانات وأدلة معًا لا يضحي بأحدهما للآخر.",
            en: "Line by line: contextual alert, evidence-preserving isolation, investigation deciding event nature, final action by documented decision. An order protecting data and evidence together, sacrificing neither.",
          },
          expectedOutput:
            "# مخرجات توضيحية: عزل خلال دقائق وتحقيق بأدلة محفوظة\n# إعادة إصدار نظيف من صورة موقعة سابقة موثوقة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "قتل آلي متسرع يسقط إنتاجًا",
            en: "Hasty automated killing drops production",
          },
          body: {
            ar: "أتمتة استجابة تدرج بثقة قاعدة وأثر فعل: تنبيه وعزل قابل للعكس أولًا، وقتل آلي فقط لقواعد عالية الثقة مجربة.",
            en: "Response automation graduates by rule confidence and action impact: alert and reversible isolation first; automated killing only for proven high-confidence rules.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "إشارات تشغيل عالية القيمة ودلالتها",
          en: "High-value runtime signals and meaning",
        },
        headers: {
          ar: ["الإشارة", "دلالة محتملة", "استجابة أولى"],
          en: ["Signal", "Likely meaning", "First response"],
        },
        rows: [
          {
            cellsAr: [
              "صدفة داخل حاوية ويب",
              "اختراق أو تشخيص يدوي",
              "فرز سياق وعزل عند الشك",
            ],
            cellsEn: [
              "Shell in web container",
              "Breach or manual diagnosis",
              "Context triage, isolate on doubt",
            ],
          },
          {
            cellsAr: [
              "قراءة ملف أسرار",
              "سرقة بيانات اعتماد",
              "عزل وتحقيق وتدوير أسرار معرضة",
            ],
            cellsEn: [
              "Secret-file read",
              "Credential theft",
              "Isolate, investigate, rotate exposed secrets",
            ],
          },
          {
            cellsAr: [
              "تنفيذ من مجلد مؤقت",
              "برمجية خبيثة منزلة",
              "عزل وحفظ عينة وأدلة",
            ],
            cellsEn: [
              "Execution from temp directory",
              "Downloaded malware",
              "Isolate, preserve sample and evidence",
            ],
          },
          {
            cellsAr: [
              "اتصال خارجي غريب",
              "قيادة وسيطرة أو تسريب بيانات",
              "حظر وجهة وتحقيق نطاق",
            ],
            cellsEn: [
              "Strange outbound connection",
              "Command-and-control or exfiltration",
              "Block destination, investigate scope",
            ],
          },
          {
            cellsAr: [
              "تصعيد صلاحية داخل حاوية",
              "هروب نحو عقدة مضيفة",
              "عزل فوري وتحقيق عميق",
            ],
            cellsEn: [
              "Privilege escalation in container",
              "Escape toward host node",
              "Immediate isolation, deep investigation",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إغراق تنبيهات بلا ضبط سياق",
          en: "Alert flooding without context tuning",
        },
        body: {
          ar: "مئات أجراس يومية بلا معنى تعلم التجاهل قبل هجوم حقيقي. رصد وضبط ضيق وقياس نسبة كاذبة.",
          en: "Hundreds of meaningless daily bells teach ignoring before a real attack. Observe, narrow-tune, measure false rate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قوائم سماح واسعة مريحة",
          en: "Comfortably broad allowlists",
        },
        body: {
          ar: "تعطيل قاعدة كاملة لراحة مؤقتة ثقب دائم. سماح بصورة ومساحة ووقت موثق ضيق فقط.",
          en: "Disabling a whole rule for temporary comfort is a permanent hole. Allowlist only narrow documented image, namespace, and time.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استجابة آلية قتل بلا تدرج ثقة",
          en: "Automated kill response without confidence graduation",
        },
        body: {
          ar: "تنبيه كاذب يسقط إنتاجًا فيكره الفريق الكاشف كله. عزل قابل للعكس أولًا وقتل لقواعد مجربة عالية الثقة.",
          en: "A false alert drops production and the team hates the whole detector. Reversible isolation first; killing for proven high-confidence rules.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "فرز تنبيه صدفة حاوية",
          en: "Triage a container-shell alert",
        },
        prompt: {
          ar: "تنبيه صدفة في حاوية دفع إنتاجية الساعة 3 فجرًا بلا صيانة مجدولة: اكتب خطوات فرز وعزل وتحقيق وقرار، بأسئلة سياق محددة.",
          en: "A shell alert in a production payment container at 3 a.m. with no scheduled maintenance: write triage, isolation, investigation, and decision steps with specific context questions.",
        },
        requirements: {
          ar: [
            "عزل يحفظ أدلة قبل قتل",
            "أسئلة سياق: من ومتى وأي صورة وبصمة",
            "قرار موثق وإعادة إصدار نظيف عند تأكد اختراق",
          ],
          en: [
            "Evidence-preserving isolation before killing",
            "Context questions: who, when, which image and digest",
            "Documented decision and clean re-release if breach confirmed",
          ],
        },
        hint: {
          ar: "توقيت فجر وغياب صيانة يرفعان الشك؛ عامل كاختراق حتى يثبت تشخيص موثق بعكسه.",
          en: "3 a.m. timing and no maintenance raise suspicion; treat as breach until documented diagnosis proves otherwise.",
        },
        solution: {
          language: "text",
          code: "# عزل شبكي فوري وحفظ سجلات وسياق عملية واتصالات\n# تحقق: صيانة موثقة؟ هوية مشغل؟ بصمة صورة متوقعة؟\n# عند تأكد اختراق: قتل وتدوير أسرار معرضة وإعادة إصدار نظيف وتحقيق نطاق",
          explanation: {
            ar: "العزل الحافظ للأدلة يوازن حماية بيانات ومنع انتشار مع تحقيق يحدد نطاقًا وسببًا جذريًا لا يتكرر.",
            en: "Evidence-preserving isolation balances data protection and spread prevention with investigation determining scope and root cause.",
          },
        },
      },
      {
        title: {
          ar: "ضبط قاعدة ضجيجها عالٍ",
          en: "Tune a noisy rule",
        },
        prompt: {
          ar: "قاعدة قراءة ملفات حساسة تنبه 80 مرة يوميًا من خدمة نسخ احتياطي شرعية: صمم ضبط سياق ضيقًا يبقي حساسية لبقية العنقود.",
          en: "A sensitive-file-read rule alerts 80 times daily from a legitimate backup service: design narrow context tuning preserving sensitivity for the rest of the cluster.",
        },
        requirements: {
          ar: [
            "استثناء بصورة ومساحة وحساب خدمة محددين",
            "قياس ضجيج قبل وبعد",
            "مراجعة دورية للاستثناء",
          ],
          en: [
            "Exception by specific image, namespace, and service account",
            "Noise measurement before and after",
            "Periodic exception review",
          ],
        },
        hint: {
          ar: "خدمة النسخ بهوية وصورة ومساحة ثابتة سياق ضيق مثالي؛ أي قراءة خارجها تنبه كالمعتاد.",
          en: "The backup service's fixed identity, image, and namespace are ideal narrow context; any read outside it alerts as usual.",
        },
        solution: {
          language: "text",
          code: "# استثناء: صورة نسخ احتياطي + مساحة backup + حساب خدمة محدد\n# قياس: 80 تنبيهًا يوميًا إلى قرب صفر شرعي وبقاء غيره مسموعًا\n# مراجعة ربعية: هل الخدمة والسياق ما زالا كما وثقا؟",
          explanation: {
            ar: "الضبط الضيق يحول ضجيجًا معروفًا لصمت موثق دون إعماء الكاشف عن بقية العنقود حيث الخطر الحقيقي.",
            en: "Narrow tuning turns known noise into documented silence without blinding the detector to the rest of the cluster where real danger lives.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأمن أثناء التشغيل كشف حي بعد وقاية: سلوك حاويات فعلي مقابل متوقع.",
      "Falco يراقب استدعاءات نظام ويطابق قواعد سلوك بسياق حاوية غني.",
      "صدفة حاوية وقراءة أسرار واتصال غريب إشارات عالية القيمة للفرز الفوري.",
      "ضبط سياق ضيق وقياس كاذبة يبقيان الأجراس مسموعة عند هجوم حقيقي.",
      "استجابة متدرجة: عزل حافظ أدلة وتحقيق وقرار موثق وإعادة إصدار نظيف.",
    ],
    takeawaysEn: [
      "Runtime security is live detection after prevention: actual container behavior versus expected.",
      "Falco watches system calls and matches behavior rules with rich container context.",
      "Container shell, secret reads, and strange connections are high-value signals for immediate triage.",
      "Narrow context tuning and false-rate measurement keep bells audible at a real attack.",
      "Graduated response: evidence-preserving isolation, investigation, documented decision, clean re-release.",
    ],
    glossary: [
      {
        term: "Runtime Security",
        termAr: "الأمن أثناء التشغيل",
        definition: {
          ar: "مراقبة سلوك أنظمة حية وكشف شذوذ يدل على اختراق.",
          en: "Watching live system behavior and detecting breach-indicating anomalies.",
        },
      },
      {
        term: "Falco",
        termAr: "أداة Falco",
        definition: {
          ar: "كاشف تشغيل مفتوح يراقب استدعاءات نظام بقواعد سلوك.",
          en: "Open runtime detector watching system calls with behavior rules.",
        },
      },
      {
        term: "System Call",
        termAr: "استدعاء النظام",
        definition: {
          ar: "طلب عملية خدمة من نواة نظام التشغيل كفتح ملف.",
          en: "A process requesting an OS kernel service like opening a file.",
        },
      },
      {
        term: "Zero-day",
        termAr: "ثغرة اليوم صفر",
        definition: {
          ar: "ثغرة مجهولة للمدافعين وقت استغلالها أول مرة.",
          en: "A flaw unknown to defenders when first exploited.",
        },
      },
      {
        term: "Isolation",
        termAr: "العزل",
        definition: {
          ar: "قطع شبكي لحاوية مشتبهة مع حفظ أدلة التحقيق.",
          en: "Network-cutting a suspect container while preserving investigation evidence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# محاكاة كشف تشغيل: أحداث سلوك وقواعد مطابقة\nevents = [\n    ("api", "bash", "shell-in-container"),\n    ("api", "python", None),\n    ("worker", "cat /run/secrets/token", "secret-file-read"),\n    ("web", "curl unknown-host", "strange-outbound"),\n]\nfor container, proc, rule in events:\n    print(f"{container}: {proc} -> {\'ALERT \' + rule if rule else \'ok\'}")\n# المخرجات الحرفية عند التشغيل:\n# api: bash -> ALERT shell-in-container\n# api: python -> ok\n# worker: cat /run/secrets/token -> ALERT secret-file-read\n# web: curl unknown-host -> ALERT strange-outbound',
    quiz: [
      {
        questionAr: "موضع الأمن أثناء التشغيل في الطبقات:",
        questionEn: "Runtime security's place among layers:",
        optionsAr: [
          "كشف حي بعد وقاية وقبول لما تسلل رغمها",
          "بديل عن كل فحص وقائي",
          "مرحلة تصميم فقط",
          "توثيق ما بعد حادث فقط",
        ],
        optionsEn: [
          "Live detection after prevention and admission for what slipped through",
          "Replacement for all preventive scanning",
          "Design phase only",
          "Post-incident documentation only",
        ],
        answer: 0,
        explanationAr:
          "ثغرة مجهولة قد تخترق رغم بوابات؛ مراقبة سلوك حي جرس إنذار مبكر.",
        explanationEn:
          "An unknown flaw may breach despite gates; live behavior watching is the early alarm bell.",
      },
      {
        questionAr: "Falco يكشف أساسًا عبر:",
        questionEn: "Falco primarily detects via:",
        optionsAr: [
          "قراءة شيفرة مصدرية",
          "مراقبة استدعاءات نظام ومطابقة قواعد سلوك بسياق حاوية",
          "فحص تراخيص مكتبات",
          "قياس سرعة شبكة فقط",
        ],
        optionsEn: [
          "Reading source code",
          "Watching system calls and matching behavior rules with container context",
          "Scanning library licenses",
          "Measuring network speed only",
        ],
        answer: 1,
        explanationAr:
          "سلوك عملية حي على مستوى نواة: فتح ملف وتنفيذ واتصال بسياق حاوية غني.",
        explanationEn:
          "Live process behavior at kernel level: file opens, execution, connections with rich container context.",
      },
      {
        questionAr: "ضجيج تنبيهات مرتفع بلا ضبط أخطر لأنه:",
        questionEn: "High untuned alert noise is dangerous because it:",
        optionsAr: [
          "يستهلك قرصًا فقط",
          "يسرع استجابة الحوادث",
          "يعلم الفريق تجاهل الأجراس قبل هجوم حقيقي",
          "يحسن جودة القواعد تلقائيًا",
        ],
        optionsEn: [
          "Only consumes disk",
          "Speeds incident response",
          "Teaches the team to ignore bells before a real attack",
          "Automatically improves rule quality",
        ],
        answer: 2,
        explanationAr:
          "كاشف يصرخ بلا معنى يفقد مصداقيته فيمر الحقيقي صامتًا وسط الضجيج.",
        explanationEn:
          "A meaningless screaming detector loses credibility so the real passes silently amid noise.",
      },
      {
        questionAr: "استجابة أولى حكيمة لتنبيه حرج مشتبه:",
        questionEn: "Wise first response to a suspect critical alert:",
        optionsAr: [
          "قتل فوري بلا أدلة دائمًا، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "تجاهل حتى صباح العمل، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "حذف سجلات التنبيه، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "عزل شبكي حافظ أدلة وفرز سياق وتحقيق بقرار موثق",
        ],
        optionsEn: [
          "Immediate killing without evidence, always in all cases and contexts without any exception",
          "Ignore until work morning whatever the system size or runtime environment",
          "Deleting alert logs as an absolute rule allowing no tuning, graduation, or review",
          "Evidence-preserving network isolation, context triage, documented-decision investigation",
        ],
        answer: 3,
        explanationAr:
          "يوازن منع انتشار وحماية بيانات مع تحقيق يحدد نطاقًا وسببًا جذريًا.",
        explanationEn:
          "Balances spread prevention and data protection with investigation determining scope and root cause.",
      },
    ],
  },
];
