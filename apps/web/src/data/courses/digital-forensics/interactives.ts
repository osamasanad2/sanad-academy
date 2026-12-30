import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Digital Forensics lessons. */
export const digitalForensicsLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "digital-forensics/what-is-digital-forensics-legal-frame": {
    title: {
      ar: "محاكاة: سلسلة الحيازة من الضبط إلى المحكمة (Chain of Custody Simulation)",
      en: "Simulation: chain of custody from seizure to court",
    },
    intro: {
      ar: "تابع قرصًا مضبوطًا عبر ملصق وختم ونقل وتصوير وتحليل على نسخة، ولاحظ كيف تغلق كل خطوة موثقة باب طعن.",
      en: "Follow a seized disk through label, seal, transfer, imaging, and copy analysis, and see how each documented step closes a challenge door.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "ضبط وتوثيق (Seizure)",
          en: "Seizure",
        },
        role: {
          ar: "تصوير وملصق ووقت",
          en: "Photograph, label, time",
        },
        detail: {
          ar: "يصور الجهاز وحالته وساعته قبل لمسه، ويلصق رقم قضية وقطعة ووصفًا ورقمًا تسلسليًا واسم من ضبطه ومكانه ووقته.",
          en: "Device, state, and clock are photographed before touching; case/item numbers, description, serial, seizer, place, and time are labeled.",
        },
        examples: ["DF-001-01", "photo", "clock offset"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "ختم وحفظ (Seal & Store)",
          en: "Seal & store",
        },
        role: {
          ar: "كيس مختوم وخزنة",
          en: "Sealed bag and safe",
        },
        detail: {
          ar: "يوضع القرص في كيس أدلة مختوم برقم ختم مسجل، ويحفظ بخزنة وصولها مقيد ومسجل، فلا فترة مجهولة المسؤول.",
          en: "Disk goes into a sealed evidence bag with recorded seal number, stored in an access-logged safe; no period lacks a known custodian.",
        },
        examples: ["seal #", "safe", "access log"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "نقل موثق (Transfer)",
          en: "Transfer",
        },
        role: {
          ar: "من، إلى، متى، لماذا",
          en: "From, to, when, why",
        },
        detail: {
          ar: "كل نقل سطر حيازة: مسلّم ومستلم ووقت وغرض وتأكيد ختم سليم. فجوة واحدة تفتح طعن عبث.",
          en: "Every transfer is a custody line: giver, receiver, time, purpose, intact-seal confirmation. One gap opens a tampering challenge.",
        },
        examples: ["from → to", "seal intact"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تصوير وبصمة (Image & Hash)",
          en: "Image & hash",
        },
        role: {
          ar: "نسخة بتًا ببت وبصمة",
          en: "Bit-for-bit copy and hash",
        },
        detail: {
          ar: "عبر مانع كتابة تصنع صورة جنائية وتحسب بصمة SHA-256 للأصل والصورة فتتطابقان، ثم يعود الأصل مختومًا للخزنة.",
          en: "Through a write blocker a forensic image is made; SHA-256 of original and image match, then the original returns sealed to the safe.",
        },
        examples: ["write blocker", "SHA-256 match"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تحليل وعرض (Analyze & Present)",
          en: "Analyze & present",
        },
        role: {
          ar: "نسخة عمل وتقرير",
          en: "Working copy and report",
        },
        detail: {
          ar: "التحليل على نسخة عمل فقط، وكل استنتاج يحيل لأثر وبصمة وسجل حيازة مغلق، فيصمد الدليل أمام سؤال: أين كان ومن لمسه؟",
          en: "Analysis uses a working copy only; each conclusion cites artifact, hash, and closed custody log, so evidence withstands: where was it, who touched it?",
        },
        examples: ["working copy", "report"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ضبط وتوثيق (Seizure)",
          en: "1 · Seizure",
        },
        body: {
          ar: "يصور الجهاز وحالته وساعته قبل لمسه، ويلصق رقم قضية وقطعة ووصفًا ورقمًا تسلسليًا واسم من ضبطه ومكانه ووقته.",
          en: "Device, state, and clock are photographed before touching; case/item numbers, description, serial, seizer, place, and time are labeled.",
        },
        nodeIndex: 0,
        payload: "seized + photographed",
      },
      {
        title: {
          ar: "2 · ختم وحفظ (Seal & Store)",
          en: "2 · Seal & store",
        },
        body: {
          ar: "يوضع القرص في كيس أدلة مختوم برقم ختم مسجل، ويحفظ بخزنة وصولها مقيد ومسجل، فلا فترة مجهولة المسؤول.",
          en: "Disk goes into a sealed evidence bag with recorded seal number, stored in an access-logged safe; no period lacks a known custodian.",
        },
        nodeIndex: 1,
        payload: "sealed in safe",
      },
      {
        title: {
          ar: "3 · نقل موثق (Transfer)",
          en: "3 · Transfer",
        },
        body: {
          ar: "كل نقل سطر حيازة: مسلّم ومستلم ووقت وغرض وتأكيد ختم سليم. فجوة واحدة تفتح طعن عبث.",
          en: "Every transfer is a custody line: giver, receiver, time, purpose, intact-seal confirmation. One gap opens a tampering challenge.",
        },
        nodeIndex: 2,
        payload: "transferred, seal intact",
      },
      {
        title: {
          ar: "4 · تصوير وبصمة (Image & Hash)",
          en: "4 · Image & hash",
        },
        body: {
          ar: "عبر مانع كتابة تصنع صورة جنائية وتحسب بصمة SHA-256 للأصل والصورة فتتطابقان، ثم يعود الأصل مختومًا للخزنة.",
          en: "Through a write blocker a forensic image is made; SHA-256 of original and image match, then the original returns sealed to the safe.",
        },
        nodeIndex: 3,
        payload: "imaged, hash match ✓",
      },
      {
        title: {
          ar: "5 · تحليل وعرض (Analyze & Present)",
          en: "5 · Analyze & present",
        },
        body: {
          ar: "التحليل على نسخة عمل فقط، وكل استنتاج يحيل لأثر وبصمة وسجل حيازة مغلق، فيصمد الدليل أمام سؤال: أين كان ومن لمسه؟",
          en: "Analysis uses a working copy only; each conclusion cites artifact, hash, and closed custody log, so evidence withstands: where was it, who touched it?",
        },
        nodeIndex: 4,
        payload: "defensible report ✓",
      },
    ],
  },
  "digital-forensics/evidence-types-order-of-volatility": {
    title: {
      ar: "محاكاة: ترتيب التطاير عند جهاز يعمل (Order of Volatility)",
      en: "Simulation: order of volatility at a running machine",
    },
    intro: {
      ar: "جهاز مشفر يعمل وجلسة مفتوحة وكاميرا تنتهي بعد أسبوع: رتب جمعك من الأسرع اختفاءً ولاحظ ما يموت بالإطفاء وما يموت بالاحتفاظ.",
      en: "Encrypted running machine, open session, camera expiring in a week: order collection from fastest-vanishing and see what dies at power-off vs retention.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "ذاكرة RAM",
          en: "RAM",
        },
        role: {
          ar: "تموت بالإطفاء فورًا",
          en: "Dies instantly at power-off",
        },
        detail: {
          ar: "عمليات واتصالات ومفتاح تشفير وجلسة مفتوحة في ذاكرة فقط؛ التقاط موثق أولًا قبل أي إطفاء.",
          en: "Processes, connections, encryption key, and open session live only in memory; documented capture first before any power-off.",
        },
        examples: ["processes", "key", "session"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "حالة شبكة وشاشة",
          en: "Network & screen",
        },
        role: {
          ar: "دقائق وتختفي",
          en: "Minutes, then gone",
        },
        detail: {
          ar: "اتصالات مفتوحة ومحادثة شاشة تصور وتوثق بساعة جهاز مقابل وقت حقيقي قبل فصل أو إغلاق.",
          en: "Open connections and screen chat are photographed and documented with device-vs-real clock before disconnect or close.",
        },
        examples: ["connections", "screen photo"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "طلب حفظ عاجل",
          en: "Urgent hold",
        },
        role: {
          ar: "كاميرا وسحابة تنتهيان",
          en: "Camera and cloud expire",
        },
        detail: {
          ar: "كاميرا 7 أيام وسحابة 30 يومًا تطلب حفظهما قانونيًا في أول يوم، لا بعد انتهاء تحليل قرص.",
          en: "Seven-day camera and 30-day cloud get legal preservation requests on day one, not after disk analysis ends.",
        },
        examples: ["CCTV 7d", "cloud 30d"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تصوير قرص",
          en: "Disk imaging",
        },
        role: {
          ar: "دائم نسبيًا وينتظر",
          en: "Relatively persistent, waits",
        },
        detail: {
          ar: "قرص عبر مانع كتابة بصورة وبصمة بعد حفظ متطاير؛ أهميته عالية لكن عمره أطول فلا يسبق ذاكرة.",
          en: "Disk imaged via write blocker with hash after volatile preservation; highly important but longer-lived, so it does not precede memory.",
        },
        examples: ["write blocker", "E01"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "هاتف وورق",
          en: "Phone & paper",
        },
        role: {
          ar: "حفظ وعزل وتوثيق",
          en: "Preserve, isolate, document",
        },
        detail: {
          ar: "هاتف مقفل يشحن ويعزل إشارة بلا تجريب رمز، وورقة بجانب لوحة تصور قبل لمس وبتصريح يشملها.",
          en: "Locked phone is charged and signal-isolated with no PIN guessing; a note by the keyboard is photographed before touching, within authorization.",
        },
        examples: ["Faraday", "no PIN guess"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ذاكرة RAM",
          en: "1 · RAM",
        },
        body: {
          ar: "عمليات واتصالات ومفتاح تشفير وجلسة مفتوحة في ذاكرة فقط؛ التقاط موثق أولًا قبل أي إطفاء.",
          en: "Processes, connections, encryption key, and open session live only in memory; documented capture first before any power-off.",
        },
        nodeIndex: 0,
        payload: "RAM first",
      },
      {
        title: {
          ar: "2 · حالة شبكة وشاشة",
          en: "2 · Network & screen",
        },
        body: {
          ar: "اتصالات مفتوحة ومحادثة شاشة تصور وتوثق بساعة جهاز مقابل وقت حقيقي قبل فصل أو إغلاق.",
          en: "Open connections and screen chat are photographed and documented with device-vs-real clock before disconnect or close.",
        },
        nodeIndex: 1,
        payload: "network + screen",
      },
      {
        title: {
          ar: "3 · طلب حفظ عاجل",
          en: "3 · Urgent hold",
        },
        body: {
          ar: "كاميرا 7 أيام وسحابة 30 يومًا تطلب حفظهما قانونيًا في أول يوم، لا بعد انتهاء تحليل قرص.",
          en: "Seven-day camera and 30-day cloud get legal preservation requests on day one, not after disk analysis ends.",
        },
        nodeIndex: 2,
        payload: "hold requested",
      },
      {
        title: {
          ar: "4 · تصوير قرص",
          en: "4 · Disk imaging",
        },
        body: {
          ar: "قرص عبر مانع كتابة بصورة وبصمة بعد حفظ متطاير؛ أهميته عالية لكن عمره أطول فلا يسبق ذاكرة.",
          en: "Disk imaged via write blocker with hash after volatile preservation; highly important but longer-lived, so it does not precede memory.",
        },
        nodeIndex: 3,
        payload: "disk imaged",
      },
      {
        title: {
          ar: "5 · هاتف وورق",
          en: "5 · Phone & paper",
        },
        body: {
          ar: "هاتف مقفل يشحن ويعزل إشارة بلا تجريب رمز، وورقة بجانب لوحة تصور قبل لمس وبتصريح يشملها.",
          en: "Locked phone is charged and signal-isolated with no PIN guessing; a note by the keyboard is photographed before touching, within authorization.",
        },
        nodeIndex: 4,
        payload: "preserved safely",
      },
    ],
  },
  "digital-forensics/acquisition-imaging-write-blocking": {
    title: {
      ar: "محاكاة: تصوير قرص وبصمة تحقق (Imaging & Hashing)",
      en: "Simulation: disk imaging and hash verification",
    },
    intro: {
      ar: "من توصيل آمن عبر مانع كتابة إلى صورة E01 وبصمة مطابقة ونسخة عمل، تابع كيف يحمى أصل ويصنع مرجع تحليل.",
      en: "From safe connection via write blocker to E01 image, matching hash, and working copy, follow how an original is protected and an analysis reference made.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "مانع كتابة",
          en: "Write blocker",
        },
        role: {
          ar: "يرفض كتابة على أصل",
          en: "Refuses writes to original",
        },
        detail: {
          ar: "عتاد بين قرص ومحطة يرفض أوامر كتابة نظامك، برقم تسلسلي موثق واختبار دوري على قرص تدريبي.",
          en: "Hardware between disk and workstation refuses your OS write commands, serial documented and periodically tested on a practice disk.",
        },
        examples: ["hardware blocker", "serial logged"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "اختيار صيغة",
          en: "Format choice",
        },
        role: {
          ar: "E01 ضغط وبصمات مدمجة",
          en: "E01 compression, embedded hashes",
        },
        detail: {
          ar: "صيغة بمعايير توافق وضغط وبيانات قضية ومساحة محسوبة قبل بدء؛ نفاد مساحة منتصف تصوير خطأ تخطيط.",
          en: "Format by compatibility, compression, case data, and pre-calculated space; running out mid-imaging is a planning error.",
        },
        examples: ["E01", "space planned"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "تصوير وبصمة أثناء",
          en: "Image + hash during",
        },
        role: {
          ar: "بتًا ببت مع أخطاء موثقة",
          en: "Bit-for-bit, errors documented",
        },
        detail: {
          ar: "أداة تقرأ كل قطاع بما فيه محذوف وغير مخصص، تحسب بصمة أثناء نسخ، وتسجل قطاعات تالفة بمواضعها.",
          en: "Tool reads every sector including deleted and unallocated, hashes during copy, and logs bad sectors by location.",
        },
        examples: ["every sector", "bad sectors logged"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تحقق مطابقة",
          en: "Verify match",
        },
        role: {
          ar: "SHA-256 أصل وصورة",
          en: "SHA-256 original and image",
        },
        detail: {
          ar: "بصمة صورة تطابق أصلًا لحظة جمع فتثبت نسخة مطابقة؛ اختلاف يعني توقفًا وتحقيقًا لا تجاهلًا.",
          en: "Image hash matches original at collection, proving identical copy; mismatch means stop and investigate, never ignore.",
        },
        examples: ["SHA-256 ✓"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "أم مختومة ونسخة عمل",
          en: "Master & working copy",
        },
        role: {
          ar: "تحليل بلا مخاطرة بمرجع",
          en: "Analysis without risking reference",
        },
        detail: {
          ar: "أصل وصورة أم مختومان، وتحليل على نسخة عمل قابلة إعادة نسخ إن أفسدتها أداة.",
          en: "Original and master image sealed; analysis on a working copy re-copyable if a tool corrupts it.",
        },
        examples: ["sealed master", "working copy"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مانع كتابة",
          en: "1 · Write blocker",
        },
        body: {
          ar: "عتاد بين قرص ومحطة يرفض أوامر كتابة نظامك، برقم تسلسلي موثق واختبار دوري على قرص تدريبي.",
          en: "Hardware between disk and workstation refuses your OS write commands, serial documented and periodically tested on a practice disk.",
        },
        nodeIndex: 0,
        payload: "write-blocked",
      },
      {
        title: {
          ar: "2 · اختيار صيغة",
          en: "2 · Format choice",
        },
        body: {
          ar: "صيغة بمعايير توافق وضغط وبيانات قضية ومساحة محسوبة قبل بدء؛ نفاد مساحة منتصف تصوير خطأ تخطيط.",
          en: "Format by compatibility, compression, case data, and pre-calculated space; running out mid-imaging is a planning error.",
        },
        nodeIndex: 1,
        payload: "format E01",
      },
      {
        title: {
          ar: "3 · تصوير وبصمة أثناء",
          en: "3 · Image + hash during",
        },
        body: {
          ar: "أداة تقرأ كل قطاع بما فيه محذوف وغير مخصص، تحسب بصمة أثناء نسخ، وتسجل قطاعات تالفة بمواضعها.",
          en: "Tool reads every sector including deleted and unallocated, hashes during copy, and logs bad sectors by location.",
        },
        nodeIndex: 2,
        payload: "imaging…",
      },
      {
        title: {
          ar: "4 · تحقق مطابقة",
          en: "4 · Verify match",
        },
        body: {
          ar: "بصمة صورة تطابق أصلًا لحظة جمع فتثبت نسخة مطابقة؛ اختلاف يعني توقفًا وتحقيقًا لا تجاهلًا.",
          en: "Image hash matches original at collection, proving identical copy; mismatch means stop and investigate, never ignore.",
        },
        nodeIndex: 3,
        payload: "hash match ✓",
      },
      {
        title: {
          ar: "5 · أم مختومة ونسخة عمل",
          en: "5 · Master & working copy",
        },
        body: {
          ar: "أصل وصورة أم مختومان، وتحليل على نسخة عمل قابلة إعادة نسخ إن أفسدتها أداة.",
          en: "Original and master image sealed; analysis on a working copy re-copyable if a tool corrupts it.",
        },
        nodeIndex: 4,
        payload: "analyze copy only",
      },
    ],
  },
  "digital-forensics/deleted-file-recovery-carving": {
    title: {
      ar: "محاكاة: استرجاع محذوف ونحت توقيعات (Recovery & Carving)",
      en: "Simulation: deleted recovery and signature carving",
    },
    intro: {
      ar: "ملف حذف أمس: ابدأ بخريطة نظام ملفات ثم انحت توقيعات في مساحة حرة، وقيم اكتمال كل نتيجة بحدود SSD وTRIM.",
      en: "A file deleted yesterday: start with the file-system map, then carve signatures in free space, and grade each result within SSD/TRIM limits.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "سجل محذوف",
          en: "Deleted record",
        },
        role: {
          ar: "اسم وأوقات ومواضع",
          en: "Name, times, locations",
        },
        detail: {
          ar: "سجل $MFT محذوف لم يعاد استخدامه يعرف اسم ملف وأوقاته ومواضع بياناته؛ أغنى بداية استرجاع.",
          en: "A deleted $MFT record not yet reused knows filename, times, and data locations; the richest recovery start.",
        },
        examples: ["$MFT deleted", "name+times"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "نسخ ظل وسلة",
          en: "Shadow & recycle",
        },
        role: {
          ar: "محتوى وسياق حذف",
          en: "Content and deletion context",
        },
        detail: {
          ar: "نسخة ظل أو سلة قد تحمل محتوى كاملًا ووقت حذف؛ افحصها قبل نحت أعمى بلا سياق.",
          en: "Shadow copy or recycle bin may hold full content and deletion time; check before context-free blind carving.",
        },
        examples: ["shadow copy", "recycle bin"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "نحت توقيع",
          en: "Signature carving",
        },
        role: {
          ar: "رأس وذيل في بايتات خام",
          en: "Header/footer in raw bytes",
        },
        detail: {
          ar: "مسح مساحة غير مخصصة عن PNG وJPEG وPDF بتوقيعات بداية ونهاية وإزاحات موثقة قابلة إعادة استخراج.",
          en: "Scan unallocated space for PNG/JPEG/PDF header-footer signatures with documented re-extractable offsets.",
        },
        examples: ["PNG @512", "JPEG @828"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "حكم اكتمال",
          en: "Completeness grade",
        },
        role: {
          ar: "يفتح؟ متماسك؟ مجزأ؟",
          en: "Opens? Coherent? Fragmented?",
        },
        detail: {
          ar: "ملف يفتح كاملًا ثقة عالية، مقطوع ثقة متوسطة بحدود، توقيع بلا بنية إشارة بحث لا دليل محتوى.",
          en: "Fully opening file is high confidence, truncated medium with limits, signature without structure is a lead, not content proof.",
        },
        examples: ["opens ✓", "fragmented?"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "حد SSD وTRIM",
          en: "SSD/TRIM limit",
        },
        role: {
          ar: "مسح داخلي سريع",
          en: "Fast internal erasure",
        },
        detail: {
          ar: "على SSD حديث قد مسح TRIM محذوفًا خلال دقائق؛ سرعة تصوير وتوثيق وسيط وعدم وعد بنتيجة قرص مغناطيسي.",
          en: "On a modern SSD, TRIM may erase deleted data within minutes; image fast, document medium, never promise magnetic-disk results.",
        },
        examples: ["TRIM", "image fast"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سجل محذوف",
          en: "1 · Deleted record",
        },
        body: {
          ar: "سجل $MFT محذوف لم يعاد استخدامه يعرف اسم ملف وأوقاته ومواضع بياناته؛ أغنى بداية استرجاع.",
          en: "A deleted $MFT record not yet reused knows filename, times, and data locations; the richest recovery start.",
        },
        nodeIndex: 0,
        payload: "record found",
      },
      {
        title: {
          ar: "2 · نسخ ظل وسلة",
          en: "2 · Shadow & recycle",
        },
        body: {
          ar: "نسخة ظل أو سلة قد تحمل محتوى كاملًا ووقت حذف؛ افحصها قبل نحت أعمى بلا سياق.",
          en: "Shadow copy or recycle bin may hold full content and deletion time; check before context-free blind carving.",
        },
        nodeIndex: 1,
        payload: "context checked",
      },
      {
        title: {
          ar: "3 · نحت توقيع",
          en: "3 · Signature carving",
        },
        body: {
          ar: "مسح مساحة غير مخصصة عن PNG وJPEG وPDF بتوقيعات بداية ونهاية وإزاحات موثقة قابلة إعادة استخراج.",
          en: "Scan unallocated space for PNG/JPEG/PDF header-footer signatures with documented re-extractable offsets.",
        },
        nodeIndex: 2,
        payload: "carved offsets",
      },
      {
        title: {
          ar: "4 · حكم اكتمال",
          en: "4 · Completeness grade",
        },
        body: {
          ar: "ملف يفتح كاملًا ثقة عالية، مقطوع ثقة متوسطة بحدود، توقيع بلا بنية إشارة بحث لا دليل محتوى.",
          en: "Fully opening file is high confidence, truncated medium with limits, signature without structure is a lead, not content proof.",
        },
        nodeIndex: 3,
        payload: "graded honestly",
      },
      {
        title: {
          ar: "5 · حد SSD وTRIM",
          en: "5 · SSD/TRIM limit",
        },
        body: {
          ar: "على SSD حديث قد مسح TRIM محذوفًا خلال دقائق؛ سرعة تصوير وتوثيق وسيط وعدم وعد بنتيجة قرص مغناطيسي.",
          en: "On a modern SSD, TRIM may erase deleted data within minutes; image fast, document medium, never promise magnetic-disk results.",
        },
        nodeIndex: 4,
        payload: "limits declared",
      },
    ],
  },
  "digital-forensics/memory-forensics-volatility": {
    title: {
      ar: "محاكاة: التقاط ذاكرة وتحليل Volatility (Memory Capture)",
      en: "Simulation: memory capture and Volatility analysis",
    },
    intro: {
      ar: "جهاز مشفر يعمل: التقط RAM قبل إطفاء، ثم عمليات وشجرة واتصالات وحقن، وقارن قائمة بمسح لكشف مخفي.",
      en: "Encrypted running machine: capture RAM before power-off, then processes, tree, connections, and injection, comparing list vs scan to reveal hidden.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "التقاط RAM",
          en: "RAM capture",
        },
        role: {
          ar: "أداة موثقة وبصمة فورية",
          en: "Documented tool, immediate hash",
        },
        detail: {
          ar: "أداة التقاط مصرحة لوسيط خارجي بمساحة محسوبة، بصمة SHA-256 وحيازة وحماية مفاتيح حية مشددة.",
          en: "Authorized capture tool to external media with calculated space, SHA-256, custody, and strict live-key protection.",
        },
        examples: ["DumpIt/FTK", "hash now"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "عمليات وشجرة",
          en: "Processes & tree",
        },
        role: {
          ar: "pslist وpstree وآباء",
          en: "pslist, pstree, parents",
        },
        detail: {
          ar: "قائمة عمليات وشجرة آباء تكشف متنكرًا باسم نظامي في مجلد غريب وبأب غير منطقي.",
          en: "Process list and parent tree expose a system-named disguise in a strange folder with illogical parent.",
        },
        examples: ["pslist", "pstree"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "مسح مخفي",
          en: "Hidden scan",
        },
        role: {
          ar: "psscan يقارن قائمة",
          en: "psscan vs list",
        },
        detail: {
          ar: "مسح بنى ذاكرة مباشر يجد عملية مخفية من قائمة نظام؛ اختلاف يستحق تفسيرًا وتقاطعًا.",
          en: "Direct memory-structure scan finds a process hidden from the system list; the difference deserves explanation and intersection.",
        },
        examples: ["psscan", "hidden?"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "اتصالات وحقن",
          en: "Connections & injection",
        },
        role: {
          ar: "netscan وmalfind",
          en: "netscan and malfind",
        },
        detail: {
          ar: "اتصالات عملية مشبوهة ومناطق كود محقونة تربط بملف قرص وبصمة وسجل وشبكة قبل حكم.",
          en: "Suspicious process connections and injected code regions link to disk file, hash, log, and network before verdict.",
        },
        examples: ["netscan", "malfind"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "لقطة لحظة",
          en: "Moment snapshot",
        },
        role: {
          ar: "غياب لا ينفي سابقًا",
          en: "Absence does not deny prior",
        },
        detail: {
          ar: "ذاكرة لحظة التقاط؛ عملية انتهت أو اتصال أغلق قد يغيبان، وسجلات وقرص وpcap يكملون زمنًا أوسع.",
          en: "Memory is capture moment; ended process or closed connection may be absent, while logs, disk, and pcap complete wider time.",
        },
        examples: ["snapshot", "logs+disk+pcap"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التقاط RAM",
          en: "1 · RAM capture",
        },
        body: {
          ar: "أداة التقاط مصرحة لوسيط خارجي بمساحة محسوبة، بصمة SHA-256 وحيازة وحماية مفاتيح حية مشددة.",
          en: "Authorized capture tool to external media with calculated space, SHA-256, custody, and strict live-key protection.",
        },
        nodeIndex: 0,
        payload: "RAM captured",
      },
      {
        title: {
          ar: "2 · عمليات وشجرة",
          en: "2 · Processes & tree",
        },
        body: {
          ar: "قائمة عمليات وشجرة آباء تكشف متنكرًا باسم نظامي في مجلد غريب وبأب غير منطقي.",
          en: "Process list and parent tree expose a system-named disguise in a strange folder with illogical parent.",
        },
        nodeIndex: 1,
        payload: "process map",
      },
      {
        title: {
          ar: "3 · مسح مخفي",
          en: "3 · Hidden scan",
        },
        body: {
          ar: "مسح بنى ذاكرة مباشر يجد عملية مخفية من قائمة نظام؛ اختلاف يستحق تفسيرًا وتقاطعًا.",
          en: "Direct memory-structure scan finds a process hidden from the system list; the difference deserves explanation and intersection.",
        },
        nodeIndex: 2,
        payload: "hidden checked",
      },
      {
        title: {
          ar: "4 · اتصالات وحقن",
          en: "4 · Connections & injection",
        },
        body: {
          ar: "اتصالات عملية مشبوهة ومناطق كود محقونة تربط بملف قرص وبصمة وسجل وشبكة قبل حكم.",
          en: "Suspicious process connections and injected code regions link to disk file, hash, log, and network before verdict.",
        },
        nodeIndex: 3,
        payload: "intersected",
      },
      {
        title: {
          ar: "5 · لقطة لحظة",
          en: "5 · Moment snapshot",
        },
        body: {
          ar: "ذاكرة لحظة التقاط؛ عملية انتهت أو اتصال أغلق قد يغيبان، وسجلات وقرص وpcap يكملون زمنًا أوسع.",
          en: "Memory is capture moment; ended process or closed connection may be absent, while logs, disk, and pcap complete wider time.",
        },
        nodeIndex: 4,
        payload: "limits stated",
      },
    ],
  },
  "digital-forensics/network-forensics-pcap-wireshark": {
    title: {
      ar: "محاكاة: اتصال مشبوه في pcap (Suspicious Connection)",
      en: "Simulation: a suspicious connection in pcap",
    },
    intro: {
      ar: "من محادثات Wireshark إلى DNS وTLS ومنارة ليلية، واربط شبكة بعملية جهاز وسجل بطبقات نسبة منفصلة.",
      en: "From Wireshark conversations to DNS, TLS, and a night beacon, linking network to host process and log in separate attribution layers.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "محادثات",
          en: "Conversations",
        },
        role: {
          ar: "من كلم من وكم بايت",
          en: "Who talked to whom, bytes",
        },
        detail: {
          ar: "إحصاءات محادثات ترتب عناوين وبايتات واتجاهات فتظهر وجهة خارجية بحجم صاعد ضخم ليلًا.",
          en: "Conversation statistics rank addresses, bytes, and directions, revealing an external destination with huge night upload.",
        },
        examples: ["top talker", "upload ↑"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "DNS نطاق غريب",
          en: "Strange DNS",
        },
        role: {
          ar: "اسم عشوائي حديث",
          en: "New random-letter name",
        },
        detail: {
          ar: "استعلامات DNS لنطاق عشوائي الحروف إشارة بحث تربط بعملية جهاز وسياق، لا إدانة وحدها.",
          en: "DNS queries for a random-letter domain are a lead to link with host process and context, not guilt alone.",
        },
        examples: ["dns filter", "new domain"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "TLS بلا محتوى",
          en: "TLS, no content",
        },
        role: {
          ar: "اسم وحجم ووقت فقط",
          en: "Name, size, time only",
        },
        detail: {
          ar: "تشفير يخفي محتوى ويظهر SNI وأحجامًا وأوقاتًا؛ استنتاج شبكي بطبقته لا قفز لملف مرسل بعينه.",
          en: "Encryption hides content, showing SNI, sizes, and times; network conclusion stays at its layer, no jump to a specific sent file.",
        },
        examples: ["SNI", "sizes/times"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "منارة دورية",
          en: "Beacon pattern",
        },
        role: {
          ar: "اتصال قصير كل 60 ثانية",
          en: "Short connection every 60s",
        },
        detail: {
          ar: "نمط منتظم قد تحكم خبيث أو تحديث شرعي؛ عملية جهاز ونطاق وتوقيع وسجل تحديث يميزون.",
          en: "Regular pattern may be malicious control or legitimate update; host process, domain, signature, and update log distinguish.",
        },
        examples: ["60s interval", "update?"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "ربط بجهاز وشخص",
          en: "Host & person layers",
        },
        role: {
          ar: "عملية وسجل وحضور",
          en: "Process, log, attendance",
        },
        detail: {
          ar: "عنوان ومنفذ ووقت يقابل netscan ذاكرة وسجل دخول، وحضور وسياق عمل لنسبة شخص بطبقة منفصلة.",
          en: "Address, port, and time match memory netscan and logon log; attendance and work context attribute a person in a separate layer.",
        },
        examples: ["netscan match", "attendance"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · محادثات",
          en: "1 · Conversations",
        },
        body: {
          ar: "إحصاءات محادثات ترتب عناوين وبايتات واتجاهات فتظهر وجهة خارجية بحجم صاعد ضخم ليلًا.",
          en: "Conversation statistics rank addresses, bytes, and directions, revealing an external destination with huge night upload.",
        },
        nodeIndex: 0,
        payload: "map first",
      },
      {
        title: {
          ar: "2 · DNS نطاق غريب",
          en: "2 · Strange DNS",
        },
        body: {
          ar: "استعلامات DNS لنطاق عشوائي الحروف إشارة بحث تربط بعملية جهاز وسياق، لا إدانة وحدها.",
          en: "DNS queries for a random-letter domain are a lead to link with host process and context, not guilt alone.",
        },
        nodeIndex: 1,
        payload: "lead, not verdict",
      },
      {
        title: {
          ar: "3 · TLS بلا محتوى",
          en: "3 · TLS, no content",
        },
        body: {
          ar: "تشفير يخفي محتوى ويظهر SNI وأحجامًا وأوقاتًا؛ استنتاج شبكي بطبقته لا قفز لملف مرسل بعينه.",
          en: "Encryption hides content, showing SNI, sizes, and times; network conclusion stays at its layer, no jump to a specific sent file.",
        },
        nodeIndex: 2,
        payload: "content hidden",
      },
      {
        title: {
          ar: "4 · منارة دورية",
          en: "4 · Beacon pattern",
        },
        body: {
          ar: "نمط منتظم قد تحكم خبيث أو تحديث شرعي؛ عملية جهاز ونطاق وتوقيع وسجل تحديث يميزون.",
          en: "Regular pattern may be malicious control or legitimate update; host process, domain, signature, and update log distinguish.",
        },
        nodeIndex: 3,
        payload: "two hypotheses",
      },
      {
        title: {
          ar: "5 · ربط بجهاز وشخص",
          en: "5 · Host & person layers",
        },
        body: {
          ar: "عنوان ومنفذ ووقت يقابل netscan ذاكرة وسجل دخول، وحضور وسياق عمل لنسبة شخص بطبقة منفصلة.",
          en: "Address, port, and time match memory netscan and logon log; attendance and work context attribute a person in a separate layer.",
        },
        nodeIndex: 4,
        payload: "layered attribution",
      },
    ],
  },
  "digital-forensics/timeline-analysis-supertimeline": {
    title: {
      ar: "محاكاة: إعادة بناء خط زمني (Timeline Reconstruction)",
      en: "Simulation: timeline reconstruction",
    },
    intro: {
      ar: "أحداث ملف وسجل وUSB ومتصفح وشبكة بمناطق مختلفة تتوحد UTC وترتب، وفجوة وتناقض يفسران ببدائل قبل عبث.",
      en: "File, log, USB, browser, and network events in different zones unify to UTC and order; gap and contradiction are explained by alternatives before tampering.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "جمع مصادر",
          en: "Collect sources",
        },
        role: {
          ar: "ملف وسجل وشبكة ومتصفح",
          en: "File, log, network, browser",
        },
        detail: {
          ar: "كل أثر بوقت ومصدر ودقة ومنطقة زمنية وانحراف ساعة معروف يوثق قبل أي دمج أو ترتيب.",
          en: "Each artifact with time, source, precision, zone, and known clock offset is documented before any merge or ordering.",
        },
        examples: ["5 sources", "clock offset"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "توحيد UTC",
          en: "Unify UTC",
        },
        role: {
          ar: "تحويل موثق لكل مصدر",
          en: "Documented conversion per source",
        },
        detail: {
          ar: "أوقات محلية وصيغ مختلفة تحول لمرجع UTC واحد بتحويل معلن؛ مجهول منطقة يعلم غير مؤكد لا يدمج بصمت.",
          en: "Local times and differing formats convert to one UTC reference with declared conversion; unknown zone is marked uncertain, never silently merged.",
        },
        examples: ["UTC", "conversion logged"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "ترتيب وسياق",
          en: "Order & context",
        },
        role: {
          ar: "قبل وأثناء وبعد",
          en: "Before, during, after",
        },
        detail: {
          ar: "أحداث مرتبة تكشف تحضيرًا وفعلًا وتنظيفًا، وحدث مشبوه بين عادية يروي سياقه الكامل.",
          en: "Ordered events reveal preparation, act, and cleanup; a suspicious event among ordinary ones tells its full context.",
        },
        examples: ["prep → act → cleanup"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "فجوة وتناقض",
          en: "Gap & contradiction",
        },
        role: {
          ar: "بدائل بريئة أولًا",
          en: "Innocent alternatives first",
        },
        detail: {
          ar: "فجوة 3 ساعات وحذف قبل إنشاء يفسران بإطفاء وتدوير وساعة ونسخ قبل اتهام عبث أوقات.",
          en: "A 3-hour gap and deletion-before-creation are explained by power-off, rotation, clock, and copy before timestomping accusation.",
        },
        examples: ["gap 3h", "delete<create?"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "سرد بثقة",
          en: "Confidence narrative",
        },
        role: {
          ar: "مؤكد ومرجح ومجهول",
          en: "Confirmed, probable, unknown",
        },
        detail: {
          ar: "قصة بدرجات ثقة وفجوات معلنة ووقت محوري متحقق بمصدر مستقل تصمد فحصًا مضادًا.",
          en: "A story with confidence grades, declared gaps, and pivotal time verified independently withstands challenge.",
        },
        examples: ["grades", "gap declared"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · جمع مصادر",
          en: "1 · Collect sources",
        },
        body: {
          ar: "كل أثر بوقت ومصدر ودقة ومنطقة زمنية وانحراف ساعة معروف يوثق قبل أي دمج أو ترتيب.",
          en: "Each artifact with time, source, precision, zone, and known clock offset is documented before any merge or ordering.",
        },
        nodeIndex: 0,
        payload: "sources mapped",
      },
      {
        title: {
          ar: "2 · توحيد UTC",
          en: "2 · Unify UTC",
        },
        body: {
          ar: "أوقات محلية وصيغ مختلفة تحول لمرجع UTC واحد بتحويل معلن؛ مجهول منطقة يعلم غير مؤكد لا يدمج بصمت.",
          en: "Local times and differing formats convert to one UTC reference with declared conversion; unknown zone is marked uncertain, never silently merged.",
        },
        nodeIndex: 1,
        payload: "one reference",
      },
      {
        title: {
          ar: "3 · ترتيب وسياق",
          en: "3 · Order & context",
        },
        body: {
          ar: "أحداث مرتبة تكشف تحضيرًا وفعلًا وتنظيفًا، وحدث مشبوه بين عادية يروي سياقه الكامل.",
          en: "Ordered events reveal preparation, act, and cleanup; a suspicious event among ordinary ones tells its full context.",
        },
        nodeIndex: 2,
        payload: "story ordered",
      },
      {
        title: {
          ar: "4 · فجوة وتناقض",
          en: "4 · Gap & contradiction",
        },
        body: {
          ar: "فجوة 3 ساعات وحذف قبل إنشاء يفسران بإطفاء وتدوير وساعة ونسخ قبل اتهام عبث أوقات.",
          en: "A 3-hour gap and deletion-before-creation are explained by power-off, rotation, clock, and copy before timestomping accusation.",
        },
        nodeIndex: 3,
        payload: "alternatives tested",
      },
      {
        title: {
          ar: "5 · سرد بثقة",
          en: "5 · Confidence narrative",
        },
        body: {
          ar: "قصة بدرجات ثقة وفجوات معلنة ووقت محوري متحقق بمصدر مستقل تصمد فحصًا مضادًا.",
          en: "A story with confidence grades, declared gaps, and pivotal time verified independently withstands challenge.",
        },
        nodeIndex: 4,
        payload: "defensible story",
      },
    ],
  },
  "digital-forensics/capstone-full-case-investigation": {
    title: {
      ar: "محاكاة: قضية ختامية من تصريح إلى تقرير (Capstone Case)",
      en: "Simulation: capstone case from authorization to report",
    },
    intro: {
      ar: "تسريب مزعوم USB وسحابة وشبكة: مراحل منهجية بلا قفز، من حفظ متطاير إلى جدول أدلة وخط زمني وتقرير بحدود.",
      en: "Alleged USB, cloud, and network leak: methodical stages without jumping, from volatile preservation to evidence table, timeline, and bounded report.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تصريح وخريطة مصادر",
          en: "Authorization & source map",
        },
        role: {
          ar: "نطاق و6 مصادر واحتفاظ",
          en: "Scope, 6 sources, retention",
        },
        detail: {
          ar: "تصريح مكتوب وخريطة حاسوب وUSB وهاتف وسحابة وكاميرا وشبكة باحتفاظ كل مصدر قبل لمس أي دليل.",
          en: "Written authorization and a map of PC, USB, phone, cloud, camera, and network with each retention before touching evidence.",
        },
        examples: ["scope", "6 sources"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "حفظ وتصوير",
          en: "Preserve & image",
        },
        role: {
          ar: "ذاكرة وحفظ عاجل وبصمات",
          en: "Memory, urgent hold, hashes",
        },
        detail: {
          ar: "RAM وحفظ كاميرا وسحابة أولًا، ثم تصوير قرص بمانع كتابة وبصمة مطابقة ونسخة عمل وحيازة مغلقة.",
          en: "RAM and camera/cloud holds first, then disk imaging via write blocker, matching hash, working copy, and closed custody.",
        },
        examples: ["RAM first", "hash match"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "فرز وتعميق",
          en: "Triage & deepen",
        },
        role: {
          ar: "KAPE ثم آثار وذاكرة وشبكة",
          en: "KAPE, then artifacts/memory/network",
        },
        detail: {
          ar: "فرز بأسئلة يحدد تعميقًا، وآثار Windows وسجلات ومتصفح وVolatility وpcap وسحابة تتقاطع بجدول أدلة.",
          en: "Question-driven triage sets deepening; Windows artifacts, logs, browser, Volatility, pcap, and cloud intersect in an evidence table.",
        },
        examples: ["12 artifacts", "5 families"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "خط زمني وفرضيات",
          en: "Timeline & hypotheses",
        },
        role: {
          ar: "UTC وبديل بريء وتمييز",
          en: "UTC, innocent alternative, distinction",
        },
        detail: {
          ar: "خط مرتب وفجوات معلنة وفرضية تسريب وبديل نسخ مصرح وثلاثة أدلة تمييز قانونية قبل استنتاج.",
          en: "Ordered timeline, declared gaps, leak hypothesis, authorized-backup alternative, and three lawful distinguishing evidences before conclusion.",
        },
        examples: ["UTC timeline", "backup alt"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تقرير بحدود",
          en: "Bounded report",
        },
        role: {
          ar: "ملخص ومنهجية وتوصيات",
          en: "Summary, methodology, recommendations",
        },
        detail: {
          ar: "تقرير بحدود في ملخصه وكل ادعاء محال لأثر ومبرئ بقوة مدينة وتوصيات دفاع، بصفر أخطاء سلامة.",
          en: "Report with limits in its summary, every claim citing an artifact, exoneration with incriminating force, defense recommendations, zero integrity errors.",
        },
        examples: ["report", "0 integrity errors"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تصريح وخريطة مصادر",
          en: "1 · Authorization & source map",
        },
        body: {
          ar: "تصريح مكتوب وخريطة حاسوب وUSB وهاتف وسحابة وكاميرا وشبكة باحتفاظ كل مصدر قبل لمس أي دليل.",
          en: "Written authorization and a map of PC, USB, phone, cloud, camera, and network with each retention before touching evidence.",
        },
        nodeIndex: 0,
        payload: "authorized",
      },
      {
        title: {
          ar: "2 · حفظ وتصوير",
          en: "2 · Preserve & image",
        },
        body: {
          ar: "RAM وحفظ كاميرا وسحابة أولًا، ثم تصوير قرص بمانع كتابة وبصمة مطابقة ونسخة عمل وحيازة مغلقة.",
          en: "RAM and camera/cloud holds first, then disk imaging via write blocker, matching hash, working copy, and closed custody.",
        },
        nodeIndex: 1,
        payload: "preserved",
      },
      {
        title: {
          ar: "3 · فرز وتعميق",
          en: "3 · Triage & deepen",
        },
        body: {
          ar: "فرز بأسئلة يحدد تعميقًا، وآثار Windows وسجلات ومتصفح وVolatility وpcap وسحابة تتقاطع بجدول أدلة.",
          en: "Question-driven triage sets deepening; Windows artifacts, logs, browser, Volatility, pcap, and cloud intersect in an evidence table.",
        },
        nodeIndex: 2,
        payload: "intersected",
      },
      {
        title: {
          ar: "4 · خط زمني وفرضيات",
          en: "4 · Timeline & hypotheses",
        },
        body: {
          ar: "خط مرتب وفجوات معلنة وفرضية تسريب وبديل نسخ مصرح وثلاثة أدلة تمييز قانونية قبل استنتاج.",
          en: "Ordered timeline, declared gaps, leak hypothesis, authorized-backup alternative, and three lawful distinguishing evidences before conclusion.",
        },
        nodeIndex: 3,
        payload: "tested fairly",
      },
      {
        title: {
          ar: "5 · تقرير بحدود",
          en: "5 · Bounded report",
        },
        body: {
          ar: "تقرير بحدود في ملخصه وكل ادعاء محال لأثر ومبرئ بقوة مدينة وتوصيات دفاع، بصفر أخطاء سلامة.",
          en: "Report with limits in its summary, every claim citing an artifact, exoneration with incriminating force, defense recommendations, zero integrity errors.",
        },
        nodeIndex: 4,
        payload: "case complete ✓",
      },
    ],
  },
};
