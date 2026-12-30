import type { CourseLesson } from "@/data/course-types";

export const digitalForensicsUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "deleted-file-recovery-carving",
    titleAr:
      "استرجاع الملفات المحذوفة ونحت الملفات (Deleted Recovery & File Carving)",
    titleEn: "Deleted File Recovery and File Carving",
    summaryAr:
      "الحذف غالبًا إزالة من الخريطة لا من الأرض: المحتوى يبقى حتى يُكتب فوقه. تتعلم استرجاع المحذوف من بيانات نظام الملفات، ونحت الملفات (File Carving) بتوقيعات البداية والنهاية، وحدود SSD وTRIM، وتنحت ملفات من قرص تجريبي بنفسك.",
    summaryEn:
      "Deletion usually removes from the map, not the land: content remains until overwritten. Learn deleted recovery from file-system metadata, file carving by header/footer signatures, SSD/TRIM limits, and carve files from a practice disk yourself.",
    duration: "80 دقيقة",
    source: "https://www.sleuthkit.org/autopsy/",
    prerequisitesAr: [
      "وحدة الأسس: صورة جنائية وأنظمة ملفات ومساحة غير مخصصة.",
      "تعمل على صورة أو ملف تدريبي فقط، لا أصل أبدًا.",
    ],
    prerequisitesEn: [
      "Foundations unit: forensic image, file systems, unallocated space.",
      "Work only on an image or practice file, never an original.",
    ],
    objectivesAr: [
      "شرح ما يحدث عند الحذف في NTFS وFAT وext4 بدقة.",
      "استرجاع محذوف من سجلات نظام الملفات قبل النحت الأعمى.",
      "نحت ملفات بتوقيعات رأس وذيل وتقييم اكتمالها.",
      "فهم حدود SSD وTRIM والتشفير على قابلية الاسترجاع.",
      "توثيق ملف مسترجع: مصدره وبصمته وحدود الثقة به.",
    ],
    objectivesEn: [
      "Explain deletion precisely in NTFS, FAT, and ext4.",
      "Recover deleted files from file-system records before blind carving.",
      "Carve files by header/footer signatures and assess completeness.",
      "Understand SSD, TRIM, and encryption limits on recoverability.",
      "Document a recovered file: source, hash, and confidence limits.",
    ],
    explanationAr: [
      "عند حذف ملف، أنظمة الملفات كسولة بحكمة: تعلّم سجله محذوفًا وتحرر وحدات تخصيصه للاستخدام مستقبلًا، دون مسح المحتوى فورًا لأنه مكلف. يبقى المحتوى في المساحة غير المخصصة حتى يكتب ملف جديد فوقه جزئيًا أو كليًا. لذلك أول استرجاع من الخريطة: سجل $MFT محذوف في NTFS ما زال يعرف الاسم والأوقات ومواضع البيانات، ومدخل FAT معلّم بحرف أول ممسوح، وInode ext4 محذوف قد يحتفظ بمواضع. كلما أسرع التصوير بعد الحذف وقل استخدام الجهاز، زادت فرصة بقاء المحتوى سليمًا.",
      "حين تضيع الخريطة يأتي النحت (File Carving): مسح البايتات الخام بحثًا عن توقيعات بداية معروفة (رأس Header) ونهاية (ذيل Footer) لأنواع ملفات، كـPNG يبدأ 89 50 4E 47 وينتهي IEND، وJPEG يبدأ FF D8 وينتهي FF D9. النحت أعمى: لا أسماء ولا أوقات أصلية، وملفات مجزأة (Fragmented: أجزاؤها متناثرة غير متجاورة) قد تخرج ناقصة أو ملتصقة بغيرها، ونتائج كاذبة من توقيعات داخل ملفات أخرى. أدوات مثل Autopsy بوحدة النحت وPhotoRec وforemost تؤتمت المسح، وحكمك البشري يتحقق من كل نتيجة: هل تفتح؟ هل محتواها متماسك؟ هل بصمتها وحجمها منطقيان؟",
      "حدود صلبة: أقراص SSD مع أمر TRIM تخبر القرص أن كتلًا محررة فيمسحها داخليًا سريعًا، فيضعف الاسترجاع جدًا مقارنة بقرص مغناطيسي. التشفير الكامل بلا مفتاح يجعل البايتات بلا معنى. الكتابة فوق المحتوى نهائية غالبًا؛ وعود «استرجاع بعد مسح آمن متعدد» خرافة تسويقية في الأقراص الحديثة. وثّق كل مسترجع: من أي صورة وبصمتها، بأي طريقة وأداة وإصدار، موضعه، بصمته بعد الاستخراج، ودرجة اكتماله وثقتك به وحدودها.",
    ],
    explanationEn: [
      "On deletion, file systems are wisely lazy: they mark the record deleted and free its allocation units for future use, without erasing content immediately because that is costly. Content remains in unallocated space until a new file overwrites it partly or wholly. So first recovery is from the map: a deleted NTFS $MFT record still knows name, times, and data locations; a FAT entry is marked with first character erased; a deleted ext4 inode may retain locations. The sooner imaging after deletion and the less device use, the better content survival.",
      "When the map is gone comes carving: scanning raw bytes for known header and footer signatures of file types, like PNG starting 89 50 4E 47 ending IEND, JPEG starting FF D8 ending FF D9. Carving is blind: no original names or times, fragmented files (parts scattered non-contiguously) may emerge incomplete or glued to others, and false positives arise from signatures inside other files. Tools like Autopsy's carving module, PhotoRec, and foremost automate scanning; your human judgment verifies each result: does it open? Is content coherent? Are hash and size sensible?",
      "Hard limits: SSDs with TRIM tell the drive freed blocks are erasable and it clears them internally quickly, greatly weakening recovery versus magnetic disks. Full encryption without the key makes bytes meaningless. Overwritten content is generally final; promises of 'recovery after multi-pass secure erase' are marketing myth on modern disks. Document each recovered file: from which image and its hash, by what method/tool/version, its offset, post-extraction hash, completeness, and confidence limits.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: انحت ملفات من قرص تجريبي",
          en: "From zero: carve files from a practice disk",
        },
        paragraphs: {
          ar: [
            "مثال حقيقي شغّلناه: ملف قرص تجريبي 1374 بايت زرعنا فيه توقيع PNG عند إزاحة 512 وتوقيع JPEG عند 828 وسط أصفار. (1) نبحث عن التوقيعات. (2) نطبع الإزاحة والقطاع. جرّب تغيير موضع الزرع ولاحظ تغير الإزاحة: النحت بحث بايتات لا سحر. ملفاتنا التدريبية ناقصة البنية عمدًا؛ في صورة حقيقية تتحقق من الفتح والتماسك قبل أي استنتاج.",
            "في Autopsy: افتح الصورة، فعّل وحدة نحت الملفات، وراجع النتائج في مجلد الملفات المنحوتة مع مصدرها. قارن دائمًا بنتائج المحذوف من سجلات نظام الملفات أولًا؛ الخريطة أغنى من النحت الأعمى.",
          ],
          en: [
            "A real example we ran: a 1374-byte practice disk file with a PNG signature planted at offset 512 and JPEG at 828 amid zeros. (1) Search signatures. (2) Print offset and sector. Change the planting position and watch offsets move: carving is byte searching, not magic. Our practice files are deliberately incomplete; on a real image verify opening and coherence before any conclusion.",
            "In Autopsy: open the image, enable the file carving module, and review results with their source. Always compare with deleted records from the file system first; the map is richer than blind carving.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# نحت توقيعات من قرص تجريبي\npng=b'\\x89PNG\\r\\n\\x1a\\n'+b'FAKEPNGDATA'*4+b'IEND\\xaeB`\\x82'\njpg=b'\\xff\\xd8\\xff\\xe0'+b'FAKEJPG'*4+b'\\xff\\xd9'\ndisk=b'\\x00'*512+png+b'\\x00'*256+jpg+b'\\x00'*512\nfor name,sig in [('PNG',b'\\x89PNG'),('JPEG',b'\\xff\\xd8\\xff')]:\n    idx=disk.find(sig)\n    print(f'carve {name} offset={idx} sector={idx//512}')\nprint('disk_size',len(disk))",
          explanation: {
            ar: "وجد النحت توقيعين بإزاحتيهما وقطاعيهما. الإزاحة الموثقة تتيح لغيرك إعادة الاستخراج من الصورة نفسها والتحقق؛ نتيجة بلا موضع لا تُعاد ولا تُدافع.",
            en: "Carving found two signatures with offsets and sectors. Documented offsets let others re-extract from the same image and verify; a result without location cannot be reproduced or defended.",
          },
          expectedOutput:
            "carve PNG offset=512 sector=1\ncarve JPEG offset=828 sector=1\ndisk_size 1374",
        },
      },
      {
        title: {
          ar: "ترتيب الاسترجاع وحكم الاكتمال",
          en: "Recovery order and completeness judgment",
        },
        paragraphs: {
          ar: [
            "الترتيب المهني: سلة محذوفات ونسخ ظل وسجلات نظام ملفات محذوفة أولًا لأنها تحمل أسماء وأوقاتًا، ثم مساحة غير مخصصة ونحت، ثم بقايا داخل ملفات أخرى وسلاك. كل طبقة أفقر سياقًا من سابقتها، فلا تقفز للأعمى وأنت تملك خريطة. وحكم الاكتمال: ملف يفتح كاملًا غير مجزأ ثقة عالية؛ ملف يفتح جزئيًا أو نص مقطوع ثقة متوسطة بحدود مذكورة؛ توقيع بلا بنية صالحة إشارة بحث لا دليل محتوى.",
            "استرجاع محذوف لا يعني أن صاحبه حذفه بنية إخفاء؛ أنظمة وبرامج تحذف تلقائيًا، ومزامنة سحابية تحذف، وتحديثات تستبدل. نية الحذف استنتاج يحتاج سياقًا وتوقيتًا وأدلة متقاطعة، لا مجرد وجود ملف محذوف.",
          ],
          en: [
            "Professional order: recycle bin, shadow copies, and deleted file-system records first because they carry names and times; then unallocated space and carving; then remnants inside other files and slack. Each layer is context-poorer than the previous, so do not jump to blind carving while you hold a map. Completeness judgment: a file opening fully, unfragmented, is high confidence; partial opening or truncated text is medium with stated limits; a signature without valid structure is a search lead, not content evidence.",
            "A recovered deleted file does not mean its owner deleted it to hide it; systems and programs delete automatically, cloud sync deletes, updates replace. Deletion intent is an inference needing context, timing, and intersecting evidence, not merely a deleted file's existence.",
          ],
        },
        table: {
          title: {
            ar: "قرار: من أين تسترجع أولًا؟",
            en: "Decision: where to recover first?",
          },
          headers: {
            ar: ["المصدر", "ما يقدمه", "حدوده"],
            en: ["Source", "What it gives", "Limits"],
          },
          rows: [
            {
              cellsAr: [
                "سجل نظام ملفات محذوف",
                "اسم وأوقات ومواضع بيانات",
                "قد يُعاد استخدام السجل",
              ],
              cellsEn: [
                "Deleted file-system record",
                "Name, times, data locations",
                "Record may be reused",
              ],
            },
            {
              cellsAr: [
                "نسخ ظل / سلة محذوفات",
                "محتوى وسياق حذف أحيانًا",
                "قد لا تكون مفعلة أو فرغت",
              ],
              cellsEn: [
                "Shadow copies / recycle bin",
                "Content, sometimes deletion context",
                "May be disabled or emptied",
              ],
            },
            {
              cellsAr: [
                "نحت توقيعات خام",
                "محتوى بلا خريطة",
                "لا اسم/وقت، تجزئة ونتائج كاذبة",
              ],
              cellsEn: [
                "Raw signature carving",
                "Content without a map",
                "No name/time, fragmentation, false positives",
              ],
            },
            {
              cellsAr: [
                "SSD بعد TRIM وتشفير بلا مفتاح",
                "غالبًا لا شيء قابل للقراءة",
                "حد صلب وثّقه ولا تعد بغيره",
              ],
              cellsEn: [
                "SSD after TRIM, encryption without key",
                "Usually nothing readable",
                "Hard limit; document it, promise no more",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "توثيق المسترجع وحدود الثقة",
          en: "Documenting recovered files and confidence",
        },
        paragraphs: {
          ar: [
            "لكل مسترجع بطاقة: صورة المصدر وبصمتها، طريقة وأداة وإصدار، إزاحة أو سجل، اسم أصلي إن عرف أو اسم منحوت، حجم وبصمة بعد الاستخراج، اكتمال وفحص فتح، وحدود ثقة. احفظ المسترجعات في مجلد مخرجات منفصل لا داخل الصورة، وبصمها فور استخراجها. إن عدلت نسخة للعرض كإصلاح رأس ملف، احفظ الأصل المستخرج كما هو ووثق التعديل منفصلًا.",
            "ملفات مسترجعة قد تحمل محتوى حساسًا أو خبيثًا؛ افتحها في بيئة معزولة وبأدوات عرض آمنة، ولا تشغّل تنفيذيًا مسترجعًا على محطتك. الفضول لا يبرر إصابة مختبرك.",
          ],
          en: [
            "Each recovered file gets a card: source image and hash, method/tool/version, offset or record, original name if known or carved name, size and post-extraction hash, completeness and open-test, confidence limits. Store recovered files in a separate outputs folder, never inside the image, and hash immediately. If you modify a copy for display, like repairing a header, keep the extracted original as-is and document the modification separately.",
            "Recovered files may carry sensitive or malicious content; open them in an isolated environment with safe viewers, never run a recovered executable on your workstation. Curiosity does not justify infecting your lab.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# بطاقة توثيق ملف منحوت\nimport hashlib\ncarved=b'\\x89PNG\\r\\n\\x1a\\n'+b'FAKEPNGDATA'*4\nprint('offset 512 size',len(carved))\nprint('sha256',hashlib.sha256(carved).hexdigest()[:16],'...')\nprint('completeness: signature only, structure incomplete - lead, not proof')",
          explanation: {
            ar: "بطاقة صريحة بحدودها: توقيع بلا بنية كاملة إشارة بحث. هذا الصدق يحمي استنتاجك من انهيار عند أول فحص مضاد.",
            en: "A card explicit about limits: signature without complete structure is a lead. This honesty protects your conclusion from collapsing at first challenge.",
          },
          expectedOutput:
            "offset 512 size 52\nsha256 66f5188836ae75f8 ...\ncompleteness: signature only, structure incomplete - lead, not proof",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: SSD وTRIM يغيران قواعد اللعبة",
            en: "Warning: SSD and TRIM change the game",
          },
          body: {
            ar: "على SSD حديث قد يمسح المحذوف داخليًا خلال ثوانٍ أو دقائق بعد TRIM. صوّر بسرعة، وثّق نوع الوسيط، ولا تعد بنتائج استرجاع قرص مغناطيسي.",
            en: "On a modern SSD deleted data may be internally erased within seconds or minutes after TRIM. Image fast, document medium type, and never promise magnetic-disk recovery results.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: النحت الأعمى قبل سجلات نظام الملفات",
          en: "Mistake: blind carving before file-system records",
        },
        body: {
          ar: "تفقد أسماء وأوقاتًا وسياقًا كانت متاحة. الخريطة أولًا ثم النحت.",
          en: "You lose names, times, and context that were available. Map first, then carving.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار توقيع ملف دليل محتوى كامل",
          en: "Mistake: treating a signature as complete content proof",
        },
        body: {
          ar: "قد يكون مجزأ أو كاذبًا أو ناقص البنية. افحص الفتح والتماسك ووثق الاكتمال.",
          en: "It may be fragmented, false, or incomplete. Test opening/coherence and document completeness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استنتاج نية إخفاء من مجرد حذف",
          en: "Mistake: inferring hiding intent from deletion alone",
        },
        body: {
          ar: "حذف تلقائي ومزامنة وتحديثات تفسر كثيرًا. النية تحتاج سياقًا متقاطعًا.",
          en: "Automatic deletion, sync, and updates explain much. Intent needs intersecting context.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انحت ووثّق",
          en: "Exercise: carve and document",
        },
        prompt: {
          ar: "ازرع توقيعي ملفين في ملف قرص تجريبي من إنشائك، انحتهما بسكربت، واكتب بطاقة توثيق لكل نتيجة بإزاحة وحجم وبصمة واكتمال.",
          en: "Plant two file signatures in a practice disk file you create, carve them by script, and write a documentation card per result with offset, size, hash, completeness.",
        },
        requirements: {
          ar: [
            "إزاحتان صحيحتان قابلة لإعادة الاستخراج.",
            "بطاقتا توثيق بحدود ثقة صريحة.",
          ],
          en: [
            "Two correct offsets, re-extractable.",
            "Two documentation cards with explicit confidence limits.",
          ],
        },
        hint: {
          ar: "ابحث عن توقيعات بداية ثم ذيل، ولا تدّعِ اكتمال بنية ناقصة.",
          en: "Search header then footer signatures; never claim completeness for incomplete structure.",
        },
        solution: {
          language: "python",
          code: "disk=open('practice.raw','rb').read()\nfor name,sig in [('PNG',b'\\x89PNG'),('JPEG',b'\\xff\\xd8\\xff'),('PDF',b'%PDF')]:\n    print(name, disk.find(sig))",
          explanation: {
            ar: "بحث توقيعات بسيط هو قلب النحت؛ الأدوات الاحترافية تضيف بنية وتحققًا وسرعة.",
            en: "Simple signature search is carving's core; professional tools add structure, validation, and speed.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة استرجاع بترتيب مهني",
          en: "Exercise: professional-order recovery plan",
        },
        prompt: {
          ar: "ملف مشروع محذوف أمس من قرص Windows مغناطيسي، وآخر من SSD حديث. اكتب خطة استرجاع لكل منهما بترتيب مصادر وتوقعات واقعية.",
          en: "A project file deleted yesterday from a magnetic Windows disk, another from a modern SSD. Write a recovery plan for each with source order and realistic expectations.",
        },
        requirements: {
          ar: [
            "ترتيب مصادر مبرر لكل وسيط.",
            "توقعات SSD حذرة بسبب TRIM موثقة.",
          ],
          en: [
            "Justified source order per medium.",
            "Cautious SSD expectations due to TRIM, documented.",
          ],
        },
        hint: {
          ar: "خريطة وسجلات ونسخ ظل قبل نحت؛ وSSD سباق مع مسح داخلي.",
          en: "Map, records, shadow copies before carving; SSD is a race with internal erasure.",
        },
        solution: {
          language: "bash",
          code: "cat > recovery.txt <<'EOF'\nHDD: recycle/shadow -> $MFT deleted -> unallocated carve\nSSD: image immediately -> records -> carve, TRIM may have erased\nEOF\ncat recovery.txt",
          explanation: {
            ar: "خطة واقعية تحمي العميل من وعود كاذبة والمحقق من لوم غير عادل.",
            en: "A realistic plan protects the client from false promises and the investigator from unfair blame.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحذف إزالة من الخريطة غالبًا؛ المحتوى يبقى حتى الكتابة فوقه.",
      "استرجع من السجلات أولًا ثم انحت التوقيعات أعمى.",
      "النحت بلا أسماء وأوقات ومعرض للتجزئة والكذب.",
      "SSD وTRIM والتشفير حدود صلبة وثّقها ولا تعد بغيرها.",
      "كل مسترجع ببطاقة مصدر وبصمة واكتمال وحدود ثقة.",
    ],
    takeawaysEn: [
      "Deletion usually removes from the map; content remains until overwritten.",
      "Recover from records first, then blind-carve signatures.",
      "Carving has no names/times and suffers fragmentation and false positives.",
      "SSD/TRIM/encryption are hard limits; document them, promise no more.",
      "Every recovered file gets source, hash, completeness, confidence card.",
    ],
    glossary: [
      {
        term: "File Carving",
        termAr: "نحت الملفات",
        definition: {
          ar: "استخراج ملفات من بايتات خام بتوقيعات بداية ونهاية.",
          en: "Extracting files from raw bytes by header/footer signatures.",
        },
      },
      {
        term: "Fragmentation",
        termAr: "التجزئة",
        definition: {
          ar: "توزع أجزاء ملف في مواضع غير متجاورة على القرص.",
          en: "File parts scattered in non-contiguous disk locations.",
        },
      },
      {
        term: "TRIM",
        termAr: "أمر TRIM",
        definition: {
          ar: "إخبار SSD بكتل محررة لمسحها داخليًا سريعًا.",
          en: "Telling an SSD freed blocks may be erased internally quickly.",
        },
      },
      {
        term: "Shadow Copy",
        termAr: "نسخة الظل",
        definition: {
          ar: "لقطة نظام Windows قد تحتفظ بنسخ ملفات سابقة.",
          en: "Windows snapshot possibly retaining earlier file versions.",
        },
      },
      {
        term: "Header/Footer",
        termAr: "الرأس والذيل",
        definition: {
          ar: "توقيعا بداية ملف ونهايته المعروفان لنوعه.",
          en: "Known start and end signatures of a file type.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# نحت توقيعات\nfor name,sig in [('PNG',b'\\x89PNG'),('JPEG',b'\\xff\\xd8\\xff')]:\n    print(name, 'search in image bytes')",
    quiz: [
      {
        questionAr:
          "حذفت ملفًا من قرص مغناطيسي وصوّرت فورًا. لماذا فرصة الاسترجاع جيدة؟",
        questionEn:
          "Deleted from magnetic disk, imaged immediately. Why good recovery odds?",
        optionsAr: [
          "المحتوى يبقى حتى يُكتب فوقه، والحذف علّم الخريطة فقط",
          "الحذف ينقل الملف لسحابة سرية يمكن طلبها دائمًا اعتمادًا على الانطباع وحده دون دليل موثق",
          "القرص المغناطيسي لا يحذف أي شيء أبدًا مهما حدث",
          "التصوير يعيد كتابة الملفات المحذوفة تلقائيًا",
        ],
        optionsEn: [
          "Content remains until overwritten; deletion only marked the map",
          "Deletion moves files to a secret cloud always requestable relying on impression alone without documented evidence",
          "Magnetic disks never delete anything ever",
          "Imaging automatically rewrites deleted files back",
        ],
        answer: 0,
        explanationAr:
          "سرعة التصوير وقلة الاستخدام يحفظان المحتوى قبل الكتابة فوقه.",
        explanationEn:
          "Fast imaging and little use preserve content before overwrite.",
      },
      {
        questionAr:
          "نتيجة نحت بتوقيع PNG لكن الملف لا يفتح وبنيته مقطوعة. وصفها الصحيح؟",
        questionEn:
          "Carved PNG signature but file won't open, structure truncated. Correct description?",
        optionsAr: [
          "إشارة بحث ناقصة الاكتمال، لا دليل محتوى كامل",
          "صورة كاملة مثبتة لأن التوقيع وجد في الصورة",
          "دليل قاطع أن المستخدم حذف صورة معينة عمدًا بصورة مطلقة لا تحتمل تفسيرًا بديلًا واحدًا",
          "ملف آمن يفتح بالنقر المزدوج على المحطة",
        ],
        optionsEn: [
          "Incomplete lead, not complete content evidence",
          "A proven complete image because signature was found",
          "Conclusive proof the user deliberately deleted a photo in absolute terms allowing no alternative explanation at all",
          "A safe file to double-click on the workstation",
        ],
        answer: 0,
        explanationAr:
          "التوقيع بداية بحث؛ الفتح والتماسك والاكتمال يصنعون الدليل.",
        explanationEn:
          "A signature starts a search; opening, coherence, and completeness make evidence.",
      },
      {
        questionAr: "لماذا يضعف استرجاع محذوف SSD حديث؟",
        questionEn: "Why is modern SSD deleted recovery weaker?",
        optionsAr: [
          "TRIM يتيح مسحًا داخليًا سريعًا للكتل المحررة",
          "SSD لا يخزن ملفات بل صورًا من الشاشة فقط",
          "SSD أبطأ من المغناطيسي فلا يلحق التصوير به في كل قضية وجهاز ونظام تشغيل بلا تمييز",
          "أنظمة الملفات لا تعمل على SSD إطلاقًا",
        ],
        optionsEn: [
          "TRIM enables fast internal erasure of freed blocks",
          "SSDs store screen images only, not files",
          "SSDs are slower than magnetic so imaging misses in every case, device, and operating system without distinction",
          "File systems do not run on SSDs at all",
        ],
        answer: 0,
        explanationAr:
          "المسح الداخلي بعد TRIM يسبق المحقق غالبًا؛ السرعة والتوثيق واجبان.",
        explanationEn:
          "Internal erasure after TRIM often beats the investigator; speed and documentation are duties.",
      },
      {
        questionAr: "وجدت ملفًا محذوفًا حساسًا. استنتاج نية الإخفاء يحتاج؟",
        questionEn:
          "Found a sensitive deleted file. Hiding-intent inference needs?",
        optionsAr: [
          "مجرد وجود الحذف يكفي لإثبات النية قطعًا بصورة مطلقة لا تحتمل تفسيرًا بديلًا واحدًا",
          "حجم الملف وحده يثبت قصد صاحبه دائمًا",
          "امتداد الملف يخبرك بنية من حذفه مباشرة",
          "سياق وتوقيت وأدلة متقاطعة تنفي الحذف التلقائي",
        ],
        optionsEn: [
          "Deletion existence alone conclusively proves intent in absolute terms allowing no alternative explanation at all",
          "File size alone always proves owner's intent",
          "File extension directly reveals deleter's intent",
          "Context, timing, and intersecting evidence excluding automatic deletion",
        ],
        answer: 3,
        explanationAr: "حذف تلقائي ومزامنة وتحديثات بدائل يجب نفيها بالسياق.",
        explanationEn:
          "Automatic deletion, sync, and updates are alternatives context must exclude.",
      },
    ],
  },
  {
    slug: "windows-artifacts-registry-prefetch",
    titleAr:
      "آثار Windows (Windows Artifacts): السجل Registry والجلب المسبق Prefetch",
    titleEn: "Windows Artifacts: Registry and Prefetch",
    summaryAr:
      "Windows يكتب مذكراته بنفسه: السجل (Registry) قاعدة إعدادات وتاريخ استخدام، والجلب المسبق (Prefetch) يثبت تشغيل البرامج ومتى وكم مرة. تتعلم خلايا السجل ومفاتيح التحقيق الذهبية وأدوات Zimmerman، وتفسر أثرًا بحدود صريحة.",
    summaryEn:
      "Windows writes its own diary: the Registry is a settings and usage-history database, and Prefetch proves program execution, when, and how often. Learn registry hives, golden investigative keys, Zimmerman tools, and interpret an artifact with explicit limits.",
    duration: "80 دقيقة",
    source: "https://learn.microsoft.com/en-us/windows/win32/sysinfo/registry",
    prerequisitesAr: [
      "أسس الصورة الجنائية وأنظمة الملفات؛ تعمل على صورة أو نسخ آثار.",
      "معرفة استخدام Windows اليومي؛ البنية الداخلية من الصفر.",
    ],
    prerequisitesEn: [
      "Forensic image and file-system foundations; work on an image or artifact copies.",
      "Everyday Windows use; internals from zero.",
    ],
    objectivesAr: [
      "شرح بنية Registry: خلايا Hives ومفاتيح وقيم وأنواعها.",
      "استخراج آثار: أجهزة USB، برامج مشغلة، مستندات حديثة، بدء تشغيل.",
      "قراءة ملفات Prefetch: اسم برنامج وعدد تشغيل وأوقات آخر تشغيل.",
      "استخدام KAPE للجمع وZimmerman Registry Explorer/PECmd للتحليل.",
      "تفسير كل أثر بحدوده: ما يثبت وما لا يثبت.",
    ],
    objectivesEn: [
      "Explain Registry structure: hives, keys, values, and types.",
      "Extract artifacts: USB devices, run programs, recent documents, startup.",
      "Read Prefetch files: program name, run count, last run times.",
      "Use KAPE to collect and Zimmerman Registry Explorer/PECmd to analyze.",
      "Interpret each artifact within limits: what it proves and does not.",
    ],
    explanationAr: [
      "السجل (Registry) قاعدة بيانات هرمية مركزية لإعدادات Windows والبرامج والمستخدمين، مخزنة في ملفات تسمى خلايا (Hives): ‏SYSTEM لعتاد وخدمات الجهاز، SOFTWARE للبرامج المثبتة، SAM لحسابات محلية، وNTUSER.DAT لكل مستخدم يحمل إعداداته وتاريخه، وUsrClass.dat لارتباطات ملفاته. داخل الخلية مفاتيح (Keys) كالمجلدات وقيم (Values) كالملفات بأنواع نصية ورقمية وثنائية، ولكل مفتاح وقت آخر كتابة (LastWrite) يخبر متى تغير آخر مرة — لا متى أُنشئ بالضرورة. تعمل دائمًا على نسخ خلايا من الصورة لا على سجل نظامك الحي.",
      "مفاتيح ذهبية للمحقق: أجهزة USB الموصولة تاريخيًا في SYSTEM تحت Enum\\USBSTOR بأسمائها التسلسلية وأوقات، وبرامج بدء التشغيل في Run وRunOnce، ومستندات حديثة RecentDocs وفتح/حفظ حوارات في NTUSER، وشبكات Wi-Fi متصلة، وحسابات ومجموعات، وبرامج مثبتة ومحذوفة في Uninstall. كل مفتاح يجيب سؤالًا محددًا؛ لا «تتصفح السجل» عشوائيًا بل تسأل: هل وُصل USB معين؟ هل برنامج بدأ مع الإقلاع؟ ما آخر مستندات فتحها هذا المستخدم؟ أداة Registry Explorer من Zimmerman تفتح الخلايا وتضع إشارات على المفاتيح المهمة، وKAPE يجمع الخلايا من جهاز حي مصرح بسرعة للفرز.",
      "الجلب المسبق (Prefetch) آلية تسريع: عند تشغيل برنامج يسجل Windows ملفًا في C:\\Windows\\Prefetch باسم البرنامج وبصمة مساره، فيه عدد مرات التشغيل وأوقات آخر تشغيلات (حتى ثمانية في إصدارات حديثة) وملفات ومجلدات لمسها عند بدئه. وجود Prefetch دليل قوي أن البرنامج نُفذ على هذا الجهاز، وغيابه لا يثبت عدم التنفيذ: قد يكون معطلًا أو محذوفًا أو برنامجًا محمولًا من وسيط آخر بظروف مختلفة. أداة PECmd من Zimmerman تفك ملفات Prefetch لجدول قابل للفرز. وتذكر: إثبات تشغيل برنامج لا يثبت من شغّله ولا لماذا.",
    ],
    explanationEn: [
      "The Registry is a central hierarchical database of Windows, program, and user settings, stored in files called hives: SYSTEM for device hardware/services, SOFTWARE for installed programs, SAM for local accounts, NTUSER.DAT per user holding settings and history, UsrClass.dat for file associations. Inside a hive, keys are like folders and values like files, of string, numeric, and binary types; each key has a LastWrite time telling when it last changed — not necessarily when created. Always work on hive copies from the image, never your live system registry.",
      "Golden keys for investigators: historically connected USB devices in SYSTEM under Enum\\USBSTOR with serials and times, startup programs in Run/RunOnce, RecentDocs and open/save dialogs in NTUSER, connected Wi-Fi networks, accounts and groups, installed/uninstalled programs in Uninstall. Each key answers a specific question; never 'browse the registry' randomly — ask: was a specific USB connected? Did a program start at boot? What documents did this user last open? Zimmerman's Registry Explorer opens hives and bookmarks important keys; KAPE collects hives fast from an authorized live machine for triage.",
      "Prefetch is a speed mechanism: when a program runs, Windows records a file in C:\\Windows\\Prefetch named by program and path hash, holding run count, last run times (up to eight in modern versions), and files/folders touched at startup. A Prefetch file is strong evidence the program executed on this machine; its absence does not prove non-execution: it may be disabled, deleted, or a portable program from other media under different conditions. Zimmerman's PECmd parses Prefetch into a sortable table. Remember: proving a program ran does not prove who ran it or why.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: اقرأ أثر تشغيل وفسّره بحدود",
          en: "From zero: read an execution artifact, interpret with limits",
        },
        paragraphs: {
          ar: [
            "مثال تدريبي ببيانات مصنوعة للتعليم: سجل Prefetch لبرنامج نسخ. (1) نقرأ الاسم وعدد التشغيل وآخر وقت. (2) نصيغ استنتاجًا حذرًا وحدوده. غيّر عدد التشغيل لصفر وفكر: هل يختفي الدليل أم يتغير معناه؟ التدريب على صياغة الاستنتاج أهم من حفظ أسماء المفاتيح، لأن المحكمة تسمع صياغتك لا أداتك.",
            "على صورة حقيقية مصرحة: اجمع خلايا وPrefetch بـKAPE أو من الصورة، وحلل بـRegistry Explorer وPECmd، واحفظ مخرجات CSV في ملف القضية وبصمها، وسجل إصدارات الأدوات.",
          ],
          en: [
            "A training example with made-up teaching data: a Prefetch record for a copy program. (1) Read name, run count, last time. (2) Phrase a cautious conclusion and its limits. Change run count to zero and think: does evidence vanish or change meaning? Practicing conclusion phrasing matters more than memorizing key names, because a court hears your phrasing, not your tool.",
            "On a real authorized image: collect hives and Prefetch with KAPE or from the image, analyze with Registry Explorer and PECmd, save CSV outputs in the case file and hash them, record tool versions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# أثر Prefetch تدريبي وتفسير حذر (بيانات تعليمية مصنوعة)\nrec={'program':'COPYTOOL.EXE','run_count':3,'last_run':'2026-01-05 09:07:03'}\nprint(rec)\nprint('يثبت: البرنامج نُفذ على الجهاز 3 مرات، آخرها الوقت المذكور')\nprint('لا يثبت وحده: من شغّله ولا ماذا نسخ ولا نيته')",
          explanation: {
            ar: "استنتاج من طبقتين: ما يثبته الأثر وما لا يثبته. هذه الصياغة تحميك من مبالغة يهدمها سؤال واحد، وتبني مصداقية تراكمية.",
            en: "A two-layer conclusion: what the artifact proves and does not. This phrasing protects you from overstatement one question can demolish, and builds cumulative credibility.",
          },
          expectedOutput:
            "{'program': 'COPYTOOL.EXE', 'run_count': 3, 'last_run': '2026-01-05 09:07:03'}\nيثبت: البرنامج نُفذ على الجهاز 3 مرات، آخرها الوقت المذكور\nلا يثبت وحده: من شغّله ولا ماذا نسخ ولا نيته",
        },
      },
      {
        title: {
          ar: "أسئلة تحقيق ومفاتيح تجيبها",
          en: "Investigative questions and keys that answer them",
        },
        paragraphs: {
          ar: [
            "ابدأ من سؤال القضية لا من الأداة: تسريب عبر USB؟ ابحث USBSTOR وأوقات توصيل وملفات LNK لاحقًا. استمرارية برنامج خبيث (Persistence: بقاء بعد إعادة تشغيل)؟ مفاتيح Run وخدمات ومهام مجدولة. نشاط مستخدم؟ RecentDocs وUserAssist (مفتاح يسجل تشغيل برامج بواجهة رسومية بعدد وأوقات) وحوارات فتح/حفظ. كل إجابة تحتاج تقاطعًا: USB موصول وPrefetch أداة نسخ وملف منسوخ في خط زمني واحد أقوى من أي أثر منفرد.",
            "أوقات السجل LastWrite وقت آخر تغيير للمفتاح كله لا لكل قيمة؛ قيمة قديمة في مفتاح حديث الكتابة لا تعني أنها كتبت حديثًا. دقة هذا التمييز تمنع استنتاجات زمنية خاطئة شائعة.",
          ],
          en: [
            "Start from the case question, not the tool: USB exfiltration? Search USBSTOR, connection times, and later LNK files. Malware persistence (surviving reboot)? Run keys, services, scheduled tasks. User activity? RecentDocs, UserAssist (key recording GUI program launches with counts/times), open/save dialogs. Every answer needs intersection: connected USB plus copy-tool Prefetch plus copied file in one timeline is stronger than any single artifact.",
            "Registry LastWrite is the whole key's last change, not per value; an old value in a recently written key was not necessarily written recently. This precision prevents common false time conclusions.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سؤالك وأثرك الأول",
            en: "Decision: your question, your first artifact",
          },
          headers: {
            ar: ["السؤال", "الأثر الأول", "تقاطع يقويه"],
            en: ["Question", "First artifact", "Strengthening intersection"],
          },
          rows: [
            {
              cellsAr: [
                "هل وُصل USB معين ومتى؟",
                "SYSTEM: USBSTOR",
                "LNK وملفات على الوسيط وسجلات",
              ],
              cellsEn: [
                "Was a specific USB connected, when?",
                "SYSTEM: USBSTOR",
                "LNK, files on medium, logs",
              ],
            },
            {
              cellsAr: [
                "هل نُفذ هذا البرنامج؟",
                "Prefetch + UserAssist",
                "سجلات وملفات ناتجة وشبكة",
              ],
              cellsEn: [
                "Did this program execute?",
                "Prefetch + UserAssist",
                "Logs, output files, network",
              ],
            },
            {
              cellsAr: [
                "هل يبدأ مع الإقلاع؟",
                "Run keys وخدمات",
                "Prefetch بعد إقلاع ومهام مجدولة",
              ],
              cellsEn: [
                "Does it start at boot?",
                "Run keys and services",
                "Prefetch after boot, scheduled tasks",
              ],
            },
            {
              cellsAr: [
                "ما آخر مستندات المستخدم؟",
                "RecentDocs وحوارات فتح",
                "LNK وJump Lists و$MFT",
              ],
              cellsEn: [
                "User's recent documents?",
                "RecentDocs, open dialogs",
                "LNK, Jump Lists, $MFT",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "جمع آمن وتحليل قابل لإعادة الإنتاج",
          en: "Safe collection, reproducible analysis",
        },
        paragraphs: {
          ar: [
            "خلايا السجل مقفلة أثناء عمل Windows؛ نسخها العادي قد يفشل أو يعطي نسخة غير متسقة. من صورة قرص تستخرجها كملفات، ومن جهاز حي مصرح تستخدم KAPE أو أدوات جمع بأذونات مناسبة توثقها. لا تحرر خلية دليل أبدًا؛ Registry Explorer للقراءة والتحليل على نسخة، وأي تجربة تعديل على نسخة تدريبية منفصلة.",
            "احفظ مخرجاتك جداول CSV ببصماتها مع اسم الأداة وإصدارها وأمرها أو إعدادها؛ جدول بلا مصدر موثق رقم بلا نسب. وراجع عينة يدويًا: افتح مفتاحًا بنفسك وقارن بما قالته الأداة.",
          ],
          en: [
            "Registry hives are locked while Windows runs; plain copying may fail or yield inconsistent copies. From a disk image you extract them as files; from an authorized live machine use KAPE or collection tools with appropriate documented permissions. Never edit an evidence hive; Registry Explorer reads and analyzes a copy, and any modification experiment uses a separate practice copy.",
            "Save outputs as CSV tables with hashes, tool name/version, and command or settings; a table without documented source is a number without lineage. Spot-check manually: open a key yourself and compare with the tool's claim.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# جمع فرز سريع بKAPE من جهاز مصرح (مثال أمر، راجع وثائق إصدارك)\n# kape.exe --tsource C: --tdest E:\\case\\triage --target RegistryHives,Prefetch\n# تحليل Prefetch بPECmd وإخراج CSV\n# PECmd.exe -d E:\\case\\triage\\Prefetch --csv E:\\case\\outputs\n echo 'document tool versions + hash outputs before analysis'",
          explanation: {
            ar: "الأوامر معلقة لأنها على جهاز Windows مصرح وبإصدارات يجب مراجعة وثائقها؛ المبدأ ثابت: جمع موثق، تحليل على نسخ، مخرجات مبصومة.",
            en: "Commands are commented: they run on an authorized Windows machine with versions whose docs you must check; the principle is fixed: documented collection, analysis on copies, hashed outputs.",
          },
          expectedOutput:
            "document tool versions + hash outputs before analysis",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملحوظة: غياب الأثر ليس أثر غياب",
            en: "Note: absence of artifact is not artifact of absence",
          },
          body: {
            ar: "لا Prefetch لا يعني لم يُشغّل؛ قد عُطّل أو حُذف أو اختلفت الظروف. صِغ الغياب كحد لمعرفتك لا كنفي قاطع، وابحث آثارًا متقاطعة.",
            en: "No Prefetch does not mean never ran; it may be disabled, deleted, or conditions differed. Phrase absence as a limit of knowledge, not categorical denial, and seek intersecting artifacts.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحرير خلية سجل دليل أو العمل على سجل حي",
          en: "Mistake: editing an evidence hive or working on live registry",
        },
        body: {
          ar: "تغير الدليل وتخاطر بنظامك. نسخ من صورة وقراءة فقط دائمًا.",
          en: "You alter evidence and risk your system. Copies from image, read-only always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير LastWrite وقت إنشاء كل قيمة",
          en: "Mistake: reading LastWrite as each value's creation time",
        },
        body: {
          ar: "هو آخر تغيير للمفتاح كله. استنتاج زمني لكل قيمة يحتاج دليلًا آخر.",
          en: "It is the whole key's last change. Per-value time claims need other evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: «البرنامج نُفذ إذن صاحبه مذنب»",
          en: "Mistake: 'program ran, therefore owner is guilty'",
        },
        body: {
          ar: "التشغيل لا يثبت الفاعل ولا النية ولا المحتوى. تقاطع وسياق وحدود صريحة.",
          en: "Execution proves neither actor, intent, nor content. Intersection, context, explicit limits.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة أسئلة وآثار",
          en: "Exercise: question-to-artifact map",
        },
        prompt: {
          ar: "لقضية تسريب USB تجريبية: اكتب خمسة أسئلة تحقيق، ولكل سؤال أثر أول وتقاطع يقويه وحد تفسيره.",
          en: "For a practice USB-leak case: write five investigative questions, each with first artifact, strengthening intersection, and interpretation limit.",
        },
        requirements: {
          ar: ["خمسة أسئلة محددة لا عامة.", "حد تفسير صريح لكل أثر."],
          en: [
            "Five specific, not generic, questions.",
            "Explicit interpretation limit per artifact.",
          ],
        },
        hint: {
          ar: "ابدأ من واقعة التسريب المزعومة ورجع بالزمن: توصيل، تشغيل، نسخ، فصل.",
          en: "Start from the alleged leak and go back in time: connect, execute, copy, disconnect.",
        },
        solution: {
          language: "bash",
          code: "cat > questions.txt <<'EOF'\nUSB connected? USBSTOR + LNK | limit: connection != copying\nCopy tool ran? Prefetch | limit: execution != actor\nFiles opened? RecentDocs | limit: open != exfiltrate\nEOF\ncat questions.txt",
          explanation: {
            ar: "خريطة أسئلة تمنع تصفحًا عشوائيًا وتجعل كل أثر يخدم استنتاجًا محددًا.",
            en: "A question map prevents random browsing and makes each artifact serve a specific conclusion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صياغة استنتاج من طبقتين",
          en: "Exercise: two-layer conclusion phrasing",
        },
        prompt: {
          ar: "أثر تدريبي: USBSTOR يظهر قرصًا برقم تسلسلي وُصل 09:05، وPrefetch أداة نسخ 09:07. اكتب ما يثبت وما لا يثبت وما تحتاجه لتقوية الاستنتاج.",
          en: "Practice artifacts: USBSTOR shows a serial-numbered drive connected 09:05, copy-tool Prefetch 09:07. Write what is proven, not proven, and what would strengthen it.",
        },
        requirements: {
          ar: [
            "طبقة إثبات وطبقة حدود منفصلتان.",
            "تقاطع مقترح واحد على الأقل.",
          ],
          en: [
            "Separate proof and limits layers.",
            "At least one proposed intersection.",
          ],
        },
        hint: {
          ar: "توقيت متقارب إشارة قوية لا إثبات نسخ؛ ابحث ملفات وLNK وسجلات.",
          en: "Close timing is a strong lead, not proof of copying; seek files, LNK, logs.",
        },
        solution: {
          language: "bash",
          code: "cat > conclusion.txt <<'EOF'\nProves: drive connected 09:05, copy tool ran 09:07\nNot alone: who, what copied, intent\nStrengthen: LNK to drive, file times, event logs\nEOF\ncat conclusion.txt",
          explanation: {
            ar: "صياغة منضبطة تجعل أثرين صغيرين بداية تحقيق قوي لا ادعاءً مبالغًا.",
            en: "Disciplined phrasing makes two small artifacts a strong investigation start, not an exaggerated claim.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Registry خلايا ومفاتيح وقيم وLastWrite للمفتاح كله.",
      "USBSTOR وRun وRecentDocs وUserAssist مفاتيح ذهبية بأسئلة محددة.",
      "Prefetch يثبت تنفيذًا وعددًا وأوقاتًا لا فاعلًا ولا نية.",
      "KAPE يجمع وZimmerman يحلل، على نسخ وبمخرجات مبصومة.",
      "غياب أثر حد معرفة لا نفي قاطع.",
    ],
    takeawaysEn: [
      "Registry: hives, keys, values, LastWrite for the whole key.",
      "USBSTOR, Run, RecentDocs, UserAssist are golden keys for specific questions.",
      "Prefetch proves execution, count, times — not actor or intent.",
      "KAPE collects, Zimmerman analyzes, on copies with hashed outputs.",
      "Artifact absence is a knowledge limit, not categorical denial.",
    ],
    glossary: [
      {
        term: "Registry Hive",
        termAr: "خلية السجل",
        definition: {
          ar: "ملف يحمل فرعًا من قاعدة إعدادات Windows وتاريخها.",
          en: "File holding a branch of Windows settings/history database.",
        },
      },
      {
        term: "Prefetch",
        termAr: "الجلب المسبق",
        definition: {
          ar: "ملف تسريع يسجل تشغيل برنامج وعدده وأوقاته.",
          en: "Speed file recording program execution, count, and times.",
        },
      },
      {
        term: "Persistence",
        termAr: "الاستمرارية",
        definition: {
          ar: "بقاء برنامج بعد إعادة تشغيل بآليات بدء تلقائي.",
          en: "Program surviving reboot via auto-start mechanisms.",
        },
      },
      {
        term: "LastWrite",
        termAr: "آخر كتابة",
        definition: {
          ar: "وقت آخر تغيير لمفتاح سجل كامل لا لكل قيمة.",
          en: "Last change time of a whole registry key, not per value.",
        },
      },
      {
        term: "UserAssist",
        termAr: "مساعد المستخدم",
        definition: {
          ar: "مفتاح يسجل تشغيل برامج واجهة رسومية بعدد وأوقات.",
          en: "Key recording GUI program launches with counts and times.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أثر تنفيذ بحدوده\nprint('Prefetch proves execution, not actor or intent')",
    quiz: [
      {
        questionAr:
          "وجدت Prefetch لبرنامج نسخ بعدد 3 وآخر تشغيل 09:07. أقوى استنتاج سليم؟",
        questionEn:
          "Copy-tool Prefetch, count 3, last run 09:07. Strongest sound conclusion?",
        optionsAr: [
          "البرنامج نُفذ على الجهاز 3 مرات آخرها 09:07",
          "صاحب الجهاز نسخ ملفات سرية عمدًا في 09:07",
          "البرنامج ثُبت في 09:07 ولم يعمل قبلها أبدًا",
          "كل ملفات الجهاز نُسخت إلى وسيط خارجي حتمًا",
        ],
        optionsEn: [
          "Program executed on this machine 3 times, last 09:07",
          "Owner deliberately copied secret files at 09:07",
          "Program was installed 09:07 and never ran before",
          "All device files were certainly copied externally",
        ],
        answer: 0,
        explanationAr:
          "Prefetch تنفيذ وعدد ووقت؛ الفاعل والمحتوى والنية تحتاج تقاطعًا.",
        explanationEn:
          "Prefetch is execution, count, time; actor, content, intent need intersection.",
      },
      {
        questionAr: "لا يوجد Prefetch لبرنامج مشتبه. ماذا يعني؟",
        questionEn: "No Prefetch for a suspected program. Meaning?",
        optionsAr: [
          "حد معرفة: قد عُطّل أو حُذف أو اختلفت الظروف",
          "إثبات قاطع أن البرنامج لم يعمل على الجهاز أبدًا",
          "إثبات أن المستخدم حذف كل الآثار عمدًا حتمًا دون حاجة لتوثيق أو تحقق أو مراجعة لاحقة",
          "خطأ في الصورة يستوجب إعادة تصوير الأصل فورًا",
        ],
        optionsEn: [
          "Knowledge limit: may be disabled, deleted, or conditions differed",
          "Conclusive proof it never ran on the machine",
          "Proof the user certainly deleted all artifacts deliberately with no need for documentation, verification, or later review",
          "Image error requiring immediate re-imaging of original",
        ],
        answer: 0,
        explanationAr: "غياب الأثر ليس أثر غياب؛ ابحث آثارًا متقاطعة وصِغ بحدود.",
        explanationEn:
          "Absence of artifact is not artifact of absence; seek intersections, phrase with limits.",
      },
      {
        questionAr: "وقت LastWrite لمفتاح USBSTOR حديث. ماذا يخبرك بدقة؟",
        questionEn:
          "USBSTOR key LastWrite is recent. What exactly does it tell?",
        optionsAr: [
          "المفتاح تغير آخر مرة في ذلك الوقت، لا كل قيمة فيه",
          "كل أجهزة USB في القائمة وُصلت في ذلك الوقت",
          "أول جهاز USB في تاريخ الجهاز وُصل حينها في كل الحالات ودون أي استثناء أو سياق",
          "المستخدم حذف سجل USB في ذلك الوقت قطعًا",
        ],
        optionsEn: [
          "The key last changed then, not every value in it",
          "Every USB device listed connected at that time",
          "First USB device in machine history connected then in every case, without any exception or context",
          "User certainly deleted USB records at that time",
        ],
        answer: 0,
        explanationAr:
          "LastWrite للمفتاح كله؛ توقيت قيمة محددة يحتاج بياناتها وتقاطعها.",
        explanationEn:
          "LastWrite is whole-key; a specific value's timing needs its data and intersection.",
      },
      {
        questionAr: "لماذا تعمل على نسخ خلايا من الصورة لا سجل نظامك الحي؟",
        questionEn: "Why hive copies from image, not your live registry?",
        optionsAr: [
          "لأن السجل الحي لا يحتوي أي معلومة مفيدة أبدًا",
          "حماية الدليل من التغيير ونظامك من التلوث والمخاطر",
          "لأن النسخ أسرع دائمًا من القراءة المباشرة حتمًا",
          "لأن الأدوات ترفض فتح أي خلية أصلية مطلقًا",
        ],
        optionsEn: [
          "Live registry never contains useful information",
          "Protect evidence from change and your system from contamination/risk",
          "Copies are always faster than direct reading",
          "Tools absolutely refuse opening any original hive",
        ],
        answer: 1,
        explanationAr: "قراءة فقط على نسخ موثقة هي قاعدة كل أثر جنائي.",
        explanationEn:
          "Read-only on documented copies is every artifact's rule.",
      },
    ],
  },
];
