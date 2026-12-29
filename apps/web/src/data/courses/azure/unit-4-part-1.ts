import type { CourseLesson } from "@/data/course-types";

export const azureUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "azure-key-vault-defender-sentinel",
    titleAr:
      "أمن Azure المتقدم: خزنة المفاتيح وDefender وSentinel (Key Vault, Defender & Sentinel)",
    titleEn: "Advanced Azure security: Key Vault, Defender, and Sentinel",
    summaryAr:
      "حماية أسرار وكشف تهديدات: خزنة مفاتيح Azure (Azure Key Vault) بأسرار وشهادات ومفاتيح تشفير وتدوير، وتشفير بمفاتيح عميل (Customer-Managed Keys)، وMicrosoft Defender for Cloud بتوصيات ودرجة أمن، وMicrosoft Sentinel بمعلومات أمن وحوادث (SIEM/SOAR) وبلاي بوك استجابة.",
    summaryEn:
      "Secret protection and threat detection: Azure Key Vault with secrets, certificates, encryption keys and rotation, customer-managed keys, Microsoft Defender for Cloud recommendations and secure score, and Microsoft Sentinel SIEM and SOAR incident response playbooks.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/key-vault/general/overview",
    prerequisitesAr: [
      "إكمال وحدة التطبيقات الحديثة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the modern applications unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "حفظ أسرار وشهادات ومفاتيح في Key Vault بصلاحيات هوية وحذف ناعم.",
      "تدوير أسرار وشهادات تلقائيًا بلا توقف تطبيق.",
      "تشفير تخزين وقواعد بمفاتيح عميل (CMK) وحدود مسؤوليتها.",
      "قراءة توصيات Defender for Cloud ودرجة أمن (Secure Score) بأولوية خطر.",
      "بناء كشف واستجابة Sentinel بقواعد تحليل وحوادث وبلاي بوك.",
    ],
    objectivesEn: [
      "Store secrets, certificates, keys in Key Vault with identity permissions and soft delete.",
      "Rotate secrets and certificates automatically with no app downtime.",
      "Encrypt storage and databases with customer-managed keys and their responsibility boundary.",
      "Read Defender for Cloud recommendations and Secure Score by risk priority.",
      "Build Sentinel detection and response with analytics rules, incidents, playbooks.",
    ],
    explanationAr: [
      "خزنة مفاتيح Azure (Azure Key Vault) مخزن مُدار لأسرار (Secrets) كسلاسل اتصال ومفاتيح API، وشهادات (Certificates) TLS بتجديد، ومفاتيح تشفير (Keys) لعمليات تشفير وتوقيع دون خروج مادة مفتاح. وصول بسياسات خزنة أو RBAC هوية، وشبكة خاصة بنقطة نهاية، وحذف ناعم وحماية تطهير (Purge Protection) تمنع حذفًا نهائيًا فوريًا بصلاحية مسروقة. خزنة لكل بيئة وتطبيق حساس أوضح صلاحيات وتدقيق من خزنة عملاقة لكل شركة.",
      "تدوير سر (Secret Rotation) استبدال دوري أو عند اشتباه تسريب بلا توقف: تطبيق يقرأ أحدث إصدار بهوية مُدارة وذاكرة قصيرة، وسر جديد يفعّل قبل إلغاء قديم بتداخل محسوب، وشهادة تجدد قبل انتهاء بأسابيع وتنبيه فشل تجديد. سر لا يُدور أبدًا يصبح أثريًا منتشرًا في نسخ وذاكرات، وتدوير بلا اختبار تطبيق يقرأ جديدًا توقف مجدول. أحداث خزنة عبر Event Grid تنبه لقرب انتهاء وتغير سر.",
      "تشفير Azure عند راحة افتراضيًا بمفاتيح مدارة منصة، ومفاتيح عميل (Customer-Managed Keys - CMK) في خزنة أو HSM مُدار لمتطلبات تنظيمية وتحكم إلغاء: تعطيل مفتاحك يجعل بيانات غير قابلة قراءة، وهي قوة ومسؤولية قاتلة إن فقد مفتاح أو حذفت خزنة. تشفير مغلف (Envelope Encryption) مفتاح بيانات يشفر محتوى ومفتاح خزنة يشفر مفتاح بيانات. CMK لا يصلح صلاحيات واسعة أو تطبيقًا مخترقًا يقرأ بيانات مشروعة.",
      "Microsoft Defender for Cloud إدارة وضع أمن سحابي (CSPM) وحماية عبء عمل (CWPP): توصيات تحصين بدرجة أمن (Secure Score) ومسارات هجوم، وحماية خوادم وحاويات وقواعد وتخزين وخزائن بتنبيهات تهديد. Microsoft Sentinel معلومات أمن وإدارة أحداث واستجابة (SIEM/SOAR) يجمع سجلات هوية وشبكة وتطبيقات وسحابات، وقواعد تحليل تكشف أنماطًا، وحوادث تحقق وبلاي بوك Logic Apps يعزل حسابًا أو آلة تلقائيًا بموافقة أو فورًا بحسب خطر.",
    ],
    explanationEn: [
      "Azure Key Vault is a managed store for secrets such as connection strings and API keys, TLS certificates with renewal, and encryption keys for encrypt and sign operations without key material leaving. Access by vault policies or identity RBAC, private networking with endpoint, soft delete and purge protection preventing immediate permanent deletion with stolen permission. A vault per environment and sensitive app is clearer in permissions and audit than one giant company vault.",
      "Secret rotation replaces periodically or on suspected leak without downtime: the app reads the latest version by managed identity with short cache, a new secret activates before old revocation with calculated overlap, certificates renew weeks before expiry with renewal-failure alerts. A never-rotated secret becomes archaeological, spread in copies and memories; rotation without testing that the app reads the new one is scheduled downtime. Key Vault events via Event Grid alert on near expiry and secret change.",
      "Azure encryption at rest defaults to platform-managed keys; customer-managed keys in Key Vault or Managed HSM serve regulatory needs and revocation control: disabling your key makes data unreadable, a power and fatal responsibility if key or vault is lost. Envelope encryption uses a data key encrypting content and a vault key encrypting the data key. CMK does not fix broad permissions or a compromised app reading legitimate data.",
      "Microsoft Defender for Cloud is cloud security posture management and workload protection: hardening recommendations with Secure Score and attack paths, protection for servers, containers, databases, storage, and vaults with threat alerts. Microsoft Sentinel is SIEM and SOAR collecting identity, network, app, and cloud logs, analytics rules detecting patterns, incidents to investigate, and Logic Apps playbooks isolating an account or VM automatically or with approval by risk.",
    ],
    sections: [
      {
        title: {
          ar: "خزنة بصلاحيات وشبكة وحماية حذف (Vault Hardening)",
          en: "Vault hardening: permissions, network, deletion protection",
        },
        paragraphs: {
          ar: [
            "فعّل RBAC خزنة بدل سياسات قديمة، وامنح تطبيقًا دور مستخدم أسرار فقط ومسؤول أمن دور مسؤول خزنة، ونقطة نهاية خاصة وتعطيل وصول عام، وحذف ناعم وحماية تطهير دائمًا لخزائن إنتاج. سجلات تشخيص خزنة إلى Log Analytics تكشف قراءات شاذة بهوية أو حجم أو وقت. خزنة تجربة بلا حماية تطهير لتسهيل حذف، وإنتاج بحماية لا تُعطل بعد تفعيل، فافصل بيئات حتى لا تحبس تجربة أو تعرض إنتاجًا.",
          ],
          en: [
            "Enable vault RBAC instead of legacy policies, grant an app only Secrets User and a security admin Vault Administrator, Private Endpoint with public access disabled, soft delete and purge protection always for production vaults. Vault diagnostic logs to Log Analytics reveal anomalous reads by identity, volume, or time. A sandbox vault without purge protection for easy deletion, production with protection that cannot disable after enabling; separate environments so you neither trap sandbox nor expose production.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az keyvault create -g rg-shop-prod -n kv-shop-prod -l uaenorth \\\n  --enable-rbac-authorization true --enable-purge-protection true\naz keyvault update -g rg-shop-prod -n kv-shop-prod --public-network-access Disabled",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: أمن Azure المتقدم: خزنة المفاتيح وDefender وSentinel.",
            en: "A runnable, reviewable practical example for: Advanced Azure security: Key Vault, Defender, and Sentinel.",
          },
          expectedOutput: "kv-shop-prod  Succeeded",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "خزنة بلا حماية تطهير وحذف ناعم يحذفها حساب مخترق نهائيًا مع كل أسرارها.",
            en: "A vault without purge protection and soft delete can be permanently deleted by a compromised account with all its secrets.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي طبقة أمن؟ (Decision Guide)",
            en: "Decision: which security layer?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "Key Vault بهوية",
                "أسرار وشهادات ومفاتيح بتدوير وتدقيق",
                "خزنة نفسها هدف عالي قيمة",
              ],
              cellsEn: [
                "Key Vault by identity",
                "Secrets, certificates, keys with rotation and audit",
                "Vault itself is a high-value target",
              ],
            },
            {
              cellsAr: [
                "Defender for Cloud",
                "وضع أمن وتوصيات وحماية عبء عمل وتنبيه تهديد",
                "كلفة خطط وتوصيات تحتاج مالكًا",
              ],
              cellsEn: [
                "Defender for Cloud",
                "Posture, recommendations, workload protection, threat alerts",
                "Plan cost and recommendations need owner",
              ],
            },
            {
              cellsAr: [
                "Microsoft Sentinel",
                "تجميع سجلات وكشف حوادث واستجابة SOAR",
                "كلفة ابتلاع سجلات وضبط قواعد",
              ],
              cellsEn: [
                "Microsoft Sentinel",
                "Log collection, incident detection, SOAR response",
                "Log ingestion cost and rule tuning",
              ],
            },
            {
              cellsAr: [
                "CMK في HSM",
                "تحكم تنظيمي وإلغاء مفتاح تشفير عميل",
                "فقد مفتاح يعني فقد بيانات",
              ],
              cellsEn: [
                "CMK in HSM",
                "Regulatory control and customer key revocation",
                "Losing key means losing data",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "Defender وتوصيات بأولوية خطر (Defender Priorities)",
          en: "Defender recommendations by risk priority",
        },
        paragraphs: {
          ar: [
            "درجة أمن (Secure Score) مؤشر اتجاه لا هدف تجميلي؛ رتب توصيات بمسار هجوم فعلي: منفذ إدارة مفتوح وهوية مالك دائمة وتخزين عام قبل توصيات شكلية. خطط Defender لخوادم وحاويات وقواعد وتخزين بحسب عبء وخطر وكلفة، وتنبيهات لمركز عمليات أمن بمالك ومهلة معالجة. إعفاء توصية بتعويض موثق وانتهاء، ومراجعة أسبوعية لتوصيات جديدة بعد نشر موارد. أمن بلا مالك ومهلة لوحة حمراء يتعودها فريق.",
          ],
          en: [
            "Secure Score is a trend indicator, not a cosmetic goal; order recommendations by real attack path: open management port, standing Owner identity, public storage before cosmetic items. Defender plans for servers, containers, databases, storage by workload, risk, and cost, alerts to a security operations owner with remediation deadline. Exempt a recommendation with documented compensation and expiry, review new recommendations weekly after resource deployment. Security without owner and deadline is a red dashboard a team learns to ignore.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az security assessment list --output table\naz security alert list --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: أمن Azure المتقدم: خزنة المفاتيح وDefender وSentinel.",
            en: "A runnable, reviewable practical example for: Advanced Azure security: Key Vault, Defender, and Sentinel.",
          },
          expectedOutput: "SecureScore  improving",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "درجة أمن عالية مع منفذ إدارة مفتوح وهوية مالك دائمة طمأنينة كاذبة.",
            en: "A high secure score with an open management port and standing Owner is false reassurance.",
          },
        },
      },
      {
        title: {
          ar: "Sentinel كشف واستجابة وبلاي بوك (Sentinel Detection & Response)",
          en: "Sentinel detection and response",
        },
        paragraphs: {
          ar: [
            "اجمع سجلات Entra ونشاط Azure وجدار وWAF وتطبيقات في مساحة Log Analytics، وقواعد تحليل لسفر مستحيل وحذف نسخ جماعي وقراءة خزنة شاذة وإنشاء مالك اشتراك، وحوادث بعناوين ومالك وخطوات تحقيق. بلاي بوك استجابة يعزل حسابًا مخترقًا ويلغي جلساته ويعزل آلة شبكيًا ويفتح تذكرة، بموافقة بشرية لأفعال مدمرة وفورًا لأفعال عزل قابلة عكس. تمرين حادث محاكى يقيس زمن كشف واستجابة فعلي.",
          ],
          en: [
            "Collect Entra, Azure Activity, firewall, WAF, and app logs in a Log Analytics workspace; analytics rules for impossible travel, mass backup deletion, anomalous vault reads, subscription Owner creation; incidents with titles, owner, investigation steps. Response playbooks disable a compromised account, revoke sessions, isolate a VM network, open a ticket, with human approval for destructive actions and instantly for reversible isolation. A simulated incident exercise measures actual detection and response time.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az sentinel alert-rule list -g rg-security --workspace-name law-security --output table\naz sentinel incident list -g rg-security --workspace-name law-security --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: أمن Azure المتقدم: خزنة المفاتيح وDefender وSentinel.",
            en: "A runnable, reviewable practical example for: Advanced Azure security: Key Vault, Defender, and Sentinel.",
          },
          expectedOutput: "incidents  0 active",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "تنبيه بلا مالك وبلاي بوك ومهلة ضجيج أمني لا استجابة.",
            en: "An alert without owner, playbook, and deadline is security noise, not response.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في إعدادات تطبيق وشيفرة بدل خزنة وهوية",
          en: "Mistake: secrets in app settings and code instead of vault and identity",
        },
        body: {
          ar: "تتسرب وتنتشر ولا تدور؛ خزنة بهوية مُدارة ومراجع وتدوير وتدقيق.",
          en: "They leak, spread, never rotate; vault by managed identity, references, rotation, audit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خزنة عامة بلا حماية تطهير وحذف ناعم",
          en: "Mistake: public vault without purge protection and soft delete",
        },
        body: {
          ar: "حساب مخترق يقرأ أو يحذف نهائيًا؛ نقطة خاصة وRBAC ضيق وحماية حذف.",
          en: "A compromised account reads or permanently deletes; private endpoint, narrow RBAC, deletion protection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيهات Defender وSentinel بلا مالك وبلاي بوك",
          en: "Mistake: Defender and Sentinel alerts without owner and playbook",
        },
        body: {
          ar: "تهديد مكتشف لا يستجاب له في وقت؛ مالك ومهلة وبلاي بوك وتمرين حادث.",
          en: "Detected threat gets no timely response; owner, deadline, playbook, incident exercise.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احمِ أسرار تطبيق إنتاج (Protect Production Secrets)",
          en: "Exercise: protect production app secrets",
        },
        prompt: {
          ar: "خزنة RBAC ونقطة خاصة وحماية تطهير وهوية تطبيق ومراجع أسرار وتدوير شهادة وتنبيه انتهاء.",
          en: "RBAC vault, private endpoint, purge protection, app identity, secret references, certificate rotation, expiry alert.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: 'az keyvault create -g rg-shop-prod -n kv-shop-prod --enable-rbac-authorization true --enable-purge-protection true\naz role assignment create --assignee $APP_PID --role "Key Vault Secrets User" --scope $VAULT_ID\n# app settings use @Microsoft.KeyVault(SecretUri=...) references, rotate secret, verify app reads new version',
          explanation: {
            ar: "أسرار مركزية مدورة مدققة بلا نسخ في إعدادات.",
            en: "Central rotated audited secrets with no copies in settings.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بلاي بوك حساب مخترق (Compromised Account Playbook)",
          en: "Exercise: compromised account playbook",
        },
        prompt: {
          ar: "قاعدة Sentinel لسفر مستحيل وحذف نسخ: حادث وبلاي بوك يعزل حسابًا ويلغي جلسات ويعزل آلة ويوثق أدلة.",
          en: "Sentinel rule for impossible travel and backup deletion: incident and playbook disabling account, revoking sessions, isolating VM, preserving evidence.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nDetect: impossible travel + mass backup delete in 10m -> high incident\nRespond: disable account, revoke sessions, isolate VM NSG, snapshot disk\nPreserve: export Activity/Entra logs, open ticket, owner + 1h deadline\nExercise quarterly with simulated account, measure detect/respond time\nEOF",
          explanation: {
            ar: "استجابة حادث آلية قابلة عكس وموثقة بأدلة.",
            en: "Automated reversible incident response documented with evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Key Vault أسرار وشهادات ومفاتيح بهوية وتدوير وحماية حذف.",
      "CMK تحكم تنظيمي وإلغاء، وفقد مفتاحه فقد بيانات.",
      "Defender وضع أمن وحماية عبء، وSentinel كشف واستجابة حوادث.",
      "تنبيه بلا مالك وبلاي بوك ومهلة ضجيج لا أمن.",
      "هوية مُدارة تلغي معظم أسرار تطبيق قبل خزنها أصلًا.",
    ],
    takeawaysEn: [
      "Key Vault holds secrets, certificates, keys by identity with rotation and deletion protection.",
      "CMK is regulatory control and revocation; losing its key loses data.",
      "Defender is posture and workload protection; Sentinel is incident detection and response.",
      "An alert without owner, playbook, deadline is noise, not security.",
      "Managed identity removes most app secrets before storing them at all.",
    ],
    glossary: [
      {
        term: "خزنة مفاتيح (Key Vault)",
        definition: {
          ar: "خزنة مُدارة لأسرار وشهادات ومفاتيح تشفير بصلاحيات هوية.",
          en: "Managed vault for secrets, certificates, encryption keys by identity permissions.",
        },
      },
      {
        term: "حماية تطهير (Purge Protection)",
        definition: {
          ar: "منع حذف نهائي فوري لخزنة أو سر محذوف ناعمًا قبل أجل.",
          en: "Preventing immediate permanent deletion of soft-deleted vault or secret before term.",
        },
      },
      {
        term: "مدافع السحابة (Defender for Cloud)",
        definition: {
          ar: "وضع أمن سحابي وتوصيات وحماية عبء عمل وتنبيهات تهديد.",
          en: "Cloud posture, recommendations, workload protection, threat alerts.",
        },
      },
      {
        term: "حارس مايكروسوفت الأمني (Microsoft Sentinel)",
        definition: {
          ar: "SIEM وSOAR لتجميع سجلات وكشف حوادث واستجابة ببلاي بوك.",
          en: "SIEM and SOAR for log collection, incident detection, playbook response.",
        },
      },
      {
        term: "مفتاح تشفير عميل (CMK)",
        definition: {
          ar: "مفتاح تشفير يديره عميل في خزنة أو HSM لتحكم وإلغاء.",
          en: "Customer-managed encryption key in vault or HSM for control and revocation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: vault and security posture\naz keyvault list -g rg-shop-prod --output table\naz security assessment list --output table",
    quiz: [
      {
        questionAr:
          "تطبيق يحتاج سر قاعدة وشهادة TLS بتدوير وتدقيق وبلا أسرار في شيفرة. تصميم؟",
        questionEn:
          "An app needs a database secret and TLS certificate with rotation and audit, no secrets in code. Design?",
        optionsAr: [
          "ملف أسرار في مستودع خاص",
          "إعدادات تطبيق منسوخة بين بيئات",
          "Key Vault بـRBAC ونقطة خاصة وهوية مُدارة ومراجع أسرار وتدوير مجدول",
          "سر واحد لكل تطبيقات شركة",
        ],
        optionsEn: [
          "Secrets file in a private repo",
          "App settings copied between environments",
          "Key Vault with RBAC, private endpoint, managed identity, secret references, scheduled rotation",
          "One secret for every company app",
        ],
        answer: 2,
        explanationAr: "الخزنة بهوية مركز أسرار مدور مدقق محمي حذف وشبكة.",
        explanationEn:
          "Vault by identity centralizes rotated audited secrets with deletion and network protection.",
      },
      {
        questionAr:
          "حساب مخترق حذف خزنة مفاتيح إنتاج نهائيًا بكل أسرارها. ضابط غائب؟",
        questionEn:
          "A compromised account permanently deleted a production Key Vault with all secrets. Missing control?",
        optionsAr: [
          "حذف ناعم وحماية تطهير وRBAC ضيق ونقطة خاصة وتنبيه حذف",
          "خزنة أكبر",
          "سر أطول",
          "شهادة جديدة",
        ],
        optionsEn: [
          "Soft delete, purge protection, narrow RBAC, private endpoint, deletion alert",
          "Bigger vault",
          "Longer secret",
          "New certificate",
        ],
        answer: 0,
        explanationAr: "حماية تطهير تمنع حذفًا نهائيًا فوريًا حتى بصلاحية مسروقة.",
        explanationEn:
          "Purge protection prevents immediate permanent deletion even with stolen permission.",
      },
      {
        questionAr:
          "توصيات أمن كثيرة ودرجة منخفضة وفريق لا يعرف من أين يبدأ. ترتيب مهني؟",
        questionEn:
          "Many security recommendations, low score, team does not know where to start. Professional ordering?",
        optionsAr: [
          "بأسهل توصية شكلية لرفع درجة",
          "بتجاهل لوحة كلها",
          "بشراء كل خطط Defender فورًا",
          "بمسار هجوم فعلي ومالك ومهلة: منفذ مفتوح ومالك دائم وتخزين عام أولًا",
        ],
        optionsEn: [
          "Easiest cosmetic recommendation to raise score",
          "Ignore the whole dashboard",
          "Buy every Defender plan immediately",
          "By real attack path with owner and deadline: open port, standing Owner, public storage first",
        ],
        answer: 3,
        explanationAr: "الدرجة مؤشر، وخطر مسار هجوم ومالك ومهلة يقرران أولوية.",
        explanationEn:
          "Score is an indicator; attack-path risk, owner, deadline decide priority.",
      },
      {
        questionAr:
          "سجلات هوية وشبكة وتطبيق يجب ربطها لكشف حساب مخترق واستجابة آلية. منصة؟",
        questionEn:
          "Identity, network, and app logs must correlate to detect a compromised account and respond automatically. Platform?",
        optionsAr: [
          "Key Vault وحده",
          "Microsoft Sentinel بقواعد تحليل وحوادث وبلاي بوك Logic Apps",
          "حاوية Blob أرشيفية فقط",
          "NSG بلا سجلات",
        ],
        optionsEn: [
          "Key Vault alone",
          "Microsoft Sentinel with analytics rules, incidents, Logic Apps playbooks",
          "Archive Blob container only",
          "NSG without logs",
        ],
        answer: 1,
        explanationAr: "Sentinel SIEM وSOAR يجمع ويكشف ويستجيب عبر مصادر.",
        explanationEn:
          "Sentinel SIEM and SOAR collects, detects, responds across sources.",
      },
    ],
  },
  {
    slug: "azure-monitor-log-analytics-application-insights",
    titleAr:
      "المراقبة وقابلية الملاحظة: Azure Monitor وLog Analytics وApplication Insights (Observability)",
    titleEn:
      "Observability: Azure Monitor, Log Analytics, and Application Insights",
    summaryAr:
      "رؤية نظام حي قبل أن يشتكي مستخدم: مقاييس وسجلات Azure Monitor ومساحة Log Analytics بلغة KQL، وApplication Insights لتتبع طلبات وتبعيات وأخطاء، وتنبيهات ومجموعات إجراءات (Action Groups) ولوحات عمل (Workbooks) وأهداف مستوى خدمة SLO وميزانية خطأ.",
    summaryEn:
      "Seeing a live system before users complain: Azure Monitor metrics and logs, Log Analytics workspace with KQL, Application Insights tracing requests, dependencies, and errors, alerts and Action Groups, Workbooks, SLOs, and error budgets.",
    duration: "60 دقيقة",
    source: "https://learn.microsoft.com/en-us/azure/azure-monitor/overview",
    prerequisitesAr: [
      "إكمال وحدة التطبيقات الحديثة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the modern applications unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "جمع مقاييس وسجلات وتتبعات من موارد وتطبيقات لمساحة مركزية.",
      "كتابة استعلامات KQL لتشخيص أخطاء وزمن وتبعيات بطيئة.",
      "ضبط تنبيهات قابلة فعل بمجموعات إجراءات ومالك ومهلة.",
      "بناء لوحة عمل (Workbook) بصحة خدمة وكلفة وأمن.",
      "تعريف مؤشرات وأهداف مستوى خدمة SLI وSLO وميزانية خطأ.",
    ],
    objectivesEn: [
      "Collect metrics, logs, and traces from resources and apps to a central workspace.",
      "Write KQL queries diagnosing errors, latency, and slow dependencies.",
      "Set actionable alerts with Action Groups, owner, and deadline.",
      "Build a Workbook for service health, cost, and security.",
      "Define SLIs, SLOs, and error budgets.",
    ],
    explanationAr: [
      "قابلية ملاحظة (Observability) قدرة فهم نظام من مخرجاته: مقاييس (Metrics) أرقام زمنية كمعالج وطلبات وزمن، وسجلات (Logs) أحداث مفصلة، وتتبعات (Traces) رحلة طلب عبر خدمات. Azure Monitor يجمعها من موارد Azure، وLog Analytics مساحة استعلام سجلات بلغة KQL، وApplication Insights طبقة تطبيق لتتبع طلبات وتبعيات قاعدة وHTTP وأخطاء وخرائط تطبيق ومستخدمين. مراقبة معالج فقط تخبر أن خادمًا مشغول لا أن مستخدمًا فشل.",
      "لغة KQL استعلام سجلات بأنابيب: جدول وتصفية where وتجميع summarize وربط join ورسم زمني، لأسئلة كأخطاء آخر ساعة بحسب عملية، وأبطأ تبعيات قاعدة، وطلبات مستخدم واحد عبر خدمات بمعرف عملية. سجلات منظمة (Structured Logging) بحقول ومعرف ارتباط (Correlation ID) ومستوى وبيئة تجعل KQL قويًا، وسجلات نص حر مبعثرة تجعله تخمينًا. احتفاظ سجلات بكلفة: ساخن قصير لتحقيق وأرشيف طويل لامتثال.",
      "تنبيه جيد قابل فعل: شرط مقياس أو سجل بعتبة ومدة ونافذة تقييم، ومجموعة إجراءات (Action Group) بريد ورسالة وWebhook وLogic App وبلاي بوك، ومالك ومهلة وخطوات تحقيق أولى في نص تنبيه. تنبيهات كثيرة كاذبة تدرب فريقًا على تجاهلها، فاضبط عتبات ببيانات أساسية واجمع تنبيهات حادث واحد وكتم صيانة مجدولة. نبض قلب (Heartbeat) لغياب بيانات نفسها تنبيه، فصمت مراقبة قد يعني عمى لا صحة.",
      "مؤشر مستوى خدمة (SLI) قياس تجربة مستخدم كنسبة طلبات ناجحة أسرع من ثانية، وهدف (SLO) عتبة شهرية كـ99.9 بالمئة، وميزانية خطأ (Error Budget) هامش فشل مسموح يقرر سرعة إطلاق مقابل موثوقية. لوحات عمل (Workbooks) تجمع صحة وكلفة وأمن وSLO في عرض فريق ومناوبة. اتفاقية Azure SLA تعويض مالي من مزود، وSLO وعدك لمستخدمك، والخلط بينهما يخفي تجربة فاشلة خلف تعويض صغير.",
    ],
    explanationEn: [
      "Observability is understanding a system from its outputs: metrics as time-series numbers like CPU, requests, latency; logs as detailed events; traces as a request journey across services. Azure Monitor collects them from Azure resources, Log Analytics is a log query workspace with KQL, Application Insights is the app layer tracing requests, database and HTTP dependencies, errors, application maps, and users. CPU-only monitoring says a server is busy, not that a user failed.",
      "KQL queries logs in pipelines: table, where filter, summarize aggregation, join, time chart, for questions like errors in the last hour by operation, slowest database dependencies, one user requests across services by operation ID. Structured logging with fields, correlation ID, level, and environment makes KQL powerful; scattered free-text logs make it guessing. Log retention costs: short hot for investigation, long archive for compliance.",
      "A good alert is actionable: metric or log condition with threshold, duration, evaluation window, an Action Group with email, SMS, webhook, Logic App, playbook, owner, deadline, and first investigation steps in alert text. Many false alerts train a team to ignore them, so tune thresholds with baseline data, group one incident alerts, and suppress scheduled maintenance. A heartbeat alert on missing data itself matters; monitoring silence may mean blindness, not health.",
      "A service level indicator (SLI) measures user experience such as percentage of successful requests faster than one second; an SLO is a monthly target such as 99.9 percent; an error budget is allowed failure margin deciding release speed versus reliability. Workbooks combine health, cost, security, and SLO in a team and on-call view. Azure SLA is provider financial compensation; your SLO is your promise to users, and confusing them hides a failed experience behind small compensation.",
    ],
    sections: [
      {
        title: {
          ar: "إعداد جمع وسجلات منظمة (Collection & Structured Logs)",
          en: "Collection and structured logging",
        },
        paragraphs: {
          ar: [
            "إعدادات تشخيص (Diagnostic Settings) لكل مورد مهم ترسل سجلات ومقاييس لمساحة Log Analytics مركزية ببيئة ومنطقة، ووكلاء مراقبة آلات، وApplication Insights SDK أو وكيل تلقائي لتطبيق. سجلات منظمة بمعرف ارتباط وطلب ومستخدم مقنع وبيئة وإصدار، وبلا أسرار أو بيانات شخصية حساسة في رسائل. عينة تتبع (Sampling) ذكية تخفض كلفة بلا فقد أخطاء نادرة، واختبار أن سجل حادث يظهر فعلًا قبل حادث حقيقي.",
          ],
          en: [
            "Diagnostic Settings for every important resource send logs and metrics to a central Log Analytics workspace by environment and Region, VM monitoring agents, and Application Insights SDK or auto-instrumentation for apps. Structured logs with correlation, request, masked user, environment, and version, never secrets or sensitive personal data in messages. Smart sampling lowers cost without losing rare errors, and testing that incident logs actually appear before a real incident.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az monitor log-analytics workspace list -g rg-observability --output table\naz monitor app-insights component list -g rg-shop-prod --output table\naz monitor diagnostic-settings list --resource $APP_ID --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: المراقبة وقابلية الملاحظة: Azure Monitor وLog Analytics وApplication Insights.",
            en: "A runnable, reviewable practical example for: Observability: Azure Monitor, Log Analytics, and Application Insights.",
          },
          expectedOutput: "law-shop-prod  Succeeded",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "سجل فيه سر أو بيانات شخصية حساسة تسريب ثانٍ داخل أداة مراقبة.",
            en: "A log containing secrets or sensitive personal data is a second leak inside the monitoring tool.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي إشارة مراقبة؟ (Decision Guide)",
            en: "Decision: which monitoring signal?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "مقاييس (Metrics)",
                "اتجاهات وتنبيهات سريعة معالج وطلبات وزمن",
                "لا تشرح سبب طلب واحد",
              ],
              cellsEn: [
                "Metrics",
                "Trends and fast alerts: CPU, requests, latency",
                "Do not explain one request cause",
              ],
            },
            {
              cellsAr: [
                "سجلات KQL",
                "تحقيق أحداث وأخطاء وربط مصادر بأسئلة مركبة",
                "كلفة ابتلاع واحتفاظ يجب ضبطها",
              ],
              cellsEn: [
                "KQL logs",
                "Investigate events, errors, correlate sources with compound questions",
                "Ingestion and retention cost to tune",
              ],
            },
            {
              cellsAr: [
                "تتبعات Application Insights",
                "رحلة طلب عبر خدمات وتبعيات بطيئة",
                "عينة وكلفة وبيانات حساسة بحذر",
              ],
              cellsEn: [
                "Application Insights traces",
                "Request journey across services and slow dependencies",
                "Sampling, cost, sensitive data care",
              ],
            },
            {
              cellsAr: [
                "SLO وميزانية خطأ",
                "قرار إطلاق مقابل موثوقية بتجربة مستخدم",
                "يحتاج قياس SLI صادقًا وانضباط فريق",
              ],
              cellsEn: [
                "SLO and error budget",
                "Release versus reliability decision by user experience",
                "Needs honest SLI measurement and team discipline",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "KQL تشخيص عملي (Practical KQL Diagnosis)",
          en: "Practical KQL diagnosis",
        },
        paragraphs: {
          ar: [
            "استعلام أخطاء بحسب عملية آخر ساعة، وأبطأ تبعيات بزمن تسعين مئوي، وطلبات فاشلة بمعرف عملية واحد عبر خدمات. احفظ استعلامات تحقيق شائعة في لوحة عمل مناوبة حتى لا يعيد مهندس مرهق كتابتها فجر حادث. تنبيه سجل KQL مجدول لشرط مركب لا يراه مقياس واحد، كأخطاء دفع فوق نسبة وطلبات طبيعية. راجع كلفة ابتلاع سجلات وجداول صاخبة وقلل مستوى تصحيح في إنتاج.",
          ],
          en: [
            "Query errors by operation in the last hour, slowest dependencies by ninetieth-percentile latency, failed requests by one operation ID across services. Save common investigation queries in an on-call Workbook so an exhausted engineer does not rewrite them at incident dawn. A scheduled KQL log alert catches compound conditions one metric cannot see, such as payment errors above a ratio with normal request volume. Review log ingestion cost and noisy tables and reduce debug level in production.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az monitor log-analytics query --workspace $WORKSPACE_ID --analytics-query "\nrequests | where timestamp > ago(1h) and success == false\n| summarize failures=count() by operation_Name | order by failures desc"',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: المراقبة وقابلية الملاحظة: Azure Monitor وLog Analytics وApplication Insights.",
            en: "A runnable, reviewable practical example for: Observability: Azure Monitor, Log Analytics, and Application Insights.",
          },
          expectedOutput: "POST /checkout  42",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "استعلام KQL محفوظ في لوحة مناوبة أسرع من ذاكرة مهندس في حادث فجرًا.",
            en: "A saved KQL query in an on-call Workbook beats an engineer memory in a dawn incident.",
          },
        },
      },
      {
        title: {
          ar: "تنبيهات وSLO وميزانية خطأ (Alerts, SLO & Error Budget)",
          en: "Alerts, SLO, and error budget",
        },
        paragraphs: {
          ar: [
            "تنبيهات على أعراض مستخدم أولًا: معدل خطأ وزمن تسعين مئوي وتوافر، ثم أسباب كمعالج وقرص وطابور. SLO شهري 99.9 يسمح نحو 43 دقيقة فشل، فإذا استهلك إطلاق نصف ميزانية خطأ أسبوعًا تباطأ إطلاق وركز موثوقية، وإذا بقيت ميزانية وفيرة أطلق أسرع. لوحة SLO باحتراق ميزانية (Burn Rate) تنبه قبل استنفاد شهر في يوم. مناوبة بلا تعويض وراحة وصلاحية إيقاف إطلاق احتراق بشرية لا موثوقية.",
          ],
          en: [
            "Alert on user symptoms first: error rate, ninetieth-percentile latency, availability, then causes such as CPU, disk, queue. A monthly 99.9 SLO allows about 43 minutes of failure; if a release consumes half the error budget in a week, slow releases and focus reliability, and if budget remains plentiful, release faster. An SLO dashboard with burn rate alerts before a month is exhausted in a day. On-call without compensation, rest, and authority to stop releases is human burnout, not reliability.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az monitor metrics alert list -g rg-shop-prod --output table\naz monitor action-group list -g rg-shop-prod --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: المراقبة وقابلية الملاحظة: Azure Monitor وLog Analytics وApplication Insights.",
            en: "A runnable, reviewable practical example for: Observability: Azure Monitor, Log Analytics, and Application Insights.",
          },
          expectedOutput: "alert-checkout-errors  Enabled",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "تنبيه معالج فقط قد يكون أخضر بينما دفع مستخدمين يفشل كليًا.",
            en: "A CPU-only alert can stay green while user checkout fails completely.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراقبة معالج وقرص فقط",
          en: "Mistake: monitoring only CPU and disk",
        },
        body: {
          ar: "خادم أخضر ومستخدمون يفشلون؛ أعراض طلب وخطأ وزمن وتوافر أولًا.",
          en: "Green server, failing users; request, error, latency, availability symptoms first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيهات كاذبة كثيرة بلا مالك",
          en: "Mistake: many false alerts without owner",
        },
        body: {
          ar: "فريق يتجاهل تنبيهًا حقيقيًا؛ عتبات ببيانات ومالك ومهلة وخطوات تحقيق.",
          en: "Team ignores a real alert; data-tuned thresholds, owner, deadline, investigation steps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات بأسرار وبيانات شخصية حساسة",
          en: "Mistake: logs with secrets and sensitive personal data",
        },
        body: {
          ar: "أداة مراقبة تصبح تسريبًا واسع الوصول؛ تقنيع ومنع أسرار واحتفاظ محسوب.",
          en: "Monitoring tool becomes a widely accessible leak; masking, no secrets, calculated retention.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لوحة مناوبة متجر (Store On-Call Workbook)",
          en: "Exercise: store on-call Workbook",
        },
        prompt: {
          ar: "مؤشرات طلب وخطأ وزمن وتبعيات وطابور وكلفة وسجلات KQL محفوظة وتنبيهات بمالك.",
          en: "Request, error, latency, dependency, queue, cost indicators, saved KQL, alerts with owner.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nWorkbook: availability SLI, p90 latency, error rate by operation\nDependencies: SQL/Redis/payment latency and failures\nQueue oldest age + dead letter, cost by tag, security alerts\nSaved KQL: top errors 1h, slowest dependencies, one operation trace\nEOF",
          explanation: {
            ar: "لوحة مناوبة تجيب صحة مستخدم وسببًا محتملًا بسرعة.",
            en: "On-call Workbook answering user health and likely cause fast.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حقق بطء دفع بـKQL وتتبع (Diagnose Checkout Slowness)",
          en: "Exercise: diagnose checkout slowness with KQL and traces",
        },
        prompt: {
          ar: "زمن دفع ارتفع فجأة: استعلامات أخطاء وتبعيات وتتبع طلب واحد وخطة إصلاح وقياس بعدها.",
          en: "Checkout latency suddenly rose: error and dependency queries, one request trace, fix plan, measure after.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: 'az monitor log-analytics query --workspace $ID --analytics-query "\ndependencies | where timestamp > ago(2h)\n| summarize p90=percentile(duration,90), failures=countif(success==false) by target\n| order by p90 desc"',
          explanation: {
            ar: "تشخيص من عرض مستخدم لتبعية بطيئة بدليل.",
            en: "Diagnosis from user symptom to slow dependency with evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مقاييس وسجلات وتتبعات ثلاث إشارات قابلية ملاحظة.",
      "KQL وسجلات منظمة بمعرف ارتباط تشخص بسرعة.",
      "تنبيه قابل فعل بمالك ومهلة وخطوات تحقيق أولى.",
      "SLO وميزانية خطأ يوازنان إطلاقًا وموثوقية بتجربة مستخدم.",
      "صمت مراقبة قد يعني عمى، فنبض غياب بيانات تنبيه.",
    ],
    takeawaysEn: [
      "Metrics, logs, traces are the three observability signals.",
      "KQL and structured logs with correlation ID diagnose fast.",
      "An actionable alert has owner, deadline, first investigation steps.",
      "SLO and error budget balance release and reliability by user experience.",
      "Monitoring silence may mean blindness, so missing-data heartbeat alerts.",
    ],
    glossary: [
      {
        term: "مراقب Azure (Azure Monitor)",
        definition: {
          ar: "منصة مقاييس وسجلات وتنبيهات لموارد وتطبيقات Azure.",
          en: "Metrics, logs, and alerts platform for Azure resources and apps.",
        },
      },
      {
        term: "تحليلات السجلات (Log Analytics)",
        definition: {
          ar: "مساحة استعلام سجلات مركزية بلغة KQL.",
          en: "Central log query workspace with KQL language.",
        },
      },
      {
        term: "رؤى التطبيقات (Application Insights)",
        definition: {
          ar: "تتبع طلبات وتبعيات وأخطاء تطبيق وخرائط خدمة.",
          en: "Tracing app requests, dependencies, errors, and service maps.",
        },
      },
      {
        term: "لغة استعلام Kusto (KQL)",
        definition: {
          ar: "لغة استعلام سجلات بأنابيب تصفية وتجميع وربط ورسم.",
          en: "Log query language with filter, summarize, join, chart pipelines.",
        },
      },
      {
        term: "هدف مستوى خدمة (SLO)",
        definition: {
          ar: "هدف مستوى خدمة شهري لتجربة مستخدم مقاسة بمؤشر SLI.",
          en: "Monthly service-level objective for user experience measured by an SLI.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: observability at a glance\naz monitor log-analytics workspace list -g rg-observability --output table\naz monitor metrics alert list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "معالج خادم طبيعي لكن دفع مستخدمين يفشل بنسبة عالية. مراقبة ناقصة؟",
        questionEn:
          "Server CPU is normal but user checkout fails at a high rate. Missing monitoring?",
        optionsAr: [
          "قرص أكبر فقط",
          "تنبيه معالج أسرع",
          "حذف سجلات أخطاء",
          "أعراض مستخدم: معدل خطأ طلب وزمن وتوافر وتتبع تبعيات دفع",
        ],
        optionsEn: [
          "Only bigger disk",
          "Faster CPU alert",
          "Delete error logs",
          "User symptoms: request error rate, latency, availability, payment dependency traces",
        ],
        answer: 3,
        explanationAr: "قابلية ملاحظة تبدأ بتجربة مستخدم لا بانشغال خادم.",
        explanationEn:
          "Observability starts with user experience, not server busyness.",
      },
      {
        questionAr:
          "تنبيهات كاذبة كل ساعة جعلت فريقًا يتجاهل تنبيه حادث حقيقي. إصلاح تنبيه؟",
        questionEn:
          "Hourly false alerts made a team ignore a real incident alert. Alert fix?",
        optionsAr: [
          "تنبيهات أكثر حساسية",
          "إرسال لكل شركة",
          "عتبات ببيانات أساسية ومدة ومالك ومهلة وخطوات تحقيق وتجميع حادث",
          "إلغاء مراقبة",
        ],
        optionsEn: [
          "More sensitive alerts",
          "Send to whole company",
          "Baseline-tuned thresholds and duration, owner, deadline, investigation steps, incident grouping",
          "Disable monitoring",
        ],
        answer: 2,
        explanationAr: "تنبيه قابل فعل نادر وموثوق ومالك واضح.",
        explanationEn:
          "An actionable alert is rare, trusted, and clearly owned.",
      },
      {
        questionAr:
          "طلب واحد بطيء عبر واجهة وAPI وقاعدة ودفع وتريد أين ضاع زمن. أداة؟",
        questionEn:
          "One slow request across front, API, database, payment; where did time go? Tool?",
        optionsAr: [
          "مقياس معالج شهري",
          "تتبع Application Insights بمعرف عملية وتبعيات كل خدمة",
          "فاتورة كلفة",
          "سجل DNS فقط",
        ],
        optionsEn: [
          "Monthly CPU metric",
          "Application Insights trace with operation ID and each service dependency",
          "Cost bill",
          "DNS log only",
        ],
        answer: 1,
        explanationAr: "التتبع يرسم رحلة طلب واحد عبر خدمات وتبعياته.",
        explanationEn:
          "A trace maps one request journey across services and dependencies.",
      },
      {
        questionAr:
          "إطلاق استهلك نصف ميزانية خطأ شهرية في أسبوع. قرار SLO مهني؟",
        questionEn:
          "A release consumed half the monthly error budget in a week. Professional SLO decision?",
        optionsAr: [
          "تباطؤ إطلاق وتركيز موثوقية حتى تستقر ميزانية خطأ",
          "إطلاق أسرع لتعويض",
          "تجاهل SLO لأنه تعويض مزود",
          "رفع هدف بلا قياس",
        ],
        optionsEn: [
          "Slow releases and focus reliability until error budget stabilizes",
          "Release faster to compensate",
          "Ignore SLO as provider compensation",
          "Raise target without measurement",
        ],
        answer: 0,
        explanationAr: "ميزانية خطأ هامش فشل يقرر سرعة إطلاق مقابل موثوقية.",
        explanationEn:
          "Error budget is failure margin deciding release speed versus reliability.",
      },
    ],
  },
  {
    slug: "azure-reliability-disaster-recovery",
    titleAr:
      "الموثوقية واسترداد الكوارث: توافر ونسخ وفشل مناطق (Reliability & Disaster Recovery)",
    titleEn:
      "Reliability and disaster recovery: availability, backup, and Region failover",
    summaryAr:
      "تصميم ينجو من فشل: اتفاقيات SLA مركبة ومناطق توافر وأزواج مناطق، ونسخ احتياطي معزول واسترداد موقع، وأهداف RTO وRPO واستراتيجيات نسخ احتياطي وانتظار دافئ ونشط نشط، وفحوص صحة وتمارين فشل وفوضى مضبوطة ومراجعة موثوقية.",
    summaryEn:
      "Design that survives failure: composite SLAs, Availability Zones and Region Pairs, isolated backup and site recovery, RTO and RPO goals, backup-restore, warm standby, and active-active strategies, health checks, failure drills, controlled chaos, and reliability review.",
    duration: "60 دقيقة",
    source: "https://learn.microsoft.com/en-us/azure/reliability/overview",
    prerequisitesAr: [
      "إكمال وحدة التطبيقات الحديثة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the modern applications unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "حساب SLA مركب لسلسلة خدمات ونقطة فشل واحدة.",
      "اختيار استراتيجية استرداد بحسب RTO وRPO وكلفة.",
      "تصميم توافر مناطق وفشل منطقة ثانوية ببيانات متزامنة.",
      "عزل نسخ احتياطي عن فدية وحذف بصلاحيات مسروقة.",
      "تنفيذ تمرين فشل وفوضى مضبوطة وقياس استرداد فعلي.",
    ],
    objectivesEn: [
      "Calculate composite SLA for a service chain and single points of failure.",
      "Choose recovery strategy by RTO, RPO, and cost.",
      "Design zone availability and secondary-Region failover with synchronized data.",
      "Isolate backups from ransomware and stolen-permission deletion.",
      "Run failure and controlled chaos drills measuring actual recovery.",
    ],
    explanationAr: [
      "موثوقية (Reliability) قدرة نظام على أداء وظيفته باستمرار تحت فشل متوقع: آلة ومنطقة وتبعية وخطأ نشر وحمل ذروة. اتفاقية مستوى خدمة Azure (SLA) لكل خدمة وعد مالي، وSLA مركب سلسلة خدمات يضرب نسبها فتنخفض: واجهة وقاعدة وذاكرة كل 99.9 تعطي نحو 99.7 مجتمعة. نقطة فشل واحدة كقاعدة مفردة أو منطقة واحدة أو شهادة تنتهي تلغي تعدد نسخ واجهة.",
      "استراتيجيات استرداد كارثة (Disaster Recovery) سلم كلفة وسرعة: نسخ احتياطي واسترداد (Backup & Restore) أرخص وأبطأ بساعات، وانتظار بارد أو دافئ (Pilot Light/Warm Standby) نواة أو نسخة مصغرة في منطقة ثانوية تتوسع عند فشل، ونشط نشط متعدد مناطق (Active-Active) يخدم مستخدمين من منطقتين ببيانات متزامنة أو متعددة كتابة وأغلى تعقيدًا. اختيار بحسب RTO وقوف مقبول وRPO فقد بيانات وقيمة ساعة توقف عمل.",
      "بيانات أصعب جزء فشل منطقة: نسخ قاعدة جغرافي بتأخر نسخ (Replication Lag) يعني فقد معاملات أخيرة عند فشل، وكتابة متعددة مناطق تعارضات تحتاج حلًا، وملفات وتخزين بتكرار جغرافي ونسخ مستقل، وجلسات وذاكرة مؤقتة باردة في ثانوية تبطئ أول موجة مستخدمين. فشل واجهة بلا بيانات متزامنة وشهادات وDNS وأسرار وصلاحيات في ثانوية مسرحية استرداد.",
      "تمارين فشل (Failure Drills) وفوضى مضبوطة (Chaos Engineering) تحقن عطلًا محسوبًا في بيئة أو إنتاج مجدول: إيقاف نسخة ومنطقة توافر وتبعية دفع ورفع زمن قاعدة، وقياس كشف وتراجع وفشل تلقائي واسترداد واتصال فريق. نسخ معزول غير قابل تغيير بهويات منفصلة ينجو فدية وحذف. موثوقية بلا تمرين ومالك ومراجعة بعد حادث (Postmortem) بلا لوم ومهام إصلاح مغلقة وعود لا قدرة.",
    ],
    explanationEn: [
      "Reliability is a system performing continuously under expected failure: VM, zone, dependency, bad deployment, peak load. Each Azure service SLA is a financial promise; a composite SLA multiplies a chain, so front, database, and cache each 99.9 give about 99.7 combined. A single point of failure such as one database, one Region, or an expiring certificate cancels multiple front replicas.",
      "Disaster recovery strategies form a cost and speed ladder: backup and restore cheapest and slowest in hours; pilot light or warm standby a core or scaled-down copy in a secondary Region expanding on failure; active-active multi-Region serving users from two Regions with synchronized or multi-write data and highest complexity. Choose by acceptable RTO downtime, RPO data loss, and business value of an outage hour.",
      "Data is the hardest part of Region failure: geo-replicated database lag means losing last transactions on failover; multi-Region writes create conflicts needing resolution; files and storage need geo-redundancy and independent backup; sessions and cold cache in secondary slow the first user wave. Front failover without synchronized data, certificates, DNS, secrets, and permissions in secondary is recovery theater.",
      "Failure drills and controlled chaos engineering inject calculated faults in an environment or scheduled production: stop an instance, Availability Zone, payment dependency, raise database latency, measuring detection, rollback, automatic failover, recovery, and team communication. Isolated immutable backup with separate identities survives ransomware and deletion. Reliability without drills, owner, blameless postmortem, and closed remediation tasks is promise, not capability.",
    ],
    sections: [
      {
        title: {
          ar: "SLA مركب ونقاط فشل (Composite SLA & SPOF)",
          en: "Composite SLA and single points of failure",
        },
        paragraphs: {
          ar: [
            "ارسم سلسلة طلب كاملة: DNS وحافة وواجهة وتطبيق وقاعدة وذاكرة ودفع خارجي، ولكل حلقة SLA ونقطة فشل وبديل. تكرار واجهة بلا قاعدة منطقية أو نسخ جغرافي يرفع شكلًا لا توافرًا فعليًا. تبعية خارجية واحدة بلا مهلة وقاطع دائرة (Circuit Breaker) وبديل متدهور تسقط تطبيقك معها. صمم تدهورًا رشيقًا (Graceful Degradation): متجر يعرض كتالوجًا بلا توصيات عند عطل ذكاء، ويقبل طلبًا لمعالجة لاحقة عند عطل دفع مؤقت بوعي مالي.",
          ],
          en: [
            "Draw the full request chain: DNS, edge, front, app, database, cache, external payment; each link SLA, failure point, alternative. Replicating front without zone-redundant database or geo-replication raises appearance, not actual availability. One external dependency without timeout, circuit breaker, and degraded fallback drops your app with it. Design graceful degradation: a store shows catalog without recommendations when AI fails and queues orders for later processing during temporary payment outage with financial awareness.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nComposite SLA = 0.999 (front) x 0.999 (db) x 0.999 (cache) ~= 0.997\nSPOF review: single DB? single Region? expiring cert? one payment provider?\nDegraded mode: catalog read-only, queue orders, clear user message\nEOF",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الموثوقية واسترداد الكوارث: توافر ونسخ وفشل مناطق.",
            en: "A runnable, reviewable practical example for: Reliability and disaster recovery: availability, backup, and Region failover.",
          },
          expectedOutput: "composite ~= 99.7%",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "أقوى حلقة لا تنقذ سلسلة فيها نقطة فشل واحدة مكشوفة.",
            en: "The strongest link cannot save a chain with one exposed single point of failure.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي استراتيجية استرداد؟ (Decision Guide)",
            en: "Decision: which recovery strategy?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "نسخ واسترداد",
                "تطبيق داخلي يقبل وقوف ساعات وفقدًا محسوبًا",
                "أبطأ استرداد وأرخص",
              ],
              cellsEn: [
                "Backup and restore",
                "Internal app accepting hours downtime and calculated loss",
                "Slowest recovery, cheapest",
              ],
            },
            {
              cellsAr: [
                "انتظار دافئ",
                "متجر موسمي يحتاج دقائق لعشرات دقائق استرداد",
                "نسخة ثانوية مصغرة وتوسع عند فشل",
              ],
              cellsEn: [
                "Warm standby",
                "Seasonal store needing minutes to tens of minutes recovery",
                "Scaled-down secondary expanding on failure",
              ],
            },
            {
              cellsAr: [
                "نشط نشط متعدد مناطق",
                "منصة عالمية لا تقبل وقوف منطقة وفقدًا شبه صفر",
                "تعارض بيانات وكلفة وتعقيد قصوى",
              ],
              cellsEn: [
                "Active-active multi-Region",
                "Global platform accepting no Region downtime, near-zero loss",
                "Data conflicts, cost, maximum complexity",
              ],
            },
            {
              cellsAr: [
                "مناطق توافر فقط",
                "عطل مركز بيانات داخل منطقة بلا كارثة جغرافية",
                "لا ينجو من عطل منطقة كاملة",
              ],
              cellsEn: [
                "Availability Zones only",
                "Data-center failure inside a Region, no geographic disaster",
                "Does not survive whole-Region failure",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استراتيجية استرداد بكلفة عمل (Recovery by Business Cost)",
          en: "Recovery strategy by business cost",
        },
        paragraphs: {
          ar: [
            "احسب قيمة ساعة توقف وفقد ساعة بيانات: تطبيق داخلي يقبل استرداد ساعات بنسخ احتياطي، ومتجر موسمي يبرر انتظارًا دافئًا، وبنك أو منصة عالمية نشط نشط. منطقة ثانوية بزوج منطقة أو جغرافيا قانونية، وبيانات وشهادات وأسرار وصلاحيات وخطوط نشر جاهزة فيها، وتوسع تلقائي عند فشل بحد ميزانية. استرداد لم يُختبر بزمن فعلي رقم RTO تسويقي لا هندسي.",
          ],
          en: [
            "Calculate value of an outage hour and losing an hour of data: an internal app accepts hours restore from backup, a seasonal store justifies warm standby, a bank or global platform active-active. Secondary Region as Region Pair or legal geography, with data, certificates, secrets, permissions, and pipelines ready there, autoscaling on failover within budget. Recovery untested with actual time is a marketing RTO, not engineering.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az backup vault list -g rg-shop-prod --output table\naz sql db replica list -g rg-shop-prod --server sql-shop -n sqldb-shop --output table\naz afd origin-group list -g rg-shop-prod --profile-name fd-shop --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الموثوقية واسترداد الكوارث: توافر ونسخ وفشل مناطق.",
            en: "A runnable, reviewable practical example for: Reliability and disaster recovery: availability, backup, and Region failover.",
          },
          expectedOutput: "geo-replica  Online",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "اشترِ سرعة استرداد بقيمة توقف عملك، لا بخوف عام أو شعار صفر فقد.",
            en: "Buy recovery speed by your business outage value, not general fear or zero-loss slogan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين فشل وفوضى ومراجعة حادث (Drills & Postmortem)",
          en: "Failure drills, chaos, and postmortem",
        },
        paragraphs: {
          ar: [
            "تمرين ربعي مجدول بسيناريو ومالك وحدود إيقاف واتصال مستخدمين: إخلاء منطقة توافر، فشل منطقة، حذف نسخ محاكى، انتهاء شهادة. قس كشفًا وقرارًا وفشلًا واستردادًا وفقد بيانات فعليًا وقارن RTO وRPO. مراجعة بعد حادث بلا لوم بخط زمني وسبب جذري ومهام مالك ومهلة وإغلاق مثبت. فوضى بلا حدود ومراقبة وتراجع فوري تخريب لا هندسة موثوقية.",
          ],
          en: [
            "A scheduled quarterly drill with scenario, owner, stop limits, user communication: evacuate an Availability Zone, fail a Region, simulate backup deletion, expire a certificate. Measure detection, decision, failover, recovery, and actual data loss against RTO and RPO. Blameless postmortem with timeline, root cause, owned tasks with deadlines and proven closure. Chaos without limits, monitoring, and immediate rollback is sabotage, not reliability engineering.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nDrill: fail primary Region in staging, Front Door shifts to secondary\nMeasure: detect 2m, decide 5m, traffic shift 8m, data lag 40s\nCompare RTO 15m / RPO 5m, postmortem tasks with owners and dates\nEOF",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الموثوقية واسترداد الكوارث: توافر ونسخ وفشل مناطق.",
            en: "A runnable, reviewable practical example for: Reliability and disaster recovery: availability, backup, and Region failover.",
          },
          expectedOutput: "drill RTO 15m  RPO 40s",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "تمرين فشل يكشف شهادة أو سرًا أو صلاحية ناقصة في ثانوية قبل كارثة حقيقية.",
            en: "A failure drill reveals a missing certificate, secret, or permission in secondary before a real disaster.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعدد واجهة وقاعدة نقطة فشل واحدة",
          en: "Mistake: replicated front, single-point database",
        },
        body: {
          ar: "توافر شكلي يسقط بعطل قاعدة أو منطقة؛ تكرار منطقي ونسخ جغرافي وفحص سلسلة كاملة.",
          en: "Apparent availability falls with database or Region failure; zone redundancy, geo-replication, full-chain review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة استرداد لم تُختبر بزمن فعلي",
          en: "Mistake: recovery plan untested with actual time",
        },
        body: {
          ar: "شهادة أو سر أو صلاحية ناقصة في ثانوية تكتشف في كارثة؛ تمرين ربعي موثق.",
          en: "Missing certificate, secret, or permission in secondary discovered in disaster; quarterly documented drill.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ احتياطي تصلها صلاحيات إنتاج وفدية",
          en: "Mistake: backups reachable by production permissions and ransomware",
        },
        body: {
          ar: "حذف نسخ ثم تشفير إنتاج؛ عزل وعدم تغيير وهويات منفصلة وحذف ناعم.",
          en: "Delete backups then encrypt production; isolation, immutability, separate identities, soft delete.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم استرداد متجر موسمي (Seasonal Store Recovery)",
          en: "Exercise: design seasonal store recovery",
        },
        prompt: {
          ar: "RTO ساعة وRPO خمس دقائق وميزانية متوسطة: استراتيجية ومنطقة ثانوية وبيانات وشهادات وتمرين فشل.",
          en: "One-hour RTO, five-minute RPO, medium budget: strategy, secondary Region, data, certificates, failure drill.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nWarm standby secondary: scaled-down app, geo-replicated SQL, Front Door failover\nSecrets/certs/permissions/pipelines pre-provisioned in secondary\nQuarterly drill: shift traffic, measure RTO/RPO, postmortem tasks\nIsolated immutable backup in separate subscription for ransomware\nEOF",
          explanation: {
            ar: "استرداد بكلفة تناسب قيمة توقف متجر موسمي.",
            en: "Recovery cost fitting seasonal store outage value.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة نقاط فشل سلسلة طلب (Request Chain SPOF Review)",
          en: "Exercise: request-chain single-point review",
        },
        prompt: {
          ar: "ارسم DNS وحافة وواجهة وتطبيق وقاعدة وذاكرة ودفع، واحسب SLA مركبًا وبديل تدهور لكل حلقة.",
          en: "Draw DNS, edge, front, app, database, cache, payment; calculate composite SLA and degraded fallback per link.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nChain SLA product, mark SPOF: single DB, one Region, cert expiry, payment provider\nFix: zone-redundant DB, geo-replica, auto cert renewal, payment queue + circuit breaker\nDegraded: read-only catalog, clear banner, no silent data loss\nEOF",
          explanation: {
            ar: "موثوقية سلسلة كاملة لا خدمة واحدة متفائلة.",
            en: "Reliability of the whole chain, not one optimistic service.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SLA مركب يضرب سلسلة، ونقطة فشل واحدة تلغي تعددًا.",
      "استراتيجية استرداد بRTO وRPO وقيمة ساعة توقف.",
      "بيانات وشهادات وأسرار ثانوية أصعب من فشل واجهة.",
      "نسخ معزول غير قابل تغيير ينجو فدية وحذفًا مسروقًا.",
      "تمرين فشل مقاس ومراجعة بلا لوم يحولان خطة لقدرة.",
    ],
    takeawaysEn: [
      "Composite SLA multiplies a chain; one failure point cancels replication.",
      "Recovery strategy follows RTO, RPO, and outage-hour value.",
      "Secondary data, certificates, and secrets are harder than front failover.",
      "Isolated immutable backup survives ransomware and stolen deletion.",
      "Measured failure drills and blameless postmortems turn plans into capability.",
    ],
    glossary: [
      {
        term: "موثوقية (Reliability)",
        definition: {
          ar: "أداء نظام باستمرار تحت فشل متوقع وحمل وخطأ نشر.",
          en: "System performing continuously under expected failure, load, bad deployment.",
        },
      },
      {
        term: "SLA مركب (Composite SLA)",
        definition: {
          ar: "حاصل ضرب اتفاقيات سلسلة خدمات يعتمد عليها طلب.",
          en: "Product of SLAs in a service chain a request depends on.",
        },
      },
      {
        term: "انتظار دافئ (Warm Standby)",
        definition: {
          ar: "نسخة ثانوية مصغرة جاهزة تتوسع عند فشل أساسية.",
          en: "Scaled-down secondary copy ready to expand on primary failure.",
        },
      },
      {
        term: "نشط نشط (Active-Active)",
        definition: {
          ar: "منطقتان تخدمان مستخدمين معًا ببيانات متزامنة أو متعددة كتابة.",
          en: "Two Regions serving users together with synchronized or multi-write data.",
        },
      },
      {
        term: "تمرين فوضى (Chaos Drill)",
        definition: {
          ar: "حقن عطل مضبوط مجدول لقياس كشف واسترداد وتراجع.",
          en: "Controlled scheduled fault injection measuring detection, recovery, rollback.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: reliability building blocks\naz sql db replica list -g rg-shop-prod --server sql-shop -n sqldb-shop --output table\naz backup vault list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "واجهة بثلاث نسخ وقاعدة مفردة في منطقة واحدة سقطت بعطل قاعدة. درس موثوقية؟",
        questionEn:
          "Front with three replicas and a single database in one Region fell on database failure. Reliability lesson?",
        optionsAr: [
          "نقطة فشل واحدة في سلسلة تلغي تعدد واجهة؛ قاعدة منطقية ونسخ جغرافي ومراجعة سلسلة",
          "نسخ واجهة أكثر فقط",
          "شهادة TLS أطول",
          "ذاكرة Redis أكبر",
        ],
        optionsEn: [
          "One failure point in a chain cancels front replication; zone-redundant database, geo-replication, chain review",
          "Only more front replicas",
          "Longer TLS certificate",
          "Bigger Redis cache",
        ],
        answer: 0,
        explanationAr: "SLA مركب وسلسلة كاملة يقرران توافرًا فعليًا.",
        explanationEn:
          "Composite SLA and the whole chain decide actual availability.",
      },
      {
        questionAr:
          "تطبيق داخلي يقبل وقوف ساعات وفقد ساعة وميزانية صغيرة. استراتيجية استرداد؟",
        questionEn:
          "An internal app accepts hours downtime, one-hour loss, small budget. Recovery strategy?",
        optionsAr: [
          "نشط نشط عالمي كامل",
          "ثلاث مناطق نشطة كتابة",
          "نسخ احتياطي معزول واسترداد مختبر لمنطقة ثانوية عند كارثة",
          "بلا نسخ احتياطي",
        ],
        optionsEn: [
          "Full global active-active",
          "Three active-write Regions",
          "Isolated backup and tested restore to a secondary Region in disaster",
          "No backup",
        ],
        answer: 2,
        explanationAr: "اشتر سرعة استرداد بقيمة توقف عمل لا بشعار صفر فقد.",
        explanationEn:
          "Buy recovery speed by business outage value, not zero-loss slogan.",
      },
      {
        questionAr:
          "فشل منطقة ثانوية في تمرين فشل لشهادة منتهية وسر ناقص وصلاحية غائبة. قيمة تمرين؟",
        questionEn:
          "Secondary Region failed a drill on expired certificate, missing secret, absent permission. Drill value?",
        optionsAr: [
          "إثبات خطة ورقية كاملة",
          "إلغاء منطقة ثانوية",
          "حذف مراقبة",
          "كشف فجوات استرداد قبل كارثة حقيقية وقياس RTO فعلي ومهام إصلاح",
        ],
        optionsEn: [
          "Proving paper plan complete",
          "Cancel secondary Region",
          "Remove monitoring",
          "Revealing recovery gaps before a real disaster, measuring actual RTO, remediation tasks",
        ],
        answer: 3,
        explanationAr: "تمرين مقاس يحول خطة استرداد من وعد لقدرة مثبتة.",
        explanationEn:
          "A measured drill turns a recovery plan from promise to proven capability.",
      },
      {
        questionAr:
          "فدية حذفت نسخًا بصلاحيات إنتاج ثم شفرت بيانات. دفاع استرداد ناقص؟",
        questionEn:
          "Ransomware deleted backups with production permissions then encrypted data. Missing recovery defense?",
        optionsAr: [
          "نسخ أكثر بصلاحيات نفسها",
          "نسخ معزول غير قابل تغيير بهويات منفصلة وحذف ناعم في اشتراك منفصل",
          "كلمة مرور أطول فقط",
          "لقطات في مجموعة إنتاج نفسها",
        ],
        optionsEn: [
          "More backups with same permissions",
          "Isolated immutable backup with separate identities and soft delete in a separate subscription",
          "Only longer password",
          "Snapshots in same production group",
        ],
        answer: 1,
        explanationAr: "النسخ يجب أن تنجو من اختراق هوية إنتاج نفسها.",
        explanationEn:
          "Backups must survive compromise of the production identity itself.",
      },
    ],
  },
];
