import type { CourseLesson } from "@/data/course-types";

export const digitalForensicsUnit1Part3Lessons: CourseLesson[] = [
  {
    slug: "hashing-integrity-verification",
    titleAr: "البصمات الرقمية وسلامة الأدلة (Hashing & Integrity) بعمق",
    titleEn: "Hashing and Evidence Integrity in Depth",
    summaryAr:
      "البصمة (Hash) ليست تشفيرًا ولا كلمة مرور: هي ختم سلامة. تتعمق في SHA-256 وMD5 وحدود كل منهما، وبصمات الملفات المعروفة لاستبعاد الضجيج، وhashdeep للمقارنة الجماعية، وتبني سير تحقق كاملًا من الجمع إلى التقرير.",
    summaryEn:
      "A hash is not encryption or a password: it is an integrity seal. Go deep on SHA-256 and MD5 and their limits, known-file hash sets to exclude noise, hashdeep for bulk comparison, and build a full verification workflow from collection to report.",
    duration: "65 دقيقة",
    source: "https://csrc.nist.gov/projects/hash-functions",
    prerequisitesAr: [
      "درس التصوير: صورة جنائية وبصمة أثناء التصوير وبعده.",
      "مثال البصمة الأول في الدرس الافتتاحي.",
    ],
    prerequisitesEn: [
      "Imaging lesson: forensic image, hashing during and after.",
      "The first hash example in the opening lesson.",
    ],
    objectivesAr: [
      "شرح خصائص البصمة: حتمية، سريعة، أحادية الاتجاه، مقاومة تصادم.",
      "اختيار SHA-256 أساسًا وفهم متى يظهر MD5 تاريخيًا وحدوده.",
      "استخدام مجموعات بصمات معروفة لاستبعاد ملفات نظام شرعية.",
      "مقارنة مجلدات كاملة بـhashdeep أو سكربت بصمات.",
      "بناء سير تحقق موثق عند كل نقل وفتح وتحليل.",
    ],
    objectivesEn: [
      "Explain hash properties: deterministic, fast, one-way, collision-resistant.",
      "Choose SHA-256 as baseline; understand historical MD5 and its limits.",
      "Use known-file hash sets to exclude legitimate system files.",
      "Compare whole folders with hashdeep or a hashing script.",
      "Build a documented verification workflow at every transfer and opening.",
    ],
    explanationAr: [
      "دالة البصمة (Hash Function) تأخذ بيانات بأي حجم وتنتج قيمة ثابتة الطول: SHA-256 ينتج 256 بتًا تظهر 64 حرفًا ست عشريًا. خصائصها: حتمية (المدخل نفسه يعطي الناتج نفسه دائمًا)، سريعة الحساب، أحادية الاتجاه (لا تستعيد الملف من بصمته)، وتأثير انهيار يجعل تغيير بت واحد يقلب الناتج، ومقاومة تصادم تعني صعوبة إيجاد مدخلين مختلفين ببصمة واحدة. ليست تشفيرًا: لا مفتاح ولا فك؛ وليست توقيعًا يثبت من فعل؛ هي تثبت فقط أن البيانات هي نفسها التي بُصمت سابقًا.",
      "MD5 أقدم وأقصر (128 بتًا) ووجدت له تصادمات عملية مصنوعة، فلا يعتمد وحده دليل سلامة حديثًا؛ لكنه يظهر في سجلات قديمة ومجموعات بصمات تاريخية، فنقرأه ونقارنه مع تفضيل SHA-256 أو SHA-512 لقضايانا. إن وجدت بصمة MD5 فقط في قضية قديمة لا ترمِ الدليل؛ وثّق القيد وادعمه بسلسلة حيازة وبصمة حديثة من الآن فصاعدًا. الدقة في وصف حدود أدواتك تقوي موقفك لا تضعفه.",
      "للبصمات استخدام ثانٍ ذكي: مجموعات الملفات المعروفة (Known-File Hash Sets) كقوائم بصمات ملفات نظام شرعية؛ ما طابقها يُستبعد من مراجعتك اليدوية فتركز على الغريب والمهم، وما طابق بصمات خبيثة معروفة يُعلّم للفحص. أداة hashdeep تحسب بصمات مجلدات كاملة وتقارنها بقوائم وتكشف المختلف والمفقود والجديد. وسير التحقق: بصمة عند الجمع، عند كل نقل، قبل التحليل، وبعد أي نسخ؛ أي اختلاف يوقف العمل ويوثق، لا يُصلح بتعديل السجل.",
    ],
    explanationEn: [
      "A hash function takes data of any size and produces a fixed-length value: SHA-256 outputs 256 bits shown as 64 hex characters. Properties: deterministic (same input, same output always), fast, one-way (you cannot recover the file from its hash), avalanche effect flipping output on a one-bit change, and collision resistance making two different inputs with one hash hard to find. It is not encryption: no key, no decryption; not a signature proving who acted; it proves only that data is the same as when previously hashed.",
      "MD5 is older and shorter (128 bits) with practical manufactured collisions, so it is not relied on alone as modern integrity proof; but it appears in old logs and historical hash sets, so we read and compare it while preferring SHA-256 or SHA-512 for our cases. If an old case has only MD5, do not discard evidence; document the limitation and support it with custody and a modern hash from now on. Precision about your tools' limits strengthens your position.",
      "Hashes have a second smart use: known-file hash sets, lists of legitimate system file hashes; matches are excluded from manual review so you focus on the strange and important, and known-malicious matches are flagged. hashdeep hashes whole folders, compares against lists, and reveals changed, missing, and new files. Verification workflow: hash at collection, at every transfer, before analysis, after any copy; any mismatch stops work and is documented, never fixed by editing the record.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: بصمات ملفات كثيرة ومقارنتها",
          en: "From zero: hashing many files and comparing",
        },
        paragraphs: {
          ar: [
            "مثال يعمل بملفات تدريبية: نحسب SHA-256 وMD5 لملفنا المعروف ونقارن. (1) بيانات ثابتة. (2) بصمتان بخوارزميتين. (3) ملاحظة الطولين. جرّب تغيير بايت واحد ولاحظ انقلاب البصمتين معًا. في قضية حقيقية تسجل الخوارزمية مع القيمة دائمًا؛ بصمة بلا اسم خوارزمية رقم بلا وحدة.",
            "للمجلدات: hashdeep -r -c sha256 folder يحسب تكراريًا، وhashdeep -a -k known.txt يقارن بقائمة معروفة. إن لم تكن الأداة مثبتة فسكربت بايثون قصير يفعل الأساس نفسه كما في التمرين.",
          ],
          en: [
            "A working example with practice files: compute SHA-256 and MD5 of our known file and compare. (1) Fixed data. (2) Two hashes, two algorithms. (3) Note the lengths. Change one byte and watch both flip. In a real case always record the algorithm with the value; a hash without its algorithm name is a number without a unit.",
            "For folders: hashdeep -r -c sha256 folder hashes recursively; hashdeep -a -k known.txt compares against a known list. Without the tool, a short Python script does the same basics, as in the exercise.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# بصمتان لملف تدريبي واحد\nimport hashlib\ndata = b'Sanad Academy forensic sample\\nCase: DF-001\\n'\nprint('sha256', hashlib.sha256(data).hexdigest())\nprint('md5   ', hashlib.md5(data).hexdigest())",
          explanation: {
            ar: "SHA-256 أطول (64 حرفًا) وهو أساسنا الحديث؛ MD5 أقصر (32 حرفًا) ويظهر تاريخيًا. كلاهما انقلب لو تغير بايت واحد، لكن مقاومة التصادم تختلف جذريًا.",
            en: "SHA-256 is longer (64 chars) and our modern baseline; MD5 shorter (32) and historical. Both flip on a one-byte change, but collision resistance differs fundamentally.",
          },
          expectedOutput:
            "sha256 e69fdd4d9076fd89480849d3cbe41a565d43defc85c9b9160af7a4d38daf314c\nmd5    67e6e936e95a10920873c23e06d243e2",
        },
      },
      {
        title: {
          ar: "استبعاد الضجيج والتركيز على المهم",
          en: "Excluding noise, focusing on what matters",
        },
        paragraphs: {
          ar: [
            "قرص نظام فيه مئات آلاف الملفات، أغلبها شرعي معروف. مراجعتها يدويًا مستحيلة وعبثية. مجموعات البصمات المعروفة تستبعد الشرعي الموثق، فيبقى الغريب: ملفات مستخدم، وبرامج غير معروفة، ومعدّل من ملفات نظام. لكن الاستبعاد قرار موثق: أي مجموعة وبأي إصدار ومتى، لأن ملفًا شرعيًا بمكان غريب أو وقت غريب قد يكون مهمًا رغم بصمته المعروفة. البصمة تقول «هذا المحتوى معروف» لا «هذا الملف بريء في سياقه».",
            "بصمات تقريبية (Fuzzy Hashing مثل ssdeep) تقارن تشابه المحتوى لا تطابقه، فتكشف نسخة معدلة قليلًا من ملف معروف. مفيدة كإشارة بحث، لا كدليل سلامة. اعرف أي سؤال تجيب أداتك: تطابق تام أم تشابه؟",
          ],
          en: [
            "A system disk holds hundreds of thousands of files, mostly known-legitimate. Manual review is impossible and absurd. Known hash sets exclude documented legitimate files, leaving the strange: user files, unknown programs, modified system files. But exclusion is a documented decision: which set, which version, when — because a legitimate file in a strange place or time may matter despite its known hash. A hash says 'this content is known', not 'this file is innocent in context'.",
            "Fuzzy hashing (like ssdeep) compares content similarity, not identity, revealing a slightly modified copy of a known file. Useful as a search signal, not integrity proof. Know which question your tool answers: exact match or similarity?",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي بصمة لأي سؤال؟",
            en: "Decision: which hash for which question?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "حدودها"],
            en: ["Question", "Tool", "Limits"],
          },
          rows: [
            {
              cellsAr: [
                "هل تغيرت الصورة منذ الجمع؟",
                "SHA-256",
                "يثبت السلامة لا الفاعل",
              ],
              cellsEn: [
                "Did the image change since collection?",
                "SHA-256",
                "Proves integrity, not actor",
              ],
            },
            {
              cellsAr: [
                "هل هذا ملف نظام شرعي معروف؟",
                "مجموعة بصمات معروفة",
                "المحتوى معروف، السياق قد يهم",
              ],
              cellsEn: [
                "Is this a known legitimate system file?",
                "Known hash set",
                "Content known; context may matter",
              ],
            },
            {
              cellsAr: [
                "هل يشبه هذا ملفًا خبيثًا معروفًا؟",
                "بصمة تقريبية ssdeep",
                "تشابه إشارة بحث لا إثبات",
              ],
              cellsEn: [
                "Does this resemble known malware?",
                "Fuzzy hash ssdeep",
                "Similarity is a lead, not proof",
              ],
            },
            {
              cellsAr: [
                "بصمة قديمة وحيدة في سجل تاريخي؟",
                "MD5 مع توثيق القيد",
                "تصادمات مصنوعة؛ ادعمها بحيازة",
              ],
              cellsEn: [
                "Only an old hash in a historical log?",
                "MD5 with documented limits",
                "Manufactured collisions; support with custody",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سير التحقق من الجمع إلى التقرير",
          en: "Verification workflow, collection to report",
        },
        paragraphs: {
          ar: [
            "نقاط تحقق ثابتة: عند الجمع، عند الاستلام في المختبر، قبل فتح نسخة العمل، بعد أي نقل أو نسخ، وقبل كتابة التقرير. كل تحقق سطر في الملاحظات: وقت، من، خوارزمية، قيمة، نتيجة مطابقة أو لا. إن اختلفت قيمة: توقف، اعزل النسخة المشكوك فيها، عد للأم المختومة، وحقق في السبب ووثقه. لا «تصلح» سجلًا ولا تتجاهل اختلافًا صغيرًا؛ الاختلاف الصغير هو ما صُنعت البصمة لكشفه.",
            "في التقرير اذكر البصمات الأساسية وخوارزميتها ونتائج التحقق باختصار، واحتفظ بالقوائم الكاملة في ملف القضية. القارئ يجب أن يستطيع تتبع سلامة الدليل من أول سطر إلى آخر استنتاج.",
          ],
          en: [
            "Fixed verification points: at collection, lab receipt, before opening the working copy, after any transfer or copy, and before writing the report. Each verification is a note line: time, who, algorithm, value, match or not. If a value differs: stop, isolate the suspect copy, return to the sealed master, investigate and document the cause. Never 'fix' a record or ignore a small mismatch; small mismatches are exactly what hashes exist to catch.",
            "In the report state key hashes, algorithm, and verification results briefly; keep full lists in the case file. The reader must be able to trace evidence integrity from first line to final conclusion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تحقق آلي: قارن بصمة محسوبة بقيمة مسجلة\nimport hashlib\nrecorded = 'e69fdd4d9076fd89480849d3cbe41a565d43defc85c9b9160af7a4d38daf314c'\ndata = b'Sanad Academy forensic sample\\nCase: DF-001\\n'\nactual = hashlib.sha256(data).hexdigest()\nprint('MATCH' if actual == recorded else 'MISMATCH - STOP')",
          explanation: {
            ar: "منطق التحقق كله في سطر المقارنة؛ الانضباط حوله هو المهنة: تسجيل القيمة المرجعية من مصدرها الموثق لا من ذاكرتك، والتوقف عند الاختلاف.",
            en: "All verification logic is the comparison line; the discipline around it is the profession: take the reference value from its documented source, not memory, and stop on mismatch.",
          },
          expectedOutput: "MATCH",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملحوظة: البصمة تثبت السلامة لا الحقيقة",
            en: "Note: a hash proves integrity, not truth",
          },
          body: {
            ar: "ملف كاذب المحتوى له بصمة صحيحة تمامًا. البصمة تقول «لم يتغير منذ بصمناه» ولا تقول «محتواه صادق» ولا «فلان كتبه».",
            en: "A file with false content has a perfectly valid hash. The hash says 'unchanged since we hashed it', not 'its content is true' or 'so-and-so wrote it'.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار البصمة تشفيرًا يخفي المحتوى",
          en: "Mistake: treating a hash as encryption hiding content",
        },
        body: {
          ar: "لا مفتاح ولا فك؛ البصمة ختم سلامة فقط ومن يملك الملف يقرأه.",
          en: "No key, no decryption; a hash is an integrity seal only, and file holders can read it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسجيل بصمة بلا اسم خوارزمية",
          en: "Mistake: recording a hash without its algorithm",
        },
        body: {
          ar: "قيمة بلا خوارزمية لا تُقارن ولا تُدافع. اكتب SHA-256: ثم القيمة دائمًا.",
          en: "A value without algorithm cannot be compared or defended. Always write SHA-256: then the value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استبعاد ملف معروف البصمة دون نظر لسياقه",
          en: "Mistake: excluding a known-hash file ignoring context",
        },
        body: {
          ar: "مكان أو وقت أو اسم غريب قد يجعل الشرعي مهمًا. الاستبعاد موثق وقابل للمراجعة.",
          en: "Strange place, time, or name can make a legitimate file matter. Exclusion is documented and reviewable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بصمات مجلد ومقارنة",
          en: "Exercise: folder hashing and comparison",
        },
        prompt: {
          ar: "أنشئ مجلد تدريب فيه ثلاثة ملفات، احسب بصمة كل ملف بسكربت، ثم عدّل ملفًا وأعد الحساب وحدد المتغير آليًا.",
          en: "Create a practice folder with three files, hash each with a script, modify one, re-hash, and identify the changed file automatically.",
        },
        requirements: {
          ar: [
            "قائمة بصمات أولى محفوظة في ملف.",
            "كشف آلي للملف المتغير بالمقارنة.",
          ],
          en: [
            "First hash list saved to a file.",
            "Automatic detection of the changed file by comparison.",
          ],
        },
        hint: {
          ar: "قاموس اسم->بصمة ثم مقارنة قاموسين؛ أو hashdeep إن توفر.",
          en: "A name-to-hash dictionary compared twice; or hashdeep if available.",
        },
        solution: {
          language: "python",
          code: "import hashlib, os\ndef hashes(folder):\n    return {f: hashlib.sha256(open(os.path.join(folder,f),'rb').read()).hexdigest()\n            for f in sorted(os.listdir(folder))}\nbefore = hashes('practice')\n# عدّل ملفًا واحدًا هنا ثم:\nafter = hashes('practice')\nprint([f for f in before if before[f] != after.get(f)])",
          explanation: {
            ar: "المقارنة الآلية تكشف المتغير دون عين بشرية؛ هكذا تعمل hashdeep على نطاق أوسع.",
            en: "Automatic comparison finds the changed file without human eyes; hashdeep does this at larger scale.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل تحقق قضية",
          en: "Exercise: case verification log",
        },
        prompt: {
          ar: "اكتب سجل تحقق من خمس نقاط لصورة قضية تجريبية: جمع، استلام، قبل تحليل، بعد نسخ، قبل تقرير — بخوارزمية وقيمة ونتيجة.",
          en: "Write a five-point verification log for a practice case image: collection, receipt, before analysis, after copy, before report — algorithm, value, result.",
        },
        requirements: {
          ar: [
            "خمسة أسطر كاملة بلا فجوة.",
            "قيمة واحدة متسقة أو اختلاف موثق ومعالج.",
          ],
          en: [
            "Five complete lines, no gap.",
            "One consistent value, or a documented handled mismatch.",
          ],
        },
        hint: {
          ar: "استخدم بصمة ملفك التدريبي الحقيقية لا قيمة مخترعة.",
          en: "Use your practice file's real hash, not an invented value.",
        },
        solution: {
          language: "bash",
          code: "cat > verify.txt <<'EOF'\ncollect  SHA-256 e69fdd4d... MATCH (full value in case file)\nreceipt  SHA-256 verified MATCH\npre-analysis MATCH | after-copy MATCH | pre-report MATCH\nEOF\ncat verify.txt",
          explanation: {
            ar: "سجل قصير يثبت سلامة متصلة من الجمع إلى التقرير؛ القيم الكاملة في ملف القضية.",
            en: "A short log proving continuous integrity from collection to report; full values in the case file.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البصمة ختم سلامة: حتمية وأحادية الاتجاه ومقاومة تصادم.",
      "SHA-256 أساس حديث، وMD5 تاريخي بحدود موثقة.",
      "مجموعات معروفة تستبعد الضجيج مع انتباه للسياق.",
      "تحقق عند كل نقل وفتح ونسخ، وتوقف عند أي اختلاف.",
      "البصمة تثبت عدم التغير لا صدق المحتوى ولا هوية الفاعل.",
    ],
    takeawaysEn: [
      "A hash is an integrity seal: deterministic, one-way, collision-resistant.",
      "SHA-256 is the modern baseline; MD5 is historical with documented limits.",
      "Known sets exclude noise, with attention to context.",
      "Verify at every transfer, opening, and copy; stop on any mismatch.",
      "A hash proves unchanged, not content truth or actor identity.",
    ],
    glossary: [
      {
        term: "Hash Function",
        termAr: "دالة البصمة",
        definition: {
          ar: "تحول بيانات بأي حجم لقيمة ثابتة الطول تكشف التغيير.",
          en: "Turns data of any size into a fixed-length value revealing change.",
        },
      },
      {
        term: "Collision",
        termAr: "التصادم",
        definition: {
          ar: "مدخلان مختلفان يعطيان البصمة نفسها.",
          en: "Two different inputs producing the same hash.",
        },
      },
      {
        term: "Known-File Hash Set",
        termAr: "مجموعة بصمات معروفة",
        definition: {
          ar: "قائمة بصمات ملفات شرعية لاستبعادها من المراجعة.",
          en: "List of legitimate file hashes to exclude from review.",
        },
      },
      {
        term: "Fuzzy Hashing",
        termAr: "البصمة التقريبية",
        definition: {
          ar: "مقارنة تشابه محتوى لا تطابقه التام.",
          en: "Comparing content similarity, not exact identity.",
        },
      },
      {
        term: "Integrity",
        termAr: "السلامة",
        definition: {
          ar: "إثبات أن البيانات لم تتغير منذ لحظة موثقة.",
          en: "Proof data has not changed since a documented moment.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# تحقق سلامة\nimport hashlib\nprint(hashlib.sha256(b'evidence').hexdigest()[:16], '...')",
    quiz: [
      {
        questionAr: "ما الذي تثبته بصمة مطابقة عند التحقق؟",
        questionEn: "What does a matching hash at verification prove?",
        optionsAr: [
          "أن محتوى الملف صادق وصحيح الوقائع",
          "أن صاحب الجهاز هو من أنشأ الملف شخصيًا",
          "أن الملف آمن وخالٍ من أي برمجية خبيثة",
          "أن البيانات لم تتغير منذ بصمها المرجعي",
        ],
        optionsEn: [
          "The file content is factually true",
          "The device owner personally created the file",
          "The file is safe and free of any malware",
          "Data is unchanged since the reference hashing",
        ],
        answer: 3,
        explanationAr:
          "البصمة سلامة فقط؛ الصدق والفاعل والأمان أسئلة أخرى بأدلة أخرى.",
        explanationEn:
          "A hash is integrity only; truth, actor, and safety are other questions with other evidence.",
      },
      {
        questionAr: "لماذا لا نعتمد MD5 وحده اليوم دليل سلامة؟",
        questionEn: "Why not rely on MD5 alone today for integrity?",
        optionsAr: [
          "تصادمات عملية مصنوعة تضعف مقاومته",
          "لأنه أبطأ من SHA-256 في كل الأجهزة الحديثة",
          "لأنه ينتج قيمة أطول مما تستوعبه التقارير",
          "لأنه لا يعمل إلا على ملفات نصية صغيرة",
        ],
        optionsEn: [
          "Practical manufactured collisions weaken its resistance",
          "It is slower than SHA-256 on all modern machines",
          "It produces values too long for reports",
          "It only works on small text files",
        ],
        answer: 0,
        explanationAr:
          "MD5 قصير ومكسور التصادم عمليًا؛ نقرأه تاريخيًا ونبصم حديثًا بـSHA-256.",
        explanationEn:
          "MD5 is short and practically collision-broken; read it historically, hash modernly with SHA-256.",
      },
      {
        questionAr:
          "ملف نظام شرعي البصمة وجد في مجلد مؤقت باسم غريب وقت الحادث.؟",
        questionEn:
          "A known-legitimate system file sits in a temp folder with a strange name at incident time.?",
        optionsAr: [
          "يُستبعد فورًا لأن بصمته معروفة وشرعية",
          "يبقى مهمًا: السياق الغريب يتغلب على الاستبعاد الآلي",
          "يُحذف من الصورة حتى لا يشتت التحليل",
          "يُعتبر دليل إدانة قاطعًا دون أي فحص إضافي في كل الحالات ودون أي استثناء أو سياق",
        ],
        optionsEn: [
          "Exclude immediately; its hash is known-legitimate",
          "It stays relevant: strange context overrides automatic exclusion",
          "Delete it from the image to avoid distraction",
          "Treat it as conclusive guilt without further checks in every case, without any exception or context",
        ],
        answer: 1,
        explanationAr:
          "البصمة تقول المحتوى معروف؛ المكان والوقت والاسم قد يروون قصة أخرى.",
        explanationEn:
          "The hash says content is known; place, time, and name may tell another story.",
      },
      {
        questionAr: "اختلفت بصمة نسخة العمل عن الأم قبل التحليل. أول تصرف؟",
        questionEn:
          "Working copy hash differs from master before analysis. First action?",
        optionsAr: [
          "إيقاف العمل وعزل النسخة والعودة للأم والتوثيق",
          "تحليل النسخة فالاختلاف غالبًا بت واحد تافه",
          "تحديث سجل البصمة بالقيمة الجديدة ومتابعة العمل",
          "إعادة حساب البصمة مرارًا حتى تطابق المطلوب",
        ],
        optionsEn: [
          "Stop, isolate the copy, return to master, document",
          "Analyze it; the difference is probably one trivial bit",
          "Update the hash record to the new value and continue",
          "Recompute repeatedly until it matches the expected",
        ],
        answer: 0,
        explanationAr:
          "الاختلاف إشارة توقف صُنعت البصمة لأجلها؛ لا تحليل على سلامة مشكوك فيها.",
        explanationEn:
          "A mismatch is the stop signal hashes exist for; no analysis on doubtful integrity.",
      },
    ],
  },
  {
    slug: "file-systems-ntfs-fat-ext4-artifacts",
    titleAr: "أنظمة الملفات (File Systems): NTFS وFAT وext4 وآثارها الجنائية",
    titleEn: "File Systems: NTFS, FAT, and ext4 Forensic Artifacts",
    summaryAr:
      "نظام الملفات (File System) هو أمين مكتبة القرص: يعرف أين كل ملف ومتى تغير وماذا حُذف. تقارن NTFS وFAT32 وext4 من زاوية المحقق: جداول الملفات، الطوابع الزمنية، المساحات المتبقية، والسجلات اليومية، وتفحص توقيع ملف بنفسك.",
    summaryEn:
      "The file system is the disk's librarian: it knows where each file is, when it changed, and what was deleted. Compare NTFS, FAT32, and ext4 from an investigator's view: file tables, timestamps, slack space, and journals, and inspect a file signature yourself.",
    duration: "80 دقيقة",
    source: "https://www.sleuthkit.org/",
    prerequisitesAr: [
      "دروس التصوير والبصمات: تعمل على صورة لا أصل.",
      "فهم ملف ومجلد؛ البنية الداخلية من الصفر هنا.",
    ],
    prerequisitesEn: [
      "Imaging and hashing lessons: you work on an image, not the original.",
      "Files and folders understood; internals from zero here.",
    ],
    objectivesAr: [
      "شرح مكونات نظام ملفات: بيانات وصفية، تخصيص، مساحة حرة.",
      "مقارنة NTFS وFAT32 وext4 جنائيًا بمعايير واضحة.",
      "قراءة طوابع MACB وفهم حدود تفسيرها الزمني.",
      "التعرف على Slack Space والسجل اليومي Journal كمصدرَي دليل.",
      "فحص توقيع ملف Magic Bytes وكشف امتداد مضلل.",
    ],
    objectivesEn: [
      "Explain file-system parts: metadata, allocation, free space.",
      "Compare NTFS, FAT32, and ext4 forensically by clear criteria.",
      "Read MACB timestamps and understand their interpretive limits.",
      "Recognize slack space and journals as evidence sources.",
      "Inspect magic bytes and detect a misleading extension.",
    ],
    explanationAr: [
      "القرص وحده بايتات صماء؛ نظام الملفات (File System) خريطة تقول: هذا الملف اسمه كذا، يبدأ عند كتلة كذا، حجمه كذا، أُنشئ وعُدّل ووُصل إليه في أوقات كذا، وصلاحياته كذا. البيانات الوصفية (Metadata: بيانات عن البيانات) هي كنز المحقق الأول: حتى لو حُذف المحتوى قد تبقى الخريطة تشير لمكانه. وحدات التخصيص (Clusters في NTFS/FAT، Blocks في ext4) قطع ثابتة الحجم؛ ملف صغير يشغل وحدة كاملة وبقيتها مساحة متبقية (Slack Space) قد تحمل بقايا ملف أقدم كتب فوقه جزئيًا.",
      "NTFS نظام Windows الحديث: جدول ملفات رئيسي $MFT (Master File Table) سجل لكل ملف بمجلداته وأوقاته ومواضع بياناته، وصلاحيات وتشفير وضغط وسجل يومي $LogFile وسجل تغييرات $UsnJrnl سنفصلهما لاحقًا. FAT32 أبسط وأقدم، شائع في وسائط قابلة للإزالة: جدول تخصيص بلا صلاحيات ولا سجل يومي، وحذفه يعلّم المدخل فقط. ext4 نظام Linux الشائع: Inodes تحمل البيانات الوصفية، وسجل يومي Journal يحفظ عمليات حديثة قد تكشف ملفات حذفت للتو. لا نظام «أفضل» مطلقًا؛ كل نظام يترك آثارًا مختلفة يجب أن تعرف أين تبحث فيها.",
      "الطوابع الزمنية أربعة مشهورة تختصر MACB: تعديل المحتوى Modified، وصول Accessed، تغيير بيانات وصفية Changed، إنشاء/ولادة Born. تفسيرها حذر: النسخ قد يحفظ أو يجدد، والاستعادة تغير، وساعة الجهاز قد تكون خاطئة، والمناطق الزمنية تلعب. وقت واحد لا يبني قضية؛ تقاطع أوقات من مصادر مستقلة يبني خطًا زمنيًا. وتوقيع الملف (Magic Bytes: أول بايتات تعرف نوعه الحقيقي) يكشف تنكرًا: ملف اسمه photo.jpg يبدأ ببايتات PNG ليس JPEG مهما قال الامتداد.",
    ],
    explanationEn: [
      "A disk alone is mute bytes; the file system is the map saying: this file is named so, starts at such block, size so, created/modified/accessed at such times, permissions so. Metadata (data about data) is the investigator's first treasure: even if content is deleted, the map may still point to its place. Allocation units (clusters in NTFS/FAT, blocks in ext4) are fixed-size chunks; a small file occupies a whole unit and the remainder is slack space, possibly holding remnants of an older file partially overwritten.",
      "NTFS is modern Windows: the $MFT (Master File Table) holds a record per file with names, times, and data locations, plus permissions, encryption, compression, the $LogFile journal, and $UsnJrnl change journal detailed later. FAT32 is simpler and older, common on removable media: an allocation table, no permissions, no journal, deletion merely marks the entry. ext4 is common Linux: inodes hold metadata, and a journal records recent operations that may reveal just-deleted files. No system is absolutely 'best'; each leaves different traces and you must know where to look.",
      "Four famous timestamps abbreviate MACB: Modified content, Accessed, metadata Changed, Born/created. Interpret cautiously: copying may preserve or renew, restoring changes, device clocks may be wrong, time zones interfere. One time builds no case; intersecting times from independent sources builds a timeline. A file signature (magic bytes: first bytes identifying its true type) exposes disguise: a file named photo.jpg starting with PNG bytes is not JPEG whatever the extension claims.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: توقيع ملف يكشف امتدادًا كاذبًا",
          en: "From zero: a file signature exposes a lying extension",
        },
        paragraphs: {
          ar: [
            "مثال حقيقي: أنشأنا ملفًا اسمه photo.jpg لكن محتواه يبدأ بتوقيع PNG. (1) نقرأ أول أربعة بايتات. (2) نطبعها. (3) نقارن بتوقيع JPEG المعروف FF D8 FF. النتيجة بايتات PNG ‏(89 50 4E 47) رغم الامتداد. جرّب على ملفاتك التدريبية: غيّر امتداد صورة وافحص توقيعها؛ الامتداد ادعاء، والتوقيع شاهد.",
            "أداة file في لينكس تفعل هذا تلقائيًا لقواعد توقيعات كثيرة، وAutopsy يعلّم عدم تطابق الامتداد والمحتوى أثناء التحليل. سجل التوقيع والامتداد معًا في ملاحظاتك عند أي تناقض.",
          ],
          en: [
            "A real example: we created photo.jpg whose content starts with a PNG signature. (1) Read the first four bytes. (2) Print them. (3) Compare with the known JPEG signature FF D8 FF. Result: PNG bytes (89 50 4E 47) despite the extension. Try on your practice files: rename an image's extension and check its signature; the extension is a claim, the signature a witness.",
            "The file tool on Linux does this automatically for many signatures, and Autopsy flags extension/content mismatches during analysis. Record signature and extension together in notes at any contradiction.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فحص توقيع ملف: الامتداد ادعاء والتوقيع شاهد\nwith open('photo.jpg','rb') as f:\n    magic = f.read(4)\nprint('magic', magic)\nprint('is_png', magic == b'\\x89PNG')\nprint('is_jpeg', magic[:3] == b'\\xff\\xd8\\xff')",
          explanation: {
            ar: "أول أربعة بايتات تقول PNG بينما الاسم يقول JPG: تنكر بسيط يكشفه فحص ثوانٍ. ملفنا التدريبي ناقص البنية عمدًا فأداة file وصفته data؛ التوقيع وحده لا يجعل ملفًا صالحًا كاملًا.",
            en: "The first four bytes say PNG while the name says JPG: simple disguise caught in seconds. Our practice file is deliberately incomplete, so the file tool called it data; a signature alone does not make a complete valid file.",
          },
          expectedOutput: "magic b'\\x89PNG'\nis_png True\nis_jpeg False",
        },
      },
      {
        title: {
          ar: "أين يختبئ الدليل في كل نظام؟",
          en: "Where does evidence hide in each system?",
        },
        paragraphs: {
          ar: [
            "في NTFS ابدأ بـ$MFT للخريطة الكاملة و$UsnJrnl لتسلسل التغييرات و$LogFile لعمليات حديثة. في FAT ابحث في مداخل محذوفة معلّمة ومساحات حرة وسلاسل كتل مقطوعة. في ext4 افحص Inodes محذوفة وسجل Journal ومساحات حرة. في كل نظام: مساحة غير مخصصة ومتبقية قد تحمل محتوى أقدم من الخريطة الحالية، ولهذا الصورة الكاملة لا نسخ الملفات.",
            "أدوات The Sleuth Kit تفتح هذه البنى من سطر الأوامر: mmls لأقسام القرص، fls لقائمة ملفات ومحذوفات، icat لاستخراج محتوى بسجل معين. Autopsy يقدمها بواجهة. إن لم تكن مثبتة عندك وثّق ذلك وتدرب على المفاهيم بملفاتك حتى تثبتها من مصدرها الرسمي.",
          ],
          en: [
            "In NTFS start with $MFT for the full map, $UsnJrnl for change sequence, $LogFile for recent operations. In FAT search marked deleted entries, free space, and broken cluster chains. In ext4 examine deleted inodes, the journal, and free space. In every system: unallocated and slack space may hold content older than the current map — hence full imaging, not file copying.",
            "The Sleuth Kit opens these structures from the command line: mmls for disk partitions, fls for file and deleted listings, icat to extract content by record. Autopsy presents them in a GUI. If not installed, document that and practice concepts on your files until installing from the official source.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة جنائية: NTFS وFAT32 وext4",
            en: "Forensic comparison: NTFS, FAT32, ext4",
          },
          headers: {
            ar: ["المعيار", "NTFS", "FAT32 / ext4"],
            en: ["Criterion", "NTFS", "FAT32 / ext4"],
          },
          rows: [
            {
              cellsAr: [
                "خريطة الملفات",
                "$MFT سجل غني لكل ملف",
                "FAT جدول بسيط / ext4 Inodes",
              ],
              cellsEn: [
                "File map",
                "$MFT rich record per file",
                "FAT simple table / ext4 inodes",
              ],
            },
            {
              cellsAr: [
                "سجل عمليات",
                "$LogFile و$UsnJrnl",
                "FAT لا / ext4 Journal نعم",
              ],
              cellsEn: [
                "Operation journal",
                "$LogFile and $UsnJrnl",
                "FAT no / ext4 journal yes",
              ],
            },
            {
              cellsAr: [
                "صلاحيات وتشفير",
                "نعم مدمج",
                "FAT لا / ext4 صلاحيات نعم",
              ],
              cellsEn: [
                "Permissions/encryption",
                "Yes, built in",
                "FAT no / ext4 permissions yes",
              ],
            },
            {
              cellsAr: [
                "شائع أين؟",
                "أقراص Windows",
                "FAT وسائط قابلة / ext4 Linux",
              ],
              cellsEn: [
                "Common where?",
                "Windows disks",
                "FAT removable / ext4 Linux",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الطوابع الزمنية بلا سذاجة",
          en: "Timestamps without naivety",
        },
        paragraphs: {
          ar: [
            "وقت إنشاء أحدث من وقت تعديل؟ قد يعني نسخًا من مكان آخر حفظ وقت التعديل الأصلي. أوقات كلها صفر أو مستقبلية؟ ساعة جهاز أو عبث أو أداة. لا تقفز لاتهام العبث؛ اجمع تفسيرات بديلة واختبرها بمصادر مستقلة: سجلات نظام، بريد، كاميرات، مزود. المحقق الجيد يكتب «يتسق مع» و«لا يتسق مع» أكثر مما يكتب «يثبت قطعًا».",
            "وثّق المنطقة الزمنية لكل مصدر وحوّل لخط زمني واحد بمرجع واضح كـUTC مع ذكر التحويل. نصف تناقضات الخطوط الزمنية مناطق زمنية متنكرة في صورة كذب.",
          ],
          en: [
            "Creation newer than modification? May mean a copy from elsewhere preserving original modification time. All times zero or future? Device clock, tampering, or a tool. Do not leap to tampering accusations; gather alternative explanations and test with independent sources: system logs, email, CCTV, provider. A good investigator writes 'consistent with' and 'inconsistent with' more than 'proves conclusively'.",
            "Document each source's time zone and convert to one timeline with a clear reference like UTC, stating the conversion. Half of timeline contradictions are time zones disguised as lies.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# قراءة أوقات ملف تدريبي وتحويلها لوقت مقروء\nimport os, datetime\nst = os.stat('note.txt')\nfor name, ts in [('modified', st.st_mtime), ('accessed', st.st_atime)]:\n    print(name, datetime.datetime.fromtimestamp(ts, datetime.timezone.utc).isoformat())",
          explanation: {
            ar: "الأوقات تخزن أرقامًا وتحول لعرض بشري؛ سجل دائمًا المنطقة الزمنية للعرض. لاحظ أن قراءتك للملف قد تحدث وقت الوصول بحسب النظام وإعداداته.",
            en: "Times are stored as numbers and converted for human display; always record the display time zone. Note your own reading may update access time depending on OS settings.",
          },
          expectedOutput:
            "modified 2026-12-30T17:42:00+00:00\naccessed 2026-12-30T17:42:00+00:00",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: وقت واحد لا يبني قضية",
            en: "Warning: one timestamp builds no case",
          },
          body: {
            ar: "ساعة خاطئة أو نسخ أو منطقة زمنية قد تفسر وقتًا غريبًا بلا عبث. تقاطع مصادر مستقلة وتفسيرات بديلة مختبرة قبل أي استنتاج زمني.",
            en: "A wrong clock, copying, or time zone can explain a strange time without tampering. Intersect independent sources and test alternative explanations before any time conclusion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصديق امتداد الملف دون توقيعه",
          en: "Mistake: trusting extension without signature",
        },
        body: {
          ar: "التنكر بتغيير الامتداد أقدم حيلة. افحص Magic Bytes وعلّم عدم التطابق.",
          en: "Extension disguise is the oldest trick. Check magic bytes and flag mismatches.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير وقت ملف بمعزل عن ساعته ومنطقته",
          en: "Mistake: interpreting a file time ignoring clock and zone",
        },
        body: {
          ar: "فرق ساعة أو منطقة يصنع تناقضًا وهميًا. وثّق المرجع وحوّل لUTC.",
          en: "Clock or zone offset creates imaginary contradictions. Document reference, convert to UTC.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إهمال المساحة المتبقية وغير المخصصة",
          en: "Mistake: neglecting slack and unallocated space",
        },
        body: {
          ar: "بقايا أقدم من الخريطة الحالية قد تحمل الدليل. لهذا صورة كاملة لا نسخ ملفات.",
          en: "Remnants older than the current map may hold evidence. Hence full image, not file copy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كشف تنكر امتداد",
          en: "Exercise: expose extension disguise",
        },
        prompt: {
          ar: "خذ ثلاثة ملفات تدريبية بأنواع مختلفة، غيّر امتداد واحد، وافحص توقيعاتها بسكربت أو أداة file وحدد المتنكر.",
          en: "Take three practice files of different types, change one's extension, inspect signatures by script or file tool, and identify the disguised one.",
        },
        requirements: {
          ar: [
            "توقيع كل ملف مسجل بايتات أو وصف أداة.",
            "تحديد المتنكر مع تعليل.",
          ],
          en: [
            "Each file's signature recorded as bytes or tool description.",
            "Disguised file identified with reasoning.",
          ],
        },
        hint: {
          ar: "PNG يبدأ 89 50 4E 47 وJPEG يبدأ FF D8 وPDF يبدأ %PDF.",
          en: "PNG starts 89 50 4E 47, JPEG FF D8, PDF %PDF.",
        },
        solution: {
          language: "python",
          code: "sigs = {b'\\x89PNG':'PNG', b'\\xff\\xd8\\xff':'JPEG', b'%PDF':'PDF'}\nfor name in ['a.png','b.jpg','c.pdf']:\n    magic = open(name,'rb').read(4)\n    print(name, magic, sigs.get(magic, sigs.get(magic[:3],'unknown'))) ",
          explanation: {
            ar: "مقارنة التوقيع بالامتداد آليًا تعلّم التنكر؛ هكذا تفعل وحدات Autopsy على نطاق واسع.",
            en: "Automatic signature-vs-extension comparison flags disguise; Autopsy modules do this at scale.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة آثار نظام ملفات",
          en: "Exercise: file-system artifact map",
        },
        prompt: {
          ar: "لقرص Windows ووسيط FAT ونظام Linux: اذكر أين تبحث أولًا عن ملف محذوف حديثًا في كل منها ولماذا.",
          en: "For a Windows disk, FAT medium, and Linux system: state where you search first for a recently deleted file in each, and why.",
        },
        requirements: {
          ar: [
            "موضع بحث أول لكل نظام مع تعليل بنيوي.",
            "ذكر مساحة غير مخصصة كاحتمال مشترك.",
          ],
          en: [
            "First search location per system with structural reasoning.",
            "Unallocated space noted as shared possibility.",
          ],
        },
        hint: {
          ar: "NTFS له $MFT وسجلات، FAT مداخل معلّمة، ext4 Inodes وسجل يومي.",
          en: "NTFS has $MFT and journals, FAT marked entries, ext4 inodes and journal.",
        },
        solution: {
          language: "bash",
          code: "cat > map.txt <<'EOF'\nNTFS: $MFT deleted records + $UsnJrnl + unallocated\nFAT32: marked deleted entries + free clusters\nEXT4: deleted inodes + journal + free blocks\nEOF\ncat map.txt",
          explanation: {
            ar: "خريطة بحث بحسب البنية توفر ساعات بحث عشوائي في بايتات صماء.",
            en: "A structure-based search map saves hours of random searching in mute bytes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نظام الملفات خريطة وبيانات وصفية قبل أن يكون محتوى.",
      "NTFS غني بـ$MFT والسجلات، FAT بسيط، ext4 بـInodes وسجل.",
      "Slack وغير المخصص يحملان بقايا أقدم من الخريطة.",
      "MACB تُفسر بحذر مع ساعة ومنطقة ومصادر متقاطعة.",
      "الامتداد ادعاء والتوقيع Magic Bytes شاهد.",
    ],
    takeawaysEn: [
      "The file system is map and metadata before content.",
      "NTFS is rich with $MFT and journals, FAT simple, ext4 inodes plus journal.",
      "Slack and unallocated hold remnants older than the map.",
      "Interpret MACB cautiously with clock, zone, and intersecting sources.",
      "Extension is a claim; magic bytes are a witness.",
    ],
    glossary: [
      {
        term: "File System",
        termAr: "نظام الملفات",
        definition: {
          ar: "خريطة تنظيم الملفات على القرص وبياناتها الوصفية.",
          en: "The map organizing files on disk and their metadata.",
        },
      },
      {
        term: "Metadata",
        termAr: "البيانات الوصفية",
        definition: {
          ar: "بيانات عن البيانات: اسم وحجم وأوقات ومواضع.",
          en: "Data about data: name, size, times, locations.",
        },
      },
      {
        term: "Slack Space",
        termAr: "المساحة المتبقية",
        definition: {
          ar: "بقية وحدة تخصيص بعد نهاية ملف صغير قد تحمل بقايا.",
          en: "Remainder of an allocation unit after a small file, may hold remnants.",
        },
      },
      {
        term: "Journal",
        termAr: "السجل اليومي",
        definition: {
          ar: "سجل عمليات نظام ملفات حديثة قد يكشف حذفًا قريبًا.",
          en: "Record of recent file-system operations, may reveal recent deletion.",
        },
      },
      {
        term: "Magic Bytes",
        termAr: "بايتات التوقيع",
        definition: {
          ar: "أول بايتات تعرف نوع الملف الحقيقي بصرف النظر عن اسمه.",
          en: "First bytes identifying true file type regardless of name.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# توقيع ملف\nmagic = open('photo.jpg','rb').read(4)\nprint(magic)  # PNG رغم الامتداد؟",
    quiz: [
      {
        questionAr:
          "ملف اسمه report.pdf يبدأ ببايتات MZ التنفيذية. الاستنتاج الحذر؟",
        questionEn:
          "report.pdf starts with executable MZ bytes. Cautious conclusion?",
        optionsAr: [
          "هو مستند PDF سليم والامتداد يثبت نوعه قطعًا",
          "هو صورة مضغوطة لأن كل الملفات تبدأ هكذا",
          "يُفتح بالنقر المزدوج فورًا لمعرفة حقيقته",
          "محتواه تنفيذي متنكر بامتداد مستند؛ يفحص بأمان كبرنامج",
        ],
        optionsEn: [
          "It is a valid PDF; extension proves type conclusively",
          "It is a compressed image; all files start this way",
          "Double-click it immediately to learn the truth",
          "Executable content disguised as document; examine safely as a program",
        ],
        answer: 3,
        explanationAr:
          "التوقيع يتغلب على الامتداد؛ والمحتوى التنفيذي المتنكر لا يُشغّل لاستكشافه.",
        explanationEn:
          "Signature beats extension; disguised executable content is never run to explore it.",
      },
      {
        questionAr: "أين تبحث أولًا عن حذف حديث في NTFS؟",
        questionEn: "Where first for a recent deletion in NTFS?",
        optionsAr: [
          "سجلات $MFT المحذوفة و$UsnJrnl والمساحة غير المخصصة",
          "سلة مهملات سطح المكتب فقط دون أي موضع آخر",
          "إعدادات الشاشة وخلفيتها الحالية في النظام",
          "ذاكرة الطابعة المؤقتة وسجل أوراقها المطبوعة",
        ],
        optionsEn: [
          "Deleted $MFT records, $UsnJrnl, and unallocated space",
          "Desktop recycle bin only, nowhere else",
          "Screen settings and current wallpaper",
          "Printer memory and its printed-page log",
        ],
        answer: 0,
        explanationAr:
          "بنية NTFS تحتفظ بسجلات وتسلسل تغييرات؛ ابدأ من الخريطة والسجل.",
        explanationEn:
          "NTFS structure retains records and change sequence; start from map and journal.",
      },
      {
        questionAr: "وقت إنشاء ملف أحدث من وقت تعديله بسنة. تفسير محتمل بريء؟",
        questionEn:
          "File creation a year newer than modification. Possible innocent explanation?",
        optionsAr: [
          "سافر الملف عبر الزمن إلى الماضي ثم عاد",
          "نُسخ من مكان آخر فحفظ وقت التعديل الأصلي",
          "القرص يكذب دائمًا ولا قيمة لأي وقت فيه",
          "المستخدم مذنب قطعًا لأن الوقتين مختلفان",
        ],
        optionsEn: [
          "The file time-travelled to the past and back",
          "Copied from elsewhere preserving original modification time",
          "Disks always lie; no time on them has value",
          "The user is certainly guilty because times differ",
        ],
        answer: 1,
        explanationAr:
          "النسخ يفسر النمط غالبًا؛ اختبر تفسيرات بديلة بمصادر مستقلة.",
        explanationEn:
          "Copying commonly explains this pattern; test alternatives with independent sources.",
      },
      {
        questionAr: "ما المساحة المتبقية Slack Space جنائيًا؟",
        questionEn: "What is slack space forensically?",
        optionsAr: [
          "مساحة فارغة مضمونة النظافة لا تحوي أي بايت",
          "ذاكرة مؤقتة في المعالج تختفي بالإطفاء فورًا في كل الحالات ودون أي استثناء أو سياق",
          "قسم مخفي يصنعه نظام التشغيل للتجسس",
          "بقية وحدة تخصيص قد تحمل بقايا ملف أقدم",
        ],
        optionsEn: [
          "Guaranteed-clean empty space with no bytes",
          "CPU cache vanishing instantly at power-off in every case, without any exception or context",
          "A hidden partition the OS makes for spying",
          "Allocation-unit remainder possibly holding older file remnants",
        ],
        answer: 3,
        explanationAr: "ملف صغير لا يملأ وحدته؛ البقية قد تكون ذاكرة ملف سابق.",
        explanationEn:
          "A small file does not fill its unit; the remainder may remember a previous file.",
      },
    ],
  },
  {
    slug: "unit-1-project-evidence-intake",
    titleAr:
      "مشروع الوحدة 1: استلام دليل وتصويره وتوثيقه (Evidence Intake Project)",
    titleEn: "Unit 1 Project: Evidence Intake, Imaging, and Documentation",
    summaryAr:
      "مشروع تطبيقي يجمع الوحدة الأولى: قضية تجريبية كاملة من التصريح وسجل الحيازة إلى خطة جمع مرتبة بالتطاير وتصوير ملف/وسيط تدريبي وبصمات تحقق وملف قضية منظم، بمعايير قبول قابلة للقياس وسلّم تقييم من 100 نقطة.",
    summaryEn:
      "A hands-on project integrating Unit 1: a complete practice case from authorization and custody log to volatility-ordered collection plan, imaging a practice file/medium, verification hashes, and an organized case file — with measurable acceptance criteria and a 100-point rubric.",
    duration: "120 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/86/final",
    prerequisitesAr: [
      "دروس الوحدة 1 كلها: قانون وحيازة وتطاير ومختبر وتصوير وبصمات وأنظمة ملفات.",
      "وسيط أو ملفات تدريبية تملكها فقط؛ لا بيانات أشخاص حقيقيين.",
    ],
    prerequisitesEn: [
      "All Unit 1 lessons: law, custody, volatility, lab, imaging, hashing, file systems.",
      "Practice medium or files you own only; no real people's data.",
    ],
    objectivesAr: [
      "تنفيذ استلام دليل تجريبي بتصريح وملصق وسجل حيازة مغلق.",
      "كتابة خطة جمع مرتبة بالتطاير والاحتفاظ لمصادر متعددة.",
      "تصوير وسيط/ملف تدريبي والتحقق ببصمة SHA-256 موثقة.",
      "بناء ملف قضية منظم بملاحظات قابلة لإعادة الإنتاج.",
      "تقييم عملك بسلّم 100 نقطة ومعايير قبول قابلة للقياس.",
    ],
    objectivesEn: [
      "Perform practice evidence intake with authorization, label, closed custody log.",
      "Write a collection plan ordered by volatility and retention for multiple sources.",
      "Image a practice medium/file and verify with documented SHA-256.",
      "Build an organized case file with reproducible notes.",
      "Grade your work with a 100-point rubric and measurable acceptance criteria.",
    ],
    explanationAr: [
      "سيناريو المشروع: شركة تجريبية تطلب فحص قرص خارجي يملكه قسم تقنية المعلومات لديها، يُشتبه أنه استُخدم لنقل ملفات مشروع، مع حاسوب مكتبي ما زال يعمل وهاتف موظف مقفل وسجلات سحابية تحتفظ 30 يومًا وكاميرا مدخل تحتفظ 7 أيام. أنت المحقق؛ كل شيء تجريبي وتنشئ ملفاته بنفسك. مهمتك ليست إدانة أحد بل إثبات منهجية: تصريح مكتوب النطاق، استلام موثق، خطة جمع، تصوير سليم، بصمات، وملف قضية يستطيع زميل إكماله دون سؤالك.",
      "معايير القبول القابلة للقياس: (1) وثيقة تصريح تحدد المالك والنطاق والمدة وما هو خارج النطاق. (2) ملصق دليل وسجل حيازة بخمسة أسطر على الأقل بلا فجوة زمنية. (3) خطة جمع لخمسة مصادر مرتبة بالتطاير مع تنبيه احتفاظ الكاميرا والسحابة. (4) صورة/نسخة تدريبية ببصمة SHA-256 مطابقة بين الأصل والنسخة ومسجلة بخوارزميتها. (5) هيكل مجلدات قضية كامل وملاحظة لكل خطوة بأداة وإصدار ووقت ونتيجة. (6) فقرة حدود: ما لم تفحصه ولماذا. أي معيار ناقص يعني مشروعًا غير مكتمل مهما بدا التحليل ذكيًا.",
      "سلّم التقييم من 100: تصريح ونطاق 15، حيازة وتوثيق استلام 20، خطة جمع وتطاير واحتفاظ 20، تصوير وبصمات تحقق 25، ملف قضية وملاحظات قابلة لإعادة الإنتاج 15، حدود وأخلاقيات وعرض 5. النجاح 70، والإتقان 85 فأكثر مع صفر أخطاء سلامة (لا لمس أصل بلا مانع/توثيق، لا فحص خارج نطاق). قيّم نفسك بصدق؛ المحقق الذي يضخم درجته اليوم يضخم استنتاجه غدًا.",
    ],
    explanationEn: [
      "Project scenario: a practice company asks you to examine an external drive owned by its IT department, suspected of carrying project files, plus a still-running office PC, a locked employee phone, cloud logs retaining 30 days, and an entrance camera retaining 7 days. You are the investigator; everything is practice data you create. Your mission is not convicting anyone but proving method: written scoped authorization, documented intake, collection plan, sound imaging, hashes, and a case file a colleague can continue without asking you.",
      "Measurable acceptance criteria: (1) authorization document naming owner, scope, duration, and out-of-scope items. (2) Evidence label and custody log of at least five lines with no time gap. (3) Collection plan for five sources ordered by volatility with camera/cloud retention flagged. (4) Practice image/copy with matching SHA-256 between original and copy, recorded with algorithm. (5) Complete case folder structure and a note per step with tool, version, time, result. (6) A limits paragraph: what you did not examine and why. Any missing criterion means an incomplete project however clever the analysis looks.",
      "100-point rubric: authorization and scope 15, custody and intake documentation 20, collection plan/volatility/retention 20, imaging and verification hashes 25, case file and reproducible notes 15, limits/ethics/presentation 5. Pass at 70; mastery at 85+ with zero integrity errors (no touching originals without blocker/documentation, no out-of-scope examination). Grade yourself honestly; an investigator inflating today's score inflates tomorrow's conclusion.",
    ],
    sections: [
      {
        title: {
          ar: "تنفيذ المشروع خطوة خطوة",
          en: "Executing the project step by step",
        },
        paragraphs: {
          ar: [
            "الترتيب: (1) اكتب التصريح والنطاق قبل لمس أي شيء. (2) صوّر ووثّق حالة كل مصدر وساعته. (3) رتّب الجمع: ذاكرة وشبكة الحاسوب العامل، طلب حفظ كاميرا وسحابة، تصوير القرص بمانع كتابة، هاتف بشحن وعزل وإجراء مختص. (4) بصمات عند كل نقل. (5) ملف قضية وملاحظات أولًا بأول. في تدريبك المنزلي نفّذ فعليًا على ملفات تنشئها، واكتب بقية المصادر خطة موثقة لا ادعاء تنفيذ.",
            "مثال كود يولد ملف قضية وبصمة ملف تدريبي وسجل تحقق في خطوة واحدة قابلة لإعادة التشغيل؛ غيّر رقم القضية ولاحظ اتساق الأسماء.",
          ],
          en: [
            "Order: (1) Write authorization and scope before touching anything. (2) Photograph and document each source's state and clock. (3) Order collection: running PC memory/network, camera/cloud hold requests, disk imaging via write blocker, phone charged/isolated under proper procedure. (4) Hashes at every transfer. (5) Case file and notes as you go. At home, actually execute on files you create; write remaining sources as a documented plan, not claimed execution.",
            "Example code generates a case file, practice-file hash, and verification log in one re-runnable step; change the case number and notice consistent naming.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# مشروع الوحدة: ملف قضية وبصمة وتحقق\nimport hashlib, os\ncase='DF-001'\nfor sub in ['01-authorization-custody','02-images','03-notes','04-outputs','05-report']:\n    os.makedirs(f'{case}/{sub}', exist_ok=True)\ndata=b'Sanad Academy forensic sample\\nCase: DF-001\\n'\nopen(f'{case}/02-images/note.txt','wb').write(data)\nprint(case, 'sha256', hashlib.sha256(data).hexdigest())\nprint('folders ready:', len(os.listdir(case)))",
          explanation: {
            ar: "ينشئ الهيكل ويكتب ملفًا تدريبيًا ويبصمه؛ البصمة نفسها المعروفة من الدرس الأول لأن البيانات نفسها، وهذا اتساق متوقع يثبت الحتمية.",
            en: "Creates the structure, writes a practice file, and hashes it; the same known hash as lesson one because data is identical — expected consistency proving determinism.",
          },
          expectedOutput:
            "DF-001 sha256 e69fdd4d9076fd89480849d3cbe41a565d43defc85c9b9160af7a4d38daf314c\nfolders ready: 5",
        },
      },
      {
        title: {
          ar: "سلّم التقييم ومعايير القبول",
          en: "Rubric and acceptance criteria",
        },
        paragraphs: {
          ar: [
            "قيّم كل بند بدليل لا بانطباع: أين الوثيقة؟ ما السطر؟ ما البصمة؟ بند بلا دليل صفر مهما تذكرت أنك فعلته؛ في الجنائيات ما لم يُوثق لم يحدث عمليًا. وخطأ سلامة واحد — فحص خارج نطاق أو لمس أصل بلا توثيق — يوقف المشروع ويعاد من البداية، لأن المنهجية هي المنتج.",
            "اعرض مشروعك على زميل أو على نفسك بعد يوم: هل يستطيع تتبع الدليل من التصريح إلى البصمة دون سؤالك؟ كل سؤال يطرحه هو ثغرة توثيق تصلحها الآن.",
          ],
          en: [
            "Grade each item by evidence, not impression: where is the document? Which line? What hash? An item without evidence scores zero however well you remember doing it; in forensics, undocumented effectively did not happen. One integrity error — out-of-scope examination or undocumented original touching — stops the project and restarts it, because method is the product.",
            "Show the project to a colleague, or yourself after a day: can they trace evidence from authorization to hash without asking you? Every question they ask is a documentation gap to fix now.",
          ],
        },
        table: {
          title: {
            ar: "سلّم تقييم مشروع الوحدة 1 (100 نقطة)",
            en: "Unit 1 project rubric (100 points)",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل القبول"],
            en: ["Item", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "تصريح ونطاق مكتوب",
                "15",
                "وثيقة مالك ونطاق ومدة وخارج النطاق",
              ],
              cellsEn: [
                "Written authorization and scope",
                "15",
                "Owner, scope, duration, out-of-scope document",
              ],
            },
            {
              cellsAr: [
                "حيازة واستلام موثق",
                "20",
                "ملصق وسجل 5 أسطر بلا فجوة",
              ],
              cellsEn: [
                "Custody and documented intake",
                "20",
                "Label and 5-line log, no gap",
              ],
            },
            {
              cellsAr: [
                "خطة جمع وتطاير واحتفاظ",
                "20",
                "5 مصادر مرتبة وتنبيها احتفاظ",
              ],
              cellsEn: [
                "Collection plan, volatility, retention",
                "20",
                "5 ordered sources, retention flags",
              ],
            },
            {
              cellsAr: [
                "تصوير وبصمات تحقق",
                "25",
                "SHA-256 مطابقة ومسجلة بخوارزمية",
              ],
              cellsEn: [
                "Imaging and verification hashes",
                "25",
                "Matching SHA-256 recorded with algorithm",
              ],
            },
            {
              cellsAr: [
                "ملف قضية وملاحظات وحدود",
                "20",
                "هيكل كامل وملاحظة لكل خطوة وفقرة حدود",
              ],
              cellsEn: [
                "Case file, notes, limits",
                "20",
                "Full structure, note per step, limits paragraph",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أخطاء مشروع شائعة وإصلاحها",
          en: "Common project errors and fixes",
        },
        paragraphs: {
          ar: [
            "أشهرها: بدء التحليل قبل اكتمال التصريح والنطاق، خطة جمع تنسى الاحتفاظ، بصمة بلا خوارزمية، ملاحظات من الذاكرة، وادعاء تنفيذ خطوات لم تنفذها على مصادر سيناريو. الإصلاح دائمًا وثائقي: ارجع خطوة، وثّق، وصرّح بحدود ما نفذته فعلًا مقابل ما خططته. الصدق في الحدود علامة احتراف لا ضعف.",
            "بعد إتمام المشروع احتفظ بملف قضيتك التدريبية؛ ستعيد استخدام هيكله وبصماته وخطته في وحدتي الآثار والذاكرة ثم القضية الختامية، فيتراكم عملك بدل أن يتبخر.",
          ],
          en: [
            "Most common: starting analysis before authorization/scope complete, collection plan forgetting retention, hash without algorithm, notes from memory, and claiming execution of scenario steps never performed. The fix is always documentary: step back, document, and declare limits of what you actually did versus planned. Honesty about limits is professionalism, not weakness.",
            "After completing the project keep your practice case file; you will reuse its structure, hashes, and plan in the artifacts/memory unit and the final capstone, so work accumulates instead of evaporating.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تقييم ذاتي بسلّم المشروع\nscores={'authorization':13,'custody':18,'plan':17,'imaging_hash':23,'casefile':13}\nprint('total', sum(scores.values()), '/ 100')\nprint('mastery' if sum(scores.values())>=85 else 'pass' if sum(scores.values())>=70 else 'redo')",
          explanation: {
            ar: "درجات مثال مجموعها 84: نجاح قوي دون إتقان؛ بند ناقصان يمنعان 85. قيّم بدليلك الفعلي لا بهذا المثال.",
            en: "Example scores total 84: strong pass, not mastery; two shortfalls block 85. Grade by your actual evidence, not this example.",
          },
          expectedOutput: "total 84 / 100\npass",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة المشروع: منهجية قبل نتيجة",
            en: "Project rule: method before result",
          },
          body: {
            ar: "لا نقاط لاستنتاج مثير بلا تصريح وحيازة وبصمة. في الجنائيات الرقمية الطريق إلى النتيجة جزء من النتيجة، وطريق معيب يفسد أصدق نتيجة.",
            en: "No points for an exciting conclusion without authorization, custody, and hash. In digital forensics the path to the result is part of the result, and a flawed path ruins the truest result.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحليل قبل تصريح ونطاق مكتوبين",
          en: "Mistake: analysis before written authorization/scope",
        },
        body: {
          ar: "قد تفحص خارج حقك وتفسد كل ما بعده. الورقة الأولى دائمًا قبل اللمسة الأولى.",
          en: "You may examine beyond your right and ruin everything after. First paper always before first touch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء تنفيذ خطوات سيناريو لم تنفذها",
          en: "Mistake: claiming scenario steps you never performed",
        },
        body: {
          ar: "الخطة الموثقة محترمة، والادعاء الكاذب يهدم المصداقية. صرّح بالمنفذ والمخطط منفصلين.",
          en: "A documented plan is respectable; false claims destroy credibility. Declare executed vs planned separately.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم ذاتي بالانطباع لا بالدليل",
          en: "Mistake: self-grading by impression, not evidence",
        },
        body: {
          ar: "كل بند يحتاج وثيقة أو سطرًا أو بصمة. بلا دليل صفر، ولو تذكرت فعله.",
          en: "Each item needs a document, line, or hash. No evidence, zero — even if you remember doing it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نفّذ المشروع كاملًا",
          en: "Exercise: execute the full project",
        },
        prompt: {
          ar: "نفّذ معايير القبول الستة في الدرس على قضية تجريبية من إنشائك، وسلّم ملف قضية منظمًا ودرجة ذاتية مبررة بندًا بندًا.",
          en: "Execute the lesson's six acceptance criteria on a practice case you create, delivering an organized case file and item-justified self-grade.",
        },
        requirements: {
          ar: [
            "المعايير الستة كلها بدليل ملموس.",
            "درجة ذاتية بأدلة لا انطباعات، وأخطاء سلامة صفر.",
          ],
          en: [
            "All six criteria with tangible evidence.",
            "Evidence-based self-grade, zero integrity errors.",
          ],
        },
        hint: {
          ar: "ابدأ بالتصريح؛ كل ما بعده يبنى عليه ترتيبًا وتوثيقًا.",
          en: "Start with authorization; everything after builds on it in order and documentation.",
        },
        solution: {
          language: "bash",
          code: "find DF-001 -type f | sort\nsha256sum DF-001/02-images/note.txt",
          explanation: {
            ar: "قائمة ملفات وبصمة هما أبسط إثبات أن ملف القضية موجود ومنظم وقابل للفحص.",
            en: "A file listing and hash are the simplest proof the case file exists, is organized, and is inspectable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة زميل عدائية ودودة",
          en: "Exercise: friendly hostile peer review",
        },
        prompt: {
          ar: "اطلب من زميل أو راجع نفسك بعد يوم بأسئلة: أين التصريح؟ أين فجوة الحيازة؟ لماذا هذا الترتيب؟ ما حدودك؟ وثّق الأسئلة وإصلاحاتها.",
          en: "Ask a colleague, or review yourself after a day: where is authorization? Any custody gap? Why this order? What are your limits? Document questions and fixes.",
        },
        requirements: {
          ar: [
            "أربعة أسئلة على الأقل موثقة.",
            "إصلاح موثق لكل ثغرة وجدتها المراجعة.",
          ],
          en: [
            "At least four documented questions.",
            "A documented fix for each gap found.",
          ],
        },
        hint: {
          ar: "المراجع الذي لا يجد ثغرة لم يبحث جيدًا؛ شجّع الأسئلة الصعبة.",
          en: "A reviewer finding no gap did not search well; encourage hard questions.",
        },
        solution: {
          language: "bash",
          code: "cat > review.txt <<'EOF'\nQ: retention flagged? A: camera 7d + cloud 30d in plan\nQ: hash algorithm stated? A: SHA-256 everywhere\nQ: limits paragraph? A: phone planned, not executed\nEOF\ncat review.txt",
          explanation: {
            ar: "أسئلة المراجعة وإصلاحاتها جزء من ملف القضية، لا اعتراف يخفى.",
            en: "Review questions and fixes belong in the case file, not hidden admissions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع الوحدة يثبت منهجية: تصريح وحيازة وخطة وتصوير وبصمة.",
      "معايير قبول قابلة للقياس قبل أي استنتاج مثير.",
      "سلّم 100 نقطة ونجاح 70 وإتقان 85 بلا أخطاء سلامة.",
      "صرّح بالمنفذ والمخطط والحدود منفصلة وبصدق.",
      "ملف قضيتك التدريبية يرافقك لبقية الكورس.",
    ],
    takeawaysEn: [
      "The unit project proves method: authorization, custody, plan, imaging, hash.",
      "Measurable acceptance criteria before any exciting conclusion.",
      "100-point rubric, pass 70, mastery 85, zero integrity errors.",
      "Declare executed, planned, and limits separately and honestly.",
      "Your practice case file accompanies you through the course.",
    ],
    glossary: [
      {
        term: "Evidence Intake",
        termAr: "استلام الدليل",
        definition: {
          ar: "استقبال قطعة دليل بتوثيق وملصق وسجل حيازة.",
          en: "Receiving an evidence item with documentation, label, custody log.",
        },
      },
      {
        term: "Scope",
        termAr: "نطاق التصريح",
        definition: {
          ar: "حدود ما يجوز فحصه وما هو خارج الإذن صراحة.",
          en: "Boundaries of what may be examined and what is explicitly out.",
        },
      },
      {
        term: "Acceptance Criteria",
        termAr: "معايير القبول",
        definition: {
          ar: "شروط قابلة للقياس يحكم بها على اكتمال العمل.",
          en: "Measurable conditions judging work completeness.",
        },
      },
      {
        term: "Rubric",
        termAr: "سلّم التقييم",
        definition: {
          ar: "توزيع نقاط على بنود العمل بمعايير واضحة.",
          en: "Point distribution across work items with clear criteria.",
        },
      },
      {
        term: "Integrity Error",
        termAr: "خطأ سلامة",
        definition: {
          ar: "كسر منهجي كفحص خارج نطاق أو لمس أصل بلا توثيق.",
          en: "Method breach like out-of-scope examination or undocumented touching.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مشروع الوحدة 1: تصريح -> حيازة -> خطة -> تصوير -> بصمة -> ملف قضية\nprint('intake complete when all six criteria have evidence')",
    quiz: [
      {
        questionAr: "مشروع بلا وثيقة تصريح لكن تحليله ممتاز. الحكم بسلّم الدرس؟",
        questionEn:
          "Project without authorization document but excellent analysis. Rubric verdict?",
        optionsAr: [
          "ممتاز كامل لأن النتيجة التقنية هي الأهم دائمًا",
          "غير مكتمل؛ التصريح معيار قبول لا زخرفة",
          "ينقصه خمس نقاط فقط ويبقى إتقانًا مؤكدًا",
          "يُقبل إن كان المحقق حسن النية والهدف نبيلًا",
        ],
        optionsEn: [
          "Excellent and complete; technical result matters most",
          "Incomplete; authorization is an acceptance criterion, not decoration",
          "Minus five points only, still certain mastery",
          "Accepted if the investigator meant well",
        ],
        answer: 1,
        explanationAr:
          "المنهجية هي المنتج؛ بلا تصريح لا مشروع مهما لمع التحليل.",
        explanationEn:
          "Method is the product; without authorization there is no project however brilliant the analysis.",
      },
      {
        questionAr: "خطة جمع وضعت القرص قبل ذاكرة حاسوب يعمل مشفر. الخلل؟",
        questionEn:
          "Collection plan put disk before running encrypted PC memory. The flaw?",
        optionsAr: [
          "القرص أثقل من الذاكرة فيجب أن يسبقها دائمًا بوصفه قاعدة نهائية لا تقبل فحصًا مضادًا",
          "الذاكرة لا تحتوي دليلًا في أي قضية واقعية",
          "ترتيب يخالف التطاير؛ الذاكرة تموت بالإطفاء",
          "الترتيب لا يهم ما دامت كل المصادر مذكورة",
        ],
        optionsEn: [
          "Disk is heavier than memory so must come first as a final rule that admits no challenge or counter-check",
          "Memory never contains evidence in real cases",
          "Order violates volatility; memory dies at power-off",
          "Order does not matter if all sources are listed",
        ],
        answer: 2,
        explanationAr:
          "الأسرع اختفاءً أولًا؛ ذكر المصادر بلا ترتيب صحيح خطة ناقصة.",
        explanationEn:
          "Fastest-vanishing first; listing sources in wrong order is an incomplete plan.",
      },
      {
        questionAr: "درجتك الذاتية 88 لكن بندًا بلا دليل موثق. التصرف الصحيح؟",
        questionEn:
          "Self-grade 88 but one item lacks documented evidence. Correct action?",
        optionsAr: [
          "إبقاء الدرجة لأنك تتذكر تنفيذ البند جيدًا",
          "تصفير البند وإعادة الحساب وإصلاح التوثيق",
          "رفع الدرجة تعويضًا عن جهدك في بقية البنود",
          "حذف البند من السلّم لأنه لم يناسب مشروعك دون حاجة لتوثيق أو تحقق أو مراجعة لاحقة",
        ],
        optionsEn: [
          "Keep the grade; you remember doing the item",
          "Zero that item, recalculate, and fix documentation",
          "Raise the grade to compensate other effort",
          "Delete the item from the rubric as unsuitable with no need for documentation, verification, or later review",
        ],
        answer: 1,
        explanationAr:
          "في الجنائيات ما لم يوثق لم يحدث عمليًا؛ الدرجة تتبع الدليل.",
        explanationEn:
          "In forensics undocumented effectively did not happen; grade follows evidence.",
      },
      {
        questionAr: "لم تنفذ فحص هاتف السيناريو فعليًا. كيف تعرضه في المشروع؟",
        questionEn:
          "You did not actually examine the scenario phone. How present it?",
        optionsAr: [
          "خطة موثقة وحدود صريحة: مخطط لا منفذ",
          "ادعاء فحصه ونتائج متوقعة كأنها حقيقية",
          "حذف الهاتف من المشروع حتى لا يظهر النقص اعتمادًا على الانطباع وحده دون دليل موثق",
          "فحص هاتف شخص حقيقي قريب لتعويض النقص",
        ],
        optionsEn: [
          "Documented plan and explicit limits: planned, not executed",
          "Claim examination and expected results as real",
          "Delete the phone from the project to hide the gap relying on impression alone without documented evidence",
          "Examine a nearby real person's phone to compensate",
        ],
        answer: 0,
        explanationAr:
          "الصدق في الحدود احتراف؛ الادعاء أو فحص الحقيقي بلا تصريح كارثة.",
        explanationEn:
          "Honest limits are professionalism; false claims or unauthorized real examination are disaster.",
      },
    ],
  },
];
