import type { CourseLesson } from "@/data/course-types";

export const cloudSecurityUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "cloud-shared-responsibility-landing-zone",
    titleAr:
      "أمن السحابة ونموذج المسؤولية المشتركة (Shared Responsibility Model): من يحمي ماذا؟",
    titleEn:
      "Cloud security and the shared responsibility model: who protects what?",
    summaryAr:
      "مدخل كورس أمن الحوسبة السحابية (Cloud Security) ضمن مجال الأمن السيبراني، بعد مدخل الأمن السيبراني وأمن تطبيقات الويب وأساسيات الشبكات وLinux. السحابة لا تعني أن مزوّد الخدمة (Cloud Provider) يحمي كل شيء؛ بل تتقاسم المسؤولية: هو يؤمّن البنية التحتية، وأنت تؤمّن الهويات والإعدادات والبيانات. نبني هنا الخريطة الذهنية: نماذج الخدمة (IaaS/PaaS/SaaS)، منطقة الهبوط الآمنة (Landing Zone)، وأشهر أسباب الاختراقات السحابية: إعدادات خاطئة وهويات مسرّبة لا ثغرات في مراكز البيانات.",
    summaryEn:
      "Entry to Cloud Security in the cybersecurity domain, after Cybersecurity Foundations, Web Application Security, Networking Fundamentals, and Linux. The cloud does not mean the provider secures everything; responsibility is shared: they secure the infrastructure, you secure identities, configuration, and data. We build the mental map: service models (IaaS/PaaS/SaaS), the secure landing zone, and the top causes of cloud breaches—misconfiguration and leaked identities, not data-center flaws.",
    duration: "65 دقيقة",
    source:
      "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html",
    prerequisitesAr: [
      "موضع الكورس: مجال الأمن السيبراني بعد مدخل الأمن السيبراني وأمن تطبيقات الويب وأساسيات الشبكات وLinux؛ نفترض فهم HTTP والشبكات وأساسيات سطر الأوامر.",
      "أخلاقية صارمة: كل تطبيق واختبار على حساباتك السحابية ومختبرك المعزول فقط أو بنطاق مكتوب مصرح؛ لا استهداف لحسابات أو موارد لا تملكها.",
      "منظور دفاعي متعدد السحابات: نتعلم المفاهيم أولًا ثم أمثلتها في AWS وMicrosoft Azure وGoogle Cloud، لأن المفاهيم تنتقل والأسماء تتغير.",
    ],
    prerequisitesEn: [
      "Placement: cybersecurity domain after Cybersecurity Foundations, Web Security, Networking, and Linux; HTTP, networking, and CLI basics assumed.",
      "Strict ethics: every exercise runs on your own cloud accounts and isolated lab, or a written authorized scope; never target accounts or resources you do not own.",
      "Multi-cloud defensive lens: concepts first, then examples in AWS, Microsoft Azure, and Google Cloud, because concepts transfer while names change.",
    ],
    objectivesAr: [
      "رسم حدود المسؤولية المشتركة في نماذج IaaS وPaaS وSaaS وتحديد ما يبقى عليك دائمًا.",
      "التمييز بين أمن السحابة نفسها (Security of the Cloud) وأمن ما داخلها (Security in the Cloud).",
      "وصف مكونات منطقة الهبوط الآمنة (Landing Zone): حسابات وهوية وسجلات وحواجز حماية.",
      "تفسير لماذا الإعدادات الخاطئة (Misconfiguration) والهويات المسرّبة صدارة أسباب الحوادث السحابية.",
      "بناء قائمة تحقق أمنية أولى لحساب سحابي جديد قبل نشر أي عبء عمل (Workload).",
    ],
    objectivesEn: [
      "Draw shared-responsibility boundaries across IaaS, PaaS, and SaaS and name what always stays yours.",
      "Distinguish security of the cloud from security in the cloud.",
      "Describe secure landing-zone components: accounts, identity, logging, and guardrails.",
      "Explain why misconfiguration and leaked identities lead cloud incident causes.",
      "Build a first security checklist for a new cloud account before deploying any workload.",
    ],
    explanationAr: [
      "في الحوسبة التقليدية كنت تملك الخادم ونظام تشغيله وشبكته؛ في السحابة تستأجر طبقات. مزوّد الخدمة يؤمّن مراكز البيانات والأجهزة والافتراضية (Hypervisor) والشبكة الفيزيائية، وهذا «أمن السحابة نفسها». أما «أمن ما في السحابة» — من يدخل، وما الصلاحيات، وهل التخزين عام، وهل البيانات مشفرة — فمسؤوليتك أنت. أغلب العناوين الصحفية عن «اختراق سحابي» هي في الحقيقة إعدادات عميل خاطئة لا كسر لبنية المزوّد.",
      "كلما صعدت في نماذج الخدمة انتقلت مسؤوليات للمزوّد وبقيت مسؤوليات لا تنتقل أبدًا. في IaaS (خوادم افتراضية) تدير نظام التشغيل والتحديثات والجدار الناري؛ في PaaS (قواعد بيانات مُدارة ومنصات تطبيقات) يدير المزوّد نظام التشغيل وتبقى عليك الهوية والبيانات وإعدادات الشبكة؛ في SaaS (بريد ومستندات) يبقى عليك من يملك حسابًا، والمصادقة متعددة العوامل (MFA)، وتصنيف البيانات ومشاركتها. البيانات والهوية مسؤوليتك في النماذج كلها.",
      "منطقة الهبوط الآمنة (Landing Zone) هي بيئة حسابات مهيأة قبل أول تطبيق: حسابات منفصلة للإنتاج والتطوير والسجلات والأمن، هوية مركزية بمصادقة متعددة العوامل، تسجيل تدقيق (Audit Log) لا يستطيع فريق التطبيق محوه، وحواجز حماية (Guardrails) تمنع الإعدادات الخطرة آليًا. من يبدأ بتطبيق داخل حساب واحد بصلاحيات جذر (Root) يكتشف لاحقًا أن إعادة البناء أصعب من البناء الصحيح أول مرة.",
      "سطح الهجوم السحابي مختلف: واجهات برمجة (APIs) تتحكم في كل شيء، ومفاتيح وصول (Access Keys) تعمل من أي مكان في العالم، وموارد تُنشأ في دقائق وتُنسى. لذلك أمن السحابة انضباط أتمتة: إعدادات ككود يُراجع، وفحص مستمر للانحراف (Drift)، وتنبيه فوري عند تغيير حساس. هذا الكورس يبني الطبقات بالترتيب: هوية، حسابات، شبكة، بيانات، أسرار، سجلات، ثم منصات وتشغيل وحوكمة ومشروع ختامي.",
    ],
    explanationEn: [
      "Traditionally you owned the server, its OS, and its network; in the cloud you rent layers. The provider secures data centers, hardware, the hypervisor, and physical networking—security of the cloud. Security in the cloud—who can sign in, with what permissions, whether storage is public, whether data is encrypted—is yours. Most 'cloud breach' headlines are really customer misconfigurations, not broken provider infrastructure.",
      "As you climb service models, responsibilities shift to the provider, but some never move. In IaaS (virtual servers) you manage the OS, patching, and firewall; in PaaS (managed databases, app platforms) the provider manages the OS while identity, data, and network settings stay yours; in SaaS (mail, documents) you still own who has an account, MFA, and data classification and sharing. Data and identity are yours in every model.",
      "A secure landing zone is an account environment prepared before the first app: separate accounts for production, development, logs, and security; central identity with MFA; an audit log the app team cannot erase; and guardrails that automatically block dangerous settings. Starting with one account and root privileges teaches later that rebuilding is harder than building right the first time.",
      "The cloud attack surface differs: APIs control everything, access keys work from anywhere on Earth, and resources spin up in minutes and get forgotten. Cloud security is therefore automation discipline: configuration as reviewed code, continuous drift detection, and instant alerts on sensitive changes. This course builds layers in order: identity, accounts, network, data, secrets, logging, then platforms, operations, governance, and a capstone.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما أمن الحوسبة السحابية؟",
            "en": "From zero, no background 1: what is أمن الحوسبة السحابية?"
          },
          "paragraphs": {
            "ar": [
              "حماية البيانات والخدمات المستضافة على الإنترنت بدل أجهزتك المحلية.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات أمن الحوسبة السحابية خطوة بخطوة",
            "en": "From zero 2: set up أمن الحوسبة السحابية tools step by step"
          },
          "paragraphs": {
            "ar": [
              "حساب سحابي تجريبي مجاني يكفي لاحقًا، واحذر تفعيل خدمات مدفوعة دون قصد.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في أمن الحوسبة السحابية",
            "en": "From zero 3: your first practical success in أمن الحوسبة السحابية"
          },
          "paragraphs": {
            "ar": [
              "راجع أذونات حسابك التجريبي وفعّل التحقق بخطوتين؛ أول تأمين سحابي لك.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: ما السحابة ثم الهوية والأذونات ثم حماية البيانات والشبكات ومعالجة الأخطاء ثم الحوكمة المتقدمة. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "خريطة المسؤولية: ثلاث طبقات لا تخلط بينها",
          en: "The responsibility map: three layers never to confuse",
        },
        paragraphs: {
          ar: [
            "قسّم أي خدمة سحابية إلى ثلاث طبقات: بنية المزوّد (أجهزة وافتراضية ومراكز بيانات) لا تراها ولا تديرها؛ طبقة الإعدادات (هويات وسياسات وشبكات وتشفير) تضبطها أنت من وحدة التحكم أو الكود؛ وطبقة البيانات والتطبيق (محتواك ومستخدموك ومنطق عملك) ملكك كليًا. عند كل حادث اسأل: في أي طبقة وقع؟ ستجد أن طبقة الإعدادات هي مسرح أغلب الحوادث.",
            "مثال عملي: حاوية تخزين (Storage Bucket) عامة سرّبت ملفات عملاء. المزوّد لم يُخترق؛ إعداد «عام» اختاره أو قبله العميل، ولم يوجد حاجز يمنعه ولا تنبيه يكشفه. العلاج إذن ليس تغيير المزوّد بل حاجز حماية يمنع العمومية، وفحص وضعية (Posture) مستمر، وتنبيه فوري — ثلاث طبقات دفاعية سنبنيها في هذا الكورس.",
          ],
          en: [
            "Split any cloud service into three layers: provider infrastructure (hardware, virtualization, data centers) you neither see nor manage; the configuration layer (identities, policies, networks, encryption) you set via console or code; and the data/application layer (your content, users, business logic) entirely yours. For every incident ask which layer it happened in—you will find configuration is the stage for most.",
            "Practical example: a public storage bucket leaked customer files. The provider was not breached; a human chose or accepted 'public', with no guardrail blocking it and no alert detecting it. The cure is not switching providers but a guardrail preventing public access, continuous posture scanning, and instant alerting—three defensive layers this course builds.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# دقّق أساسيات حسابك الخاص (مثال AWS، قراءة فقط)\naws sts get-caller-identity          # من أنا، في أي حساب؟\naws iam get-account-summary          # MFA جذر؟ مستخدمون؟ مفاتيح؟\naws s3api list-buckets --query 'Buckets[].Name'",
          explanation: {
            ar: "جرد الهوية والموارد في حسابك أنت بداية أي تدقيق.",
            en: "Inventorying identity and resources in your own account starts any audit.",
          },
          expectedOutput:
            '{\n    "Account": "123456789012",\n    "Arn": "arn:aws:iam::123456789012:user/auditor"\n}',
        },
        table: {
          title: {
            ar: "قرار: ما مسؤوليتك في كل نموذج خدمة؟",
            en: "Decision: what is yours in each service model?",
          },
          headers: {
            ar: ["النموذج", "المزوّد يدير", "أنت تدير دائمًا"],
            en: ["Model", "Provider manages", "You always manage"],
          },
          rows: [
            {
              cellsAr: [
                "IaaS خوادم افتراضية",
                "الأجهزة والافتراضية والشبكة الفيزيائية",
                "نظام التشغيل والتحديثات والهوية والبيانات والجدار الناري",
              ],
              cellsEn: [
                "IaaS virtual servers",
                "Hardware, virtualization, physical network",
                "OS, patching, identity, data, firewall",
              ],
            },
            {
              cellsAr: [
                "PaaS قواعد ومنصات مُدارة",
                "نظام التشغيل والتشغيل والتحديثات",
                "الهوية والبيانات وإعدادات الشبكة والوصول",
              ],
              cellsEn: [
                "PaaS managed platforms",
                "OS, runtime, patching",
                "Identity, data, network and access settings",
              ],
            },
            {
              cellsAr: [
                "SaaS بريد ومستندات",
                "التطبيق والبنية والتشغيل كاملًا",
                "الحسابات وMFA وتصنيف البيانات والمشاركة",
              ],
              cellsEn: [
                "SaaS mail and documents",
                "The whole app and infrastructure",
                "Accounts, MFA, data classification, sharing",
              ],
            },
            {
              cellsAr: [
                "كل النماذج",
                "أمن السحابة نفسها",
                "الهوية والبيانات والإعدادات والمراقبة",
              ],
              cellsEn: [
                "All models",
                "Security of the cloud",
                "Identity, data, configuration, monitoring",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: «السحابة آمنة» و«حسابك آمن» جملتان مختلفتان",
            en: "Note: 'the cloud is secure' and 'your account is secure' are different sentences",
          },
          body: {
            ar: "شهادات المزوّد تغطي بنيته؛ إعداداتك تحتاج ضوابطك أنت وفحصك المستمر.",
            en: "Provider certifications cover their infrastructure; your settings need your own controls and continuous checks.",
          },
        },
      },
      {
        title: {
          ar: "منطقة الهبوط: حسابات منفصلة قبل أول تطبيق",
          en: "Landing zone: separate accounts before the first app",
        },
        paragraphs: {
          ar: [
            "الحساب في السحابة حد عزل (Isolation Boundary) قوي: صلاحيات وشبكات وفواتير وسجلات منفصلة. التصميم الناضج يفصل الإنتاج عن التطوير، ويضع السجلات في حساب أمني لا يصل إليه فريق التطبيق، ويمنع إنشاء موارد خارج مناطق (Regions) معتمدة. اختراق حساب تطوير عندها حادث محدود لا كارثة إنتاج.",
            "حواجز الحماية (Guardrails) نوعان: وقائية تمنع الفعل الخطر قبل حدوثه (سياسات ترفض التخزين العام أو إيقاف التسجيل)، وكاشفة تنبّه بعده بدقائق (فحص وضعية وتنبيهات). الوقائية وحدها قد تعيق العمل إن صيغت بفظاظة، والكاشفة وحدها تصل بعد التسريب؛ النضج في الجمع بينهما مع استثناءات موثقة ومؤقتة.",
          ],
          en: [
            "A cloud account is a strong isolation boundary: separate permissions, networks, billing, and logs. Mature designs separate production from development, put logs in a security account the app team cannot reach, and block resource creation outside approved regions. A compromised dev account is then a contained incident, not a production disaster.",
            "Guardrails come in two kinds: preventive ones block the dangerous action before it happens (policies refusing public storage or disabling logging), and detective ones alert minutes after (posture scans and alerts). Preventive alone can block work if written crudely; detective alone arrives after the leak. Maturity combines both, with documented, expiring exceptions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قائمة جاهزية منطقة هبوط لحساب جديد\nchecks = {\n    "root_mfa_enabled": True,\n    "audit_log_centralized": True,\n    "prod_dev_separated": False,\n    "public_storage_blocked": True,\n    "billing_alerts_on": False,\n}\nfor name, ok in checks.items():\n    print(f"{\'OK \' if ok else \'GAP\'} {name}")',
          explanation: {
            ar: "قائمة تحقق بسيطة تكشف فجوات منطقة الهبوط قبل الإطلاق.",
            en: "A simple checklist exposes landing-zone gaps before launch.",
          },
          expectedOutput: "OK  root_mfa_enabled\nOK  audit_log_centralized\nGAP prod_dev_separated\nOK  public_storage_blocked\nGAP billing_alerts_on",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ صغيرًا لكن منفصلًا",
            en: "Tip: start small but separated",
          },
          body: {
            ar: "حتى مشروع شخصي يستحق حسابين: إنتاج ومختبر، وسجلات لا تُمحى من حساب التطبيق.",
            en: "Even a personal project deserves two accounts—production and lab—and logs the app account cannot erase.",
          },
        },
      },
      {
        title: {
          ar: "تهديدات السحابة الأولى: هوية وإعدادات ونسيان",
          en: "Top cloud threats: identity, configuration, and forgetting",
        },
        paragraphs: {
          ar: [
            "رتب تهديداتك بلا أوهام: مفتاح وصول مسرّب في مستودع كود، صلاحيات مفرطة (Overprivileged) تجعل أي اختراق صغير شاملًا، تخزين أو قاعدة بيانات مكشوفة للإنترنت، موارد منسية بلا تحديث، وغياب تنبيهات فيكتشف العميل الاختراق قبلك. كلها تهديدات إدارية لا تحتاج ثغرة يوم صفر (Zero-Day)؛ علاجها انضباط هوية وإعدادات ومراقبة.",
            "لذلك يبدأ هذا الكورس بالهوية لا بالجدران النارية: في السحابة الهوية هي المحيط الجديد (Identity is the New Perimeter)، لأن طلب API بمفتاح صالح يصل من أي مكان. ثم الحسابات والشبكة والبيانات والأسرار والسجلات، ثم الحاويات والخادميات والبنية ككود وخطوط النشر، ثم الكشف والاستجابة والامتثال ومشروع ختامي يبني منطقة هبوط آمنة كاملة.",
          ],
          en: [
            "Rank threats without illusions: an access key leaked in a code repo, overprivileged permissions making any small compromise total, storage or databases exposed to the internet, forgotten unpatched resources, and missing alerts so customers discover the breach before you. All are administrative threats needing no zero-day; their cure is identity, configuration, and monitoring discipline.",
            "That is why this course starts with identity, not firewalls: in the cloud, identity is the new perimeter, because an API call with a valid key arrives from anywhere. Then accounts, network, data, secrets, and logging; then containers, serverless, infrastructure as code, and pipelines; then detection, response, compliance, and a capstone building a complete secure landing zone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رتّب تهديدات سحابة باحتمال x أثر لحسابك\nthreats = [\n    ("leaked access key", 4, 5),\n    ("public storage bucket", 4, 4),\n    ("forgotten test server", 3, 3),\n    ("provider data-center breach", 1, 5),\n]\nfor name, l, i in sorted(threats, key=lambda t: -(t[1] * t[2])):\n    print(f"{name:32s} risk={l*i}")',
          explanation: {
            ar: "ترتيب المخاطر يوجّه الجهد إلى الهوية والإعدادات أولًا.",
            en: "Risk ranking directs effort to identity and configuration first.",
          },
          expectedOutput: "leaked access key                risk=20\npublic storage bucket            risk=16\nforgotten test server            risk=9\nprovider data-center breach      risk=5",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حساب الجذر ليس حساب عمل يومي",
            en: "Warning: the root account is not a daily work account",
          },
          body: {
            ar: "حساب الجذر (Root) أو المسؤول العام يملك كل شيء ولا تُقيّده السياسات غالبًا؛ اقفله بمصادقة متعددة العوامل واستخدمه للطوارئ فقط.",
            en: "Root/global admin owns everything and policies often cannot constrain it; lock it with MFA and use it for emergencies only.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: «المزوّد مسؤول عن الأمن كله»",
          en: "Mistake: 'the provider handles all security'",
        },
        body: {
          ar: "المزوّد يؤمّن بنيته؛ تخزينك العام ومفتاحك المسرّب مسؤوليتك وستظهر في تقرير الحادث باسمك.",
          en: "The provider secures its infrastructure; your public bucket and leaked key are yours and appear under your name in the incident report.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب واحد لكل شيء",
          en: "Mistake: one account for everything",
        },
        body: {
          ar: "خلط الإنتاج والتطوير والسجلات في حساب واحد يجعل أي مفتاح مسرّب مفتاحًا لكل شيء ويمنع عزل الحوادث.",
          en: "Mixing production, development, and logs in one account makes any leaked key a key to everything and prevents incident isolation.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: البدء بالتطبيق وتأجيل الحواجز",
          en: "Mistake: app first, guardrails later",
        },
        body: {
          ar: "الحواجز بعد انتشار الموارد تعني مطاردة إعدادات خطرة قائمة؛ الحاجز قبل أول مورد يمنعها من الولادة.",
          en: "Guardrails after resources spread mean hunting existing dangerous settings; a guardrail before the first resource prevents their birth.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة مسؤولية لخدمة حقيقية",
          en: "Exercise: responsibility map for a real service",
        },
        prompt: {
          ar: "اختر خدمة تستخدمها (قاعدة بيانات مُدارة أو بريد SaaS أو خادم افتراضي) وارسم جدولًا: ما يديره المزوّد، ما تديره أنت، وما أخطر إعداد بيدك.",
          en: "Pick a service you use (managed database, SaaS mail, or a VM) and draw a table: what the provider manages, what you manage, and your most dangerous setting.",
        },
        requirements: {
          ar: [
            "ثلاث طبقات على الأقل مصنفة بوضوح.",
            "أخطر إعداد بيدك مع حاجز يمنع خطأه.",
          ],
          en: [
            "At least three clearly classified layers.",
            "Your most dangerous setting plus a guardrail against misusing it.",
          ],
        },
        hint: {
          ar: "اسأل عن كل عنصر: لو أخطأت أنا هنا، هل يستطيع المزوّد إنقاذي؟",
          en: "For each element ask: if I err here, can the provider save me?",
        },
        solution: {
          language: "bash",
          code: "cat > responsibility.txt <<'EOF'\nManaged DB (PaaS): provider = OS, patching, backups engine\nMine = who can connect, network exposure, encryption keys,\n       data classification, audit log review\nMost dangerous setting: public endpoint -> guardrail:\n       policy denies public access; alert on change\nEOF\ncat responsibility.txt",
          explanation: {
            ar: "الجدول يحوّل المسؤولية المشتركة من شعار إلى قرارات إعداد.",
            en: "The table turns shared responsibility from slogan into configuration decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قائمة تحقق حساب جديد",
          en: "Exercise: new-account checklist",
        },
        prompt: {
          ar: "اكتب قائمة تحقق من ثمانية بنود لحساب سحابي جديد قبل نشر أي تطبيق، مرتبة من الأعلى خطرًا.",
          en: "Write an eight-item checklist for a new cloud account before deploying any app, ordered by risk.",
        },
        requirements: {
          ar: [
            "بنود هوية وسجلات وتنبيهات فوترة ضمن القائمة.",
            "لكل بند طريقة تحقق لا مجرد نية.",
          ],
          en: [
            "Identity, logging, and billing-alert items included.",
            "A verification method per item, not just intent.",
          ],
        },
        hint: {
          ar: "ابدأ بما لو سُرّب أو غاب جعل بقية البنود بلا قيمة: الجذر والسجلات.",
          en: "Start with what, if leaked or missing, makes the rest worthless: root and logs.",
        },
        solution: {
          language: "python",
          code: 'checklist = [\n    "root MFA on, root keys deleted",\n    "central audit log to security account",\n    "billing + anomaly alerts on",\n    "public storage blocked by policy",\n    "human access via SSO + MFA only",\n    "approved regions only",\n    "default network locked down",\n    "break-glass procedure documented",\n]\nfor i, item in enumerate(checklist, 1):\n    print(i, item)',
          explanation: {
            ar: "قائمة مرتبة بالمخاطر تُنفّذ قبل أول عبء عمل لا بعده.",
            en: "A risk-ordered checklist executed before the first workload, not after.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المزوّد يؤمّن السحابة نفسها؛ أنت تؤمّن ما داخلها: هوية وإعدادات وبيانات.",
      "الهوية والبيانات مسؤوليتك في IaaS وPaaS وSaaS جميعًا.",
      "منطقة الهبوط الآمنة تسبق أول تطبيق: حسابات منفصلة وسجلات محمية وحواجز.",
      "الإعدادات الخاطئة والهويات المسرّبة صدارة أسباب الحوادث السحابية.",
      "في السحابة الهوية هي المحيط الجديد؛ ابدأ بها دائمًا.",
    ],
    takeawaysEn: [
      "The provider secures the cloud itself; you secure what is in it: identity, configuration, data.",
      "Identity and data are yours across IaaS, PaaS, and SaaS alike.",
      "The secure landing zone precedes the first app: separate accounts, protected logs, guardrails.",
      "Misconfiguration and leaked identities lead cloud incident causes.",
      "In the cloud identity is the new perimeter; always start there.",
    ],
    glossary: [
      {
        term: "المسؤولية المشتركة (Shared Responsibility)",
        definition: {
          ar: "تقاسم أمن السحابة بين المزوّد والعميل بحسب النموذج.",
          en: "Splitting cloud security between provider and customer by model.",
        },
      },
      {
        term: "منطقة الهبوط (Landing Zone)",
        definition: {
          ar: "بيئة حسابات مهيأة آمنة قبل نشر التطبيقات.",
          en: "A pre-secured account environment before apps deploy.",
        },
      },
      {
        term: "حواجز الحماية (Guardrails)",
        definition: {
          ar: "سياسات وقائية وكاشفة تمنع الإعدادات الخطرة وتنبّه عنها.",
          en: "Preventive and detective policies blocking and alerting on dangerous settings.",
        },
      },
      {
        term: "الإعداد الخاطئ (Misconfiguration)",
        definition: {
          ar: "ضبط مورد سحابي بصورة مكشوفة أو مفرطة الصلاحية.",
          en: "Setting a cloud resource exposed or overprivileged.",
        },
      },
      {
        term: "عبء العمل (Workload)",
        definition: {
          ar: "تطبيق أو خدمة تعمل في السحابة بمواردها وبياناتها.",
          en: "An application or service running in the cloud with its resources and data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# قائمة جاهزية منطقة هبوط لحساب جديد\nchecks = {\n    "root_mfa_enabled": True,\n    "audit_log_centralized": True,\n    "prod_dev_separated": False,\n    "public_storage_blocked": True,\n    "billing_alerts_on": False,\n}\nfor name, ok in checks.items():\n    print(f"{\'OK \' if ok else \'GAP\'} {name}")',
    quiz: [
      {
        questionAr:
          "حاوية تخزين عامة سرّبت ملفات عملاء ولم يُخترق أي نظام لدى المزوّد. أين وقع الخلل؟",
        questionEn:
          "A public storage bucket leaked customer files and no provider system was breached. Where was the failure?",
        optionsAr: [
          "طبقة إعدادات العميل: غياب حاجز يمنع العمومية وتنبيه يكشفها",
          "مراكز بيانات المزوّد الفيزيائية",
          "طبقة الافتراضية لدى المزوّد",
          "متصفحات العملاء",
        ],
        optionsEn: [
          "The customer configuration layer: no guardrail blocking public access and no alert detecting it",
          "The provider's physical data centers",
          "The provider's virtualization layer",
          "Customers' browsers",
        ],
        answer: 0,
        explanationAr:
          "أمن ما في السحابة مسؤولية العميل: الإعدادات والهوية والبيانات.",
        explanationEn:
          "Security in the cloud is the customer's: configuration, identity, and data.",
      },
      {
        questionAr:
          "شركة تنتقل من خوادم افتراضية IaaS إلى بريد SaaS. ما الذي يبقى مسؤوليتها حتمًا؟",
        questionEn:
          "A company moves from IaaS virtual servers to SaaS mail. What definitely remains its responsibility?",
        optionsAr: [
          "تحديث نظام تشغيل خوادم البريد",
          "الحسابات وMFA وتصنيف البيانات ومشاركتها",
          "أمن مراكز بيانات المزوّد",
          "صيانة الأجهزة الفيزيائية",
        ],
        optionsEn: [
          "Patching the mail servers' operating system",
          "Accounts, MFA, and data classification and sharing",
          "The provider's data-center security",
          "Physical hardware maintenance",
        ],
        answer: 1,
        explanationAr: "الهوية والبيانات لا تنتقلان للمزوّد في أي نموذج.",
        explanationEn:
          "Identity and data never transfer to the provider in any model.",
      },
      {
        questionAr:
          "فريق يبدأ مشروعًا سحابيًا جديدًا ويريد إطلاق تطبيق غدًا في حساب واحد بصلاحيات جذر. النصيحة الأقوى؟",
        questionEn:
          "A team starts a new cloud project and wants to launch tomorrow in one account with root privileges. Strongest advice?",
        optionsAr: [
          "الإطلاق بالجذر ثم التأمين عند أول عميل",
          "إخفاء عنوان وحدة التحكم عن الفريق",
          "منطقة هبوط أولًا: حسابات منفصلة وسجلات محمية وحواجز، ثم التطبيق",
          "كلمة مرور جذر طويلة تكفي",
        ],
        optionsEn: [
          "Launch as root, secure at the first customer",
          "Hide the console address from the team",
          "Landing zone first: separate accounts, protected logs, and guardrails, then the app",
          "A long root password suffices",
        ],
        answer: 2,
        explanationAr:
          "إعادة البناء بعد الانتشار أصعب وأخطر من البناء الصحيح أول مرة.",
        explanationEn:
          "Rebuilding after sprawl is harder and riskier than building right first.",
      },
      {
        questionAr: "أي تهديد سحابي أرجح لشركة صغيرة بلا فريق أمن؟",
        questionEn:
          "Which cloud threat is most likely for a small company with no security team?",
        optionsAr: [
          "كسر افتراضية المزوّد لسرقة ذاكرة الجيران",
          "اقتحام فيزيائي لمركز بيانات",
          "ثغرة يوم صفر في شبكة المزوّد الأساسية",
          "مفتاح وصول مسرّب أو تخزين مكشوف بإعداد خاطئ",
        ],
        optionsEn: [
          "Breaking provider virtualization to steal neighbors' memory",
          "Physical break-in to a data center",
          "A zero-day in the provider's core network",
          "A leaked access key or storage exposed by misconfiguration",
        ],
        answer: 3,
        explanationAr: "الحوادث السحابية الشائعة إدارية: هوية وإعدادات ونسيان.",
        explanationEn:
          "Common cloud incidents are administrative: identity, configuration, forgetting.",
      },
    ],
  },
  {
    slug: "cloud-iam-least-privilege",
    titleAr:
      "الهوية وإدارة الوصول (IAM) وأقل امتياز (Least Privilege): مفاتيح مملكة السحابة",
    titleEn:
      "Identity and access management (IAM) and least privilege: keys to the cloud kingdom",
    summaryAr:
      "في السحابة لا جدار حول مبناك؛ الهوية هي الباب والمفتاح والخزنة معًا. درس إدارة الهوية والوصول (IAM): مستخدمون وأدوار (Roles) وسياسات (Policies)، أقل امتياز عمليًا لا شعارًا، اتحاد هوية (Federation) ودخول موحد (SSO) ومصادقة متعددة العوامل (MFA)، ولماذا مفاتيح الوصول الطويلة العمر قنابل موقوتة وكيف نستبدلها باعتماديات مؤقتة.",
    summaryEn:
      "In the cloud there is no wall around your building; identity is door, key, and vault at once. This IAM lesson covers users, roles, and policies; least privilege in practice, not as a slogan; federation, SSO, and MFA; and why long-lived access keys are ticking bombs and how temporary credentials replace them.",
    duration: "70 دقيقة",
    source:
      "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html",
    prerequisitesAr: [
      "الدرس السابق: المسؤولية المشتركة ومنطقة الهبوط؛ الهوية مسؤوليتك في كل النماذج.",
      "أخلاقية: طبّق على حساباتك ومختبرك فقط؛ لا تجرب صلاحيات على حسابات غيرك.",
    ],
    prerequisitesEn: [
      "Previous lesson: shared responsibility and landing zones; identity is yours in every model.",
      "Ethics: apply only on your accounts and lab; never test permissions on others' accounts.",
    ],
    objectivesAr: [
      "التمييز بين المستخدم والدور والسياسة ومتى يُستخدم كل منها.",
      "كتابة سياسة أقل امتياز ضيقة بموارد وشروط محددة بدل صلاحيات شاملة.",
      "تصميم دخول بشري عبر اتحاد هوية وSSO وMFA دون مفاتيح طويلة العمر.",
      "منح عبء العمل هوية دور باعتماديات مؤقتة بدل مفاتيح مضمّنة في الكود.",
      "مراجعة الصلاحيات غير المستخدمة وإزالتها دوريًا بأدوات تحليل الوصول.",
    ],
    objectivesEn: [
      "Distinguish users, roles, and policies and when each is used.",
      "Write a narrow least-privilege policy with specific resources and conditions instead of blanket rights.",
      "Design human access via federation, SSO, and MFA without long-lived keys.",
      "Give workloads a role identity with temporary credentials instead of keys embedded in code.",
      "Review and remove unused permissions periodically with access-analysis tools.",
    ],
    explanationAr: [
      "إدارة الهوية والوصول (IAM) تجيب عن ثلاثة أسئلة لكل طلب: من الفاعل (Principal)؟ ما الفعل المسموح (Action)؟ على أي مورد (Resource) وبأي شروط (Conditions)؟ سياسة تقول «اسمح بكل شيء على كل شيء» تجيب بلا حدود، فتصبح أي هوية مسرّبة ملكًا كاملًا للحساب. السياسة الجيدة ضيقة كوصفة: أفعال محددة، موارد بأسمائها، شروط مثل شبكة المصدر أو وجود MFA.",
      "الأدوار (Roles) هي قلب الأمن السحابي الحديث: هوية تُرتدى مؤقتًا باعتماديات تنتهي خلال ساعات، لا مفتاح دائم يُسرق ويعمل للأبد. الإنسان يرتدى دورًا عبر الدخول الموحد بعد MFA؛ الخادم أو الدالة ترتدى دورًا تلقائيًا من المنصة دون أي سر في الكود. كلما قلّت الاعتماديات الطويلة العمر قلّ ما يمكن تسريبه.",
      "أقل امتياز (Least Privilege) رحلة لا حالة: ابدأ بصلاحيات ضيقة، راقب ما يُستخدم فعلًا في سجلات التدقيق، واحذف الباقي. أدوات مثل محلل الوصول (Access Analyzer) ومراجعات الصلاحيات غير المستخدمة في Azure وGoogle Cloud تكشف سياسات منحتها «مؤقتًا» قبل سنة. الصلاحية غير المستخدمة خطر بلا فائدة: المهاجم وحده قد يستخدمها.",
      "افصل واجبات حساسة: من ينشر الكود لا يعدّل سياسات الأمن، ومن يقرأ البيانات لا يمحو السجلات، ومن يوافق على الاستثناء لا يطلبه. وفصل البيئات: صلاحية إنتاج لا تُمنح مع صلاحية تطوير في الهوية نفسها. هذه الفصول تجعل اختراق هوية واحدة حادثًا محدودًا قابلًا للاحتواء بدل انهيار شامل.",
    ],
    explanationEn: [
      "IAM answers three questions per request: who is the principal, what action is allowed, on which resource under what conditions? A policy saying 'allow everything on everything' answers without limits, so any leaked identity owns the account. A good policy is narrow like a prescription: specific actions, named resources, conditions such as source network or MFA presence.",
      "Roles are the heart of modern cloud security: an identity worn temporarily with credentials expiring in hours, not a permanent key that can be stolen and work forever. Humans assume roles via SSO after MFA; servers and functions assume roles automatically from the platform with no secret in code. The fewer long-lived credentials, the less there is to leak.",
      "Least privilege is a journey, not a state: start narrow, watch what is actually used in audit logs, delete the rest. Tools like Access Analyzer and unused-permission reviews in Azure and Google Cloud expose policies granted 'temporarily' a year ago. An unused permission is risk without benefit: only the attacker may use it.",
      "Separate sensitive duties: who deploys code does not edit security policies, who reads data does not erase logs, who approves exceptions does not request them. And separate environments: production rights are not granted alongside development rights in one identity. These separations make one compromised identity a containable incident instead of total collapse.",
    ],
    sections: [
      {
        title: {
          ar: "سياسة ضيقة: أفعال وموارد وشروط",
          en: "A narrow policy: actions, resources, conditions",
        },
        paragraphs: {
          ar: [
            "قارن سياستين: الأولى تسمح بكل أفعال التخزين على كل الحاويات؛ الثانية تسمح بقراءة وكتابة كائنات حاوية واحدة بشرط اتصال مشفر ومصدر شبكي معروف. الثانية لو سُرّبت اعتمادياتها ضررها محصور في حاوية واحدة. كتابة السياسات الضيقة أصعب قليلًا أول مرة وأرخص كثيرًا عند أول حادث.",
            "الشروط (Conditions) سلاح مهمل: اشترط MFA للأفعال الحساسة، وقيّد المنطقة، وامنع الوصول من خارج شبكة الشركة، واشترط وسوم (Tags) الموارد لفريق معين. وسياسات الرفض الصريح (Explicit Deny) تتغلب على السماح، فهي أداة الحواجز: امنع إيقاف التسجيل أو جعل التخزين عامًا مهما كانت صلاحيات الطالب.",
          ],
          en: [
            "Compare two policies: the first allows all storage actions on all buckets; the second allows reading and writing objects in one bucket only over encrypted connections from a known network. If the second's credentials leak, damage is confined to one bucket. Narrow policies are slightly harder to write once and far cheaper at the first incident.",
            "Conditions are a neglected weapon: require MFA for sensitive actions, restrict regions, deny access from outside the corporate network, require resource tags for a given team. Explicit deny beats allow, making it the guardrail tool: forbid disabling logging or making storage public regardless of the requester's rights.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "Version": "2012-10-17",\n  "Statement": [{\n    "Effect": "Allow",\n    "Action": ["s3:GetObject", "s3:PutObject"],\n    "Resource": "arn:aws:s3:::app-uploads-prod/*",\n    "Condition": {"Bool": {"aws:SecureTransport": "true"}}\n  }]\n}',
          explanation: {
            ar: "سياسة تخزين ضيقة: حاوية واحدة واتصال مشفر فقط.",
            en: "A narrow storage policy: one bucket, encrypted transport only.",
          },
          expectedOutput:
            "Policy valid: 2 actions, 1 resource pattern, 1 condition",
        },
        table: {
          title: {
            ar: "قرار: أي هوية لأي فاعل؟",
            en: "Decision: which identity for which actor?",
          },
          headers: {
            ar: ["الفاعل", "الهوية الصحيحة", "ما نتجنبه"],
            en: ["Actor", "Right identity", "What to avoid"],
          },
          rows: [
            {
              cellsAr: [
                "مهندس بشري",
                "SSO + MFA + دور بجلسة قصيرة",
                "مستخدم بمفتاح دائم وكلمة مرور فقط",
              ],
              cellsEn: [
                "Human engineer",
                "SSO + MFA + short-session role",
                "User with permanent key and password only",
              ],
            },
            {
              cellsAr: [
                "خادم أو دالة",
                "دور عبء عمل باعتماديات مؤقتة",
                "مفتاح مضمّن في الكود أو الصورة",
              ],
              cellsEn: [
                "Server or function",
                "Workload role with temporary credentials",
                "Key embedded in code or image",
              ],
            },
            {
              cellsAr: [
                "خط نشر CI/CD",
                "اتحاد OIDC قصير العمر لكل تشغيل",
                "مفتاح طويل العمر في أسرار المستودع",
              ],
              cellsEn: [
                "CI/CD pipeline",
                "Short-lived OIDC federation per run",
                "Long-lived key in repo secrets",
              ],
            },
            {
              cellsAr: [
                "شريك خارجي",
                "دور عابر للحسابات بشروط مصدر صارمة",
                "مشاركة مفاتيح حسابك مع الشريك",
              ],
              cellsEn: [
                "External partner",
                "Cross-account role with strict source conditions",
                "Sharing your account keys with the partner",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النجمة * في السياسة قرار أمني",
            en: "Note: a wildcard * in a policy is a security decision",
          },
          body: {
            ar: "كل نجمة في فعل أو مورد توسّع ضرر التسريب؛ برّرها أو احذفها.",
            en: "Every wildcard in action or resource widens leak damage; justify it or remove it.",
          },
        },
      },
      {
        title: {
          ar: "بشر بلا مفاتيح: اتحاد ودخول موحد وMFA",
          en: "Humans without keys: federation, SSO, and MFA",
        },
        paragraphs: {
          ar: [
            "التصميم الحديث لدخول البشر: مزوّد هوية مركزي (Identity Provider) مثل Microsoft Entra ID أو Google Workspace أو Okta، دخول موحد (SSO) لكل الحسابات السحابية، مصادقة متعددة العوامل مقاومة للتصيد (مفاتيح أمان أو مفاتيح مرور Passkeys) للمسؤولين، وصلاحيات تُمنح بجلسات قصيرة لا بمفاتيح دائمة. مغادرة موظف عندها إغلاق حساب مركزي واحد لا مطاردة مفاتيح في خمس سحابات.",
            "وصول الطوارئ (Break-Glass) حسابان مقفلان بمصادقة قوية وإجراءات موثقة، يُستخدمان عند تعطل مزوّد الهوية نفسه، وكل استخدامهما ينبّه فورًا. بدونهما قد تُقفل خارج حساباتك؛ وباستخدامهما اليومي ينهار نموذج الهوية كله. وثّق الإجراء واختبره دوريًا في مختبرك.",
          ],
          en: [
            "Modern human access design: a central identity provider such as Microsoft Entra ID, Google Workspace, or Okta; SSO into every cloud account; phishing-resistant MFA (security keys or passkeys) for admins; and permissions granted as short sessions, not permanent keys. An employee departure becomes closing one central account, not hunting keys across five clouds.",
            "Break-glass access means two accounts locked with strong MFA and documented procedures, used when the identity provider itself fails, with every use alerting instantly. Without them you may be locked out of your own accounts; using them daily collapses the whole identity model. Document the procedure and test it periodically in your lab.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# افحص وضع وصولك البشري الخاص (عصر AWS IAM Identity Center)\naws sts get-caller-identity   # توقع ARN دور مفترض، لا مستخدم\naws iam list-users            # مثاليًا: لا أحد تقريبًا، بلا مستخدمي وحدة تحكم\naws iam list-access-keys --user-name legacy-deploy  # hunt old keys",
          explanation: {
            ar: "هوية بجلسة مؤقتة ومستخدمون قلائل: علامة نضج.",
            en: "Session-based identity and almost no users: a sign of maturity.",
          },
          expectedOutput:
            '"Arn": "arn:aws:sts::123456789012:assumed-role/Admin/sara"',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: امنح الصلاحية عند الحاجة لا قبلها",
            en: "Tip: grant access just in time, not in advance",
          },
          body: {
            ar: "وصول مؤقت بموافقة وسجل (Just-in-Time Access) يلغي صلاحيات إدارية دائمة نائمة تنتظر مهاجمًا.",
            en: "Just-in-time access with approval and logging removes dormant standing admin rights waiting for an attacker.",
          },
        },
      },
      {
        title: {
          ar: "أعباء عمل بهوية دور لا أسرار في الكود",
          en: "Workloads with role identity, no secrets in code",
        },
        paragraphs: {
          ar: [
            "كل خادم ودالة وحاوية تستطيع حمل هوية دور تمنحها المنصة اعتماديات مؤقتة وتدوّرها تلقائيًا. البديل القديم — مفتاح وصول مضمّن في الكود أو متغيرات بيئة منسية — هو أشهر مصدر تسريب في المستودعات العامة. القاعدة: إن احتاج كودك مفتاحًا مكتوبًا فالتصميم خاطئ؛ ابحث عن هوية عبء العمل (Workload Identity) في منصتك.",
            "راجع دوريًا: مفاتيح لم تُستخدم منذ 90 يومًا تُعطّل ثم تُحذف، وسياسات بصلاحيات لم تُلمس تُضيّق، وأدوار يمكن ارتداؤها من حسابات خارجية تُراجع بشروط مصدر صارمة (External ID أو ما يعادله). تقرير شهري قصير يمنع تراكم «المؤقت» الذي يصبح دائمًا.",
          ],
          en: [
            "Every server, function, and container can carry a role identity whose temporary credentials the platform issues and rotates automatically. The old alternative—an access key embedded in code or forgotten environment variables—is the most famous leak source in public repos. Rule: if your code needs a written key, the design is wrong; find your platform's workload identity.",
            "Review periodically: keys unused for 90 days get disabled then deleted, policies with untouched permissions get narrowed, and roles assumable from external accounts get strict source conditions (External ID or equivalent). A short monthly report prevents 'temporary' from becoming permanent.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ابحث مفاتيح وصول قديمة في تصدير جرد حسابك\nkeys = [\n    ("deploy-bot", 12), ("legacy-ci", 240), ("backup-script", 95),\n]\nfor name, idle_days in keys:\n    action = "DISABLE+DELETE" if idle_days > 90 else "keep+monitor"\n    print(f"{name:15s} idle={idle_days:3d}d  {action}")',
          explanation: {
            ar: "مفاتيح خاملة أكثر من 90 يومًا خطر بلا فائدة.",
            en: "Keys idle over 90 days are risk without benefit.",
          },
          expectedOutput: "deploy-bot      idle= 12d  keep+monitor\nlegacy-ci       idle=240d  DISABLE+DELETE\nbackup-script   idle= 95d  DISABLE+DELETE",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مفتاح في مستودع عام يُستغل خلال دقائق",
            en: "Warning: a key in a public repo is exploited within minutes",
          },
          body: {
            ar: "روبوتات تمسح المستودعات العامة باستمرار؛ عند التسريب عطّل المفتاح فورًا ثم حقق، لا العكس.",
            en: "Bots scan public repos continuously; on leak, disable the key immediately, then investigate—not the reverse.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: صلاحيات مسؤول «مؤقتة» للجميع",
          en: "Mistake: 'temporary' admin for everyone",
        },
        body: {
          ar: "المؤقت في الهوية يصبح دائمًا ما لم يُجدول حذفه؛ امنح ضيقًا ووسّع بطلب موثق.",
          en: "Temporary in identity becomes permanent unless deletion is scheduled; grant narrow and widen by documented request.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفاتيح طويلة العمر في الكود والصور",
          en: "Mistake: long-lived keys in code and images",
        },
        body: {
          ar: "الكود يُنسخ ويُسرّب ويُبنى في صور؛ هوية الدور تلغي السر أصلًا.",
          en: "Code gets copied, leaked, and baked into images; role identity removes the secret entirely.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بلا MFA للمسؤولين",
          en: "Mistake: no MFA for admins",
        },
        body: {
          ar: "كلمة مرور مسرّبة واحدة بلا عامل ثانٍ تعني حسابًا كاملًا للمهاجم.",
          en: "One leaked password without a second factor means a whole account for the attacker.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تضييق سياسة مفرطة",
          en: "Exercise: narrow an overprivileged policy",
        },
        prompt: {
          ar: "سياسة تسمح بكل أفعال التخزين وقواعد البيانات على كل الموارد لفريق تقارير يقرأ فقط من حاوية واحدة. أعد كتابتها بأقل امتياز مع شروط.",
          en: "A policy allows all storage and database actions on all resources for a reporting team that only reads one bucket. Rewrite it least-privilege with conditions.",
        },
        requirements: {
          ar: [
            "أفعال قراءة فقط ومورد واحد مسمى.",
            "شرطان على الأقل (تشفير نقل، MFA أو شبكة).",
          ],
          en: [
            "Read-only actions and one named resource.",
            "At least two conditions (transport encryption, MFA, or network).",
          ],
        },
        hint: {
          ar: "اسأل الفريق ماذا يفعل فعلًا أسبوعيًا، لا ماذا قد يحتاج يومًا ما.",
          en: "Ask what the team actually does weekly, not what it might need someday.",
        },
        solution: {
          language: "json",
          code: '{\n  "Statement": [{\n    "Effect": "Allow",\n    "Action": ["s3:GetObject", "s3:ListBucket"],\n    "Resource": ["arn:aws:s3:::reports-prod",\n                 "arn:aws:s3:::reports-prod/*"],\n    "Condition": {\n      "Bool": {"aws:SecureTransport": "true",\n               "aws:MultiFactorAuthPresent": "true"}\n    }\n  }]\n}',
          explanation: {
            ar: "قراءة حاوية واحدة باتصال مشفر وMFA: ضرر التسريب محصور.",
            en: "Reading one bucket over encrypted transport with MFA: leak damage contained.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة إلغاء المفاتيح الطويلة",
          en: "Exercise: long-lived key elimination plan",
        },
        prompt: {
          ar: "حساب فيه 14 مفتاح وصول: 5 لبشر و6 لخوادم و3 لخطوط نشر. ضع خطة استبدال لكل فئة بترتيب خطر.",
          en: "An account has 14 access keys: 5 for humans, 6 for servers, 3 for pipelines. Plan replacements per category in risk order.",
        },
        requirements: {
          ar: [
            "بديل محدد لكل فئة (SSO، دور عبء عمل، OIDC).",
            "خطوة تحقق قبل حذف كل مفتاح.",
          ],
          en: [
            "A specific replacement per category (SSO, workload role, OIDC).",
            "A verification step before deleting each key.",
          ],
        },
        hint: {
          ar: "راجع سجل آخر استخدام؛ الخامل يُحذف أولًا بلا ألم.",
          en: "Check last-used logs; idle keys delete first, painlessly.",
        },
        solution: {
          language: "bash",
          code: "cat > key-plan.txt <<'EOF'\n1. Idle >90d keys: disable, watch 7d, delete\n2. Humans -> SSO + MFA + short-session roles\n3. Servers/functions -> workload roles, remove env keys\n4. CI/CD -> OIDC federation per run, no stored keys\nVerify: audit log shows zero calls with old keys for 14d\nEOF\ncat key-plan.txt",
          explanation: {
            ar: "خطة مرتبة بالمخاطر مع تحقق من السجلات قبل الحذف النهائي.",
            en: "A risk-ordered plan verifying via logs before final deletion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهوية هي المحيط الجديد؛ سياسة ضيقة تحصر ضرر أي تسريب.",
      "أدوار باعتماديات مؤقتة للبشر وأعباء العمل وخطوط النشر، لا مفاتيح دائمة.",
      "أقل امتياز رحلة: ابدأ ضيقًا، راقب الاستخدام، احذف الباقي دوريًا.",
      "SSO وMFA مقاومة للتصيد للمسؤولين، وحساب طوارئ موثق ومنبّه.",
      "فصل الواجبات والبيئات يجعل اختراق هوية حادثًا محدودًا.",
    ],
    takeawaysEn: [
      "Identity is the new perimeter; a narrow policy contains any leak's damage.",
      "Roles with temporary credentials for humans, workloads, and pipelines—no permanent keys.",
      "Least privilege is a journey: start narrow, watch usage, delete the rest periodically.",
      "SSO and phishing-resistant MFA for admins, plus documented, alerting break-glass.",
      "Separating duties and environments makes one identity compromise a contained incident.",
    ],
    glossary: [
      {
        term: "إدارة الهوية والوصول (IAM)",
        definition: {
          ar: "من يفعل ماذا على أي مورد وبأي شروط.",
          en: "Who may do what on which resource under what conditions.",
        },
      },
      {
        term: "أقل امتياز (Least Privilege)",
        definition: {
          ar: "صلاحيات بقدر الحاجة الفعلية فقط.",
          en: "Permissions only as broad as the actual need.",
        },
      },
      {
        term: "الدور (Role)",
        definition: {
          ar: "هوية مؤقتة تُرتدى باعتماديات قصيرة العمر.",
          en: "A temporary identity assumed with short-lived credentials.",
        },
      },
      {
        term: "اتحاد الهوية (Federation)",
        definition: {
          ar: "دخول بهوية مركزية خارجية عبر SSO بدل حسابات محلية.",
          en: "Signing in with a central external identity via SSO instead of local accounts.",
        },
      },
      {
        term: "هوية عبء العمل (Workload Identity)",
        definition: {
          ar: "هوية دور للخادم أو الدالة دون أسرار مكتوبة.",
          en: "Role identity for a server or function with no written secrets.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# افحص وضع وصولك البشري الخاص (عصر AWS IAM Identity Center)\naws sts get-caller-identity   # توقع ARN دور مفترض، لا مستخدم\naws iam list-users            # مثاليًا: لا أحد تقريبًا، بلا مستخدمي وحدة تحكم\naws iam list-access-keys --user-name legacy-deploy  # hunt old keys",
    quiz: [
      {
        questionAr:
          "دالة سحابية تحتاج قراءة حاوية واحدة، والمطور وضع مفتاح مسؤول في متغيرات البيئة «للسرعة». الحكم والبديل؟",
        questionEn:
          "A cloud function needs to read one bucket; the developer put an admin key in environment variables 'for speed'. Verdict and alternative?",
        optionsAr: [
          "مقبول إن كانت متغيرات البيئة سرية",
          "مرفوض: دور عبء عمل بصلاحية قراءة الحاوية فقط واعتماديات مؤقتة",
          "مقبول إن دوّر المفتاح سنويًا",
          "مرفوض فقط إن كان المستودع عامًا",
        ],
        optionsEn: [
          "Acceptable if environment variables are secret",
          "Rejected: a workload role with read on that bucket only and temporary credentials",
          "Acceptable if the key rotates yearly",
          "Rejected only if the repo is public",
        ],
        answer: 1,
        explanationAr: "هوية الدور تلغي السر المكتوب وتضيّق الصلاحية معًا.",
        explanationEn:
          "Role identity removes the written secret and narrows permission together.",
      },
      {
        questionAr:
          "سياسة تسمح بكل أفعال التخزين على كل الموارد لفريق تقارير يقرأ حاوية واحدة. أخطر ما فيها؟",
        questionEn:
          "A policy allows all storage actions on all resources for a reporting team reading one bucket. Its worst aspect?",
        optionsAr: [
          "طول نص السياسة",
          "غياب وصف للسياسة",
          "تسريب اعتمادياتها يمنح حذف وتسريب كل التخزين لا قراءة حاوية",
          "استخدام JSON بدل YAML",
        ],
        optionsEn: [
          "The policy text length",
          "Missing policy description",
          "Leaked credentials grant deleting and leaking all storage, not reading one bucket",
          "Using JSON instead of YAML",
        ],
        answer: 2,
        explanationAr: "أقل امتياز يحصر ضرر التسريب في الحاجة الفعلية فقط.",
        explanationEn:
          "Least privilege confines leak damage to the actual need only.",
      },
      {
        questionAr:
          "موظف غادر الشركة وكان يدخل خمسة حسابات سحابية بمفاتيح شخصية. ما التصميم الذي كان سيجعل المغادرة إغلاقًا واحدًا؟",
        questionEn:
          "An employee left who accessed five cloud accounts with personal keys. Which design makes departure a single closure?",
        optionsAr: [
          "مفاتيح أطول لكل حساب",
          "كلمة مرور موحدة للحسابات الخمسة",
          "إخفاء أسماء الحسابات عنه",
          "اتحاد هوية مركزي SSO وMFA وأدوار بجلسات قصيرة بلا مفاتيح شخصية",
        ],
        optionsEn: [
          "Longer keys per account",
          "One shared password for the five accounts",
          "Hiding account names from them",
          "Central identity federation with SSO, MFA, and short-session roles, no personal keys",
        ],
        answer: 3,
        explanationAr:
          "هوية مركزية واحدة تُغلق مرة فتنتهي كل الجلسات والصلاحيات.",
        explanationEn:
          "One central identity closed once ends all sessions and permissions.",
      },
      {
        questionAr:
          "مراجعة أظهرت صلاحيات حذف قواعد بيانات لم تُستخدم منذ سنة في دور تشغيل. القرار؟",
        questionEn:
          "A review shows database-delete permissions unused for a year in an operations role. Decision?",
        optionsAr: [
          "إزالتها: صلاحية غير مستخدمة خطر بلا فائدة قد يستخدمه مهاجم",
          "إبقاؤها احتياطًا لطوارئ مستقبلية",
          "نقلها لدور آخر أوسع",
          "إخفاؤها من التقارير",
        ],
        optionsEn: [
          "Remove them: an unused permission is risk without benefit an attacker may use",
          "Keep them for future emergencies",
          "Move them to a broader role",
          "Hide them from reports",
        ],
        answer: 0,
        explanationAr: "أقل امتياز رحلة مراجعة مستمرة بسجلات الاستخدام الفعلي.",
        explanationEn:
          "Least privilege is continuous review using actual usage logs.",
      },
    ],
  },
  {
    slug: "cloud-organizations-guardrails",
    titleAr:
      "المنظمات والحسابات المتعددة (Organizations & Multi-Account): عزل وحواجز على نطاق واسع",
    titleEn:
      "Organizations and multi-account strategy: isolation and guardrails at scale",
    summaryAr:
      "حساب واحد يكفي للتجربة ولا يكفي لشركة. درس هيكل المنظمات السحابية: حسابات واشتراكات ومشاريع منفصلة للإنتاج والتطوير والأمن والسجلات، سياسات تحكم خدمية (SCPs) وسياسات Azure وقيود Google Cloud كحواجز وقائية، وفوترة ووسوم وحدود مناطق، حتى يصبح الخطأ الفردي حادثًا محدودًا لا كارثة شاملة.",
    summaryEn:
      "One account suffices for experiments, not for a company. This lesson covers cloud organization structure: separate accounts, subscriptions, and projects for production, development, security, and logs; service control policies, Azure Policy, and Google Cloud organization policies as preventive guardrails; plus billing, tagging, and region limits—so an individual mistake stays a contained incident, not a total disaster.",
    duration: "65 دقيقة",
    source:
      "https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html",
    prerequisitesAr: [
      "الدرس السابق: IAM وأقل امتياز والأدوار؛ هنا نوسّع العزل من الهوية إلى الحساب كله.",
      "أخلاقية: صمّم وطبّق على منظمتك ومختبرك فقط.",
    ],
    prerequisitesEn: [
      "Previous lesson: IAM, least privilege, roles; here isolation expands from identity to the whole account.",
      "Ethics: design and apply only on your organization and lab.",
    ],
    objectivesAr: [
      "تصميم هيكل حسابات متعدد يعزل الإنتاج والتطوير والأمن والسجلات والفوترة.",
      "كتابة حواجز وقائية تمنع إيقاف السجلات والتخزين العام والمناطق غير المعتمدة.",
      "التمييز بين الحواجز الوقائية والكاشفة ومتى يُستخدم كل نوع.",
      "إدارة الاستثناءات بموافقة وانتهاء وتوثيق بدل فتح الحاجز نهائيًا.",
      "ربط الوسوم والفوترة بالمسؤولية حتى يعرف كل مورد مالكه وكلفته.",
    ],
    objectivesEn: [
      "Design a multi-account structure isolating production, development, security, logs, and billing.",
      "Write preventive guardrails blocking log disabling, public storage, and unapproved regions.",
      "Distinguish preventive from detective guardrails and when to use each.",
      "Manage exceptions with approval, expiry, and documentation instead of removing guardrails.",
      "Tie tagging and billing to accountability so every resource has an owner and a cost.",
    ],
    explanationAr: [
      "الحساب حد عزل طبيعي في السحابة: صلاحياته وشبكاته وسجلاته وفواتيره منفصلة، ولا يعبره شيء إلا بسياسة صريحة. في AWS يسمى حسابًا داخل منظمة (Organization)، وفي Azure اشتراكًا (Subscription) تحت مجموعات إدارة، وفي Google Cloud مشروعًا (Project) تحت مجلدات. الأسماء تختلف والمبدأ واحد: عزل بالحساب أقوى من عزل بالصلاحيات وحدها داخل حساب مزدحم.",
      "هيكل ناضج يبدأ بوحدات تنظيمية: أمن (سجلات مركزية وأدوات كشف)، بنية مشتركة (شبكة وهوية)، أعباء عمل (إنتاج وتطوير واختبار منفصلة)، ومختبرات (تجريب بحدود إنفاق وإطفاء تلقائي). حساب السجلات لا يملك فريق التطبيق صلاحية تعديله، فتبقى الأدلة سليمة حتى لو اخترق حساب الإنتاج. وحساب المختبر يمتص أخطاء التعلم بعيدًا عن العملاء.",
      "الحواجز الوقائية على مستوى المنظمة هي أقوى ضوابطك: سياسات تحكم خدمية (SCPs) في AWS وسياسات Azure (Azure Policy) وقيود منظمة Google Cloud ترفض أفعالًا حتى على مسؤولي الحسابات الفرعية: إيقاف سجل التدقيق، جعل التخزين عامًا، إنشاء موارد خارج مناطق معتمدة، أو مغادرة المنظمة. حاجز واحد مكتوب جيدًا يمنع فئة كاملة من الحوادث في كل الحسابات دفعة واحدة.",
      "الحواجز تحتاج إدارة استثناءات ناضجة وإلا عطّلها الناس: طلب موثق بسبب ومدة، موافقة من مالك الأمن، انتهاء تلقائي، وتنبيه أثناء سريان الاستثناء. ومعها انضباط وسوم (Tags/Labels): مالك وبيئة ومركز كلفة على كل مورد، وحدود إنفاق وتنبيهات فوترة لكل حساب. مورد بلا مالك مورد منسي قادم، وفاتورة بلا تنبيه تعدين عملات محتمل.",
    ],
    explanationEn: [
      "The account is the cloud's natural isolation boundary: its permissions, networks, logs, and billing are separate, and nothing crosses without explicit policy. AWS calls it an account in an Organization, Azure a subscription under management groups, Google Cloud a project under folders. Names differ, the principle is one: isolation by account beats isolation by permissions alone inside a crowded account.",
      "A mature structure starts with organizational units: security (central logs, detection tooling), shared infrastructure (network, identity), workloads (separate production, development, testing), and sandboxes (experimentation with spend caps and auto-shutdown). The log account is not editable by the app team, so evidence survives even a production compromise. Sandbox accounts absorb learning mistakes away from customers.",
      "Organization-level preventive guardrails are your strongest controls: AWS service control policies (SCPs), Azure Policy, and Google Cloud organization policy constraints refuse actions even for sub-account admins: disabling audit logs, making storage public, creating resources outside approved regions, or leaving the organization. One well-written guardrail prevents a whole incident class across every account at once.",
      "Guardrails need mature exception handling or people will disable them: a documented request with reason and duration, security-owner approval, automatic expiry, and alerting while the exception lives. Alongside, tagging discipline: owner, environment, and cost center on every resource, plus spend caps and billing alerts per account. An ownerless resource is a future forgotten resource; a bill without alerts is potential crypto-mining.",
    ],
    sections: [
      {
        title: {
          ar: "رسم الهيكل: وحدات تنظيمية قبل الحسابات",
          en: "Drawing the structure: organizational units before accounts",
        },
        paragraphs: {
          ar: [
            "ابدأ من الأسئلة لا من الأدوات: ما الذي يجب ألا يلمس الإنتاج أبدًا؟ أين تعيش السجلات حتى لا يمحوها مخترق؟ أين يجرب المهندسون بأمان؟ إجاباتها ترسم الوحدات: أمن، بنية مشتركة، أعباء إنتاج، أعباء غير إنتاج، مختبرات. كل وحدة تحمل حواجزها الخاصة: المختبر حدود إنفاق وإطفاء، والإنتاج أشد الحواجز وأقل الصلاحيات البشرية.",
            "حساب جديد يجب أن يولد آمنًا لا أن يُؤمّن لاحقًا: قالب حساب (Account Vending) ينشئه بالسجلات والحواجز والوسوم والتنبيهات جاهزة. كل حساب يُنشأ يدويًا على عجل هو فجوة مستقبلية؛ الأتمتة هنا ليست رفاهية بل ضابط أمني بحد ذاته.",
          ],
          en: [
            "Start from questions, not tools: what must never touch production? Where do logs live so an intruder cannot erase them? Where do engineers experiment safely? Answers draw the units: security, shared infrastructure, production workloads, non-production workloads, sandboxes. Each unit carries its own guardrails: sandboxes get spend caps and shutdown; production gets the strictest guardrails and fewest human rights.",
            "A new account must be born secure, not secured later: an account-vending template creates it with logs, guardrails, tags, and alerts ready. Every hand-made rushed account is a future gap; automation here is not luxury but a security control itself.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# ارسم شجرة منظمة (مفاهيمي، أي سحابة)\ncat <<'EOF'\nOrganization\n|-- Security OU        (log-archive, security-tooling)\n|-- Infrastructure OU  (network, identity)\n|-- Workloads OU\n|   |-- prod-app       (strict guardrails)\n|   `-- dev-app        (looser, no prod data)\n`-- Sandbox OU         (spend cap, auto-shutdown)\nEOF",
          explanation: {
            ar: "شجرة منظمة تعزل الأمن والسجلات عن أعباء العمل.",
            en: "An organization tree isolating security and logs from workloads.",
          },
          expectedOutput: "Organization\n|-- Security OU",
        },
        table: {
          title: {
            ar: "قرار: وقائي أم كاشف؟",
            en: "Decision: preventive or detective?",
          },
          headers: {
            ar: ["الخطر", "النوع الأنسب", "لماذا"],
            en: ["Risk", "Best type", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إيقاف سجل التدقيق",
                "وقائي: رفض فوري",
                "لا سبب مشروعًا تقريبًا، والضرر فوري",
              ],
              cellsEn: [
                "Disabling audit logs",
                "Preventive: instant deny",
                "Almost never legitimate; damage is immediate",
              ],
            },
            {
              cellsAr: ["تخزين عام", "وقائي + كاشف", "يُمنع، وأي محاولة تنبّه"],
              cellsEn: [
                "Public storage",
                "Preventive + detective",
                "Blocked, and any attempt alerts",
              ],
            },
            {
              cellsAr: [
                "خادم بلا تحديثات",
                "كاشف بمهلة إصلاح",
                "يحتاج نافذة صيانة وحكمًا بشريًا",
              ],
              cellsEn: [
                "Unpatched server",
                "Detective with repair window",
                "Needs maintenance windows and human judgment",
              ],
            },
            {
              cellsAr: [
                "إنفاق شاذ مفاجئ",
                "كاشف فوري + حدود",
                "قد يكون إطلاقًا ناجحًا أو تعدينًا",
              ],
              cellsEn: [
                "Sudden anomalous spend",
                "Instant detective + caps",
                "Could be a successful launch or mining",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العزل بالحساب أقوى من العزل بالصلاحية",
            en: "Note: account isolation beats permission isolation",
          },
          body: {
            ar: "صلاحية خاطئة داخل حساب مزدحم قد تصل للإنتاج؛ حساب منفصل يقطع الطريق بنيويًا.",
            en: "A wrong permission in a crowded account may reach production; a separate account cuts the path structurally.",
          },
        },
      },
      {
        title: {
          ar: "حواجز وقائية ترفض الخطر قبل ولادته",
          en: "Preventive guardrails refusing danger before birth",
        },
        paragraphs: {
          ar: [
            "أمثلة حواجز تبدأ بها كل منظمة: منع إيقاف أو حذف سجل التدقيق، منع التخزين العام، منع إنشاء موارد خارج مناطق معتمدة، منع مغادرة المنظمة أو إنشاء حسابات خارجها، وإلزام التشفير على التخزين وقواعد البيانات. كل حاجز يغلق فئة حوادث كاملة، ويُختبر في حساب مختبر قبل تعميمه حتى لا يعطّل عملًا مشروعًا فجأة.",
            "فرّق بين الوقائي والكاشف بوعي: الوقائي يرفض الفعل (لا تخزين عام أبدًا)، والكاشف ينبّه عنه (خادم بلا تحديث منذ 60 يومًا). الوقائي للأخطار الواضحة غير القابلة للنقاش، والكاشف لما يحتاج حكمًا بشريًا أو مهلة إصلاح. منظمة تعتمد الكشف وحده تتأخر دائمًا خطوة، ووقاية وحدها تخنق الفرق فتتحايل عليها.",
          ],
          en: [
            "Starter guardrails for every organization: deny disabling or deleting audit logs, deny public storage, deny creating resources outside approved regions, deny leaving the organization or creating accounts outside it, and require encryption on storage and databases. Each closes a whole incident class and is tested in a sandbox account before rollout so legitimate work is not suddenly blocked.",
            "Distinguish preventive from detective deliberately: preventive refuses the action (never public storage); detective alerts on it (a server unpatched for 60 days). Preventive suits clear, non-negotiable dangers; detective suits what needs human judgment or repair time. Detection-only organizations are always one step late; prevention-only suffocates teams into workarounds.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "Statement": [{\n    "Sid": "DenyDisablingAuditLog",\n    "Effect": "Deny",\n    "Action": ["cloudtrail:StopLogging",\n               "cloudtrail:DeleteTrail"],\n    "Resource": "*"\n  }, {\n    "Sid": "DenyUnapprovedRegions",\n    "Effect": "Deny",\n    "NotAction": ["iam:*", "organizations:*"],\n    "Resource": "*",\n    "Condition": {"StringNotEquals":\n      {"aws:RequestedRegion": ["eu-west-1", "me-central-1"]}}\n  }]\n}',
          explanation: {
            ar: "حاجزا منظمة: حماية السجلات وحصر المناطق المعتمدة.",
            en: "Two organization guardrails: protect logs, confine approved regions.",
          },
          expectedOutput: "SCP valid: 2 deny statements",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الحاجز في المختبر قبل الإنتاج",
            en: "Tip: test guardrails in the sandbox before production",
          },
          body: {
            ar: "حاجز يعطّل نشرًا مشروعًا ليلة إطلاق يفقد ثقة الفرق كلها؛ جرّبه ووثّق الاستثناءات أولًا.",
            en: "A guardrail blocking a legitimate launch-night deploy loses every team's trust; test it and document exceptions first.",
          },
        },
      },
      {
        title: {
          ar: "فوترة ووسوم وحدود: الأمن المالي جزء من الأمن",
          en: "Billing, tags, and limits: financial security is security",
        },
        paragraphs: {
          ar: [
            "اختراق حساب سحابي يظهر غالبًا في الفاتورة قبل السجلات: خوادم تعدين عملات في مناطق غريبة. حدود إنفاق وتنبيهات شذوذ فوترة لكل حساب، وحصص موارد (Quotas) معقولة، ووسوم مالك وبيئة إلزامية بحاجز يرفض موردًا بلا وسم. الفاتورة عندها نظام كشف مبكر لا مفاجأة شهرية.",
            "راجع الهيكل دوريًا: حسابات لم تُستخدم تُغلق، وحواجز تُشدّد كلما نضجت الفرق، واستثناءات منتهية تُحذف لا تُجدّد صامتة. المنظمة الحية تتغير مع الشركة؛ هيكل جامد منذ سنة التأسيس إما يعيق أو يُتجاوز، وكلاهما خطر.",
          ],
          en: [
            "A compromised cloud account often shows in the bill before the logs: crypto-mining servers in strange regions. Per-account spend caps and billing-anomaly alerts, sane resource quotas, and mandatory owner/environment tags enforced by a guardrail refusing untagged resources. The bill then becomes an early-detection system, not a monthly surprise.",
            "Review the structure periodically: unused accounts close, guardrails tighten as teams mature, expired exceptions are deleted not silently renewed. A living organization changes with the company; a structure frozen since founding year either obstructs or gets bypassed—both are risks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# امتثال وسم عبر تصدير جرد\nresources = [\n    ("vm-prod-1", {"owner": "platform", "env": "prod"}),\n    ("bucket-test", {}),\n    ("db-dev", {"owner": "data", "env": "dev"}),\n]\nfor name, tags in resources:\n    missing = {"owner", "env"} - tags.keys()\n    print(name, "MISSING", missing if missing else "ok")',
          explanation: {
            ar: "مورد بلا مالك وبيئة مرشح للنسيان والتسريب.",
            en: "A resource without owner and environment is a candidate for forgetting and leaking.",
          },
          expectedOutput: "vm-prod-1 MISSING ok\nbucket-test MISSING {'owner', 'env'}\ndb-dev MISSING ok",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حساب مختبر ببيانات إنتاج ليس مختبرًا",
            en: "Warning: a sandbox with production data is not a sandbox",
          },
          body: {
            ar: "انسخ بنية البيانات لا البيانات نفسها؛ بيانات عملاء في بيئة فضفاضة الحواجز حادث ينتظر.",
            en: "Copy data structure, not the data itself; customer data in a loosely guarded environment is an incident waiting.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنتاج وتطوير وسجلات في حساب واحد",
          en: "Mistake: production, dev, and logs in one account",
        },
        body: {
          ar: "اختراق واحد يصل لكل شيء ويمحو أدلته؛ الفصل يجعل الحادث محدودًا والأدلة سليمة.",
          en: "One compromise reaches everything and erases its evidence; separation contains the incident and preserves evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حواجز بلا استثناءات موثقة",
          en: "Mistake: guardrails without documented exceptions",
        },
        body: {
          ar: "فرق محاصرة تتحايل بطرق أخطر؛ استثناء مؤقت موثق أأمن من تجاوز خفي.",
          en: "Cornered teams work around in more dangerous ways; a documented temporary exception beats a hidden bypass.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: موارد بلا وسوم مالك",
          en: "Mistake: resources without owner tags",
        },
        body: {
          ar: "المورد اليتيم لا يُحدّث ولا يُراجع ولا يُحذف؛ الوسم مسؤولية قابلة للتتبع.",
          en: "An orphan resource is never patched, reviewed, or deleted; tagging is traceable accountability.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هيكل منظمة لشركة ناشئة",
          en: "Exercise: organization structure for a startup",
        },
        prompt: {
          ar: "شركة ناشئة بمنتج واحد و8 مهندسين. صمّم هيكل حسابات لا يزيد عن 6 حسابات مع حواجز كل وحدة.",
          en: "A startup with one product and 8 engineers. Design an account structure of at most 6 accounts with guardrails per unit.",
        },
        requirements: {
          ar: [
            "فصل إنتاج وسجلات ومختبر على الأقل.",
            "حاجزان وقائيان لكل وحدة.",
          ],
          en: [
            "At least production, logs, and sandbox separated.",
            "Two preventive guardrails per unit.",
          ],
        },
        hint: {
          ar: "صغير لا يعني حسابًا واحدًا؛ ستة حسابات منظمة أرخص من حادث واحد.",
          en: "Small does not mean one account; six organized accounts cost less than one incident.",
        },
        solution: {
          language: "bash",
          code: "cat > org.txt <<'EOF'\nSecurity OU: log-archive (deny log delete, no app access)\nWorkloads: prod (deny public storage, approved regions)\n           dev  (no prod data, spend alert)\nSandbox: lab (spend cap, auto-shutdown nightly)\nGuardrails: root MFA everywhere, billing anomaly alerts\nEOF\ncat org.txt",
          explanation: {
            ar: "هيكل صغير بعزل حقيقي وحواجز متناسبة مع الحجم.",
            en: "A small structure with real isolation and proportionate guardrails.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حاجز منع التخزين العام",
          en: "Exercise: public-storage guardrail",
        },
        prompt: {
          ar: "اكتب سياسة حاجز تمنع جعل التخزين عامًا وتصف كيف تختبرها وتدير استثناء موقع تسويقي عام مقصود.",
          en: "Write a guardrail policy preventing public storage and describe testing it and handling an intentional public marketing-site exception.",
        },
        requirements: {
          ar: [
            "سياسة رفض صريحة قابلة للقراءة.",
            "اختبار مختبر واستثناء مؤقت موثق.",
          ],
          en: [
            "A readable explicit-deny policy.",
            "Sandbox test and a documented temporary exception.",
          ],
        },
        hint: {
          ar: "الاستثناء لحساب وحاوية مسميين ومدة محددة، لا فتح الحاجز للمنظمة كلها.",
          en: "Exception scoped to a named account and bucket with a duration, not opening the guardrail org-wide.",
        },
        solution: {
          language: "json",
          code: '{\n  "Statement": [{\n    "Sid": "DenyPublicStorage",\n    "Effect": "Deny",\n    "Action": ["s3:PutBucketAcl", "s3:PutBucketPolicy"],\n    "Resource": "*",\n    "Condition": {"Bool": {"aws:PrincipalTag/exception": "false"}}\n  }]\n}',
          explanation: {
            ar: "رفض صريح مع ممر استثناء موسوم وموثق ومؤقت.",
            en: "Explicit deny with a tagged, documented, temporary exception path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحساب حد عزل بنيوي أقوى من الصلاحيات داخل حساب مزدحم.",
      "سجلات في حساب أمني منفصل تبقى أدلة سليمة بعد أي اختراق.",
      "حواجز وقائية على مستوى المنظمة تغلق فئات حوادث كاملة دفعة واحدة.",
      "استثناءات موثقة منتهية أأمن من حواجز تُتجاوز خفية.",
      "وسوم وفوترة وتنبيهات: مورد بلا مالك وفاتورة بلا تنبيه خطران صامتان.",
    ],
    takeawaysEn: [
      "The account is a structural isolation boundary stronger than permissions in a crowded account.",
      "Logs in a separate security account remain intact evidence after any compromise.",
      "Organization preventive guardrails close whole incident classes at once.",
      "Documented expiring exceptions are safer than guardrails bypassed in secret.",
      "Tags, billing, and alerts: an ownerless resource and an unalerted bill are silent risks.",
    ],
    glossary: [
      {
        term: "المنظمة (Organization)",
        definition: {
          ar: "هيكل يجمع الحسابات بوحدات وسياسات مركزية.",
          en: "A structure grouping accounts into units with central policies.",
        },
      },
      {
        term: "سياسة تحكم خدمية (SCP)",
        definition: {
          ar: "حاجز منظمة يرفض أفعالًا حتى على مسؤولي الحسابات.",
          en: "An organization guardrail refusing actions even for account admins.",
        },
      },
      {
        term: "الوحدة التنظيمية (Organizational Unit)",
        definition: {
          ar: "مجموعة حسابات تشترك في حواجز وغرض واحد.",
          en: "A group of accounts sharing guardrails and one purpose.",
        },
      },
      {
        term: "حساب المختبر (Sandbox Account)",
        definition: {
          ar: "حساب تجريب بحدود إنفاق وإطفاء وبلا بيانات إنتاج.",
          en: "An experimentation account with spend caps, shutdown, and no production data.",
        },
      },
      {
        term: "الوسوم (Tags)",
        definition: {
          ar: "بيانات مالك وبيئة وكلفة تلحق بكل مورد للمسؤولية.",
          en: "Owner, environment, and cost metadata attached to every resource for accountability.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '{\n  "Statement": [{\n    "Sid": "DenyDisablingAuditLog",\n    "Effect": "Deny",\n    "Action": ["cloudtrail:StopLogging",\n               "cloudtrail:DeleteTrail"],\n    "Resource": "*"\n  }, {\n    "Sid": "DenyUnapprovedRegions",\n    "Effect": "Deny",\n    "NotAction": ["iam:*", "organizations:*"],\n    "Resource": "*",\n    "Condition": {"StringNotEquals":\n      {"aws:RequestedRegion": ["eu-west-1", "me-central-1"]}}\n  }]\n}',
    quiz: [
      {
        questionAr:
          "لماذا تضع السجلات في حساب أمني منفصل لا يعدّله فريق التطبيق؟",
        questionEn:
          "Why put logs in a separate security account the app team cannot modify?",
        optionsAr: [
          "لتوفير كلفة التخزين",
          "لأن السجلات أسرع هناك",
          "حتى تبقى الأدلة سليمة حتى لو اخترق حساب الإنتاج وحاول محو آثاره",
          "لإخفاء السجلات عن المدققين",
        ],
        optionsEn: [
          "To save storage cost",
          "Because logs are faster there",
          "So evidence stays intact even if production is compromised and tries to erase traces",
          "To hide logs from auditors",
        ],
        answer: 2,
        explanationAr: "فصل الأدلة عن مسرح الحادث مبدأ تحقيق أساسي.",
        explanationEn:
          "Separating evidence from the incident scene is a core investigation principle.",
      },
      {
        questionAr:
          "حاجز منظمة يرفض إيقاف سجل التدقيق حتى لمسؤولي الحسابات الفرعية. نوعه وقيمته؟",
        questionEn:
          "An organization guardrail refuses disabling audit logs even for sub-account admins. Its type and value?",
        optionsAr: [
          "كاشف: ينبّه بعد إيقاف السجل",
          "تجميلي: يوثق النية فقط",
          "مؤقت: يعمل في حساب واحد",
          "وقائي: يغلق فئة حوادث كاملة قبل وقوعها في كل الحسابات",
        ],
        optionsEn: [
          "Detective: alerts after logs stop",
          "Cosmetic: documents intent only",
          "Temporary: works in one account",
          "Preventive: closes a whole incident class before it happens across all accounts",
        ],
        answer: 3,
        explanationAr: "الوقائي يرفض الفعل الخطر؛ الكاشف ينبّه بعده.",
        explanationEn:
          "Preventive refuses the dangerous action; detective alerts after it.",
      },
      {
        questionAr:
          "فريق يحتاج موقعًا عامًا مقصودًا وحاجز المنظمة يمنع التخزين العام. المسار الناضج؟",
        questionEn:
          "A team needs an intentional public site and the org guardrail blocks public storage. Mature path?",
        optionsAr: [
          "استثناء موثق لحساب وحاوية مسميين بموافقة ومدة وانتهاء تلقائي وتنبيه",
          "حذف الحاجز عن المنظمة كلها",
          "حساب خارج المنظمة بلا حواجز",
          "مشاركة مفاتيح مسؤول لتجاوز الحاجز",
        ],
        optionsEn: [
          "A documented exception for a named account and bucket with approval, duration, auto-expiry, and alerting",
          "Delete the guardrail org-wide",
          "An account outside the organization with no guardrails",
          "Sharing admin keys to bypass the guardrail",
        ],
        answer: 0,
        explanationAr: "استثناء ضيق مؤقت أأمن من فتح شامل أو تجاوز خفي.",
        explanationEn:
          "A narrow temporary exception beats a broad opening or hidden bypass.",
      },
      {
        questionAr:
          "فاتورة حساب مختبر قفزت عشرة أضعاف ليلًا بخوادم في منطقة غريبة. التفسير الأمني الأرجح والضابط الغائب؟",
        questionEn:
          "A sandbox bill jumped tenfold overnight with servers in a strange region. Most likely security explanation and missing control?",
        optionsAr: [
          "نجاح تسويقي مفاجئ حتمًا",
          "هوية مسرّبة تعدّن عملات؛ غابت حدود الإنفاق وحاجز المناطق وتنبيه الشذوذ",
          "خطأ فوترة عند المزوّد دائمًا",
          "تحديثات نظام مجدولة",
        ],
        optionsEn: [
          "Certainly a sudden marketing success",
          "A leaked identity mining crypto; spend caps, region guardrail, and anomaly alerts were missing",
          "Always a provider billing error",
          "Scheduled system updates",
        ],
        answer: 1,
        explanationAr: "الفاتورة نظام كشف مبكر إن وجدت حدود وتنبيهات.",
        explanationEn:
          "The bill is an early-detection system when caps and alerts exist.",
      },
    ],
  },
  {
    slug: "cloud-network-security",
    titleAr:
      "أمن شبكة السحابة (Cloud Network Security): تقسيم وخصوصية وحواف محمية",
    titleEn:
      "Cloud network security: segmentation, privacy, and protected edges",
    summaryAr:
      "شبكة السحابة تُبنى بالبرمجيات: شبكات افتراضية خاصة (VPC/VNet)، شبكات فرعية عامة وخاصة، مجموعات أمان (Security Groups) وجدران نارية، نقاط نهاية خاصة (Private Endpoints)، وبوابات خروج مضبوطة، وحماية حافة بواجهة تطبيقات ويب (WAF) ضد هجمات حجب الخدمة (DDoS). درس يجعل قاعدة البيانات غير مرئية للإنترنت أصلًا لا محمية بكلمة مرور فقط.",
    summaryEn:
      "Cloud networks are built in software: virtual private clouds (VPC/VNet), public and private subnets, security groups and firewalls, private endpoints, controlled egress gateways, and edge protection with a web application firewall (WAF) against DDoS. This lesson makes the database invisible to the internet in the first place, not merely password-protected.",
    duration: "70 دقيقة",
    source:
      "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
    prerequisitesAr: [
      "أساسيات الشبكات: عنونة وتوجيه ومنافذ؛ والدرس السابق: عزل الحسابات.",
      "أخلاقية: افحص شبكاتك وحساباتك فقط بأدوات قراءة آمنة.",
    ],
    prerequisitesEn: [
      "Networking fundamentals: addressing, routing, ports; previous lesson: account isolation.",
      "Ethics: inspect only your networks and accounts with safe read-only tools.",
    ],
    objectivesAr: [
      "تصميم شبكة افتراضية بشبكات فرعية عامة وخاصة ومواضع صحيحة لكل طبقة.",
      "كتابة قواعد مجموعات أمان بأقل تعرض: مصادر ومنافذ محددة لا إنترنت كامل.",
      "استخدام نقاط نهاية خاصة لتصل الخدمات دون عبور الإنترنت العام.",
      "ضبط الخروج (Egress) بقوائم سماح وبوابات وسيطة لمنع تسريب البيانات.",
      "حماية الحافة بـWAF وحدود معدل وحماية DDoS وتشفير نقل شامل.",
    ],
    objectivesEn: [
      "Design a virtual network with public and private subnets and correct placement per tier.",
      "Write least-exposure security-group rules: specific sources and ports, never the whole internet.",
      "Use private endpoints so services connect without traversing the public internet.",
      "Control egress with allowlists and proxy gateways to prevent data exfiltration.",
      "Protect the edge with WAF, rate limits, DDoS protection, and encryption in transit everywhere.",
    ],
    explanationAr: [
      "الشبكة الافتراضية الخاصة (VPC في AWS وGoogle Cloud، VNet في Azure) جزيرتك الشبكية داخل السحابة: نطاقات عناوين خاصة، شبكات فرعية (Subnets) عبر مناطق توافر، وجداول توجيه تقرر من يصل إلى أين. القاعدة الذهبية: ما لا يحتاج الإنترنت لا يراه الإنترنت. موازن الحمل والحافة في شبكات فرعية عامة، والتطبيق وقاعدة البيانات في خاصة بلا مسار وارد من الخارج.",
      "مجموعات الأمان (Security Groups) وجدران الشبكة النارية قواعد سماح دقيقة: منفذ قاعدة البيانات يقبل من مجموعة أمان التطبيق فقط، ومنفذ الإدارة لا يُفتح للعالم بل يُستبدل بوصول إداري عبر الهوية (مثل SSM Session Manager أو Bastion مُدار). قاعدة «0.0.0.0/0 على منفذ 22 أو 3389» من أشهر أبواب الاختراق الآلي في السحابة كلها.",
      "نقاط النهاية الخاصة (Private Endpoints) تجعل خدمات المزوّد نفسها — التخزين وقواعد البيانات المُدارة وواجهات التحكم — تصل عبر شبكتك الخاصة لا الإنترنت العام، فتغلق بابًا واسعًا للتسريب والاعتراض. ومعها ضبط الخروج (Egress): بوابة وسيطة وقوائم سماح لوجهات معروفة، حتى لا يستطيع كود مخترق إرسال بياناتك إلى خادم مهاجم بحرية.",
      "الحافة (Edge) طبقة حماية أمام التطبيق: شبكة توصيل محتوى (CDN) وجدار تطبيقات ويب (WAF) يصد الحقن والبوتات، وحدود معدل (Rate Limiting) تخنق الإغراق، وحماية حجب خدمة موزع (DDoS) تمتص الهجمات الحجمية، وتشفير TLS من العميل حتى التطبيق لا عند الحافة فقط. الحافة الجيدة تجعل هجمات كثيرة تموت قبل أن تلمس خوادمك أو فاتورتك.",
    ],
    explanationEn: [
      "The virtual private cloud (VPC in AWS and Google Cloud, VNet in Azure) is your network island inside the cloud: private address ranges, subnets across availability zones, and route tables deciding who reaches what. Golden rule: what does not need the internet must not be seen by the internet. Load balancers and edge sit in public subnets; app and database sit in private ones with no inbound path from outside.",
      "Security groups and network firewalls are precise allow rules: the database port accepts only from the app's security group, and management ports are never opened to the world but replaced by identity-based access (such as SSM Session Manager or a managed bastion). A '0.0.0.0/0 on port 22 or 3389' rule is among the most famous automated-intrusion doors in the whole cloud.",
      "Private endpoints make the provider's own services—storage, managed databases, control APIs—reachable through your private network, not the public internet, closing a wide door to leakage and interception. Alongside, egress control: a proxy gateway and destination allowlists so compromised code cannot freely send your data to an attacker's server.",
      "The edge is a protective layer before the app: a CDN and web application firewall (WAF) blocking injection and bots, rate limiting throttling floods, DDoS protection absorbing volumetric attacks, and TLS encryption from client to app, not only at the edge. A good edge lets many attacks die before touching your servers or your bill.",
    ],
    sections: [
      {
        title: {
          ar: "طبقات الشبكة: عام للحافة وخاص لكل شيء آخر",
          en: "Network tiers: public for the edge, private for everything else",
        },
        paragraphs: {
          ar: [
            "تصميم ثلاث طبقات كلاسيكي: شبكات فرعية عامة لموازن الحمل فقط، خاصة للتطبيق، وخاصة أعمق لقاعدة البيانات بلا مسار إنترنت وارد أو صادر إلا عبر بوابات مضبوطة. كل طبقة تقبل من الطبقة التي قبلها فقط. اختراق خادم تطبيق عندها لا يعني وصولًا مباشرًا لقاعدة البيانات من الإنترنت ولا تسريبًا حرًا للخارج.",
            "تقسيم دقيق (Micro-segmentation) يذهب أبعد: كل خدمة بمجموعة أمان خاصة بها، وقواعد تسمي الخدمات لا نطاقات عناوين واسعة. الشبكة المسطحة التي يرى فيها كل خادم كل خادم تجعل حركة المهاجم الجانبية (Lateral Movement) نزهة؛ التقسيم يجعل كل خطوة بابًا مقفلًا يحتاج مفتاحًا جديدًا.",
          ],
          en: [
            "Classic three-tier design: public subnets for the load balancer only, private for the app, deeper private for the database with no inbound or outbound internet path except controlled gateways. Each tier accepts only from the tier before it. Compromising an app server then means neither direct internet reach to the database nor free exfiltration outward.",
            "Micro-segmentation goes further: each service has its own security group, and rules name services, not wide address ranges. A flat network where every server sees every server makes attacker lateral movement a stroll; segmentation makes each step a locked door needing a new key.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# دقّق مجموعات أمانك لمنافذ حساسة مفتوحة عالميًا (AWS)\naws ec2 describe-security-groups \\\n  --query \"SecurityGroups[].IpPermissions[?IpRanges[?CidrIp=='0.0.0.0/0']]\" \\\n  --output table\n# Any 22/3389/3306/5432 open to 0.0.0.0/0 is a finding, fix it today",
          explanation: {
            ar: "فحص قراءة فقط يكشف منافذ حساسة مفتوحة للعالم في حسابك.",
            en: "A read-only check exposing world-open sensitive ports in your account.",
          },
          expectedOutput: "FromPort: 22  CidrIp: 0.0.0.0/0   <-- FINDING",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش كل مكوّن شبكيًا؟",
            en: "Decision: where does each component live network-wise?",
          },
          headers: {
            ar: ["المكوّن", "الموضع", "يقبل من"],
            en: ["Component", "Placement", "Accepts from"],
          },
          rows: [
            {
              cellsAr: [
                "موازن حمل وحافة WAF",
                "شبكة فرعية عامة",
                "الإنترنت على 443 فقط",
              ],
              cellsEn: [
                "Load balancer and WAF edge",
                "Public subnet",
                "Internet on 443 only",
              ],
            },
            {
              cellsAr: ["خوادم تطبيق", "شبكة فرعية خاصة", "موازن الحمل فقط"],
              cellsEn: ["App servers", "Private subnet", "Load balancer only"],
            },
            {
              cellsAr: [
                "قاعدة بيانات",
                "شبكة خاصة عميقة",
                "مجموعة أمان التطبيق فقط",
              ],
              cellsEn: [
                "Database",
                "Deep private subnet",
                "App security group only",
              ],
            },
            {
              cellsAr: [
                "إدارة الخوادم",
                "بلا منفذ مفتوح",
                "هوية عبر SSM/Bastion مُدار",
              ],
              cellsEn: [
                "Server management",
                "No open port",
                "Identity via SSM/managed bastion",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خاص يعني بلا مسار، لا بكلمة مرور قوية",
            en: "Note: private means no route, not a strong password",
          },
          body: {
            ar: "قاعدة بيانات خاصة شبكيًا لا تصلها محاولات الإنترنت أصلًا؛ كلمة المرور خط الدفاع الثاني لا الأول.",
            en: "A network-private database is unreachable by internet attempts at all; the password is the second line, not the first.",
          },
        },
      },
      {
        title: {
          ar: "نقاط نهاية خاصة وخروج مضبوط",
          en: "Private endpoints and controlled egress",
        },
        paragraphs: {
          ar: [
            "عندما يقرأ تطبيقك من تخزين المزوّد عبر الإنترنت العام، تسافر البيانات مسارًا أوسع وتُفتح سياسات أوسع. نقطة نهاية خاصة تربط التخزين بشبكتك بعنوان خاص وسياسة ضيقة: هذه الشبكة فقط، هذه الحاويات فقط. النتيجة سطح هجوم أصغر وأداء أثبت وفواتير نقل أقل غالبًا.",
            "الخروج المضبوط نصف الأمن المنسي: أغلب التصاميم تفكر في الداخل وتنسى الخارج. بوابة خروج بقائمة سماح (تحديثات نظام، واجهات دفع معروفة) تجعل تسريب البيانات إلى وجهة غريبة يفشل ويُنبّه. كود مخترق بلا خروج حر سجينٌ يصرخ في زنزانة مسموعة.",
          ],
          en: [
            "When your app reads provider storage over the public internet, data travels a wider path and wider policies open. A private endpoint binds storage into your network with a private address and narrow policy: this network only, these buckets only. Result: smaller attack surface, steadier performance, often lower transfer bills.",
            "Controlled egress is the forgotten half of security: most designs think inbound and forget outbound. An egress gateway with an allowlist (OS updates, known payment APIs) makes exfiltration to a strange destination fail and alert. Compromised code without free egress is a prisoner shouting in a monitored cell.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص قائمة سماح خروج لوجهات صادرة\nallowed = {"updates.example.com", "api.payments.example"}\nrequests = ["updates.example.com", "evil-exfil.example.net",\n            "api.payments.example"]\nfor host in requests:\n    print(host, "ALLOW" if host in allowed else "BLOCK+ALERT")',
          explanation: {
            ar: "قائمة سماح خروج تحوّل التسريب الصامت إلى تنبيه صاخب.",
            en: "An egress allowlist turns silent exfiltration into a loud alert.",
          },
          expectedOutput: "updates.example.com ALLOW\nevil-exfil.example.net BLOCK+ALERT\napi.payments.example ALLOW",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سجّل رفض الخروج وراجعه أسبوعيًا",
            en: "Tip: log egress denials and review weekly",
          },
          body: {
            ar: "محاولات خروج مرفوضة متكررة من خادم واحد إشارة اختراق مبكرة أو إعداد منسي، وكلاهما يستحق نظرًا.",
            en: "Repeated denied egress from one server signals early compromise or forgotten config; both deserve a look.",
          },
        },
      },
      {
        title: {
          ar: "الحافة: WAF وحدود معدل وDDoS وTLS شامل",
          en: "The edge: WAF, rate limits, DDoS, and end-to-end TLS",
        },
        paragraphs: {
          ar: [
            "جدار تطبيقات الويب (WAF) أمام تطبيقك يفحص الطلبات: أنماط حقن، بوتات مسح، إغراق تسجيل دخول. حدود معدل لكل عميل ومسار تخنق التخمين والإساءة. هذه ضوابط مكملة لأمن التطبيق لا بديلة عنه: WAF يصد المعروف، وكودك الآمن يصد الباقي.",
            "حماية DDoS طبقات: امتصاص حجمي عند المزوّد، وحدود اتصال ومعدل عند الحافة، وتصميم تطبيق لا ينهار بطلبات مكلفة رخيصة التوليد (تقارير ثقيلة بلا مصادقة مثلًا). وتشفير TLS حتى التطبيق نفسه يمنع قراءة البيانات داخل الشبكة إن اخترق وسيط. راجع شهاداتك وانتهاءها آليًا قبل أن يراجعها متصفح عميلك.",
          ],
          en: [
            "A WAF before your app inspects requests: injection patterns, scanning bots, login flooding. Per-client and per-path rate limits throttle guessing and abuse. These complement application security, not replace it: the WAF stops the known, your secure code stops the rest.",
            "DDoS protection layers: volumetric absorption at the provider, connection and rate limits at the edge, and app design that does not collapse under cheap-to-generate expensive requests (heavy unauthenticated reports, for example). TLS all the way to the app prevents in-network reading if an intermediary is compromised. Automate certificate renewal before your customer's browser reviews it for you.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تحقق TLS على موقعك: بروتوكول وانتهاء وترويسات\ncurl -sI https://your-own-site.example/ | grep -iE 'strict-transport|content-security'\nopenssl s_client -connect your-own-site.example:443 -servername your-own-site.example </dev/null 2>/dev/null | grep -E 'Protocol|Verify return code'",
          explanation: {
            ar: "تحقق خارجي سريع من تشفير وترويسات موقعك أنت.",
            en: "A quick external check of your own site's encryption and headers.",
          },
          expectedOutput:
            "strict-transport-security: max-age=31536000\nVerify return code: 0 (ok)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: WAF بوضع المراقبة فقط لا يحمي",
            en: "Warning: a WAF in monitor-only mode does not protect",
          },
          body: {
            ar: "وضع العدّ والمراقبة للتجربة أسبوعًا ثم الحظر؛ مراقبة دائمة وهم حماية موثق.",
            en: "Count/monitor mode for a week of tuning, then block; permanent monitoring is documented illusion of protection.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منفذ إدارة مفتوح للعالم",
          en: "Mistake: management port open to the world",
        },
        body: {
          ar: "مسح آلي يجده خلال دقائق ويخمن كلمات المرور بلا توقف؛ الإدارة بالهوية لا بالمنفذ.",
          en: "Automated scanning finds it in minutes and guesses passwords endlessly; manage by identity, not by port.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة بيانات بعنوان عام «مؤقتًا»",
          en: "Mistake: database with a public address 'temporarily'",
        },
        body: {
          ar: "المؤقت الشبكي يدوم ويُمسح ويُستغل؛ الخاص بنيويًا لا يحتاج ذاكرة بشرية.",
          en: "Temporary networking lasts, gets scanned, and gets exploited; structural privacy needs no human memory.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: خروج حر لكل الخوادم",
          en: "Mistake: free egress for every server",
        },
        body: {
          ar: "خادم مخترق بخروج حر يسرّب ويتصل بقيادة المهاجم؛ قائمة سماح تخنق الاثنين.",
          en: "A compromised server with free egress exfiltrates and beacons to attacker command; an allowlist chokes both.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم شبكة متجر ثلاثية الطبقات",
          en: "Exercise: three-tier store network design",
        },
        prompt: {
          ar: "صمّم شبكة متجر: حافة وموازن حمل وتطبيق وقاعدة بيانات وتخزين صور، مع قواعد قبول كل طبقة وخروجها.",
          en: "Design a store network: edge, load balancer, app, database, and image storage, with each tier's accept and egress rules.",
        },
        requirements: {
          ar: [
            "قاعدة بيانات بلا أي مسار إنترنت.",
            "خروج التطبيق بقائمة سماح مسماة.",
          ],
          en: [
            "Database with no internet path at all.",
            "App egress via a named allowlist.",
          ],
        },
        hint: {
          ar: "ارسم الأسهم أولًا: كل سهم بلا مبرر عمل احذفه.",
          en: "Draw arrows first: delete every arrow without a business justification.",
        },
        solution: {
          language: "bash",
          code: "cat > network.txt <<'EOF'\nPublic subnet: WAF + load balancer (443 from internet)\nPrivate app: accepts from LB only; egress allowlist:\n  payments API, OS updates, private storage endpoint\nDeep private DB: accepts 5432 from app SG only, no egress\nImages: private endpoint to storage, served via CDN\nManagement: identity-based sessions, no open 22/3389\nEOF\ncat network.txt",
          explanation: {
            ar: "كل طبقة تقبل من سابقتها فقط والخروج مقيد بقائمة.",
            en: "Each tier accepts only from the previous one and egress is allowlisted.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق قواعد مفتوحة للعالم",
          en: "Exercise: audit world-open rules",
        },
        prompt: {
          ar: "قائمة قواعد فيها 443 و22 و3306 مفتوحة للعالم و5432 من مجموعة التطبيق. صنّف كل قاعدة: ابقِ، ضيّق، احذف، مع البديل.",
          en: "Rules list has 443, 22, and 3306 world-open and 5432 from the app group. Classify each: keep, narrow, delete, with the alternative.",
        },
        requirements: {
          ar: [
            "بديل إدارة بالهوية بدل منفذ 22.",
            "تبرير بقاء 443 عند الحافة فقط.",
          ],
          en: [
            "Identity-based management alternative instead of port 22.",
            "Justification for keeping 443 at the edge only.",
          ],
        },
        hint: {
          ar: "اسأل عن كل منفذ: من يحتاجه فعلًا ومن أين؟",
          en: "For each port ask: who truly needs it, and from where?",
        },
        solution: {
          language: "python",
          code: 'rules = [(443, "world"), (22, "world"),\n         (3306, "world"), (5432, "app-sg")]\nfor port, src in rules:\n    if port == 443:\n        verdict = "KEEP at edge only"\n    elif src == "world":\n        verdict = "DELETE: use identity access / private tier"\n    else:\n        verdict = "KEEP: tier-to-tier only"\n    print(port, src, "->", verdict)',
          explanation: {
            ar: "تصنيف فوري يفرّق حافة مشروعة عن أبواب اختراق.",
            en: "Instant classification separating a legitimate edge from intrusion doors.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ما لا يحتاج الإنترنت لا يراه الإنترنت: خاص بنيويًا لا بكلمة مرور.",
      "مجموعات أمان تسمي الخدمات والمنافذ بدقة، ولا إدارة بمنفذ مفتوح للعالم.",
      "نقاط نهاية خاصة تربط خدمات المزوّد بشبكتك لا بالإنترنت العام.",
      "خروج بقائمة سماح يخنق التسريب وقيادة المهاجم معًا.",
      "حافة WAF وحدود معدل وDDoS وTLS شامل تصفي الهجوم قبل خوادمك.",
    ],
    takeawaysEn: [
      "What does not need the internet must not be seen by it: structurally private, not password-private.",
      "Security groups name services and ports precisely; no management via world-open ports.",
      "Private endpoints bind provider services into your network, not the public internet.",
      "Allowlisted egress chokes exfiltration and attacker command together.",
      "Edge WAF, rate limits, DDoS protection, and end-to-end TLS filter attacks before your servers.",
    ],
    glossary: [
      {
        term: "الشبكة الافتراضية الخاصة (VPC/VNet)",
        definition: {
          ar: "جزيرة شبكية خاصة داخل السحابة بنطاقات ومسارات تضبطها.",
          en: "A private network island inside the cloud with ranges and routes you control.",
        },
      },
      {
        term: "مجموعة الأمان (Security Group)",
        definition: {
          ar: "قواعد سماح دقيقة بمصدر ومنفذ لكل مورد أو خدمة.",
          en: "Precise allow rules by source and port per resource or service.",
        },
      },
      {
        term: "نقطة النهاية الخاصة (Private Endpoint)",
        definition: {
          ar: "وصول خاص لخدمة مزوّد عبر شبكتك دون إنترنت عام.",
          en: "Private access to a provider service through your network without public internet.",
        },
      },
      {
        term: "الخروج (Egress)",
        definition: {
          ar: "حركة صادرة من شبكتك إلى الخارج تضبط بقوائم سماح.",
          en: "Outbound traffic from your network, controlled by allowlists.",
        },
      },
      {
        term: "جدار تطبيقات الويب (WAF)",
        definition: {
          ar: "فحص طلبات الويب عند الحافة ضد الحقن والبوتات والإغراق.",
          en: "Edge inspection of web requests against injection, bots, and flooding.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص قائمة سماح خروج لوجهات صادرة\nallowed = {"updates.example.com", "api.payments.example"}\nrequests = ["updates.example.com", "evil-exfil.example.net",\n            "api.payments.example"]\nfor host in requests:\n    print(host, "ALLOW" if host in allowed else "BLOCK+ALERT")',
    quiz: [
      {
        questionAr:
          "قاعدة بيانات بكلمة مرور قوية وعنوان عام مفتوح للإنترنت. لماذا لا يكفي ذلك؟",
        questionEn:
          "A database with a strong password and a public address open to the internet. Why is that insufficient?",
        optionsAr: [
          "كلمة المرور القوية تكفي دائمًا",
          "العنوان العام أسرع فهو أأمن",
          "الخطر فقط إن عرف المهاجم اسم القاعدة",
          "المسح والتخمين والثغرات تصلها مباشرة؛ الخاص شبكيًا لا يراه الإنترنت أصلًا",
        ],
        optionsEn: [
          "A strong password always suffices",
          "A public address is faster so safer",
          "Risk only if the attacker knows the database name",
          "Scanning, guessing, and flaws reach it directly; network-private is invisible to the internet entirely",
        ],
        answer: 3,
        explanationAr: "الخصوصية الشبكية خط أول؛ المصادقة خط ثانٍ.",
        explanationEn:
          "Network privacy is the first line; authentication is the second.",
      },
      {
        questionAr:
          "خادم تطبيق يحتاج منفذ قاعدة البيانات، وقاعدة الأمان تسمح من 0.0.0.0/0. الإصلاح الصحيح؟",
        questionEn:
          "An app server needs the database port, and the security rule allows 0.0.0.0/0. Correct fix?",
        optionsAr: [
          "السماح من مجموعة أمان التطبيق فقط على منفذ القاعدة وحده",
          "تغيير رقم المنفذ لرقم غريب",
          "إضافة كلمة مرور أطول للقاعدة",
          "إخفاء اسم الخادم",
        ],
        optionsEn: [
          "Allow only from the app security group on the database port alone",
          "Change the port to an unusual number",
          "Add a longer database password",
          "Hide the server name",
        ],
        answer: 0,
        explanationAr: "قواعد تسمي الخدمات لا العالم كله.",
        explanationEn: "Rules name services, not the whole world.",
      },
      {
        questionAr:
          "كود مخترق على خادم تطبيق يحاول إرسال بيانات إلى خادم خارجي غريب وفشل ونبّه. أي ضابط عمل؟",
        questionEn:
          "Compromised code on an app server tries sending data to a strange external server, fails, and alerts. Which control worked?",
        optionsAr: [
          "جدار WAF عند الحافة",
          "خروج بقائمة سماح لوجهات معروفة فقط",
          "تشفير القرص",
          "حد معدل تسجيل الدخول",
        ],
        optionsEn: [
          "The edge WAF",
          "Egress allowlist of known destinations only",
          "Disk encryption",
          "Login rate limiting",
        ],
        answer: 1,
        explanationAr: "ضبط الخروج يخنق التسريب وقيادة المهاجم.",
        explanationEn:
          "Egress control chokes exfiltration and attacker command.",
      },
      {
        questionAr:
          "WAF بوضع مراقبة منذ سنة يوثق هجمات حقن تصل التطبيق. الحكم؟",
        questionEn:
          "A WAF in monitor mode for a year documents injection attacks reaching the app. Verdict?",
        optionsAr: [
          "حماية كاملة لأن الهجمات موثقة",
          "يكفي إن كانت التقارير ملونة",
          "وهم حماية: المراقبة للتجربة القصيرة ثم الحظر، مع كود آمن أصلًا",
          "الحظر ممنوع في WAF",
        ],
        optionsEn: [
          "Full protection because attacks are documented",
          "Sufficient if reports are colorful",
          "Illusion of protection: monitoring is for short tuning, then block, with secure code underneath",
          "Blocking is forbidden in a WAF",
        ],
        answer: 2,
        explanationAr: "الضابط الذي لا يمنع ولا ينبّه بفاعلية ليس ضابطًا.",
        explanationEn:
          "A control that neither blocks nor effectively alerts is not a control.",
      },
    ],
  },
];
