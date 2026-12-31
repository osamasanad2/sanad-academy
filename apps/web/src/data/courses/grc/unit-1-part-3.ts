import type { CourseLesson } from "@/data/course-types";

export const grcUnit1LessonsPart3: CourseLesson[] = [
  {
    slug: "asset-inventory-data-classification",
    titleAr:
      "الأصول والبيانات: الجرد والتصنيف والمالكون (Asset Inventory and Data Classification)",
    titleEn: "Assets and Data: Inventory, Classification, and Owners",
    summaryAr:
      "لا تحمي ما لا تعرفه: جرد الأصول (Asset Inventory) قائمة الأنظمة والبيانات والموردين، وتصنيف البيانات (Data Classification) ترتيبها بحساسية من عام إلى سري، ولكل أصل مالك مسؤول. في هذا الدرس تجرد أصول متجر نور وتصنف بياناته وتربط التصنيف بضوابط عملية كالتشفير والوصول والاحتفاظ.",
    summaryEn:
      "You cannot protect what you do not know: an asset inventory lists systems, data, and suppliers; data classification ranks data by sensitivity from public to secret; every asset has an accountable owner. In this lesson you inventory Noor Store's assets, classify its data, and tie classification to practical controls such as encryption, access, and retention.",
    duration: "75 دقيقة",
    source: "https://csf-tools.com/nist-cybersecurity-framework/",
    prerequisitesAr: ["الدروس السابقة: المخاطر وتقييمها والمعالجات."],
    prerequisitesEn: [
      "Previous lessons: risk, its assessment, and treatments.",
    ],
    objectivesAr: [
      "بناء جرد أصول: أنظمة وبيانات وأجهزة وموردون وحسابات سحابية.",
      "تصنيف بيانات لأربع درجات بتعريفات وأمثلة من متجر نور.",
      "تعيين مالك لكل أصل وبيانات يقرر الوصول والاحتفاظ.",
      "ربط كل درجة تصنيف بضوابط: وصول وتشفير ومشاركة واحتفاظ وحذف.",
      "اكتشاف أصول خفية: حسابات منسية وجداول بيانات شخصية وخدمات ظل.",
    ],
    objectivesEn: [
      "Build an asset inventory: systems, data, devices, suppliers, cloud accounts.",
      "Classify data into four levels with definitions and Noor Store examples.",
      "Assign an owner to every asset and dataset who decides access and retention.",
      "Tie each classification level to controls: access, encryption, sharing, retention, deletion.",
      "Discover hidden assets: forgotten accounts, personal spreadsheets, shadow services.",
    ],
    explanationAr: [
      "الأصل (Asset) كل ما له قيمة ويحتاج حماية: موقع المتجر، قاعدة بيانات العملاء، أجهزة المخزن، حسابات التواصل، وحتى سمعة المتجر وعلاقات مورديه. جرد الأصول (Asset Inventory) قائمة حية بهذه الأصول ومالك كل منها ومكانه وحساسيته. أشهر اكتشاف عند أول جرد: أصول لا يعرفها أحد — خادم اختبار قديم متصل بالإنترنت، حساب موظف غادر منذ سنة ما زال فعالًا، جدول بيانات عملاء على حاسوب شخصي. هذه الأصول الخفية أخطرها لأن لا ضابط يصلها ولا مالك يراقبها؛ تسمى أحيانًا تقنية الظل (Shadow IT) حين يشتري فريق خدمة دون علم التقنية.",
      "تصنيف البيانات (Data Classification) ترتيب البيانات بحساسية الضرر إن تسرّبت أو تغيّرت أو فُقدت. نموذج عملي لأربع درجات: عام (Public) كأسعار المنتجات المنشورة، داخلي (Internal) كجداول المناوبات، سري (Confidential) كبيانات العملاء والرواتب، وسري جدًا أو مقيد (Restricted) ككلمات المرور وأرقام البطاقات — التي قررنا ألا نمسها أصلًا ببوابة دفع خارجية. التصنيف ليس ملصقًا للزينة؛ كل درجة تستدعي ضوابط مختلفة: من يصل، وهل تُشفّر (Encryption: تحويل البيانات لصيغة لا تُقرأ إلا بمفتاح) أثناء النقل والتخزين، وهل تُشارك خارجيًا، وكم تُحفظ ومتى تُحذف.",
      "لكل أصل وبيانات مالك (Owner) من جانب العمل لا التقنية فقط: مديرة العمليات تملك بيانات الطلبات وتقرر من يراها وكم تُحفظ، والتقنية تنفذ الضوابط وتحرسها. الجرد يُحدّث عند كل تغيير: موظف جديد أو مغادر، مورد جديد، نظام جديد، ومراجعة ربع سنوية للبحث عن الخفي. جرد قديم من العام الماضي وثيقة تاريخية لا أداة حماية؛ وكل إطار سنقابله لاحقًا — ISO وNIST وCIS — يبدأ عمليًا من سؤال: ماذا عندنا وأين ومن يملكه؟",
    ],
    explanationEn: [
      "An asset is anything valuable needing protection: the store website, customer database, warehouse devices, social accounts, even the store's reputation and supplier relationships. An asset inventory is a living list of these assets, each one's owner, location, and sensitivity. The classic first-inventory discovery: assets nobody knows — an old test server on the internet, a departed employee's still-active account, a customer spreadsheet on a personal laptop. These hidden assets are the most dangerous because no control reaches them and no owner watches them; when a team buys a service without IT knowing, it is called shadow IT.",
      "Data classification ranks data by harm if leaked, altered, or lost. A practical four-level model: public, such as published product prices; internal, such as shift schedules; confidential, such as customer data and salaries; and restricted, such as passwords and card numbers — which we decided never to touch, via an external payment gateway. Classification is not a decorative label; each level triggers different controls: who may access, whether it is encrypted (transformed so only a key can read it) in transit and at rest, whether it may be shared externally, how long it is kept, and when deleted.",
      "Every asset and dataset has a business owner, not only a technical one: the operations manager owns order data and decides who sees it and how long it is kept; technology implements and guards the controls. The inventory updates at every change — new or departing employee, new supplier, new system — plus a quarterly hunt for the hidden. Last year's inventory is a historical document, not a protection tool; every framework we meet later — ISO, NIST, CIS — practically starts with: what do we have, where, and who owns it?",
    ],
    sections: [
      {
        title: {
          ar: "جرد متجر نور: من الأنظمة إلى الحسابات المنسية",
          en: "Noor Store inventory: from systems to forgotten accounts",
        },
        paragraphs: {
          ar: [
            "ابدأ بما تعرفه: موقع المتجر وقاعدة بياناته، نظام المحاسبة، أجهزة المخزن ونقاط البيع، حسابات البريد والتواصل، بوابة الدفع وشركة الشحن كموردين يمسّون بيانات. ثم ابحث عن الخفي: اسأل كل فريق «ما الخدمات التي تستخدمونها ولم تخبروا التقنية؟»، وراجع كشوف بطاقة الشركة لاشتراكات منسية، وقائمة الحسابات الفعالة مقابل قائمة الموظفين الحاليين — حساب بلا موظف حالي يُعطّل فورًا أو يُبرّر كتابةً.",
            "كل سطر جرد: اسم الأصل، نوعه، مالكه، مكانه أو مورده، حساسيته، وآخر مراجعة. سطر بلا مالك أو مراجعة قديمة علامة خطر بحد ذاته.",
          ],
          en: [
            "Start with what you know: store website and its database, accounting system, warehouse and point-of-sale devices, email and social accounts, payment gateway and shipping company as suppliers touching data. Then hunt the hidden: ask each team 'what services do you use that IT was never told about?', review company card statements for forgotten subscriptions, and compare active accounts against current staff — an account with no current employee is disabled immediately or justified in writing.",
            "Each inventory row: asset name, type, owner, location or supplier, sensitivity, last review. A row without an owner or with an old review is itself a risk signal.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# جرد أصول متجر نور: كل أصل له مالك وحساسية ومراجعة\nasset,type,owner,location,sensitivity,last_review\nStore website,system,IT Manager,Cloud hosting,Confidential,2027-01-10\nCustomer database,data,Operations Manager,Cloud database,Confidential,2027-01-10\nOld test server,system,UNKNOWN,Cloud hosting,Unknown,NEVER\nDeparted employee account,account,UNKNOWN,Email,Confidential,NEVER",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق بالقاعدة. (2) أعمدة الجرد. (3-4) أصلان معروفان بمالك ومراجعة حديثة. (5-6) اكتشافان خطيران: خادم اختبار وحساب مغادر بلا مالك ولا مراجعة؛ أول إجراء تعيين مالك أو إيقاف فوري.",
            en: "Line by line: (1) a comment with the rule. (2) inventory columns. (3-4) two known assets with owners and recent review. (5-6) two dangerous discoveries: a test server and a departed account with no owner or review; first action is assign an owner or shut down immediately.",
          },
          expectedOutput:
            "4 assets listed; 2 UNKNOWN owner -> immediate action",
        },
      },
      {
        title: {
          ar: "التصنيف يقود الضوابط: من العام إلى المقيد",
          en: "Classification drives controls: from public to restricted",
        },
        paragraphs: {
          ar: [
            "بيانات أسعار منشورة عامة: لا حماية خاصة سوى سلامة النشر. جداول مناوبات داخلية: للموظفين فقط. بيانات عملاء سرية: وصول بأقل صلاحية (Least Privilege: كل شخص يرى ما يحتاجه فقط)، تشفير نقلًا وتخزينًا، نسخ احتياطي، وحذف بعد مدة احتفاظ محددة. كلمات مرور وأسرار مقيدة: خزنة أسرار وMFA ولا تُرسل ببريد أبدًا. حين يعرف الموظف درجة البيانات يعرف كيف يعاملها دون سؤال كل مرة.",
            "الاحتفاظ (Retention) والحذف وجهان للتصنيف: بيانات لا نحتاجها لا يجب أن تبقى لتتسرّب. حدد لكل نوع مدة: طلبات قديمة لأغراض ضريبية سنوات محددة بقانون بلدك، وسجلات دعم أقصر، ثم حذف موثق. سنعود للاحتفاظ وحقوق الأفراد في درس الخصوصية.",
          ],
          en: [
            "Published prices are public: no special protection beyond publishing integrity. Shift schedules are internal: staff only. Customer data is confidential: least-privilege access (each person sees only what they need), encryption in transit and at rest, backup, and deletion after a defined retention period. Passwords and secrets are restricted: a secrets vault, MFA, never sent by email. When staff know data's level, they know how to handle it without asking each time.",
            "Retention and deletion are classification's other face: data we do not need must not remain to be leaked. Set a period per type: old orders kept defined years for tax law in your country, support records shorter, then documented deletion. We return to retention and individual rights in the privacy lesson.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي درجة تصنيف وأي ضابط أساسي؟",
            en: "Decision: which classification level and core control?",
          },
          headers: {
            ar: ["البيانات", "الدرجة", "ضابط أساسي"],
            en: ["Data", "Level", "Core control"],
          },
          rows: [
            {
              cellsAr: [
                "أسعار منتجات منشورة على الموقع",
                "عام (Public)",
                "سلامة نشر فقط",
              ],
              cellsEn: [
                "Product prices published on the website",
                "Public",
                "Publishing integrity only",
              ],
            },
            {
              cellsAr: [
                "جدول مناوبات موظفي المخزن",
                "داخلي (Internal)",
                "للموظفين فقط",
              ],
              cellsEn: [
                "Warehouse staff shift schedule",
                "Internal",
                "Staff only",
              ],
            },
            {
              cellsAr: [
                "أسماء العملاء وعناوينهم وأرقام هواتفهم",
                "سري (Confidential)",
                "أقل صلاحية + تشفير + احتفاظ محدد",
              ],
              cellsEn: [
                "Customer names, addresses, phone numbers",
                "Confidential",
                "Least privilege + encryption + defined retention",
              ],
            },
            {
              cellsAr: [
                "كلمات مرور الإدارة ومفاتيح الأنظمة",
                "مقيد (Restricted)",
                "خزنة أسرار + MFA + لا بريد أبدًا",
              ],
              cellsEn: [
                "Admin passwords and system keys",
                "Restricted",
                "Secrets vault + MFA + never by email",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صنّف بأربع درجات كحد أقصى لشركة صغيرة",
            en: "Tip: at most four levels for a small company",
          },
          body: {
            ar: "درجات كثيرة تربك الموظفين فيتجاهلون التصنيف كله. أربع درجات بتعريفات وأمثلة من عملكم تكفي معظم الشركات الصغيرة.",
            en: "Too many levels confuse staff into ignoring classification entirely. Four levels with definitions and examples from your work suffice for most small companies.",
          },
        },
      },
      {
        title: {
          ar: "تحديث الجرد: عند كل تغيير ومراجعة ربع سنوية",
          en: "Keeping inventory current: at every change plus quarterly review",
        },
        paragraphs: {
          ar: [
            "اربط الجرد بأحداث العمل: توظيف ومغادرة موظف يحدّث الحسابات والأجهزة، ومورد جديد يضيف سطرًا وبيانات يمسّها، ونظام جديد يضيف أصلًا ومالكًا قبل إطلاقه. مراجعة ربع سنوية تقارن الحسابات الفعالة بالموظفين، والاشتراكات المدفوعة بالخدمات المستخدمة، والأصول بلا مالك أو مراجعة قديمة.",
            "مؤشر صحة بسيط: نسبة الأصول بمالك ومراجعة خلال آخر ربع سنة. هدف متجر نور 100% للأصول السرية والمقيدة، وأي UNKNOWN يظهر في تقرير الشهر للمالكة حتى يُحسم.",
          ],
          en: [
            "Tie inventory to business events: hiring and departure update accounts and devices, a new supplier adds a row and the data it touches, a new system adds an asset and owner before launch. A quarterly review compares active accounts with staff, paid subscriptions with used services, and assets lacking owners or with stale reviews.",
            "A simple health indicator: percentage of assets with an owner and a review within the last quarter. Noor Store's target is 100% for confidential and restricted assets, and any UNKNOWN appears in the owner's monthly report until resolved.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# صحة جرد متجر نور: أصول بمالك ومراجعة حديثة\nassets = [\n    ('Store website', 'IT Manager', True),\n    ('Customer database', 'Operations Manager', True),\n    ('Old test server', 'UNKNOWN', False),\n    ('Departed account', 'UNKNOWN', False),\n]\nhealthy = sum(1 for _, owner, recent in assets if owner != 'UNKNOWN' and recent)\nprint(f'healthy assets: {healthy}/{len(assets)}')\nfor name, owner, _ in assets:\n    if owner == 'UNKNOWN':\n        print(f'ACTION: assign owner or shut down -> {name}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-7) أصول بمالك وحداثة مراجعة. (8) عدّ السليم. (9) طباعة النسبة. (10-12) طباعة إجراء فوري لكل أصل مجهول المالك بالاسم.",
            en: "Line by line: (1) comment. (2-7) assets with owner and review freshness. (8) count healthy. (9) print ratio. (10-12) print an immediate action for each unknown-owner asset by name.",
          },
          expectedOutput:
            "healthy assets: 2/4\nACTION: assign owner or shut down -> Old test server\nACTION: assign owner or shut down -> Departed account",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جرد يُكتب مرة للتدقيق ثم يتقادم",
          en: "Mistake: an inventory written once for audit, then stale",
        },
        body: {
          ar: "أصل جديد أو موظف مغادر لا ينتظر التدقيق السنوي. حدّث عند كل تغيير وراجع ربع سنويًا.",
          en: "A new asset or departing employee does not wait for the yearly audit. Update at every change, review quarterly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصنيف كل شيء سريًا جدًا احتياطًا",
          en: "Mistake: classifying everything restricted, just in case",
        },
        body: {
          ar: "حين يكون كل شيء مقيدًا لا شيء مقيد فعلًا؛ الموظفون يتجاهلون الملصقات. صنّف بصدق الضرر الحقيقي.",
          en: "When everything is restricted, nothing truly is; staff ignore the labels. Classify by honest real harm.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مالك البيانات هو فريق التقنية دائمًا",
          en: "Mistake: data owner is always the IT team",
        },
        body: {
          ar: "العمل يقرر من يرى بيانات الطلبات وكم تُحفظ؛ التقنية تنفذ. مالك عمل مسمى لكل بيانات مهمة.",
          en: "The business decides who sees order data and how long it is kept; technology implements. A named business owner for every important dataset.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جرد أول لمتجر نور من عشرين أصلًا",
          en: "Exercise: Noor Store's first inventory of twenty assets",
        },
        prompt: {
          ar: "اكتب جردًا من عشرين أصلًا متنوعًا: أنظمة وبيانات وأجهزة وحسابات وموردين، لكل أصل مالك ومكان وحساسية وآخر مراجعة، وضمّن أصلين خفيين محتملين وكيف تكتشفهما.",
          en: "Write an inventory of twenty varied assets: systems, data, devices, accounts, suppliers, each with owner, location, sensitivity, last review, including two plausible hidden assets and how you would discover them.",
        },
        requirements: {
          ar: [
            "عشرون أصلًا متنوع الأنواع لا أنظمة فقط.",
            "مالك وحساسية ومراجعة لكل سطر.",
            "طريقة اكتشاف عملية للأصلين الخفيين.",
          ],
          en: [
            "Twenty assets of varied types, not systems only.",
            "Owner, sensitivity, review on every row.",
            "A practical discovery method for the two hidden assets.",
          ],
        },
        hint: {
          ar: "قارن الحسابات بالموظفين والاشتراكات المدفوعة بالخدمات المستخدمة.",
          en: "Compare accounts with staff and paid subscriptions with used services.",
        },
        solution: {
          language: "csv",
          code: "asset,type,owner,location,sensitivity,last_review\nPayment gateway,supplier,Finance Manager,External,Confidential,2027-01-10\nShipping company,supplier,Operations Manager,External,Confidential,2027-01-10\nSocial media accounts,account,Marketing Lead,External,Internal,2027-01-10\nForgotten analytics trial,supplier,UNKNOWN,External,Unknown,NEVER",
          explanation: {
            ar: "أربعة أسطر بداية تشمل موردين وحسابًا وأصلًا خفيًا؛ أكمل لعشرين بنفس الانضباط.",
            en: "Four starting rows including suppliers, an account, and a hidden asset; complete to twenty with the same discipline.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تصنيف بيانات وضوابطها",
          en: "Exercise: classify data and its controls",
        },
        prompt: {
          ar: "صنّف ستة أنواع بيانات لمتجر نور على الدرجات الأربع، واكتب لكل نوع: من يصل، تشفير، مشاركة خارجية، مدة احتفاظ وحذف. برر درجة واحدة حدودية.",
          en: "Classify six Noor Store data types into the four levels, writing for each: who accesses, encryption, external sharing, retention and deletion. Justify one borderline level.",
        },
        requirements: {
          ar: [
            "ستة أنواع موزعة على الدرجات بصدق.",
            "ضوابط مختلفة فعلًا باختلاف الدرجة.",
            "تبرير مكتوب لحالة حدودية واحدة.",
          ],
          en: [
            "Six types honestly spread across levels.",
            "Controls genuinely differing by level.",
            "Written justification for one borderline case.",
          ],
        },
        hint: {
          ar: "اسأل: ما الضرر إن تسرّب أو تغيّر أو فُقد؟",
          en: "Ask: what is the harm if leaked, altered, or lost?",
        },
        solution: {
          language: "csv",
          code: "data,level,access,encryption,retention\nCustomer addresses,Confidential,Ops team only,Transit+rest,Orders 5y then delete\nProduct prices,Public,Everyone,Transit,While published\nAdmin passwords,Restricted,2 admins via vault,Rest in vault,Rotate on departure",
          explanation: {
            ar: "ثلاثة أمثلة بضوابط متدرجة مع الدرجة؛ أكمل ثلاثة أخرى وبرر الحدودي منها.",
            en: "Three examples with controls escalating by level; complete three more and justify the borderline one.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا حماية لما لا تعرفه: الجرد الحي أساس كل إطار لاحق.",
      "التصنيف أربع درجات بتعريفات وأمثلة، وكل درجة تستدعي ضوابط مختلفة.",
      "لكل أصل وبيانات مالك عمل مسمى يقرر الوصول والاحتفاظ.",
      "الأصول الخفية وحسابات المغادرين أخطر الاكتشافات وتُحسم فورًا.",
    ],
    takeawaysEn: [
      "No protection for what you do not know: a living inventory underpins every later framework.",
      "Classification is four defined levels with examples, each triggering different controls.",
      "Every asset and dataset has a named business owner deciding access and retention.",
      "Hidden assets and departed-staff accounts are the most dangerous finds; resolve immediately.",
    ],
    glossary: [
      {
        term: "Asset inventory",
        termAr: "جرد الأصول",
        definition: {
          ar: "قائمة حية بالأنظمة والبيانات والأجهزة والموردين ومالك كل منها وحساسيته.",
          en: "A living list of systems, data, devices, and suppliers with each one's owner and sensitivity.",
        },
      },
      {
        term: "Data classification",
        termAr: "تصنيف البيانات",
        definition: {
          ar: "ترتيب البيانات بدرجات حساسية تستدعي ضوابط وصول وتشفير واحتفاظ مختلفة.",
          en: "Ranking data into sensitivity levels triggering different access, encryption, and retention controls.",
        },
      },
      {
        term: "Shadow IT",
        termAr: "تقنية الظل",
        definition: {
          ar: "خدمات أو أجهزة يستخدمها فريق دون علم التقنية فلا تصلها الضوابط.",
          en: "Services or devices a team uses without IT knowing, so controls never reach them.",
        },
      },
      {
        term: "Least privilege",
        termAr: "أقل صلاحية",
        definition: {
          ar: "كل شخص وحساب يصل فقط لما يحتاجه لعمله لا أكثر.",
          en: "Each person and account accesses only what their work needs, no more.",
        },
      },
      {
        term: "Retention",
        termAr: "الاحتفاظ",
        definition: {
          ar: "مدة حفظ البيانات لغرض محدد ثم حذفها موثقًا بعد انتهائها.",
          en: "How long data is kept for a defined purpose, then deleted with documentation.",
        },
      },
    ],
    code: "# جرد سريع\nassets = ['website','customer-db','payment-gateway']\nprint(f\"assets tracked: {len(assets)}\")",
    quiz: [
      {
        questionAr:
          "اكتشفت خادم اختبار قديمًا متصلًا بالإنترنت بلا مالك. أول إجراء؟",
        questionEn:
          "You discover an old internet-connected test server with no owner. First action?",
        optionsAr: [
          "تعيين مالك فورًا أو إيقافه وعزله حتى يُحسم أمره",
          "تركه لأنه للاختبار فقط ولا يهم أحدًا، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
          "إخفاؤه من الجرد حتى لا يقلق المدقق",
          "ترقية عتاده ليصبح أسرع في الاختبارات",
        ],
        optionsEn: [
          "Assign an owner immediately or shut it down and isolate until resolved",
          "Leave it; it is only for testing and matters to nobody, because the general appearance seems reassuring enough and needs no further verification",
          "Hide it from inventory so the auditor is not worried",
          "Upgrade its hardware to make tests faster",
        ],
        answer: 0,
        explanationAr: "أصل خفي متصل بلا مالك باب مفتوح؛ مالك أو إيقاف فوري.",
        explanationEn:
          "A connected hidden asset with no owner is an open door; owner or immediate shutdown.",
      },
      {
        questionAr:
          "أسماء العملاء وعناوينهم وأرقام هواتفهم في متجر نور. أي درجة؟",
        questionEn:
          "Customer names, addresses, and phone numbers at Noor Store. Which level?",
        optionsAr: [
          "عام لأن العملاء يعرفون بياناتهم أصلًا",
          "سري يستدعي أقل صلاحية وتشفيرًا واحتفاظًا محددًا",
          "داخلي كجداول مناوبات الموظفين تمامًا",
          "لا يحتاج تصنيفًا لأنه في قاعدة بيانات، مع تأجيل أي إجراء آخر متعلق بالموضوع إلى أجل غير مسمى تمامًا",
        ],
        optionsEn: [
          "Public, because customers know their own data",
          "Confidential, requiring least privilege, encryption, defined retention",
          "Internal, exactly like staff shift schedules",
          "No classification needed because it is in a database, while postponing any other related action indefinitely and without a defined owner",
        ],
        answer: 1,
        explanationAr: "بيانات شخصية تضر أصحابها إن تسرّبت: سرية بضوابط حقيقية.",
        explanationEn:
          "Personal data harming its owners if leaked: confidential with real controls.",
      },
      {
        questionAr: "من يملك بيانات طلبات متجر نور ويقرر من يراها؟",
        questionEn: "Who owns Noor Store's order data and decides who sees it?",
        optionsAr: [
          "فريق التقنية لأنه يدير قاعدة البيانات",
          "شركة الشحن لأنها تستلم العناوين يوميًا، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
          "مديرة العمليات كمالك عمل، والتقنية تنفذ الضوابط",
          "المدقق الخارجي عند مراجعته السنوية القادمة",
        ],
        optionsEn: [
          "The IT team, because it runs the database",
          "The shipping company, because it receives addresses daily, relying on that alone without any further review or additional supporting evidence",
          "The operations manager as business owner; technology implements controls",
          "The external auditor at next year's review",
        ],
        answer: 2,
        explanationAr: "مالك العمل يقرر الوصول والاحتفاظ؛ التقنية تنفذ وتحرس.",
        explanationEn:
          "The business owner decides access and retention; technology implements and guards.",
      },
      {
        questionAr: "صنّفت الشركة كل بياناتها «مقيد» احتياطًا. ما الأثر العملي؟",
        questionEn:
          "The company classified all data 'restricted' just in case. Practical effect?",
        optionsAr: [
          "حماية قصوى لكل شيء دون أي كلفة إضافية",
          "المدقق يعفي الشركة من بقية الضوابط كلها",
          "التشفير يصبح غير ضروري لأي بيانات بعدها",
          "الموظفون يتجاهلون الملصقات فلا شيء مقيد فعلًا",
        ],
        optionsEn: [
          "Maximum protection for everything at no extra cost",
          "The auditor exempts the company from all other controls",
          "Encryption becomes unnecessary for any data afterwards",
          "Staff ignore the labels, so nothing is truly restricted",
        ],
        answer: 3,
        explanationAr:
          "تضخم التصنيف يقتل معناه؛ الصدق بالضرر الحقيقي هو الحماية.",
        explanationEn:
          "Classification inflation kills its meaning; honest harm ranking is the protection.",
      },
    ],
  },
  {
    slug: "unit1-project-risk-register",
    titleAr: "مشروع الوحدة الأولى: سجل مخاطر وسياسات متجر نور (Unit 1 Project)",
    titleEn: "Unit 1 Project: Noor Store Risk Register and Policies",
    summaryAr:
      "مشروع تطبيقي يجمع الوحدة الأولى: جرد أصول وتصنيف بيانات وسجل مخاطر مقيّم بمعالجات ومالكين ومواعيد وسياسة أمن معلومات من صفحة وسجل استثناءات، مع تقرير صفحة واحدة للمالكة. معايير تقييم واضحة بأوزان، وكل مخرج قابل لإعادة الاستخدام في المشروع الختامي.",
    summaryEn:
      "An applied project assembling unit one: asset inventory, data classification, an assessed risk register with treatments, owners and dates, a one-page security policy, an exception register, and a one-page owner report. Clear weighted grading criteria, and every output reusable in the capstone.",
    duration: "120 دقيقة",
    source: "https://www.iso.org/iso-31000-risk-management.html",
    prerequisitesAr: ["دروس الوحدة الأولى الخمسة كلها."],
    prerequisitesEn: ["All five unit-one lessons."],
    objectivesAr: [
      "إنتاج جرد أصول وتصنيف بيانات مترابطين لمتجر نور.",
      "بناء سجل مخاطر من عشرة مخاطر على الأقل مقيّمة ومعالجة.",
      "كتابة سياسة أمن معلومات صفحة واحدة وسجل استثناءات حي.",
      "حساب ALE لقرار شراء واحد على الأقل بافتراضات مكتوبة.",
      "تقديم تقرير مالكة من صفحة: أعلى المخاطر والقرارات المطلوبة.",
    ],
    objectivesEn: [
      "Produce a connected asset inventory and data classification for Noor Store.",
      "Build a risk register of at least ten assessed, treated risks.",
      "Write a one-page information-security policy and a living exception register.",
      "Compute ALE for at least one purchase decision with written assumptions.",
      "Present a one-page owner report: top risks and decisions needed.",
    ],
    explanationAr: [
      "هذا المشروع ليس تمرينًا منفصلًا؛ هو أول حزمة وثائق حقيقية لمتجر نور ستكبر معك حتى المشروع الختامي. المطلوب خمسة مخرجات مترابطة: جرد أصول من عشرين أصلًا بمالكين وحساسية، وتصنيف بيانات لستة أنواع على الأقل بضوابطها، وسجل مخاطر من عشرة مخاطر بصيغة سبب وحدث وأثر مقيّمة نوعيًا بتعريفات مكتوبة ومعالجة بمالك وموعد ومؤشر إغلاق، وسياسة أمن معلومات من صفحة واحدة معتمدة الصياغة، وسجل استثناءات ولو باستثناء واحد موثق. الترابط هو الاختبار الحقيقي: كل خطر يمس أصلًا في الجرد، وكل معالجة تشير لسياسة أو معيار.",
      "أضف حسابًا كميًا واحدًا على الأقل: قرار شراء ضابط بكلفة سنوية مقارنة بانخفاض ALE بافتراضات مكتوبة ومجال لا رقم مقدس. ثم تقرير مالكة من صفحة واحدة بلغة عمل لا مصطلحات: أعلى خمسة مخاطر بدرجاتها المتبقية، معالجات متأخرة، استثناءات تنتهي، وقرارات مطلوبة منها هذا الشهر. إن لم تستطع المالكة فهم التقرير واتخاذ قرار منه، فالمشروع ناقص مهما حسنت الجداول.",
      "معايير التقييم من مئة: جرد وتصنيف مترابطان 20، سجل مخاطر بصياغة وتقييم منضبط 30، معالجات بمالكين ومواعيد ومؤشرات إغلاق 20، سياسة واستثناءات 15، حساب كمي بافتراضات 5، تقرير مالكة قابل لقرار 10. راجع عملك بعيون مدقق: هل لكل سطر مالك؟ هل توجد درجة بلا تعليل؟ هل معالجة بلا موعد؟ صحّح قبل التسليم.",
    ],
    explanationEn: [
      "This project is not a detached exercise; it is Noor Store's first real document pack, growing with you to the capstone. Five connected outputs are required: an inventory of twenty assets with owners and sensitivity, data classification for at least six types with their controls, a risk register of ten cause-event-impact risks scored qualitatively with written definitions and treated with owner, date, and closure indicator, a one-page information-security policy in approvable wording, and an exception register with at least one documented exception. Connectedness is the real test: every risk touches an inventoried asset, every treatment references a policy or standard.",
      "Add at least one quantitative calculation: a control purchase decision comparing yearly cost with ALE reduction, assumptions written, a range not a sacred number. Then a one-page owner report in business language, not jargon: top five risks with residual scores, late treatments, expiring exceptions, and decisions needed from her this month. If the owner cannot understand the report and decide from it, the project is incomplete however fine the tables.",
      "Grading out of 100: connected inventory and classification 20, disciplined risk wording and scoring 30, treatments with owners, dates, closure indicators 20, policy and exceptions 15, quantitative calculation with assumptions 5, decision-ready owner report 10. Review your work with auditor eyes: does every row have an owner? Any score without reasoning? Any treatment without a date? Fix before submitting.",
    ],
    sections: [
      {
        title: {
          ar: "خطوات التنفيذ بترتيب لا يضيّع الترابط",
          en: "Execution steps in an order that preserves connectedness",
        },
        paragraphs: {
          ar: [
            "(1) اجرد الأصول وصنّف البيانات أولًا لأن المخاطر تمسّها. (2) ورشة مخاطر بأسئلة الدرس الثالث واكتب عشرة مخاطر على الأقل متنوعة العوالم. (3) قيّم بتعريفات مكتوبة وارسم مصفوفة حرارة بسيطة. (4) عالج كل أحمر وأصفر عالٍ بخطة ومالك وموعد. (5) اكتب السياسة والاستثناءات. (6) احسب ALE لقرار واحد. (7) لخّص تقرير المالكة أخيرًا من السجل نفسه لا من ذاكرتك.",
            "اعمل في ملفات CSV وMarkdown بسيطة كما في أمثلة الدروس؛ الأداة لا تهم بقدر الانضباط. سمِّ الملفات بوضوح واحفظ نسخة بتاريخها.",
          ],
          en: [
            "(1) Inventory assets and classify data first, because risks touch them. (2) Run the lesson-three workshop questions and write at least ten varied risks. (3) Score with written definitions and draw a simple heat map. (4) Treat every red and high-yellow with plan, owner, date. (5) Write policy and exceptions. (6) Compute ALE for one decision. (7) Summarize the owner report last, from the register itself, not memory.",
            "Work in simple CSV and Markdown files as in lesson examples; the tool matters less than discipline. Name files clearly and keep a dated copy.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# هيكل سجل مخاطر مشروع الوحدة الأولى: أعمدة كاملة من التعرف للإغلاق\nid,risk,asset,owner,likelihood,impact,inherent,treatment,residual,due,closure_evidence\nR-01,Admin takeover without MFA leaks customer data,Customer database,IT Manager,4,5,20,Mitigate: MFA+training,10,2027-02-01,MFA report all admins\nR-05,Untested backups may fail restore stopping sales,Store website,IT Manager,3,5,15,Mitigate: restore tests,5,2027-02-15,Dated restore report",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق بالهدف. (2) أعمدة تربط الخطر بأصل ومالك ودرجتين كامنة ومتبقية ومعالجة وموعد ودليل إغلاق. (3-4) مثالان كاملان من دروس الوحدة؛ أكمل ثمانية مخاطر بنفس الانضباط.",
            en: "Line by line: (1) a comment with the goal. (2) columns linking risk to asset, owner, inherent and residual scores, treatment, date, closure evidence. (3-4) two complete examples from unit lessons; complete eight more risks with the same discipline.",
          },
          expectedOutput: "Register structure ready; 2 of 10 risks complete",
        },
      },
      {
        title: {
          ar: "تقرير المالكة: صفحة واحدة تصنع قرارًا",
          en: "Owner report: one page that produces a decision",
        },
        paragraphs: {
          ar: [
            "هيكل التقرير: سطر حالة عامة، جدول أعلى خمسة مخاطر متبقية، ما تأخر، ما ينتهي قريبًا، وقرارات مطلوبة مرقمة ببدائل وكلفة كل بديل. مثال قرار: «الموافقة على استضافة احتياطية 2000 دولار سنويًا تخفض ALE التوقف من 8000 إلى 4000» أو «قبول خطر مورد دفع وحيد حتى الربع القادم». قرار بلا بدائل وكلفة ليس قرارًا بل طلب توقيع.",
            "لغة التقرير لغة عمل: «قد يتوقف البيع يومًا» لا «خطر توفر عالٍ في طبقة التطبيق». المصطلحات في السجل، والأثر في التقرير.",
          ],
          en: [
            "Report structure: one overall-status line, a table of top five residual risks, what is late, what expires soon, and numbered decisions needed with options and each option's cost. Example decision: 'Approve backup hosting $2,000 yearly cutting outage ALE from $8,000 to $4,000' or 'Accept single payment-provider risk until next quarter'. A decision without options and cost is not a decision but a signature request.",
            "Report language is business language: 'sales may stop for a day', not 'high availability risk in the application layer'. Jargon in the register, impact in the report.",
          ],
        },
        table: {
          title: {
            ar: "معايير تقييم المشروع من مئة",
            en: "Project grading criteria out of 100",
          },
          headers: {
            ar: ["المكوّن", "الوزن", "علامة الجودة"],
            en: ["Component", "Weight", "Quality mark"],
          },
          rows: [
            {
              cellsAr: [
                "جرد أصول وتصنيف بيانات",
                "20",
                "مترابطان وبمالكين وحساسية",
              ],
              cellsEn: [
                "Asset inventory and data classification",
                "20",
                "Connected, with owners and sensitivity",
              ],
            },
            {
              cellsAr: [
                "سجل مخاطر صياغة وتقييمًا",
                "30",
                "سبب وحدث وأثر ودرجات معللة بتعريفات",
              ],
              cellsEn: [
                "Risk register wording and scoring",
                "30",
                "Cause-event-impact, scores reasoned from definitions",
              ],
            },
            {
              cellsAr: [
                "معالجات ومالكون ومواعيد",
                "20",
                "مؤشر إغلاق بدليل لكل معالجة",
              ],
              cellsEn: [
                "Treatments, owners, dates",
                "20",
                "Closure indicator with evidence per treatment",
              ],
            },
            {
              cellsAr: [
                "سياسة واستثناءات وحساب كمي",
                "20",
                "صفحة سياسة واستثناء مؤقت وALE بافتراضات",
              ],
              cellsEn: [
                "Policy, exceptions, quantitative",
                "20",
                "One-page policy, temporary exception, ALE with assumptions",
              ],
            },
            {
              cellsAr: [
                "تقرير مالكة قابل لقرار",
                "10",
                "صفحة بلغة عمل وقرارات ببدائل وكلفة",
              ],
              cellsEn: [
                "Decision-ready owner report",
                "10",
                "One page, business language, decisions with options and cost",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن المشروع نفسه: وثائقك حساسة",
            en: "Project security itself: your documents are sensitive",
          },
          body: {
            ar: "سجل مخاطر حقيقي خريطة كنز لمهاجم: يعرف أضعف نقاطك ومواعيد إصلاحها. احفظ وثائق GRC بتصنيف سري ووصول محدود، ولا تشاركها خارج من يحتاجها.",
            en: "A real risk register is a treasure map for an attacker: your weakest points and fix dates. Store GRC documents as confidential with limited access; never share beyond need.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة ذاتية بعيون مدقق قبل التسليم",
          en: "Self-review with auditor eyes before submitting",
        },
        paragraphs: {
          ar: [
            "اسأل عن كل سطر: مالك مسمى؟ درجة معللة؟ معالجة بموعد ومؤشر إغلاق؟ خطر يمس أصلًا في الجرد؟ استثناء بتاريخ انتهاء؟ ثم اسأل عن الحزمة كلها: هل أعلى خطر متبقٍّ مقبول بشهية المالكة أم يحتاج قرارها في التقرير؟ هل توجد مخاطر حمراء بلا معالجة ولا قبول موثق؟ هذه الأسئلة نفسها سيطرحها مدقق الوحدة الثالثة على عملك.",
            "احتفظ بنسخة مؤرخة من تسليمك؛ في المشروع الختامي ستقارن سجلك الأول بنسخته الناضجة وترى نمو البرنامج بنفسك.",
          ],
          en: [
            "Ask of every row: named owner? reasoned score? treatment with date and closure indicator? risk touching an inventoried asset? exception with expiry? Then of the whole pack: is the top residual risk within the owner's appetite or needing her decision in the report? Any red risks with neither treatment nor documented acceptance? These are the same questions the unit-three auditor will ask of your work.",
            "Keep a dated copy of your submission; in the capstone you will compare your first register with its mature version and see the program grow yourself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فحص ذاتي سريع لسجل مخاطر المشروع قبل التسليم\nrows = [\n    ('R-01', 'IT Manager', 10, '2027-02-01'),\n    ('R-05', 'IT Manager', 5, '2027-02-15'),\n    ('R-07', '', 8, ''),\n]\nfor rid, owner, residual, due in rows:\n    flags = []\n    if not owner: flags.append('NO OWNER')\n    if residual >= 15: flags.append('RED RESIDUAL')\n    if not due: flags.append('NO DATE')\n    print(rid, 'OK' if not flags else 'FIX: ' + ', '.join(flags))",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-6) أسطر سجل مختصرة. (7) حلقة فحص. (8-11) أعلام: بلا مالك، متبقٍّ أحمر، بلا موعد. (12) طباعة حكم لكل سطر؛ R-07 يحتاج مالكًا وموعدًا قبل التسليم.",
            en: "Line by line: (1) comment. (2-6) abbreviated register rows. (7) check loop. (8-11) flags: no owner, red residual, no date. (12) print a verdict per row; R-07 needs owner and date before submission.",
          },
          expectedOutput: "R-01 OK\nR-05 OK\nR-07 FIX: NO OWNER, NO DATE",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عشرة مخاطر تقنية متشابهة",
          en: "Mistake: ten similar technical risks",
        },
        body: {
          ar: "سجل بلا مخاطر موردين وبشر وماليات صورة ناقصة تخدع المالكة. نوّع عوالم المخاطر عمدًا.",
          en: "A register without supplier, people, and finance risks is an incomplete picture deceiving the owner. Deliberately vary risk worlds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير مالكة مليء بالمصطلحات",
          en: "Mistake: an owner report full of jargon",
        },
        body: {
          ar: "إن احتاجت المالكة قاموسًا لقراءة التقرير فلن تقرر. أثر بلغة عمل وقرارات ببدائل وكلفة.",
          en: "If the owner needs a dictionary to read the report, she will not decide. Business-language impact, decisions with options and cost.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالجات بلا مؤشر إغلاق",
          en: "Mistake: treatments without closure indicators",
        },
        body: {
          ar: "«تفعيل MFA» بلا تقرير يثبت شموله كل الحسابات معالجة لا تُغلق ولا تُدقق. دليل إغلاق لكل معالجة.",
          en: "'Enable MFA' without a report proving all accounts covered cannot close or be audited. Closure evidence per treatment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع: أكمل سجل المخاطر لعشرة",
          en: "Project exercise: complete the register to ten risks",
        },
        prompt: {
          ar: "من مثالَي الدرس أكمل ثمانية مخاطر متنوعة بأعمدة كاملة: أصل ومالك ودرجتان ومعالجة وموعد ودليل إغلاق، ورتبها بالمتبقي تنازليًا.",
          en: "From the lesson's two examples complete eight varied risks with full columns: asset, owner, both scores, treatment, date, closure evidence, ranked by residual descending.",
        },
        requirements: {
          ar: [
            "ثمانية مخاطر متنوعة العوالم بأعمدة كاملة.",
            "لا سطر بلا مالك أو موعد أو دليل إغلاق.",
            "ترتيب بالمخاطر المتبقية لا الكامنة.",
          ],
          en: [
            "Eight varied risks with full columns.",
            "No row without owner, date, or closure evidence.",
            "Ranked by residual, not inherent.",
          ],
        },
        hint: {
          ar: "استخدم فحص الدرس الذاتي على كل سطر قبل التسليم.",
          en: "Run the lesson self-check on every row before submitting.",
        },
        solution: {
          language: "csv",
          code: "id,risk,asset,owner,likelihood,impact,inherent,treatment,residual,due,closure_evidence\nR-04,Phishing may steal mailbox password,Email,Store Owner,4,4,16,Mitigate: MFA+training,8,2027-02-01,Training completion report\nR-07,Payment provider outage halts card sales,Payment gateway,Finance Manager,2,4,8,Mitigate: second gateway,4,2027-03-01,Second gateway live test",
          explanation: {
            ar: "مثالان إضافيان كاملان؛ أكمل ستة أخرى بنفس الانضباط والتنوع.",
            en: "Two more complete examples; finish six more with the same discipline and variety.",
          },
        },
      },
      {
        title: {
          ar: "تمرين المشروع: قرار مالكة ببدائل وكلفة",
          en: "Project exercise: an owner decision with options and cost",
        },
        prompt: {
          ar: "اكتب قرارًا واحدًا لتقرير المالكة عن أعلى خطر متبقٍّ في سجلك: الخطر بلغة عمل، بديلان أو ثلاثة، كلفة كل بديل، توصيتك وسببها، وما يحدث إن لم يُتخذ قرار.",
          en: "Write one owner-report decision on your register's top residual risk: risk in business language, two or three options, each option's cost, your recommendation and why, and what happens if no decision is taken.",
        },
        requirements: {
          ar: [
            "أثر بلغة عمل لا مصطلحات تقنية.",
            "بدائل بكلفة صريحة وتوصية معللة.",
            "عاقبة عدم القرار مكتوبة بوضوح.",
          ],
          en: [
            "Business-language impact, no technical jargon.",
            "Options with explicit cost and a reasoned recommendation.",
            "Consequence of no decision written clearly.",
          ],
        },
        hint: {
          ar: "قرار جيد يجعل «لا» أيضًا اختيارًا واعيًا بثمنه.",
          en: "A good decision makes even 'no' a conscious choice with its price.",
        },
        solution: {
          language: "markdown",
          code: "Decision needed: payment provider outage may halt card sales for a day.\nOption A: second gateway, $600/yr setup+fees, residual 4. Option B: accept until Q2, $0, residual 8.\nRecommendation: A; one lost sales day costs more than a year of fees.\nIf no decision: risk stays silently accepted without owner approval.",
          explanation: {
            ar: "قرار قابل للتوقيع: أثر وبدائل وكلفة وتوصية وعاقبة صمت.",
            en: "A signable decision: impact, options, cost, recommendation, and the price of silence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع الوحدة حزمة مترابطة: جرد وتصنيف وسجل وسياسة واستثناءات وتقرير قرار.",
      "كل خطر يمس أصلًا، وكل معالجة بمالك وموعد ومؤشر إغلاق بدليل.",
      "تقرير المالكة صفحة بلغة عمل وقرارات ببدائل وكلفة.",
      "وثائق GRC نفسها سرية: خريطة ضعفك لا تُشارك إلا بحاجة.",
    ],
    takeawaysEn: [
      "The unit project is a connected pack: inventory, classification, register, policy, exceptions, decision report.",
      "Every risk touches an asset; every treatment has owner, date, closure evidence.",
      "The owner report is one page in business language with decisions, options, cost.",
      "GRC documents themselves are confidential: your weakness map is shared only on need.",
    ],
    glossary: [
      {
        term: "Heat map",
        termAr: "مصفوفة الحرارة",
        definition: {
          ar: "شبكة احتمالية في أثر ملونة تعرض أولوية المخاطر بصريًا في ثوانٍ.",
          en: "A colored likelihood-by-impact grid showing risk priority visually in seconds.",
        },
      },
      {
        term: "Closure evidence",
        termAr: "دليل الإغلاق",
        definition: {
          ar: "أثر قابل للفحص يثبت تنفيذ معالجة ما كتقرير أو سجل نظام.",
          en: "An inspectable trace proving a treatment was executed, such as a report or system log.",
        },
      },
      {
        term: "Residual risk",
        termAr: "الخطر المتبقي",
        definition: {
          ar: "الدرجة بعد الضوابط، وهي ما يُرتب ويُقبل أو يُعالج أكثر.",
          en: "The score after controls, which is ranked and either accepted or treated further.",
        },
      },
      {
        term: "Exception register",
        termAr: "سجل الاستثناءات",
        definition: {
          ar: "قائمة الانحرافات الموثقة المؤقتة بمالكها وانتهائها وضابطها التعويضي.",
          en: "List of documented temporary deviations with owner, expiry, and compensating control.",
        },
      },
      {
        term: "Owner report",
        termAr: "تقرير المالك",
        definition: {
          ar: "صفحة دورية بلغة عمل: أعلى المخاطر والمتأخر والقرارات المطلوبة ببدائلها.",
          en: "A periodic one-page business-language report: top risks, late items, decisions needed with options.",
        },
      },
    ],
    code: "# مشروع الوحدة الأولى\noutputs = ['inventory','classification','register','policy','exceptions','report']\nprint(f\"outputs: {len(outputs)}\")",
    quiz: [
      {
        questionAr: "ما علامة ترابط حزمة مشروع الوحدة الأولى؟",
        questionEn: "What marks the unit-one project pack as connected?",
        optionsAr: [
          "كل خطر يمس أصلًا مجرودًا وكل معالجة تشير لسياسة",
          "كل ملف طويل ومفصل بأقصى حد ممكن",
          "كل الوثائق تحمل شعار المتجر نفسه",
          "كل الدرجات متساوية حتى لا يُظلم خطر، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
        ],
        optionsEn: [
          "Every risk touches an inventoried asset; every treatment references a policy",
          "Every file as long and detailed as possible",
          "All documents carry the same store logo",
          "All scores equal so no risk is treated unfairly, regardless of the real size of the risk or its actual effect on business continuity",
        ],
        answer: 0,
        explanationAr:
          "الترابط بين الجرد والسجل والسياسات هو ما يجعلها برنامجًا لا ملفات متفرقة.",
        explanationEn:
          "Connectedness among inventory, register, and policies makes it a program, not scattered files.",
      },
      {
        questionAr: "معالجة «تفعيل MFA قريبًا» في السجل. ما نقصها؟",
        questionEn:
          "A treatment reads 'enable MFA soon' in the register. What is missing?",
        optionsAr: [
          "لغة إنجليزية رسمية في صياغة المعالجة",
          "مالك وموعد ومؤشر إغلاق بدليل قابل للفحص",
          "درجة كامنة أعلى لتبرير المعالجة أكثر",
          "موافقة مدقق خارجي قبل كتابة المعالجة، دون أي حاجة لتوثيق القرار أو تعيين مالك مسؤول أو موعد للمراجعة",
        ],
        optionsEn: [
          "Formal English wording in the treatment text",
          "Owner, date, and closure indicator with inspectable evidence",
          "A higher inherent score to justify treatment more",
          "External auditor approval before writing the treatment, with no need to document the decision, assign an accountable owner, or set a review date",
        ],
        answer: 1,
        explanationAr:
          "معالجة بلا مالك وموعد ودليل إغلاق نية لا خطة قابلة للمتابعة.",
        explanationEn:
          "A treatment without owner, date, and closure evidence is an intention, not a trackable plan.",
      },
      {
        questionAr:
          "تقرير مالكة يقول «خطر توفر عالٍ في طبقة التطبيق». ما مشكلته؟",
        questionEn:
          "An owner report says 'high availability risk in the application layer'. Its problem?",
        optionsAr: [
          "قصير جدًا ويحتاج صفحات إضافية مفصلة",
          "يذكر الخطر صراحة وكان يجب إخفاؤه عنها، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
          "مصطلحات تقنية بلا أثر عمل ولا قرار مطلوب ببدائل",
          "لا يحتوي درجة احتمالية وأثر رقمية دقيقة",
        ],
        optionsEn: [
          "Too short; needs additional detailed pages",
          "It names the risk explicitly; it should be hidden from her, because the general appearance seems reassuring enough and needs no further verification",
          "Technical jargon with no business impact or decision with options",
          "It lacks exact numeric likelihood and impact scores",
        ],
        answer: 2,
        explanationAr:
          "تقرير المالك أثر بلغة عمل وقرارات ببدائل وكلفة، لا مصطلحات.",
        explanationEn:
          "Owner reports carry business impact and decisions with options and cost, not jargon.",
      },
      {
        questionAr: "لماذا يُحفظ سجل المخاطر الحقيقي بتصنيف سري ووصول محدود؟",
        questionEn:
          "Why is a real risk register stored confidential with limited access?",
        optionsAr: [
          "لأن المدققين يحبون الوثائق السرية دائمًا",
          "لأن السياسات تفرض سرية كل ملفات الشركة",
          "لمنع الموظفين من معرفة أهداف المتجر العامة",
          "لأنه خريطة أضعف نقاطك ومواعيد إصلاحها لمهاجم محتمل",
        ],
        optionsEn: [
          "Because auditors always love confidential documents",
          "Because policies mandate secrecy for all company files",
          "To stop staff knowing the store's general goals",
          "Because it maps your weakest points and fix dates for a potential attacker",
        ],
        answer: 3,
        explanationAr: "وثائق GRC نفسها حساسة وتعامل بتصنيفها كأي بيانات سرية.",
        explanationEn:
          "GRC documents themselves are sensitive and handled by classification like any confidential data.",
      },
    ],
  },
];
