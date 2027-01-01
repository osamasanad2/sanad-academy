import type { CourseLesson } from "@/data/course-types";

export const cloudSecurityUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "cloud-zero-trust-multicloud-saas",
    titleAr:
      "الثقة المعدومة وتعدد السحابات وSaaS (Zero Trust, Multi-Cloud & SaaS): لا تثق بموقع",
    titleEn: "Zero trust, multi-cloud, and SaaS: never trust location",
    summaryAr:
      "محيط شبكة تقليدي ذاب بين سحابات وSaaS وعمل عن بعد. درس الثقة المعدومة (Zero Trust): تحقق صريح لكل طلب بهوية وجهاز وسياق، أقل امتياز وافتراض اختراق، وصول شبكي بلا VPN واسع، وحوكمة تعدد سحابات وSaaS باكتشاف تطبيقات ظل (Shadow IT) وبيانات تنتقل بين خدمات بلا رؤية.",
    summaryEn:
      "The traditional network perimeter dissolved among clouds, SaaS, and remote work. This zero-trust lesson covers explicit verification per request by identity, device, and context; least privilege and assume breach; network access without broad VPN; and multi-cloud/SaaS governance discovering shadow IT and data moving between services unseen.",
    duration: "70 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/207/final",
    prerequisitesAr: [
      "هوية وشبكة خاصة وكشف وحوكمة أساس ثقة معدومة عملية.",
      "أخلاقية: راقب أنظمة شركتك بسياسات معلنة وخصوصية موظفين محترمة.",
    ],
    prerequisitesEn: [
      "Identity, private networking, detection, and governance underpin practical zero trust.",
      "Ethics: monitor your company systems under declared policies respecting employee privacy.",
    ],
    objectivesAr: [
      "تطبيق مبادئ ثقة معدومة: تحقق صريح وأقل امتياز وافتراض اختراق لكل طلب.",
      "استبدال VPN واسع بوصول تطبيق محدد بهوية وجهاز وسياق.",
      "حوكمة تعدد سحابات بمعايير موحدة وهوية مركزية ووضعية شاملة.",
      "اكتشاف SaaS ظل وبيانات تنتقل لخدمات غير معتمدة ومعالجتها ببدائل آمنة.",
      "قياس نضج ثقة معدومة بمراحل عملية لا شراء منتج واحد سحري.",
    ],
    objectivesEn: [
      "Apply zero-trust principles: explicit verification, least privilege, assume breach per request.",
      "Replace broad VPN with per-application access by identity, device, and context.",
      "Govern multi-cloud with unified standards, central identity, and comprehensive posture.",
      "Discover shadow SaaS and data moving to unapproved services, treating them with safe alternatives.",
      "Measure zero-trust maturity in practical stages, not buying one magic product.",
    ],
    explanationAr: [
      "الثقة المعدومة (Zero Trust) ليست منتجًا بل نموذج: لا تثق بطلب لأنه داخل شبكة شركة، تحقق صراحة من هوية وجهاز وسياق وسلوك لكل وصول، امنح أقل امتياز لجلسة وهدف محددين، وافترض اختراقًا فقسّم وراقب وحدّ ضرر. عنوان IP داخلي وحده إثبات موقع لا إثبات ثقة.",
      "وصول شبكي تقليدي VPN واسع يمنح جهازًا مصابًا أو هوية مسروقة رؤية شبكة داخلية واسعة. بديل ثقة معدومة وصول تطبيق محدد (ZTNA): بوابة تتحقق هوية وجهازًا مدارًا وسياقًا ثم تصل مستخدمًا بتطبيق واحد بجلسة مسجلة، بلا شبكة مكشوفة للمسح والحركة الجانبية. تطبيق حساس بشروط أشد من تطبيق داخلي بسيط.",
      "تعدد سحابات يضاعف هويات وإعدادات وأدوات إن غابت حوكمة موحدة: هوية مركزية واتحاد لكل سحابة، معايير وحواجز مكافئة، وضعية وكشف وسجلات مجمعة، وتصنيف بيانات يقرر أين تعيش خدمة. تعدد بلا توحيد بقع عمياء متعددة؛ توحيد بلا فهم فروق سحابات سياسات ورقية لا تفرض فعليًا.",
      "SaaS ظل (Shadow IT) تطبيقات يستخدمها فريق بلا اعتماد تحمل بيانات شركة لخدمات مجهولة أمن وخصوصية واحتفاظ. اكتشاف من سجلات هوية وشبكة ومصروفات، ثم بدائل معتمدة سهلة وترحيل بيانات وحظر تدريجي لخطر عالٍ. حظر فجائي بلا بديل يدفع استخدامًا أعمق خفاء؛ حوكمة ناجحة تجعل آمنًا أسهل من ظل.",
    ],
    explanationEn: [
      "Zero trust is not a product but a model: never trust a request because it is inside a corporate network; explicitly verify identity, device, context, and behavior per access; grant least privilege for a specific session and target; and assume breach, so segment, monitor, and limit damage. An internal IP address alone proves location, not trust.",
      "Traditional broad VPN grants an infected device or stolen identity wide internal-network visibility. The zero-trust alternative is per-application access (ZTNA): a gateway verifies identity, managed device, and context, then connects a user to one application in a logged session, with no network exposed to scanning and lateral movement. Sensitive apps get stricter conditions than simple internal ones.",
      "Multi-cloud multiplies identities, settings, and tools without unified governance: central identity federated to each cloud, equivalent standards and guardrails, aggregated posture/detection/logs, and data classification deciding where a service lives. Multiplicity without unification is multiple blind spots; unification without understanding cloud differences is paper policy not actually enforced.",
      "Shadow SaaS is team-used unapproved applications carrying company data to services of unknown security, privacy, and retention. Discover via identity, network, and expense logs, then provide easy approved alternatives, migrate data, and gradually block high risk. Sudden blocking without alternatives drives use deeper into hiding; successful governance makes the safe path easier than the shadow.",
    ],
    sections: [
      {
        title: {
          ar: "تحقق صريح لكل طلب بهوية وجهاز وسياق",
          en: "Explicit verification per request: identity, device, context",
        },
        paragraphs: {
          ar: [
            "قرار وصول يجمع هوية قوية MFA، جهازًا مدارًا سليمًا، سياق موقع وزمن وسلوك، وحساسية هدف. مسؤول من جهاز شخصي غريب ليلًا لبيانات سرية يرفض أو يصعّد تحققًا، وموظف من جهاز شركة لخدمة عادية يمر بسلاسة. أمن بلا إعاقة عمياء ولا ثقة عمياء.",
            "جلسات قصيرة وصلاحية هدف محدد ومراقبة سلوك أثناء جلسة: انحراف مفاجئ يقطع أو يصعّد تحققًا. ثقة تمنح مرة عند دخول وتدوم يومًا كاملًا بصلاحيات واسعة نقيض نموذج ثقة معدومة.",
          ],
          en: [
            "An access decision combines strong MFA identity, a healthy managed device, location/time/behavior context, and target sensitivity. An admin from a strange personal device at night to confidential data is refused or stepped up; an employee from a company device to an ordinary service passes smoothly. Security without blind obstruction or blind trust.",
            "Short sessions, target-specific rights, and in-session behavior monitoring: sudden deviation cuts or steps up verification. Trust granted once at sign-in lasting all day with broad rights is the opposite of zero trust.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قرار وصول صفر ثقة بهوية/جهاز/سياق\ndef decide(user, device_managed, mfa, target_sensitive, hour):\n    if not mfa:\n        return "DENY: MFA required"\n    if target_sensitive and not device_managed:\n        return "DENY: managed device required"\n    if target_sensitive and not (6 <= hour <= 22):\n        return "STEP-UP: unusual hour, extra verification"\n    return "ALLOW: least-privilege session, logged"\n\nprint(decide("sara", False, True, True, 2))\nprint(decide("sara", True, True, True, 10))',
          explanation: {
            ar: "قرار وصول بسياق لا بموقع شبكة وحده.",
            en: "Access decision by context, not network location alone.",
          },
          expectedOutput:
            "DENY: managed device required\nALLOW: least-privilege session, logged",
        },
        table: {
          title: {
            ar: "قرار: أي تحقق لأي وصول؟",
            en: "Decision: which verification for which access?",
          },
          headers: {
            ar: ["الوصول", "تحقق مطلوب", "جلسة"],
            en: ["Access", "Required verification", "Session"],
          },
          rows: [
            {
              cellsAr: [
                "خدمة داخلية عادية",
                "SSO وMFA وجهاز معروف",
                "قصيرة مسجلة بصلاحية هدف",
              ],
              cellsEn: [
                "Ordinary internal service",
                "SSO, MFA, known device",
                "Short, logged, target-scoped",
              ],
            },
            {
              cellsAr: [
                "بيانات سرية أو إدارة سحابة",
                "MFA مقاومة تصيد وجهاز مدار وسياق طبيعي",
                "دقائق بموافقة عند حساسية قصوى",
              ],
              cellsEn: [
                "Confidential data or cloud admin",
                "Phishing-resistant MFA, managed device, normal context",
                "Minutes, approval at extreme sensitivity",
              ],
            },
            {
              cellsAr: [
                "شريك خارجي لخدمة واحدة",
                "هوية اتحاد وجهاز وسياق وهدف وحيد",
                "مؤقتة منتهية بمراجعة دورية",
              ],
              cellsEn: [
                "External partner to one service",
                "Federated identity, device, context, single target",
                "Temporary, expiring, periodically reviewed",
              ],
            },
            {
              cellsAr: [
                "جهاز شخصي غريب ليلًا لحساس",
                "رفض أو تصعيد تحقق وموافقة",
                "لا جلسة حتى يثبت سياق مشروع",
              ],
              cellsEn: [
                "Strange personal device at night to sensitive",
                "Refuse or step-up verification and approval",
                "No session until legitimate context proven",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: داخل شبكة لا يعني موثوقًا",
            en: "Note: inside the network does not mean trusted",
          },
          body: {
            ar: "جهاز مصاب داخل شبكة أو هوية مسروقة يمر محيطًا تقليديًا؛ تحقق لكل طلب يوقفه.",
            en: "An infected in-network device or stolen identity passes a traditional perimeter; per-request verification stops it.",
          },
        },
      },
      {
        title: {
          ar: "وصول تطبيق محدد بدل VPN واسع",
          en: "Per-application access instead of broad VPN",
        },
        paragraphs: {
          ar: [
            "انشر وصولًا تطبيقًا تطبيقًا بدءًا بحساس: بوابة ZTNA وهوية وجهاز وجلسة مسجلة وسياسة هدف. VPN يضيق تدريجيًا لاستثناءات موثقة منتهية حتى يختفي سطح شبكة داخلية مكشوفة لمسح وحركة جانبية.",
            "خدمات داخلية غير مكشوفة إنترنت أصلًا تصل عبر موصلات صادرة (Connectors) من داخلها لبوابة، فلا منافذ واردة مفتوحة. تطبيق بلا عنوان عام ووصول بهوية فقط سطح هجوم أصغر جذريًا.",
          ],
          en: [
            "Roll out access application by application starting sensitive: ZTNA gateway, identity, device, logged session, target policy. VPN narrows gradually to documented expiring exceptions until exposed internal-network surface for scanning and lateral movement disappears.",
            "Internal services never internet-exposed connect via outbound connectors from inside to the gateway, so no inbound ports open. An app with no public address and identity-only access is a radically smaller attack surface.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# رسم مقارنة نموذج وصول\ncat <<'EOF'\nBroad VPN: device -> whole internal network visible\nZTNA: identity+device+context -> one app, logged session\nSensitive app: managed device + MFA + business hours\nLegacy exception: documented, narrow, expiring\nEOF",
          explanation: {
            ar: "وصول تطبيق محدد يلغي رؤية شبكة داخلية واسعة.",
            en: "Per-application access eliminates wide internal-network visibility.",
          },
          expectedOutput:
            "ZTNA: identity+device+context -> one app, logged session",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بتطبيق حساس واحد ناجح",
            en: "Tip: start with one successful sensitive application",
          },
          body: {
            ar: "نجاح تجربة مستخدم وأمن معًا يقنع فرقًا أكثر من مشروع تحول شامل متعثر.",
            en: "A combined user-experience and security success convinces teams more than a stumbling total-transformation project.",
          },
        },
      },
      {
        title: {
          ar: "حوكمة تعدد سحابات وSaaS ظل",
          en: "Governing multi-cloud and shadow SaaS",
        },
        paragraphs: {
          ar: [
            "هوية مركزية ومعايير مكافئة ووضعية وكشف وسجلات مجمعة عبر سحابات، مع احترام فروق أدوات كل مزوّد. لوحة مخاطر واحدة تجيب أين بيانات سرية وأي مسارات هجوم مفتوحة عبر كل سحابة وSaaS.",
            "اكتشاف SaaS ظل من دخول هوية وDNS ومصروفات واستبيان فرق، وتصنيف خطر بياناته، وبديل معتمد سهل وترحيل وحظر تدريجي عالي خطر. قياس ظل مكتشف ومعالج لا عقاب مستخدمين أخفوه خوفًا.",
          ],
          en: [
            "Central identity, equivalent standards, and aggregated posture/detection/logs across clouds, respecting each provider's tool differences. One risk board answers where confidential data lives and which attack paths are open across every cloud and SaaS.",
            "Discover shadow SaaS from identity sign-ins, DNS, expenses, and team surveys; classify its data risk; provide an easy approved alternative, migrate, and gradually block high risk. Measure discovered and treated shadow, not punish users who hid it from fear.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فرز اكتشاف SaaS ظل\napps = [\n    ("file-share-unknown", "confidential", False),\n    ("approved-drive", "confidential", True),\n    ("chat-free-tier", "internal", False),\n]\nfor name, data, approved in apps:\n    action = "keep" if approved else (\n        "migrate+block" if data == "confidential"\n        else "review+alternative")\n    print(name, data, "->", action)',
          explanation: {
            ar: "فرز SaaS ظل بحساسية بيانات وبديل معتمد.",
            en: "Shadow SaaS triage by data sensitivity and approved alternative.",
          },
          expectedOutput: "file-share-unknown confidential -> migrate+block\napproved-drive confidential -> keep\nchat-free-tier internal -> review+alternative",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حظر ظل بلا بديل سهل يعمّق خفاءه",
            en: "Warning: blocking shadow without an easy alternative deepens hiding",
          },
          body: {
            ar: "اجعل معتمدًا أسهل من ظل وشارك فرقًا اختيار بديل قبل حظر.",
            en: "Make approved easier than shadow and involve teams in choosing alternatives before blocking.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: VPN واسع يمنح شبكة كاملة لهوية واحدة",
          en: "Mistake: broad VPN granting a whole network to one identity",
        },
        body: {
          ar: "جهاز مصاب أو هوية مسروقة ترى وتمسح وتتحرك جانبيًا؛ وصول تطبيق محدد بجلسة مسجلة.",
          en: "An infected device or stolen identity sees, scans, and moves laterally; per-application logged access.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شراء منتج ثقة معدومة بلا هوية وسياسات",
          en: "Mistake: buying a zero-trust product without identity and policies",
        },
        body: {
          ar: "منتج بلا هوية مركزية وتصنيف بيانات وسياسات سياق بوابة جديدة بثقة قديمة.",
          en: "A product without central identity, data classification, and context policies is a new gate with old trust.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حظر SaaS ظل بلا بديل معتمد سهل",
          en: "Mistake: blocking shadow SaaS without an easy approved alternative",
        },
        body: {
          ar: "استخدام يختفي أعمق ببيانات أخطر؛ بديل سهل وترحيل وحظر تدريجي عالي خطر.",
          en: "Use hides deeper with more dangerous data; easy alternative, migration, gradual high-risk blocking.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انتقال من VPN إلى ZTNA",
          en: "Exercise: VPN to ZTNA migration",
        },
        prompt: {
          ar: "شركة VPN واسع وثلاثة تطبيقات داخلية أحدها بيانات سرية. صمّم انتقالًا مرحليًا بسياسات وصول واستثناءات منتهية.",
          en: "A company with broad VPN and three internal apps, one confidential. Design a phased migration with access policies and expiring exceptions.",
        },
        requirements: {
          ar: [
            "تطبيق حساس أولًا بشروط أشد.",
            "قياس تجربة مستخدم وأمن قبل تعميم.",
          ],
          en: [
            "Sensitive app first with stricter conditions.",
            "Measuring user experience and security before generalizing.",
          ],
        },
        hint: {
          ar: "نجاح تطبيق حساس واحد يقنع أكثر من تحول شامل متعثر.",
          en: "One sensitive-app success convinces more than a stumbling total transformation.",
        },
        solution: {
          language: "bash",
          code: "cat > ztna-plan.txt <<'EOF'\nPhase 1: confidential app via ZTNA (managed+MFA+hours)\nPhase 2: remaining internal apps, per-app policies\nPhase 3: VPN narrowed to documented expiring exceptions\nMeasure: login success, support tickets, lateral-scan surface\nEOF\ncat ztna-plan.txt",
          explanation: {
            ar: "انتقال مرحلي بسياسات هدف واستثناءات منتهية.",
            en: "Phased migration with target policies and expiring exceptions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكتشاف ومعالجة SaaS ظل",
          en: "Exercise: discover and treat shadow SaaS",
        },
        prompt: {
          ar: "اكتشفت مشاركة ملفات مجهولة ببيانات سرية ودردشة مجانية داخلية. صمّم اكتشافًا وبدائل وترحيلًا وحظرًا تدريجيًا.",
          en: "You discovered unknown file sharing with confidential data and free internal chat. Design discovery, alternatives, migration, and gradual blocking.",
        },
        requirements: {
          ar: [
            "مصادر اكتشاف متعددة وتصنيف خطر بيانات.",
            "بديل معتمد سهل قبل حظر عالي خطر.",
          ],
          en: [
            "Multiple discovery sources and data-risk classification.",
            "Easy approved alternative before high-risk blocking.",
          ],
        },
        hint: {
          ar: "اسأل فرقًا لماذا اختارت ظلًا؛ سببها يصمم بديلًا ينجح.",
          en: "Ask teams why they chose shadow; their reason designs a succeeding alternative.",
        },
        solution: {
          language: "python",
          code: 'plan = [\n    ("discover", "IdP sign-ins + DNS + expenses + survey"),\n    ("classify", "data sensitivity per shadow app"),\n    ("alternative", "approved drive/chat, easy migration"),\n    ("migrate", "move confidential data, verify deletion"),\n    ("block", "gradual high-risk block, measure recurrence"),\n]\nfor stage, action in plan:\n    print(stage, "->", action)',
          explanation: {
            ar: "معالجة ظل ببديل سهل قبل حظر تدريجي.",
            en: "Shadow treatment with an easy alternative before gradual blocking.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ثقة معدومة تحقق صريح لكل طلب بهوية وجهاز وسياق لا موقع.",
      "وصول تطبيق محدد ZTNA يستبدل VPN واسعًا وحركة جانبية مفتوحة.",
      "تعدد سحابات بهوية مركزية ومعايير مكافئة ووضعية مجمعة.",
      "SaaS ظل يكتشف ويعالج ببديل سهل وترحيل وحظر تدريجي.",
      "نضج ثقة معدومة مراحل مقاسة لا منتج سحري واحد.",
    ],
    takeawaysEn: [
      "Zero trust explicitly verifies every request by identity, device, and context—not location.",
      "Per-application ZTNA replaces broad VPN and open lateral movement.",
      "Multi-cloud with central identity, equivalent standards, and aggregated posture.",
      "Shadow SaaS is discovered and treated with easy alternatives, migration, and gradual blocking.",
      "Zero-trust maturity is measured stages, not one magic product.",
    ],
    glossary: [
      {
        term: "الثقة المعدومة (Zero Trust)",
        definition: {
          ar: "نموذج تحقق صريح لكل طلب وأقل امتياز وافتراض اختراق.",
          en: "A model of explicit per-request verification, least privilege, and assume breach.",
        },
      },
      {
        term: "الوصول الشبكي بلا ثقة (ZTNA)",
        definition: {
          ar: "وصول تطبيق محدد بهوية وجهاز وسياق بدل شبكة واسعة.",
          en: "Per-application access by identity, device, and context instead of a wide network.",
        },
      },
      {
        term: "تطبيقات الظل (Shadow IT)",
        definition: {
          ar: "خدمات غير معتمدة تحمل بيانات شركة بلا حوكمة أمن وخصوصية.",
          en: "Unapproved services carrying company data without security and privacy governance.",
        },
      },
      {
        term: "افتراض الاختراق (Assume Breach)",
        definition: {
          ar: "تصميم تقسيم ومراقبة وحد ضرر كأن مهاجمًا داخل أصلًا.",
          en: "Designing segmentation, monitoring, and damage limits as if an attacker is already inside.",
        },
      },
      {
        term: "التحقق المتصاعد (Step-Up Verification)",
        definition: {
          ar: "طلب إثبات إضافي عند سياق شاذ أو هدف حساس.",
          en: "Requiring extra proof on anomalous context or sensitive targets.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# رسم مقارنة نموذج وصول\ncat <<'EOF'\nBroad VPN: device -> whole internal network visible\nZTNA: identity+device+context -> one app, logged session\nSensitive app: managed device + MFA + business hours\nLegacy exception: documented, narrow, expiring\nEOF",
    quiz: [
      {
        questionAr:
          "هوية صحيحة من جهاز شخصي غريب ليلًا تطلب بيانات سرية داخل VPN شركة. قرار ثقة معدومة؟",
        questionEn:
          "A correct identity from a strange personal device at night requests confidential data inside the corporate VPN. Zero-trust decision?",
        optionsAr: [
          "سماح لأنها داخل VPN",
          "سماح لأن كلمة مرور صحيحة",
          "رفض أو تصعيد تحقق وموافقة؛ موقع شبكة وهوية وحدهما لا يكفيان بسياق شاذ وهدف حساس",
          "سماح بلا سجل ليلًا",
        ],
        optionsEn: [
          "Allow because inside the VPN",
          "Allow because the password is correct",
          "Refuse or step up verification and approval; network location and identity alone are insufficient with anomalous context and a sensitive target",
          "Allow without logging at night",
        ],
        answer: 2,
        explanationAr: "تحقق صريح بهوية وجهاز وسياق وهدف لكل طلب.",
        explanationEn:
          "Explicit verification by identity, device, context, and target per request.",
      },
      {
        questionAr:
          "VPN واسع يمنح جهاز موظف رؤية شبكة داخلية كاملة. بديل ثقة معدومة؟",
        questionEn:
          "Broad VPN grants an employee device visibility of the whole internal network. Zero-trust alternative?",
        optionsAr: [
          "VPN أسرع بصلاحيات أوسع",
          "كلمة مرور VPN أطول فقط",
          "إخفاء أسماء خوادم داخلية",
          "وصول تطبيق محدد ZTNA بهوية وجهاز وسياق وجلسة مسجلة بلا شبكة مكشوفة",
        ],
        optionsEn: [
          "Faster VPN with broader rights",
          "Only a longer VPN password",
          "Hiding internal server names",
          "Per-application ZTNA access by identity, device, and context with a logged session and no exposed network",
        ],
        answer: 3,
        explanationAr: "تطبيق واحد بجلسة ضيقة يلغي مسحًا وحركة جانبية واسعة.",
        explanationEn:
          "One application in a narrow session eliminates wide scanning and lateral movement.",
      },
      {
        questionAr:
          "فريق يستخدم مشاركة ملفات مجهولة لبيانات سرية لأن معتمدة بطيئة. معالجة ناضجة؟",
        questionEn:
          "A team uses unknown file sharing for confidential data because the approved tool is slow. Mature treatment?",
        optionsAr: [
          "بديل معتمد سهل وترحيل بيانات وحظر تدريجي عالي خطر وقياس تكرار، لا حظر فجائي أعمى",
          "عقاب فريق وإبقاء بديل بطيء",
          "تجاهل لأنها إنتاجية",
          "حظر كل مشاركة ملفات شركة",
        ],
        optionsEn: [
          "Easy approved alternative, data migration, gradual high-risk blocking, and recurrence measurement—not blind sudden blocking",
          "Punish the team and keep the slow alternative",
          "Ignore because it is productive",
          "Block all company file sharing",
        ],
        answer: 0,
        explanationAr: "آمن أسهل من ظل يعالج سببًا لا عرضًا فقط.",
        explanationEn:
          "Safe easier than shadow treats the cause, not only the symptom.",
      },
      {
        questionAr:
          "شراء منتج ZTNA بلا هوية مركزية وتصنيف بيانات وسياسات سياق. الحكم؟",
        questionEn:
          "Buying a ZTNA product without central identity, data classification, and context policies. Verdict?",
        optionsAr: [
          "ثقة معدومة كاملة بالشراء",
          "بوابة جديدة بثقة قديمة؛ ثقة معدومة نموذج هوية وسياسات وقياس لا منتج سحري",
          "يكفي اسم منتج حديث",
          "يلغي حاجة MFA",
        ],
        optionsEn: [
          "Complete zero trust by purchase",
          "A new gate with old trust; zero trust is an identity, policy, and measurement model, not a magic product",
          "A modern product name suffices",
          "It removes the need for MFA",
        ],
        answer: 1,
        explanationAr: "نضج مراحل مقاسة بهوية وسياسات وبيانات لا صندوق واحد.",
        explanationEn:
          "Maturity is measured stages of identity, policies, and data—not one box.",
      },
    ],
  },
  {
    slug: "cloud-secure-architecture-review",
    titleAr:
      "مراجعة معمارية سحابية آمنة (Secure Architecture Review): تصميم يصمد قبل أن يبنى",
    titleEn:
      "Secure cloud architecture review: a design that withstands before it is built",
    summaryAr:
      "أرخص ثغرة هي التي تمنع في رسم معماري. درس مراجعة معمارية سحابية آمنة: نمذجة تهديدات لعبء عمل، ركيزة أمن معمارية جيدة التصميم (Well-Architected Security Pillar)، حدود ثقة ومسارات بيانات وهوية، قرارات مقايضة موثقة، واختبار اختراق مصرح ومراجعة دورية قبل إطلاق كبير وبعده.",
    summaryEn:
      "The cheapest flaw is the one prevented in an architecture diagram. This lesson covers secure cloud architecture review: workload threat modeling, the Well-Architected security pillar, trust boundaries and data/identity paths, documented trade-off decisions, and authorized penetration testing with periodic review before and after major launches.",
    duration: "70 دقيقة",
    source:
      "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html",
    prerequisitesAr: [
      "كل دروس كورس سابقة تجتمع مراجعة تصميم واحدة متكاملة.",
      "أخلاقية: اختبار اختراق بنطاق مكتوب مصرح فقط على أنظمتك.",
    ],
    prerequisitesEn: [
      "All previous course lessons converge into one integrated design review.",
      "Ethics: penetration testing only with written authorized scope on your systems.",
    ],
    objectivesAr: [
      "رسم معمارية عبء عمل بحدود ثقة ومسارات هوية وبيانات وشبكة.",
      "نمذجة تهديدات معمارية وترتيب مخاطر باحتمال وأثر وضوابط.",
      "مراجعة تصميم بركيزة أمن معمارية جيدة وأسئلة هوية وكشف وحماية واستجابة.",
      "توثيق قرارات مقايضة معمارية بمخاطر مقبولة ومالكين ومواعيد مراجعة.",
      "تخطيط اختبار اختراق مصرح ومراجعة دورية بعد إطلاق وتغيير كبير.",
    ],
    objectivesEn: [
      "Diagram a workload architecture with trust boundaries and identity/data/network paths.",
      "Threat-model the architecture and rank risks by likelihood, impact, and controls.",
      "Review design via the Well-Architected security pillar: identity, detection, protection, response questions.",
      "Document architecture trade-off decisions with accepted risks, owners, and review dates.",
      "Plan authorized penetration testing and periodic review after launch and major change.",
    ],
    explanationAr: [
      "مراجعة معمارية تبدأ رسمًا صادقًا: مستخدمون وهويات وخدمات وبيانات وشبكات وشركاء وسجلات، وأسهم تسمي بروتوكولًا وبيانات وهوية كل عبور. حدود ثقة (Trust Boundaries) حيث تعبر بيانات من سيطرة لأخرى هي أماكن أسئلة أمن حاسمة. رسم يخفي اعتمادًا خارجيًا أو مسار إدارة قديم يراجع عالمًا خياليًا آمنًا.",
      "نمذجة تهديدات معمارية تسأل لكل عبور ومكون: انتحال وعبث وإنكار وتسريب وحجب وتصعيد (STRIDE)، مع سيناريوهات سحابية خاصة: هوية مسرّبة، تخزين عام، مسار هجوم لبيانات سرية، فدية نسخ، إغراق كلفة. مخاطر مرتبة باحتمال وأثر وتعرض تقود ضوابط تصميم قبل كود وبنية يصعب تغييرهما.",
      "ركيزة أمن معمارية جيدة التصميم (Well-Architected Security Pillar) في AWS ونظائر Azure وGoogle Cloud تراجع مجالات: أساسيات حسابات وحوكمة، إدارة هوية ووصول، كشف، حماية بنية، حماية بيانات، استجابة حوادث، أمن تطبيقات. أسئلة مراجعة دورية بأدلة وضعية وسجلات وفحوص تحول إطارًا لخطة تحسين مقاسة لا شهادة حضور اجتماع.",
      "قرارات مقايضة معمارية توثق: نشط-نشط غالٍ مقابل توقف مقبول، تشفير بمفاتيح عميل مقابل تعقيد تشغيل، منطقة واحدة لإقامة بيانات مقابل مرونة جغرافية. قرار بلا مخاطرة مقبولة ومالك وموعد مراجعة يتحول افتراضًا منسيًا. واختبار اختراق مصرح بعد بناء يختبر واقعًا لا رسمًا، بنطاق وقواعد اشتباك وحفظ بيانات صارمة.",
    ],
    explanationEn: [
      "Architecture review starts with an honest diagram: users, identities, services, data, networks, partners, and logs, with arrows naming protocol, data, and identity per crossing. Trust boundaries where data crosses control zones are where decisive security questions live. A diagram hiding an external dependency or old management path reviews an imaginary safe world.",
      "Architectural threat modeling asks per crossing and component: spoofing, tampering, repudiation, disclosure, denial, elevation (STRIDE), plus cloud-specific scenarios: leaked identity, public storage, attack path to confidential data, backup ransomware, cost flooding. Risks ranked by likelihood, impact, and exposure drive design controls before code and infrastructure harden against change.",
      "The Well-Architected security pillar in AWS and Azure/Google Cloud counterparts reviews domains: account foundations and governance, identity and access management, detection, infrastructure protection, data protection, incident response, application security. Periodic review questions with posture, log, and scan evidence turn a framework into a measured improvement plan, not a meeting-attendance certificate.",
      "Architecture trade-off decisions are documented: expensive active-active versus accepted downtime, customer-key encryption versus operational complexity, single region for data residency versus geographic resilience. A decision without accepted risk, owner, and review date becomes a forgotten assumption. Authorized penetration testing after building tests reality, not the diagram, under strict scope, rules of engagement, and data protection.",
    ],
    sections: [
      {
        title: {
          ar: "رسم صادق وحدود ثقة ومسارات",
          en: "Honest diagram, trust boundaries, and paths",
        },
        paragraphs: {
          ar: [
            "ارسم كل هوية بشرية وخدمية، كل مخزن بيانات بتصنيفه، كل عبور شبكة وشركاء وخدمات SaaS وسجلات ونسخ. سهم بلا هوية وبيانات وبروتوكول سؤال مفتوح لا تفصيل مؤجل.",
            "علّم حدود ثقة وراجع كل عبور: مصادقة وتفويض وتشفير وتحقق مدخلات وسجل. مسار إدارة ونسخ احتياطي وشركاء مسارات حقيقية لا خطوط جانبية تجميلية في رسم.",
          ],
          en: [
            "Draw every human and service identity, every data store with classification, every network crossing, partners, SaaS services, logs, and backups. An arrow without identity, data, and protocol is an open question, not a deferred detail.",
            "Mark trust boundaries and review each crossing: authentication, authorization, encryption, input validation, and logging. Management, backup, and partner paths are real paths, not decorative side lines in a diagram.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة مخطط مراجعة معمارية\ncat <<'EOF'\nIdentities: human, service, partner, break-glass\nData stores: classification, residency, encryption, backups\nCrossings: protocol, identity, data, validation, log\nBoundaries: internet, account, VPC, partner, SaaS\nHidden paths: management, backup, analytics, test copies\nEOF",
          explanation: {
            ar: "قائمة رسم معماري صادق بحدود ثقة ومسارات خفية.",
            en: "An honest architecture diagram checklist with trust boundaries and hidden paths.",
          },
          expectedOutput: "Boundaries: internet, account, VPC, partner, SaaS",
        },
        table: {
          title: {
            ar: "قرار: أسئلة مراجعة معمارية حاسمة",
            en: "Decision: decisive architecture review questions",
          },
          headers: {
            ar: ["المجال", "سؤال حاسم", "دليل مقبول"],
            en: ["Domain", "Decisive question", "Acceptable evidence"],
          },
          rows: [
            {
              cellsAr: [
                "هوية ووصول",
                "أي هوية تصل بيانات سرية ولماذا؟",
                "مراجعة صلاحيات ومسارات هجوم مغلقة",
              ],
              cellsEn: [
                "Identity and access",
                "Which identity reaches confidential data and why?",
                "Permission review, closed attack paths",
              ],
            },
            {
              cellsAr: [
                "كشف واستجابة",
                "كم دقيقة حتى نعرف ونحتوي اختراقًا؟",
                "محاكاة كشف وتمرين استجابة مقاسان",
              ],
              cellsEn: [
                "Detection and response",
                "How many minutes until we know and contain?",
                "Measured detection simulation and response drill",
              ],
            },
            {
              cellsAr: [
                "حماية بيانات",
                "أين كل نسخة بيانات سرية وبأي تشفير وإقامة؟",
                "جرد وتصنيف ووضعية وحواجز مناطق",
              ],
              cellsEn: [
                "Data protection",
                "Where is every confidential copy, with what encryption/residency?",
                "Inventory, classification, posture, region guardrails",
              ],
            },
            {
              cellsAr: [
                "مرونة وكلفة",
                "ما يسقط خدمة أو يفجر فاتورة وحده؟",
                "خريطة نقاط فشل وحصص وتنبيه شذوذ",
              ],
              cellsEn: [
                "Resilience and cost",
                "What alone drops service or explodes the bill?",
                "Failure-point map, quotas, anomaly alerts",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: رسم بلا مسارات إدارة ونسخ ناقص خطر",
            en: "Note: a diagram without management and backup paths is dangerously incomplete",
          },
          body: {
            ar: "مهاجم يستخدم مسارات لم ترسمها؛ ارسم ما يعمل فعلًا لا ما تتمنى.",
            en: "An attacker uses paths you did not draw; diagram what actually runs, not what you wish.",
          },
        },
      },
      {
        title: {
          ar: "نمذجة تهديدات وأسئلة ركيزة أمن",
          en: "Threat modeling and security-pillar questions",
        },
        paragraphs: {
          ar: [
            "لكل مكون وعبور أسئلة STRIDE وسيناريوهات سحابية، ومخاطر مرتبة بتعرض وحساسية بيانات واحتمال. أعلى مخاطر تتحول ضوابط تصميم بمالكين قبل بناء، لا ملاحظات مراجعة تنسى بعد اجتماع.",
            "أسئلة ركيزة أمن بأدلة: هوية أقل امتياز مثبتة بمراجعة صلاحيات، كشف مثبت بمحاكاة، حماية بيانات مثبتة بوضعية، استجابة مثبتة بتمرين. إجابة بلا دليل ادعاء يحتاج تحققًا.",
          ],
          en: [
            "Per component and crossing, STRIDE questions and cloud scenarios, risks ranked by exposure, data sensitivity, and likelihood. Top risks become design controls with owners before building, not review notes forgotten after the meeting.",
            "Security-pillar questions with evidence: least-privilege identity proven by permission review, detection proven by simulation, data protection proven by posture, response proven by drill. An answer without evidence is a claim needing verification.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ترتيب خطر معمارية بسيناريوهات سحابة\nrisks = [\n    ("leaked identity -> confidential data", 4, 5),\n    ("public storage by template error", 3, 5),\n    ("ransomware deletes backups", 2, 5),\n    ("cost flooding public API", 4, 3),\n]\nfor name, likelihood, impact in sorted(\n        risks, key=lambda r: -(r[1] * r[2])):\n    print(f"{likelihood*impact:2d}  {name}")',
          explanation: {
            ar: "مخاطر معمارية مرتبة تقود ضوابط تصميم قبل بناء.",
            en: "Ranked architecture risks driving design controls before building.",
          },
          expectedOutput: "20  leaked identity -> confidential data\n15  public storage by template error\n12  cost flooding public API\n10  ransomware deletes backups",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راجع معمارية قبل بناء وبعد إطلاق",
            en: "Tip: review architecture before building and after launch",
          },
          body: {
            ar: "قبل بناء يمنع عيب تصميم، وبعد إطلاق يكشف انحراف واقع عن رسم.",
            en: "Before building prevents design flaws; after launch exposes reality's drift from the diagram.",
          },
        },
      },
      {
        title: {
          ar: "قرارات مقايضة واختبار اختراق مصرح",
          en: "Trade-off decisions and authorized penetration testing",
        },
        paragraphs: {
          ar: [
            "وثّق كل مقايضة كبرى: خيارات وكلفة ومخاطرة مقبولة ومالك وموعد مراجعة ومؤشر يغير قرارًا. قرار منطقة واحدة لإقامة بيانات مثلًا يراجع عند تغير قانون أو توافر أو عميل جديد.",
            "اختبار اختراق مصرح بنطاق مكتوب وقواعد اشتباك وحماية بيانات ونافذة زمنية وفريق استجابة جاهز، بعد بناء وقبل إطلاق كبير وبعد تغيير معماري جوهري. نتائج بلا إصلاح وقياس إغلاق تقرير غالٍ لا ضابط.",
          ],
          en: [
            "Document each major trade-off: options, cost, accepted risk, owner, review date, and an indicator that would change the decision. A single-region decision for data residency, for example, is reviewed when law, availability, or a new customer changes.",
            "Authorized penetration testing with written scope, rules of engagement, data protection, a time window, and a ready response team—after building, before major launch, and after substantial architecture change. Findings without repair and closure measurement are an expensive report, not a control.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# رسم سجل قرار معمارية\ncat <<'EOF'\nDecision: single region for data residency\nOptions: multi-region active-active (rejected: residency law)\nAccepted risk: regional outage downtime, owner: platform lead\nMitigation: pilot-light DR in approved second region\nReview: 6 months or law/customer change\nEOF",
          explanation: {
            ar: "قرار مقايضة موثق بمخاطرة مقبولة ومالك وموعد مراجعة.",
            en: "A documented trade-off decision with accepted risk, owner, and review date.",
          },
          expectedOutput: "Decision: single region for data residency",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختبار اختراق بلا نطاق مكتوب تجاوز لا أمن",
            en: "Warning: penetration testing without written scope is trespass, not security",
          },
          body: {
            ar: "نطاق وقواعد اشتباك وحماية بيانات وموافقة مالك أنظمة قبل أي اختبار.",
            en: "Scope, rules of engagement, data protection, and system-owner approval before any test.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسم معماري تجميلي يخفي مسارات حقيقية",
          en: "Mistake: cosmetic architecture diagram hiding real paths",
        },
        body: {
          ar: "إدارة ونسخ وشركاء وSaaS مسارات مهاجم؛ ارسم واقعًا كاملًا بحدود ثقة.",
          en: "Management, backup, partners, and SaaS are attacker paths; diagram complete reality with trust boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة بلا أدلة ومالكين ومواعيد",
          en: "Mistake: review without evidence, owners, and dates",
        },
        body: {
          ar: "ملاحظات اجتماع تنسى؛ أسئلة بأدلة وضعية وسجلات وتمارين وقياس إغلاق.",
          en: "Meeting notes are forgotten; questions with posture/log/drill evidence and closure measurement.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مقايضات صامتة بلا مخاطرة مقبولة موثقة",
          en: "Mistake: silent trade-offs without documented accepted risk",
        },
        body: {
          ar: "افتراض منسي يصبح مفاجأة حادث؛ قرار بمالك ومراجعة ومؤشر تغيير.",
          en: "A forgotten assumption becomes an incident surprise; decision with owner, review, and change indicator.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مراجعة معمارية متجر سحابي",
          en: "Exercise: cloud store architecture review",
        },
        prompt: {
          ar: "راجع معمارية متجر: حافة ودوال وقاعدة وتخزين وشركاء دفع ونسخ. ارسم حدود ثقة وأعلى خمسة مخاطر وضوابط تصميم.",
          en: "Review a store architecture: edge, functions, database, storage, payment partners, backups. Draw trust boundaries, top five risks, and design controls.",
        },
        requirements: {
          ar: [
            "مسارات هوية وبيانات وإدارة ونسخ كلها مرسومة.",
            "مخاطر مرتبة بتعرض وحساسية واحتمال.",
          ],
          en: [
            "Identity, data, management, and backup paths all drawn.",
            "Risks ranked by exposure, sensitivity, and likelihood.",
          ],
        },
        hint: {
          ar: "شريك دفع ونسخ احتياطي حدود ثقة لا تفاصيل جانبية.",
          en: "Payment partners and backups are trust boundaries, not side details.",
        },
        solution: {
          language: "bash",
          code: "cat > arch-review.txt <<'EOF'\nBoundaries: internet->edge, app->DB, app->payment partner,\n  prod->backup account, human->admin via ZTNA\nTop risks: leaked identity to data, public storage,\n  ransomware backups, cost flooding, partner overreach\nControls: narrow roles, guardrails, locked backups,\n  rate limits, partner scoped access, detection drills\nEOF\ncat arch-review.txt",
          explanation: {
            ar: "مراجعة بحدود ثقة ومخاطر مرتبة وضوابط تصميم.",
            en: "A review with trust boundaries, ranked risks, and design controls.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار مقايضة منطقة واحدة مقابل تعدد",
          en: "Exercise: single-region versus multi-region trade-off",
        },
        prompt: {
          ar: "خدمة بيانات شخصية بقانون إقامة صارم وعميل يطلب توافرًا عاليًا. وثّق قرار مقايضة بمخاطرة ومالك ومراجعة.",
          en: "A personal-data service under strict residency law whose customer demands high availability. Document a trade-off decision with risk, owner, and review.",
        },
        requirements: {
          ar: [
            "خيارات وكلفة ومخاطرة مقبولة صريحة.",
            "مؤشر يغير قرارًا وموعد مراجعة.",
          ],
          en: [
            "Options, cost, and explicit accepted risk.",
            "An indicator changing the decision and a review date.",
          ],
        },
        hint: {
          ar: "إقامة قانونية قيد صلب؛ مرونة داخل مناطق معتمدة حل وسط يوثق.",
          en: "Legal residency is a hard constraint; resilience within approved regions is a documented middle path.",
        },
        solution: {
          language: "python",
          code: 'decision = {\n    "choice": "two approved regions, warm standby",\n    "rejected": "global active-active (residency law)",\n    "accepted_risk": "higher cost, RTO 30 min",\n    "owner": "platform lead",\n    "review": "6 months or law/customer change",\n}\nfor k, v in decision.items():\n    print(k, "->", v)',
          explanation: {
            ar: "قرار موثق يوازن قانونًا وتوافرًا وكلفة بمالك ومراجعة.",
            en: "A documented decision balancing law, availability, and cost with owner and review.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رسم صادق بحدود ثقة ومسارات هوية وبيانات وإدارة ونسخ أساس مراجعة.",
      "نمذجة تهديدات سحابية ترتب مخاطر وتقود ضوابط قبل بناء.",
      "ركيزة أمن بأسئلة وأدلة وضعية وسجلات وتمارين لا ادعاءات اجتماع.",
      "مقايضات موثقة بمخاطرة مقبولة ومالك وموعد مراجعة ومؤشر تغيير.",
      "اختبار اختراق مصرح ومراجعة دورية يختبران واقعًا لا رسمًا.",
    ],
    takeawaysEn: [
      "An honest diagram with trust boundaries and identity/data/management/backup paths underpins review.",
      "Cloud threat modeling ranks risks and drives controls before building.",
      "Security pillar with questions and posture/log/drill evidence, not meeting claims.",
      "Documented trade-offs with accepted risk, owner, review date, and change indicator.",
      "Authorized penetration testing and periodic review test reality, not the diagram.",
    ],
    glossary: [
      {
        term: "مراجعة معمارية (Architecture Review)",
        definition: {
          ar: "فحص تصميم بحدود ثقة ومخاطر وضوابط وأدلة قبل بناء وبعده.",
          en: "Examining design via trust boundaries, risks, controls, and evidence before and after building.",
        },
      },
      {
        term: "ركيزة الأمن (Security Pillar)",
        definition: {
          ar: "مجالات معمارية جيدة: هوية وكشف وحماية بيانات واستجابة.",
          en: "Well-Architected domains: identity, detection, data protection, and response.",
        },
      },
      {
        term: "سجل قرار معماري (Architecture Decision Record)",
        definition: {
          ar: "توثيق خيار ومقايضة ومخاطرة مقبولة ومالك ومراجعة.",
          en: "Documenting a choice, trade-off, accepted risk, owner, and review.",
        },
      },
      {
        term: "اختبار اختراق مصرح (Authorized Penetration Testing)",
        definition: {
          ar: "محاكاة هجوم خبيرة بنطاق مكتوب وقواعد اشتباك وحماية بيانات.",
          en: "Expert attack simulation with written scope, rules of engagement, and data protection.",
        },
      },
      {
        term: "حد الثقة المعماري (Architectural Trust Boundary)",
        definition: {
          ar: "عبور بيانات بين مناطق سيطرة يستوجب تحققًا وحماية وسجلًا.",
          en: "Data crossing control zones requiring verification, protection, and logging.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ترتيب خطر معمارية بسيناريوهات سحابة\nrisks = [\n    ("leaked identity -> confidential data", 4, 5),\n    ("public storage by template error", 3, 5),\n    ("ransomware deletes backups", 2, 5),\n    ("cost flooding public API", 4, 3),\n]\nfor name, likelihood, impact in sorted(\n        risks, key=lambda r: -(r[1] * r[2])):\n    print(f"{likelihood*impact:2d}  {name}")',
    quiz: [
      {
        questionAr:
          "رسم معماري يعرض حافة وتطبيقًا وقاعدة فقط بلا إدارة ونسخ وشركاء. خلل مراجعة؟",
        questionEn:
          "An architecture diagram shows only edge, app, and database—no management, backups, or partners. Review flaw?",
        optionsAr: [
          "رسم ممتاز لبساطته",
          "مسارات خفية لا تهم أمنيًا",
          "شركاء خارج مراجعة دائمًا",
          "رسم تجميلي يخفي مسارات مهاجم حقيقية وحدود ثقة؛ ارسم واقعًا كاملًا",
        ],
        optionsEn: [
          "Excellent diagram for its simplicity",
          "Hidden paths do not matter for security",
          "Partners are always outside review",
          "A cosmetic diagram hiding real attacker paths and trust boundaries; diagram complete reality",
        ],
        answer: 3,
        explanationAr:
          "مهاجم يستخدم مسارات لم ترسمها؛ حدود ثقة شاملة أساس مراجعة.",
        explanationEn:
          "An attacker uses paths you did not draw; comprehensive trust boundaries underpin review.",
      },
      {
        questionAr:
          "سؤال مراجعة: «كم دقيقة حتى نعرف ونحتوي اختراقًا؟» دليل مقبول؟",
        questionEn:
          "Review question: 'How many minutes until we know and contain a breach?' Acceptable evidence?",
        optionsAr: [
          "محاكاة كشف وتمرين استجابة مقاسان بأرقام، لا ادعاء اجتماع",
          "ثقة فريق بنفسه",
          "شراء أداة كشف حديثة",
          "لوحة خضراء بلا تمارين",
        ],
        optionsEn: [
          "Measured detection simulation and response drill with numbers, not a meeting claim",
          "Team confidence in itself",
          "Buying a modern detection tool",
          "A green board without drills",
        ],
        answer: 0,
        explanationAr: "ركيزة أمن بأدلة وضعية وسجلات وتمارين لا ادعاءات.",
        explanationEn:
          "Security pillar with posture, log, and drill evidence—not claims.",
      },
      {
        questionAr:
          "قرار منطقة واحدة لإقامة بيانات بلا مالك وموعد مراجعة ومخاطرة مقبولة. المشكلة؟",
        questionEn:
          "A single-region decision for data residency without owner, review date, or accepted risk. The problem?",
        optionsAr: [
          "لا مشكلة ما دام قانونيًا اليوم",
          "مقايضة صامتة تصبح افتراضًا منسيًا؛ وثّق خيارات وكلفة ومخاطرة ومالكًا ومؤشر تغيير",
          "قرارات معمارية لا تراجع",
          "مالك غير لازم لقرارات كبرى",
        ],
        optionsEn: [
          "No problem while legal today",
          "A silent trade-off becoming a forgotten assumption; document options, cost, risk, owner, and change indicator",
          "Architecture decisions are never reviewed",
          "Owners are unnecessary for major decisions",
        ],
        answer: 1,
        explanationAr:
          "مقايضة موثقة بمراجعة تحمي من مفاجأة قانون وتوافر وعميل.",
        explanationEn:
          "A documented reviewed trade-off protects against law, availability, and customer surprises.",
      },
      {
        questionAr:
          "اختبار اختراق على أنظمة شريك بلا نطاق مكتوب بدعوى تحسين أمن. الحكم؟",
        questionEn:
          "Penetration testing on a partner's systems without written scope claiming security improvement. Verdict?",
        optionsAr: [
          "مقبول بنية حسنة",
          "مقبول إن لم تحذف بيانات",
          "تجاوز مرفوض؛ نطاق وقواعد اشتباك وحماية بيانات وموافقة مالك قبل أي اختبار",
          "مقبول ليلًا فقط",
        ],
        optionsEn: [
          "Acceptable with good intent",
          "Acceptable if no data is deleted",
          "Refused trespass; scope, rules of engagement, data protection, and owner approval before any test",
          "Acceptable only at night",
        ],
        answer: 2,
        explanationAr: "اختبار مصرح يختبر واقعًا بأخلاقية وقانونية صارمة.",
        explanationEn:
          "Authorized testing examines reality under strict ethics and legality.",
      },
    ],
  },
  {
    slug: "cloud-security-capstone-landing-zone",
    titleAr:
      "مشروع ختامي: منطقة هبوط سحابية آمنة وتدقيق شامل (Capstone: Secure Landing Zone Audit)",
    titleEn: "Capstone: secure cloud landing zone and comprehensive audit",
    summaryAr:
      "مشروع ختامي يجمع كورس أمن الحوسبة السحابية كاملًا: تصميم وبناء أو محاكاة موثقة لمنطقة هبوط آمنة متعددة الحسابات بهوية وشبكة وبيانات وأسرار وسجلات ووضعية وكشف واستجابة وامتثال، ثم تدقيقها بمسارات هجوم وتمارين كشف واستعادة، وتقديمها بروبرك تقييم 100 نقطة وشهادة إتمام عند اجتياز بوابات الوحدات والامتحان النهائي.",
    summaryEn:
      "A capstone integrating the whole Cloud Security course: design and build—or documented simulation—of a secure multi-account landing zone with identity, network, data, secrets, logs, posture, detection, response, and compliance; then audit it via attack paths and detection/recovery drills, presenting it under a 100-point rubric with a completion certificate on passing unit gates and the final exam.",
    duration: "240 دقيقة",
    source:
      "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html",
    prerequisitesAr: [
      "كل وحدات الكورس: أساسيات وهوية وبيانات، منصات وDevSecOps، تشغيل وحوكمة وثقة معدومة ومراجعة معمارية.",
      "أخلاقية صارمة: حساباتك ومختبرك فقط؛ لا بيانات عملاء حقيقية في مشروع تعليمي، وكلفة مضبوطة بحدود وتنبيهات وإطفاء.",
    ],
    prerequisitesEn: [
      "All course units: foundations/identity/data, platforms/DevSecOps, operations/governance/zero trust/architecture review.",
      "Strict ethics: only your accounts and lab; no real customer data in a learning project; cost controlled by caps, alerts, and shutdown.",
    ],
    objectivesAr: [
      "تصميم منطقة هبوط متعددة الحسابات بحواجز وسجلات وهوية مركزية موثقة برسم وحدود ثقة.",
      "تطبيق أو محاكاة ضوابط شبكة وبيانات وأسرار وحاويات أو خادميات وبنية ككود مفحوصة.",
      "إثبات وضعية وكشف واستجابة واستعادة بتمارين مقاسة لا ادعاءات.",
      "تدقيق مشروع بمسارات هجوم ومعايير CIS وامتثال وأدلة مستمرة.",
      "تقديم مشروع بروبرك 100 نقطة وخطة تحسين بمخاطر متبقية ومالكين ومواعيد.",
    ],
    objectivesEn: [
      "Design a multi-account landing zone with guardrails, logs, and central identity documented by diagram and trust boundaries.",
      "Apply or simulate network, data, secrets, container/serverless, and scanned IaC controls.",
      "Prove posture, detection, response, and recovery with measured drills, not claims.",
      "Audit the project via attack paths, CIS benchmarks, compliance, and continuous evidence.",
      "Present the project under a 100-point rubric with an improvement plan, residual risks, owners, and dates.",
    ],
    explanationAr: [
      "المشروع الختامي عبء عمل واقعي صغير بخدمة ويب أو API وبيانات مصنفة وهمية ومستخدمين وشركاء محاكين، يعيش في منطقة هبوط متعددة الحسابات: أمن وسجلات، إنتاج، تطوير، مختبر بحد كلفة. إن تعذر بناء سحابي فعلي بكلفة أو حسابات، محاكاة موثقة كاملة بكود بنية وسياسات وسجلات وتمرينات مقاسة تقبل بمعايير نفسها، بلا ادعاء بناء لم يحدث.",
      "روبرك 100 نقطة يوزع: معمارية وحسابات وحواجز 15، هوية ووصول 15، شبكة وحافة 10، بيانات وتشفير ونسخ 15، أسرار وسلسلة إمداد وبنية ككود 10، سجلات ووضعية وكشف 15، استجابة واستعادة وتمارين 10، امتثال وتوثيق وتقديم 10. كل بند بأدلة قابلة تحقق: رسم وسياسات وفحوص وسجلات ونتائج تمارين، لا شرائح ادعاء.",
      "تدقيق ذاتي قاسٍ قبل تقديم: مسارات هجوم من إنترنت وهوية مسرّبة وشريك ومختبر لبيانات سرية، فحص وضعية ومعايير CIS، محاكاة كشف أفعال حساسة، تمرين استعادة نسخ مقفلة، ومراجعة كلفة وحصص. فجوات توثق بمخاطر متبقية ومالكين ومواعيد؛ مشروع يدعي كمالًا بلا فجوات غير موثوق أمنيًا.",
      "شهادة إتمام ترتبط باجتياز بوابات وحدات بحد 60% وامتحان نهائي ومشروع بروبرك، وتمثل قدرة عملية: تصميم منطقة هبوط، تضييق هوية، عزل شبكة وبيانات، أتمتة حواجز وفحوص، كشف واستجابة واستعادة مقاسة، وحوكمة أدلة مستمرة. مهارة تثبت بمشروع مدقق لا بحفظ مصطلحات.",
    ],
    explanationEn: [
      "The capstone is a small realistic workload—a web service or API with classified fake data and simulated users and partners—living in a multi-account landing zone: security/logs, production, development, and a cost-capped sandbox. If real cloud building is impossible by cost or accounts, a complete documented simulation with IaC code, policies, logs, and measured drills is accepted under the same criteria, without claiming a build that never happened.",
      "The 100-point rubric allocates: architecture/accounts/guardrails 15, identity/access 15, network/edge 10, data/encryption/backups 15, secrets/supply chain/IaC 10, logs/posture/detection 15, response/recovery/drills 10, compliance/documentation/presentation 10. Each item with verifiable evidence: diagrams, policies, scans, logs, and drill results—not claim slides.",
      "Harsh self-audit before presenting: attack paths from internet, leaked identity, partner, and sandbox to confidential data; posture and CIS benchmark scanning; sensitive-action detection simulation; locked-backup restore drill; and cost/quota review. Gaps document with residual risks, owners, and dates; a project claiming perfection with no gaps is not security-credible.",
      "The completion certificate ties to passing unit gates at 60%, the final exam, and the rubric project, representing practical ability: designing a landing zone, narrowing identity, isolating network and data, automating guardrails and scans, measured detection/response/recovery, and continuous-evidence governance. Skill proven by an audited project, not memorized terminology.",
    ],
    sections: [
      {
        title: {
          ar: "نطاق مشروع ومعمارية منطقة هبوط",
          en: "Project scope and landing-zone architecture",
        },
        paragraphs: {
          ar: [
            "اختر عبء عمل صغيرًا واقعيًا وبيانات وهمية مصنفة ومستخدمين وشركاء محاكين. ارسم حسابات أمن وإنتاج وتطوير ومختبر، حدود ثقة، مسارات هوية وبيانات وشبكة ونسخ وسجلات، وقرارات مقايضة موثقة قبل بناء أو محاكاة.",
            "حدد كلفة قصوى وتنبيهات وإطفاء مختبر وموعد حذف موارد تعليمية. مشروع أمن بفاتورة منسية أو موارد مكشوفة بعد تقديم يناقض دروسه بنفسه.",
          ],
          en: [
            "Choose a small realistic workload with classified fake data and simulated users/partners. Diagram security, production, development, and sandbox accounts, trust boundaries, identity/data/network/backup/log paths, and documented trade-off decisions before building or simulating.",
            "Set maximum cost, alerts, sandbox shutdown, and a deletion date for learning resources. A security project with a forgotten bill or exposed resources after presenting contradicts its own lessons.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# رسم نطاق مشروع ختامي\ncat <<'EOF'\nWorkload: store API, fake confidential orders, partner sim\nAccounts: security/logs, prod, dev, sandbox(cost-capped)\nDiagram: trust boundaries, identity/data/backup/log paths\nBudget: hard cap + daily anomaly alert + teardown date\nEvidence: policies, scans, logs, drill results, rubric\nEOF",
          explanation: {
            ar: "نطاق مشروع بكلفة مضبوطة وأدلة روبرك منذ بداية.",
            en: "Project scope with controlled cost and rubric evidence from the start.",
          },
          expectedOutput: "Workload: store API, fake confidential orders",
        },
        table: {
          title: {
            ar: "روبرك مشروع ختامي 100 نقطة",
            en: "Capstone project 100-point rubric",
          },
          headers: {
            ar: ["المجال", "النقاط", "دليل مطلوب"],
            en: ["Area", "Points", "Required evidence"],
          },
          rows: [
            {
              cellsAr: [
                "معمارية وحسابات وحواجز",
                "15",
                "رسم حدود ثقة وهيكل حسابات وسياسات حواجز مختبرة",
              ],
              cellsEn: [
                "Architecture, accounts, guardrails",
                "15",
                "Trust-boundary diagram, account structure, tested guardrail policies",
              ],
            },
            {
              cellsAr: [
                "هوية ووصول",
                "15",
                "SSO وMFA وأدوار ضيقة ومراجعة صلاحيات ومسارات تصعيد مغلقة",
              ],
              cellsEn: [
                "Identity and access",
                "15",
                "SSO/MFA, narrow roles, permission review, closed escalation paths",
              ],
            },
            {
              cellsAr: [
                "شبكة وحافة",
                "10",
                "شبكة خاصة وحافة WAF وحدود معدل وخروج مضبوط",
              ],
              cellsEn: [
                "Network and edge",
                "10",
                "Private network, WAF edge, rate limits, controlled egress",
              ],
            },
            {
              cellsAr: [
                "بيانات وتشفير ونسخ",
                "15",
                "تصنيف وKMS وحظر عمومية ونسخ مقفلة واستعادة مجربة",
              ],
              cellsEn: [
                "Data, encryption, backups",
                "15",
                "Classification, KMS, public block, locked backups, drilled restore",
              ],
            },
            {
              cellsAr: [
                "أسرار وسلسلة إمداد وبنية ككود",
                "10",
                "خزنة وOIDC وفحوص خط نشر وSBOM وتوقيع وسياسات ككود",
              ],
              cellsEn: [
                "Secrets, supply chain, IaC",
                "10",
                "Vault, OIDC, pipeline scans, SBOM/signing, policy as code",
              ],
            },
            {
              cellsAr: [
                "سجلات ووضعية وكشف",
                "15",
                "سجل مركزي محمي وCSPM وكشف مرتبط ومحاكاة مقاسة",
              ],
              cellsEn: [
                "Logs, posture, detection",
                "15",
                "Protected central logs, CSPM, correlated detection, measured simulation",
              ],
            },
            {
              cellsAr: [
                "استجابة واستعادة وتمارين",
                "10",
                "بلاي بوك وتمرين حادث وRPO/RTO فعليان وخطة تحسين",
              ],
              cellsEn: [
                "Response, recovery, drills",
                "10",
                "Playbooks, incident drill, actual RPO/RTO, improvement plan",
              ],
            },
            {
              cellsAr: [
                "امتثال وتوثيق وتقديم",
                "10",
                "خريطة أطر وأدلة مستمرة ومخاطر متبقية وعرض قصة مخاطر",
              ],
              cellsEn: [
                "Compliance, documentation, presentation",
                "10",
                "Framework map, continuous evidence, residual risks, risk-story presentation",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: محاكاة موثقة صادقة خير من بناء مدعى",
            en: "Note: an honest documented simulation beats a claimed build",
          },
          body: {
            ar: "إن تعذر بناء فعلي، قدم كودًا وسياسات وسجلات وتمرينات محاكاة بمعايير نفسها وصرّح بحدودها.",
            en: "If real building is impossible, present code, policies, logs, and simulation drills under the same criteria, declaring their limits.",
          },
        },
      },
      {
        title: {
          ar: "بناء ضوابط وإثباتها بتمارين مقاسة",
          en: "Building controls and proving them with measured drills",
        },
        paragraphs: {
          ar: [
            "طبق أو حاكِ هوية SSO وMFA وأدوارًا ضيقة، شبكة خاصة وحافة WAF وحدود معدل، تشفير KMS ونسخًا مقفلة، أسرار خزنة وOIDC نشر، بنية ككود مفحوصة وسياسات ككود، سجلات مركزية ووضعية وكشفًا مرتبطًا. كل ضابط بدليل تشغيل لا لقطة إعداد فقط.",
            "تمارين إثبات: محاولة تخزين عام ترفض بحاجز، مفتاح مسرّب وهمي يكشف ويلغى بزمن مقاس، قراءة جماعية تنبّه، استعادة نسخ مقفلة تقيس RPO وRTO، ومسار هجوم يرسم ويكسر. أرقام تمارين تدخل روبرك مباشرة.",
          ],
          en: [
            "Apply or simulate SSO/MFA identity and narrow roles, private network with WAF edge and rate limits, KMS encryption and locked backups, vault secrets and OIDC deployment, scanned IaC and policy as code, central logs, posture, and correlated detection. Each control with operating evidence, not only a settings screenshot.",
            "Proof drills: a public-storage attempt refused by guardrail, a fake leaked key detected and revoked in measured time, bulk read alerting, locked-backup restore measuring RPO/RTO, and an attack path drawn and broken. Drill numbers enter the rubric directly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# جدول دليل تمرين مشروع ختامي\n\ndrills = [\n    ("public storage blocked", "guardrail deny", "pass"),\n    ("leaked key detection", "6 min", "pass"),\n    ("bulk read alert", "4 min", "pass"),\n    ("locked backup restore", "RTO 95m / RPO 10m", "pass"),\n    ("attack path to data", "broken by narrow role", "pass"),\n]\nfor name, evidence, result in drills:\n    print(f"{name:28s} {evidence:28s} {result}")',
          explanation: {
            ar: "أدلة تمارين مقاسة تثبت ضوابط تعمل لا تدعى.",
            en: "Measured drill evidence proving controls work, not claimed.",
          },
          expectedOutput:
            "public storage blocked       guardrail deny               pass\nleaked key detection         6 min                        pass\nbulk read alert              4 min                        pass\nlocked backup restore        RTO 95m / RPO 10m            pass\nattack path to data          broken by narrow role        pass",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق فجواتك قبل مدققك",
            en: "Tip: document your gaps before your auditor",
          },
          body: {
            ar: "مخاطر متبقية بمالكين ومواعيد ترفع مصداقية مشروع أكثر من ادعاء كمال.",
            en: "Residual risks with owners and dates raise project credibility more than claiming perfection.",
          },
        },
      },
      {
        title: {
          ar: "روبرك 100 وتقديم وخطة تحسين",
          en: "100-point rubric, presentation, and improvement plan",
        },
        paragraphs: {
          ar: [
            "قيّم ذاتيًا بروبرك معلن قبل تقديم خارجي: معمارية وحواجز 15، هوية 15، شبكة 10، بيانات ونسخ 15، أسرار وسلسلة إمداد 10، سجلات ووضعية وكشف 15، استجابة واستعادة 10، امتثال وتوثيق 10. كل نقطة بدليل محدد؛ نقطة بلا دليل صفر مهما حسنت نية.",
            "تقديم يحكي قصة مخاطر وضوابط وتمارين وفجوات وخطة تحسين، لا جولة أدوات. اختم بحذف أو إطفاء موارد تعليمية وتدوير أسرار مشروع وتوثيق دروس لعبء عمل حقيقي تالٍ.",
          ],
          en: [
            "Self-assess with the declared rubric before external presentation: architecture/guardrails 15, identity 15, network 10, data/backups 15, secrets/supply chain 10, logs/posture/detection 15, response/recovery 10, compliance/documentation 10. Each point with specific evidence; a point without evidence is zero however good the intent.",
            "Presentation tells a story of risks, controls, drills, gaps, and improvement plan—not a tool tour. Close by deleting or shutting down learning resources, rotating project secrets, and documenting lessons for the next real workload.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# درجة ذاتية سلّم مشروع ختامي (دليل مطلوب لكل نقطة)\nrubric = {\n    "architecture_guardrails": (13, 15),\n    "identity_access": (14, 15),\n    "network_edge": (9, 10),\n    "data_encryption_backups": (14, 15),\n    "secrets_supply_chain_iac": (8, 10),\n    "logs_posture_detection": (13, 15),\n    "response_recovery_drills": (9, 10),\n    "compliance_docs_presentation": (9, 10),\n}\ntotal = sum(score for score, _ in rubric.values())\nfor area, (score, max_score) in rubric.items():\n    print(f"{area:32s} {score}/{max_score}")\nprint("TOTAL", total, "/ 100")',
          explanation: {
            ar: "روبرك 100 بأدلة لكل بند وخطة تحسين للفجوات.",
            en: "A 100-point rubric with evidence per item and a gap improvement plan.",
          },
          expectedOutput: "architecture_guardrails          13/15\nidentity_access                  14/15\nnetwork_edge                     9/10\ndata_encryption_backups          14/15\nsecrets_supply_chain_iac         8/10\nlogs_posture_detection           13/15\nresponse_recovery_drills         9/10\ncompliance_docs_presentation     9/10\nTOTAL 89 / 100",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مشروع بموارد منسية مكشوفة بعد تقديم فشل عملي",
            en: "Warning: a project with forgotten exposed resources after presenting is a practical failure",
          },
          body: {
            ar: "احذف أو أطفئ موارد تعليمية ودوّر أسرار مشروع ووثّق إغلاق كلفة وسطح هجوم.",
            en: "Delete or shut down learning resources, rotate project secrets, and document cost and attack-surface closure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع شرائح ادعاء بلا أدلة تمارين",
          en: "Mistake: claim-slide project without drill evidence",
        },
        body: {
          ar: "روبرك يمنح نقاطًا لأدلة تشغيل وتمارين مقاسة لا نوايا وتصميمات ورقية.",
          en: "The rubric grants points for operating evidence and measured drills, not intentions and paper designs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات حقيقية أو كلفة مفتوحة في مشروع تعليمي",
          en: "Mistake: real data or open cost in a learning project",
        },
        body: {
          ar: "بيانات وهمية مصنفة وحد كلفة وإطفاء وحذف موثق يحفظان أخلاقية وسلامة مشروع.",
          en: "Classified fake data, cost cap, shutdown, and documented deletion preserve project ethics and safety.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ادعاء كمال بلا فجوات ومخاطر متبقية",
          en: "Mistake: claiming perfection without gaps and residual risks",
        },
        body: {
          ar: "مشروع بلا فجوات غير موثوق؛ وثّق مخاطر متبقية بمالكين ومواعيد وخطة تحسين.",
          en: "A gapless project is not credible; document residual risks with owners, dates, and an improvement plan.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مشروع وروبرك أدلة",
          en: "Exercise: project plan and evidence rubric",
        },
        prompt: {
          ar: "اكتب خطة مشروعك الختامي: عبء عمل وحسابات وضوابط وتمارين إثبات وكلفة وحذف، مربوطة ببنود روبرك 100.",
          en: "Write your capstone plan: workload, accounts, controls, proof drills, cost, and teardown, mapped to the 100-point rubric items.",
        },
        requirements: {
          ar: ["دليل محدد لكل بند روبرك.", "حد كلفة وموعد حذف موارد تعليمية."],
          en: [
            "Specific evidence per rubric item.",
            "Cost cap and learning-resource deletion date.",
          ],
        },
        hint: {
          ar: "ابدأ من أدلة روبرك واعمل عكسيًا لضوابط وتمارين تنتجها.",
          en: "Start from rubric evidence and work backward to controls and drills producing it.",
        },
        solution: {
          language: "bash",
          code: "cat > capstone-plan.txt <<'EOF'\nWorkload: store API, fake confidential data, partner sim\nAccounts: security/logs, prod, dev, sandbox capped\nControls: SSO/MFA narrow roles, private net+WAF, KMS,\n  locked backups, vault+OIDC, scanned IaC, CSPM+detection\nDrills: public block, leaked key, bulk read, restore RPO/RTO\nRubric evidence mapped per area; teardown + secret rotation\nEOF\ncat capstone-plan.txt",
          explanation: {
            ar: "خطة مربوطة بأدلة روبرك وكلفة وحذف منذ بداية.",
            en: "A plan mapped to rubric evidence, cost, and teardown from the start.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق ذاتي قاسٍ قبل تقديم",
          en: "Exercise: harsh self-audit before presenting",
        },
        prompt: {
          ar: "دقق مشروعك بمسارات هجوم ووضعية ومحاكاة كشف واستعادة وكلفة، ووثّق فجوات بمخاطر متبقية ومالكين ومواعيد.",
          en: "Audit your project via attack paths, posture, detection simulation, recovery, and cost; document gaps with residual risks, owners, and dates.",
        },
        requirements: {
          ar: [
            "مسار هجوم واحد على الأقل مرسوم ومكسور أو موثق مخاطرة.",
            "أرقام تمارين كشف واستعادة فعلية.",
          ],
          en: [
            "At least one attack path drawn and broken or documented as risk.",
            "Actual detection and recovery drill numbers.",
          ],
        },
        hint: {
          ar: "كن مهاجم مشروعك ومدققه قبل أن يكونهما غيرك.",
          en: "Be your project's attacker and auditor before someone else is.",
        },
        solution: {
          language: "python",
          code: 'audit = [\n    ("attack path internet->data", "broken: narrow role"),\n    ("CSPM exposed critical", "0 open"),\n    ("detection simulation", "alert 6m, contain 42m"),\n    ("backup restore drill", "RTO 95m, RPO 10m"),\n    ("residual risk", "legacy partner access, owner+date"),\n]\nfor check, result in audit:\n    print(f"{check:32s} {result}")',
          explanation: {
            ar: "تدقيق ذاتي بأرقام وفجوات موثقة يرفع مصداقية تقديم.",
            en: "Self-audit with numbers and documented gaps raises presentation credibility.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منطقة هبوط متعددة حسابات بحواجز وهوية وسجلات أساس مشروع آمن.",
      "ضوابط تثبت بتمارين مقاسة: حظر وكشف واستعادة ومسار هجوم مكسور.",
      "روبرك 100 بأدلة لكل بند؛ نقطة بلا دليل صفر.",
      "فجوات ومخاطر متبقية موثقة بمالكين ومواعيد مصداقية لا ضعف.",
      "إغلاق مشروع بحذف موارد وتدوير أسرار وكلفة موثقة جزء أمنه.",
    ],
    takeawaysEn: [
      "A multi-account landing zone with guardrails, identity, and logs underpins a secure project.",
      "Controls are proven by measured drills: blocking, detection, recovery, broken attack path.",
      "A 100-point rubric with evidence per item; a point without evidence is zero.",
      "Documented gaps and residual risks with owners and dates are credibility, not weakness.",
      "Closing the project by deleting resources, rotating secrets, and documenting cost is part of its security.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "مشروع جامع يثبت مهارات كورس بعبء واقعي مدقق.",
          en: "An integrating project proving course skills via an audited realistic workload.",
        },
      },
      {
        term: "روبرك التقييم (Rubric)",
        definition: {
          ar: "معايير نقاط معلنة بأدلة مطلوبة لكل مجال تقييم.",
          en: "Declared scoring criteria with required evidence per assessment area.",
        },
      },
      {
        term: "المخاطر المتبقية (Residual Risk)",
        definition: {
          ar: "مخاطرة باقية بعد ضوابط توثق بمالك وموعد مراجعة.",
          en: "Risk remaining after controls, documented with owner and review date.",
        },
      },
      {
        term: "أدلة التمارين (Drill Evidence)",
        definition: {
          ar: "نتائج مقاسة محاكاة كشف واستعادة وحظر تثبت ضوابط تعمل.",
          en: "Measured simulation results for detection, recovery, and blocking proving controls work.",
        },
      },
      {
        term: "إغلاق المشروع (Project Teardown)",
        definition: {
          ar: "حذف موارد تعليمية وتدوير أسرار وتوثيق كلفة وسطح هجوم.",
          en: "Deleting learning resources, rotating secrets, and documenting cost and attack surface.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# جدول دليل تمرين مشروع ختامي\n\ndrills = [\n    ("public storage blocked", "guardrail deny", "pass"),\n    ("leaked key detection", "6 min", "pass"),\n    ("bulk read alert", "4 min", "pass"),\n    ("locked backup restore", "RTO 95m / RPO 10m", "pass"),\n    ("attack path to data", "broken by narrow role", "pass"),\n]\nfor name, evidence, result in drills:\n    print(f"{name:28s} {evidence:28s} {result}")',
    quiz: [
      {
        questionAr:
          "مشروع ختامي بشرائح ضوابط بلا أدلة تمارين أو فحوص أو سجلات. تقييم روبرك عادل؟",
        questionEn:
          "A capstone with control slides but no drill, scan, or log evidence. Fair rubric assessment?",
        optionsAr: [
          "نقاط ضعيفة؛ روبرك يمنح أدلة تشغيل وتمارين مقاسة لا ادعاءات تصميم",
          "علامة كاملة لحسن عرض",
          "نقاط بنية حسنة",
          "لا حاجة أدلة بمشروع تعليمي",
        ],
        optionsEn: [
          "Weak points; the rubric grants operating evidence and measured drills, not design claims",
          "Full marks for good presentation",
          "Points for good intent",
          "No evidence needed in a learning project",
        ],
        answer: 0,
        explanationAr: "نقطة روبرك بلا دليل صفر مهما حسنت نية.",
        explanationEn:
          "A rubric point without evidence is zero however good the intent.",
      },
      {
        questionAr:
          "مشروع ببيانات عملاء حقيقية وكلفة مفتوحة وموارد منسية بعد تقديم. أخطاء قاتلة؟",
        questionEn:
          "A project with real customer data, open cost, and forgotten resources after presenting. Fatal errors?",
        optionsAr: [
          "لا، واقعية بيانات ترفع علامة",
          "نعم؛ بيانات وهمية وحد كلفة وحذف وتدوير أسرار جزء أخلاقية وأمن مشروع نفسه",
          "كلفة مفتوحة دليل طموح",
          "موارد منسية خارج تقييم",
        ],
        optionsEn: [
          "No; real data raises the grade",
          "Yes; fake data, cost cap, deletion, and secret rotation are part of the project's own ethics and security",
          "Open cost proves ambition",
          "Forgotten resources are outside assessment",
        ],
        answer: 1,
        explanationAr: "مشروع أمن يناقض دروسه بموارد يتيمة فشل عملي.",
        explanationEn:
          "A security project contradicting its lessons with orphan resources is a practical failure.",
      },
      {
        questionAr:
          "فجوات مشروع موثقة بمخاطر متبقية ومالكين ومواعيد وخطة تحسين. أثرها بمصداقية؟",
        questionEn:
          "Project gaps documented with residual risks, owners, dates, and an improvement plan. Effect on credibility?",
        optionsAr: [
          "تخفضها دائمًا فاخفها",
          "لا أثر لها بتقييم",
          "ترفعها؛ مشروع بلا فجوات غير موثوق أمنيًا، وصدق مقاس نضج مهني",
          "تعني فشل مشروع حتمًا",
        ],
        optionsEn: [
          "Always lowers it, so hide them",
          "No effect on assessment",
          "Raises it; a gapless project is not security-credible, and measured honesty is professional maturity",
          "Means certain project failure",
        ],
        answer: 2,
        explanationAr: "مخاطر متبقية موثقة قرار إدارة لا اعتراف هزيمة.",
        explanationEn:
          "Documented residual risks are a management decision, not an admission of defeat.",
      },
      {
        questionAr: "أقوى إثبات ضوابط منطقة هبوط ختامية؟",
        questionEn: "Strongest proof of capstone landing-zone controls?",
        optionsAr: [
          "قائمة أدوات مشتراة",
          "رسم ملون بلا اختبار",
          "شهادة حضور كورس فقط",
          "تمارين مقاسة: حظر عمومية وكشف مفتاح وقراءة جماعية واستعادة نسخ ومسار هجوم مكسور",
        ],
        optionsEn: [
          "A list of purchased tools",
          "A colorful diagram without testing",
          "Course attendance certificate only",
          "Measured drills: public block, key detection, bulk-read alert, backup restore, and a broken attack path",
        ],
        answer: 3,
        explanationAr: "مهارة تثبت بمشروع مدقق وتمارين لا حفظ مصطلحات.",
        explanationEn:
          "Skill is proven by an audited project and drills, not memorized terminology.",
      },
    ],
  },
];
