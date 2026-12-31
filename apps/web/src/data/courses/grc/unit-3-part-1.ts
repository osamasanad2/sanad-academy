import type { CourseLesson } from "@/data/course-types";

export const grcUnit3LessonsPart1: CourseLesson[] = [
  {
    slug: "privacy-gdpr-basics",
    titleAr: "الخصوصية وGDPR: أساسيات حماية البيانات الشخصية وحقوق الأفراد",
    titleEn:
      "Privacy and GDPR: Personal Data Protection Basics and Individual Rights",
    summaryAr:
      "الخصوصية (Privacy) حق الأفراد في التحكم ببياناتهم الشخصية، وGDPR لائحة الاتحاد الأوروبي لحماية البيانات التي أثّرت في قوانين العالم. في هذا الدرس تتعلم مبادئ المعالجة المشروعة وتقليل البيانات وحقوق الأفراد وإشعار التسرب واتفاقيات المعالجة، وتطبقها على متجر نور دون ادعاء استشارة قانونية، مع تنبيه التحقق من قانون بلدك الحالي.",
    summaryEn:
      "Privacy is individuals' right to control their personal data, and GDPR is the EU data-protection regulation that influenced laws worldwide. In this lesson you learn lawful-processing principles, data minimization, individual rights, breach notification, and processing agreements, applying them to Noor Store without claiming legal advice, with a reminder to verify your country's current law.",
    duration: "85 دقيقة",
    source: "https://gdpr.eu/",
    prerequisitesAr: ["تصنيف البيانات والاحتفاظ من الوحدة الأولى ودروس الأطر."],
    prerequisitesEn: [
      "Data classification and retention from unit one, and framework lessons.",
    ],
    objectivesAr: [
      "تعريف البيانات الشخصية والحساسة وأدوار متحكم ومعالج.",
      "شرح مبادئ GDPR: مشروعية وشفافية وتقليل بيانات ودقة واحتفاظ وأمن ومساءلة.",
      "تطبيق حقوق أفراد: وصول وتصحيح وحذف واعتراض ونقل بعملية موثقة وموعد.",
      "بناء سجل معالجة وإشعار خصوصية واتفاقية معالجة مورد لمتجر نور.",
      "الاستعداد لإشعار تسرب بمواعيد وقنوات يحددها القانون المنطبق ومستشار مؤهل.",
    ],
    objectivesEn: [
      "Define personal and sensitive data and controller/processor roles.",
      "Explain GDPR principles: lawfulness, transparency, minimization, accuracy, retention, security, accountability.",
      "Apply individual rights: access, correction, deletion, objection, portability with documented process and deadline.",
      "Build a processing record, privacy notice, and supplier processing agreement for Noor Store.",
      "Prepare breach notification with deadlines and channels set by applicable law and qualified counsel.",
    ],
    explanationAr: [
      "البيانات الشخصية (Personal Data) أي معلومة تخص شخصًا معروفًا أو قابلًا للتعريف: اسم وبريد ورقم هاتف وعنوان وصورة ومعرّف جهاز وعنوان IP في سياقات كثيرة. بيانات حساسة خاصة كالصحة والمعتقدات والبيومترية حمايتها أشد. الخصوصية ليست مرادف أمن المعلومات: الأمن يحمي البيانات من مخترق، والخصوصية تسأل قبل ذلك هل يحق لنا جمعها أصلًا ولأي غرض وبموافقة أو أساس مشروع وكم نحتفظ بها وحق صاحبها فيها. متجر نور يجمع أسماء وعناوين وهواتف للشحن؛ جمع تاريخ ميلاد ومهنة «للتسويق يومًا ما» بلا غرض واضح انتهاك مبدأ تقليل البيانات (Data Minimization) ولو حميناها بتشفير ممتاز.",
      "لائحة حماية البيانات العامة الأوروبية (General Data Protection Regulation — GDPR) تنطبق على معالجة بيانات أشخاص في الاتحاد الأوروبي بشروط يحددها القانون، وألهمت قوانين خصوصية كثيرة عالميًا؛ قانون بلدك قد يختلف بمواعيد وحقوق وجهة إشراف، فتحقق منه ومن مستشار مؤهل. مبادئها روح عالمية: مشروعية وإنصاف وشفافية، وتحديد غرض، وتقليل بيانات، ودقة، وتحديد احتفاظ، وسلامة وسرية، ومساءلة (Accountability) أي إثبات الالتزام لا ادعاؤه. أساس مشروع لكل معالجة: عقد كتنفيذ طلب شراء، أو موافقة حرة محددة كنشرة تسويقية، أو مصلحة مشروعة متوازنة، أو التزام قانوني كفواتير ضريبية.",
      "أدوار: المتحكم (Controller) يقرر لماذا وكيف تُعالج البيانات — متجر نور لبيانات عملائه — والمعالج (Processor) يعالج نيابة عنه كشركة شحن وبوابة دفع ومنصة بريد، باتفاقية معالجة بيانات (Data Processing Agreement — DPA) تلزمه بتعليمات وأمن وإشعار تسرب وحذف أو إعادة عند الانتهاء. حقوق الأفراد تشمل الوصول لبياناتهم وتصحيحها وحذفها بشروط والاعتراض على تسويق ونقلها، بعملية تحقق هوية وموعد رد يحدده القانون المنطبق. تسرب بيانات شخصية قد يستوجب إشعار جهة إشراف وأفراد متأثرين بمواعيد صارمة في GDPR وغيره؛ خطة إشعار مكتوبة قبل الحادث لا ارتجال بعده.",
    ],
    explanationEn: [
      "Personal data is any information about an identified or identifiable person: name, email, phone, address, photo, device identifier, and IP address in many contexts. Special sensitive data such as health, beliefs, and biometrics gets stricter protection. Privacy is not a synonym for information security: security protects data from an intruder; privacy asks beforehand whether we may collect it at all, for what purpose, on what consent or lawful basis, how long we keep it, and what rights its owner holds. Noor Store collects names, addresses, and phones for shipping; collecting birthdate and profession 'for marketing someday' with no clear purpose violates data minimization even if encrypted excellently.",
      "The EU General Data Protection Regulation (GDPR) applies to processing data of people in the European Union under conditions the law defines, and inspired many privacy laws worldwide; your country's law may differ in deadlines, rights, and supervisory authority — verify it with qualified counsel. Its principles are a global spirit: lawfulness, fairness, transparency; purpose limitation; data minimization; accuracy; storage limitation; integrity and confidentiality; and accountability — proving compliance, not claiming it. A lawful basis for each processing: contract such as fulfilling an order, free specific consent such as a marketing newsletter, balanced legitimate interests, or legal obligation such as tax invoices.",
      "Roles: the controller decides why and how data is processed — Noor Store for its customers — and the processor processes on its behalf, such as shipping company, payment gateway, and email platform, under a data processing agreement (DPA) binding it to instructions, security, breach notification, and deletion or return at the end. Individual rights include access, correction, conditional deletion, objection to marketing, and portability, via an identity-verified process with a response deadline set by applicable law. A personal-data breach may require notifying a supervisory authority and affected individuals under strict deadlines in GDPR and elsewhere; a written notification plan before the incident, not improvisation after.",
    ],
    sections: [
      {
        title: {
          ar: "سجل معالجة متجر نور: ماذا ولماذا وبأي أساس وكم",
          en: "Noor Store processing record: what, why, what basis, how long",
        },
        paragraphs: {
          ar: [
            "سجل أنشطة المعالجة (Record of Processing) جدول لكل استخدام بيانات: الغرض، فئات البيانات والأشخاص، الأساس المشروع، من يشاركها، مدة الاحتفاظ، وضوابط أمنها. طلبات شراء: عقد، احتفاظ فواتير بحسب قانون ضريبي، مشاركة شحن ودفع. نشرة تسويقية: موافقة، إلغاء اشتراك فوري، حذف عند سحب موافقة. كاميرات مخزن: مصلحة مشروعة أمنية، احتفاظ قصير، لافتة إشعار. السجل يكشف معالجات بلا أساس أو احتفاظ أبدي فتُصلح أو تُحذف.",
            "إشعار الخصوصية (Privacy Notice) وجه السجل للعميل بلغة بسيطة: ماذا نجمع ولماذا وبأي أساس ومع من وكم وحقوقك وكيف تمارسها وتتواصل معنا. إشعار منسوخ لا يشبه معالجتك الفعلية كذب موثق.",
          ],
          en: [
            "A record of processing activities tables each data use: purpose, data and people categories, lawful basis, who it is shared with, retention period, security controls. Purchase orders: contract, invoice retention per tax law, shared with shipping and payment. Marketing newsletter: consent, immediate unsubscribe, deletion on consent withdrawal. Warehouse cameras: legitimate security interest, short retention, notice sign. The record exposes processing with no basis or eternal retention to fix or delete.",
            "The privacy notice is the record's customer face in plain language: what we collect, why, what basis, with whom, how long, your rights and how to exercise them and contact us. A copied notice unlike your actual processing is documented falsehood.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# سجل معالجة بيانات متجر نور المدمج: غرض وأساس واحتفاظ ومشاركة\nactivity,purpose,lawful_basis,data,retention,shared_with\nOrders,Fulfill purchase,Contract,Name address phone,Invoices per tax law,Shipping + payment gateway\nNewsletter,Marketing,Consent,Email,Until unsubscribe,Email platform (DPA signed)\nCameras,Warehouse security,Legitimate interests,Video,30 days,None",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة السجل. (3) طلبات بأساس عقد واحتفاظ ضريبي ومشاركة لازمة. (4) تسويق بموافقة تنتهي بإلغاء اشتراك ومعالج باتفاقية. (5) كاميرات بمصلحة مشروعة واحتفاظ قصير ثلاثين يومًا.",
            en: "Line by line: (1) comment. (2) record columns. (3) orders on contract basis, tax retention, necessary sharing. (4) marketing on consent ending at unsubscribe, processor under agreement. (5) cameras on legitimate interests, short thirty-day retention.",
          },
          expectedOutput:
            "3 processing activities recorded with basis and retention",
        },
      },
      {
        title: {
          ar: "حقوق الأفراد عملية لا شعار: طلب حذف من عميل",
          en: "Individual rights as process, not slogan: a customer deletion request",
        },
        paragraphs: {
          ar: [
            "عميلة تطلب حذف بياناتها. عملية متجر نور: استلام وتوثيق تاريخ، تحقق هوية متناسب دون جمع بيانات جديدة زائدة، بحث في أنظمة الطلبات والنشرة والدعم والموردين المعالجين، حذف ما لا التزام قانوني بحفظه كفواتير ضريبية تُحفظ بحدها القانوني وتُقيّد عن أي استخدام آخر، تأكيد للعميلة بما حُذف وما بقي ولماذا، ورد ضمن موعد القانون المنطبق. طلب يُنسى في بريد موظف انتهاك حق ولو نية حسنة؛ سجل طلبات حقوق بمالك ومواعيد وتنبيه قبل انتهاء.",
            "اعتراض على تسويق يُنفذ فورًا بلا جدال ولا شروط؛ إلغاء اشتراك صعب أو مخفي تصميم خادع يهدم ثقة وقانونًا معًا.",
          ],
          en: [
            "A customer requests deletion of her data. Noor Store process: receive and date-log, proportionate identity verification without collecting excess new data, search order, newsletter, support systems and processor suppliers, delete what no legal duty requires keeping — tax invoices kept to their legal limit and restricted from any other use — confirm to the customer what was deleted, what remains and why, and reply within the applicable law's deadline. A request forgotten in an employee mailbox violates a right despite good intent; a rights-request register with owner, deadlines, and pre-expiry alert.",
            "Objection to marketing is executed immediately without argument or conditions; a hard or hidden unsubscribe is deceptive design destroying trust and law together.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أساس مشروع لهذه المعالجة؟",
            en: "Decision: lawful basis for this processing?",
          },
          headers: {
            ar: ["المعالجة", "الأساس الأنسب", "لماذا"],
            en: ["Processing", "Best-fit basis", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عنوان عميل لشحن طلبه الذي اشتراه",
                "عقد Contract",
                "لازم لتنفيذ عملية الشراء",
              ],
              cellsEn: [
                "Customer address to ship their purchased order",
                "Contract",
                "Necessary to perform the purchase",
              ],
            },
            {
              cellsAr: [
                "بريد لنشرة عروض أسبوعية تسويقية",
                "موافقة Consent",
                "اختيار حر قابل للسحب فورًا",
              ],
              cellsEn: [
                "Email for a weekly marketing offers newsletter",
                "Consent",
                "Free choice, withdrawable immediately",
              ],
            },
            {
              cellsAr: [
                "فواتير مبيعات لسنوات ضريبية محددة",
                "التزام قانوني",
                "قانون ضريبي يفرض الاحتفاظ",
              ],
              cellsEn: [
                "Sales invoices for defined tax years",
                "Legal obligation",
                "Tax law imposes retention",
              ],
            },
            {
              cellsAr: [
                "تاريخ ميلاد ومهنة بلا غرض واضح حالي",
                "لا أساس: لا تجمع",
                "تقليل بيانات يمنع جمعًا احتياطيًا",
              ],
              cellsEn: [
                "Birthdate and profession with no clear current purpose",
                "No basis: do not collect",
                "Minimization forbids just-in-case collection",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هذا الدرس تعليمي لا استشارة قانونية",
            en: "Warning: this lesson is educational, not legal advice",
          },
          body: {
            ar: "انطباق GDPR وقوانين بلدك ومواعيد إشعار وحقوق تفاصيل قانونية تتغير؛ تحقق من النص الحالي واستشر مستشارًا قانونيًا مؤهلًا قبل قرارات ملزمة أو عند حادث تسرب.",
            en: "GDPR applicability, your country's laws, notification deadlines, and rights details are changing legal matters; verify current text and consult qualified legal counsel before binding decisions or at a breach incident.",
          },
        },
      },
      {
        title: {
          ar: "تسرب بيانات شخصية: خطة إشعار قبل الحادث",
          en: "Personal-data breach: a notification plan before the incident",
        },
        paragraphs: {
          ar: [
            "خطة متجر نور المكتوبة: اكتشاف واحتواء وحفظ أدلة، تقييم ما تسرّب ومن تأثر وخطورة الضرر، قرار إشعار جهة إشراف وأفراد بمواعيد القانون المنطبق وبمشورة قانونية، إشعار بلغة بسيطة بما حدث وما نفعله وما يفعله المتأثر، وسجل حادث بقراراته حتى لو قررنا عدم إشعار بسبب موثق. معالجون ملزمون تعاقديًا بإشعارنا فورًا عند تسرب عندهم؛ بند في كل DPA لا أمنية.",
            "تمرين طاولة سنوي على سيناريو تسرب يكشف ثغرات خطة الإشعار وأرقام تواصل ناقصة قبل حادث حقيقي مضغوط بمواعيد قانونية.",
          ],
          en: [
            "Noor Store's written plan: detect, contain, preserve evidence; assess what leaked, who is affected, harm severity; decide supervisory-authority and individual notification under applicable law deadlines with legal advice; notify in plain language what happened, what we do, what affected people should do; and an incident register with decisions even if we decide not to notify for a documented reason. Processors are contractually bound to notify us immediately on their breach; a clause in every DPA, not a wish.",
            "A yearly tabletop exercise on a leak scenario exposes notification-plan gaps and missing contact numbers before a real incident pressed by legal deadlines.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# سجل طلبات حقوق أفراد متجر نور: تنبيه قبل انتهاء موعد الرد\n# الموعد هنا مثال داخلي 25 يومًا؛ موعدك القانوني يحدده قانون بلدك\nrequests = [('DSAR-01 access', 10), ('DSAR-02 deletion', 24), ('DSAR-03 objection', 2)]\nfor rid, age_days in requests:\n    status = 'URGENT: reply due soon' if age_days >= 20 else 'in progress'\n    print(f'{rid}: age={age_days}d {status}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) تعليقات بتحذير الموعد القانوني. (3) طلبات حقوق وأعمارها. (4) حلقة فحص. (5) تنبيه عند اقتراب موعد داخلي. (6) طباعة حالة كل طلب؛ طلب حذف بعمر 24 يومًا يحتاج إنجازًا فوريًا.",
            en: "Line by line: (1-2) comments warning on legal deadline. (3) rights requests and ages. (4) check loop. (5) alert nearing internal deadline. (6) print each status; a 24-day deletion request needs immediate completion.",
          },
          expectedOutput:
            "DSAR-01 access: age=10d in progress\nDSAR-02 deletion: age=24d URGENT: reply due soon\nDSAR-03 objection: age=2d in progress",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخصوصية تساوي تشفيرًا قويًا فقط",
          en: "Mistake: privacy equals strong encryption only",
        },
        body: {
          ar: "جمع بلا أساس أو غرض انتهاك ولو مشفرًا. مشروعية وتقليل وحقوق واحتفاظ قبل أمن التخزين.",
          en: "Collection without basis or purpose violates even if encrypted. Lawfulness, minimization, rights, retention precede storage security.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موافقة مدفونة في شروط طويلة لكل شيء",
          en: "Mistake: consent buried in long terms for everything",
        },
        body: {
          ar: "موافقة حرة محددة واضحة قابلة للسحب؛ صندوق محدد مسبقًا أو شرط شراء للتسويق ليس موافقة صحيحة بروح GDPR.",
          en: "Consent is free, specific, clear, withdrawable; a pre-ticked box or purchase condition for marketing is not valid consent in GDPR spirit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتفاظ أبدي «قد نحتاجه يومًا»",
          en: "Mistake: eternal retention, 'we may need it someday'",
        },
        body: {
          ar: "كل احتفاظ بغرض ومدة وقانون أو حاجة موثقة ثم حذف. بيانات قديمة كنز تسرب بلا قيمة عمل.",
          en: "Every retention needs purpose, period, law or documented need, then deletion. Old data is leak treasure with no business value.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سجل معالجة وإشعار خصوصية مدمج",
          en: "Exercise: processing record and mini privacy notice",
        },
        prompt: {
          ar: "اكتب سجل معالجة لخمسة أنشطة متجر نور بأساس واحتفاظ ومشاركة، ثم إشعار خصوصية فقرة بسيطة للعميل يطابق السجل فعلًا بحقوق وتواصل.",
          en: "Write a processing record for five Noor Store activities with basis, retention, sharing, then a plain one-paragraph privacy notice truly matching the record, with rights and contact.",
        },
        requirements: {
          ar: [
            "خمسة أنشطة بأساس مشروع لكل منها.",
            "احتفاظ محدد لا أبدي لأي نشاط.",
            "إشعار يطابق السجل لا منسوخ عام.",
          ],
          en: [
            "Five activities each with a lawful basis.",
            "Defined retention, none eternal.",
            "Notice matching the record, not generic copied.",
          ],
        },
        hint: {
          ar: "نشاط بلا أساس أو احتفاظ علامة إصلاح أو حذف فورية.",
          en: "An activity without basis or retention is an immediate fix-or-delete flag.",
        },
        solution: {
          language: "csv",
          code: "activity,purpose,lawful_basis,data,retention,shared_with\nSupport tickets,Resolve customer issues,Contract/legitimate,Email order details,2 years,Support platform DPA\nAnalytics,Improve website,Consent where required,Cookies device id,13 months,Analytics provider DPA",
          explanation: {
            ar: "نشاطان إضافيان بأساس واحتفاظ؛ أكمل ثلاثة وإشعارًا مطابقًا.",
            en: "Two more activities with basis and retention; complete three and a matching notice.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عملية طلب حذف وحق اعتراض",
          en: "Exercise: deletion-request and objection process",
        },
        prompt: {
          ar: "صمم عملية مكتوبة لطلب حذف واعتراض تسويق: استلام وتحقق وبحث وحذف واستثناء قانوني وتأكيد وموعد وسجل، ومن يملك كل خطوة.",
          en: "Design a written process for deletion and marketing-objection requests: receipt, verification, search, deletion, legal exception, confirmation, deadline, register, and each step's owner.",
        },
        requirements: {
          ar: [
            "خطوات بمالك وموعد وسجل طلبات.",
            "استثناء احتفاظ قانوني مقيد الاستخدام.",
            "اعتراض تسويق فوري بلا شروط.",
          ],
          en: [
            "Steps with owner, deadline, request register.",
            "Legal-retention exception restricted in use.",
            "Immediate unconditional marketing objection.",
          ],
        },
        hint: {
          ar: "تحقق هوية متناسب لا يجمع بيانات جديدة زائدة.",
          en: "Proportionate identity verification collecting no excess new data.",
        },
        solution: {
          language: "markdown",
          code: "Deletion: log date -> verify identity -> search orders/newsletter/support/processors -> delete -> restrict tax invoices -> confirm what remains and why -> reply by legal deadline.\nObjection: unsubscribe immediately, suppress list, confirm; no argument, no conditions.",
          explanation: {
            ar: "عملية قابلة للتنفيذ والتدقيق؛ أضف مالك كل خطوة وسجل مواعيد.",
            en: "An executable auditable process; add each step's owner and deadline register.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخصوصية حق تحكم أفراد، والأمن حماية من مخترق؛ كلاهما لازم ومختلف.",
      "مبادئ GDPR روح عالمية: مشروعية وتقليل وغرض واحتفاظ وحقوق ومساءلة.",
      "متحكم يقرر ومعالج ينفذ باتفاقية DPA وإشعار تسرب فوري.",
      "سجل معالجة وإشعار مطابق وخطة إشعار تسرب قبل الحادث، وقانون بلدك يتحقق منه.",
    ],
    takeawaysEn: [
      "Privacy is individuals' control right; security is intruder protection; both needed, different.",
      "GDPR principles are a global spirit: lawfulness, minimization, purpose, retention, rights, accountability.",
      "Controller decides, processor executes under a DPA with immediate breach notification.",
      "Processing record, matching notice, breach plan before incident; verify your country's law.",
    ],
    glossary: [
      {
        term: "Personal data",
        termAr: "البيانات الشخصية",
        definition: {
          ar: "معلومة تخص شخصًا معروفًا أو قابلًا للتعريف كاسم وبريد وعنوان ومعرّف جهاز.",
          en: "Information about an identified or identifiable person: name, email, address, device identifier.",
        },
      },
      {
        term: "Controller / Processor",
        termAr: "المتحكم / المعالج",
        definition: {
          ar: "يقرر لماذا وكيف تُعالج البيانات، مقابل من يعالج نيابة عنه باتفاقية.",
          en: "Decides why and how data is processed, versus who processes on its behalf under agreement.",
        },
      },
      {
        term: "Data minimization",
        termAr: "تقليل البيانات",
        definition: {
          ar: "جمع ما يلزم لغرض محدد فقط لا احتياطيًا لاستخدام مستقبلي غامض.",
          en: "Collecting only what a defined purpose needs, not just-in-case for vague future use.",
        },
      },
      {
        term: "Lawful basis",
        termAr: "الأساس المشروع",
        definition: {
          ar: "مبرر قانوني لمعالجة كعقد أو موافقة أو التزام قانوني أو مصلحة مشروعة متوازنة.",
          en: "Legal justification for processing: contract, consent, legal obligation, balanced legitimate interests.",
        },
      },
      {
        term: "DPA",
        termAr: "اتفاقية معالجة البيانات",
        definition: {
          ar: "عقد يلزم المعالج بتعليمات المتحكم وأمن وإشعار تسرب وحذف أو إعادة.",
          en: "Contract binding a processor to controller instructions, security, breach notice, deletion or return.",
        },
      },
    ],
    code: "# خصوصية متجر نور\nprint('collect less, explain clearly, delete on time')",
    quiz: [
      {
        questionAr:
          "جمع تاريخ ميلاد عملاء بلا غرض واضح لكن بتشفير ممتاز. الحكم؟",
        questionEn:
          "Collecting customer birthdates with no clear purpose but excellent encryption. Verdict?",
        optionsAr: [
          "انتهاك تقليل بيانات وغرض ولو أمن التخزين ممتاز",
          "خصوصية ممتازة لأن التشفير قوي جدًا",
          "مطلوب في GDPR لكل متجر إلكتروني دائمًا",
          "مقبول إن لم يعلم العملاء بجمعه أصلًا، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
        ],
        optionsEn: [
          "Minimization and purpose violation even with excellent storage security",
          "Excellent privacy because encryption is very strong",
          "Required by GDPR for every online store always",
          "Acceptable if customers never learn it was collected, relying on that alone without any further review or additional supporting evidence",
        ],
        answer: 0,
        explanationAr: "الخصوصية مشروعية وغرض وتقليل قبل أمن تخزين البيانات.",
        explanationEn:
          "Privacy is lawfulness, purpose, minimization before data-storage security.",
      },
      {
        questionAr: "شركة شحن تعالج عناوين عملاء متجر نور لتنفيذ توصيل. دورها؟",
        questionEn:
          "A shipping company processes Noor Store customer addresses for delivery. Its role?",
        optionsAr: [
          "متحكم يقرر لماذا تجمع العناوين أصلًا",
          "معالج ينفذ نيابة عن المتجر باتفاقية DPA",
          "جهة إشراف خصوصية تراقب المتجر قانونيًا، واعتبار الأمر محسومًا نهائيًا دون متابعة لاحقة أو قياس لأثره الفعلي",
          "مالك بيانات يبيعها لمن يشاء تعاقديًا",
        ],
        optionsEn: [
          "Controller deciding why addresses are collected",
          "Processor executing for the store under a DPA",
          "Privacy supervisory authority legally monitoring the store, treating the matter as finally settled with no later follow-up or impact measurement",
          "Data owner selling it to whomever contractually",
        ],
        answer: 1,
        explanationAr:
          "المتجر متحكم يقرر الغرض، والشحن معالج بتعليمات واتفاقية.",
        explanationEn:
          "The store is controller deciding purpose; shipping is processor under instructions and agreement.",
      },
      {
        questionAr: "عميل يعترض على تسويق النشرة. التصرف الصحيح؟",
        questionEn:
          "A customer objects to newsletter marketing. Correct action?",
        optionsAr: [
          "إقناعه بعرض خصم قبل إلغاء الاشتراك",
          "إبقاؤه حتى نهاية الربع التسويقي الحالي",
          "إلغاء فوري بلا شروط وتأكيد وقمع من قوائم تسويق",
          "طلب سبب مكتوب مفصل قبل قبول اعتراضه، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
        ],
        optionsEn: [
          "Persuade them with a discount before unsubscribing",
          "Keep them until the current marketing quarter ends",
          "Immediate unconditional unsubscribe, confirmation, marketing suppression",
          "Demand a detailed written reason before accepting objection, regardless of the real size of the risk or its actual effect on business continuity",
        ],
        answer: 2,
        explanationAr: "اعتراض التسويق حق فوري بلا جدال أو شروط أو تأخير.",
        explanationEn:
          "Marketing objection is an immediate right without argument, conditions, or delay.",
      },
      {
        questionAr: "طلب حذف عميل وفواتير ضريبية يجب حفظها قانونًا. الحل؟",
        questionEn:
          "Customer deletion request, but tax invoices must legally be kept. Solution?",
        optionsAr: [
          "رفض الحذف كله دون أي شرح للعميل",
          "حذف الفواتير فورًا مخالفًا قانون الضرائب",
          "تجاهل الطلب حتى ينساه العميل تمامًا",
          "حذف ما يمكن وتقييد فواتير لحدها القانوني وتأكيد بما بقي ولماذا",
        ],
        optionsEn: [
          "Refuse all deletion with no explanation to customer",
          "Delete invoices immediately violating tax law",
          "Ignore the request until the customer fully forgets",
          "Delete what is possible, restrict invoices to legal limit, confirm what remains and why",
        ],
        answer: 3,
        explanationAr:
          "حقوق والتزامات تتوازن بشفافية: حذف ممكن واحتفاظ قانوني مقيد موثق.",
        explanationEn:
          "Rights and duties balance transparently: possible deletion plus restricted documented legal retention.",
      },
    ],
  },
  {
    slug: "third-party-vendor-risk",
    titleAr: "مخاطر الطرف الثالث والموردين: تقييم وعقود ومراقبة وخروج",
    titleEn:
      "Third-Party and Vendor Risk: Assessment, Contracts, Monitoring, Exit",
    summaryAr:
      "موردك قد يكون بابك الخلفي: مخاطر طرف ثالث (Third-Party Risk) أن يخترق مهاجم موردًا يمس بياناتك أو يوقف خدمتك. في هذا الدرس تبني دورة مورد لمتجر نور: جرد وتصنيف حساسية وتقييم قبل التعاقد وبنود عقد أمنية ومراقبة دورية وخطة خروج، وتقرأ أدلة مورد كـSOC 2 وISO دون ثقة عمياء بشعار.",
    summaryEn:
      "Your supplier may be your back door: third-party risk is an attacker breaching a supplier touching your data or stopping your service. In this lesson you build Noor Store's supplier lifecycle: inventory, sensitivity tiering, pre-contract assessment, security contract clauses, periodic monitoring, and exit plan, reading supplier evidence such as SOC 2 and ISO without blind logo trust.",
    duration: "80 دقيقة",
    source: "https://csrc.nist.gov/projects/cyber-supply-chain-risk-management",
    prerequisitesAr: ["دروس الخصوصية وSOC 2 وسجل مخاطر وموردي متجر نور."],
    prerequisitesEn: [
      "Privacy and SOC 2 lessons, risk register, and Noor Store suppliers.",
    ],
    objectivesAr: [
      "جرد موردين وتصنيفهم بدرجات حساسية بيانات واعتماد تشغيلي.",
      "تقييم مورد قبل التعاقد بأسئلة متناسبة وأدلة لا استبيان شكلي فقط.",
      "بنود عقد أمنية: إشعار حادث وسرية وDPA وحق تدقيق وحذف بيانات وخروج.",
      "مراقبة دورية بحسب درجة: شهادات منتهية وحوادث وأداء وتغييرات.",
      "خطة خروج وبديل لمورد حرج قبل أن تحتاجها في أزمة.",
    ],
    objectivesEn: [
      "Inventory suppliers and tier them by data sensitivity and operational dependency.",
      "Assess a supplier pre-contract with proportionate questions and evidence, not a formal questionnaire only.",
      "Security contract clauses: incident notification, confidentiality, DPA, audit right, data deletion, exit.",
      "Periodic monitoring by tier: expiring certificates, incidents, performance, changes.",
      "Exit plan and alternative for a critical supplier before you need it in crisis.",
    ],
    explanationAr: [
      "مخاطر الطرف الثالث (Third-Party Risk Management — TPRM) إدارة خطر يأتيك عبر مورد أو شريك أو خدمة سحابية تمس بياناتك أو تشغيلك. مهاجم ذكي قد يخترق شركة شحن صغيرة أو منصة دعم بدل متجرك المحصّن، فيصل لعناوين عملائك؛ أو يتوقف مورد دفع وحيد فيتوقف بيعك ولو أنظمتك سليمة. متجر نور موردوه: بوابة دفع، شركة شحن، استضافة موقع، منصة بريد ونشرة، نظام محاسبة سحابي، ووكالة تسويق تصل لحسابات تواصل. كل مورد بسؤالين: ما بياناتنا عنده؟ وماذا يحدث إن توقف أو اختُرق؟",
      "صنّف الموردين درجات: حرج يمس بيانات سرية أو يوقف بيعًا كبوابة دفع واستضافة، ومهم يمس بيانات محدودة أو يعطل جزئيًا كشحن ونشرة، ومنخفض لا بيانات ولا اعتماد كمزود قرطاسية. الدرجة تحدد عمق تقييم وتكرار مراقبة وبنود عقد؛ تقييم قرطاسية كتقييم بوابة دفع هدر، وتقييم بوابة كقرطاسية إهمال. تقييم قبل تعاقد متناسب: أدلة كتقرير SOC 2 أو شهادة ISO بنطاق وفترة صحيحين، وأسئلة مركزة عن MFA وتشفير ونسخ وإشعار حادث ومورديهم الفرعيين، واختبار عملي صغير حيث أمكن. استبيان طويل يجيبه تسويق المورد بلا أدلة مسرح لا تقييم.",
      "العقد يحول وعودًا لالتزامات: سرية وDPA عند بيانات شخصية، إشعار حادث بمدة محددة، ضوابط أمن متفق عليها، حق طلب أدلة أو تدقيق متناسب، قيود موردين فرعيين، إعادة أو حذف بيانات عند انتهاء، ومساعدة خروج وانتقال. مراقبة دورية بحسب درجة: شهادة تنتهي، حادث معلن، تغيير ملكية أو منتج، أداء توقف متكرر. وخطة خروج (Exit Plan) لمورد حرج: بديل معروف، بيانات قابلة تصدير بصيغة مفتوحة، رموز دفع قابلة نقل حيث تسمح البوابات، وتمرين انتقال قبل أزمة. مورد لا تستطيع مغادرته يملكك بقدر ما تملكه.",
    ],
    explanationEn: [
      "Third-party risk management (TPRM) manages risk reaching you through a supplier, partner, or cloud service touching your data or operations. A smart attacker may breach a small shipping company or support platform instead of your hardened store, reaching customer addresses; or a sole payment provider stops and your sales stop though your systems are healthy. Noor Store's suppliers: payment gateway, shipping company, website hosting, email/newsletter platform, cloud accounting, and a marketing agency accessing social accounts. Every supplier gets two questions: what of our data do they hold? What happens if they stop or are breached?",
      "Tier suppliers: critical touching confidential data or stopping sales, like payment gateway and hosting; important touching limited data or partially disrupting, like shipping and newsletter; low with no data and no dependency, like a stationery vendor. Tier sets assessment depth, monitoring frequency, and contract clauses; assessing stationery like a payment gateway is waste, a gateway like stationery is negligence. Proportionate pre-contract assessment: evidence such as SOC 2 or ISO certificate with correct scope and period, focused questions on MFA, encryption, backup, incident notification, and their subprocessors, and a small practical test where possible. A long questionnaire answered by supplier marketing without evidence is theater, not assessment.",
      "The contract turns promises into obligations: confidentiality and DPA for personal data, incident notification within a defined period, agreed security controls, proportionate evidence or audit rights, subprocessor limits, data return or deletion at end, and exit/transition assistance. Periodic monitoring by tier: expiring certificate, announced incident, ownership or product change, repeated outage performance. And an exit plan for critical suppliers: known alternative, data exportable in open format, payment tokens portable where gateways allow, and a transition rehearsal before crisis. A supplier you cannot leave owns you as much as you own it.",
    ],
    sections: [
      {
        title: {
          ar: "جرد موردي متجر نور ودرجاتهم بسؤالين",
          en: "Noor Store supplier inventory and tiers by two questions",
        },
        paragraphs: {
          ar: [
            "لكل مورد سطر: خدمة، بياناتنا عنده ودرجة تصنيفها، اعتمادنا التشغيلي، درجة حرج أو مهم أو منخفض، مالك علاقة عندنا، عقد وDPA وتاريخ انتهاء أدلة، وبديل محتمل. بوابة دفع حرجة، استضافة حرجة، شحن مهم يمس عناوين، نشرة مهمة تمس بريدًا، محاسبة مهمة تمس مالية، قرطاسية منخفضة. الجرد يكشف موردين منسيين باشتراكات بطاقة شركة وخدمات ظل من درس الأصول.",
            "مورد فرعي (Subprocessor) عند موردك يمس بياناتك أيضًا: منصة بريد تستخدم استضافة سحابية؛ اسأل قائمة موردين فرعيين وإشعار تغييرهم.",
          ],
          en: [
            "Each supplier row: service, our data there and its classification, operational dependency, critical/important/low tier, our relationship owner, contract/DPA and evidence expiry, possible alternative. Payment gateway critical, hosting critical, shipping important touching addresses, newsletter important touching email, accounting important touching finance, stationery low. Inventory exposes forgotten suppliers via company-card subscriptions and shadow services from the assets lesson.",
            "Your supplier's subprocessor also touches your data: an email platform using cloud hosting; ask for the subprocessor list and change notification.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# جرد موردي متجر نور مصنفًا بدرجة حساسية واعتماد\nsupplier,service,our_data,tier,owner,evidence_expiry,alternative\nPayment gateway,Card payments,Tokens + order refs,Critical,Finance Manager,2027-06-30,Second gateway evaluated\nHosting,Store website,Customer database,Critical,IT Manager,2027-03-31,Backup host tested\nShipping,Delivery,Names addresses phones,Important,Operations Manager,2027-01-31,Regional courier B",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة الجرد والدرجة. (3) بوابة دفع حرجة ببديل مقيّم. (4) استضافة حرجة ببديل مختبر. (5) شحن مهم ببيانات عناوين وبديل معروف؛ أكمل بقية مورديك بنفس الأسئلة.",
            en: "Line by line: (1) comment. (2) inventory and tier columns. (3) critical payment gateway with evaluated alternative. (4) critical hosting with tested alternative. (5) important shipping with address data and known alternative; complete your suppliers with the same questions.",
          },
          expectedOutput: "3 suppliers tiered; critical ones have alternatives",
        },
      },
      {
        title: {
          ar: "تقييم وعقد: أدلة وبنود لا وعود تسويقية",
          en: "Assessment and contract: evidence and clauses, not marketing promises",
        },
        paragraphs: {
          ar: [
            "أسئلة تقييم مركزة لمورد حرج: هل MFA إلزامي لموظفيكم وحسابنا؟ تشفير نقل وتخزين؟ نسخ واستعادة مختبرة؟ إشعار حادث خلال كم ساعة تعاقديًا؟ من موردوكم الفرعيون؟ أحدث تقرير SOC 2 أو شهادة ISO بنطاق يشمل خدمتنا؟ كيف نحذف بياناتنا ونصدّرها عند خروج؟ اطلب دليلًا لكل إجابة مهمة ووثّق فجوات بخطة أو قبول خطر بمالك. مورد يرفض أي دليل وأي بند إشعار حادث لمورد حرج قرار شراء بحد ذاته: ابحث بديلًا أو اقبل خطرًا موثقًا بأعلى مستوى.",
            "بنود عقد دنيا لمورد مهم فأعلى: سرية، DPA، إشعار حادث بمدة، ضوابط متفق عليها، أدلة دورية، حذف أو إعادة بيانات، مساعدة خروج. عقد بلا بنود أمنية وعد شفهي يتبخر عند حادث.",
          ],
          en: [
            "Focused assessment questions for a critical supplier: is MFA mandatory for your staff and our account? Encryption in transit and at rest? Tested backup and restore? Contractual incident notification within how many hours? Who are your subprocessors? Latest SOC 2 or ISO certificate with scope covering our service? How do we delete and export our data on exit? Request evidence per important answer and document gaps with a plan or owner-accepted risk. A critical supplier refusing all evidence and any incident-notification clause is itself a purchase decision: find an alternative or accept risk documented at the highest level.",
            "Minimum contract clauses for important-and-above suppliers: confidentiality, DPA, timed incident notification, agreed controls, periodic evidence, data deletion or return, exit assistance. A contract without security clauses is a verbal promise evaporating at an incident.",
          ],
        },
        table: {
          title: {
            ar: "قرار: عمق تقييم هذا المورد؟",
            en: "Decision: assessment depth for this supplier?",
          },
          headers: {
            ar: ["المورد", "الدرجة", "تقييم متناسب"],
            en: ["Supplier", "Tier", "Proportionate assessment"],
          },
          rows: [
            {
              cellsAr: [
                "بوابة دفع تمس معاملات ورموزًا",
                "حرج Critical",
                "SOC 2/PCI أدلة وبنود إشعار وخروج وبديل",
              ],
              cellsEn: [
                "Payment gateway touching transactions and tokens",
                "Critical",
                "SOC 2/PCI evidence, notification/exit clauses, alternative",
              ],
            },
            {
              cellsAr: [
                "شركة شحن تمس أسماء وعناوين",
                "مهم Important",
                "DPA وأسئلة أمن مركزة ومراجعة سنوية",
              ],
              cellsEn: [
                "Shipping touching names and addresses",
                "Important",
                "DPA, focused security questions, yearly review",
              ],
            },
            {
              cellsAr: [
                "مزود قرطاسية مكتبية بلا بيانات",
                "منخفض Low",
                "فحص تجاري أساسي فقط",
              ],
              cellsEn: [
                "Office stationery vendor, no data",
                "Low",
                "Basic commercial check only",
              ],
            },
            {
              cellsAr: [
                "وكالة تسويق تصل لحسابات تواصل رسمية",
                "مهم/حرج بحسب صلاحية",
                "MFA وأقل صلاحية وإلغاء وصول عند انتهاء",
              ],
              cellsEn: [
                "Marketing agency accessing official social accounts",
                "Important/critical by access",
                "MFA, least privilege, access revocation at end",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شعار شهادة على موقع مورد ليس دليلًا",
            en: "Warning: a certificate logo on a supplier website is not evidence",
          },
          body: {
            ar: "تحقق من شهادة أو تقرير فعلي: جهة إصدار ونطاق يشمل خدمتنا وفترة حديثة واستثناءات. شعار منسوخ أو نطاق منتج آخر لا يثبت شيئًا عن خدمتك.",
            en: "Verify an actual certificate or report: issuer, scope covering our service, recent period, exceptions. A copied logo or another product's scope proves nothing about your service.",
          },
        },
      },
      {
        title: {
          ar: "مراقبة وخروج: علاقة حية لا توقيع وينتهي",
          en: "Monitoring and exit: a living relationship, not sign-and-forget",
        },
        paragraphs: {
          ar: [
            "مراقبة بحسب درجة: حرج مراجعة أدلة سنوية وتنبيه انتهاء شهادة ومتابعة حوادث معلنة وأداء توقف، ومهم مراجعة سنوية خفيفة، ومنخفض عند تجديد فقط. سجل موردين بتنبيهات انتهاء عقد وأدلة قبل ستين يومًا. حادث عند مورد حرج يفعّل خطة استجابتك: ما بياناتنا المتأثرة؟ هل نوقف تكاملًا؟ هل نشعر عملاء بمشورة قانونية؟ هل ننتقل لبديل؟",
            "تمرين خروج سنوي لمورد حرج واحد: صدّر بياناتنا فعلًا واختبر قراءتها، وراجع نقل رموز أو إعدادات، ووثّق زمن انتقال تقديري. خروج لم يُختبر نظرية تنكسر في أزمة.",
          ],
          en: [
            "Monitoring by tier: critical gets yearly evidence review, certificate-expiry alerts, announced-incident and outage-performance tracking; important a light yearly review; low at renewal only. A supplier register with contract and evidence expiry alerts sixty days ahead. A critical supplier incident activates your response plan: what of our data is affected? Do we pause integration? Notify customers with legal advice? Move to alternative?",
            "Yearly exit rehearsal for one critical supplier: actually export our data and test reading it, review token or settings portability, document estimated transition time. An untested exit is a theory breaking in crisis.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تنبيهات انتهاء أدلة موردي متجر نور الحرجة والمهمة\nsuppliers = [\n    ('Payment gateway', 'Critical', 45),  # أيام حتى انتهاء دليل الامتثال\n    ('Hosting', 'Critical', 120),\n    ('Shipping', 'Important', 20),\n]\nfor name, tier, days in suppliers:\n    flag = 'RENEW EVIDENCE NOW' if days <= 60 else 'ok'\n    print(f'{name} [{tier}] evidence expires in {days}d -> {flag}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-6) موردون بدرجة وأيام انتهاء دليل. (7) حلقة فحص. (8) تنبيه عند ستين يومًا أو أقل. (9) طباعة حالة؛ بوابة وشحن يحتاجان تجديد أدلة الآن لا بعد انتهائها.",
            en: "Line by line: (1) comment. (2-6) suppliers with tier and evidence-expiry days. (7) check loop. (8) alert at sixty days or less. (9) print status; gateway and shipping need evidence renewal now, not after expiry.",
          },
          expectedOutput:
            "Payment gateway [Critical] evidence expires in 45d -> RENEW EVIDENCE NOW\nHosting [Critical] evidence expires in 120d -> ok\nShipping [Important] evidence expires in 20d -> RENEW EVIDENCE NOW",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: استبيان طويل بلا أدلة يسمى تقييمًا",
          en: "Mistake: a long questionnaire without evidence called assessment",
        },
        body: {
          ar: "إجابات تسويقية بلا تقرير أو شهادة أو اختبار مسرح. أسئلة مركزة ودليل لكل إجابة مهمة بحسب درجة.",
          en: "Marketing answers without report, certificate, or test are theater. Focused questions and evidence per important answer, by tier.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مورد حرج وحيد بلا بديل ولا خطة خروج",
          en: "Mistake: sole critical supplier with no alternative or exit plan",
        },
        body: {
          ar: "توقف أو اختراق أو إفلاس مورد وحيد يوقف بيعك. بديل معروف وبيانات قابلة تصدير وتمرين انتقال.",
          en: "A sole supplier's outage, breach, or bankruptcy stops your sales. Known alternative, exportable data, transition rehearsal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم عند توقيع فقط ثم نسيان سنوات",
          en: "Mistake: assessment at signing only, then years of forgetting",
        },
        body: {
          ar: "شهادات تنتهي وملكية تتغير وحوادث تقع. مراقبة دورية بدرجة وتنبيهات انتهاء أدلة وعقود.",
          en: "Certificates expire, ownership changes, incidents happen. Tiered periodic monitoring with evidence and contract expiry alerts.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جرد وتصنيف موردي متجر نور كاملًا",
          en: "Exercise: full Noor Store supplier inventory and tiering",
        },
        prompt: {
          ar: "اكتب جرد ثمانية موردين ببيانات واعتماد ودرجة ومالك وأدلة وانتهائها وبديل، وبرر درجة مورد حدودي واحد بين مهم وحرج.",
          en: "Write an eight-supplier inventory with data, dependency, tier, owner, evidence and expiry, alternative; justify one borderline tier between important and critical.",
        },
        requirements: {
          ar: [
            "ثمانية موردين متنوعين بدرجات مبررة.",
            "بديل أو خطة خروج لكل حرج.",
            "تبرير مكتوب لحالة حدودية.",
          ],
          en: [
            "Eight varied suppliers with justified tiers.",
            "Alternative or exit plan per critical.",
            "Written justification for a borderline case.",
          ],
        },
        hint: {
          ar: "سؤالا الدرجة: ما بياناتنا عنده؟ ماذا إن توقف أو اختُرق؟",
          en: "Tier questions: what of our data there? What if they stop or are breached?",
        },
        solution: {
          language: "csv",
          code: "supplier,service,our_data,tier,owner,evidence_expiry,alternative\nEmail newsletter,Marketing mail,Customer emails,Important,Marketing Lead,2027-05-31,Export list; second platform\nCloud accounting,Books,Financial records,Important,Finance Manager,2027-04-30,Export open format monthly",
          explanation: {
            ar: "موردان مهمّان ببدائل تصدير؛ أكمل ستة آخرين وبرر الحدودي.",
            en: "Two important suppliers with export alternatives; complete six more and justify the borderline.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بنود عقد أمنية لمورد حرج",
          en: "Exercise: security contract clauses for a critical supplier",
        },
        prompt: {
          ar: "صغ بنودًا قصيرة لمورد حرج: سرية وDPA وإشعار حادث بمدة وضوابط وأدلة دورية وموردون فرعيون وحذف بيانات ومساعدة خروج، بلغة واضحة قابلة تفاوض.",
          en: "Draft short clauses for a critical supplier: confidentiality, DPA, timed incident notification, controls, periodic evidence, subprocessors, data deletion, exit assistance — clear negotiable language.",
        },
        requirements: {
          ar: [
            "ثمانية بنود تغطي دورة العلاقة والخروج.",
            "مدة إشعار حادث صريحة لا «فورًا» غامضة فقط.",
            "حذف أو إعادة بيانات عند انتهاء موثقة.",
          ],
          en: [
            "Eight clauses covering relationship lifecycle and exit.",
            "Explicit incident-notification period, not vague 'immediately' only.",
            "Documented data deletion or return at end.",
          ],
        },
        hint: {
          ar: "بند بلا مدة أو دليل أو عاقبة وعد لا التزام قابل فحص.",
          en: "A clause without period, evidence, or consequence is a promise, not a checkable obligation.",
        },
        solution: {
          language: "markdown",
          code: "Incident notice: supplier notifies us within 48 hours of confirming an incident affecting our data, with updates daily.\nExit: export our data in open format within 15 days; delete remaining copies and certify deletion in writing.",
          explanation: {
            ar: "بندان بمدة ودليل مكتوب؛ أكمل ستة بنود أخرى بنفس الوضوح.",
            en: "Two clauses with period and written evidence; complete six more with the same clarity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موردك باب خلفي محتمل: بيانات عنده واعتماد عليه يحددان درجته.",
      "تقييم متناسب بأدلة لا استبيان مسرحي، وشعار ليس دليلًا.",
      "عقد ببنود إشعار وDPA وأدلة وحذف وخروج يحول وعودًا لالتزامات.",
      "مراقبة دورية وخطة خروج مختبرة لمورد حرج قبل أزمة تحتاجها.",
    ],
    takeawaysEn: [
      "Your supplier is a potential back door: data held and dependency set its tier.",
      "Proportionate assessment with evidence, not questionnaire theater; a logo is not evidence.",
      "Contract clauses on notification, DPA, evidence, deletion, exit turn promises into obligations.",
      "Periodic monitoring and a tested exit plan for critical suppliers before crisis needs it.",
    ],
    glossary: [
      {
        term: "Third-party risk",
        termAr: "مخاطر الطرف الثالث",
        definition: {
          ar: "خطر يصلك عبر مورد أو شريك يمس بياناتك أو تشغيلك توقفًا أو اختراقًا.",
          en: "Risk reaching you via a supplier or partner touching your data or operations, by outage or breach.",
        },
      },
      {
        term: "Supplier tiering",
        termAr: "تصنيف درجات الموردين",
        definition: {
          ar: "حرج ومهم ومنخفض بحسب حساسية بيانات واعتماد تشغيلي لتحديد عمق رقابة.",
          en: "Critical, important, low by data sensitivity and operational dependency, setting oversight depth.",
        },
      },
      {
        term: "Subprocessor",
        termAr: "المورد الفرعي",
        definition: {
          ar: "جهة يستخدمها موردك وتعالج بياناتك نيابة عنه وتحتاج إشعارًا وقيودًا تعاقدية.",
          en: "An entity your supplier uses processing your data for it, needing notification and contractual limits.",
        },
      },
      {
        term: "Exit plan",
        termAr: "خطة الخروج",
        definition: {
          ar: "بديل وتصدير بيانات وانتقال مختبر لمورد حرج قبل أزمة توقف أو اختراق.",
          en: "Alternative, data export, and tested transition for a critical supplier before outage or breach crisis.",
        },
      },
      {
        term: "DPA",
        termAr: "اتفاقية معالجة البيانات",
        definition: {
          ar: "عقد خصوصية يلزم معالجًا بتعليمات وأمن وإشعار تسرب وحذف أو إعادة بيانات.",
          en: "Privacy contract binding a processor to instructions, security, breach notice, data deletion or return.",
        },
      },
    ],
    code: "# موردون متجر نور\nprint('tier by data + dependency; evidence, contract, exit')",
    quiz: [
      {
        questionAr: "ما سؤالا تصنيف درجة مورد أساسيان؟",
        questionEn: "What are the two core supplier-tiering questions?",
        optionsAr: [
          "ما بياناتنا عنده؟ وماذا إن توقف أو اختُرق؟",
          "حجم شركة المورد وعدد موظفيها العالمي",
          "لون شعاره وعدد متابعيه على التواصل",
          "سعر عقده السنوي مقارنة بمنافسيه فقط، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
        ],
        optionsEn: [
          "What of our data do they hold? What if they stop or are breached?",
          "Supplier company size and global headcount",
          "Logo color and social-media follower count",
          "Annual contract price versus competitors only, because the general appearance seems reassuring enough and needs no further verification",
        ],
        answer: 0,
        explanationAr:
          "حساسية بيانات واعتماد تشغيلي يحددان حرجًا أو مهمًا أو منخفضًا.",
        explanationEn:
          "Data sensitivity and operational dependency set critical, important, or low.",
      },
      {
        questionAr: "مورد حرج يرفض أي دليل وأي بند إشعار حادث. التعامل؟",
        questionEn:
          "A critical supplier refuses all evidence and any incident-notification clause. Handling?",
        optionsAr: [
          "توقيع فورًا لأن منتجه ممتاز تسويقيًا، مع تأجيل أي إجراء آخر متعلق بالموضوع إلى أجل غير مسمى تمامًا",
          "بديل آخر أو قبول خطر موثق بأعلى مستوى يتحمل أثره",
          "استبيان أطول حتى يقتنع المورد أخيرًا",
          "إخفاء المورد من سجل الموردين الرسمي",
        ],
        optionsEn: [
          "Sign immediately because its product markets excellently, while postponing any other related action indefinitely and without a defined owner",
          "Another alternative, or documented risk acceptance at the highest bearing level",
          "A longer questionnaire until the supplier finally agrees",
          "Hide the supplier from the official register",
        ],
        answer: 1,
        explanationAr:
          "رفض أدلة وبنود لمورد حرج قرار شراء بذاته لا تفصيل إداري.",
        explanationEn:
          "Refusing evidence and clauses for a critical supplier is itself a purchase decision, not admin detail.",
      },
      {
        questionAr: "شعار ISO على موقع مورد بلا شهادة متاحة. قيمته كدليل؟",
        questionEn:
          "An ISO logo on a supplier website with no certificate available. Evidence value?",
        optionsAr: [
          "دليل كامل يكفي لأي مورد حرج دائمًا، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
          "يعفي المورد من بنود عقد أمنية كلها",
          "لا قيمة إثبات حتى نتحقق شهادة بنطاق وفترة وجهة إصدار",
          "يثبت امتثال PCI وSOC 2 معًا تلقائيًا",
        ],
        optionsEn: [
          "Complete evidence sufficing for any critical supplier always, relying on that alone without any further review or additional supporting evidence",
          "Exempts the supplier from all security contract clauses",
          "No proof value until verifying certificate scope, period, issuer",
          "Automatically proves PCI and SOC 2 compliance together",
        ],
        answer: 2,
        explanationAr:
          "شعار منسوخ أو نطاق آخر لا يثبت خدمتك؛ تحقق وثيقة فعلية.",
        explanationEn:
          "A copied logo or other scope proves nothing about your service; verify the actual document.",
      },
      {
        questionAr: "مورد دفع وحيد بلا بديل وبيانات غير قابلة تصدير. الخطر؟",
        questionEn:
          "Sole payment supplier, no alternative, data not exportable. The risk?",
        optionsAr: [
          "لا خطر ما دام المورد يعمل اليوم جيدًا",
          "خطر تسويقي فقط يخص سمعة المورد نفسه",
          "ميزة تفاوضية لنا لأن العلاقة طويلة جدًا",
          "احتجاز تشغيلي: توقفه أو مغادرته توقف بيعك بلا انتقال مختبر",
        ],
        optionsEn: [
          "No risk while the supplier works well today",
          "Marketing risk only concerning the supplier's own reputation",
          "A negotiation advantage for us because the relationship is long",
          "Operational lock-in: its outage or exit stops your sales with no tested transition",
        ],
        answer: 3,
        explanationAr: "خطة خروج وبديل وتصدير مختبر قبل أزمة لا بعدها.",
        explanationEn:
          "Exit plan, alternative, and tested export before crisis, not after.",
      },
    ],
  },
];
