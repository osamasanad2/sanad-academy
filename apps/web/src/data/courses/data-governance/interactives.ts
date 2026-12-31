import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Data Governance lessons (lifecycle, catalog, classification, access flow, breach response, data contract, capstone program). */
export const dataGovernanceLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "data-governance/why-governance-data-lifecycle": {
    title: {
      ar: "محاكاة: دورة حياة البيانات (Data Lifecycle Simulation)",
      en: "Simulation: the data lifecycle",
    },
    intro: {
      ar: "تتبّع طلب عميلة في متجر نور من الجمع إلى الحذف، ولاحظ سؤال الحوكمة الحاكم في كل مرحلة ومن يملك قرارها.",
      en: "Follow a customer order at Noor Store from collection to deletion, noticing the governing question and decision owner at each stage.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الجمع (Collect)",
          en: "Collect",
        },
        role: {
          ar: "غرض واضح وأقل بيانات",
          en: "Clear purpose, minimum data",
        },
        detail: {
          ar: "تسجّل العميلة بريدها وعنوانها لتنفيذ طلب؛ لا نطلب تاريخ ميلاد لا يحتاجه شحن مصباح.",
          en: "Customer registers email and address to fulfil an order; no birthdate needed to ship a lamp.",
        },
        examples: ["email", "address", "purpose"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "التخزين (Store)",
          en: "Store",
        },
        role: {
          ar: "تشفير وصلاحيات ضيقة",
          en: "Encryption, narrow permissions",
        },
        detail: {
          ar: "يُحفظ الطلب مشفرًا في قاعدة البيانات، ويراه الشحن والدعم بنطاق عملهما فقط.",
          en: "Order stored encrypted; shipping and support see it only within their work scope.",
        },
        examples: ["encrypted", "RBAC", "backup"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "الاستخدام (Use)",
          en: "Use",
        },
        role: {
          ar: "من يرى ماذا ولماذا",
          en: "Who sees what and why",
        },
        detail: {
          ar: "الشحن يرى العنوان، التسويق يرى مبيعات مجمعة بلا أسماء، والمالية ترى المبالغ.",
          en: "Shipping sees address, marketing sees aggregated sales without names, finance sees amounts.",
        },
        examples: ["shipping", "marketing", "finance"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "المشاركة (Share)",
          en: "Share",
        },
        role: {
          ar: "معالج بعقد وغرض",
          en: "Processor under contract",
        },
        detail: {
          ar: "تستلم شركة الشحن عنوان طلب محدد بعقد معالجة، لا قاعدة العملاء كاملة.",
          en: "Carrier receives one order's address under a processing contract, not the full customer database.",
        },
        examples: ["carrier", "DPA", "minimum"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "الأرشفة (Archive)",
          en: "Archive",
        },
        role: {
          ar: "أرخص وأضيق وصولًا",
          en: "Cheaper, narrower access",
        },
        detail: {
          ar: "بعد سنتين ينتقل الطلب لأرشيف بارد بوصول ضيق ومدة نهاية محددة.",
          en: "After two years the order moves to cold archive with narrow access and a defined end date.",
        },
        examples: ["cold", "restricted", "expiry"],
        hue: 130,
      },
      {
        id: "node-6",
        label: {
          ar: "الحذف (Delete)",
          en: "Delete",
        },
        role: {
          ar: "كل النسخ، موثقًا",
          en: "All copies, documented",
        },
        detail: {
          ar: "عند انتهاء الاحتفاظ تُحذف الهوية وتُجهَّل الفاتورة، ويُسجل الحذف دون حفظ المحتوى.",
          en: "At retention end identity is deleted, invoice anonymized, deletion logged without storing content.",
        },
        examples: ["erasure", "anonymize", "log"],
        hue: 100,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الجمع (Collect)",
          en: "1 · Collect",
        },
        body: {
          ar: "تسجّل العميلة بريدها وعنوانها لتنفيذ طلب؛ لا نطلب تاريخ ميلاد لا يحتاجه شحن مصباح.",
          en: "Customer registers email and address to fulfil an order; no birthdate needed to ship a lamp.",
        },
        nodeIndex: 0,
        payload: "collect: email+address",
      },
      {
        title: {
          ar: "2 · التخزين (Store)",
          en: "2 · Store",
        },
        body: {
          ar: "يُحفظ الطلب مشفرًا في قاعدة البيانات، ويراه الشحن والدعم بنطاق عملهما فقط.",
          en: "Order stored encrypted; shipping and support see it only within their work scope.",
        },
        nodeIndex: 1,
        payload: "store: encrypted",
      },
      {
        title: {
          ar: "3 · الاستخدام (Use)",
          en: "3 · Use",
        },
        body: {
          ar: "الشحن يرى العنوان، التسويق يرى مبيعات مجمعة بلا أسماء، والمالية ترى المبالغ.",
          en: "Shipping sees address, marketing sees aggregated sales without names, finance sees amounts.",
        },
        nodeIndex: 2,
        payload: "use: role-scoped",
      },
      {
        title: {
          ar: "4 · المشاركة (Share)",
          en: "4 · Share",
        },
        body: {
          ar: "تستلم شركة الشحن عنوان طلب محدد بعقد معالجة، لا قاعدة العملاء كاملة.",
          en: "Carrier receives one order's address under a processing contract, not the full customer database.",
        },
        nodeIndex: 3,
        payload: "share: carrier DPA",
      },
      {
        title: {
          ar: "5 · الأرشفة (Archive)",
          en: "5 · Archive",
        },
        body: {
          ar: "بعد سنتين ينتقل الطلب لأرشيف بارد بوصول ضيق ومدة نهاية محددة.",
          en: "After two years the order moves to cold archive with narrow access and a defined end date.",
        },
        nodeIndex: 4,
        payload: "archive: cold 2y",
      },
      {
        title: {
          ar: "6 · الحذف (Delete)",
          en: "6 · Delete",
        },
        body: {
          ar: "عند انتهاء الاحتفاظ تُحذف الهوية وتُجهَّل الفاتورة، ويُسجل الحذف دون حفظ المحتوى.",
          en: "At retention end identity is deleted, invoice anonymized, deletion logged without storing content.",
        },
        nodeIndex: 5,
        payload: "delete: logged",
      },
    ],
  },
  "data-governance/data-inventory-catalog-datahub-openmetadata": {
    title: {
      ar: "محاكاة: من جرد إلى كتالوج حي (Catalog Simulation)",
      en: "Simulation: inventory to living catalog",
    },
    intro: {
      ar: "شاهد أصول متجر نور تُكتشف آليًا ثم تُثرى بشريًا بمالك وحساسية وتعريف حتى تصبح كتالوجًا يبحث فيه الفريق يوميًا.",
      en: "Watch Noor Store assets discovered automatically then enriched humanly with owner, sensitivity, and definition into a daily-searched catalog.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "اكتشاف آلي (Discover)",
          en: "Discover",
        },
        role: {
          ar: "موصّلات تجلب الهيكل",
          en: "Connectors fetch structure",
        },
        detail: {
          ar: "موصّل يقرأ قواعد البيانات ويجلب أسماء الجداول والأعمدة آلافًا في ساعات.",
          en: "A connector reads databases and fetches thousands of table and column names in hours.",
        },
        examples: ["connector", "tables", "columns"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "فرز بشري (Triage)",
          en: "Triage",
        },
        role: {
          ar: "مالك وحساسية وغرض",
          en: "Owner, sensitivity, purpose",
        },
        detail: {
          ar: "المشرف يراجع أهم الأصول: مالك ووصف بجملة ودرجة تصنيف وقرار إبقاء أو حذف.",
          en: "Steward reviews key assets: owner, one-sentence description, classification, keep-or-delete.",
        },
        examples: ["owner", "sensitivity", "purpose"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "بيانات ظل (Shadow)",
          en: "Shadow data",
        },
        role: {
          ar: "ملفات بلا مالك",
          en: "Ownerless files",
        },
        detail: {
          ar: "يظهر ملف Excel تسويقي على جهاز شخصي بلا مالك؛ يُسند أو يُحذف فورًا.",
          en: "A marketing Excel file on a personal laptop appears ownerless; assign or delete immediately.",
        },
        examples: ["xlsx", "no owner", "risk"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "بحث يومي (Search)",
          en: "Search",
        },
        role: {
          ar: "تعريف معتمد واحد",
          en: "One approved definition",
        },
        detail: {
          ar: "محللة تبحث «إيراد» فتجد الجدول المعتمد وتعريفه ومالكه وآخر تحديث.",
          en: "Analyst searches 'revenue' and finds approved table, definition, owner, last update.",
        },
        examples: ["revenue", "definition", "owner"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "بوابة عمل (Gateway)",
          en: "Gateway",
        },
        role: {
          ar: "طلب وصول وجودة",
          en: "Access and quality",
        },
        detail: {
          ar: "طلبات الوصول واختبارات الجودة ومؤشرات التغطية تعيش في الكتالوج نفسه.",
          en: "Access requests, quality tests, and coverage metrics live in the catalog itself.",
        },
        examples: ["access", "tests", "coverage"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اكتشاف آلي (Discover)",
          en: "1 · Discover",
        },
        body: {
          ar: "موصّل يقرأ قواعد البيانات ويجلب أسماء الجداول والأعمدة آلافًا في ساعات.",
          en: "A connector reads databases and fetches thousands of table and column names in hours.",
        },
        nodeIndex: 0,
        payload: "discover: 8000 tables",
      },
      {
        title: {
          ar: "2 · فرز بشري (Triage)",
          en: "2 · Triage",
        },
        body: {
          ar: "المشرف يراجع أهم الأصول: مالك ووصف بجملة ودرجة تصنيف وقرار إبقاء أو حذف.",
          en: "Steward reviews key assets: owner, one-sentence description, classification, keep-or-delete.",
        },
        nodeIndex: 1,
        payload: "triage: top 20",
      },
      {
        title: {
          ar: "3 · بيانات ظل (Shadow)",
          en: "3 · Shadow data",
        },
        body: {
          ar: "يظهر ملف Excel تسويقي على جهاز شخصي بلا مالك؛ يُسند أو يُحذف فورًا.",
          en: "A marketing Excel file on a personal laptop appears ownerless; assign or delete immediately.",
        },
        nodeIndex: 2,
        payload: "shadow: xlsx found",
      },
      {
        title: {
          ar: "4 · بحث يومي (Search)",
          en: "4 · Search",
        },
        body: {
          ar: "محللة تبحث «إيراد» فتجد الجدول المعتمد وتعريفه ومالكه وآخر تحديث.",
          en: "Analyst searches 'revenue' and finds approved table, definition, owner, last update.",
        },
        nodeIndex: 3,
        payload: "search: revenue",
      },
      {
        title: {
          ar: "5 · بوابة عمل (Gateway)",
          en: "5 · Gateway",
        },
        body: {
          ar: "طلبات الوصول واختبارات الجودة ومؤشرات التغطية تعيش في الكتالوج نفسه.",
          en: "Access requests, quality tests, and coverage metrics live in the catalog itself.",
        },
        nodeIndex: 4,
        payload: "gateway: daily use",
      },
    ],
  },
  "data-governance/classification-labeling-pii-detection": {
    title: {
      ar: "محاكاة: تصنيف ووسم وكشف PII (Classification Simulation)",
      en: "Simulation: classification and PII detection",
    },
    intro: {
      ar: "صنّف أعمدة متجر نور على سلم الخطر، وشاهد كاشفًا آليًا يجد بريدًا وهاتفًا في ملاحظة دعم ثم مراجعة بشرية تحسم حدوده.",
      en: "Classify Noor Store columns on the risk ladder and watch an automated detector find email and phone in a support note, then human review settle its limits.",
    },
    layout: "stack",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "عام (Public)",
          en: "Public",
        },
        role: {
          ar: "أسعار منشورة",
          en: "Published prices",
        },
        detail: {
          ar: "جدول المنتجات والأسعار المنشورة: نشر حر بلا قيود.",
          en: "Products and published prices: free publication, no restrictions.",
        },
        examples: ["products", "prices"],
        hue: 130,
      },
      {
        id: "node-2",
        label: {
          ar: "داخلي (Internal)",
          en: "Internal",
        },
        role: {
          ar: "مبيعات مجمعة",
          en: "Aggregated sales",
        },
        detail: {
          ar: "تقارير مبيعات بلا أسماء: موظفون فقط ولا نشر خارجي.",
          en: "Sales reports without names: staff only, no external publication.",
        },
        examples: ["aggregated", "staff"],
        hue: 190,
      },
      {
        id: "node-3",
        label: {
          ar: "سري (Confidential)",
          en: "Confidential",
        },
        role: {
          ar: "أسماء وعناوين وهواتف",
          en: "Names, addresses, phones",
        },
        detail: {
          ar: "بيانات عملاء بصلاحيات ضيقة وتشفير وتسجيل وصول وإخفاء عند العرض.",
          en: "Customer data with narrow permissions, encryption, access logging, masked display.",
        },
        examples: ["PII", "masking", "logging"],
        hue: 265,
      },
      {
        id: "node-4",
        label: {
          ar: "مقيّد (Restricted)",
          en: "Restricted",
        },
        role: {
          ar: "بطاقات وكلمات مرور",
          en: "Cards and passwords",
        },
        detail: {
          ar: "أرقام بطاقات عند مزود دفع متخصص، لا تُخزن عند متجر نور أصلًا.",
          en: "Card numbers at a specialist payment provider, never stored at Noor Store.",
        },
        examples: ["token", "vault", "no storage"],
        hue: 0,
      },
      {
        id: "node-5",
        label: {
          ar: "كشف ومراجعة (Detect)",
          en: "Detect and review",
        },
        role: {
          ar: "آلي يقترح وبشري يحسم",
          en: "Automation proposes, human decides",
        },
        detail: {
          ar: "كاشف Regex يجد بريدًا وهاتفًا في ملاحظة دعم، وبشري يراجع عينات ويضبط القواعد.",
          en: "Regex detector finds email and phone in a support note; human reviews samples and tunes rules.",
        },
        examples: ["regex", "precision", "recall"],
        hue: 215,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عام (Public)",
          en: "1 · Public",
        },
        body: {
          ar: "جدول المنتجات والأسعار المنشورة: نشر حر بلا قيود.",
          en: "Products and published prices: free publication, no restrictions.",
        },
        nodeIndex: 0,
        payload: "public: prices",
      },
      {
        title: {
          ar: "2 · داخلي (Internal)",
          en: "2 · Internal",
        },
        body: {
          ar: "تقارير مبيعات بلا أسماء: موظفون فقط ولا نشر خارجي.",
          en: "Sales reports without names: staff only, no external publication.",
        },
        nodeIndex: 1,
        payload: "internal: aggregates",
      },
      {
        title: {
          ar: "3 · سري (Confidential)",
          en: "3 · Confidential",
        },
        body: {
          ar: "بيانات عملاء بصلاحيات ضيقة وتشفير وتسجيل وصول وإخفاء عند العرض.",
          en: "Customer data with narrow permissions, encryption, access logging, masked display.",
        },
        nodeIndex: 2,
        payload: "confidential: PII",
      },
      {
        title: {
          ar: "4 · مقيّد (Restricted)",
          en: "4 · Restricted",
        },
        body: {
          ar: "أرقام بطاقات عند مزود دفع متخصص، لا تُخزن عند متجر نور أصلًا.",
          en: "Card numbers at a specialist payment provider, never stored at Noor Store.",
        },
        nodeIndex: 3,
        payload: "restricted: cards",
      },
      {
        title: {
          ar: "5 · كشف ومراجعة (Detect)",
          en: "5 · Detect and review",
        },
        body: {
          ar: "كاشف Regex يجد بريدًا وهاتفًا في ملاحظة دعم، وبشري يراجع عينات ويضبط القواعد.",
          en: "Regex detector finds email and phone in a support note; human reviews samples and tunes rules.",
        },
        nodeIndex: 4,
        payload: "detect: regex+review",
      },
    ],
  },
  "data-governance/access-control-rbac-abac-least-privilege": {
    title: {
      ar: "محاكاة: تدفق طلب وصول (Access Request Flow)",
      en: "Simulation: access request flow",
    },
    intro: {
      ar: "تتبّع طلب محللة لبيانات شحن من صياغة محددة إلى تحقق مشرف وموافقة مالك وتنفيذ ضيق وانتهاء ومراجعة دورية.",
      en: "Follow an analyst's shipping-data request from specific wording to steward check, owner approval, narrow grant, expiry, and periodic review.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "طلب محدد (Request)",
          en: "Request",
        },
        role: {
          ar: "أصل وحقول وغرض ومدة",
          en: "Asset, fields, purpose, duration",
        },
        detail: {
          ar: "«مدن طلبات مجمعة لتحليل شحن، شهرًا» طلب قابل للموافقة، لا «كل البيانات».",
          en: "'Aggregated order cities for shipping analysis, one month' is approvable, not 'all data'.",
        },
        examples: ["cities", "1 month", "purpose"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تحقق مشرف (Check)",
          en: "Steward check",
        },
        role: {
          ar: "بديل أقل حساسية؟",
          en: "Less-sensitive alternative?",
        },
        detail: {
          ar: "المشرف يؤكد أن المجمع يكفي بلا عناوين، وأن التصنيف والغرض سليمان.",
          en: "Steward confirms aggregates suffice without addresses; classification and purpose sound.",
        },
        examples: ["aggregated", "no addresses"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "موافقة مالك (Approve)",
          en: "Owner approval",
        },
        role: {
          ar: "قرار ومساءلة",
          en: "Decision and accountability",
        },
        detail: {
          ar: "مالك بيانات الطلبات يوافق ويتحمل نتيجة القرار، لا طالب الوصول ولا المنفذ وحده.",
          en: "Orders-data owner approves and bears the outcome, not requester or executor alone.",
        },
        examples: ["owner", "accountable"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تنفيذ ضيق (Grant)",
          en: "Narrow grant",
        },
        role: {
          ar: "أقل امتياز ومسجل",
          en: "Least privilege, logged",
        },
        detail: {
          ar: "الحارس يمنح قراءة جدول مجمع فقط، بلا تصدير، ويسجل المنح والاستخدام.",
          en: "Custodian grants read on aggregated table only, no export, logging grant and use.",
        },
        examples: ["read-only", "no export", "log"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "انتهاء ومراجعة (Expire)",
          en: "Expire and review",
        },
        role: {
          ar: "تلقائي وربع سنوي",
          en: "Automatic and quarterly",
        },
        detail: {
          ar: "ينتهي الوصول بعد شهر تلقائيًا، ومراجعة ربع سنوية تسحب ما لا يلزم.",
          en: "Access expires automatically after a month; quarterly review revokes the unneeded.",
        },
        examples: ["expiry", "review", "revoke"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب محدد (Request)",
          en: "1 · Request",
        },
        body: {
          ar: "«مدن طلبات مجمعة لتحليل شحن، شهرًا» طلب قابل للموافقة، لا «كل البيانات».",
          en: "'Aggregated order cities for shipping analysis, one month' is approvable, not 'all data'.",
        },
        nodeIndex: 0,
        payload: "request: specific",
      },
      {
        title: {
          ar: "2 · تحقق مشرف (Check)",
          en: "2 · Steward check",
        },
        body: {
          ar: "المشرف يؤكد أن المجمع يكفي بلا عناوين، وأن التصنيف والغرض سليمان.",
          en: "Steward confirms aggregates suffice without addresses; classification and purpose sound.",
        },
        nodeIndex: 1,
        payload: "check: aggregated",
      },
      {
        title: {
          ar: "3 · موافقة مالك (Approve)",
          en: "3 · Owner approval",
        },
        body: {
          ar: "مالك بيانات الطلبات يوافق ويتحمل نتيجة القرار، لا طالب الوصول ولا المنفذ وحده.",
          en: "Orders-data owner approves and bears the outcome, not requester or executor alone.",
        },
        nodeIndex: 2,
        payload: "approve: owner",
      },
      {
        title: {
          ar: "4 · تنفيذ ضيق (Grant)",
          en: "4 · Narrow grant",
        },
        body: {
          ar: "الحارس يمنح قراءة جدول مجمع فقط، بلا تصدير، ويسجل المنح والاستخدام.",
          en: "Custodian grants read on aggregated table only, no export, logging grant and use.",
        },
        nodeIndex: 3,
        payload: "grant: narrow",
      },
      {
        title: {
          ar: "5 · انتهاء ومراجعة (Expire)",
          en: "5 · Expire and review",
        },
        body: {
          ar: "ينتهي الوصول بعد شهر تلقائيًا، ومراجعة ربع سنوية تسحب ما لا يلزم.",
          en: "Access expires automatically after a month; quarterly review revokes the unneeded.",
        },
        nodeIndex: 4,
        payload: "expire: 30d",
      },
    ],
  },
  "data-governance/security-controls-dlp-breach-response-unit-project": {
    title: {
      ar: "محاكاة: استجابة لاختراق (Breach Response Simulation)",
      en: "Simulation: breach response",
    },
    intro: {
      ar: "تنبيه تصدير ملف عملاء فجرًا: احتواء وحفظ أدلة وتقييم من السجلات وإبلاغ بمهل متحقق منها وإصلاح جذر موثق.",
      en: "Dawn customer-file export alert: containment, evidence preservation, log-based assessment, verified-deadline notification, documented root fix.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "كشف (Detect)",
          en: "Detect",
        },
        role: {
          ar: "تنبيه تصدير غير معتاد",
          en: "Unusual export alert",
        },
        detail: {
          ar: "سجل تدقيق ينبّه: حساب نائم صدّر 15000 صف الساعة 3 فجرًا لحساب خارجي.",
          en: "Audit log alerts: dormant account exported 15,000 rows at 3 a.m. to an external account.",
        },
        examples: ["15000 rows", "3am", "dormant"],
        hue: 0,
      },
      {
        id: "node-2",
        label: {
          ar: "احتواء (Contain)",
          en: "Contain",
        },
        role: {
          ar: "عزل وإلغاء مفاتيح",
          en: "Isolate, revoke keys",
        },
        detail: {
          ar: "قائد الحادث يعزل الحساب ويلغي جلساته ومفاتيحه ويحفظ الأدلة دون عبث.",
          en: "Incident lead isolates account, revokes sessions and keys, preserves evidence untouched.",
        },
        examples: ["isolate", "revoke", "evidence"],
        hue: 265,
      },
      {
        id: "node-3",
        label: {
          ar: "تقييم (Assess)",
          en: "Assess",
        },
        role: {
          ar: "ماذا ولمن ومتى",
          en: "What, whose, when",
        },
        detail: {
          ar: "من السجلات والجرد: حقول أسماء وبريد لعملاء محددين، بلا بطاقات عند مزود دفع.",
          en: "From logs and inventory: name and email fields for defined customers, no cards at payment provider.",
        },
        examples: ["fields", "customers", "scope"],
        hue: 215,
      },
      {
        id: "node-4",
        label: {
          ar: "إبلاغ (Notify)",
          en: "Notify",
        },
        role: {
          ar: "مهل متحقق منها وصدق",
          en: "Verified deadlines, honesty",
        },
        detail: {
          ar: "إبلاغ جهات وعملاء بمهل قانون منطبق حالي وبمشورة مختص، بما نعرف ولا نعرف ونفعل.",
          en: "Notify authorities and customers on current applicable legal deadlines with specialist advice: known, unknown, actions.",
        },
        examples: ["regulator", "customers", "honest"],
        hue: 190,
      },
      {
        id: "node-5",
        label: {
          ar: "إصلاح ودروس (Fix)",
          en: "Fix and lessons",
        },
        role: {
          ar: "جذر وتمرين موثق",
          en: "Root and documented drill",
        },
        detail: {
          ar: "سحب تصدير واسع ومراجعة صلاحيات وتنبيه أبكر، ودروس تُغلق بمالك وموعد ودليل.",
          en: "Revoke wide export, review permissions, earlier alert; lessons closed with owner, date, evidence.",
        },
        examples: ["root cause", "review", "evidence"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كشف (Detect)",
          en: "1 · Detect",
        },
        body: {
          ar: "سجل تدقيق ينبّه: حساب نائم صدّر 15000 صف الساعة 3 فجرًا لحساب خارجي.",
          en: "Audit log alerts: dormant account exported 15,000 rows at 3 a.m. to an external account.",
        },
        nodeIndex: 0,
        payload: "detect: export alert",
      },
      {
        title: {
          ar: "2 · احتواء (Contain)",
          en: "2 · Contain",
        },
        body: {
          ar: "قائد الحادث يعزل الحساب ويلغي جلساته ومفاتيحه ويحفظ الأدلة دون عبث.",
          en: "Incident lead isolates account, revokes sessions and keys, preserves evidence untouched.",
        },
        nodeIndex: 1,
        payload: "contain: isolate",
      },
      {
        title: {
          ar: "3 · تقييم (Assess)",
          en: "3 · Assess",
        },
        body: {
          ar: "من السجلات والجرد: حقول أسماء وبريد لعملاء محددين، بلا بطاقات عند مزود دفع.",
          en: "From logs and inventory: name and email fields for defined customers, no cards at payment provider.",
        },
        nodeIndex: 2,
        payload: "assess: logs",
      },
      {
        title: {
          ar: "4 · إبلاغ (Notify)",
          en: "4 · Notify",
        },
        body: {
          ar: "إبلاغ جهات وعملاء بمهل قانون منطبق حالي وبمشورة مختص، بما نعرف ولا نعرف ونفعل.",
          en: "Notify authorities and customers on current applicable legal deadlines with specialist advice: known, unknown, actions.",
        },
        nodeIndex: 3,
        payload: "notify: verified",
      },
      {
        title: {
          ar: "5 · إصلاح ودروس (Fix)",
          en: "5 · Fix and lessons",
        },
        body: {
          ar: "سحب تصدير واسع ومراجعة صلاحيات وتنبيه أبكر، ودروس تُغلق بمالك وموعد ودليل.",
          en: "Revoke wide export, review permissions, earlier alert; lessons closed with owner, date, evidence.",
        },
        nodeIndex: 4,
        payload: "fix: root+lessons",
      },
    ],
  },
  "data-governance/data-sharing-contracts-processors": {
    title: {
      ar: "محاكاة: مشاركة بعقد بيانات (Data Contract Simulation)",
      en: "Simulation: sharing under a data contract",
    },
    intro: {
      ar: "جدول مبيعات ينتقل من منتج لمستهلكين بعقد شكل وجودة وحداثة، وتغيير كاسر يُكشف باختبار قبل أن يصل لتقرير مالية.",
      en: "A sales table moves from producer to consumers under shape, quality, and freshness contract; breaking change is caught by test before reaching a finance report.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "منتج (Producer)",
          en: "Producer",
        },
        role: {
          ar: "مالك جدول مبيعات",
          en: "Sales-table owner",
        },
        detail: {
          ar: "فريق بيانات ينشر mart_sales يوميًا قبل 7 صباحًا بمالك مسؤول معلن.",
          en: "Data team publishes mart_sales daily before 7 a.m. with a declared accountable owner.",
        },
        examples: ["mart_sales", "07:00", "owner"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "عقد (Contract)",
          en: "Contract",
        },
        role: {
          ar: "حقول وجودة وتغيير",
          en: "Fields, quality, change",
        },
        detail: {
          ar: "عقد YAML: حقول مطلوبة وأنواع وقاعدة مبلغ غير سالب وإعلان تغيير قبل 30 يومًا.",
          en: "YAML contract: required fields, types, non-negative amount rule, 30-day change notice.",
        },
        examples: ["YAML", "quality", "30d notice"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "اختبار (Test)",
          en: "Test",
        },
        role: {
          ar: "مطابقة آلية في خط",
          en: "Automated pipeline conformance",
        },
        detail: {
          ar: "اختبار يرفض صفًا ناقص حقل أو خاطئ نوع قبل نشره لمستهلكين.",
          en: "Test rejects a row missing a field or wrong-typed before publishing to consumers.",
        },
        examples: ["conformance", "reject", "pipeline"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "مستهلكون (Consumers)",
          en: "Consumers",
        },
        role: {
          ar: "مالية ولوحة ونموذج",
          en: "Finance, dashboard, model",
        },
        detail: {
          ar: "مستهلكون يبنون بثقة على عقد مستقر وحداثة مضمونة ومالك يُسأل.",
          en: "Consumers build confidently on a stable contract, guaranteed freshness, accountable owner.",
        },
        examples: ["finance", "dashboard", "model"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تغيير معلن (Change)",
          en: "Announced change",
        },
        role: {
          ar: "إصدار ومهلة وهجرة",
          en: "Version, notice, migration",
        },
        detail: {
          ar: "إعادة تسمية عمود بإصدار جديد وفترة دعم اسمين، لا كسر صامت.",
          en: "Column rename via new version and dual-name support period, no silent break.",
        },
        examples: ["version", "migration", "notice"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · منتج (Producer)",
          en: "1 · Producer",
        },
        body: {
          ar: "فريق بيانات ينشر mart_sales يوميًا قبل 7 صباحًا بمالك مسؤول معلن.",
          en: "Data team publishes mart_sales daily before 7 a.m. with a declared accountable owner.",
        },
        nodeIndex: 0,
        payload: "producer: mart_sales",
      },
      {
        title: {
          ar: "2 · عقد (Contract)",
          en: "2 · Contract",
        },
        body: {
          ar: "عقد YAML: حقول مطلوبة وأنواع وقاعدة مبلغ غير سالب وإعلان تغيير قبل 30 يومًا.",
          en: "YAML contract: required fields, types, non-negative amount rule, 30-day change notice.",
        },
        nodeIndex: 1,
        payload: "contract: YAML",
      },
      {
        title: {
          ar: "3 · اختبار (Test)",
          en: "3 · Test",
        },
        body: {
          ar: "اختبار يرفض صفًا ناقص حقل أو خاطئ نوع قبل نشره لمستهلكين.",
          en: "Test rejects a row missing a field or wrong-typed before publishing to consumers.",
        },
        nodeIndex: 2,
        payload: "test: conformance",
      },
      {
        title: {
          ar: "4 · مستهلكون (Consumers)",
          en: "4 · Consumers",
        },
        body: {
          ar: "مستهلكون يبنون بثقة على عقد مستقر وحداثة مضمونة ومالك يُسأل.",
          en: "Consumers build confidently on a stable contract, guaranteed freshness, accountable owner.",
        },
        nodeIndex: 3,
        payload: "consumers: finance",
      },
      {
        title: {
          ar: "5 · تغيير معلن (Change)",
          en: "5 · Announced change",
        },
        body: {
          ar: "إعادة تسمية عمود بإصدار جديد وفترة دعم اسمين، لا كسر صامت.",
          en: "Column rename via new version and dual-name support period, no silent break.",
        },
        nodeIndex: 4,
        payload: "change: announced",
      },
    ],
  },
  "data-governance/capstone-governance-program": {
    title: {
      ar: "محاكاة: برنامج حوكمة 90 يومًا (Governance Program Simulation)",
      en: "Simulation: 90-day governance program",
    },
    intro: {
      ar: "من تأسيس جرد ومالكين إلى ضوابط وصول وخصوصية إلى نضج مؤشرات وأدلة، برنامج صغير حي يتوسع ربعيًا.",
      en: "From foundation inventory and owners to access and privacy controls to metrics and evidence maturity, a small living program expanding quarterly.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تأسيس (Foundation)",
          en: "Foundation",
        },
        role: {
          ar: "جرد ومالكون ومجلس",
          en: "Inventory, owners, council",
        },
        detail: {
          ar: "أيام 1-30: أهم 20 أصلًا بمالك وتصنيف ومجلس وإغلاق تصدير واسع صارخ.",
          en: "Days 1-30: top 20 assets with owner and classification, council, close glaring wide export.",
        },
        examples: ["top 20", "owners", "council"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "ضوابط (Controls)",
          en: "Controls",
        },
        role: {
          ar: "وصول وحقوق واحتفاظ",
          en: "Access, rights, retention",
        },
        detail: {
          ar: "أيام 31-60: مراجعة وصول وحقوق بمهلة وموافقات وحذف آلي وعقود معالجين.",
          en: "Days 31-60: access review, deadline rights, consents, automated deletion, processor contracts.",
        },
        examples: ["access", "rights", "deletion"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "نضج (Maturity)",
          en: "Maturity",
        },
        role: {
          ar: "جودة وتمرين وAI",
          en: "Quality, drill, AI",
        },
        detail: {
          ar: "أيام 61-90: SLA جودة واختبارات وتمرين اختراق وبطاقات نموذج ولوحة مؤشرات.",
          en: "Days 61-90: quality SLA and tests, breach drill, model cards, metrics dashboard.",
        },
        examples: ["SLA", "drill", "model cards"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "أدلة (Evidence)",
          en: "Evidence",
        },
        role: {
          ar: "سجلات حية للتدقيق",
          en: "Living audit records",
        },
        detail: {
          ar: "مراجعات موقعة وسجل حذف ونتائج اختبارات وقرارات مجلس مولّدة من عمل يومي.",
          en: "Signed reviews, deletion log, test results, council decisions generated from daily work.",
        },
        examples: ["audit", "logs", "decisions"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "توسع (Expand)",
          en: "Expand",
        },
        role: {
          ar: "فجوتان كل ربع",
          en: "Two gaps per quarter",
        },
        detail: {
          ar: "برنامج حي يختار فجوتين مؤثرتين كل ربع بمالك ومؤشر، لا قفزة سحرية.",
          en: "Living program picks two impactful gaps quarterly with owner and metric, no magic leap.",
        },
        examples: ["quarterly", "metrics", "growth"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تأسيس (Foundation)",
          en: "1 · Foundation",
        },
        body: {
          ar: "أيام 1-30: أهم 20 أصلًا بمالك وتصنيف ومجلس وإغلاق تصدير واسع صارخ.",
          en: "Days 1-30: top 20 assets with owner and classification, council, close glaring wide export.",
        },
        nodeIndex: 0,
        payload: "days1-30 foundation",
      },
      {
        title: {
          ar: "2 · ضوابط (Controls)",
          en: "2 · Controls",
        },
        body: {
          ar: "أيام 31-60: مراجعة وصول وحقوق بمهلة وموافقات وحذف آلي وعقود معالجين.",
          en: "Days 31-60: access review, deadline rights, consents, automated deletion, processor contracts.",
        },
        nodeIndex: 1,
        payload: "days31-60 controls",
      },
      {
        title: {
          ar: "3 · نضج (Maturity)",
          en: "3 · Maturity",
        },
        body: {
          ar: "أيام 61-90: SLA جودة واختبارات وتمرين اختراق وبطاقات نموذج ولوحة مؤشرات.",
          en: "Days 61-90: quality SLA and tests, breach drill, model cards, metrics dashboard.",
        },
        nodeIndex: 2,
        payload: "days61-90 maturity",
      },
      {
        title: {
          ar: "4 · أدلة (Evidence)",
          en: "4 · Evidence",
        },
        body: {
          ar: "مراجعات موقعة وسجل حذف ونتائج اختبارات وقرارات مجلس مولّدة من عمل يومي.",
          en: "Signed reviews, deletion log, test results, council decisions generated from daily work.",
        },
        nodeIndex: 3,
        payload: "evidence: living",
      },
      {
        title: {
          ar: "5 · توسع (Expand)",
          en: "5 · Expand",
        },
        body: {
          ar: "برنامج حي يختار فجوتين مؤثرتين كل ربع بمالك ومؤشر، لا قفزة سحرية.",
          en: "Living program picks two impactful gaps quarterly with owner and metric, no magic leap.",
        },
        nodeIndex: 4,
        payload: "expand: quarterly",
      },
    ],
  },
};
