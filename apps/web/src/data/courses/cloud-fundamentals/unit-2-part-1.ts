import type { CourseLesson } from "@/data/course-types";

export const cloudUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "identity-and-access-iam",
    titleAr: "الهوية والصلاحيات (IAM): من يستطيع فعل ماذا على أي مورد؟",
    titleEn: "Identity and access (IAM): who can do what on which resource?",
    summaryAr:
      "إدارة الهوية والوصول (IAM) بوابة كل شيء سحابي: مستخدمون ومجموعات وأدوار (Roles) وسياسات (Policies) تحدد المسموح والممنوع بدقة مورد وفعل وشرط. نتعلم أقل امتياز (Least Privilege)، والمصادقة متعددة العوامل (MFA)، وصلاحيات مؤقتة للخدمات بدل مفاتيح دائمة، وتنظيم الحسابات والمشاريع، وكيف تمنع أشهر كارثة سحابية: مفتاح مسرب بصلاحيات مدير.",
    summaryEn:
      "Identity and access management (IAM) gates everything cloud: users, groups, roles, and policies defining allowed and denied by resource, action, and condition. We learn least privilege, multi-factor authentication (MFA), temporary service credentials instead of permanent keys, organizing accounts and projects, and how to prevent the most famous cloud disaster: a leaked key with admin rights.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
    prerequisitesAr: [
      "دروس سابقة: شبكات ومجموعات أمان كطبقة حماية شبكية.",
      "فرق مبدئي بين مصادقة (من أنت) وتفويض (ما المسموح).",
      "لا حساب مطلوب؛ السياسات أمثلة JSON للقراءة والتحليل.",
    ],
    prerequisitesEn: [
      "Previous lessons: networking and security groups as network protection.",
      "Basic difference between authentication (who you are) and authorization (what is allowed).",
      "No account needed; policies are JSON examples to read and analyze.",
    ],
    objectivesAr: [
      "التمييز بين مستخدم ومجموعة ودور وسياسة في IAM.",
      "كتابة سياسة أقل امتياز بفعل ومورد وشرط محددين.",
      "استخدام أدوار بصلاحيات مؤقتة للخدمات بدل مفاتيح دائمة.",
      "حماية الحساب الجذري والبشري بـMFA واتحاد هوية (SSO).",
      "تنظيم حسابات ومشاريع منفصلة للإنتاج والتجربة والفوترة.",
    ],
    objectivesEn: [
      "Distinguish user, group, role, and policy in IAM.",
      "Write a least-privilege policy with specific action, resource, and condition.",
      "Use roles with temporary credentials for services instead of permanent keys.",
      "Protect root and human accounts with MFA and federated SSO.",
      "Organize separate accounts/projects for production, experiment, and billing.",
    ],
    explanationAr: [
      "المصادقة (Authentication) تثبت من أنت: كلمة مرور وMFA أو اتحاد هوية من مزود شركتك. التفويض (Authorization) يقرر ما تستطيع فعله: سياسات (Policies) تسمح أو تمنع أفعالًا على موارد بشروط. مستخدم بشري يدخل لوحة التحكم، ومجموعة (Group) تجمع مستخدمين بصلاحيات واحدة، ودور (Role) هوية مؤقتة تتقمصها خدمة أو شخص لزمن محدود بلا كلمة مرور دائمة.",
      "أقل امتياز (Least Privilege) يعني كل هوية تأخذ فقط ما تحتاجه لعملها: مطور يقرأ سجلات بيئة التجربة لا يحذف قاعدة إنتاج، وتطبيق يقرأ حاوية صور واحدة لا يدير الحساب كله. ابدأ بالمنع، أضف المسموح بدقة فعل ومورد، وراجع الصلاحيات غير المستخدمة دوريًا فاحذفها. صلاحية «مدير كامل» للراحة دين أمني يسدد عند أول تسريب.",
      "الخدمات لا تحتاج مفاتيح دائمة محفوظة في كود أو ملف إعدادات؛ تأخذ دورًا (Role) بصلاحيات مؤقتة تتجدد آليًا وتختفي بانتهاء الجلسة. مفتاح دائم مسرب في مستودع عام يمنح المهاجم حسابك حتى تكتشفه؛ صلاحية مؤقتة مسربة تنتهي خلال ساعة. لذلك: لا مفاتيح في كود أبدًا، وأسرار في مدير أسرار، وتدوير آلي، وتنبيه عند إنشاء مفتاح جديد.",
      "تنظيم الحسابات حدود أمان وفوترة: حساب إنتاج منفصل عن تجربة، وحساب أرشيف ونسخ منفصل، وسياسات تنظيمية تمنع أفعالًا خطرة في كل الحسابات كإيقاف التسجيل أو فتح تخزين عام. الحساب الجذري (Root) لا يستخدم يوميًا أبدًا: MFA قوي، بلا مفاتيح، ويُقفل لطوارئ فقط. البشر يدخلون باتحاد هوية (SSO) من حساب الشركة فيُعطل مغادر بضغطة واحدة من مكان واحد.",
    ],
    explanationEn: [
      "Authentication proves who you are: password plus MFA or federated identity from your company provider. Authorization decides what you may do: policies allow or deny actions on resources under conditions. A human user signs into the console, a group bundles users with shared permissions, and a role is a temporary identity assumed by a service or person for a limited time with no permanent password.",
      "Least privilege means each identity gets only what its work needs: a developer reading experiment logs cannot delete a production database; an app reading one image bucket cannot administer the whole account. Start from deny, add allowed precisely by action and resource, and review unused permissions periodically to remove them. 'Full admin' for convenience is security debt repaid at the first leak.",
      "Services need no permanent keys stored in code or config files; they take a role with temporary credentials that auto-renew and vanish when the session ends. A permanent key leaked in a public repo grants an attacker your account until you notice; a leaked temporary credential expires within an hour. Therefore: never keys in code, secrets in a secrets manager, automatic rotation, and an alert when a new key is created.",
      "Account organization is a security and billing boundary: production separate from experiment, archive and backup account separate, and organization policies forbidding dangerous actions across all accounts such as disabling logging or opening public storage. The root account is never used daily: strong MFA, no keys, locked for emergencies only. Humans sign in via SSO federation from the company account, so a leaver is disabled with one click in one place.",
    ],
    sections: [
      {
        title: {
          ar: "سياسة أقل امتياز مقروءة سطرًا سطرًا",
          en: "A least-privilege policy read line by line",
        },
        paragraphs: {
          ar: [
            "سياسة تسمح بقراءة كائنات حاوية صور واحدة فقط: فعل GetObject، مورد مسار الحاوية، وشرط اتصال مشفر. لا حذف، لا حاويات أخرى، لا إدارة حساب. عند مراجعة سياسة اسأل: أي فعل؟ على أي مورد؟ بأي شرط؟ ومن يستطيع تقمصها؟ سياسة فيها نجمة في الفعل والمورد معًا مدير مقنّع مهما كان اسمها.",
            "المنع الصريح (Explicit Deny) يتغلب على أي سماح: استخدمه لحراسة الكوارث كحذف نسخ احتياطية أو إيقاف سجلات التدقيق حتى لو امتلكت هوية سماحًا واسعًا بالخطأ.",
          ],
          en: [
            "A policy allowing reading objects in one image bucket only: action GetObject, resource the bucket path, condition encrypted connection. No delete, no other buckets, no account administration. Reviewing a policy ask: which action, on which resource, under what condition, and who can assume it? A policy with stars in both action and resource is a disguised admin whatever its name.",
            "Explicit deny overrides any allow: use it to guard disasters such as deleting backups or stopping audit logs even if an identity mistakenly holds broad allow.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "Version": "2012-10-17",\n  "Statement": [{\n    "Effect": "Allow",\n    "Action": ["s3:GetObject"],\n    "Resource": ["arn:aws:s3:::store-images/*"],\n    "Condition": {"Bool": {"aws:SecureTransport": "true"}}\n  }]\n}',
          explanation: {
            ar: "سياسة قراءة حاوية واحدة بشرط تشفير، نموذج أقل امتياز.",
            en: "One-bucket read policy with encryption condition: least-privilege model.",
          },
          expectedOutput: "Allow s3:GetObject on store-images/* over TLS only",
        },
        table: {
          title: {
            ar: "قرار: أي هوية لأي فاعل؟",
            en: "Decision: which identity for which actor?",
          },
          headers: {
            ar: ["الفاعل", "الهوية", "السبب"],
            en: ["Actor", "Identity", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مطور بشري",
                "SSO + MFA ودور محدود",
                "تعطيل فوري عند المغادرة",
              ],
              cellsEn: [
                "Human developer",
                "SSO + MFA, limited role",
                "Instant disable on leaving",
              ],
            },
            {
              cellsAr: [
                "تطبيق على خادم",
                "دور خدمة مؤقت",
                "بلا مفاتيح دائمة في كود",
              ],
              cellsEn: [
                "App on a server",
                "Temporary service role",
                "No permanent keys in code",
              ],
            },
            {
              cellsAr: [
                "خط نشر CI/CD",
                "دور مؤقت باتحاد OIDC",
                "صلاحية نشر قصيرة العمر",
              ],
              cellsEn: [
                "CI/CD pipeline",
                "Temporary role via OIDC federation",
                "Short-lived deploy permission",
              ],
            },
            {
              cellsAr: [
                "حساب جذري Root",
                "مقفل بـMFA للطوارئ",
                "لا استخدام يومي إطلاقًا",
              ],
              cellsEn: [
                "Root account",
                "Locked with MFA for emergencies",
                "Never daily use",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الصلاحية الواسعة المؤقتة تُنسى",
            en: "Note: temporary broad permission gets forgotten",
          },
          body: {
            ar: "منح مدير كامل «لساعة إصلاح» بلا انتهاء آلي يبقى سنوات؛ اجعل المؤقت مؤقتًا تقنيًا بانتهاء صلاحية لا بوعد بشري.",
            en: "Granting full admin 'for an hour of fixing' without automatic expiry stays for years; make temporary technically temporary with expiration, not a human promise.",
          },
        },
      },
      {
        title: {
          ar: "مفاتيح مسربة: الكارثة الأشهر ووقايتها",
          en: "Leaked keys: the famous disaster and its prevention",
        },
        paragraphs: {
          ar: [
            "سيناريو متكرر: مطور يدفع مفتاحًا سحابيًا في مستودع عام بالخطأ، بوتات تمسح المستودعات في دقائق، ومهاجم يطلق خوادم تعدين عملات بفاتورة آلاف الدولارات قبل أن يستيقظ الفريق. الوقاية طبقات: لا مفاتيح دائمة أصلًا، فحص أسرار آلي قبل الدفع وفي المستودع، تنبيه فوترة ونشاط شاذ، وصلاحيات ضيقة تحد الضرر إن تسرب شيء.",
            "عند تسريب مفتاح: عطّله فورًا قبل التحقيق، راجع سجلات التدقيق لما فُعل به، دوّر كل سر قريب، ثم أصلح العملية التي سمحت بالتسريب. حذف المفتاح من المستودع وحده لا يكفي؛ التاريخ والنسخ يحتفظان به وقد نُسخ أصلًا.",
          ],
          en: [
            "A repeated scenario: a developer accidentally pushes a cloud key to a public repo, bots scan repos within minutes, and an attacker launches crypto-mining servers billing thousands before the team wakes. Prevention is layered: no permanent keys at all, automated secret scanning before push and in the repo, billing and anomaly alerts, and narrow permissions limiting damage if something leaks.",
            "On key leak: disable it immediately before investigating, review audit logs for what it did, rotate every nearby secret, then fix the process that allowed the leak. Deleting the key from the repo alone is insufficient; history and copies retain it and it may already be copied.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Secret hygiene checks before pushing code\n# 1) scan staged changes for key-like patterns (example)\ngit diff --cached | grep -E 'AKIA[0-9A-Z]{16}|BEGIN.*PRIVATE KEY' && echo 'STOP: secret found' || echo 'clean'\n# 2) keep secrets in a secrets manager, never in .env committed to git",
          explanation: {
            ar: "فحص أسرار قبل الدفع خط دفاع أخير لا أول.",
            en: "Secret scanning before push is a last defense line, not the first.",
          },
          expectedOutput: "clean",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راجع الصلاحيات غير المستخدمة ربع سنويًا",
            en: "Tip: review unused permissions quarterly",
          },
          body: {
            ar: "تقارير آخر استخدام تكشف صلاحيات منحتها لمشروع انتهى؛ حذفها يقلص سطح الهجوم بلا أثر تشغيلي.",
            en: "Last-used reports reveal permissions granted for a finished project; removing them shrinks attack surface with no operational impact.",
          },
        },
      },
      {
        title: {
          ar: "تنظيم الحسابات والمشاريع حدودًا",
          en: "Organizing accounts and projects as boundaries",
        },
        paragraphs: {
          ar: [
            "حساب واحد لكل شيء يعني خطأ تجربة قد يحذف إنتاجًا وفاتورة مختلطة لا تُنسب لفريق. التنظيم المحترف: حساب إنتاج، حساب تجربة وتطوير، حساب نسخ وأرشيف، وربما حساب شبكة وأمن مركزي، تحت منظمة بسياسات حراسة وفوترة مجمعة وخصومات. في Azure وGoogle Cloud تقابلها اشتراكات ومشاريع ومجلدات بفكرة الحدود نفسها.",
            "حدود الحساب أقوى من سياسة داخل حساب: اختراق تجربة لا يعبر لإنتاج إن لم توجد صلاحيات عابرة مقصودة وموثقة. صمم العبور بين الحسابات كأبواب قليلة مراقبة لا جسور مفتوحة.",
          ],
          en: [
            "One account for everything means an experiment mistake can delete production and a mixed bill attributable to no team. Professional organization: production account, experiment/development account, backup/archive account, perhaps central network/security account, under an organization with guardrail policies and consolidated billing. In Azure and Google Cloud, subscriptions, projects, and folders carry the same boundary idea.",
            "An account boundary is stronger than a policy inside an account: experiment compromise does not cross to production unless deliberate documented cross permissions exist. Design cross-account passage as few monitored doors, not open bridges.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Account boundary sketch\ncat > accounts.txt <<'EOF'\norg\n|-- prod        (locked down, MFA, audit)\n|-- dev/test    (free to experiment, budget cap)\n|-- backup      (object lock, no prod delete rights)\n`-- security    (central logs, guardrails)\nEOF\ncat accounts.txt",
          explanation: {
            ar: "مخطط حسابات بحدود أمان وفوترة واضحة.",
            en: "Account sketch with clear security and billing boundaries.",
          },
          expectedOutput: "org / prod / dev-test / backup / security",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: لا تستخدم الحساب الجذري يوميًا",
            en: "Warning: never use the root account daily",
          },
          body: {
            ar: "الجذري يتجاوز أغلب السياسات؛ اختراقه نهاية الحساب. MFA قوي، بلا مفاتيح، دخول طوارئ موثق فقط.",
            en: "Root bypasses most policies; its compromise ends the account. Strong MFA, no keys, documented emergency access only.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: مدير كامل لكل الفريق للراحة",
          en: "Mistake: full admin for the whole team for convenience",
        },
        body: {
          ar: "تسريب حساب واحد يصبح كارثة حساب كامل؛ أدوار ضيقة بحسب العمل.",
          en: "One leaked account becomes a whole-account disaster; narrow roles by job.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفاتيح دائمة داخل الكود",
          en: "Mistake: permanent keys inside code",
        },
        body: {
          ar: "الكود يُنسخ ويُسرب؛ أدوار مؤقتة ومدير أسرار بدلًا منها.",
          en: "Code gets copied and leaked; temporary roles and a secrets manager instead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب واحد للإنتاج والتجربة",
          en: "Mistake: one account for production and experiment",
        },
        body: {
          ar: "خطأ تجربة يطال الإنتاج والفاتورة تختلط؛ افصل الحدود.",
          en: "Experiment errors hit production and billing mixes; separate boundaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب سياسة أقل امتياز",
          en: "Exercise: write a least-privilege policy",
        },
        prompt: {
          ar: "تطبيق يحتاج قراءة وكتابة كائنات حاوية فواتير واحدة فقط عبر TLS، بلا حذف. اكتب سياسة JSON وراجعها بأسئلة الفعل والمورد والشرط.",
          en: "An app needs read/write objects in one invoices bucket only over TLS, no delete. Write a JSON policy and review it with action/resource/condition questions.",
        },
        requirements: {
          ar: ["فعلان محددان ومورد واحد وشرط تشفير ولا حذف."],
          en: [
            "Two specific actions, one resource, encryption condition, no delete.",
          ],
        },
        hint: {
          ar: "ابدأ بالمنع وأضف فقط ما يحتاجه العمل فعلًا.",
          en: "Start from deny and add only what the work truly needs.",
        },
        solution: {
          language: "json",
          code: '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":["s3:GetObject","s3:PutObject"],"Resource":["arn:aws:s3:::store-invoices/*"],"Condition":{"Bool":{"aws:SecureTransport":"true"}}}]}',
          explanation: {
            ar: "سياسة ضيقة تجعل اختراق التطبيق محدود الضرر.",
            en: "A narrow policy makes app compromise limited in damage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة استجابة لتسريب مفتاح",
          en: "Exercise: leaked-key response plan",
        },
        prompt: {
          ar: "اكتشفت مفتاحًا سحابيًا في مستودع عام منذ ساعة. رتب خطواتك الخمس الأولى وعلل ترتيبها.",
          en: "You discovered a cloud key in a public repo from an hour ago. Order your first five steps and justify the order.",
        },
        requirements: {
          ar: ["تعطيل فوري قبل تحقيق، ثم سجلات وتدوير وإصلاح عملية."],
          en: [
            "Immediate disable before investigation, then logs, rotation, process fix.",
          ],
        },
        hint: {
          ar: "إيقاف النزيف قبل تشخيص سببه.",
          en: "Stop the bleeding before diagnosing its cause.",
        },
        solution: {
          language: "bash",
          code: "cat > leak-response.txt <<'EOF'\n1 disable key NOW\n2 audit logs: what did it do?\n3 rotate nearby secrets\n4 check billing / rogue resources, delete them\n5 fix process: secret scanning + no permanent keys\nEOF\ncat leak-response.txt",
          explanation: {
            ar: "الترتيب يحد الضرر قبل فهم القصة كاملة.",
            en: "Ordering limits damage before understanding the full story.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصادقة من أنت وتفويض ما المسموح؛ IAM يدير الاثنين.",
      "أقل امتياز: فعل ومورد وشرط محددون، ومراجعة دورية للحذف.",
      "أدوار مؤقتة للخدمات بدل مفاتيح دائمة في كود.",
      "الجذري مقفل بـMFA للطوارئ والبشر عبر SSO.",
      "حسابات منفصلة حدود أمان وفوترة أقوى من سياسات داخلية.",
    ],
    takeawaysEn: [
      "Authentication is who you are, authorization what is allowed; IAM manages both.",
      "Least privilege: specific action, resource, condition, with periodic removal review.",
      "Temporary roles for services instead of permanent keys in code.",
      "Root locked with MFA for emergencies, humans via SSO.",
      "Separate accounts are security and billing boundaries stronger than internal policies.",
    ],
    glossary: [
      {
        term: "إدارة الهوية والوصول (IAM)",
        definition: {
          ar: "منظومة هويات وسياسات تحدد المسموح والممنوع.",
          en: "Identities and policies defining allowed and denied.",
        },
      },
      {
        term: "الدور (Role)",
        definition: {
          ar: "هوية مؤقتة تتقمصها خدمة أو شخص لزمن محدود.",
          en: "Temporary identity assumed by a service or person for limited time.",
        },
      },
      {
        term: "أقل امتياز (Least Privilege)",
        definition: {
          ar: "منح فقط الصلاحيات اللازمة للعمل المحدد.",
          en: "Granting only permissions needed for the specific work.",
        },
      },
      {
        term: "المصادقة متعددة العوامل (MFA)",
        definition: {
          ar: "عامل ثانٍ بجانب كلمة المرور لإثبات الهوية.",
          en: "A second factor beside password to prove identity.",
        },
      },
      {
        term: "اتحاد الهوية (SSO Federation)",
        definition: {
          ar: "دخول بحساب الشركة المركزي لكل الخدمات.",
          en: "Signing in with the central company account to all services.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Policy review questions\npolicy={'action':'s3:GetObject','resource':'store-images/*','condition':'TLS only'}\nfor k,v in policy.items(): print(k,':',v)",
    quiz: [
      {
        questionAr: "تطبيق يحتاج قراءة حاوية صور واحدة. الصلاحية الصحيحة؟",
        questionEn:
          "An app needs to read one image bucket. Correct permission?",
        optionsAr: [
          "مفتاح مدير كامل في الكود",
          "حساب جذري مشترك",
          "دور مؤقت بسياسة قراءة تلك الحاوية فقط",
          "صلاحية حذف كل الحاويات",
        ],
        optionsEn: [
          "Full-admin key in code",
          "Shared root account",
          "Temporary role with read policy for that bucket only",
          "Delete permission on all buckets",
        ],
        answer: 2,
        explanationAr: "أقل امتياز وصلاحية مؤقتة بلا مفاتيح دائمة.",
        explanationEn:
          "Least privilege and temporary credentials without permanent keys.",
      },
      {
        questionAr: "مفتاح سحابي ظهر في مستودع عام. أول خطوة؟",
        questionEn: "A cloud key appeared in a public repo. First step?",
        optionsAr: [
          "حذفه من المستودع فقط",
          "انتظار نهاية اليوم",
          "تغيير اسم المستودع",
          "تعطيل المفتاح فورًا ثم التحقيق في السجلات",
        ],
        optionsEn: [
          "Only delete it from the repo",
          "Wait until end of day",
          "Rename the repo",
          "Disable the key immediately, then investigate logs",
        ],
        answer: 3,
        explanationAr:
          "التعطيل يوقف الاستغلال؛ الحذف من المستودع لا يمحو النسخ.",
        explanationEn:
          "Disabling stops exploitation; repo deletion does not erase copies.",
      },
      {
        questionAr: "لماذا حساب إنتاج منفصل عن حساب تجربة؟",
        questionEn: "Why a production account separate from experiment?",
        optionsAr: [
          "حد أمان وفوترة يمنع خطأ تجربة من إصابة الإنتاج",
          "لزيادة الفاتورة",
          "لإبطاء النشر",
          "لا سبب تقني",
        ],
        optionsEn: [
          "A security and billing boundary stopping experiment errors hitting production",
          "To increase the bill",
          "To slow deployment",
          "No technical reason",
        ],
        answer: 0,
        explanationAr: "حدود الحساب أقوى من سياسة داخل حساب واحد.",
        explanationEn:
          "Account boundaries are stronger than policies inside one account.",
      },
      {
        questionAr: "سياسة فيها Action نجمة وResource نجمة لهوية تطبيق. الحكم؟",
        questionEn:
          "A policy with star Action and star Resource for an app identity. Verdict?",
        optionsAr: [
          "أقل امتياز مثالي",
          "مدير مقنّع يخالف أقل امتياز",
          "آمنة لأنها قصيرة",
          "مطلوبة لكل تطبيق",
        ],
        optionsEn: [
          "Perfect least privilege",
          "A disguised admin violating least privilege",
          "Safe because it is short",
          "Required for every app",
        ],
        answer: 1,
        explanationAr: "نجمتان تعنيان كل فعل على كل مورد.",
        explanationEn: "Two stars mean every action on every resource.",
      },
    ],
  },
  {
    slug: "managed-databases-cache",
    titleAr:
      "قواعد البيانات المدارة والذاكرة المؤقتة (Managed Databases & Cache): بيانات بلا إدارة خادم",
    titleEn: "Managed databases and cache: data without server administration",
    summaryAr:
      "قاعدة البيانات قلب التطبيق وأخطر ما فيه فقدانًا. الخدمات المدارة (Managed Databases) تتولى النسخ والتحويل والتحديث والنسخ الاحتياطي لقواعد علائقية وNoSQL، وذاكرة مؤقتة (Cache) تسرّع القراءات المتكررة. نختار بين علائقية ووثائقية ومفتاح-قيمة وعمودية بحسب شكل البيانات ونمط الوصول، ونصمم توفرًا عاليًا ونسخًا مقروءة، ونحمي البيانات بتشفير وصلاحيات واختبار استعادة.",
    summaryEn:
      "The database is the app's heart and its most dangerous loss. Managed database services handle replication, failover, patching, and backup for relational and NoSQL databases, and a cache speeds repeated reads. We choose between relational, document, key-value, and columnar by data shape and access pattern, design high availability and read replicas, and protect data with encryption, permissions, and restore testing.",
    duration: "60 دقيقة",
    source: "https://aws.amazon.com/products/databases/",
    prerequisitesAr: [
      "أساسيات SQL وجداول وعلاقات مفيدة.",
      "دروس سابقة: تخزين وشبكات خاصة وصلاحيات IAM.",
      "لا حساب مطلوب؛ الاختيارات تصميمية وحسابية.",
    ],
    prerequisitesEn: [
      "SQL, tables, and relations basics help.",
      "Previous lessons: storage, private networking, IAM permissions.",
      "No account needed; choices are design and calculation based.",
    ],
    objectivesAr: [
      "اختيار نوع قاعدة ببيانات ونمط وصول: علائقية، وثائقية، مفتاح-قيمة.",
      "شرح ما تديره الخدمة المدارة عنك وما يبقى مسؤوليتك.",
      "تصميم توفر عالٍ بتحويل تلقائي ونسخ مقروءة عبر AZين.",
      "استخدام ذاكرة مؤقتة لتسريع قراءات متكررة بسياسة إبطال صحيحة.",
      "حماية قاعدة بشبكة خاصة وتشفير ونسخ واختبار استعادة دوري.",
    ],
    objectivesEn: [
      "Choose database type by data and access pattern: relational, document, key-value.",
      "Explain what the managed service runs for you and what remains yours.",
      "Design high availability with automatic failover and read replicas across two AZs.",
      "Use a cache to speed repeated reads with a correct invalidation policy.",
      "Protect a database with private networking, encryption, backup, and periodic restore tests.",
    ],
    explanationAr: [
      "القاعدة العلائقية (Relational — PostgreSQL وMySQL) جداول وعلاقات ومعاملات ACID تضمن اتساقًا صارمًا: طلبات ودفع ومخزون لا يحتمل تناقضًا. الوثائقية (Document — MongoDB) مستندات JSON مرنة الشكل تناسب كتالوجات ومحتوى متغير الحقول. مفتاح-قيمة (Key-Value — DynamoDB وRedis كقاعدة) وصول فائق السرعة بمفتاح واحد على نطاق ضخم لجلسات وعربات وعدادات. اختيار النوع بشكل البيانات وأسئلة الوصول، لا بموضة السوق.",
      "الخدمة المدارة تتولى تثبيت المحرك وتحديثاته الأمنية والنسخ الاحتياطي الآلي والتحويل عند فشل الأساسي ومراقبة العتاد. يبقى عليك تصميم المخطط والفهارس والاستعلامات والصلاحيات وحجم المثيل واختبار الاستعادة. «مدارة» لا تعني «بلا مسؤولية»؛ تعني أن وقتك يذهب لبياناتك لا لترقيع نظام تشغيل خادم قاعدة.",
      "التوفر العالي لقاعدة: أساسي (Primary) في AZ ونسخة احتياطية متزامنة (Standby) في AZ آخر تتحول تلقائيًا عند الفشل خلال دقيقة غالبًا. نسخ مقروءة (Read Replicas) غير متزامنة تخفف قراءات تقارير وتحليلات عن الأساسي لكنها قد تتأخر ثواني، فلا تقرأ منها ما كتبته للتو وتحتاج اتساقًا فوريًا. تجميع الاتصالات (Connection Pooling) يمنع آلاف اتصالات التطبيق من خنق القاعدة عند التوسع.",
      "الذاكرة المؤقتة (Cache — Redis وMemcached) تخزن نتائج قراءات متكررة في ذاكرة سريعة: صفحة منتج مشهور، جلسات، إعدادات. كل إصابة ذاكرة (Cache Hit) توفر استعلام قاعدة وزمنًا؛ وكل إخفاق يذهب للقاعدة ثم يخزن. الخطر بيانات قديمة: سياسة إبطال (Invalidation) بزمن انتهاء TTL وحذف عند التحديث توازن سرعة وحداثة. ذاكرة بلا إبطال تعرض أسعارًا منتهية بثقة كاملة.",
    ],
    explanationEn: [
      "Relational databases (PostgreSQL, MySQL) offer tables, relations, and ACID transactions guaranteeing strict consistency: orders, payments, and inventory that cannot tolerate contradiction. Document databases (MongoDB) store flexible JSON documents fitting catalogs and variable-field content. Key-value (DynamoDB, Redis as database) gives ultra-fast single-key access at huge scale for sessions, carts, and counters. Choose type by data shape and access questions, not market fashion.",
      "The managed service handles engine installation, security patching, automatic backup, failover when the primary fails, and hardware monitoring. Yours remain schema design, indexes, queries, permissions, instance sizing, and restore testing. 'Managed' does not mean 'no responsibility'; it means your time goes to your data, not patching a database server's OS.",
      "Database high availability: a primary in one AZ and a synchronous standby in another that fails over automatically, usually within a minute. Read replicas are asynchronous, offloading report and analytics reads from the primary but possibly lagging seconds—so do not read from them what you just wrote needing instant consistency. Connection pooling prevents thousands of app connections from choking the database when scaling.",
      "A cache (Redis, Memcached) stores repeated-read results in fast memory: a popular product page, sessions, settings. Each cache hit saves a database query and time; each miss goes to the database then stores. The danger is stale data: an invalidation policy with TTL expiry and delete-on-update balances speed and freshness. A cache without invalidation confidently shows expired prices.",
    ],
    sections: [
      {
        title: {
          ar: "أي قاعدة لأي بيانات؟",
          en: "Which database for which data?",
        },
        paragraphs: {
          ar: [
            "طلبات ودفع بمخزون متسق: علائقية بمعاملات. كتالوج منتجات بحقول مختلفة لكل فئة: وثائقية أو علائقية بأعمدة JSON. جلسات وعربات بمفتاح مستخدم وملايين العمليات: مفتاح-قيمة. تقارير تحليلية على مليارات الصفوف: مستودع عمودي (Data Warehouse). ابدأ من أسئلة الوصول: ما الاستعلامات؟ كم مرة؟ وما الاتساق المطلوب؟ ثم اختر المحرك.",
            "لا تختار قاعدة لأنها «تتوسع بلا حدود» إن كان حملك ألف طلب يوميًا؛ علائقية مدارة بسيطة أرخص تشغيلًا وفهمًا ونسخًا. التعقيد يُشترى عند حاجة مقاسة لا خوف مستقبلي.",
          ],
          en: [
            "Orders and payments with consistent inventory: relational with transactions. Product catalog with different fields per category: document, or relational with JSON columns. Sessions and carts by user key with millions of operations: key-value. Analytical reports over billions of rows: a columnar data warehouse. Start from access questions: what queries, how often, what consistency? Then pick the engine.",
            "Do not pick a database because it 'scales infinitely' if your load is a thousand requests daily; a simple managed relational is cheaper to run, understand, and back up. Complexity is bought on measured need, not future fear.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Cache effect simulation: 10000 reads, 90% hit rate\nreads=10000; hit_rate=0.9\ndb_queries=round(reads*(1-hit_rate))\nprint('reads:',reads,'-> database queries:',db_queries)\nprint('database load reduced by', int(hit_rate*100),'%')",
          explanation: {
            ar: "محاكاة أثر ذاكرة مؤقتة على حمل القاعدة.",
            en: "Simulating cache effect on database load.",
          },
          expectedOutput: "reads: 10000 -> database queries: 1000\ndatabase load reduced by 90 %",
        },
        table: {
          title: {
            ar: "قرار: نوع القاعدة والذاكرة",
            en: "Decision: database type and cache",
          },
          headers: {
            ar: ["البيانات", "الاختيار", "السبب"],
            en: ["Data", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "طلبات ودفع ومخزون",
                "علائقية مدارة ACID",
                "اتساق معاملات صارم",
              ],
              cellsEn: [
                "Orders, payments, inventory",
                "Managed relational ACID",
                "Strict transaction consistency",
              ],
            },
            {
              cellsAr: [
                "كتالوج بحقول متغيرة",
                "وثائقية أو JSON علائقية",
                "مرونة شكل المستند",
              ],
              cellsEn: [
                "Variable-field catalog",
                "Document or relational JSON",
                "Flexible document shape",
              ],
            },
            {
              cellsAr: [
                "جلسات ملايين المستخدمين",
                "مفتاح-قيمة / Redis",
                "وصول بمفتاح فائق السرعة",
              ],
              cellsEn: [
                "Millions of user sessions",
                "Key-value / Redis",
                "Ultra-fast key access",
              ],
            },
            {
              cellsAr: [
                "صفحة منتج مشهور",
                "ذاكرة مؤقتة TTL قصير",
                "قراءة متكررة نادرة التغير",
              ],
              cellsEn: [
                "Popular product page",
                "Cache with short TTL",
                "Repeated read, rare change",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نسخة مقروءة قد تتأخر عن الأساسي",
            en: "Note: a read replica may lag the primary",
          },
          body: {
            ar: "قراءة «طلبي الذي أنشأته للتو» من نسخة متأخرة تظهره مفقودًا؛ القراءات الحساسة للحداثة من الأساسي.",
            en: "Reading 'the order I just created' from a lagging replica shows it missing; freshness-sensitive reads go to the primary.",
          },
        },
      },
      {
        title: {
          ar: "حماية القاعدة واستعادتها",
          en: "Protecting and recovering the database",
        },
        paragraphs: {
          ar: [
            "قاعدة في شبكة خاصة بلا عنوان عام، مجموعة أمان تقبل من التطبيق فقط، تشفير عند الراحة والنقل، حسابات بأقل امتياز لكل خدمة، وأسرار في مدير أسرار لا كود. نسخ احتياطي آلي بنقطة زمنية (Point-in-Time Recovery) يعيد لقبل حذف خاطئ بدقائق. سجلات تدقيق ترصد من غيّر ماذا ومتى.",
            "اختبر الاستعادة في بيئة منفصلة دوريًا وقس زمنها واكتمالها؛ نسخة لا تُستعاد أمل. وثّق هدف زمن الاستعادة RTO وهدف نقطة الاستعادة RPO المتفق عليهما مع العمل قبل الحادث لا أثناءه.",
          ],
          en: [
            "Database in a private subnet with no public address, security group accepting only from the app, encryption at rest and in transit, least-privilege accounts per service, secrets in a secrets manager not code. Automatic point-in-time recovery restores to minutes before an accidental deletion. Audit logs record who changed what and when.",
            "Test recovery in a separate environment periodically, measuring time and completeness; an unrestored backup is hope. Document agreed recovery time objective (RTO) and recovery point objective (RPO) with the business before the incident, not during it.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Least-privilege app account: only needed operations on app tables\nGRANT SELECT, INSERT, UPDATE ON orders, order_items TO store_app;\n-- No DROP, no superuser, no access to payroll tables.\n-- Verify with: SELECT current_user;",
          explanation: {
            ar: "حساب تطبيق بأقل امتياز يحد ضرر اختراقه.",
            en: "Least-privilege app account limiting compromise damage.",
          },
          expectedOutput: "GRANT",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فهرس قبل تكبير المثيل",
            en: "Tip: index before enlarging the instance",
          },
          body: {
            ar: "استعلام بطيء بلا فهرس يخنق أكبر مثيل؛ راجع خطط الاستعلام والفهارس قبل دفع حجم أكبر.",
            en: "A slow unindexed query chokes the biggest instance; review query plans and indexes before paying for a larger size.",
          },
        },
      },
      {
        title: {
          ar: "اتصالات وتوسع قراءة وكتابة",
          en: "Connections and read/write scaling",
        },
        paragraphs: {
          ar: [
            "كل خادم تطبيق يفتح اتصالات كثيرة؛ مئة خادم في عشرين اتصالًا ألفا اتصال تخنق قاعدة بذاكرة لكل اتصال. مجمّع اتصالات (Pooler) بين التطبيق والقاعدة يعيد استخدام اتصالات قليلة بكفاءة. الكتابة تتوسع أصعب من القراءة لأن أساسيًا واحدًا ينسق الاتساق؛ حلولها تقسيم بيانات (Sharding) عند نطاق ضخم فقط بتعقيد كبير لا يُشترى مبكرًا.",
            "راقب مؤشرات القاعدة: اتصالات نشطة، استعلامات بطيئة، تأخر نسخ، مساحة قرص، وذاكرة مؤقتة للصفحات. تنبيه قبل النفاد بأيام لا بعد سقوط الإنتاج بدقائق.",
          ],
          en: [
            "Each app server opens many connections; a hundred servers times twenty connections is two thousand connections choking a database with memory per connection. A connection pooler between app and database reuses few connections efficiently. Writes scale harder than reads because one primary coordinates consistency; sharding solves it only at huge scale with great complexity not bought early.",
            "Monitor database indicators: active connections, slow queries, replica lag, disk space, and page cache. Alert days before exhaustion, not minutes after production falls.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Connection math: app servers x pool size vs database limit\nservers=50; pool_per_server=20; db_limit=500\ntotal=servers*pool_per_server\nprint('direct connections:',total,'db limit:',db_limit)\nprint('pooler needed:', total>db_limit)",
          explanation: {
            ar: "حساب اتصالات يكشف حاجة مجمّع قبل التوسع.",
            en: "Connection math revealing pooler need before scaling.",
          },
          expectedOutput: "direct connections: 1000 db limit: 500\npooler needed: True",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: قاعدة عامة بكلمة مرور قوية ما زالت مكشوفة",
            en: "Warning: a public database with a strong password is still exposed",
          },
          body: {
            ar: "مسح الإنترنت يجدها في دقائق ويجرب ثغرات وبيانات مسربة بلا توقف؛ الشبكة الخاصة أول حماية لا آخرها.",
            en: "Internet scanning finds it in minutes and tries exploits and leaked credentials nonstop; private networking is the first protection, not the last.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: NoSQL لأنها أسرع دائمًا",
          en: "Mistake: NoSQL because it is always faster",
        },
        body: {
          ar: "علائقية مفهرسة جيدًا سريعة جدًا؛ النوع بشكل البيانات وأسئلتها.",
          en: "A well-indexed relational database is very fast; type follows data shape and questions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذاكرة مؤقتة بلا إبطال",
          en: "Mistake: cache without invalidation",
        },
        body: {
          ar: "بيانات قديمة واثقة أخطر من بطء صادق؛ TTL وحذف عند تحديث.",
          en: "Confident stale data is more dangerous than honest slowness; TTL and delete on update.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ احتياطي لم يُختبر استرجاعه",
          en: "Mistake: backup never restore-tested",
        },
        body: {
          ar: "تكتشف فساده يوم الكارثة؛ اختبار دوري مقاس الزمن.",
          en: "You discover its corruption on disaster day; periodic timed testing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر قاعدة لثلاثة أنظمة",
          en: "Exercise: choose a database for three systems",
        },
        prompt: {
          ar: "متجر بطلبات ودفع، منصة محتوى بحقول متغيرة، لعبة بجلسات ولوحات صدارة لحظية. اختر نوعًا لكل وعلل باتساق ووصول.",
          en: "A store with orders and payments, a content platform with variable fields, a game with sessions and live leaderboards. Choose a type for each, justifying by consistency and access.",
        },
        requirements: {
          ar: ["ثلاثة اختيارات معللة لا أسماء منتجات فقط."],
          en: ["Three justified choices, not just product names."],
        },
        hint: {
          ar: "اسأل عن المعاملات وشكل المستند ومفتاح الوصول.",
          en: "Ask about transactions, document shape, and access key.",
        },
        solution: {
          language: "bash",
          code: "cat > db-choice.txt <<'EOF'\nstore orders/payments -> relational ACID\nvariable content      -> document / JSON\nsessions/leaderboard  -> key-value + cache\nEOF\ncat db-choice.txt",
          explanation: {
            ar: "الاختيار من نمط الوصول والاتساق المطلوب.",
            en: "Choice from access pattern and required consistency.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم ذاكرة لصفحة منتج",
          en: "Exercise: design a cache for a product page",
        },
        prompt: {
          ar: "صفحة منتج تُقرأ 5000 مرة بالساعة ويتغير سعرها مرتين يوميًا. صمم مفتاحًا وTTL وإبطالًا عند تغيير السعر، واحسب استعلامات القاعدة عند إصابة 95%.",
          en: "A product page read 5,000 times hourly with price changing twice daily. Design key, TTL, and invalidation on price change; compute database queries at 95% hit rate.",
        },
        requirements: {
          ar: ["مفتاح واضح وTTL وإبطال فوري عند تحديث وحساب صحيح."],
          en: [
            "Clear key, TTL, instant invalidation on update, correct calculation.",
          ],
        },
        hint: {
          ar: "إبطال عند الكتابة يغني عن TTL قصير جدًا.",
          en: "Invalidation on write removes need for a very short TTL.",
        },
        solution: {
          language: "python",
          code: "reads=5000; hit=0.95\nprint('db queries/hour:', int(reads*(1-hit)))\nprint('key: product:{id}  TTL: 300s  invalidate on price update')",
          explanation: {
            ar: "ذاكرة مصممة تخفف القاعدة دون أسعار قديمة.",
            en: "A designed cache relieves the database without stale prices.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النوع بشكل البيانات وأسئلة الوصول والاتساق لا الموضة.",
      "مدارة تعني تشغيلًا عنك لا مسؤولية صفرًا عن بياناتك.",
      "أساسي ونسخة متزامنة للتوفر ونسخ مقروءة لقراءات قد تتأخر.",
      "ذاكرة مؤقتة بسرعة إبطال صحيحة وإلا أسعار قديمة واثقة.",
      "شبكة خاصة وتشفير وأقل امتياز واختبار استعادة حماية القاعدة.",
    ],
    takeawaysEn: [
      "Type by data shape, access questions, and consistency—not fashion.",
      "Managed means operations handled for you, not zero responsibility for data.",
      "Primary plus synchronous standby for availability; read replicas may lag.",
      "Cache with correct invalidation, or confidently stale prices.",
      "Private network, encryption, least privilege, and restore tests protect the database.",
    ],
    glossary: [
      {
        term: "قاعدة مدارة (Managed Database)",
        definition: {
          ar: "خدمة تتولى تشغيل القاعدة ونسخها وتحديثها.",
          en: "Service running, replicating, and patching the database.",
        },
      },
      {
        term: "المعاملات (ACID Transactions)",
        definition: {
          ar: "ضمانات اتساق ذرية وعزل ودوام للعمليات.",
          en: "Atomicity, consistency, isolation, durability guarantees.",
        },
      },
      {
        term: "نسخة مقروءة (Read Replica)",
        definition: {
          ar: "نسخة غير متزامنة لقراءات تخفف الأساسي.",
          en: "Asynchronous copy for reads offloading the primary.",
        },
      },
      {
        term: "الذاكرة المؤقتة (Cache)",
        definition: {
          ar: "تخزين سريع لنتائج قراءات متكررة في الذاكرة.",
          en: "Fast in-memory store of repeated-read results.",
        },
      },
      {
        term: "إبطال الذاكرة (Cache Invalidation)",
        definition: {
          ar: "حذف أو انتهاء نسخ قديمة عند تحديث الأصل.",
          en: "Deleting or expiring stale copies when the source updates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Cache hit effect on database queries\nreads=10000; hit=0.9\nprint('db queries:', int(reads*(1-hit)))",
    quiz: [
      {
        questionAr: "طلبات ودفع ومخزون لا يحتمل تناقضًا. الأنسب؟",
        questionEn:
          "Orders, payments, and inventory cannot tolerate contradiction. Best fit?",
        optionsAr: [
          "ذاكرة مؤقتة فقط",
          "تخزين أرشيف",
          "ملفات نصية مشتركة",
          "قاعدة علائقية بمعاملات ACID",
        ],
        optionsEn: [
          "Cache only",
          "Archive storage",
          "Shared text files",
          "Relational database with ACID transactions",
        ],
        answer: 3,
        explanationAr: "الاتساق الصارم مجال المعاملات العلائقية.",
        explanationEn:
          "Strict consistency is relational transaction territory.",
      },
      {
        questionAr: "قرأت طلبك المنشأ للتو من نسخة مقروءة فلم تجده. السبب؟",
        questionEn:
          "You read your just-created order from a read replica and did not find it. Why?",
        optionsAr: [
          "تأخر النسخ غير المتزامن عن الأساسي",
          "حذف الطلب نهائيًا",
          "انتهاء TTL الذاكرة",
          "خطأ DNS",
        ],
        optionsEn: [
          "Asynchronous replication lag behind the primary",
          "The order was permanently deleted",
          "Cache TTL expiry",
          "DNS error",
        ],
        answer: 0,
        explanationAr: "النسخ المقروءة قد تتأخر ثواني عن الكتابة.",
        explanationEn: "Read replicas can lag seconds behind writes.",
      },
      {
        questionAr: "سعر منتج تغير وبقي القديم معروضًا ساعات. العطل؟",
        questionEn:
          "A product price changed but the old one showed for hours. The fault?",
        optionsAr: [
          "قاعدة بطيئة",
          "ذاكرة مؤقتة بلا إبطال عند التحديث",
          "موازن أحمال",
          "منطقة بعيدة",
        ],
        optionsEn: [
          "Slow database",
          "Cache without invalidation on update",
          "Load balancer",
          "Distant region",
        ],
        answer: 1,
        explanationAr: "غياب الإبطال يعرض بيانات قديمة بثقة.",
        explanationEn: "Missing invalidation confidently serves stale data.",
      },
      {
        questionAr: "مئة خادم تطبيق تخنق القاعدة باتصالاتها. الحل المباشر؟",
        questionEn:
          "A hundred app servers choke the database with connections. Direct solution?",
        optionsAr: [
          "حذف الفهارس",
          "فتح القاعدة للإنترنت",
          "مجمّع اتصالات (Connection Pooler) بين التطبيق والقاعدة",
          "إلغاء النسخ الاحتياطي",
        ],
        optionsEn: [
          "Delete indexes",
          "Open the database to the internet",
          "A connection pooler between app and database",
          "Cancel backups",
        ],
        answer: 2,
        explanationAr: "المجمّع يعيد استخدام اتصالات قليلة بكفاءة.",
        explanationEn: "The pooler efficiently reuses few connections.",
      },
    ],
  },
  {
    slug: "scaling-and-availability",
    titleAr:
      "التوسع والتوفر (Scaling & Availability): نمو بلا سقوط وذروات بلا ذعر",
    titleEn:
      "Scaling and availability: growing without falling, peaks without panic",
    summaryAr:
      "التوسع العمودي (Vertical) تكبير خادم واحد والأفقي (Horizontal) إضافة خوادم، والتوسع التلقائي (Auto Scaling) يطابق السعة مع الحمل بفحوص صحة وموازن أحمال. نفهم حالة التطبيق والجلسات، ومؤشرات التوسع، وأهداف مستوى الخدمة SLO وميزانية الخطأ، والفرق بين توفر 99.9% و99.99% بزمن سقوط مسموح، وكيف تختبر ذروة قبل أن تختبرك في الإنتاج.",
    summaryEn:
      "Vertical scaling enlarges one server, horizontal adds servers, and auto scaling matches capacity to load with health checks and a load balancer. We learn app state and sessions, scaling metrics, service level objectives (SLOs) and error budgets, the difference between 99.9% and 99.99% availability in allowed downtime, and how to test a peak before production tests you.",
    duration: "60 دقيقة",
    source: "https://aws.amazon.com/architecture/well-architected/",
    prerequisitesAr: [
      "دروس سابقة: حوسبة وشبكات وموازن أحمال وقواعد مدارة.",
      "فكرة حالة وجلسة مستخدم في تطبيق ويب.",
      "لا حساب مطلوب؛ حسابات توفر وحمل توضيحية.",
    ],
    prerequisitesEn: [
      "Previous lessons: compute, networking, load balancer, managed databases.",
      "Idea of state and user sessions in a web app.",
      "No account needed; availability and load calculations are illustrative.",
    ],
    objectivesAr: [
      "المقارنة بين توسع عمودي وأفقي حدًا وكلفة ومخاطرة.",
      "ضبط توسع تلقائي بمؤشرات وحدود دنيا وعليا وفترة تهدئة.",
      "جعل التطبيق عديم حالة بجلسات وملفات خارج الخوادم.",
      "حساب زمن سقوط مسموح لأهداف توفر 99.9 و99.95 و99.99 بالمئة.",
      "اختبار حمل تدريجي يكشف عنق الزجاجة قبل ذروة حقيقية.",
    ],
    objectivesEn: [
      "Compare vertical and horizontal scaling in limits, cost, and risk.",
      "Configure auto scaling with metrics, min/max bounds, and cooldown.",
      "Make the app stateless with sessions and files outside servers.",
      "Compute allowed downtime for 99.9, 99.95, and 99.99 percent availability.",
      "Load-test gradually to reveal the bottleneck before a real peak.",
    ],
    explanationAr: [
      "التوسع العمودي (Vertical Scaling) استبدال خادم بأكبر: بسيط ولا يحتاج تغيير تطبيق، لكن له سقف عتاد وسعر يتصاعد بحدة ونقطة فشل واحدة وتوقف أو إعادة تشغيل غالبًا. التوسع الأفقي (Horizontal Scaling) إضافة خوادم متوسطة خلف موازن: سقف أعلى بكثير ونجاة من سقوط فرد، لكنه يتطلب تطبيقًا عديم حالة وبيانات مشتركة وتصميمًا يتحمل توزيع الطلبات على أي خادم.",
      "عديم الحالة (Stateless) يعني خادم التطبيق لا يحتفظ بشيء فريد: الجلسات في ذاكرة مؤقتة مشتركة أو رموز موقعة، والملفات المرفوعة في تخزين كائنات، والإعدادات من خدمة خارجية. عندها أي خادم يخدم أي طلب، وإضافة خادم أو قتله حدث عادي. تطبيق يحتفظ بجلسات على قرص خادم واحد يربط المستخدمين به فينكسر التوسع والتوفر معًا عند سقوطه.",
      "التوسع التلقائي (Auto Scaling) يراقب مؤشرًا — معالج، طلبات لكل خادم، طول قائمة مهام — فيضيف خوادم عند تجاوز عتبة ويزيلها عند الهدوء، ضمن حد أدنى للتوفر وحد أقصى للميزانية وفترة تهدئة (Cooldown) تمنع تذبذبًا. مؤشر خاطئ يوسع متأخرًا أو بلا حاجة؛ طلبات لكل هدف غالبًا أصدق من معالج وحده لتطبيقات الويب. جدولة مسبقة لذروة معروفة (تخفيضات معلنة) أرخص من مطاردة مؤشر.",
      "هدف مستوى الخدمة (SLO) وعد قابل للقياس: 99.9% من الطلبات ناجحة شهريًا تعني نحو 43 دقيقة سقوط مسموحة، و99.99% تعني 4.3 دقائق فقط بكلفة هندسية مضاعفة. ميزانية الخطأ (Error Budget) هي هذا الهامش: تنفقه في إطلاق ميزات بسرعة أو تحافظ عليه بموثوقية. وعد 100% كذب هندسي؛ اختر هدفًا يدفع عملاؤك ثمنه فعلًا وصمم واختبر على أساسه.",
    ],
    explanationEn: [
      "Vertical scaling replaces a server with a bigger one: simple, no app change, but with a hardware ceiling, sharply rising price, a single failure point, and often restart downtime. Horizontal scaling adds medium servers behind a balancer: far higher ceiling and survival of individual failure, but it requires a stateless app, shared data, and design tolerating requests landing on any server.",
      "Stateless means an app server holds nothing unique: sessions in shared cache or signed tokens, uploaded files in object storage, settings from an external service. Then any server serves any request, and adding or killing a server is ordinary. An app keeping sessions on one server's disk binds users to it, breaking scaling and availability together when it falls.",
      "Auto scaling watches a metric—CPU, requests per server, queue length—adding servers past a threshold and removing them when calm, within a minimum for availability, a maximum for budget, and a cooldown preventing oscillation. A wrong metric scales late or needlessly; requests per target is often truer than CPU alone for web apps. Pre-scheduling a known peak (announced sales) is cheaper than chasing a metric.",
      "A service level objective (SLO) is a measurable promise: 99.9% successful requests monthly means about 43 minutes of allowed downtime; 99.99% means 4.3 minutes at multiplied engineering cost. The error budget is that margin: spend it shipping features fast or conserve it with reliability. A 100% promise is engineering fiction; choose a target your customers actually pay for and design and test against it.",
    ],
    sections: [
      {
        title: {
          ar: "عمودي أم أفقي لقرارك القادم؟",
          en: "Vertical or horizontal for your next decision?",
        },
        paragraphs: {
          ar: [
            "قاعدة بيانات تختنق ذاكرة: عمودي غالبًا أولًا لأن كتابتها أساسي واحد. واجهة ويب بذروات: أفقي خلف موازن. خدمة داخلية صغيرة ثابتة: عمودي بسيط يكفي. اسأل: هل المكون يقبل نسخًا متعددة تعمل معًا؟ إن نعم أفقي، وإن كان منسقًا وحيدًا فعمودي مع توفر عالٍ ونسخ.",
            "لا توسع ما لم تقسه: اختبار حمل تدريجي يكشف إن كان عنق الزجاجة تطبيقًا أم قاعدة أم شبكة أم خدمة خارجية. توسيع الطبقة الخطأ يدفع مالًا ويبقي البطء.",
          ],
          en: [
            "A memory-starved database: vertical first, since its writes have one primary. A web frontend with peaks: horizontal behind a balancer. A small steady internal service: simple vertical suffices. Ask: can the component run as multiple cooperating copies? If yes horizontal; if it is a sole coordinator, vertical with high availability and replicas.",
            "Do not scale what you have not measured: gradual load testing reveals whether the bottleneck is app, database, network, or an external service. Scaling the wrong layer spends money and keeps the slowness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Allowed downtime per month by availability target\nminutes_month=30*24*60\nfor target in [99.9,99.95,99.99,99.999]:\n    down=minutes_month*(1-target/100)\n    print(target,'% ->',round(down,2),'min/month allowed')",
          explanation: {
            ar: "حساب ميزانية خطأ كل هدف توفر شهريًا.",
            en: "Computing each availability target's monthly error budget.",
          },
          expectedOutput: "99.9 % -> 43.2 min/month allowed\n99.95 % -> 21.6 min/month allowed\n99.99 % -> 4.32 min/month allowed\n99.999 % -> 0.43 min/month allowed",
        },
        table: {
          title: {
            ar: "قرار: أسلوب التوسع",
            en: "Decision: scaling style",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "التعليل"],
            en: ["Case", "Style", "Reasoning"],
          },
          rows: [
            {
              cellsAr: [
                "واجهة ويب بذروة تخفيضات",
                "أفقي + توسع تلقائي",
                "نسخ كثيرة عديمة حالة",
              ],
              cellsEn: [
                "Web frontend, sales peak",
                "Horizontal + auto scaling",
                "Many stateless copies",
              ],
            },
            {
              cellsAr: [
                "قاعدة كتابة مختنقة ذاكرة",
                "عمودي + نسخ قراءة",
                "أساسي كتابة واحد",
              ],
              cellsEn: [
                "Write DB starved of memory",
                "Vertical + read replicas",
                "One write primary",
              ],
            },
            {
              cellsAr: [
                "خدمة داخلية ثابتة صغيرة",
                "عمودي بسيط",
                "بساطة بلا تعقيد توزيع",
              ],
              cellsEn: [
                "Small steady internal service",
                "Simple vertical",
                "Simplicity without distribution complexity",
              ],
            },
            {
              cellsAr: [
                "معالجة مهام بقائمة انتظار",
                "أفقي بمؤشر طول القائمة",
                "عمال يضافون بحسب التراكم",
              ],
              cellsEn: [
                "Queue job processing",
                "Horizontal by queue length",
                "Workers added by backlog",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حد أقصى للتوسع حماية ميزانية",
            en: "Note: a scaling maximum protects the budget",
          },
          body: {
            ar: "توسع بلا سقف يحول هجومًا أو خطأ حلقة لا نهائية إلى فاتورة كارثية؛ سقف وتنبيه وحد معدل عند الحافة طبقات حماية.",
            en: "Uncapped scaling turns an attack or infinite-loop bug into a catastrophic bill; a cap, alert, and edge rate limiting are protective layers.",
          },
        },
      },
      {
        title: {
          ar: "مؤشرات توسع صادقة وفترة تهدئة",
          en: "Honest scaling metrics and cooldown",
        },
        paragraphs: {
          ar: [
            "معالج مرتفع قد يعني عملًا حقيقيًا أو حلقة خطأ؛ طلبات لكل خادم وزمن استجابة وطول قائمة أقرب لتجربة المستخدم. اختر مؤشرًا يقود التجربة لا يتبعها متأخرًا، وعتبة توسع قبل الاختناق بهامش زمن بدء خوادم جديدة. فترة تهدئة تمنع إضافة وإزالة متذبذبة تهدر مالًا وتزعزع الخدمة.",
            "اختبر التوسع بذروة مصطنعة مضبوطة قبل موسم حقيقي: هل تضاف خوادم في الوقت؟ هل تتحمل القاعدة الاتصالات الجديدة؟ هل تنكمش بعد الهدوء وتتوقف الفوترة؟ توسع لم يُختبر وعد لا قدرة.",
          ],
          en: [
            "High CPU may mean real work or a bug loop; requests per server, response time, and queue length are closer to user experience. Choose a metric leading experience, not lagging it, with a threshold before choking that leaves new-server startup margin. A cooldown prevents oscillating add/remove that wastes money and destabilizes service.",
            "Test scaling with a controlled artificial peak before a real season: do servers add in time, does the database bear new connections, does it shrink after calm and stop billing? Untested scaling is a promise, not a capability.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Auto-scaling sketch: desired servers by requests per server\ndef desired(total_rps, per_server=200, lo=2, hi=20):\n    import math\n    return max(lo, min(hi, math.ceil(total_rps/per_server)))\nfor rps in [100, 800, 3000, 9000]:\n    print(rps,'req/s ->',desired(rps),'servers')",
          explanation: {
            ar: "حساب خوادم مرغوبة بمؤشر طلبات وحدود دنيا وعليا.",
            en: "Computing desired servers by request metric with min/max bounds.",
          },
          expectedOutput: "100 req/s -> 2 servers\n800 req/s -> 4 servers\n3000 req/s -> 15 servers\n9000 req/s -> 20 servers",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جدوِل ذروة معروفة مسبقًا",
            en: "Tip: pre-schedule a known peak",
          },
          body: {
            ar: "تخفيضات معلنة أو إطلاق منتج: سعة جاهزة قبل الحدث أرخص أعصابًا من توسع يطارد انفجارًا.",
            en: "Announced sales or a product launch: capacity ready before the event is calmer than scaling chasing an explosion.",
          },
        },
      },
      {
        title: {
          ar: "اختبار الحمل وكشف عنق الزجاجة",
          en: "Load testing and finding the bottleneck",
        },
        paragraphs: {
          ar: [
            "اختبار حمل تدريجي يرفع طلبات مصطنعة خطوات ويراقب زمن الاستجابة والأخطاء وموارد كل طبقة حتى ينحني منحنى الأداء. نقطة الانحناء عنق زجاجتك: معالج تطبيق، اتصالات قاعدة، استعلام بطيء، أو حد خدمة خارجية. أصلح الأضيق ثم أعد الاختبار؛ إصلاح غير العنق لا يغير النتيجة.",
            "اختبر في بيئة تشبه الإنتاج حجمًا وبيانات دون تعريض عملاء حقيقيين، وابدأ صغيرًا ووثق كل جولة. اختبار حمل على إنتاج بلا تنسيق قد يصبح هو الحادث الذي تخشاه.",
          ],
          en: [
            "Gradual load testing raises artificial requests in steps, watching response time, errors, and each layer's resources until the performance curve bends. The bend point is your bottleneck: app CPU, database connections, a slow query, or an external service limit. Fix the narrowest, then retest; fixing non-bottlenecks changes nothing.",
            "Test in a production-like environment in size and data without endangering real customers, start small, and document each round. Uncoordinated load testing on production can become the incident you feared.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Gentle load probe against your own staging (adjust rate, stay polite)\n# Example with hey or ab if installed; start tiny and watch dashboards\n# ab -n 200 -c 10 https://staging.example.com/\necho 'ramp: 10 -> 50 -> 100 concurrent; watch p95 latency + errors + DB connections'",
          explanation: {
            ar: "مسبار حمل لطيف على بيئة تجربة تملكها فقط.",
            en: "A gentle load probe on a staging environment you own only.",
          },
          expectedOutput: "ramp: 10 -> 50 -> 100 concurrent",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: جلسات على خادم واحد تكسر التوسع",
            en: "Warning: sessions on one server break scaling",
          },
          body: {
            ar: "مستخدمون مربوطون بخادم جلساتهم يسقطون معه ولا يتوزعون؛ جلسات مشتركة أو رموز موقعة شرط أفقي.",
            en: "Users bound to their session server fall with it and cannot distribute; shared sessions or signed tokens are a horizontal prerequisite.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكبير خادم واحد بلا نهاية",
          en: "Mistake: enlarging one server endlessly",
        },
        body: {
          ar: "سقف عتاد وسعر حاد ونقطة فشل؛ أفقي حيث تقبل النسخ التعاون.",
          en: "Hardware ceiling, steep price, failure point; horizontal where copies can cooperate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توسع تلقائي بلا سقف ميزانية",
          en: "Mistake: auto scaling without a budget cap",
        },
        body: {
          ar: "هجوم أو خطأ يصنع فاتورة؛ حد أقصى وتنبيه وحد معدل.",
          en: "Attack or bug makes a bill; maximum, alert, and rate limit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وعد توفر 100% للعملاء",
          en: "Mistake: promising customers 100% availability",
        },
        body: {
          ar: "مستحيل هندسيًا؛ SLO واقعي وميزانية خطأ مدروسة.",
          en: "Engineering impossible; a realistic SLO and considered error budget.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب ميزانية خطأ",
          en: "Exercise: compute an error budget",
        },
        prompt: {
          ar: "هدف توفر 99.95% شهريًا. كم دقيقة سقوط مسموحة؟ وحادث سقوط 20 دقيقة كم يستهلك من الميزانية؟",
          en: "A 99.95% monthly availability target. How many downtime minutes are allowed? A 20-minute outage consumes how much of the budget?",
        },
        requirements: {
          ar: ["حساب صحيح ونسبة استهلاك الحادث."],
          en: ["Correct calculation and incident consumption ratio."],
        },
        hint: {
          ar: "دقائق الشهر 43200 تقريبًا مضروبة في نسبة الخطأ.",
          en: "About 43,200 minutes monthly times the error ratio.",
        },
        solution: {
          language: "python",
          code: "budget=30*24*60*(1-0.9995)\nprint('budget min:',round(budget,1))\nprint('20-min incident uses %:',round(100*20/budget,1))",
          explanation: {
            ar: "ميزانية الخطأ تجعل الموثوقية قرارًا رقميًا.",
            en: "Error budget makes reliability a numeric decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم توسعًا لذروة تخفيضات",
          en: "Exercise: design scaling for a sales peak",
        },
        prompt: {
          ar: "متجر عادي 200 طلب/ثانية وذروة تخفيضات 3000 لمدة 3 ساعات معلنة. صمم حدًا أدنى وأقصى ومؤشرًا وجدولة واختبارًا قبليًا.",
          en: "A store normally at 200 req/s with an announced 3,000 req/s sales peak for 3 hours. Design minimum, maximum, metric, scheduling, and a prior test.",
        },
        requirements: {
          ar: ["سعة مجدولة قبل الذروة وسقف ميزانية واختبار حمل قبلي."],
          en: ["Pre-scheduled capacity, budget cap, and prior load test."],
        },
        hint: {
          ar: "ذروة معروفة تُحضّر لا تُطارد بمؤشر متأخر.",
          en: "A known peak is prepared, not chased by a lagging metric.",
        },
        solution: {
          language: "python",
          code: "per_server=200\nprint('normal servers:',200//per_server)\nprint('peak servers:',3000//per_server)\nprint('plan: schedule 15 before sale, cap 20, load-test week before')",
          explanation: {
            ar: "تحضير مجدول يهزم مطاردة مؤشر عند الانفجار.",
            en: "Scheduled preparation beats metric-chasing at explosion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمودي تكبير واحد وأفقي إضافة نسخ؛ لكل سقف ومكان.",
      "عديم الحالة شرط التوسع الأفقي والنجاة من سقوط فرد.",
      "توسع تلقائي بمؤشر صادق وحدود وتهدئة وسقف ميزانية.",
      "SLO وميزانية خطأ يجعلان التوفر وعدًا رقميًا لا شعارًا.",
      "اختبار حمل تدريجي يكشف عنق الزجاجة قبل الذروة الحقيقية.",
    ],
    takeawaysEn: [
      "Vertical enlarges one, horizontal adds copies; each has ceiling and place.",
      "Statelessness is the condition for horizontal scaling and surviving individual failure.",
      "Auto scaling with honest metric, bounds, cooldown, and budget cap.",
      "SLO and error budget make availability a numeric promise, not a slogan.",
      "Gradual load testing reveals the bottleneck before the real peak.",
    ],
    glossary: [
      {
        term: "التوسع الأفقي (Horizontal Scaling)",
        definition: {
          ar: "إضافة خوادم متوسطة تعمل معًا خلف موازن.",
          en: "Adding medium servers cooperating behind a balancer.",
        },
      },
      {
        term: "عديم الحالة (Stateless)",
        definition: {
          ar: "خادم لا يحتفظ ببيانات فريدة تربط طلبًا به.",
          en: "Server holding no unique data binding a request to it.",
        },
      },
      {
        term: "التوسع التلقائي (Auto Scaling)",
        definition: {
          ar: "مطابقة عدد الخوادم مع الحمل آليًا بحدود.",
          en: "Automatically matching server count to load within bounds.",
        },
      },
      {
        term: "هدف مستوى الخدمة (SLO)",
        definition: {
          ar: "وعد توفر أو أداء قابل للقياس بنسبة وزمن.",
          en: "Measurable availability or performance promise by ratio and time.",
        },
      },
      {
        term: "ميزانية الخطأ (Error Budget)",
        definition: {
          ar: "هامش سقوط مسموح قبل خرق هدف الخدمة.",
          en: "Allowed failure margin before breaching the service objective.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Error budget minutes per month\nfor t in [99.9,99.95,99.99]: print(t, round(43200*(1-t/100),1))",
    quiz: [
      {
        questionAr: "واجهة ويب بذروات حادة وتطبيق عديم حالة. أسلوب التوسع؟",
        questionEn:
          "Web frontend with sharp peaks and stateless app. Scaling style?",
        optionsAr: [
          "أفقي بتوسع تلقائي خلف موازن أحمال",
          "عمودي فقط لأكبر خادم",
          "خادم واحد بلا نسخ",
          "إيقاف الموقع بالذروة",
        ],
        optionsEn: [
          "Horizontal with auto scaling behind a load balancer",
          "Vertical only to biggest server",
          "One server without copies",
          "Shut the site at peak",
        ],
        answer: 0,
        explanationAr: "نسخ عديمة حالة تتكاثر وتنكمش مع الذروة.",
        explanationEn: "Stateless copies multiply and shrink with the peak.",
      },
      {
        questionAr: "هدف 99.9% شهريًا يعني سقوطًا مسموحًا نحو؟",
        questionEn: "A 99.9% monthly target means allowed downtime of about?",
        optionsAr: ["4 دقائق", "43 دقيقة شهريًا", "7 ساعات", "صفر دقيقة"],
        optionsEn: [
          "4 minutes",
          "43 minutes monthly",
          "7 hours",
          "Zero minutes",
        ],
        answer: 1,
        explanationAr: "0.1% من دقائق الشهر نحو 43 دقيقة.",
        explanationEn: "0.1% of monthly minutes is about 43 minutes.",
      },
      {
        questionAr: "جلسات مستخدمين على قرص خادم واحد سقط. الدرس التصميمي؟",
        questionEn:
          "User sessions on one server's disk that fell. The design lesson?",
        optionsAr: [
          "قرص أكبر للخادم نفسه",
          "إلغاء الجلسات كلها",
          "جلسات مشتركة أو رموز موقعة لتطبيق عديم حالة",
          "موازن بلا فحص صحة",
        ],
        optionsEn: [
          "Bigger disk for the same server",
          "Cancel all sessions",
          "Shared sessions or signed tokens for a stateless app",
          "Balancer without health checks",
        ],
        answer: 2,
        explanationAr: "حالة فريدة على خادم تربط مصير المستخدمين به.",
        explanationEn: "Unique state on a server binds users' fate to it.",
      },
      {
        questionAr: "توسع تلقائي بلا حد أقصى أثناء هجوم طلبات. الخطر؟",
        questionEn:
          "Auto scaling with no maximum during a request attack. The danger?",
        optionsAr: [
          "تحسن أمني",
          "انخفاض تكلفة",
          "لا خطر تشغيلي",
          "فاتورة كارثية من خوادم يمولها المهاجم بطلباته",
        ],
        optionsEn: [
          "Security improvement",
          "Lower cost",
          "No operational risk",
          "Catastrophic bill from servers the attacker funds with requests",
        ],
        answer: 3,
        explanationAr: "سقف وحد معدل وتنبيه يحمون الميزانية.",
        explanationEn: "Cap, rate limit, and alert protect the budget.",
      },
    ],
  },
];
