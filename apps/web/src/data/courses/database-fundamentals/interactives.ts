import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for every Database Fundamentals lesson. */
export const databaseFundamentalsInteractives: Record<
  string,
  LessonInteractive
> = {
  "database-fundamentals/why-databases-dbms-architecture": {
    title: {
      ar: "محاكاة: رحلة حجز موعد داخل نظام الإدارة",
      en: "Simulation: a booking request inside the DBMS",
    },
    intro: {
      ar: "انقر أي مكوّن لترى عمله، ثم شغّل الرحلة لترى كيف يتحول طلب حجز بسيط إلى بيانات محمية ومتسقة.",
      en: "Click any component to see its job, then play the journey to watch a simple booking become protected, consistent data.",
    },
    layout: "flow",
    nodes: [
      {
        id: "app",
        label: {
          ar: "التطبيق (Application)",
          en: "Application",
        },
        role: {
          ar: "يطلب الحجز",
          en: "Requests the booking",
        },
        detail: {
          ar: "واجهة الاستقبال ترسل طلبًا واحدًا: مريض وطبيب ووقت. لا تعرف شيئًا عن التخزين أو الفهارس، وهذا مقصود بفضل استقلال البيانات.",
          en: "The reception UI sends one request: patient, doctor, time. It knows nothing about storage or indexes—by design, thanks to data independence.",
        },
        examples: ["Booking form", "API"],
        hue: 265,
      },
      {
        id: "auth",
        label: {
          ar: "الصلاحيات (Access Control)",
          en: "Access Control",
        },
        role: {
          ar: "من يحق له؟",
          en: "Who may do this?",
        },
        detail: {
          ar: "يتحقق النظام أن حساب الاستقبال يحق له الحجز لكن لا يرى الملاحظات الطبية ولا الفواتير. أقل امتياز منذ الباب.",
          en: "The system verifies reception may book but cannot see clinical notes or invoices. Least privilege from the door.",
        },
        examples: ["Roles", "Views"],
        hue: 225,
      },
      {
        id: "optimizer",
        label: {
          ar: "المحسّن (Query Optimizer)",
          en: "Query Optimizer",
        },
        role: {
          ar: "يختار خطة التنفيذ",
          en: "Chooses the execution plan",
        },
        detail: {
          ar: "يقرر كيف يتحقق من خلو الموعد: فهرس على الطبيب والوقت أم مسح كامل، بحسب الإحصائيات وحجم البيانات.",
          en: "Decides how to check slot availability: an index on doctor and time or a full scan, based on statistics and data size.",
        },
        examples: ["Index scan", "Statistics"],
        hue: 190,
      },
      {
        id: "constraints",
        label: {
          ar: "القيود (Constraints)",
          en: "Constraints",
        },
        role: {
          ar: "ترفض الفاسد",
          en: "Reject the corrupt",
        },
        detail: {
          ar: "قيد عدم تداخل المواعيد والمفاتيح الخارجية يرفضان حجزًا لطبيب غير موجود أو وقت محجوز، مهما كان مصدر الطلب.",
          en: "No-overlap and foreign-key constraints reject a booking for a missing doctor or taken slot, whatever the request source.",
        },
        examples: ["UNIQUE", "FOREIGN KEY"],
        hue: 150,
      },
      {
        id: "log",
        label: {
          ar: "سجل الاسترجاع (Recovery Log)",
          en: "Recovery Log",
        },
        role: {
          ar: "يكتب قبل التأكيد",
          en: "Writes before confirming",
        },
        detail: {
          ar: "قبل أن يقول النظام «تم الحجز» يكتب العملية في سجل دائم، فلو انقطعت الكهرباء أمكن استرجاع الحالة الصحيحة.",
          en: "Before saying 'booked', the system writes the operation to a durable log, so a power cut still allows restoring the correct state.",
        },
        examples: ["WAL", "Commit"],
        hue: 110,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب الحجز يصل",
          en: "1 · Booking request arrives",
        },
        body: {
          ar: "الاستقبال يختار مريضًا وطبيبًا ووقتًا ويرسل الطلب.",
          en: "Reception picks a patient, doctor, and time and sends the request.",
        },
        nodeIndex: 0,
        payload: "booking request",
      },
      {
        title: {
          ar: "2 · فحص الصلاحية",
          en: "2 · Permission check",
        },
        body: {
          ar: "النظام يتأكد أن الدور يحق له الحجز ولا يرى ما لا يحتاجه.",
          en: "The system confirms the role may book and sees nothing extra.",
        },
        nodeIndex: 1,
        payload: "role: reception ✓",
      },
      {
        title: {
          ar: "3 · خطة سريعة بالفهرس",
          en: "3 · Fast plan via index",
        },
        body: {
          ar: "المحسّن يستخدم فهرس الطبيب والوقت للتحقق من الخلو في أجزاء من الثانية.",
          en: "The optimizer uses the doctor-time index to check availability in milliseconds.",
        },
        nodeIndex: 2,
        payload: "index lookup",
      },
      {
        title: {
          ar: "4 · القيود تحسم",
          en: "4 · Constraints decide",
        },
        body: {
          ar: "الوقت خالٍ والمريض والطبيب موجودان، فيُقبل الحجز؛ لو كان محجوزًا لرفضه القيد.",
          en: "The slot is free and both exist, so booking passes; a taken slot would be rejected.",
        },
        nodeIndex: 3,
        payload: "constraints ✓",
      },
      {
        title: {
          ar: "5 · كتابة السجل ثم التأكيد",
          en: "5 · Log, then confirm",
        },
        body: {
          ar: "تُكتب العملية في سجل الاسترجاع ثم يصل التأكيد للاستقبال. الحجز الآن دائم ومتسق.",
          en: "The operation hits the recovery log, then confirmation reaches reception. The booking is durable and consistent.",
        },
        nodeIndex: 4,
        payload: "committed ✓",
      },
    ],
  },
  "database-fundamentals/data-models-relational-nosql-map": {
    title: {
      ar: "محاكاة: البيانات نفسها بأربعة نماذج",
      en: "Simulation: the same data in four models",
    },
    intro: {
      ar: "انقر كل نموذج لترى كيف يحفظ موعد العيادة، ثم شغّل الرحلة لتقارن كلفة القراءة والتحديث.",
      en: "Click each model to see how it stores the clinic appointment, then play the journey to compare read and update costs.",
    },
    layout: "flow",
    nodes: [
      {
        id: "rel",
        label: {
          ar: "علائقي (Relational)",
          en: "Relational",
        },
        role: {
          ar: "صف ومفاتيح",
          en: "Row and keys",
        },
        detail: {
          ar: "الموعد صف يشير لمريض وطبيب. الأسماء تعيش مرة واحدة، والقراءة الكاملة تحتاج ربطًا سريعًا بالفهارس.",
          en: "The appointment is a row referencing patient and doctor. Names live once; a full read needs an index-fast join.",
        },
        examples: ["JOIN", "FOREIGN KEY"],
        hue: 265,
      },
      {
        id: "doc",
        label: {
          ar: "مستندي (Document)",
          en: "Document",
        },
        role: {
          ar: "وثيقة مضمّنة",
          en: "Embedded document",
        },
        detail: {
          ar: "الوثيقة تحمل الاسمين داخلها فتُقرأ دفعة واحدة، لكن اسم الطبيب مكرر في كل مواعيده.",
          en: "The document embeds both names for a one-shot read, but the doctor name repeats in every appointment.",
        },
        examples: ["JSON", "Embed"],
        hue: 215,
      },
      {
        id: "kv",
        label: {
          ar: "مفتاح-قيمة (Key-Value)",
          en: "Key-Value",
        },
        role: {
          ar: "بحث مباشر",
          en: "Direct lookup",
        },
        detail: {
          ar: "مفتاح مركب مثل doctor:7:2027-01-10:09:00 يجلب الموعد فورًا، لكن سؤالًا جديدًا بلا مفتاحه يصبح مسحًا مؤلمًا.",
          en: "A composite key like doctor:7:2027-01-10:09:00 fetches instantly, but a new question without its key becomes a painful scan.",
        },
        examples: ["GET key", "TTL"],
        hue: 170,
      },
      {
        id: "graph",
        label: {
          ar: "رسمي (Graph)",
          en: "Graph",
        },
        role: {
          ar: "عقد وعلاقات",
          en: "Nodes and edges",
        },
        detail: {
          ar: "المريض والطبيب عقدتان وعلاقة حجز بينهما. أسئلة المسارات والإحالات طبيعية هنا.",
          en: "Patient and doctor are nodes with a booking edge. Path and referral questions are natural here.",
        },
        examples: ["Nodes", "Edges"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سؤال: اعرض الموعد كاملًا",
          en: "1 · Question: show the full appointment",
        },
        body: {
          ar: "المستندي يجيب بوثيقة واحدة، والعلائقي بربط مفهرس سريع.",
          en: "Document answers with one fetch; relational with a fast indexed join.",
        },
        nodeIndex: 1,
        payload: "1 document",
      },
      {
        title: {
          ar: "2 · سؤال: غيّر اسم الطبيب",
          en: "2 · Question: rename the doctor",
        },
        body: {
          ar: "العلائقي يعدّل صفًا واحدًا؛ المستندي يطارد آلاف الوثائق.",
          en: "Relational updates one row; document chases thousands of documents.",
        },
        nodeIndex: 0,
        payload: "1 row vs many docs",
      },
      {
        title: {
          ar: "3 · سؤال: هل الموعد خالٍ؟",
          en: "3 · Question: is the slot free?",
        },
        body: {
          ar: "المفتاح المركب يجيب فورًا بوجود المفتاح أو غيابه.",
          en: "The composite key answers instantly by presence or absence.",
        },
        nodeIndex: 2,
        payload: "GET slot",
      },
      {
        title: {
          ar: "4 · سؤال: إحالة عبر وسيطين",
          en: "4 · Question: referral via two hops",
        },
        body: {
          ar: "الرسمي يعبر العلاقات طبيعيًا؛ غيره يحتاج ربطًا متكررًا.",
          en: "Graph traverses edges naturally; others need repeated joins.",
        },
        nodeIndex: 3,
        payload: "path found ✓",
      },
    ],
  },
  "database-fundamentals/entity-relationship-modeling": {
    title: {
      ar: "محاكاة: بناء مخطط ER للعيادة خطوة بخطوة",
      en: "Simulation: building the clinic ER diagram step by step",
    },
    intro: {
      ar: "انقر كل كيان لترى حقائقه وعلاقاته، ثم شغّل الرحلة من نص المتطلبات إلى مخطط متفق عليه.",
      en: "Click each entity to see its facts and relations, then play the journey from requirements text to an agreed diagram.",
    },
    layout: "tree",
    nodes: [
      {
        id: "patient",
        label: {
          ar: "المريض (Patient)",
          en: "Patient",
        },
        role: {
          ar: "كيان مستقل",
          en: "Independent entity",
        },
        detail: {
          ar: "له هوية وحقائق: الاسم والهاتف وتاريخ الميلاد. يشارك جزئيًا: قد يسجل قبل أول موعد.",
          en: "Has identity and facts: name, phone, birth date. Partial participation: may register before a first appointment.",
        },
        examples: ["full_name", "phone"],
        hue: 265,
      },
      {
        id: "appointment",
        label: {
          ar: "الموعد (Appointment)",
          en: "Appointment",
        },
        role: {
          ar: "كيان وسيط بحقائق",
          en: "Intermediate entity with facts",
        },
        detail: {
          ar: "وُلد من كثير-لكثير بين مريض وطبيب لكن له وقتًا وحالة ونتائج، فصار كيانًا كاملًا بمشاركة كلية للطرفين.",
          en: "Born from patient-doctor many-to-many but has time, status, and outcomes, so it became a full entity with total participation both sides.",
        },
        examples: ["starts_at", "status"],
        hue: 220,
      },
      {
        id: "doctor",
        label: {
          ar: "الطبيب (Doctor)",
          en: "Doctor",
        },
        role: {
          ar: "ينتمي لتخصص",
          en: "Belongs to a specialty",
        },
        detail: {
          ar: "كل طبيب في تخصص واحد بالضبط في نموذجنا، وله صفر أو أكثر من المواعيد.",
          en: "Each doctor is in exactly one specialty in our model, with zero or more appointments.",
        },
        examples: ["specialty_id"],
        hue: 175,
      },
      {
        id: "invoice",
        label: {
          ar: "الفاتورة وبنودها (Invoice & Lines)",
          en: "Invoice & Lines",
        },
        role: {
          ar: "كيان وبنود ضعيفة",
          en: "Entity with weak lines",
        },
        detail: {
          ar: "الفاتورة كيان مستقل وبنودها ضعيفة تُرقم داخلها ولا تعيش دونها.",
          en: "The invoice is independent; its lines are weak, numbered within it and unable to live without it.",
        },
        examples: ["total", "line_no"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · استخراج الأسماء والأفعال",
          en: "1 · Extract nouns and verbs",
        },
        body: {
          ar: "من نص المتطلبات تخرج كيانات مرشحة وعلاقات مرشحة.",
          en: "Candidate entities and relationships emerge from the requirements text.",
        },
        nodeIndex: 0,
        payload: "candidates",
      },
      {
        title: {
          ar: "2 · اختبار الهوية",
          en: "2 · Identity test",
        },
        body: {
          ar: "الموعد له حقائق خاصة فيترقى من علاقة إلى كيان.",
          en: "The appointment has its own facts, graduating from relationship to entity.",
        },
        nodeIndex: 1,
        payload: "appointment = entity",
      },
      {
        title: {
          ar: "3 · جمل الكاردينالية",
          en: "3 · Cardinality sentences",
        },
        body: {
          ar: "كل علاقة تُكتب حدين أدنى وأقصى من الجهتين بلا غموض.",
          en: "Each relationship is written with minimum and maximum from both sides.",
        },
        nodeIndex: 2,
        payload: "1 doctor : N appointments",
      },
      {
        title: {
          ar: "4 · مراجعة أصحاب العمل",
          en: "4 · Business review",
        },
        body: {
          ar: "الاستقبال والأطباء يؤكدون الاستثناءات قبل أي جدول.",
          en: "Reception and doctors confirm exceptions before any table.",
        },
        nodeIndex: 3,
        payload: "agreed ✓",
      },
    ],
  },
  "database-fundamentals/er-to-relational-mapping": {
    title: {
      ar: "محاكاة: من مخطط ER إلى جداول العيادة",
      en: "Simulation: from ER diagram to clinic tables",
    },
    intro: {
      ar: "انقر كل شكل لترى مقابله العلائقي، ثم شغّل رحلة تحويل مخطط العيادة كاملًا.",
      en: "Click each shape to see its relational counterpart, then play the full clinic conversion journey.",
    },
    layout: "flow",
    nodes: [
      {
        id: "strong",
        label: {
          ar: "كيان قوي (Strong Entity)",
          en: "Strong Entity",
        },
        role: {
          ar: "يصبح جدولًا",
          en: "Becomes a table",
        },
        detail: {
          ar: "المريض والطبيب والتخصص جداول بمفاتيح أساسية وخصائص أعمدة.",
          en: "Patient, doctor, and specialty become tables with primary keys and attribute columns.",
        },
        examples: ["patients", "doctors"],
        hue: 265,
      },
      {
        id: "onetomany",
        label: {
          ar: "واحد-لكثير (One-to-Many)",
          en: "One-to-Many",
        },
        role: {
          ar: "مفتاح خارجي جهة الكثير",
          en: "FK on the many side",
        },
        detail: {
          ar: "كل موعد يحمل patient_id وdoctor_id مع NOT NULL لمشاركة كلية.",
          en: "Each appointment carries patient_id and doctor_id with NOT NULL for total participation.",
        },
        examples: ["appointments.doctor_id"],
        hue: 220,
      },
      {
        id: "junction",
        label: {
          ar: "كثير-لكثير (Many-to-Many)",
          en: "Many-to-Many",
        },
        role: {
          ar: "جدول ربط بحقائق",
          en: "Junction with facts",
        },
        detail: {
          ar: "بنود الوصفة جدول ربط يحمل الجرعة، حقيقة العلاقة بين وصفة ودواء.",
          en: "Prescription items are a junction carrying dosage, the fact of the prescription-drug pairing.",
        },
        examples: ["prescription_items"],
        hue: 175,
      },
      {
        id: "weak",
        label: {
          ar: "كيان ضعيف (Weak Entity)",
          en: "Weak Entity",
        },
        role: {
          ar: "مفتاح مركب بالمالك",
          en: "Composite key via owner",
        },
        detail: {
          ar: "بند الفاتورة مفتاحه (invoice_id, line_no) ويحذف متسلسلًا مع فاتورته.",
          en: "Invoice line keys by (invoice_id, line_no) and cascades with its invoice.",
        },
        examples: ["invoice_lines"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الكيانات القوية جداول",
          en: "1 · Strong entities become tables",
        },
        body: {
          ar: "مرضى وأطباء وتخصصات بمفاتيح وقيود أساسية.",
          en: "Patients, doctors, specialties with keys and basic constraints.",
        },
        nodeIndex: 0,
        payload: "3 tables",
      },
      {
        title: {
          ar: "2 · العلاقات مفاتيح خارجية",
          en: "2 · Relationships become foreign keys",
        },
        body: {
          ar: "الموعد يحمل إشارتين NOT NULL لطبيبه ومريضه.",
          en: "The appointment carries two NOT NULL references.",
        },
        nodeIndex: 1,
        payload: "appointments FKs",
      },
      {
        title: {
          ar: "3 · كثير-لكثير جدول ربط",
          en: "3 · Many-to-many becomes junction",
        },
        body: {
          ar: "الجرعة تجد بيتها في بنود الوصفة.",
          en: "Dosage finds its home in prescription items.",
        },
        nodeIndex: 2,
        payload: "junction + dosage",
      },
      {
        title: {
          ar: "4 · الضعيف بمفتاح مالكه",
          en: "4 · Weak entity keys via owner",
        },
        body: {
          ar: "بنود الفاتورة تعيش وتموت مع فاتورتها.",
          en: "Invoice lines live and die with their invoice.",
        },
        nodeIndex: 3,
        payload: "schema complete ✓",
      },
    ],
  },
  "database-fundamentals/relational-algebra": {
    title: {
      ar: "محاكاة: أنبوب عمليات جبرية على مواعيد العيادة",
      en: "Simulation: an algebra pipeline over clinic appointments",
    },
    intro: {
      ar: "انقر كل عملية لترى أثرها، ثم شغّل الرحلة من جدول المواعيد الخام إلى قائمة مرضى مؤكدين بلا تكرار.",
      en: "Click each operation to see its effect, then play the journey from raw appointments to a deduplicated confirmed-patient list.",
    },
    layout: "flow",
    nodes: [
      {
        id: "rel",
        label: {
          ar: "العلاقة (Relation)",
          en: "Relation",
        },
        role: {
          ar: "مجموعة صفوف",
          en: "Set of rows",
        },
        detail: {
          ar: "جدول المواعيد علاقة: صفوف بلا ترتيب جوهري، كل عمود من مجال واحد.",
          en: "The appointments table is a relation: rows with no inherent order, each column one domain.",
        },
        examples: ["appointments"],
        hue: 265,
      },
      {
        id: "sel",
        label: {
          ar: "الاختيار σ (Selection)",
          en: "Selection σ",
        },
        role: {
          ar: "تصفية الصفوف",
          en: "Filter rows",
        },
        detail: {
          ar: "يبقي المؤكدة فقط ويرمي الملغاة والمعلقة قبل أي عمل مكلف لاحق.",
          en: "Keeps only confirmed rows, discarding cancelled and pending before expensive later work.",
        },
        examples: ["WHERE status='confirmed'"],
        hue: 220,
      },
      {
        id: "join",
        label: {
          ar: "الربط (Join)",
          en: "Join",
        },
        role: {
          ar: "جمع الحقيقة",
          en: "Assemble truth",
        },
        detail: {
          ar: "يربط كل موعد بمريضه وطبيبه بمطابقة المفاتيح دون نسخ الأسماء في التخزين.",
          en: "Links each appointment to patient and doctor by key matching without copying names in storage.",
        },
        examples: ["JOIN patients", "JOIN doctors"],
        hue: 175,
      },
      {
        id: "proj",
        label: {
          ar: "الإسقاط π (Projection)",
          en: "Projection π",
        },
        role: {
          ar: "اختيار الأعمدة",
          en: "Pick columns",
        },
        detail: {
          ar: "يبقي الاسم والوقت فقط ويزيل التكرار، فتخرج قائمة نظيفة للتقرير.",
          en: "Keeps name and time only and removes duplicates, yielding a clean report list.",
        },
        examples: ["SELECT DISTINCT"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · علاقة خام كاملة",
          en: "1 · Full raw relation",
        },
        body: {
          ar: "كل المواعيد بكل حالاتها وأعمدتها نقطة البداية.",
          en: "All appointments, all statuses and columns, are the starting point.",
        },
        nodeIndex: 0,
        payload: "all appointments",
      },
      {
        title: {
          ar: "2 · الاختيار يصفي مبكرًا",
          en: "2 · Selection filters early",
        },
        body: {
          ar: "المؤكدة فقط تتابع؛ دفع الاختيار مبكرًا قانون تحسين أساسي.",
          en: "Only confirmed continue; pushing selection early is a core optimization law.",
        },
        nodeIndex: 1,
        payload: "confirmed only",
      },
      {
        title: {
          ar: "3 · الربط يجمع الأسماء",
          en: "3 · Join gathers names",
        },
        body: {
          ar: "الأسماء تأتي من جداولها المرجعية لحظة القراءة.",
          en: "Names come from their reference tables at read time.",
        },
        nodeIndex: 2,
        payload: "+ patient & doctor",
      },
      {
        title: {
          ar: "4 · الإسقاط ينظف النتيجة",
          en: "4 · Projection cleans the result",
        },
        body: {
          ar: "عمودان وبلا تكرار: تقرير جاهز.",
          en: "Two columns, no duplicates: a ready report.",
        },
        nodeIndex: 3,
        payload: "clean list ✓",
      },
    ],
  },
  "database-fundamentals/functional-dependencies-keys": {
    title: {
      ar: "محاكاة: إغلاق مجموعة خصائص خطوة بخطوة",
      en: "Simulation: attribute closure step by step",
    },
    intro: {
      ar: "انقر كل تبعية لترى معناها، ثم شغّل حساب إغلاق {A,D} حتى اكتشاف المفتاح المرشح.",
      en: "Click each dependency to see its meaning, then play the closure of {A,D} until the candidate key emerges.",
    },
    layout: "flow",
    nodes: [
      {
        id: "start",
        label: {
          ar: "البداية {A,D} (Start)",
          en: "Start {A,D}",
        },
        role: {
          ar: "مجموعة مرشحة",
          en: "Candidate set",
        },
        detail: {
          ar: "نبدأ بالمجموعة المرشحة ونسأل: ماذا تحدد عبر التبعيات؟",
          en: "Start with the candidate set and ask: what does it determine via dependencies?",
        },
        examples: ["{A,D}"],
        hue: 265,
      },
      {
        id: "ab",
        label: {
          ar: "A → B",
          en: "A → B",
        },
        role: {
          ar: "تبعية مباشرة",
          en: "Direct dependency",
        },
        detail: {
          ar: "وجود A يجلب B فورًا إلى الإغلاق.",
          en: "Having A immediately brings B into the closure.",
        },
        examples: ["+B"],
        hue: 220,
      },
      {
        id: "bc",
        label: {
          ar: "B → C",
          en: "B → C",
        },
        role: {
          ar: "تسلسل",
          en: "Chaining",
        },
        detail: {
          ar: "B الجديدة تجلب C بدورها؛ الإغلاق يتسلسل حتى الثبات.",
          en: "New B brings C in turn; closure chains until stable.",
        },
        examples: ["+C"],
        hue: 175,
      },
      {
        id: "ade",
        label: {
          ar: "(A,D) → E",
          en: "(A,D) → E",
        },
        role: {
          ar: "تبعية مركبة",
          en: "Composite dependency",
        },
        detail: {
          ar: "الزوج معًا يجلب E؛ لا A وحدها ولا D وحدها تكفي.",
          en: "The pair together brings E; neither A nor D alone suffices.",
        },
        examples: ["+E"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نبدأ بـ{A,D}",
          en: "1 · Start with {A,D}",
        },
        body: {
          ar: "المجموعة المرشحة في يدنا والتبعيات أمامنا.",
          en: "Candidate set in hand, dependencies ahead.",
        },
        nodeIndex: 0,
        payload: "{A,D}",
      },
      {
        title: {
          ar: "2 · A تجلب B",
          en: "2 · A brings B",
        },
        body: {
          ar: "التبعية الأولى تضيف B إلى الإغلاق.",
          en: "First dependency adds B to the closure.",
        },
        nodeIndex: 1,
        payload: "{A,B,D}",
      },
      {
        title: {
          ar: "3 · B تجلب C",
          en: "3 · B brings C",
        },
        body: {
          ar: "التسلسل يكمل: C تنضم دون تبعية مباشرة من A.",
          en: "Chaining continues: C joins with no direct dependency from A.",
        },
        nodeIndex: 2,
        payload: "{A,B,C,D}",
      },
      {
        title: {
          ar: "4 · الزوج يجلب E فيكتمل الكل",
          en: "4 · The pair brings E, completing all",
        },
        body: {
          ar: "الإغلاق كل الأعمدة ولا جزئية تكفي: {A,D} مفتاح مرشح.",
          en: "Closure is all columns and no subset suffices: {A,D} is a candidate key.",
        },
        nodeIndex: 3,
        payload: "candidate key ✓",
      },
    ],
  },
  "database-fundamentals/normalization-1nf-bcnf": {
    title: {
      ar: "محاكاة: تفكيك جدول المواعيد العملاق",
      en: "Simulation: decomposing the giant appointments table",
    },
    intro: {
      ar: "انقر كل جدول ناتج لترى الحقيقة التي يملكها، ثم شغّل رحلة التفكيك من التكرار إلى BCNF.",
      en: "Click each resulting table to see the fact it owns, then play the decomposition journey from duplication to BCNF.",
    },
    layout: "tree",
    nodes: [
      {
        id: "giant",
        label: {
          ar: "الجدول العملاق (Giant Table)",
          en: "Giant Table",
        },
        role: {
          ar: "تكرار وشذوذات",
          en: "Duplication and anomalies",
        },
        detail: {
          ar: "اسم المريض وهاتفه واسم الطبيب وتخصصه مكررة في كل موعد: إدخال وتحديث وحذف كلها مؤلمة.",
          en: "Patient name and phone, doctor name and specialty repeat in every appointment: insert, update, delete all hurt.",
        },
        examples: ["appointments_giant"],
        hue: 265,
      },
      {
        id: "patients",
        label: {
          ar: "المرضى (Patients)",
          en: "Patients",
        },
        role: {
          ar: "حقيقة المريض مرة",
          en: "Patient fact once",
        },
        detail: {
          ar: "الاسم والهاتف يعيشان مرة واحدة بمفتاح المريض؛ تحديث الهاتف صف واحد.",
          en: "Name and phone live once under patient key; phone update is one row.",
        },
        examples: ["patients"],
        hue: 220,
      },
      {
        id: "doctors",
        label: {
          ar: "الأطباء والتخصصات (Doctors & Specialties)",
          en: "Doctors & Specialties",
        },
        role: {
          ar: "حقيقة الطبيب مرة",
          en: "Doctor fact once",
        },
        detail: {
          ar: "الطبيب يشير لتخصصه بمفتاح؛ إعادة تسمية تخصص صف واحد لا آلاف.",
          en: "Doctor references specialty by key; renaming a specialty is one row, not thousands.",
        },
        examples: ["doctors", "specialties"],
        hue: 175,
      },
      {
        id: "appts",
        label: {
          ar: "المواعيد النظيفة (Clean Appointments)",
          en: "Clean Appointments",
        },
        role: {
          ar: "مفاتيح ووقت فقط",
          en: "Keys and time only",
        },
        detail: {
          ar: "الموعد يحمل مفتاحي مريض وطبيب ووقته وحالته: حقائقه هو فقط، وكل محدد مفتاح.",
          en: "Appointment carries patient and doctor keys, its time and status: only its own facts, every determinant a key.",
        },
        examples: ["appointments"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · شخّص الشذوذات",
          en: "1 · Diagnose anomalies",
        },
        body: {
          ar: "طبيب لا يولد، هاتف يطارد، حذف يمحو: التكرار متهم.",
          en: "Doctor cannot be born, phone chases, delete erases: duplication is accused.",
        },
        nodeIndex: 0,
        payload: "3 anomalies",
      },
      {
        title: {
          ar: "2 · انقل حقيقة المريض",
          en: "2 · Move patient fact",
        },
        body: {
          ar: "الاسم والهاتف إلى جدول المرضى بمفتاحه.",
          en: "Name and phone to the patients table under its key.",
        },
        nodeIndex: 1,
        payload: "patients ✓",
      },
      {
        title: {
          ar: "3 · انقل حقيقة الطبيب والتخصص",
          en: "3 · Move doctor and specialty facts",
        },
        body: {
          ar: "كلٌّ في بيته وإشارة بمفتاح بينهما.",
          en: "Each at home, linked by key.",
        },
        nodeIndex: 2,
        payload: "doctors ✓",
      },
      {
        title: {
          ar: "4 · مواعيد بمفاتيح فقط: BCNF",
          en: "4 · Appointments with keys only: BCNF",
        },
        body: {
          ar: "إعادة الربط تعيد الأصل بلا صفوف وهمية: تفكيك بلا فقدان.",
          en: "Rejoining restores the original with no spurious rows: lossless decomposition.",
        },
        nodeIndex: 3,
        payload: "BCNF ✓",
      },
    ],
  },
  "database-fundamentals/storage-pages-records-buffer-pool": {
    title: {
      ar: "محاكاة: صفحة مواعيد وذاكرة مؤقتة",
      en: "Simulation: an appointments page and the buffer pool",
    },
    intro: {
      ar: "انقر كل مكوّن لترى دوره، ثم شغّل رحلة طلب موعد واحد من القرص إلى الذاكرة.",
      en: "Click each component to see its role, then play one appointment request's journey from disk to memory.",
    },
    layout: "flow",
    nodes: [
      {
        id: "disk",
        label: {
          ar: "القرص (Disk)",
          en: "Disk",
        },
        role: {
          ar: "صفحات ثابتة",
          en: "Fixed pages",
        },
        detail: {
          ar: "المواعيد محفوظة صفحات 8 كيلوبايت، كل صفحة عشرات الصفوف المتجاورة.",
          en: "Appointments are stored in 8KB pages, each holding dozens of adjacent rows.",
        },
        examples: ["Page 42"],
        hue: 265,
      },
      {
        id: "page",
        label: {
          ar: "الصفحة ودليل الخانات (Page & Slots)",
          en: "Page & Slots",
        },
        role: {
          ar: "خانات تشير للسجلات",
          en: "Slots point to records",
        },
        detail: {
          ar: "دليل الخانات يثبّت مرجع الصف (صفحة، خانة) حتى لو تحرك داخل الصفحة.",
          en: "The slot directory stabilizes the row reference (page, slot) even if it moves in-page.",
        },
        examples: ["(42, 3)"],
        hue: 220,
      },
      {
        id: "buffer",
        label: {
          ar: "الذاكرة المؤقتة (Buffer Pool)",
          en: "Buffer Pool",
        },
        role: {
          ar: "تحتفظ بالساخن",
          en: "Keeps the hot",
        },
        detail: {
          ar: "صفحة مواعيد اليوم تبقى في الذاكرة فتتكرر قراءتها بسرعة ذاكرة لا قرص.",
          en: "Today's appointments page stays in memory, reread at memory speed, not disk.",
        },
        examples: ["Cache hit"],
        hue: 175,
      },
      {
        id: "dirty",
        label: {
          ar: "صفحة متسخة (Dirty Page)",
          en: "Dirty Page",
        },
        role: {
          ar: "معدلة تنتظر الكتابة",
          en: "Modified, awaiting write",
        },
        detail: {
          ar: "حجز جديد عدّل الصفحة في الذاكرة؛ تُكتب لاحقًا بأمان مربوط بسجل الاسترجاع.",
          en: "A new booking modified the page in memory; it is written later safely, tied to the recovery log.",
        },
        examples: ["Checkpoint"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب موعد واحد",
          en: "1 · One appointment requested",
        },
        body: {
          ar: "التطبيق يطلب موعدًا برقمه، والنظام يعرف صفحته من الفهرس.",
          en: "The app requests an appointment by ID; the system knows its page from the index.",
        },
        nodeIndex: 0,
        payload: "appointment 501",
      },
      {
        title: {
          ar: "2 · الصفحة كاملة تُقرأ",
          en: "2 · Whole page is read",
        },
        body: {
          ar: "8 كيلوبايت تدخل الذاكرة دفعة واحدة رغم طلب صف واحد.",
          en: "8KB enters memory at once despite requesting one row.",
        },
        nodeIndex: 1,
        payload: "page 42 loaded",
      },
      {
        title: {
          ar: "3 · طلبات لاحقة من الذاكرة",
          en: "3 · Later requests from memory",
        },
        body: {
          ar: "مواعيد اليوم الأخرى في الصفحة نفسها تُقرأ فورًا.",
          en: "Other appointments today on the same page read instantly.",
        },
        nodeIndex: 2,
        payload: "cache hit ✓",
      },
      {
        title: {
          ar: "4 · حجز جديد يوسخ الصفحة",
          en: "4 · New booking dirties the page",
        },
        body: {
          ar: "التعديل في الذاكرة أولًا، والكتابة الآمنة لاحقًا دون إبطاء الحجز.",
          en: "Modification in memory first, safe write later without slowing the booking.",
        },
        nodeIndex: 3,
        payload: "dirty page",
      },
    ],
  },
  "database-fundamentals/indexing-btree-hash-composite": {
    title: {
      ar: "محاكاة: هبوط شجرة B+ إلى مواعيد طبيب",
      en: "Simulation: descending a B+ tree to a doctor's appointments",
    },
    intro: {
      ar: "انقر كل مستوى لترى دوره، ثم شغّل بحث مواعيد طبيب في أسبوع من الجذر إلى الأوراق.",
      en: "Click each level to see its role, then play a one-week doctor search from root to leaves.",
    },
    layout: "tree",
    nodes: [
      {
        id: "root",
        label: {
          ar: "الجذر (Root)",
          en: "Root",
        },
        role: {
          ar: "مفاتيح فاصلة توجه",
          en: "Separator keys route",
        },
        detail: {
          ar: "مفاتيح فاصلة تقرر أي فرع يحمل طبيبنا ووقتنا دون قراءة الجدول.",
          en: "Separator keys decide which branch holds our doctor and time without reading the table.",
        },
        examples: ["doctor 1..50 | 51.."],
        hue: 265,
      },
      {
        id: "branch",
        label: {
          ar: "الفروع (Branches)",
          en: "Branches",
        },
        role: {
          ar: "تضييق متسلسل",
          en: "Progressive narrowing",
        },
        detail: {
          ar: "كل مستوى يضيق النطاق؛ ثلاث صفحات تكفي ملايين المواعيد.",
          en: "Each level narrows the range; three pages suffice for millions of appointments.",
        },
        examples: ["Depth 3"],
        hue: 220,
      },
      {
        id: "leaves",
        label: {
          ar: "الأوراق المرتبة (Ordered Leaves)",
          en: "Ordered Leaves",
        },
        role: {
          ar: "مدى متسلسل",
          en: "Sequential range",
        },
        detail: {
          ar: "أوراق مرتبة بالطبيب والوقت ومرتبطة ببعضها، فيمشي بحث الأسبوع متسلسلًا بلا قفز.",
          en: "Leaves ordered by doctor and time and linked together, so the week search walks sequentially without jumping.",
        },
        examples: ["doctor 7: Mon..Sun"],
        hue: 175,
      },
      {
        id: "heap",
        label: {
          ar: "صفوف الجدول (Heap Rows)",
          en: "Heap Rows",
        },
        role: {
          ar: "الحقيقة الكاملة",
          en: "Full truth",
        },
        detail: {
          ar: "إشارات الأوراق تقود لصفحات الصفوف المطلوبة فقط، أو يجيب فهرس مغطٍّ وحده.",
          en: "Leaf pointers lead only to needed row pages, or a covering index answers alone.",
        },
        examples: ["(page, slot)"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سؤال الأسبوع يصل",
          en: "1 · Week question arrives",
        },
        body: {
          ar: "مواعيد الطبيب 7 من الاثنين إلى الأحد مرتبة.",
          en: "Doctor 7 appointments Monday to Sunday, ordered.",
        },
        nodeIndex: 0,
        payload: "doctor 7, one week",
      },
      {
        title: {
          ar: "2 · الجذر يوجّه",
          en: "2 · Root routes",
        },
        body: {
          ar: "مفتاح فاصل يختار فرع الأطباء الأوائل فورًا.",
          en: "A separator key picks the early-doctors branch instantly.",
        },
        nodeIndex: 1,
        payload: "branch chosen",
      },
      {
        title: {
          ar: "3 · هبوط لبداية المدى",
          en: "3 · Descend to range start",
        },
        body: {
          ar: "ثلاث صفحات ونصل أول موعد في الأسبوع.",
          en: "Three pages and we reach the week's first appointment.",
        },
        nodeIndex: 2,
        payload: "Mon 09:00 found",
      },
      {
        title: {
          ar: "4 · مشي الأوراق متسلسلًا",
          en: "4 · Walk leaves sequentially",
        },
        body: {
          ar: "الأوراق المرتبطة تسلم الأسبوع مرتبًا بلا فرز إضافي.",
          en: "Linked leaves deliver the week ordered with no extra sort.",
        },
        nodeIndex: 3,
        payload: "week listed ✓",
      },
    ],
  },
  "database-fundamentals/query-processing-optimization": {
    title: {
      ar: "محاكاة: من نص SQL إلى خطة تنفيذ",
      en: "Simulation: from SQL text to execution plan",
    },
    intro: {
      ar: "انقر كل مرحلة لترى عملها، ثم شغّل رحلة استعلام مواعيد طبيب حتى التنفيذ المقاس.",
      en: "Click each stage to see its work, then play a doctor-appointments query journey to measured execution.",
    },
    layout: "flow",
    nodes: [
      {
        id: "parse",
        label: {
          ar: "التحليل (Parsing)",
          en: "Parsing",
        },
        role: {
          ar: "نحو ودلالة",
          en: "Syntax and semantics",
        },
        detail: {
          ar: "يفحص صحة النص ووجود الجداول والأعمدة والصلاحيات قبل أي تخطيط.",
          en: "Checks text validity, table and column existence, and permissions before any planning.",
        },
        examples: ["SQL text"],
        hue: 265,
      },
      {
        id: "rewrite",
        label: {
          ar: "إعادة الكتابة (Rewriting)",
          en: "Rewriting",
        },
        role: {
          ar: "قوانين جبرية",
          en: "Algebra laws",
        },
        detail: {
          ar: "يدفع الاختيار مبكرًا ويبسط الشروط بقوانين مكافئة لا تغير النتيجة.",
          en: "Pushes selection early and simplifies predicates with equivalence laws preserving results.",
        },
        examples: ["Push selection"],
        hue: 220,
      },
      {
        id: "optimize",
        label: {
          ar: "التحسين (Optimization)",
          en: "Optimization",
        },
        role: {
          ar: "كلفة وإحصائيات",
          en: "Cost and statistics",
        },
        detail: {
          ar: "يولد خططًا مرشحة ويقدر كلفتها بإحصائيات التوزيع ويختار الأرخص تقديرًا.",
          en: "Generates candidate plans, estimates cost from distribution statistics, picks cheapest estimate.",
        },
        examples: ["Index scan?", "Hash join?"],
        hue: 175,
      },
      {
        id: "execute",
        label: {
          ar: "التنفيذ والقياس (Execution)",
          en: "Execution",
        },
        role: {
          ar: "فعلي يقارن بمقدر",
          en: "Actual vs estimated",
        },
        detail: {
          ar: "ينفذ الخطة ويقيس الصفوف والزمن الفعليين لتشخيص أي انحراف.",
          en: "Executes the plan measuring actual rows and time to diagnose divergence.",
        },
        examples: ["EXPLAIN ANALYZE"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نص يصل ويُحلل",
          en: "1 · Text arrives and parses",
        },
        body: {
          ar: "استعلام مواعيد طبيب أسبوعيًا سليم نحوًا ودلالة.",
          en: "Weekly doctor query is syntactically and semantically sound.",
        },
        nodeIndex: 0,
        payload: "parsed ✓",
      },
      {
        title: {
          ar: "2 · اختيار يُدفع مبكرًا",
          en: "2 · Selection pushed early",
        },
        body: {
          ar: "تصفية الطبيب والوقت قبل أي ربط أو فرز.",
          en: "Doctor and time filtering before any join or sort.",
        },
        nodeIndex: 1,
        payload: "filtered early",
      },
      {
        title: {
          ar: "3 · خطة فهرس تُختار",
          en: "3 · Index plan chosen",
        },
        body: {
          ar: "إحصائيات تقول عشرين صفًا، فمسح فهرس مركب أرخص من مسح كامل.",
          en: "Statistics say twenty rows, so composite index scan beats full scan.",
        },
        nodeIndex: 2,
        payload: "index scan plan",
      },
      {
        title: {
          ar: "4 · تنفيذ يطابق التقدير",
          en: "4 · Execution matches estimate",
        },
        body: {
          ar: "فعلي قريب من مقدر وبلا فرز: خطة صحية موثقة بالقياس.",
          en: "Actual near estimate, no sort: a healthy plan proven by measurement.",
        },
        nodeIndex: 3,
        payload: "measured ✓",
      },
    ],
  },
  "database-fundamentals/transactions-acid-schedules": {
    title: {
      ar: "محاكاة: معاملة حجز ودفع ذرية",
      en: "Simulation: atomic booking-and-payment transaction",
    },
    intro: {
      ar: "انقر كل خطوة لترى ضمانها، ثم شغّل رحلة حجز يفشل دفعه فيتراجع كاملًا.",
      en: "Click each step to see its guarantee, then play a booking whose payment fails and fully rolls back.",
    },
    layout: "flow",
    nodes: [
      {
        id: "begin",
        label: {
          ar: "البدء (BEGIN)",
          en: "BEGIN",
        },
        role: {
          ar: "وحدة عمل تفتح",
          en: "Unit of work opens",
        },
        detail: {
          ar: "تبدأ المعاملة قصيرة بعد جمع كل المدخلات، بلا انتظار مستخدم داخلها.",
          en: "Transaction starts short after collecting all input, with no user waiting inside.",
        },
        examples: ["BEGIN"],
        hue: 265,
      },
      {
        id: "book",
        label: {
          ar: "حجز الموعد (Book)",
          en: "Book",
        },
        role: {
          ar: "إدخال مؤقت",
          en: "Tentative insert",
        },
        detail: {
          ar: "الموعد يُدخل لكنه غير مرئي نهائيًا لغيره حتى الالتزام، وقيد فريد يحرس الوقت.",
          en: "Appointment inserted but not finally visible to others until commit; unique constraint guards the slot.",
        },
        examples: ["INSERT appointment"],
        hue: 220,
      },
      {
        id: "pay",
        label: {
          ar: "الدفع (Pay)",
          en: "Pay",
        },
        role: {
          ar: "فاتورة ترافق",
          en: "Invoice accompanies",
        },
        detail: {
          ar: "الفاتورة تُدخل في المعاملة نفسها؛ نجاحها أو فشلها مصير مشترك مع الحجز.",
          en: "Invoice inserted in the same transaction; its success or failure shares fate with booking.",
        },
        examples: ["INSERT invoice"],
        hue: 175,
      },
      {
        id: "commit",
        label: {
          ar: "الالتزام أو التراجع (Commit / Rollback)",
          en: "Commit / Rollback",
        },
        role: {
          ar: "الكل أو لا شيء",
          en: "All or nothing",
        },
        detail: {
          ar: "نجاح الكل التزام دائم، وفشل أي جزء تراجع كامل بلا بقايا نصفية.",
          en: "All succeeding commits durably; any part failing rolls back fully with no half remains.",
        },
        examples: ["COMMIT", "ROLLBACK"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · معاملة قصيرة تبدأ",
          en: "1 · Short transaction begins",
        },
        body: {
          ar: "المدخلات جاهزة والحجز والدفع وحدة واحدة.",
          en: "Input ready; booking and payment are one unit.",
        },
        nodeIndex: 0,
        payload: "BEGIN",
      },
      {
        title: {
          ar: "2 · موعد يُحجز مؤقتًا",
          en: "2 · Appointment tentatively booked",
        },
        body: {
          ar: "القيد الفريد يؤكد خلو وقت الطبيب.",
          en: "Unique constraint confirms doctor slot is free.",
        },
        nodeIndex: 1,
        payload: "slot reserved",
      },
      {
        title: {
          ar: "3 · الدفع يفشل",
          en: "3 · Payment fails",
        },
        body: {
          ar: "بطاقة مرفوضة داخل المعاملة قبل الالتزام.",
          en: "Card declined inside the transaction before commit.",
        },
        nodeIndex: 2,
        payload: "payment ✗",
      },
      {
        title: {
          ar: "4 · تراجع كامل نظيف",
          en: "4 · Clean full rollback",
        },
        body: {
          ar: "يختفي الموعد والفاتورة معًا؛ لا حجز يتيم ولا فاتورة يتيمة.",
          en: "Appointment and invoice vanish together; no orphan either way.",
        },
        nodeIndex: 3,
        payload: "ROLLBACK ✓",
      },
    ],
  },
  "database-fundamentals/concurrency-locking-mvcc-isolation": {
    title: {
      ar: "محاكاة: سباق حجز وجمود وحلّه",
      en: "Simulation: booking race, deadlock, and its cure",
    },
    intro: {
      ar: "انقر كل آلية لترى عملها، ثم شغّل سباق حجزين متزامنين حتى حسم آمن.",
      en: "Click each mechanism to see its work, then play two concurrent bookings to a safe decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "locks",
        label: {
          ar: "الأقفال (Locks)",
          en: "Locks",
        },
        role: {
          ar: "مشترك وحصري",
          en: "Shared and exclusive",
        },
        detail: {
          ar: "قراءة مشتركة وكتابة حصرية؛ قفل صف الموعد يحجز قراره لمعاملة واحدة.",
          en: "Shared reads, exclusive writes; locking the appointment row reserves its decision to one transaction.",
        },
        examples: ["FOR UPDATE"],
        hue: 265,
      },
      {
        id: "order",
        label: {
          ar: "ترتيب ثابت (Fixed Order)",
          en: "Fixed Order",
        },
        role: {
          ar: "يكسر دوائر الانتظار",
          en: "Breaks wait cycles",
        },
        detail: {
          ar: "موعد ثم فاتورة في كل مسار؛ لا دائرة انتظار تولد أصلًا.",
          en: "Appointment then invoice in every path; no wait cycle is born.",
        },
        examples: ["Appointment -> Invoice"],
        hue: 220,
      },
      {
        id: "snapshot",
        label: {
          ar: "لقطة MVCC (Snapshot)",
          en: "MVCC Snapshot",
        },
        role: {
          ar: "قراءة متسقة بلا حجب",
          en: "Consistent read, no blocking",
        },
        detail: {
          ar: "تقارير تقرأ نسخ لقطتها بينما حجوزات جديدة تكتب نسخًا أحدث.",
          en: "Reports read snapshot versions while new bookings write newer versions.",
        },
        examples: ["Snapshot"],
        hue: 175,
      },
      {
        id: "unique",
        label: {
          ar: "قيد فريد (Unique Constraint)",
          en: "Unique Constraint",
        },
        role: {
          ar: "حارس أخير بنيوي",
          en: "Structural last guard",
        },
        detail: {
          ar: "وقت طبيب واحد لا يُحجز مرتين مهما تزامنت الطلبات أو أخطأ التطبيق.",
          en: "One doctor slot cannot be booked twice however concurrent requests or app bugs are.",
        },
        examples: ["UNIQUE(doctor, time)"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حجزا الوقت نفسه يصلان",
          en: "1 · Two bookings for one slot arrive",
        },
        body: {
          ar: "طلبان متزامنان لطبيب ووقت واحدين.",
          en: "Two concurrent requests for one doctor and time.",
        },
        nodeIndex: 0,
        payload: "2 requests, 1 slot",
      },
      {
        title: {
          ar: "2 · قفل وقيد يحسمان",
          en: "2 · Lock and constraint decide",
        },
        body: {
          ar: "الأول يلتزم والثاني يصطدم بالقيد الفريد فيتراجع نظيفًا.",
          en: "First commits; second hits unique constraint and rolls back cleanly.",
        },
        nodeIndex: 3,
        payload: "1 booked, 1 rejected",
      },
      {
        title: {
          ar: "3 · إعادة محاولة بوقت آخر",
          en: "3 · Retry with another time",
        },
        body: {
          ar: "المرفوض يعرض وقتًا بديلًا ويحجز بأمان بلا تكرار.",
          en: "Rejected request offers alternative time and books safely without duplication.",
        },
        nodeIndex: 1,
        payload: "alternative booked",
      },
      {
        title: {
          ar: "4 · تقرير يقرأ لقطته",
          en: "4 · Report reads its snapshot",
        },
        body: {
          ar: "أرقام متسقة رغم حجوزات تتابع أثناء التقرير.",
          en: "Consistent numbers despite bookings continuing during the report.",
        },
        nodeIndex: 2,
        payload: "consistent report ✓",
      },
    ],
  },
  "database-fundamentals/recovery-wal-checkpoints-backup": {
    title: {
      ar: "محاكاة: التزام ينجو من انقطاع كهرباء",
      en: "Simulation: a commit surviving power loss",
    },
    intro: {
      ar: "انقر كل آلية لترى ضمانها، ثم شغّل عطلًا بعد الالتزام واسترجاعًا كاملًا.",
      en: "Click each mechanism to see its guarantee, then play a crash after commit and full recovery.",
    },
    layout: "flow",
    nodes: [
      {
        id: "wal",
        label: {
          ar: "سجل WAL",
          en: "WAL Log",
        },
        role: {
          ar: "يكتب قبل البيانات",
          en: "Writes before data",
        },
        detail: {
          ar: "وصف التعديل يسبق صفحة البيانات ويُجبر على القرص عند الالتزام.",
          en: "Change description precedes the data page and is forced to disk at commit.",
        },
        examples: ["Append", "Fsync"],
        hue: 265,
      },
      {
        id: "page",
        label: {
          ar: "صفحة البيانات (Data Page)",
          en: "Data Page",
        },
        role: {
          ar: "قد تتأخر بالذاكرة",
          en: "May lag in memory",
        },
        detail: {
          ar: "الصفحة المعدلة متسخة بالذاكرة وتكتب لاحقًا عند نقطة حفظ أو إخلاء.",
          en: "Modified page is dirty in memory, written later at checkpoint or eviction.",
        },
        examples: ["Dirty page"],
        hue: 220,
      },
      {
        id: "checkpoint",
        label: {
          ar: "نقطة الحفظ (Checkpoint)",
          en: "Checkpoint",
        },
        role: {
          ar: "تقدم بداية الاسترجاع",
          en: "Advances recovery start",
        },
        detail: {
          ar: "تكتب المتسخ دوريًا فيبدأ الاسترجاع منها لا من بداية التاريخ.",
          en: "Periodically writes dirty pages so recovery starts there, not from history's start.",
        },
        examples: ["Flush dirty"],
        hue: 175,
      },
      {
        id: "backup",
        label: {
          ar: "نسخة وسجلات مؤرشفة (Backup + Archive)",
          en: "Backup + Archive",
        },
        role: {
          ar: "عودة لنقطة زمنية",
          en: "Point-in-time return",
        },
        detail: {
          ar: "نسخة أساس وسجلات مؤرشفة تعيدان القاعدة لدقيقة قبل خطأ بشري.",
          en: "Base backup and archived logs restore to a minute before human error.",
        },
        examples: ["Base backup", "Archived WAL"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حجز يلتزم بسجله",
          en: "1 · Booking commits via its log",
        },
        body: {
          ar: "السجل على القرص والصفحة ما تزال بالذاكرة.",
          en: "Log on disk, page still in memory.",
        },
        nodeIndex: 0,
        payload: "COMMIT durable",
      },
      {
        title: {
          ar: "2 · كهرباء تنقطع",
          en: "2 · Power dies",
        },
        body: {
          ar: "الذاكرة تموت وصفحة البيانات لم تُكتب بعد.",
          en: "Memory dies; data page not yet written.",
        },
        nodeIndex: 1,
        payload: "crash",
      },
      {
        title: {
          ar: "3 · إقلاع وإعادة تشغيل",
          en: "3 · Startup and redo",
        },
        body: {
          ar: "الاسترجاع يعيد تطبيق السجل فيظهر الحجز كاملًا.",
          en: "Recovery replays the log; booking appears complete.",
        },
        nodeIndex: 2,
        payload: "redo ✓",
      },
      {
        title: {
          ar: "4 · غير الملتزم يتراجع",
          en: "4 · Uncommitted rolls back",
        },
        body: {
          ar: "نصف تعديلات معاملة أخرى تزال بلا أثر.",
          en: "Another transaction's half changes are removed without trace.",
        },
        nodeIndex: 3,
        payload: "undo ✓",
      },
    ],
  },
  "database-fundamentals/integrity-constraints-views-triggers": {
    title: {
      ar: "محاكاة: قواعد العيادة تحرسها القاعدة",
      en: "Simulation: clinic rules guarded by the database",
    },
    intro: {
      ar: "انقر كل حارس لترى قاعدته، ثم شغّل محاولات كتابة فاسدة تصدها الطبقات.",
      en: "Click each guard to see its rule, then play corrupt write attempts repelled by layers.",
    },
    layout: "stack",
    nodes: [
      {
        id: "constraints",
        label: {
          ar: "القيود الإعلانية (Constraints)",
          en: "Constraints",
        },
        role: {
          ar: "حارس أخير شامل",
          en: "Comprehensive last guard",
        },
        detail: {
          ar: "مفاتيح وفريد وفحص ومفاتيح خارجية ترفض الفاسد من أي كاتب كان.",
          en: "Keys, unique, check, and foreign keys reject corruption from any writer.",
        },
        examples: ["CHECK", "UNIQUE", "FK"],
        hue: 265,
      },
      {
        id: "views",
        label: {
          ar: "العروض والصلاحيات (Views)",
          en: "Views",
        },
        role: {
          ar: "رؤية محدودة لكل دور",
          en: "Limited view per role",
        },
        detail: {
          ar: "الاستقبال يرى مواعيد وأسماء فقط؛ الملاحظات الطبية خارج عرضه وصلاحيته.",
          en: "Reception sees appointments and names only; clinical notes are outside its view and permission.",
        },
        examples: ["reception_today"],
        hue: 220,
      },
      {
        id: "triggers",
        label: {
          ar: "محفزات التدقيق (Audit Triggers)",
          en: "Audit Triggers",
        },
        role: {
          ar: "أثر جانبي شامل",
          en: "Comprehensive side effect",
        },
        detail: {
          ar: "كل تغيير حالة يكتب سجل تدقيق تلقائيًا مهما كان مسار الكتابة.",
          en: "Every status change writes an audit record automatically whatever the write path.",
        },
        examples: ["AFTER UPDATE"],
        hue: 175,
      },
      {
        id: "app",
        label: {
          ar: "التطبيق (Application)",
          en: "Application",
        },
        role: {
          ar: "فحص أول لا وحيد",
          en: "First check, not only",
        },
        detail: {
          ar: "التطبيق يتحقق مبكرًا لتجربة لطيفة، لكن القاعدة تحسم عند أي تجاوز أو سباق.",
          en: "App validates early for friendly experience, but database decides on any bypass or race.",
        },
        examples: ["UX validation"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مبلغ سالب من سكربت",
          en: "1 · Negative amount from a script",
        },
        body: {
          ar: "قيد CHECK يرفضه رغم تجاوز التطبيق تمامًا.",
          en: "CHECK constraint rejects it despite bypassing the app entirely.",
        },
        nodeIndex: 0,
        payload: "rejected by CHECK",
      },
      {
        title: {
          ar: "2 · استقبال يطلب ملاحظات",
          en: "2 · Reception requests notes",
        },
        body: {
          ar: "عرضه لا يحويها وصلاحية الجدول مسحوبة منه.",
          en: "Its view lacks them and base-table permission is revoked.",
        },
        nodeIndex: 1,
        payload: "not visible",
      },
      {
        title: {
          ar: "3 · حالة موعد تتغير",
          en: "3 · Appointment status changes",
        },
        body: {
          ar: "محفز التدقيق يسجل من ومتى ومن أي حالة إلى أيها.",
          en: "Audit trigger records who, when, from which status to which.",
        },
        nodeIndex: 2,
        payload: "audit written",
      },
      {
        title: {
          ar: "4 · سباق حجز مزدوج",
          en: "4 · Double-booking race",
        },
        body: {
          ar: "فريد الطبيب والوقت يحسم لصالح واحد ويرفض الثاني نظيفًا.",
          en: "Doctor-time unique decides for one and cleanly rejects the second.",
        },
        nodeIndex: 0,
        payload: "single booking ✓",
      },
    ],
  },
  "database-fundamentals/database-security-access-control": {
    title: {
      ar: "محاكاة: طبقات أمن تحمي ملاحظة طبية",
      en: "Simulation: security layers protecting a clinical note",
    },
    intro: {
      ar: "انقر كل طبقة لترى تهديدها، ثم شغّل محاولات وصول مشروعة وخبيثة عبر الطبقات.",
      en: "Click each layer to see its threat, then play legitimate and malicious access attempts through the layers.",
    },
    layout: "stack",
    nodes: [
      {
        id: "auth",
        label: {
          ar: "المصادقة والأدوار (Auth & Roles)",
          en: "Auth & Roles",
        },
        role: {
          ar: "من أنت وما عملك؟",
          en: "Who are you, what is your job?",
        },
        detail: {
          ar: "هوية موثقة ودور ضيق: طبيب لا استقبال، وتقارير لا طبيب.",
          en: "Verified identity and narrow role: doctor not reception, reports not doctor.",
        },
        examples: ["Roles"],
        hue: 265,
      },
      {
        id: "rls",
        label: {
          ar: "أمن الصفوف (Row-Level Security)",
          en: "Row-Level Security",
        },
        role: {
          ar: "صفوفك فقط",
          en: "Only your rows",
        },
        detail: {
          ar: "سياسة قاعدة تصفي مرضى الطبيب وفرعه حتى لو نسي الاستعلام شرطه.",
          en: "Database policy filters doctor's patients and branch even if query forgets its condition.",
        },
        examples: ["Policy"],
        hue: 220,
      },
      {
        id: "params",
        label: {
          ar: "معاملات مربوطة (Bound Parameters)",
          en: "Bound Parameters",
        },
        role: {
          ar: "بيانات لا شيفرة",
          en: "Data, not code",
        },
        detail: {
          ar: "مدخل بحث خبيث يبقى قيمة نصية خاملة لا يغير معنى الاستعلام.",
          en: "Malicious search input stays an inert text value, never changing query meaning.",
        },
        examples: ["$1"],
        hue: 175,
      },
      {
        id: "crypto",
        label: {
          ar: "تشفير وتدقيق (Encryption & Audit)",
          en: "Encryption & Audit",
        },
        role: {
          ar: "مسروق غير مقروء ووصول مسجل",
          en: "Stolen unreadable, access logged",
        },
        detail: {
          ar: "نقل وسكون مشفران، وكل وصول حساس مسجل في تدقيق لا يعدله التطبيق.",
          en: "Transit and rest encrypted; every sensitive access logged in audit the app cannot modify.",
        },
        examples: ["TLS", "Audit"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طبيب يفتح ملاحظة مريضه",
          en: "1 · Doctor opens own patient's note",
        },
        body: {
          ar: "هوية ودور وسياسة صفوف تسمح بسلاسة.",
          en: "Identity, role, and row policy allow smoothly.",
        },
        nodeIndex: 0,
        payload: "allowed ✓",
      },
      {
        title: {
          ar: "2 · طبيب آخر يطلبها",
          en: "2 · Another doctor requests it",
        },
        body: {
          ar: "سياسة الصفوف تخفيها كأنها غير موجودة.",
          en: "Row policy hides it as if nonexistent.",
        },
        nodeIndex: 1,
        payload: "invisible",
      },
      {
        title: {
          ar: "3 · بحث بحقن خبيث",
          en: "3 · Search with malicious injection",
        },
        body: {
          ar: "المعامل المربوط يجعل نص الحقن قيمة خاملة.",
          en: "Bound parameter makes injection text an inert value.",
        },
        nodeIndex: 2,
        payload: "inert data",
      },
      {
        title: {
          ar: "4 · نسخة مسروقة مشفرة",
          en: "4 · Stolen backup encrypted",
        },
        body: {
          ar: "قرص مسروق بلا مفتاح منفصل لا يقرأ شيئًا، والوصول مسجل.",
          en: "Stolen disk without separate key reads nothing; access is logged.",
        },
        nodeIndex: 3,
        payload: "unreadable ✓",
      },
    ],
  },
  "database-fundamentals/distributed-databases-replication-sharding-cap": {
    title: {
      ar: "محاكاة: تقسيم شبكي يفرض اختيار CAP",
      en: "Simulation: a network partition forces a CAP choice",
    },
    intro: {
      ar: "انقر كل آلية لترى مقايضتها، ثم شغّل تقسيمًا بين فرعي عيادة وحسم حجز غرفة عمليات.",
      en: "Click each mechanism to see its trade-off, then play a partition between clinic branches deciding an operating-room booking.",
    },
    layout: "flow",
    nodes: [
      {
        id: "leader",
        label: {
          ar: "القائد والتابعون (Leader & Followers)",
          en: "Leader & Followers",
        },
        role: {
          ar: "كتابة واحدة وقراءة موزعة",
          en: "One writer, distributed reads",
        },
        detail: {
          ar: "قائد يكتب وتابعون يقرأون وينوبون، بتأخر نسخ يجب احترامه في قراءة ما بعد كتابة.",
          en: "Leader writes, followers read and take over, with lag respected in read-after-write.",
        },
        examples: ["Replication lag"],
        hue: 265,
      },
      {
        id: "shard",
        label: {
          ar: "التجزئة (Sharding)",
          en: "Sharding",
        },
        role: {
          ar: "تقسيم بمفتاح متوازن",
          en: "Partition by balanced key",
        },
        detail: {
          ar: "بيانات موزعة بمفتاح لا يصنع نقطة ساخنة، واستعلام عابر للأجزاء مكلف.",
          en: "Data spread by a key creating no hot spot; cross-shard queries are costly.",
        },
        examples: ["Shard key"],
        hue: 220,
      },
      {
        id: "partition",
        label: {
          ar: "التقسيم الشبكي (Partition)",
          en: "Partition",
        },
        role: {
          ar: "لحظة الحقيقة",
          en: "Moment of truth",
        },
        detail: {
          ar: "انقطاع اتصال فرعين يجبر اختيار اتساق قوي أو توافر كامل لا كليهما.",
          en: "Branch disconnection forces strong consistency or full availability, not both.",
        },
        examples: ["CAP"],
        hue: 175,
      },
      {
        id: "quorum",
        label: {
          ar: "النصاب (Quorum)",
          en: "Quorum",
        },
        role: {
          ar: "أغلبية تتقاطع حديثًا",
          en: "Majorities intersect fresh",
        },
        detail: {
          ar: "قراءة وكتابة بأغلبية تتقاطعان حتمًا في نسخة تحمل أحدث التزام.",
          en: "Majority read and write necessarily intersect at a replica holding latest commit.",
        },
        examples: ["R+W>N"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فرعان يعملان طبيعيًا",
          en: "1 · Two branches work normally",
        },
        body: {
          ar: "نسخ وتجزئة يخدمان قراءة وكتابة موزعة بلا تقسيم.",
          en: "Replication and sharding serve distributed reads and writes without partition.",
        },
        nodeIndex: 0,
        payload: "healthy cluster",
      },
      {
        title: {
          ar: "2 · شبكة تنقطع بينهما",
          en: "2 · Network partitions them",
        },
        body: {
          ar: "كل فرع يرى نفسه حيًا والآخر ميتًا ظاهريًا.",
          en: "Each branch sees itself alive and the other apparently dead.",
        },
        nodeIndex: 2,
        payload: "partition!",
      },
      {
        title: {
          ar: "3 · حجز غرفة عمليات يصل الطرفين",
          en: "3 · Operating-room booking reaches both",
        },
        body: {
          ar: "قبول الطرفين حجز مزدوج خطير؛ رفض طرف اتساق آمن.",
          en: "Accepting both is dangerous double booking; rejecting one side is safe consistency.",
        },
        nodeIndex: 2,
        payload: "choose consistency",
      },
      {
        title: {
          ar: "4 · نصاب يحسم وشبكة تعود",
          en: "4 · Quorum decides, network heals",
        },
        body: {
          ar: "أغلبية تلتزم وأقلية ترفض، وعند عودة الشبكة تاريخ واحد متسق.",
          en: "Majority commits, minority rejects; on healing, one consistent history.",
        },
        nodeIndex: 3,
        payload: "consistent ✓",
      },
    ],
  },
  "database-fundamentals/nosql-data-modeling-patterns": {
    title: {
      ar: "محاكاة: وثيقة موعد تجيب بوصول واحد",
      en: "Simulation: an appointment document answering in one access",
    },
    intro: {
      ar: "انقر كل جزء وثيقة لترى قرار نمذجته، ثم شغّل عرض موعد كامل بلا ربط.",
      en: "Click each document part to see its modeling decision, then play a full appointment display with no joins.",
    },
    layout: "tree",
    nodes: [
      {
        id: "doc",
        label: {
          ar: "وثيقة الموعد (Appointment Document)",
          en: "Appointment Document",
        },
        role: {
          ar: "جذر يقرأ دفعة واحدة",
          en: "Root read in one fetch",
        },
        detail: {
          ar: "وثيقة واحدة تحمل كل ما يحتاجه عرض الموعد، مصممة من سؤال العرض نفسه.",
          en: "One document carrying everything appointment display needs, designed from the display question itself.",
        },
        examples: ["_id: 501"],
        hue: 265,
      },
      {
        id: "embed",
        label: {
          ar: "بنود مضمنة (Embedded Items)",
          en: "Embedded Items",
        },
        role: {
          ar: "محدودة ومملوكة",
          en: "Bounded and owned",
        },
        detail: {
          ar: "خدمات الموعد صغيرة محدودة تقرأ معه دائمًا فتضمّن داخله.",
          en: "Appointment services are small, bounded, always read with it, so embedded inside.",
        },
        examples: ["services[]"],
        hue: 220,
      },
      {
        id: "ref",
        label: {
          ar: "إشارات هوية (References)",
          en: "References",
        },
        role: {
          ar: "مشترك مستقل",
          en: "Shared and independent",
        },
        detail: {
          ar: "مريض وطبيب بمعرفين؛ حقائقهما الكاملة تعيش في وثائقهما المستقلة.",
          en: "Patient and doctor by IDs; their full facts live in their own documents.",
        },
        examples: ["patient_id", "doctor_id"],
        hue: 175,
      },
      {
        id: "dup",
        label: {
          ar: "أسماء مكررة محسوبة (Calculated Names)",
          en: "Calculated Names",
        },
        role: {
          ar: "عرض سريع بقدم مقبول",
          en: "Fast display, accepted staleness",
        },
        detail: {
          ar: "اسما عرض مكرران لقراءة واحدة، بخطة تحديث مواعيد مستقبلية عند إعادة تسمية.",
          en: "Display names duplicated for one read, with future-appointment update plan on rename.",
        },
        examples: ["patient_name"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سؤال عرض يصل",
          en: "1 · Display question arrives",
        },
        body: {
          ar: "اعرض موعد 501 كاملًا للمريض والاستقبال.",
          en: "Show appointment 501 fully for patient and reception.",
        },
        nodeIndex: 0,
        payload: "appointment 501",
      },
      {
        title: {
          ar: "2 · وثيقة واحدة تُجلب",
          en: "2 · One document fetched",
        },
        body: {
          ar: "لا ربط ولا استعلامات متتابعة؛ وصول واحد يكفي.",
          en: "No joins or sequential queries; one access suffices.",
        },
        nodeIndex: 1,
        payload: "1 fetch",
      },
      {
        title: {
          ar: "3 · أسماء جاهزة بلا بحث",
          en: "3 · Names ready without lookup",
        },
        body: {
          ar: "أسماء عرض مكررة محسوبة تظهر فورًا.",
          en: "Calculated duplicated display names appear instantly.",
        },
        nodeIndex: 3,
        payload: "names shown",
      },
      {
        title: {
          ar: "4 · حقائق كاملة عند الحاجة فقط",
          en: "4 · Full facts only when needed",
        },
        body: {
          ar: "ملف مريض كامل يجلب بإشارته عند طلب حقيقي فقط.",
          en: "Full patient file fetched by reference only on real need.",
        },
        nodeIndex: 2,
        payload: "reference on demand ✓",
      },
    ],
  },
  "database-fundamentals/oltp-olap-warehousing-star-schema": {
    title: {
      ar: "محاكاة: من حجوزات يومية إلى إيراد شهري",
      en: "Simulation: from daily bookings to monthly revenue",
    },
    intro: {
      ar: "انقر كل مكوّن لترى دوره، ثم شغّل رحلة بيانات عيادة من إنتاج إلى قرار إداري.",
      en: "Click each component to see its role, then play clinic data's journey from production to management decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "oltp",
        label: {
          ar: "إنتاج OLTP",
          en: "OLTP Production",
        },
        role: {
          ar: "حجوزات قصيرة مطبعة",
          en: "Short normalized bookings",
        },
        detail: {
          ar: "قاعدة تشغيل بقيود ومعاملات قصيرة تخدم مرضى اليوم بلا تحليل ثقيل.",
          en: "Operational database with constraints and short transactions serving today's patients without heavy analysis.",
        },
        examples: ["Bookings"],
        hue: 265,
      },
      {
        id: "etl",
        label: {
          ar: "خط نقل ETL",
          en: "ETL Pipeline",
        },
        role: {
          ar: "استخراج وتحويل وفحص",
          en: "Extract, transform, check",
        },
        detail: {
          ar: "نقل ليلي يوحد أسماء ويفحص مجاميع ويعزل فاسدًا ويسجل نسب كل دفعة.",
          en: "Nightly pipeline unifying names, checking sums, quarantining corrupt rows, recording lineage per batch.",
        },
        examples: ["Quality checks"],
        hue: 220,
      },
      {
        id: "star",
        label: {
          ar: "مخطط نجمي (Star Schema)",
          en: "Star Schema",
        },
        role: {
          ar: "حقائق وأبعاد",
          en: "Facts and dimensions",
        },
        detail: {
          ar: "حقائق إيراد وانتظار حولها أبعاد تاريخ وتخصص وفرع لربط تحليلي بسيط.",
          en: "Revenue and wait facts surrounded by date, specialty, branch dimensions for simple analytical joins.",
        },
        examples: ["Fact", "Dimensions"],
        hue: 175,
      },
      {
        id: "olap",
        label: {
          ar: "تحليل OLAP",
          en: "OLAP Analysis",
        },
        role: {
          ar: "تجميع سنوات بسرعة",
          en: "Years aggregated fast",
        },
        detail: {
          ar: "عمودي وتقسيم يجمعان ملايين حقائق بأعمدة لازمة فقط لقرار شهري.",
          en: "Columnar and partitioning aggregate millions of facts with only needed columns for monthly decisions.",
        },
        examples: ["Monthly revenue"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حجوزات يوم تتراكم",
          en: "1 · Daily bookings accumulate",
        },
        body: {
          ar: "إنتاج مطبع يسجل مواعيد وفواتير بقيود صارمة.",
          en: "Normalized production records appointments and invoices with strict constraints.",
        },
        nodeIndex: 0,
        payload: "daily OLTP",
      },
      {
        title: {
          ar: "2 · نقل ليلي مفحوص",
          en: "2 · Checked nightly pipeline",
        },
        body: {
          ar: "تحويل وفحوص مجاميع وعزل فاسد قبل تحميل مستودع.",
          en: "Transform, sum checks, quarantine before warehouse load.",
        },
        nodeIndex: 1,
        payload: "batch verified",
      },
      {
        title: {
          ar: "3 · حقائق وأبعاد تحمل",
          en: "3 · Facts and dimensions load",
        },
        body: {
          ar: "مقاييس ومفاتيح أبعاد جاهزة لتجميع بسيط.",
          en: "Measures and dimension keys ready for simple aggregation.",
        },
        nodeIndex: 2,
        payload: "star loaded",
      },
      {
        title: {
          ar: "4 · قرار إيراد شهري",
          en: "4 · Monthly revenue decision",
        },
        body: {
          ar: "إدارة ترى اتجاه تخصصات موثوق النسب بلا إبطاء حجوزات.",
          en: "Management sees trusted-lineage specialty trends without slowing bookings.",
        },
        nodeIndex: 3,
        payload: "decision ✓",
      },
    ],
  },
  "database-fundamentals/database-operations-ha-migrations-monitoring": {
    title: {
      ar: "محاكاة: عطل قائد وتجاوز فشل مجرب",
      en: "Simulation: leader failure and practiced failover",
    },
    intro: {
      ar: "انقر كل آلية تشغيل لترى خطرها، ثم شغّل عطل قائد عيادة حتى عودة حجوزات.",
      en: "Click each operations mechanism to see its danger, then play a clinic leader failure until bookings return.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pool",
        label: {
          ar: "مجمع الاتصالات (Pool)",
          en: "Pool",
        },
        role: {
          ar: "حد ومهلة يحميان",
          en: "Bound and timeout protect",
        },
        detail: {
          ar: "طلبات كثيرة تشارك اتصالات قليلة بانتظار مهذب بدل إغراق قاعدة.",
          en: "Many requests share few connections with polite queue instead of flooding database.",
        },
        examples: ["Max 50"],
        hue: 265,
      },
      {
        id: "leader",
        label: {
          ar: "القائد (Leader)",
          en: "Leader",
        },
        role: {
          ar: "يكتب ويرسل سجلًا",
          en: "Writes and streams log",
        },
        detail: {
          ar: "قائد حجوزات يرسل سجل تغييرات باستمرار لاحتياطية ساخنة.",
          en: "Booking leader continuously streams change log to hot standby.",
        },
        examples: ["WAL stream"],
        hue: 220,
      },
      {
        id: "standby",
        label: {
          ar: "احتياطية ساخنة (Hot Standby)",
          en: "Hot Standby",
        },
        role: {
          ar: "جاهزة ترقية",
          en: "Ready to promote",
        },
        detail: {
          ar: "نسخة محدثة بثوانٍ تترقى بانتخاب يمنع قائدين عند عطل.",
          en: "Seconds-fresh copy promoting via election preventing two leaders on failure.",
        },
        examples: ["Election"],
        hue: 175,
      },
      {
        id: "monitor",
        label: {
          ar: "مراقبة وإنذار (Monitoring)",
          en: "Monitoring",
        },
        role: {
          ar: "أثر وخطوة ومالك",
          en: "Impact, step, owner",
        },
        detail: {
          ar: "مؤشرات ذهبية وتأخر نسخ تنذر بتصرف واضح لا ضجيج مكتوم.",
          en: "Golden signals and lag alert with clear action, not muted noise.",
        },
        examples: ["Golden signals"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ذروة حجوزات طبيعية",
          en: "1 · Normal booking peak",
        },
        body: {
          ar: "مجمع يصف طلبات وقائد يكتب واحتياطية تلحق بثوانٍ.",
          en: "Pool queues requests, leader writes, standby lags by seconds.",
        },
        nodeIndex: 0,
        payload: "healthy peak",
      },
      {
        title: {
          ar: "2 · قائد يسقط فجأة",
          en: "2 · Leader suddenly falls",
        },
        body: {
          ar: "مراقبة تنذر بأثر ومالك وخطوة أولى فورًا.",
          en: "Monitoring alerts with impact, owner, and first step immediately.",
        },
        nodeIndex: 3,
        payload: "alert: leader down",
      },
      {
        title: {
          ar: "3 · احتياطية تترقى بانتخاب",
          en: "3 · Standby promotes by election",
        },
        body: {
          ar: "نصاب يمنع قائدًا ثانيًا ونقطة ثابتة توجه تطبيقًا لجديد.",
          en: "Quorum prevents second leader; stable endpoint routes app to new one.",
        },
        nodeIndex: 2,
        payload: "new leader",
      },
      {
        title: {
          ar: "4 · حجوزات تعود بزمن مقاس",
          en: "4 · Bookings return, time measured",
        },
        body: {
          ar: "تمرين سابق جعل العودة دقائق موثقة لا مفاجأة مرتجلة.",
          en: "Prior drill made return documented minutes, not improvised surprise.",
        },
        nodeIndex: 1,
        payload: "recovered ✓",
      },
    ],
  },
  "database-fundamentals/choosing-database-design-review": {
    title: {
      ar: "محاكاة: مراجعة تصميم عيادة بقائمة فحص",
      en: "Simulation: reviewing a clinic design by checklist",
    },
    intro: {
      ar: "انقر كل محور مراجعة لترى أدلته، ثم شغّل مراجعة تصميم من سلامة إلى تشغيل.",
      en: "Click each review axis to see its evidence, then play a design review from integrity to operations.",
    },
    layout: "stack",
    nodes: [
      {
        id: "integrity",
        label: {
          ar: "السلامة (Integrity)",
          en: "Integrity",
        },
        role: {
          ar: "مفاتيح وقيود وتطبيع",
          en: "Keys, constraints, normalization",
        },
        detail: {
          ar: "كل قاعدة عمل بقيد إعلاني أو تكرار موثق بخطة اتساق.",
          en: "Every business rule with declarative constraint or documented duplication plan.",
        },
        examples: ["CHECK", "UNIQUE"],
        hue: 265,
      },
      {
        id: "performance",
        label: {
          ar: "الأداء (Performance)",
          en: "Performance",
        },
        role: {
          ar: "فهارس بأسئلة مقاسة",
          en: "Indexes by measured questions",
        },
        detail: {
          ar: "خطة تنفيذ مقاسة وفهارس مركبة بأسئلة حقيقية وفهارس ميتة محذوفة.",
          en: "Measured execution plan, composite indexes by real questions, dead indexes dropped.",
        },
        examples: ["EXPLAIN ANALYZE"],
        hue: 220,
      },
      {
        id: "security",
        label: {
          ar: "الأمن (Security)",
          en: "Security",
        },
        role: {
          ar: "أدوار وصفوف وحقن",
          en: "Roles, rows, injection",
        },
        detail: {
          ar: "حساب ضيق وأمن صفوف مختبر بحسابين ومعاملات مربوطة بلا استثناء.",
          en: "Narrow account, row security tested with two accounts, bound parameters without exception.",
        },
        examples: ["RLS", "$1"],
        hue: 175,
      },
      {
        id: "ops",
        label: {
          ar: "التشغيل (Operations)",
          en: "Operations",
        },
        role: {
          ar: "استعادة ومراقبة وتجاوز",
          en: "Restore, monitoring, failover",
        },
        detail: {
          ar: "استعادة مجربة بتاريخ وإنذارات قابلة للتصرف وتجاوز فشل ممارس.",
          en: "Restore tested with date, actionable alerts, practiced failover.",
        },
        examples: ["Restore drill"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سلامة تراجع أولًا",
          en: "1 · Integrity reviewed first",
        },
        body: {
          ar: "مفاتيح وقيود وتكرار موثق لكل قاعدة عمل.",
          en: "Keys, constraints, documented duplication per business rule.",
        },
        nodeIndex: 0,
        payload: "integrity ✓",
      },
      {
        title: {
          ar: "2 · أداء يقاس لا يخمن",
          en: "2 · Performance measured, not guessed",
        },
        body: {
          ar: "خطط فعلية وفهارس بأسئلة حقيقية لا لكل عمود.",
          en: "Actual plans and indexes by real questions, not per column.",
        },
        nodeIndex: 1,
        payload: "measured ✓",
      },
      {
        title: {
          ar: "3 · أمن يختبر بحسابين",
          en: "3 · Security tested with two accounts",
        },
        body: {
          ar: "من يجب أن يرى ومن يجب ألا يرى كلاهما مختبر.",
          en: "Who must see and who must not are both tested.",
        },
        nodeIndex: 2,
        payload: "two-account ✓",
      },
      {
        title: {
          ar: "4 · تشغيل يثبت باستعادة",
          en: "4 · Operations proven by restore",
        },
        body: {
          ar: "استعادة وتجاوز فشل مجربان بتاريخ وزمن موثقين.",
          en: "Restore and failover practiced with documented date and time.",
        },
        nodeIndex: 3,
        payload: "review passed ✓",
      },
    ],
  },
  "database-fundamentals/capstone-clinic-database": {
    title: {
      ar: "محاكاة: مشروع عيادة من متطلبات إلى شهادة",
      en: "Simulation: clinic project from requirements to certificate",
    },
    intro: {
      ar: "انقر كل مرحلة مشروع لترى دليلها، ثم شغّل رحلة بناء قاعدة عيادة متكاملة حتى روبرك 100.",
      en: "Click each project stage to see its evidence, then play building a complete clinic database to the 100-point rubric.",
    },
    layout: "flow",
    nodes: [
      {
        id: "model",
        label: {
          ar: "نمذجة وتطبيع (Modeling)",
          en: "Modeling",
        },
        role: {
          ar: "ER ومخطط BCNF",
          en: "ER and BCNF schema",
        },
        detail: {
          ar: "متطلبات واستثناءات ومخطط كاردينالية وتحويل مطبع أو تكرار موثق مبرر.",
          en: "Requirements, exceptions, cardinality diagram, normalized mapping or justified documented duplication.",
        },
        examples: ["ER diagram"],
        hue: 265,
      },
      {
        id: "build",
        label: {
          ar: "بناء وقيود وفهارس (Build)",
          en: "Build",
        },
        role: {
          ar: "DDL وخطط مقاسة",
          en: "DDL and measured plans",
        },
        detail: {
          ar: "سكربت إعادة بناء بقيود إعلانية وفهارس مركبة وخطط تنفيذ قبل وبعد.",
          en: "Rebuild script with declarative constraints, composite indexes, before/after execution plans.",
        },
        examples: ["EXPLAIN"],
        hue: 220,
      },
      {
        id: "secure",
        label: {
          ar: "حجز آمن وأمن (Secure Booking)",
          en: "Secure Booking",
        },
        role: {
          ar: "سباق وحقن وصفوف",
          en: "Race, injection, rows",
        },
        detail: {
          ar: "معاملة ذرية بفريد وإلغاء تكرار، وأمن صفوف مختبر بحسابين وحقن خامل.",
          en: "Atomic transaction with unique and idempotency; row security two-account tested; injection inert.",
        },
        examples: ["Race test", "RLS test"],
        hue: 175,
      },
      {
        id: "operate",
        label: {
          ar: "تشغيل واستعادة (Operations)",
          en: "Operations",
        },
        role: {
          ar: "نسخ مجرب ومراقبة",
          en: "Tested backup and monitoring",
        },
        detail: {
          ar: "استعادة موثقة بزمن وصفوف وإنذارات مالك وخطوة وقرارات معلنة الحدود.",
          en: "Documented restore with time and rows, owned alerts, decisions with declared limits.",
        },
        examples: ["Restore log"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · متطلبات تصبح مخططًا",
          en: "1 · Requirements become a diagram",
        },
        body: {
          ar: "استثناءات عمل ترسم كاردينالية ومشاركة بلا غموض.",
          en: "Business exceptions draw cardinality and participation unambiguously.",
        },
        nodeIndex: 0,
        payload: "ER agreed",
      },
      {
        title: {
          ar: "2 · مخطط يبنى ويقاس",
          en: "2 · Schema built and measured",
        },
        body: {
          ar: "قيود وفهارس وخطط تنفيذ تثبت سلامة وأداء.",
          en: "Constraints, indexes, and plans prove integrity and performance.",
        },
        nodeIndex: 1,
        payload: "plans measured",
      },
      {
        title: {
          ar: "3 · سباق وحقن يختبران",
          en: "3 · Race and injection tested",
        },
        body: {
          ar: "حجز واحد ينجح وحقن خامل وفرع آخر غير مرئي.",
          en: "One booking succeeds, injection inert, other branch invisible.",
        },
        nodeIndex: 2,
        payload: "tests pass",
      },
      {
        title: {
          ar: "4 · استعادة وعرض وشهادة",
          en: "4 · Restore, presentation, certificate",
        },
        body: {
          ar: "روبرك 100 بأدلة وبوابة 60% وحدود معلنة بثقة.",
          en: "100-point rubric with evidence, 60% gate, limits declared confidently.",
        },
        nodeIndex: 3,
        payload: "certificate ✓",
      },
    ],
  },
};
