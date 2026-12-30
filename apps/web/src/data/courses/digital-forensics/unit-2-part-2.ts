import type { CourseLesson } from "@/data/course-types";

export const digitalForensicsUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "windows-artifacts-lnk-jumplists-mft-usn",
    titleAr: "آثار Windows: ملفات LNK وقوائم القفز و$MFT وUSN Journal",
    titleEn: "Windows Artifacts: LNK Files, Jump Lists, $MFT, and USN Journal",
    summaryAr:
      "أربعة شهود صامتين: اختصارات LNK تذكر ملفات فتحت ووسائطها، وقوائم القفز (Jump Lists) تاريخ برامج، و$MFT خريطة كل ملف، وUSN Journal تسلسل كل تغيير. تتعلم استخراجها بأدوات Zimmerman وبناء قصة ملف واحد من الولادة إلى الحذف.",
    summaryEn:
      "Four silent witnesses: LNK shortcuts remember opened files and their media, Jump Lists record program history, $MFT maps every file, and the USN Journal sequences every change. Extract them with Zimmerman tools and build one file's story from birth to deletion.",
    duration: "85 دقيقة",
    source: "https://ericzimmerman.github.io/",
    prerequisitesAr: [
      "درس Registry وPrefetch وحدود تفسير الأثر.",
      "فهم NTFS و$MFT من درس أنظمة الملفات.",
    ],
    prerequisitesEn: [
      "Registry/Prefetch lesson and artifact interpretation limits.",
      "NTFS and $MFT from the file-systems lesson.",
    ],
    objectivesAr: [
      "قراءة ملف LNK: هدف وأوقات ووسيط ورقم تسلسلي.",
      "استخراج Jump Lists تلقائية ومخصصة وتفسيرها.",
      "تحليل $MFT بـMFTECmd: أسماء وأوقات وحذف ومسارات.",
      "قراءة $UsnJrnl كتسلسل تغييرات بأسباب وترتيب.",
      "بناء قصة ملف واحد بتقاطع الشهود الأربعة.",
    ],
    objectivesEn: [
      "Read an LNK file: target, times, volume, serial.",
      "Extract automatic and custom Jump Lists and interpret them.",
      "Analyze $MFT with MFTECmd: names, times, deletion, paths.",
      "Read $UsnJrnl as a change sequence with reasons and order.",
      "Build one file's story intersecting the four witnesses.",
    ],
    explanationAr: [
      "ملف LNK اختصار ينشئه Windows غالبًا عند فتح ملف من مستكشف أو برنامج، ويخزن مسار الهدف وأوقات إنشائه وتعديله ووصوله كما كانت، وحجم هدفه، وبيانات الوسيط الذي كان عليه كرقمه التسلسلي ونوعه. قيمته الجنائية هائلة: ملف حذف من قرص خارجي قد يبقى اختصاره على جهاز المستخدم شاهدًا أنه فُتح من ذلك الوسيط في وقت تقريبي. أداة LECmd من Zimmerman تفك LNK لجدول. حدوده: اختصار قد ينشأ بطرق متعددة، وأوقاته لقطة عند الإنشاء/التحديث لا سجل كل فتح.",
      "قوائم القفز (Jump Lists) تاريخ كل برنامج: ملفات حديثة أو مثبتة تظهر عند النقر يمينًا على أيقونته، مخزنة في ملفات AutomaticDestinations وCustomDestinations داخل ملف المستخدم، وبنيتها الداخلية اختصارات LNK مضمنة. تثبت أن برنامجًا تعامل مع ملفات معينة عبر الزمن، حتى لو حذفت الملفات. أداة JLECmd تفكها. و$MFT كما عرفت خريطة NTFS: سجل لكل ملف ومجلد بأسماء وأوقات MACB وحجم ومواضع وحالة حذف، وأداة MFTECmd تحوله جدولًا ضخمًا قابلًا للفرز والبحث، منه تبني قائمة ملفات كاملة بما فيها محذوفة لم يعاد استخدام سجلاتها.",
      "سجل USN Journal ‏($UsnJrnl) دفتر تغييرات NTFS: كل إنشاء وتعديل وإعادة تسمية وحذف وإغلاق ملف يسجل برقم تسلسلي متزايد (USN) وسبب التغيير واسم الملف ومرجع سجله في $MFT ووقته. هو أقرب شيء لشريط فيديو نظام الملفات: ترتيب أحداث لا مجرد لقطات. حدوده: دفتر دائري يلف ويمسح الأقدم عند الامتلاء، وأسماء بلا مسارات كاملة غالبًا تحتاج ربطًا بـ$MFT. أدوات MFTECmd وUsnJrnl تحلله. قصة ملف قوية تتقاطع فيها الشهود: أُنشئ في $MFT، عُدل في USN، فُتح فترك LNK وJump List، حُذف في USN وبقي سجله محذوفًا.",
    ],
    explanationEn: [
      "An LNK file is a shortcut Windows often creates when a file opens from Explorer or a program, storing target path, its creation/modification/access times as they were, target size, and volume data like serial and type. Its forensic value is huge: a file deleted from an external drive may leave its shortcut on the user's machine witnessing it opened from that medium around a time. Zimmerman's LECmd parses LNK to a table. Limits: shortcuts arise multiple ways, and their times are a snapshot at creation/update, not a log of every open.",
      "Jump Lists are each program's history: recent or pinned files shown on right-clicking its icon, stored in AutomaticDestinations and CustomDestinations files in the user profile, internally embedded LNK shortcuts. They prove a program handled certain files over time, even if files were deleted. JLECmd parses them. And $MFT, as you know, is NTFS's map: a record per file/folder with names, MACB times, size, locations, deletion state; MFTECmd turns it into a huge sortable searchable table, from which you build a full file list including deleted records not yet reused.",
      "The USN Journal ($UsnJrnl) is NTFS's change diary: every creation, modification, rename, deletion, and close records with an increasing sequence number (USN), change reason, filename, $MFT record reference, and time. It is the closest thing to file-system video: event order, not just snapshots. Limits: a circular journal wraps and erases oldest when full, and names often lack full paths needing $MFT linkage. MFTECmd and related tools parse it. A strong file story intersects witnesses: created in $MFT, modified in USN, opened leaving LNK and Jump List, deleted in USN with record remaining deleted.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: قصة ملف من أربعة شهود",
          en: "From zero: one file's story from four witnesses",
        },
        paragraphs: {
          ar: [
            "بيانات تعليمية مصنوعة لملف report.docx: (1) أحداث من شهود مختلفين. (2) ترتيبها زمنيًا. (3) صياغة قصة بحدود. غيّر وقت الحذف ليسبق الفتح وفكر أي تفسيرات بديلة تظهر: ساعة، نسخ، ملف آخر بالاسم نفسه. التقاطع لا يعني تصديقًا أعمى؛ يعني اختبار اتساق.",
            "على صورة حقيقية: استخرج $MFT و$UsnJrnl وLNK وJump Lists بـKAPE أو من الصورة، وحلل بـMFTECmd وLECmd وJLECmd لمخرجات CSV مبصومة، ثم رشّح باسم الملف ومرجع سجله.",
          ],
          en: [
            "Made-up teaching data for report.docx: (1) Events from different witnesses. (2) Order them in time. (3) Phrase a story with limits. Move deletion before opening and think what alternatives appear: clock, copy, another same-named file. Intersection is not blind belief; it is consistency testing.",
            "On a real image: extract $MFT, $UsnJrnl, LNK, Jump Lists with KAPE or from the image; analyze with MFTECmd, LECmd, JLECmd to hashed CSV; filter by filename and record reference.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# قصة ملف تدريبية من شهود متعددين (بيانات تعليمية)\nevents=[('09:02','$MFT','created report.docx'),('09:05','USN','modified'),\n        ('09:07','LNK','opened from E: USB'),('09:09','USN','deleted')]\nfor t,src,what in sorted(events):\n    print(t,src,what)\nprint('story consistent; actor/intent still need other evidence')",
          explanation: {
            ar: "أربعة أحداث مرتبة تصنع قصة متسقة: إنشاء، تعديل، فتح من USB، حذف. الاتساق يقوي، لكن الفاعل والنية خارج هذه الشهود وحدها.",
            en: "Four ordered events make a consistent story: create, modify, open from USB, delete. Consistency strengthens, but actor and intent lie beyond these witnesses alone.",
          },
          expectedOutput:
            "09:02 $MFT created report.docx\n09:05 USN modified\n09:07 LNK opened from E: USB\n09:09 USN deleted\nstory consistent; actor/intent still need other evidence",
        },
      },
      {
        title: {
          ar: "ربط الشهود بمرجع السجل لا بالاسم وحده",
          en: "Linking witnesses by record reference, not name alone",
        },
        paragraphs: {
          ar: [
            "أسماء الملفات تتكرر وتتغير بإعادة التسمية؛ مرجع سجل $MFT (رقم السجل وتسلسله) هوية أدق تربط USN بالخريطة. عند تتبع ملف، اجمع مرجعه من $MFT ثم رشّح USN به، واجمع LNK بهدف ومسار ووسيط متسقين. ملفان بالاسم نفسه في مجلدين قصتان مختلفتان حتى يثبت العكس.",
            "أوقات $MFT مجموعتان: $STANDARD_INFORMATION قابلة لتعديل أدوات، و$FILE_NAME ألصق بنظام الملفات وأصعب عبثًا عادة؛ اختلافهما إشارة تستحق فحصًا لا اتهامًا فوريًا، فنسخ واستعادة قد يفسران. هذه الدقة تميز محققًا يقرأ بنية عن قارئ جداول.",
          ],
          en: [
            "Filenames repeat and change on rename; the $MFT record reference (record number and sequence) is a sharper identity linking USN to the map. Tracking a file, take its reference from $MFT, filter USN by it, and collect LNK with consistent target/path/volume. Two same-named files in different folders are different stories until proven otherwise.",
            "$MFT times come in two sets: $STANDARD_INFORMATION, modifiable by tools, and $FILE_NAME, closer to the file system and usually harder to tamper; their divergence is a signal worth examining, not instant accusation, as copy/restore may explain. This precision separates a structure-reading investigator from a table reader.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي شاهد لأي سؤال ملف؟",
            en: "Decision: which witness for which file question?",
          },
          headers: {
            ar: ["السؤال", "الشاهد الأول", "حدوده"],
            en: ["Question", "First witness", "Limits"],
          },
          rows: [
            {
              cellsAr: [
                "هل فُتح من وسيط خارجي؟",
                "LNK بهدف ووسيط",
                "لقطة إنشاء اختصار لا كل فتح",
              ],
              cellsEn: [
                "Opened from external medium?",
                "LNK target and volume",
                "Shortcut snapshot, not every open",
              ],
            },
            {
              cellsAr: [
                "ما ملفات هذا البرنامج تاريخيًا؟",
                "Jump Lists",
                "قد تنظف أو تلف مع الوقت",
              ],
              cellsEn: [
                "Program's historical files?",
                "Jump Lists",
                "May be cleaned or wrap over time",
              ],
            },
            {
              cellsAr: [
                "ما خريطة الملفات والمحذوف؟",
                "$MFT بـMFTECmd",
                "سجلات يعاد استخدامها فتضيع",
              ],
              cellsEn: [
                "File/deleted map?",
                "$MFT via MFTECmd",
                "Records get reused and lost",
              ],
            },
            {
              cellsAr: [
                "ما ترتيب التغييرات؟",
                "$UsnJrnl",
                "دائري يمسح الأقدم، أسماء بلا مسار",
              ],
              cellsEn: [
                "Change order?",
                "$UsnJrnl",
                "Circular erases oldest; names lack paths",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من الجداول الضخمة إلى إجابة مركزة",
          en: "From huge tables to a focused answer",
        },
        paragraphs: {
          ar: [
            "مخرجات $MFT وUSN مئات آلاف الصفوف؛ لا تقرأها بل ترشحها: باسم، مرجع سجل، نافذة زمنية، سبب تغيير كحذف، مجلد. احفظ استعلام ترشيحك مع المخرجات ليعاد إنتاج نتيجتك. وابدأ بسؤال ضيق ثم وسّع؛ البحث بلا سؤال في جدول ضخم صيد عشوائي يستهلك يومًا ويولد انطباعات.",
            "قارن عينة: ملف تعرفه في الصورة يجب أن يظهر بسجل وأوقات منطقية في مخرجاتك؛ غيابه يعني خطأ استخراج أو ترشيح، اكتشفه مبكرًا بعينة معلومة كما في التحقق من الأدوات.",
          ],
          en: [
            "$MFT and USN outputs are hundreds of thousands of rows; do not read them, filter them: by name, record reference, time window, change reason like deletion, folder. Save your filter query with outputs so results reproduce. Start with a narrow question then widen; questionless searching in a huge table is random fishing consuming a day and breeding impressions.",
            "Spot-check: a file you know in the image must appear with logical record/times in outputs; its absence means extraction or filter error — catch it early with a known sample, as in tool validation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تحليل آثار بأدوات Zimmerman (أمثلة أوامر، راجع وثائق إصدارك)\n# MFTECmd.exe -f E:\\case\\$MFT --csv E:\\case\\outputs\n# LECmd.exe -d E:\\case\\LNK --csv E:\\case\\outputs\n# JLECmd.exe -d E:\\case\\JumpLists --csv E:\\case\\outputs\n echo 'filter by name + record reference + time window; hash CSVs'",
          explanation: {
            ar: "ثلاث أدوات متخصصة لثلاثة شهود؛ مخرجات CSV مبصومة وترشيح موثق يجعلان قصتك قابلة لإعادة الإنتاج والفحص المضاد.",
            en: "Three specialized tools for three witnesses; hashed CSV outputs and documented filtering make your story reproducible and challengeable.",
          },
          expectedOutput:
            "filter by name + record reference + time window; hash CSVs",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تتبع ملفًا واحدًا بعمق قبل مسح القرص كله",
            en: "Tip: trace one file deeply before scanning the whole disk",
          },
          body: {
            ar: "قصة ملف واحد متقاطعة الشهود تعلمك البنية وتصنع استنتاجًا قابلًا للدفاع؛ مسح شامل بلا سؤال يصنع جداول لا إجابات.",
            en: "One file's intersecting-witness story teaches structure and makes a defensible conclusion; questionless full scanning makes tables, not answers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط أحداث باسم ملف وحده",
          en: "Mistake: linking events by filename alone",
        },
        body: {
          ar: "أسماء تتكرر وتتغير. مرجع سجل ومسار ووسيط وأوقات متسقة للربط.",
          en: "Names repeat and change. Record reference, path, volume, consistent times link events.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار LNK سجل كل فتح للملف",
          en: "Mistake: treating LNK as a log of every file open",
        },
        body: {
          ar: "هو لقطة إنشاء/تحديث اختصار. غيابه أو قدمه لا ينفي فتحًا لاحقًا.",
          en: "It is a shortcut creation/update snapshot. Absence or age does not deny later opens.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان أن USN دائري يمسح الأقدم",
          en: "Mistake: forgetting USN is circular, erasing oldest",
        },
        body: {
          ar: "غياب حدث قديم قد يعني لف الدفتر لا عدم الحدوث. صِغ بحدود الاحتفاظ.",
          en: "Missing old event may mean journal wrap, not non-occurrence. Phrase with retention limits.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قصة ملف متقاطعة",
          en: "Exercise: intersecting file story",
        },
        prompt: {
          ar: "ببيانات تعليمية من إنشائك لملف واحد: حدث $MFT وUSN وLNK وJump List مرتبة، وقصة بحدود وما ينقصها عن الفاعل والنية.",
          en: "With teaching data you create for one file: $MFT, USN, LNK, Jump List events ordered, a story with limits, and what is missing on actor/intent.",
        },
        requirements: {
          ar: ["أربعة شهود بأحداث متسقة الترتيب.", "حدود فاعل ونية صريحة."],
          en: [
            "Four witnesses, consistently ordered events.",
            "Explicit actor/intent limits.",
          ],
        },
        hint: {
          ar: "ابدأ إنشاء ثم تعديل ثم فتح ثم حذف، واختبر اتساق كل خطوة.",
          en: "Start create, modify, open, delete; test each step's consistency.",
        },
        solution: {
          language: "python",
          code: "events=[('09:02','MFT created'),('09:05','USN modified'),('09:07','LNK opened E:'),('09:09','USN deleted')]\nfor e in sorted(events): print(e)",
          explanation: {
            ar: "ترتيب الأحداث وفحص اتساقها هو جوهر بناء قصة ملف جنائية.",
            en: "Ordering events and testing consistency is the core of building a forensic file story.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة ترشيح جدول ضخم",
          en: "Exercise: huge-table filter plan",
        },
        prompt: {
          ar: "مخرجات $MFT فيها 400 ألف صف وقضيتك ملف حذف ليلة معينة من مجلد مشروع. اكتب ترشيحات متسلسلة تضيق النتيجة مع حفظ الاستعلام.",
          en: "$MFT output has 400k rows; your case is a file deleted a specific night from a project folder. Write sequential filters narrowing results, saving the query.",
        },
        requirements: {
          ar: [
            "ترشيح باسم ومسار ونافذة زمنية وحالة حذف.",
            "استعلام محفوظ يعيد إنتاج النتيجة.",
          ],
          en: [
            "Filter by name, path, time window, deletion state.",
            "Saved query reproducing the result.",
          ],
        },
        hint: {
          ar: "ابدأ بالأضيق معلومة: اسم ومسار، ثم زمن، ثم حذف.",
          en: "Start narrowest known: name and path, then time, then deletion.",
        },
        solution: {
          language: "bash",
          code: "cat > filter.txt <<'EOF'\nname contains report AND path contains Project\nAND deleted = true AND time in case night window\nsave query + row count before/after each filter\nEOF\ncat filter.txt",
          explanation: {
            ar: "ترشيح موثق بعدّ صفوف قبل وبعد يجعل تضييقك قابلًا للمراجعة لا سحرًا.",
            en: "Documented filtering with before/after row counts makes narrowing reviewable, not magic.",
          },
        },
      },
    ],
    takeawaysAr: [
      "LNK شاهد فتح ووسيط، وJump Lists تاريخ برنامج.",
      "$MFT خريطة ملفات ومحذوفات، وUSN تسلسل تغييرات دائري.",
      "اربط بمرجع سجل ومسار ووسيط لا باسم وحده.",
      "رشّح الجداول الضخمة بسؤال ضيق واستعلام محفوظ.",
      "قصة متقاطعة الشهود أقوى، والفاعل والنية خارجها وحدهما.",
    ],
    takeawaysEn: [
      "LNK witnesses opens and volume; Jump Lists are program history.",
      "$MFT maps files/deleted; USN is a circular change sequence.",
      "Link by record reference, path, volume — not name alone.",
      "Filter huge tables with a narrow question and saved query.",
      "Intersecting-witness stories are stronger; actor/intent lie beyond them alone.",
    ],
    glossary: [
      {
        term: "LNK File",
        termAr: "ملف الاختصار",
        definition: {
          ar: "اختصار يخزن هدف ملف وأوقاته ووسيطه عند إنشائه.",
          en: "Shortcut storing a file's target, times, and volume at creation.",
        },
      },
      {
        term: "Jump List",
        termAr: "قائمة القفز",
        definition: {
          ar: "تاريخ ملفات برنامج حديثة أو مثبتة في ملف المستخدم.",
          en: "A program's recent/pinned file history in the user profile.",
        },
      },
      {
        term: "$MFT",
        termAr: "جدول الملفات الرئيسي",
        definition: {
          ar: "خريطة NTFS بسجل لكل ملف ومجلد وحالته.",
          en: "NTFS map with a record per file/folder and its state.",
        },
      },
      {
        term: "USN Journal",
        termAr: "سجل USN",
        definition: {
          ar: "دفتر تغييرات NTFS المتسلسل الدائري.",
          en: "NTFS's sequential circular change diary.",
        },
      },
      {
        term: "Record Reference",
        termAr: "مرجع السجل",
        definition: {
          ar: "هوية سجل $MFT الأدق من اسم الملف المتغير.",
          en: "$MFT record identity, sharper than a changing filename.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# قصة ملف: MFT -> USN -> LNK -> USN deleted\nprint('intersect witnesses, state limits')",
    quiz: [
      {
        questionAr:
          "اختصار LNK هدفه E:\\report.docx بوسيط خارجي. أقوى استنتاج؟",
        questionEn:
          "LNK target E:\\report.docx on external volume. Strongest conclusion?",
        optionsAr: [
          "كل ملفات الوسيط نُسخت إلى الجهاز حتمًا في كل قضية وجهاز ونظام تشغيل بلا تمييز",
          "صاحب الجهاز سرق الملف بنية مؤكدة قطعًا",
          "الملف فُتح أو أُنشئ اختصاره من ذلك الوسيط في زمن اللقطة",
          "الملف ما زال موجودًا على الوسيط الآن حتمًا",
        ],
        optionsEn: [
          "All volume files were certainly copied to the machine in every case, device, and operating system without distinction",
          "Owner certainly stole the file with proven intent",
          "File opened or shortcut created from that volume around snapshot time",
          "File certainly still exists on the volume now",
        ],
        answer: 2,
        explanationAr: "LNK لقطة هدف ووسيط؛ النسخ والنية والحاضر أسئلة أخرى.",
        explanationEn:
          "LNK is a target/volume snapshot; copying, intent, and present state are other questions.",
      },
      {
        questionAr: "لماذا مرجع سجل $MFT أفضل من الاسم لربط USN؟",
        questionEn:
          "Why is $MFT record reference better than name for linking USN?",
        optionsAr: [
          "المرجع أقصر فيكتب أسرع في التقارير دائمًا",
          "الأسماء لا تظهر في أي سجل نظام ملفات أبدًا",
          "USN لا يحتوي أسماء ملفات في أي إصدار",
          "الأسماء تتكرر وتتغير، والمرجع هوية سجل أدق",
        ],
        optionsEn: [
          "Reference is shorter, always faster to write",
          "Names never appear in any file-system record",
          "USN contains no filenames in any version",
          "Names repeat and change; reference is sharper record identity",
        ],
        answer: 3,
        explanationAr:
          "هوية السجل تمنع خلط ملفين بالاسم نفسه أو بعد إعادة تسمية.",
        explanationEn:
          "Record identity prevents mixing same-named files or post-rename confusion.",
      },
      {
        questionAr: "لا حدث حذف في USN لملف قديم جدًا. تفسير حذر؟",
        questionEn:
          "No USN deletion event for a very old file. Cautious interpretation?",
        optionsAr: [
          "الملف لم يحذف أبدًا قطعًا مهما كانت الأدلة دون حاجة لتوثيق أو تحقق أو مراجعة لاحقة",
          "قد لف الدفتر الدائري ومسح الأقدم؛ غياب لا ينفي",
          "المستخدم مسح USN عمدًا لإخفاء الحذف حتمًا",
          "الصورة فاسدة ويجب رفض كل نتائجها فورًا",
        ],
        optionsEn: [
          "File was certainly never deleted whatever evidence says with no need for documentation, verification, or later review",
          "Circular journal may have wrapped erasing oldest; absence does not deny",
          "User certainly wiped USN deliberately to hide deletion",
          "Image is corrupt; reject all its results immediately",
        ],
        answer: 1,
        explanationAr: "احتفاظ الدفتر محدود؛ صِغ الغياب بحدود لا كنفي قاطع.",
        explanationEn:
          "Journal retention is limited; phrase absence with limits, not categorical denial.",
      },
      {
        questionAr:
          "اختلاف أوقات $STANDARD_INFORMATION عن $FILE_NAME لملف. التصرف؟",
        questionEn:
          "$STANDARD_INFORMATION times differ from $FILE_NAME. Action?",
        optionsAr: [
          "اتهام عبث فوري قاطع دون أي فحص إضافي",
          "تجاهل الاختلاف لأنه لا يحدث في NTFS أبدًا",
          "إشارة فحص: تفسيرات نسخ/استعادة/عبث تختبر بتقاطع",
          "حذف الملف من التحليل حتى لا يربك التقرير",
        ],
        optionsEn: [
          "Immediate conclusive tampering accusation, no further checks",
          "Ignore it; this never happens in NTFS",
          "Examination signal: copy/restore/tamper explanations tested by intersection",
          "Remove the file from analysis to avoid confusion",
        ],
        answer: 2,
        explanationAr:
          "اختلاف مجموعتي الأوقات سؤال بحث لا حكم؛ البدائل تختبر بالأدلة.",
        explanationEn:
          "Time-set divergence is a research question, not a verdict; alternatives are evidence-tested.",
      },
    ],
  },
  {
    slug: "event-logs-windows-linux",
    titleAr: "سجلات الأحداث (Event Logs) في Windows وLinux: قراءة دفتر النظام",
    titleEn: "Event Logs in Windows and Linux: Reading the System Diary",
    summaryAr:
      "سجلات الأحداث دفتر النظام اليومي: دخول وخروج وخدمات وأخطاء وUSB ومهام. تتعلم قنوات Windows EVTX وأرقام أحداث ذهبية، وسجلات Linux وjournald، وأداة EvtxECmd، وتحليل تسلسل دخول مشبوه بحدود صريحة.",
    summaryEn:
      "Event logs are the system's diary: logons, services, errors, USB, and tasks. Learn Windows EVTX channels and golden event IDs, Linux logs and journald, the EvtxECmd tool, and analyze a suspicious logon sequence with explicit limits.",
    duration: "80 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows/win32/eventlog/event-logging",
    prerequisitesAr: [
      "آثار Windows السابقة وحدود تفسير الأثر الواحد.",
      "فهم حساب مستخدم وتسجيل دخول؛ التفاصيل من الصفر.",
    ],
    prerequisitesEn: [
      "Previous Windows artifacts and single-artifact limits.",
      "User accounts and logon understood; details from zero.",
    ],
    objectivesAr: [
      "شرح قنوات EVTX: Security وSystem وApplication وقنوات متخصصة.",
      "استخدام أرقام أحداث ذهبية للدخول والخدمات والمهام والحسابات.",
      "قراءة سجلات Linux: auth.log وjournalctl وآخر دخول.",
      "تحليل EVTX بـEvtxECmd لجدول قابل للترشيح والربط.",
      "بناء تسلسل حدث مشبوه بتقاطع وحدود احتفاظ صريحة.",
    ],
    objectivesEn: [
      "Explain EVTX channels: Security, System, Application, specialized channels.",
      "Use golden event IDs for logon, services, tasks, and accounts.",
      "Read Linux logs: auth.log, journalctl, and last logons.",
      "Analyze EVTX with EvtxECmd into a filterable, linkable table.",
      "Build a suspicious-event sequence with intersection and retention limits.",
    ],
    explanationAr: [
      "سجل الأحداث (Event Log) دفتر يكتب فيه نظام التشغيل والبرامج ما حدث ومتى وبأي مستوى خطورة. في Windows ملفات EVTX بقنوات: Security لأحداث أمنية كدخول ناجح وفاشل وإنشاء حسابات، System لخدمات وعتاد وإقلاع، Application لأخطاء برامج، وقنوات متخصصة كـPowerShell وTask Scheduler وTerminalServices للجلسات البعيدة. لكل حدث رقم معرف (Event ID) ومزود ووقت وحاسوب وبيانات منظمة. التدقيق (Auditing) يحدد ما يسجل أصلًا؛ حدث غير مدقق لا يظهر، وغيابه لا ينفي حدوثه.",
      "أرقام ذهبية تبدأ بها: 4624 دخول ناجح، 4625 دخول فاشل، 4634/4647 خروج، 4672 دخول بصلاحيات خاصة، 4720 إنشاء حساب، 4732 إضافة لمجموعة، 7045 تثبيت خدمة جديدة في System، 4698 إنشاء مهمة مجدولة، 1102 مسح سجل Security نفسه وهو حدث يصرخ بطلب تفسير بريء أو غير بريء. نوع الدخول (Logon Type) يفرق محليًا 2 عن شبكي 3 عن بعيد تفاعلي 10. أداة EvtxECmd من Zimmerman تحول EVTX لجدول CSV بخرائط تفسيرية، فترشح برقم ووقت وحساب ومصدر شبكة.",
      "في Linux سجلات نصية غالبًا في /var/log: ‏auth.log أو secure لمصادقة وsudo وSSH، وsyslog/messages لعام النظام، ونظام journald الثنائي يقرأ بـjournalctl بترشيح وحدة ووقت وأولوية، وأوامر last وlastb لآخر دخول ناجح وفاشل من ملفات wtmp/btmp. تدوير السجلات (Log Rotation) يضغط الأقدم ويحذفه بسياسة احتفاظ؛ سؤال «منذ متى سجلاتك؟» أول سؤال. وفي كل نظام: ساعة ومنطقة زمنية موثقة، وتقاطع سجل بآثار ملفات وشبكة، وحذر من سجلات قابلة للعبث بصلاحيات عالية فلا تعامل كحقيقة مطلقة منفردة.",
    ],
    explanationEn: [
      "An event log is a diary where the OS and programs write what happened, when, and at what severity. In Windows, EVTX files have channels: Security for logon success/failure and account creation, System for services/hardware/boot, Application for program errors, and specialized channels like PowerShell, Task Scheduler, and TerminalServices for remote sessions. Each event has an Event ID, provider, time, computer, and structured data. Auditing policy decides what is recorded at all; an unaudited event never appears, and its absence does not deny occurrence.",
      "Golden IDs to start: 4624 successful logon, 4625 failed logon, 4634/4647 logoff, 4672 special-privilege logon, 4720 account created, 4732 added to group, 7045 new service installed in System, 4698 scheduled task created, 1102 Security log itself cleared — an event screaming for innocent or non-innocent explanation. Logon Type separates local 2, network 3, remote interactive 10. Zimmerman's EvtxECmd converts EVTX to CSV with interpretive maps; filter by ID, time, account, and network source.",
      "In Linux, logs are often text in /var/log: auth.log or secure for authentication, sudo, and SSH; syslog/messages for general system; binary journald read by journalctl filtering unit, time, and priority; last/lastb commands for successful/failed logons from wtmp/btmp. Log rotation compresses and deletes oldest by retention policy; 'how far back do your logs go?' is question one. In every OS: documented clock/time zone, intersect logs with file/network artifacts, and caution that high-privilege tampering can alter logs, so never treat them as lone absolute truth.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تسلسل دخول مشبوه بعيون محقق",
          en: "From zero: a suspicious logon sequence through investigator eyes",
        },
        paragraphs: {
          ar: [
            "بيانات تعليمية: فشل دخول متكرر ثم نجاح بعيد ثم خدمة جديدة. (1) نرتب الأحداث. (2) نصيغ فرضيات بديلة: نسيان كلمة مرور ثم تذكر، أم تخمين ناجح؟ (3) نحدد تقاطعًا حاسمًا: مصدر شبكة، مستخدم، آثار ملفات. التسلسل يثير سؤالًا لا يصدر حكمًا.",
            "على صورة حقيقية: اجمع EVTX بـKAPE أو من الصورة، وحلل بـEvtxECmd، ورشّح أرقامًا ذهبية ونافذة زمنية وحسابًا، واحفظ CSV مبصومًا مع استعلامك.",
          ],
          en: [
            "Teaching data: repeated logon failures, then remote success, then a new service. (1) Order events. (2) Phrase alternative hypotheses: forgotten then remembered password, or successful guessing? (3) Identify decisive intersection: network source, user, file artifacts. A sequence raises a question; it does not issue a verdict.",
            "On a real image: collect EVTX with KAPE or from the image, analyze with EvtxECmd, filter golden IDs, time window, and account, save hashed CSV with your query.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تسلسل أحداث تعليمي وفرضيات بديلة\nlog=[('02:10',4625,'failed logon x12'),('02:14',4624,'remote logon type 10'),\n     ('02:16',7045,'new service installed'),('02:20',1102,'security log cleared')]\nfor t,eid,what in sorted(log):\n    print(t,eid,what)\nprint('hypotheses: guessing success OR user remembered; intersect source IP + owner')",
          explanation: {
            ar: "أربعة أحداث ليلية متسلسلة تستحق تحقيقًا عاجلًا، لكن فرضية بريئة ممكنة حتى يتقاطع مصدر الشبكة وصاحب الحساب وسياق الخدمة.",
            en: "Four sequential night events deserve urgent investigation, yet an innocent hypothesis remains possible until network source, account owner, and service context intersect.",
          },
          expectedOutput:
            "02:10 4625 failed logon x12\n02:14 4624 remote logon type 10\n02:16 7045 new service installed\n02:20 1102 security log cleared\nhypotheses: guessing success OR user remembered; intersect source IP + owner",
        },
      },
      {
        title: {
          ar: "احتفاظ وتدقيق وعبث: حدود السجل",
          en: "Retention, auditing, tampering: log limits",
        },
        paragraphs: {
          ar: [
            "ثلاثة حدود تحكم كل استنتاج سجلي: الاحتفاظ (حجم ملف ودوران يمسح الأقدم)، التدقيق (ما لم يفعّل لا يسجل)، والعبث (صلاحيات عالية قد تمسح أو تعدل، ومسح Security نفسه يسجل 1102 إن بقي). اسأل ووثق: منذ متى السجلات؟ ما سياسة التدقيق؟ من يملك صلاحيات إدارية؟ إجاباتها جزء من تقريرك لا هامش.",
            "سجلات مركزية (SIEM: تجميع سجلات لأنظمة كثيرة في منصة بحث وتنبيه) تحفظ نسخة بعيدة أصعب عبثًا محليًا وتتيح ربط أجهزة. إن وجدت في قضية مؤسسية اطلبها مبكرًا قبل انتهاء احتفاظها، عبر قنوات مختصة وبتصريح.",
          ],
          en: [
            "Three limits govern every log conclusion: retention (file size and rotation erase oldest), auditing (what was not enabled is not recorded), and tampering (high privilege may clear or edit; clearing Security itself logs 1102 if it survives). Ask and document: how far back? What audit policy? Who holds admin rights? Answers belong in your report, not a footnote.",
            "Centralized logs (SIEM: aggregating many systems' logs into a search/alert platform) keep a remote copy harder to tamper locally and link machines. In an organizational case request them early before retention ends, through proper channels with authorization.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سؤالك ورقم حدثك الأول",
            en: "Decision: your question, your first event ID",
          },
          headers: {
            ar: ["السؤال", "الحدث الأول", "تقاطع حاسم"],
            en: ["Question", "First event", "Decisive intersection"],
          },
          rows: [
            {
              cellsAr: [
                "دخول ناجح/فاشل ومن أين؟",
                "4624 / 4625 ونوع دخول",
                "مصدر شبكة وحساب ووقت عمل",
              ],
              cellsEn: [
                "Logon success/failure, from where?",
                "4624 / 4625 and logon type",
                "Network source, account, work hours",
              ],
            },
            {
              cellsAr: [
                "استمرارية بخدمة أو مهمة؟",
                "7045 خدمة / 4698 مهمة",
                "ملف تنفيذي وPrefetch وتوقيع",
              ],
              cellsEn: [
                "Persistence via service/task?",
                "7045 service / 4698 task",
                "Executable file, Prefetch, signature",
              ],
            },
            {
              cellsAr: [
                "حساب جديد أو صلاحية؟",
                "4720 إنشاء / 4732 مجموعة",
                "من أنشأ وطلب رسمي وسياق",
              ],
              cellsEn: [
                "New account or privilege?",
                "4720 created / 4732 group",
                "Creator, official request, context",
              ],
            },
            {
              cellsAr: [
                "مسح آثار سجلية؟",
                "1102 مسح Security",
                "SIEM مركزي وصلاحيات ووقت",
              ],
              cellsEn: [
                "Log evidence cleared?",
                "1102 Security cleared",
                "Central SIEM, privileges, timing",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "Linux بلا إهمال: دفتر آخر بلغة أخرى",
          en: "Linux without neglect: another diary, another language",
        },
        paragraphs: {
          ar: [
            "في Linux ابدأ بـjournalctl --since و--until لنافذة زمنية، وgrep في auth.log عن Failed password وAccepted، وlast وlastb لصورة دخول سريعة، وsudo في السجلات لتصعيد صلاحيات. صيغ نصية تختلف بتوزيعة وإعداد؛ وثّق توزيعتك وملفاتك الفعلية لا افتراضات عامة. وسجلات SSH بمصدر شبكة ومفتاح أو كلمة مرور تميز دخولًا شرعيًا متوقعًا من غريب.",
            "قارن ساعة Linux بمرجعك ومنطقتها بـtimedatectl في جهاز حي مصرح أو إعدادات الصورة؛ خط زمني مختلط الأنظمة بلا توحيد مرجع كذبة مرتبة.",
          ],
          en: [
            "In Linux start with journalctl --since/--until for a time window, grep auth.log for Failed password and Accepted, last/lastb for a quick logon picture, and sudo entries for privilege escalation. Text formats vary by distribution and configuration; document your actual distribution and files, not generic assumptions. SSH logs with network source and key-vs-password distinguish expected legitimate logon from stranger.",
            "Compare Linux clock and zone to your reference via timedatectl on an authorized live machine or image settings; a mixed-OS timeline without a unified reference is an orderly lie.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سجلات Linux: أمثلة قراءة فقط على نظامك التدريبي\n# journalctl --since '2026-01-05 02:00' --until '2026-01-05 03:00'\n# grep -E 'Failed password|Accepted' /var/log/auth.log | tail -20\n# last -n 10; lastb -n 10 2>/dev/null || true\n echo 'document distro, log files, retention, timezone'",
          explanation: {
            ar: "أوامر معلقة لأن مسارات السجلات وصلاحياتها تختلف؛ شغّل ما يناسب نظامك التدريبي ووثق الفعلي. القراءة فقط دائمًا، لا تحرر سجلًا أبدًا.",
            en: "Commands commented because log paths/permissions vary; run what fits your practice system and document the actual. Read-only always; never edit a log.",
          },
          expectedOutput: "document distro, log files, retention, timezone",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: مسح سجل حدث يحتاج تفسيرًا لا اتهامًا فوريًا",
            en: "Warning: a cleared log needs explanation, not instant accusation",
          },
          body: {
            ar: "1102 قد يكون صيانة شرعية أو سياسة أرشفة أو عبثًا. السياق والصلاحيات وSIEM والتوقيت يميزون؛ الحدث يفتح سؤالًا ولا يغلقه.",
            en: "1102 may be legitimate maintenance, archival policy, or tampering. Context, privileges, SIEM, and timing distinguish; the event opens a question, not closes it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: غياب حدث يعني عدم حدوثه",
          en: "Mistake: missing event means it never happened",
        },
        body: {
          ar: "تدقيق معطل أو احتفاظ منتهٍ أو عبث يفسر الغياب. وثّق الحدود الثلاثة.",
          en: "Disabled auditing, expired retention, or tampering explains absence. Document the three limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة سجل بلا منطقة زمنية وساعة موثقة",
          en: "Mistake: reading logs without documented zone/clock",
        },
        body: {
          ar: "تناقضات وهمية مع آثار أخرى. وحّد مرجع UTC واذكر التحويل.",
          en: "Imaginary contradictions with other artifacts. Unify to UTC reference, state conversion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسلسل مشبوه يساوي إدانة",
          en: "Mistake: suspicious sequence equals guilt",
        },
        body: {
          ar: "فرضيات بريئة تختبر بتقاطع مصدر وحساب وسياق. التسلسل سؤال قوي لا حكم.",
          en: "Innocent hypotheses are tested by source/account/context intersection. Sequence is a strong question, not a verdict.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدول أرقام ذهبية لقضيتك",
          en: "Exercise: golden-ID table for your case",
        },
        prompt: {
          ar: "لقضية دخول بعيد مشبوه تجريبية: اختر ستة أرقام أحداث ترشحها أولًا، ولكل رقم سؤال وتقاطع وحد تفسير.",
          en: "For a practice suspicious remote-logon case: choose six event IDs to filter first, each with question, intersection, and interpretation limit.",
        },
        requirements: {
          ar: [
            "ستة أرقام مبررة بسؤال محدد.",
            "حد احتفاظ أو تدقيق مذكور مرة على الأقل.",
          ],
          en: [
            "Six IDs justified by specific questions.",
            "Retention or auditing limit mentioned at least once.",
          ],
        },
        hint: {
          ar: "دخول فاشل/ناجح، صلاحيات، خدمة، مهمة، مسح سجل بداية قوية.",
          en: "Failed/successful logon, privileges, service, task, log clear is a strong start.",
        },
        solution: {
          language: "bash",
          code: "cat > ids.txt <<'EOF'\n4625 failed -> guessing? intersect source IP\n4624 type10 -> remote success, whose account?\n7045/4698 -> persistence? intersect executable\n1102 -> log cleared, intersect SIEM + admin list\nEOF\ncat ids.txt",
          explanation: {
            ar: "ترشيح بأرقام مبررة يحول دفترًا ضخمًا لإجابات مركزة قابلة للدفاع.",
            en: "Justified ID filtering turns a huge diary into focused defensible answers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرضيتان لتسلسل واحد",
          en: "Exercise: two hypotheses for one sequence",
        },
        prompt: {
          ar: "تسلسل الدرس الليلي: اكتب فرضية خبيثة وفرضية بريئة، وثلاثة أدلة متقاطعة تميز بينهما، وكيف تحصل عليها بتصريح.",
          en: "The lesson's night sequence: write a malicious and an innocent hypothesis, three intersecting evidences distinguishing them, and how to obtain them with authorization.",
        },
        requirements: {
          ar: [
            "فرضيتان معقولتان لا واحدة مسبقة.",
            "أدلة تمييز قابلة للحصول قانونيًا.",
          ],
          en: [
            "Two reasonable hypotheses, not one predetermined.",
            "Distinguishing evidence obtainable lawfully.",
          ],
        },
        hint: {
          ar: "مصدر شبكة معروف للموظف وصيانة مجدولة قد يقلبان القصة.",
          en: "A known employee network source and scheduled maintenance can flip the story.",
        },
        solution: {
          language: "bash",
          code: "cat > hypotheses.txt <<'EOF'\nMalicious: guessing -> remote logon -> service -> clear log\nInnocent: forgot password -> VPN logon -> update service -> maintenance\nDistinguish: source IP, account owner, change ticket\nEOF\ncat hypotheses.txt",
          explanation: {
            ar: "فرضيتان متنافستان وأدلة تمييز هي قلب التحقيق العلمي لا انحياز التأكيد.",
            en: "Competing hypotheses and distinguishing evidence are scientific investigation's core, not confirmation bias.",
          },
        },
      },
    ],
    takeawaysAr: [
      "EVTX قنوات وأرقام أحداث؛ التدقيق يحدد ما يسجل.",
      "4624/4625 و7045 و4698 و1102 أرقام بداية ذهبية.",
      "EvtxECmd جدول قابل لترشيح برقم ووقت وحساب ومصدر.",
      "Linux: ‏auth.log وjournalctl وlast باحتفاظ موثق.",
      "تسلسل مشبوه سؤال قوي؛ تقاطع وفرضيات بديلة قبل حكم.",
    ],
    takeawaysEn: [
      "EVTX channels and event IDs; auditing decides what records.",
      "4624/4625, 7045, 4698, 1102 are golden starting IDs.",
      "EvtxECmd makes a table filterable by ID, time, account, source.",
      "Linux: auth.log, journalctl, last, with documented retention.",
      "A suspicious sequence is a strong question; intersect and test alternatives before verdict.",
    ],
    glossary: [
      {
        term: "Event Log",
        termAr: "سجل الأحداث",
        definition: {
          ar: "دفتر نظام يسجل أحداثًا بأرقام وأوقات ومستويات.",
          en: "System diary recording events with IDs, times, levels.",
        },
      },
      {
        term: "EVTX",
        termAr: "صيغة EVTX",
        definition: {
          ar: "ملفات سجلات Windows الحديثة بقنوات متخصصة.",
          en: "Modern Windows log files with specialized channels.",
        },
      },
      {
        term: "Auditing",
        termAr: "التدقيق",
        definition: {
          ar: "سياسة تحدد أي أحداث تسجل أصلًا في السجل.",
          en: "Policy deciding which events are recorded at all.",
        },
      },
      {
        term: "Logon Type",
        termAr: "نوع الدخول",
        definition: {
          ar: "تصنيف دخول محلي أو شبكي أو بعيد تفاعلي.",
          en: "Classification of local, network, or remote interactive logon.",
        },
      },
      {
        term: "SIEM",
        termAr: "منصة سجلات مركزية",
        definition: {
          ar: "تجميع سجلات أنظمة كثيرة لبحث وتنبيه وربط.",
          en: "Aggregating many systems' logs for search, alert, correlation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أرقام ذهبية\nfor eid in [4625,4624,7045,4698,1102]:\n    print('filter EventID', eid)",
    quiz: [
      {
        questionAr:
          "فشل دخول متكرر ليلًا ثم نجاح بعيد وخدمة جديدة ومسح سجل. الحكم السليم؟",
        questionEn:
          "Repeated night failures, remote success, new service, log clear. Sound verdict?",
        optionsAr: [
          "تسلسل يستحق تحقيقًا عاجلًا بفرضيات بديلة وتقاطع",
          "إدانة قاطعة لصاحب الحساب دون أي فحص آخر",
          "تجاهل كامل لأن كل حدث منفرد له تفسير بريء",
          "حذف السجلات حتى لا تربك فريق الاستجابة",
        ],
        optionsEn: [
          "Sequence deserving urgent investigation with alternative hypotheses and intersection",
          "Conclusive guilt of account owner, no further checks",
          "Ignore entirely; each lone event has an innocent explanation",
          "Delete logs so they do not confuse responders",
        ],
        answer: 0,
        explanationAr:
          "التسلسل سؤال قوي؛ مصدر وحساب وسياق وصيانة تميز الخبيث من البريء.",
        explanationEn:
          "Sequence is a strong question; source, account, context, maintenance distinguish malicious from innocent.",
      },
      {
        questionAr: "لا أحداث دخول فاشل في سجل Security. استنتاج حذر؟",
        questionEn:
          "No failed-logon events in Security log. Cautious conclusion?",
        optionsAr: [
          "لم يفشل أي دخول في تاريخ الجهاز قطعًا",
          "المستخدم مسح الفشل عمدًا في كل مرة حتمًا بوصفه قاعدة نهائية لا تقبل فحصًا مضادًا",
          "السجل فاسد ويجب رفض كل أحداثه الأخرى",
          "قد تدقيق معطل أو احتفاظ منتهٍ؛ غياب لا ينفي",
        ],
        optionsEn: [
          "No logon ever failed in machine history, conclusively",
          "User certainly erased failures deliberately every time as a final rule that admits no challenge or counter-check",
          "Log is corrupt; reject all its other events",
          "Auditing may be off or retention expired; absence does not deny",
        ],
        answer: 3,
        explanationAr: "حدود تدقيق واحتفاظ وعبث تحكم تفسير الغياب دائمًا.",
        explanationEn:
          "Auditing, retention, and tampering limits always govern absence interpretation.",
      },
      {
        questionAr: "حدث 7045 تثبيت خدمة جديدة. تقاطع يقوي تقييمه؟",
        questionEn:
          "Event 7045 new service installed. Strengthening intersection?",
        optionsAr: [
          "لون أيقونة الخدمة وحجم نافذة إعداداتها فقط في كل قضية وجهاز ونظام تشغيل بلا تمييز",
          "ملف تنفيذي وتوقيعه وPrefetch وطلب تغيير رسمي",
          "اسم الحاسوب وخلفيته الحالية على سطح المكتب",
          "عدد ملفات مجلد المستندات في يوم التثبيت",
        ],
        optionsEn: [
          "Service icon color and settings window size only in every case, device, and operating system without distinction",
          "Executable, its signature, Prefetch, official change request",
          "Computer name and current desktop wallpaper",
          "Document folder file count on install day",
        ],
        answer: 1,
        explanationAr:
          "خدمة جديدة قد صيانة أو استمرارية؛ ملف وسياق رسمي يميزان.",
        explanationEn:
          "A new service may be maintenance or persistence; file and official context distinguish.",
      },
      {
        questionAr: "لماذا توحيد المنطقة الزمنية قبل خط زمني مختلط؟",
        questionEn: "Why unify time zone before a mixed timeline?",
        optionsAr: [
          "لأن UTC أجمل في التقارير من أي وقت محلي",
          "لأن السجلات لا تحمل أوقاتًا أصلًا دون تحويل",
          "منع تناقضات وهمية وترتيب أحداث خاطئ بين مصادر",
          "لأن المحاكم ترفض أي وقت محلي مهما وثق",
        ],
        optionsEn: [
          "Because UTC looks prettier in reports than local time",
          "Because logs carry no times at all without conversion",
          "Prevent imaginary contradictions and wrong event ordering across sources",
          "Because courts reject any local time however documented",
        ],
        answer: 2,
        explanationAr:
          "مرجع واحد موثق يجعل الترتيب والتقاطع صادقين عبر الأنظمة.",
        explanationEn:
          "One documented reference makes ordering and intersection honest across systems.",
      },
    ],
  },
];
