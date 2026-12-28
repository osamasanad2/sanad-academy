import type { CourseLesson } from "@/data/course-types";

export const compilersUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "linking-loading-elf-abi",
    titleAr:
      "الربط والتحميل (Linking & Loading): ملفات كائنات (Object Files) ورموز وإعادة توطين (Relocation) وABI",
    titleEn:
      "Linking and loading: object files, symbols, relocation, and the ABI",
    summaryAr:
      "المترجم لا ينتج برنامجًا كاملًا وحده: ملفات كائنات (Object Files) بصيغة ELF فيها أقسام شيفرة وبيانات وجداول رموز (Symbol Tables) ومواضع إعادة توطين (Relocation). الرابط (Linker) يجمعها ويحل الرموز ويصحح العناوين، والمحمّل (Loader) يرسمها في ذاكرة العملية ويربط مكتبات ديناميكية. نفهم ربطًا ساكنًا وديناميكيًا، وترتيب أقسام، وABI كعقد ثنائي، وأخطاء ربط شهيرة وتشخيصها.",
    summaryEn:
      "The compiler alone does not produce a whole program: object files in ELF format hold code and data sections, symbol tables, and relocation sites. The linker combines them, resolves symbols, and patches addresses; the loader maps them into process memory and binds dynamic libraries. We understand static versus dynamic linking, section layout, the ABI as a binary contract, and famous link errors and their diagnosis.",
    duration: "75 دقيقة",
    source: "https://refspecs.linuxfoundation.org/elf/elf.pdf",
    prerequisitesAr: [
      "الدرس السابق: توزيع السجلات.",
      "اتفاقيات نداء وإطارات مكدس من درس بيئة التشغيل.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Register allocation.",
      "Calling conventions and stack frames from the runtime lesson.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "قراءة أقسام ملف كائن ELF وجدول رموزه بأدوات فحص.",
      "تتبع حل رمز وإعادة توطين عنوان عبر وحدات ترجمة.",
      "مقارنة ربط ساكن وديناميكي بكلفة حجم وتحديث وأمان.",
      "تشخيص أخطاء رمز غير معرف وتكرار تعريف وعدم توافق ABI.",
      "شرح تحميل عملية وربط كسول لرموز مكتبات ديناميكية.",
    ],
    objectivesEn: [
      "Read an ELF object file's sections and symbol table with inspection tools.",
      "Trace symbol resolution and address relocation across translation units.",
      "Compare static and dynamic linking by size, update, and security cost.",
      "Diagnose undefined symbol, duplicate definition, and ABI mismatch errors.",
      "Explain process loading and lazy binding of dynamic library symbols.",
    ],
    explanationAr: [
      "وحدة الترجمة (Translation Unit) ملف مصدري بعد معالجة مسبقة يترجم مستقلًا إلى ملف كائن: أقسام شيفرة .text وبيانات مهيأة .data وغير مهيأة .bss وثوابت .rodata، وجدول رموز يعلن ما يعرّفه وما يحتاجه من غيره، وقائمة إعادة توطين بمواضع عناوين لم تُحسم بعد. الاستقلال هذا أساس الترجمة المتوازية والبناء التزايدي: غيّر ملفًا أعد ترجمته وحده.",
      "الرابط يجمع أقسام الوحدات، يحل كل رمز محتاج بتعريفه الوحيد، ويعيد توطين العناوين: يصحح مواضع النداءات والوصولات العالمية بعناوين نهائية أو إزاحات نسبية. رمز بلا تعريف خطأ ربط، وتعريفان قويان للرمز نفسه خطأ تكرار، وترتيب مكتبات ساكنة قد يخفي رمزًا عن محتاجه. رسائل الرابط تقرأ كخريطة: من احتاج، ومن عرّف، وأين تعارض.",
      "الربط الساكن ينسخ شيفرة مكتبات داخل التنفيذي: ملف واحد مستقل أكبر، وتحديث مكتبة أمني يتطلب إعادة بناء. الديناميكي يبقي مكتبات مشتركة تُحمّل وقت التشغيل: تنفيذي أصغر وذاكرة مشتركة وتحديث مركزي، وثمنه اعتماد بيئة تشغيل وإصدارات توافق. المحمّل الديناميكي يرسم المكتبات ويحل رموزها، غالبًا كسولًا عند أول نداء عبر جداول PLT وGOT.",
      "واجهة ABI الثنائية عقد كل شيء ثنائي: اتفاقية نداء، تخطيط بنى وذاكرة، ترميز أسماء دوال، تنسيق ملفات كائنات، وسلوك استثناءات. كسر ABI بين مكتبة ومستهلكها فساد صامت لا خطأ ترجمة. لهذا تثبّت لغات مثل C ABI مستقرًا تعبره كل اللغات، وتتردد Rust وC++ في وعود استقرار أوسع.",
    ],
    explanationEn: [
      "A translation unit is a preprocessed source file compiled independently into an object file: code section .text, initialized data .data, uninitialized .bss, constants .rodata, a symbol table declaring what it defines and needs from others, and a relocation list of address sites not yet settled. This independence underpins parallel compilation and incremental builds: change one file, recompile only it.",
      "The linker merges unit sections, resolves each needed symbol to its unique definition, and relocates addresses: patching call sites and global accesses with final addresses or relative offsets. A symbol without definition is a link error, two strong definitions of one symbol a duplicate error, and static library order may hide a symbol from its needer. Linker messages read as a map: who needed, who defined, where conflicted.",
      "Static linking copies library code into the executable: one independent larger file, and a library security update requires rebuilding. Dynamic linking keeps shared libraries loaded at runtime: smaller executable, shared memory, central updates, at the cost of runtime environment and version compatibility dependence. The dynamic loader maps libraries and resolves their symbols, often lazily at first call through PLT and GOT tables.",
      "The binary ABI is the contract for everything binary: calling convention, structure and memory layout, function name encoding, object file format, exception behavior. Breaking ABI between a library and its consumer is silent corruption, not a compile error. That is why languages like C anchor a stable ABI every language crosses, while Rust and C++ hesitate over wider stability promises.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح ملف كائن بأدوات فحص",
          en: "Anatomy of an object file with inspection tools",
        },
        paragraphs: {
          ar: [
            "أدوات مثل nm وobjdump وreadelf تعرض رموز ملف كائن وأقسامه وإعادة توطينه. رمز U غير معرف يحتاجه الملف، وT تعريف شيفرة يقدمه، وD بيانات. قراءة هذه الأدوات مهارة تشخيص ربط يومية لا فضول نظري.",
            "جرّب على ملفين صغيرين: واحد يعرّف دالة وآخر يناديها، وراقب الرمز غير المعرف يختفي بعد الربط الناجح.",
          ],
          en: [
            "Tools like nm, objdump, and readelf display an object file's symbols, sections, and relocations. A U symbol is undefined and needed by the file, T a code definition it provides, D data. Reading these tools is a daily link-diagnosis skill, not theoretical curiosity.",
            "Try on two small files: one defining a function, another calling it, and watch the undefined symbol vanish after successful linking.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Inspect object symbols (read-only inspection of your own files)\ncat > /tmp/add.c <<'EOF'\nint add(int a, int b) { return a + b; }\nEOF\ncat > /tmp/main.c <<'EOF'\nint add(int, int);\nint main(void) { return add(2, 3); }\nEOF\ngcc -c /tmp/add.c -o /tmp/add.o\ngcc -c /tmp/main.c -o /tmp/main.o\nnm /tmp/main.o   # U add  (undefined, needed)\nnm /tmp/add.o    # T add  (defined here)",
          explanation: {
            ar: "مثال عملي على: تشريح ملف كائن بأدوات فحص.",
            en: "Worked example: Anatomy of an object file with inspection tools.",
          },
        },
        table: {
          title: {
            ar: "قرار: ربط ساكن أم ديناميكي؟",
            en: "Decision: static or dynamic linking?",
          },
          headers: {
            ar: ["المعيار", "ساكن (Static)", "ديناميكي (Dynamic)"],
            en: ["Criterion", "Static", "Dynamic"],
          },
          rows: [
            {
              cellsAr: [
                "حجم تنفيذي",
                "أكبر بنسخ مكتبات",
                "أصغر بمكتبات مشتركة",
              ],
              cellsEn: [
                "Executable size",
                "Larger, libraries copied",
                "Smaller, shared libraries",
              ],
            },
            {
              cellsAr: [
                "تحديث أمني مكتبة",
                "إعادة بناء كل مستهلك",
                "تحديث مركزي واحد",
              ],
              cellsEn: [
                "Library security update",
                "Rebuild every consumer",
                "One central update",
              ],
            },
            {
              cellsAr: [
                "اعتماد بيئة",
                "مستقل يعمل أي مكان",
                "إصدارات مكتبات مطلوبة",
              ],
              cellsEn: [
                "Environment dependence",
                "Independent, runs anywhere",
                "Library versions required",
              ],
            },
            {
              cellsAr: [
                "بدء تشغيل",
                "أسرع غالبًا بلا حل رموز",
                "تحميل وحل رموز عند البدء",
              ],
              cellsEn: [
                "Startup",
                "Usually faster, no symbol resolution",
                "Load and resolve at startup",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ترتيب مكتبات ساكنة يهم",
            en: "Note: static library order matters",
          },
          body: {
            ar: "رابط تقليدي يبحث مكتبة مرة واحدة بترتيب سطر الأوامر؛ مكتبة قبل محتاجها قد تُنسى رموزها.",
            en: "A traditional linker searches a library once in command-line order; a library before its needer may have its symbols forgotten.",
          },
        },
      },
      {
        title: {
          ar: "إعادة توطين: عناوين تُصحح بعد الجمع",
          en: "Relocation: addresses patched after merging",
        },
        paragraphs: {
          ar: [
            "نداء دالة في وحدة لتعريف في أخرى يترك المترجم موضعه صفرًا أو إزاحة مؤقتة مع سجل إعادة توطين يقول: هنا رمز add بنوع تصحيح نسبي. بعد وضع الأقسام بعناوين نهائية يحسب الرابط الإزاحة الحقيقية ويكتبها. شيفرة مستقلة الموضع PIC تستعمل إزاحات نسبية لتعمل بأي عنوان تحميل، أساس المكتبات المشتركة.",
            "عناوين عشوائية التحميل ASLR أمنيًا تعتمد استقلال موضع: كل تشغيل عنوان أساس مختلف فلا يعرف مهاجم عناوين ثابتة.",
          ],
          en: [
            "A call in one unit to a definition in another leaves its site zero or a temporary offset with a relocation record saying: here is symbol add with relative patch type. After sections get final addresses, the linker computes the true offset and writes it. Position-independent code PIC uses relative offsets to work at any load address, the basis of shared libraries.",
            "ASLR randomized load addresses depend on position independence for security: each run a different base address, so an attacker knows no fixed addresses.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# See relocation records in your own object file\nobjdump -dr /tmp/main.o | head -20\n# R_X86_64_PLT32  add-0x4   <- patch site for symbol add",
          explanation: {
            ar: "مثال عملي على: إعادة توطين: عناوين تُصحح بعد الجمع.",
            en: "Worked example: Relocation: addresses patched after merging.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ خطأ الرابط كخريطة رموز",
            en: "Tip: read a linker error as a symbol map",
          },
          body: {
            ar: "من احتاج الرمز ومن عرّفه وأين: ثلاثة أسئلة تحل أغلب أخطاء ربط بلا تخمين.",
            en: "Who needed the symbol, who defined it, and where: three questions solve most link errors without guessing.",
          },
        },
      },
      {
        title: {
          ar: "تحميل وربط كسول وقت التشغيل",
          en: "Loading and lazy binding at runtime",
        },
        paragraphs: {
          ar: [
            "عند تشغيل تنفيذي ديناميكي، نواة النظام ترسم أقسامه ومفسره الديناميكي، والمفسر يرسم مكتبات معلنة ويحل رموز بيانات فورًا ورموز دوال كسولًا عند أول نداء عبر PLT يقفز عبر GOT يصححه المحمّل أول مرة ثم يباشر بعدها. بدء أسرع بثمن تعقيد جداول وسيطة.",
            "ربط فوري كامل خيار أمني يغلق جداول قابلة للكتابة بعد الحل، مقايضة بدء أبطأ مقابل سطح هجوم أصغر.",
          ],
          en: [
            "Running a dynamic executable, the kernel maps its sections and dynamic interpreter; the interpreter maps declared libraries, resolves data symbols immediately and function symbols lazily at first call through a PLT jumping via a GOT the loader patches first time, then direct afterward. Faster startup at the cost of intermediate table complexity.",
            "Full immediate binding is a security option sealing writable tables after resolution, trading slower startup for a smaller attack surface.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Which shared libraries does a binary need? (read-only)\nldd /bin/ls | head -10\n# libc.so.6 => /lib/x86_64-linux-gnu/libc.so.6",
          explanation: {
            ar: "مثال عملي على: تحميل وربط كسول وقت التشغيل.",
            en: "Worked example: Loading and lazy binding at runtime.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مكتبة ديناميكية من مسار غير موثوق",
            en: "Warning: a dynamic library from an untrusted path",
          },
          body: {
            ar: "مسارات بحث مكتبات قابلة للكتابة تسمح بزرع مكتبة خبيثة تُحمّل بصلاحيات برنامجك؛ اضبط مسارات بحث بصرامة.",
            en: "Writable library search paths allow planting a malicious library loaded with your program's privileges; control search paths strictly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "رمز غير معرف وتخمين عشوائي",
          en: "Undefined symbol and random guessing",
        },
        body: {
          ar: "ابحث من يعرّف الرمز فعلًا بأدوات رموز؛ غالبًا مكتبة ناقصة أو ترتيب خاطئ.",
          en: "Find who actually defines the symbol with symbol tools; usually a missing library or wrong order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعريف مكرر بنسخ شيفرة في ترويسات",
          en: "Duplicate definition by copying code into headers",
        },
        body: {
          ar: "دالة معرفة في ترويسة تُنسخ لكل وحدة؛ اجعلها ساكنة أو عرّفها في ملف واحد.",
          en: "A function defined in a header copies into every unit; make it static or define it in one file.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كسر ABI بتغيير تخطيط بنية مكتبة",
          en: "Breaking ABI by changing a library structure layout",
        },
        body: {
          ar: "مستهلكون قدامى يقرأون حقولًا بمواضع خاطئة صامتًا؛ إصدار ABI جديد أو توافق محفوظ.",
          en: "Old consumers silently read fields at wrong offsets; new ABI version or preserved compatibility.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "شخّص خطأ ربط",
          en: "Diagnose a link error",
        },
        prompt: {
          ar: "برنامج ينادي دالة مكتبة رياضيات ويربط بلا علم مكتبتها فيظهر رمز غير معرف. شخّص بأدوات رموز واصلح أمر الربط واشرح ترتيب المكتبة.",
          en: "A program calls a math library function and links without its library flag, showing an undefined symbol. Diagnose with symbol tools, fix the link command, and explain library order.",
        },
        requirements: {
          ar: ["دليل رموز: محتاج ومعرّف.", "أمر ربط مصحح بترتيب مبرر."],
          en: [
            "Symbol evidence: needer and definer.",
            "Corrected link command with justified order.",
          ],
        },
        hint: {
          ar: "المكتبة بعد الملف المحتاجها في سطر الربط التقليدي.",
          en: "The library comes after the file needing it in traditional link lines.",
        },
        solution: {
          language: "bash",
          code: "# nm main.o | grep ' U sqrt'   # undefined here\n# nm -D libm.so | grep ' T sqrt'  # defined there\ngcc main.o -o main -lm   # library after needer",
          explanation: {
            ar: "خريطة رموز تحسم التشخيص بلا تخمين.",
            en: "A symbol map settles diagnosis without guessing.",
          },
        },
      },
      {
        title: {
          ar: "قارن تنفيذيين",
          en: "Compare two executables",
        },
        prompt: {
          ar: "ابنِ برنامجًا صغيرًا بربط ساكن وديناميكي وقارن حجمًا واعتماديات مكتبات وزمن بدء تقريبي، وقرر لسيناريو توزيع حاويات وسيناريو جهاز مدمج.",
          en: "Build a small program statically and dynamically linked; compare size, library dependencies, and rough startup; decide for a container distribution scenario and an embedded device scenario.",
        },
        requirements: {
          ar: [
            "قياسات حجم واعتماديات بأدوات فحص.",
            "قرار لكل سيناريو بمعايير معلنة.",
          ],
          en: [
            "Size and dependency measurements with inspection tools.",
            "Decision per scenario by stated criteria.",
          ],
        },
        hint: {
          ar: "حاوية ببيئة مضبوطة تختلف عن جهاز بلا مكتبات مضمونة.",
          en: "A controlled container environment differs from a device with no guaranteed libraries.",
        },
        solution: {
          language: "bash",
          code: "gcc -static main.c -o main-static 2>/dev/null || echo 'static libc may be unavailable'\ngcc main.c -o main-dynamic\nls -l main-* 2>/dev/null; ldd main-dynamic | head -5",
          explanation: {
            ar: "قياس فعلي يحكم قرار ربط لا انطباع عام.",
            en: "Actual measurement governs the linking decision, not general impression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ملف كائن أقسام ورموز وإعادة توطين من وحدة ترجمة مستقلة.",
      "رابط يجمع ويحل رموزًا ويصحح عناوين نهائية.",
      "ساكن استقلال وحجم، وديناميكي مشاركة وتحديث مركزي واعتماد بيئة.",
      "ABI عقد ثنائي كسره فساد صامت لا خطأ ترجمة.",
      "تحميل وربط كسول عبر PLT وGOT يوازن بدءًا وأمانًا.",
    ],
    takeawaysEn: [
      "An object file is sections, symbols, and relocations from an independent translation unit.",
      "The linker merges, resolves symbols, and patches final addresses.",
      "Static is independence and size; dynamic is sharing, central updates, environment dependence.",
      "The ABI is a binary contract whose breaking is silent corruption, not a compile error.",
      "Loading and lazy binding via PLT and GOT balance startup and security.",
    ],
    glossary: [
      {
        term: "ملف الكائن (Object File)",
        definition: {
          ar: "ناتج وحدة ترجمة بأقسام ورموز وإعادة توطين.",
          en: "A translation unit's output with sections, symbols, relocations.",
        },
      },
      {
        term: "إعادة التوطين (Relocation)",
        definition: {
          ar: "تصحيح مواضع عناوين بعد وضع أقسام نهائي.",
          en: "Patching address sites after final section placement.",
        },
      },
      {
        term: "الربط الساكن (Static Linking)",
        definition: {
          ar: "نسخ شيفرة مكتبات داخل تنفيذي مستقل.",
          en: "Copying library code into an independent executable.",
        },
      },
      {
        term: "الربط الديناميكي (Dynamic Linking)",
        definition: {
          ar: "مكتبات مشتركة تُحمّل وتُحل وقت تشغيل.",
          en: "Shared libraries loaded and resolved at runtime.",
        },
      },
      {
        term: "ABI",
        definition: {
          ar: "عقد ثنائي: نداء وتخطيط وترميز وتنسيق ملفات.",
          en: "Binary contract: calling, layout, encoding, file format.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Link pipeline\nsteps = ['compile units -> .o files', 'linker resolves symbols',\n         'relocation patches addresses', 'loader maps into memory',\n         'dynamic symbols bind lazily']\nfor s in steps: print(s)",
    quiz: [
      {
        questionAr: "رمز U في ملف كائن يعني:",
        questionEn: "A U symbol in an object file means:",
        optionsAr: [
          "معرف محليًا",
          "بيانات ثابتة",
          "غير معرف يحتاجه الملف من غيره",
          "قسم فارغ",
        ],
        optionsEn: [
          "Locally defined",
          "Constant data",
          "Undefined, needed by the file from elsewhere",
          "Empty section",
        ],
        answer: 2,
        explanationAr: "U احتياج ينتظر تعريف وحدة أخرى أو مكتبة.",
        explanationEn:
          "U is a need awaiting another unit's or library's definition.",
      },
      {
        questionAr: "إعادة التوطين تحدث لأن:",
        questionEn: "Relocation happens because:",
        optionsAr: [
          "المترجم نسي العناوين",
          "الذاكرة عشوائية دائمًا",
          "الرموز بلا أسماء",
          "عناوين نهائية لا تُعرف إلا بعد جمع أقسام الوحدات",
        ],
        optionsEn: [
          "The compiler forgot addresses",
          "Memory is always random",
          "Symbols have no names",
          "Final addresses are known only after merging unit sections",
        ],
        answer: 3,
        explanationAr: "استقلال وحدات الترجمة يؤجل حسم العناوين للرابط.",
        explanationEn:
          "Translation-unit independence defers address settling to the linker.",
      },
      {
        questionAr: "ربط ديناميكي يكسب أساسًا:",
        questionEn: "Dynamic linking mainly gains:",
        optionsAr: [
          "مشاركة ذاكرة وتحديث مكتبة مركزي",
          "استقلال بيئة كامل",
          "حجم أكبر",
          "بدء بلا تحميل",
        ],
        optionsEn: [
          "Memory sharing and central library updates",
          "Full environment independence",
          "Larger size",
          "Startup without loading",
        ],
        answer: 0,
        explanationAr: "مكتبة واحدة مشتركة تحدّث مرة لكل المستهلكين.",
        explanationEn: "One shared library updates once for all consumers.",
      },
      {
        questionAr: "كسر ABI بتغيير تخطيط بنية يسبب:",
        questionEn: "Breaking ABI by changing structure layout causes:",
        optionsAr: [
          "خطأ ترجمة واضحًا دائمًا",
          "فسادًا صامتًا عند مستهلكين قدامى",
          "بطئًا فقط",
          "لا شيء",
        ],
        optionsEn: [
          "Always a clear compile error",
          "Silent corruption in old consumers",
          "Only slowness",
          "Nothing",
        ],
        answer: 1,
        explanationAr: "العقد الثنائي لا يفحصه مترجم المستهلك القديم.",
        explanationEn:
          "The old consumer's compiler does not check the binary contract.",
      },
    ],
  },
  {
    slug: "jit-virtual-machines-bytecode",
    titleAr:
      "الآلات الافتراضية والمترجم الفوري (JIT & Virtual Machines): شيفرة بايت وتفسير متدرج وإزالة تحسين",
    titleEn:
      "JIT and virtual machines: bytecode, tiered interpretation, and deoptimization",
    summaryAr:
      "بين التفسير البطيء والترجمة المسبقة الكاملة يسكن عالم الآلات الافتراضية: شيفرة بايت (Bytecode) محمولة يفسرها محرك، ويراقب الأجزاء الساخنة فيترجمها فوريًا (JIT) بافتراضات تأملية (Speculative Assumptions) وحراس (Guards)، وإن بطل افتراض أزال التحسين (Deoptimization) عائدًا للتفسير بأمان. نفهم تدرج V8 وHotSpot، وملفات تعريف أنواع، ولماذا لغات ديناميكية سريعة رغم مرونتها.",
    summaryEn:
      "Between slow interpretation and full ahead-of-time compilation lives the virtual-machine world: portable bytecode an engine interprets, watching hot parts to JIT-compile them with speculative assumptions and guards; if an assumption breaks, it deoptimizes safely back to interpretation. We understand V8 and HotSpot tiering, type profiling, and why dynamic languages are fast despite their flexibility.",
    duration: "80 دقيقة",
    source: "https://v8.dev/docs",
    prerequisitesAr: [
      "الدرس السابق: الربط والتحميل.",
      "تمثيل وسيط ومفسر مقابل مترجم من الدرس الأول.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Linking and loading.",
      "IR and interpreter versus compiler from lesson one.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "تمييز شيفرة بايت مكدسية وسجلية ومقايضات حجم وسرعة تفسير.",
      "شرح تدرج محرك: تفسير ثم ترجمة أساسية ثم محسّنة بسخونة.",
      "تتبع افتراض تأملي وحارس وإزالة تحسين عند بطله.",
      "فهم ملف تعريف أنواع يغذي تضمينًا وفحصًا مخففًا.",
      "اختيار بين AOT وJIT بحسب بدء وأداء ذروة وذاكرة وبيئة.",
    ],
    objectivesEn: [
      "Distinguish stack and register bytecode and size versus interpretation-speed tradeoffs.",
      "Explain engine tiering: interpretation, baseline, then optimizing compilation by hotness.",
      "Trace a speculative assumption, guard, and deoptimization when it breaks.",
      "Understand type profiling feeding inlining and reduced checks.",
      "Choose AOT versus JIT by startup, peak performance, memory, and environment.",
    ],
    explanationAr: [
      "شيفرة البايت (Bytecode) تمثيل وسيط مضغوط لآلة افتراضية: تعليمات قصيرة بمعاملات صغيرة توزع محمولة وتتحقق قبل تنفيذ. مكدسية كما JVM وCPython عملياتها على مكدس قيم فشيفرتها أصغر وتفسيرها أبطأ خطوات، وسجلية كما Lua وDalvik معاملاتها سجلات افتراضية فتعليمات أقل وسرعة تفسير أعلى بحجم أكبر. المفسر حلقة ضخمة تقرأ تعليمة وتنفذها؛ سرعته تحدد بدء كل برنامج.",
      "التدرج (Tiering) اقتصاد زمن ترجمة: كل شيفرة تبدأ مفسرة أو مترجمة أساسية سريعة بلا تحسين عميق، وعدادات سخونة تراقب تكرار دوال وحلقات، فما يسخن يترجم بمحسّن كامل بملف تعريف واقعي، وما يبقى باردًا لا يكلف ترجمة أبدًا. برنامج قصير العمر لا يدفع تحسينًا لا يسترده، وخادم طويل يصل ذروة قريبة من مترجم مسبق.",
      "المحسّن الفوري يراهن بافتراضات تأملية مستندة لملف تعريف: هذا المتغير عدد دائمًا، هذه الدالة لا تُستبدل، هذا الصنف لا يُورث بعد. يزرع حراسًا (Guards) تفحص الافتراض رخيصًا، فإن بطل يومًا أزال التحسين (Deoptimization): أعاد بناء إطارات مفسر من حالة مترجمة وأكمل تنفيذًا صحيحًا أبطأ، وربما أعاد ترجمة بافتراضات أعم. السرعة بالرهان المحروس لا باليقين.",
      "ملف تعريف الأنواع (Type Profiling) يسجل أثناء التفسير أنواعًا فعلية ومواقع نداء وأصناف مستقبلات، فيغذي تضمينًا دقيقًا وفحوصًا مخففة وتخطيطات كائنات متوقعة. لهذا لغة ديناميكية مرنة قد تجري سريعًا: المحرك يتعلم برنامجك الفعلي لا كل البرامج الممكنة. ثمنه ذاكرة شيفرة مترجمة وملفات تعريف وزمن إحماء يجب قياسه في أحمال قصيرة.",
    ],
    explanationEn: [
      "Bytecode is a compact IR for a virtual machine: short instructions with small operands, distributed portably and verified before execution. Stack-based like JVM and CPython, its operations work on a value stack, so code is smaller and interpretation takes more steps; register-based like Lua and Dalvik, operands are virtual registers, so fewer instructions and faster interpretation at larger size. The interpreter is a huge loop reading and executing instructions; its speed determines every program's startup.",
      "Tiering is compile-time economics: all code starts interpreted or baseline-compiled quickly without deep optimization, hotness counters watch function and loop repetition, what heats up compiles with a full optimizer and real profile, and what stays cold never costs compilation. A short-lived program pays no optimization it cannot recoup; a long server reaches near ahead-of-time peak.",
      "The JIT optimizer bets on speculative assumptions grounded in profile: this variable is always a number, this function is never replaced, this class is not yet subclassed. It plants guards checking assumptions cheaply; if one breaks someday, it deoptimizes: rebuilding interpreter frames from compiled state and continuing correctly slower, perhaps recompiling with more general assumptions. Speed by guarded betting, not certainty.",
      "Type profiling records during interpretation actual types, call sites, and receiver classes, feeding precise inlining, reduced checks, and expected object layouts. That is why a flexible dynamic language can run fast: the engine learns your actual program, not all possible programs. Its cost is compiled-code and profile memory and warmup time to measure in short workloads.",
    ],
    sections: [
      {
        title: {
          ar: "مفسر شيفرة بايت مصغر",
          en: "A mini bytecode interpreter",
        },
        paragraphs: {
          ar: [
            "حلقة تفسير بمكدس قيم: تعليمات دفع وجمع وضرب وتخزين وتحميل وعودة. كل تعليمة خطوة حلقة وتبديل نوع؛ مترجم فوري يحوّل تسلسلًا ساخنًا منها لتعليمات معالج مباشرة بلا حلقة تفسير ولا فحوص متكررة.",
            "اكتب مفسرًا مصغرًا مرة وستفهم لماذا تعليمات بايت كثيرة صغيرة أبطأ من تعليمات معالج مدمجة، ولماذا يطارد المحرك السخونة لا كل شيفرة.",
          ],
          en: [
            "A stack interpreter loop: push, add, multiply, store, load, return instructions. Each instruction is a loop step and type switch; a JIT converts a hot sequence into direct processor instructions with no interpreter loop and no repeated checks.",
            "Write a mini interpreter once and you will understand why many small bytecode instructions are slower than fused processor instructions, and why engines chase hotness, not all code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Stack bytecode interpreter\ndef run(code):\n    stack, variables, pc = [], {}, 0\n    while pc < len(code):\n        op, *arg = code[pc]; pc += 1\n        if op == 'PUSH': stack.append(arg[0])\n        elif op == 'ADD': b, a = stack.pop(), stack.pop(); stack.append(a + b)\n        elif op == 'MUL': b, a = stack.pop(), stack.pop(); stack.append(a * b)\n        elif op == 'STORE': variables[arg[0]] = stack.pop()\n        elif op == 'LOAD': stack.append(variables[arg[0]])\n        elif op == 'RET': return stack.pop()\nprogram = [('PUSH',3),('PUSH',4),('ADD',),('STORE','x'),\n           ('LOAD','x'),('PUSH',2),('MUL',),('RET',)]\nprint(run(program))  # (3+4)*2 = 14",
          explanation: {
            ar: "مثال عملي على: مفسر شيفرة بايت مصغر.",
            en: "Worked example: A mini bytecode interpreter.",
          },
        },
        table: {
          title: {
            ar: "قرار: AOT أم JIT أم تفسير؟",
            en: "Decision: AOT, JIT, or interpretation?",
          },
          headers: {
            ar: ["الحمل", "الاختيار", "السبب"],
            en: ["Workload", "Choice", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "أداة سطر أوامر قصيرة",
                "AOT أو تفسير خفيف",
                "بدء فوري بلا إحماء",
              ],
              cellsEn: [
                "Short CLI tool",
                "AOT or light interpretation",
                "Instant start, no warmup",
              ],
            },
            {
              cellsAr: ["خادم طويل ساخن", "JIT متدرج", "ذروة أداء بملف واقعي"],
              cellsEn: [
                "Long hot server",
                "Tiered JIT",
                "Peak performance with real profile",
              ],
            },
            {
              cellsAr: [
                "جهاز مدمج محدود ذاكرة",
                "AOT مضغوط",
                "لا ذاكرة شيفرة مترجمة إضافية",
              ],
              cellsEn: [
                "Memory-limited embedded",
                "Compact AOT",
                "No extra compiled-code memory",
              ],
            },
            {
              cellsAr: [
                "توزيع محمول متعدد منصات",
                "شيفرة بايت + JIT",
                "ملف واحد وسرعة محلية",
              ],
              cellsEn: [
                "Portable multi-platform distribution",
                "Bytecode + JIT",
                "One file, local speed",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إحماء JIT يجب قياسه لا افتراضه",
            en: "Note: JIT warmup must be measured, not assumed",
          },
          body: {
            ar: "قياس أداء أول ثوانٍ يظلم JIT وقياس ذروة فقط يظلم بدءًا باردًا؛ قِس منحنى كاملًا بحملك الفعلي.",
            en: "Measuring first seconds wrongs JIT; measuring peak only wrongs cold start; measure the full curve with your actual workload.",
          },
        },
      },
      {
        title: {
          ar: "افتراض وحارس وإزالة تحسين",
          en: "Assumption, guard, deoptimization",
        },
        paragraphs: {
          ar: [
            "دالة تجمع وسيطين رأتهما أعدادًا آلاف مرة: محسّن يولّد جمع أعداد مباشرًا بحارس نوع رخيص أوله. يأتي نص يومًا فيفشل الحارس، فتُزال الترجمة ويعاد بناء إطار مفسر بمتغيراته ويكمل تنفيذًا عامًا صحيحًا. لا نتيجة خاطئة أبدًا؛ رهان خاسر يكلف سرعة لا صحة.",
            "إزالات تحسين متكررة في حلقة ساخنة كارثة أداء تشخص بأدوات محرك تظهر أسباب بطل افتراضات؛ تثبيت أنواع بيانات ساخنة علاجها العملي.",
          ],
          en: [
            "A function adding two arguments seen as numbers thousands of times: the optimizer generates direct numeric addition with a cheap type guard first. Text arrives someday, the guard fails, compilation is removed, an interpreter frame is rebuilt with its variables, and general correct execution continues. Never a wrong result; a losing bet costs speed, not correctness.",
            "Repeated deoptimizations in a hot loop are a performance disaster diagnosed by engine tools showing assumption-break reasons; stabilizing hot data types is the practical cure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Speculation with guard and deoptimization, simulated\ncompiled_for_int = True\ndef add(a, b):\n    global compiled_for_int\n    if compiled_for_int and isinstance(a, int) and isinstance(b, int):\n        return a + b          # fast path: guard passed\n    if compiled_for_int:\n        compiled_for_int = False\n        print('guard failed: deoptimizing to general path')\n    return a + b              # general correct path\nprint(add(2, 3), add(4, 5))\nprint(add('a', 'b'))\nprint(add(1, 2), '(now general path)')",
          explanation: {
            ar: "مثال عملي على: افتراض وحارس وإزالة تحسين.",
            en: "Worked example: Assumption, guard, deoptimization.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ثبّت أشكال بيانات ساخنة",
            en: "Tip: stabilize hot data shapes",
          },
          body: {
            ar: "كائنات بنفس الحقول والترتيب وأنواع مستقرة في حلقات ساخنة تمنح المحرك افتراضات تدوم.",
            en: "Objects with same fields, order, and stable types in hot loops give the engine lasting assumptions.",
          },
        },
      },
      {
        title: {
          ar: "ملف تعريف يغذي تضمينًا",
          en: "Profiling feeds inlining",
        },
        paragraphs: {
          ar: [
            "موقع نداء واجهة رأى صنف مستقبل واحدًا دائمًا: المحسّن يضمّن طريقته مباشرة بحارس صنف، ملغيًا بحثًا افتراضيًا ونداء. يظهر صنف ثانٍ فيتسع ملف التعريف لشكلين أو يعمم. تعددية الأشكال المقاسة تقرر استراتيجية نداء واقعية لا نظرية.",
            "لهذا أداء برنامج ديناميكي يعتمد بياناته الفعلية؛ قياس ببيانات غير ممثلة يضلل قرارات تحسين وتشغيل معًا.",
          ],
          en: [
            "An interface call site that always saw one receiver class: the optimizer inlines its method directly with a class guard, eliminating virtual lookup and call. A second class appears and the profile widens to two shapes or generalizes. Measured polymorphism decides realistic call strategy, not theory.",
            "That is why dynamic program performance depends on its actual data; measuring with unrepresentative data misleads optimization and operational decisions together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Call-site profile: monomorphic sites inline best\nprofile = {'draw()': {'Circle': 10000},\n           'render()': {'Circle': 5000, 'Square': 3000, 'Text': 2000}}\nfor site, receivers in profile.items():\n    kind = 'monomorphic: inline with guard' if len(receivers)==1 else 'polymorphic: dispatch table'\n    print(site, receivers, '->', kind)",
          explanation: {
            ar: "مثال عملي على: ملف تعريف يغذي تضمينًا.",
            en: "Worked example: Profiling feeds inlining.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قياس قبل إحماء يكذب",
            en: "Warning: measuring before warmup lies",
          },
          body: {
            ar: "أرقام أول تشغيلات تخلط تفسيرًا وترجمة وذروة؛ افصل مراحل قياسك واذكرها صراحة.",
            en: "First-run numbers mix interpretation, compilation, and peak; separate your measurement phases and state them explicitly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "افتراض ذروة JIT من أول تشغيل",
          en: "Assuming JIT peak from first run",
        },
        body: {
          ar: "إحماء وملف تعريف يحتاجان زمنًا؛ أحمال قصيرة قد لا تصل ذروة أبدًا.",
          en: "Warmup and profiling need time; short workloads may never reach peak.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أشكال بيانات متقلبة في حلقة ساخنة",
          en: "Unstable data shapes in a hot loop",
        },
        body: {
          ar: "أنواع وحقول متغيرة تبطل افتراضات وتكرر إزالة تحسين؛ ثبّت الشكل.",
          en: "Changing types and fields break assumptions and repeat deoptimization; stabilize shape.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مقارنة AOT وJIT بلا منحنى زمني",
          en: "Comparing AOT and JIT without a time curve",
        },
        body: {
          ar: "بدء وذروة وذاكرة مقايضات زمنية؛ رقم واحد يخفي الحقيقة كلها.",
          en: "Startup, peak, and memory are time tradeoffs; one number hides the whole truth.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وسّع المفسر المصغر",
          en: "Extend the mini interpreter",
        },
        prompt: {
          ar: "أضف للمفسر المصغر قفزًا شرطيًا وحلقة تجمع 1 إلى 10، وعدّ تعليمات منفذة وقارن بعدد تعليمات معالج مكافئة تقديريًا.",
          en: "Add conditional jump and a loop summing 1 to 10 to the mini interpreter; count executed instructions and compare with estimated equivalent processor instructions.",
        },
        requirements: {
          ar: [
            "برنامج بايت يعمل ونتيجة صحيحة.",
            "عدّ تعليمات مفسر مقابل تقدير مترجم.",
          ],
          en: [
            "Working bytecode program with correct result.",
            "Interpreter instruction count versus compiled estimate.",
          ],
        },
        hint: {
          ar: "عداد حلقة ومجموع في متغيرات وقفز رجعي بشرط أقل من حد.",
          en: "Loop counter and sum in variables with a conditional back jump.",
        },
        solution: {
          language: "python",
          code: "total = 0; i = 1; executed = 0\nwhile i <= 10:\n    total += i; i += 1; executed += 6  # load,add,store,load,inc,jump\nprint('sum', total, 'bytecode steps ~', executed)\nprint('compiled loop body: ~4 processor instructions per iteration')",
          explanation: {
            ar: "خطوات تفسير كثيرة لكل تكرار هي ما يلغيه JIT ساخن.",
            en: "Many interpretation steps per iteration are what a hot JIT eliminates.",
          },
        },
      },
      {
        title: {
          ar: "اختر استراتيجية تنفيذ",
          en: "Choose an execution strategy",
        },
        prompt: {
          ar: "اختر AOT أو JIT أو تفسيرًا لأداة سطر أوامر تُشغّل آلاف مرة قصيرًا، وخادم ويب طويل، وتطبيق هاتف بدء سريع وذاكرة محدودة. علل ببدء وذروة وذاكرة.",
          en: "Choose AOT, JIT, or interpretation for a CLI tool run thousands of times briefly, a long web server, and a phone app needing fast start and limited memory. Justify by startup, peak, and memory.",
        },
        requirements: {
          ar: [
            "قرار لكل سيناريو بمعايير ثلاثة.",
            "شرط يقلب قرارًا واحدًا على الأقل.",
          ],
          en: [
            "Decision per scenario by three criteria.",
            "A condition flipping at least one decision.",
          ],
        },
        hint: {
          ar: "عمر العملية يقرر هل يُسترد ثمن إحماء وترجمة.",
          en: "Process lifetime decides whether warmup and compilation costs are recouped.",
        },
        solution: {
          language: "python",
          code: "choices = {\n 'short CLI x1000': 'AOT: instant start, no warmup repaid',\n 'long web server': 'tiered JIT: peak with real profile',\n 'phone app': 'AOT + profile-guided: fast start, bounded memory',\n}\nfor k,v in choices.items(): print(k,'->',v)",
          explanation: {
            ar: "عمر عملية وذاكرة وبدء تحكم الاختيار لا ذوق لغة.",
            en: "Process lifetime, memory, and startup govern choice, not language taste.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شيفرة بايت محمولة قابلة تحقق، مكدسية أصغر وسجلية أسرع تفسيرًا.",
      "تدرج محرك يترجم ساخنًا فقط باقتصاد زمن ترجمة.",
      "افتراضات تأملية بحراس وإزالة تحسين آمنة سرعة بلا مخاطرة صحة.",
      "ملف تعريف أنواع واقعي يغذي تضمينًا وفحوصًا مخففة.",
      "AOT وJIT مقايضة بدء وذروة وذاكرة بحسب عمر عملية.",
    ],
    takeawaysEn: [
      "Bytecode is portable and verifiable; stack form smaller, register form faster to interpret.",
      "Engine tiering compiles only hot code by compile-time economics.",
      "Speculative assumptions with guards and safe deoptimization give speed without correctness risk.",
      "Real type profiling feeds inlining and reduced checks.",
      "AOT versus JIT trades startup, peak, and memory by process lifetime.",
    ],
    glossary: [
      {
        term: "شيفرة البايت (Bytecode)",
        definition: {
          ar: "تعليمات آلة افتراضية مضغوطة محمولة.",
          en: "Compact portable virtual-machine instructions.",
        },
      },
      {
        term: "المترجم الفوري (JIT)",
        definition: {
          ar: "ترجمة أجزاء ساخنة لشيفرة آلة أثناء تشغيل.",
          en: "Compiling hot parts to machine code during execution.",
        },
      },
      {
        term: "التدرج (Tiering)",
        definition: {
          ar: "مستويات تفسير وترجمة بحسب سخونة شيفرة.",
          en: "Interpretation and compilation levels by code hotness.",
        },
      },
      {
        term: "الحارس (Guard)",
        definition: {
          ar: "فحص رخيص لافتراض تأملي قبل مسار سريع.",
          en: "A cheap check of a speculative assumption before a fast path.",
        },
      },
      {
        term: "إزالة التحسين (Deoptimization)",
        definition: {
          ar: "عودة آمنة من مترجم لمفسر عند بطل افتراض.",
          en: "Safe return from compiled to interpreted when an assumption breaks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Engine tiers\ntiers = [('interpreter','all code, instant start'),\n         ('baseline JIT','warm code, fast compile'),\n         ('optimizing JIT','hot code, profile-guided')]\nfor name, role in tiers: print(f'{name:16s} {role}')",
    quiz: [
      {
        questionAr: "محرك يبدأ مفسرًا ويترجم ساخنًا فقط لأن:",
        questionEn:
          "An engine starts interpreting and compiles only hot code because:",
        optionsAr: [
          "التفسير أسرع ذروة",
          "الترجمة ممنوعة",
          "شيفرة بايت بلا أنواع",
          "اقتصاد زمن ترجمة: بارد لا يسترد كلفة تحسين",
        ],
        optionsEn: [
          "Interpretation has higher peak",
          "Compilation is forbidden",
          "Bytecode has no types",
          "Compile-time economics: cold code never recoups optimization cost",
        ],
        answer: 3,
        explanationAr: "تدرج يوازن بدءًا وذروة بقياس سخونة.",
        explanationEn: "Tiering balances startup and peak by measured hotness.",
      },
      {
        questionAr: "حارس افتراض نوع يفشل وقت تشغيل. النتيجة الصحيحة:",
        questionEn:
          "A type-assumption guard fails at runtime. The correct result:",
        optionsAr: [
          "إزالة تحسين وعودة آمنة لمسار عام صحيح",
          "نتيجة خاطئة صامتة",
          "انهيار حتمي",
          "تجاهل فحص",
        ],
        optionsEn: [
          "Deoptimization and safe return to a general correct path",
          "Silent wrong result",
          "Certain crash",
          "Ignoring the check",
        ],
        answer: 0,
        explanationAr: "رهان خاسر يكلف سرعة لا صحة.",
        explanationEn: "A losing bet costs speed, not correctness.",
      },
      {
        questionAr: "موقع نداء رأى صنف مستقبل واحدًا دائمًا يمكّن:",
        questionEn: "A call site always seeing one receiver class enables:",
        optionsAr: [
          "حذف دالة",
          "تضمينًا مباشرًا بحارس صنف",
          "تغيير أنواع",
          "إلغاء ذاكرة",
        ],
        optionsEn: [
          "Deleting the function",
          "Direct inlining with a class guard",
          "Changing types",
          "Eliminating memory",
        ],
        answer: 1,
        explanationAr: "أحادية شكل مقاسة تلغي بحثًا افتراضيًا.",
        explanationEn: "Measured monomorphism eliminates virtual lookup.",
      },
      {
        questionAr: "أداة قصيرة تُشغّل آلاف مرة يناسبها غالبًا:",
        questionEn: "A short tool run thousands of times usually fits:",
        optionsAr: [
          "JIT ذروة فقط",
          "تفسير بطيء دائمًا",
          "AOT ببدء فوري بلا إحماء",
          "ترجمة متكررة كل مرة",
        ],
        optionsEn: [
          "Peak-only JIT",
          "Always slow interpretation",
          "AOT with instant start and no warmup",
          "Recompiling every time",
        ],
        answer: 2,
        explanationAr: "عمر قصير لا يسترد ثمن إحماء.",
        explanationEn: "Short lifetime never recoups warmup cost.",
      },
    ],
  },
  {
    slug: "garbage-collection-runtime-memory",
    titleAr:
      "جمع القمامة (Garbage Collection): وسم وكنس (Mark-Sweep) وأجيال (Generational) وعدّ مراجع",
    titleEn:
      "Garbage collection: mark-sweep, generational collection, and reference counting",
    summaryAr:
      "ذاكرة الكوْم تحتاج إدارة: جمع القمامة (Garbage Collection) يستعيد كائنات لا يمكن الوصول إليها من جذور حية. نتعلم وسم وكنس (Mark-Sweep)، ونسخ ونصف مساحة (Copying)، وأجيالًا (Generational) تستغل موت أغلب الكائنات صغيرة، وعدّ مراجع (Reference Counting) بدورات تحتاج كشفًا، وحواجز كتابة (Write Barriers) وجمعًا متزامنًا يقلل توقفات. نفهم مقايضات زمن توقف وإنتاجية وذاكرة في بيئات تشغيل حقيقية.",
    summaryEn:
      "Heap memory needs management: garbage collection reclaims objects unreachable from live roots. We learn mark-sweep, copying with semispaces, generational collection exploiting most objects dying young, reference counting with cycles needing detection, write barriers, and concurrent collection reducing pauses. We understand pause-time, throughput, and memory tradeoffs in real runtimes.",
    duration: "80 دقيقة",
    source: "https://go.dev/doc/gc-guide",
    prerequisitesAr: [
      "الدرس السابق: الآلات الافتراضية والمترجم الفوري.",
      "كوْم وهروب وإغلاقات من درس بيئة التشغيل.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: JIT and virtual machines.",
      "Heap, escape, and closures from the runtime lesson.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "تتبع وسم من جذور عبر رسم كائنات وكنس غير الموسوم.",
      "شرح فرضية الأجيال وجمع صغير متكرر وكبير نادر.",
      "مقارنة عدّ مراجع بجمع تتبعي في دورات وتوقفات وحتمية تحرير.",
      "فهم حاجز كتابة يحفظ صحة جمع أجيال ومتزامن.",
      "ضبط جامع قمامة بمعايير توقف وإنتاجية وذاكرة لحمل واقعي.",
    ],
    objectivesEn: [
      "Trace marking from roots through an object graph and sweeping the unmarked.",
      "Explain the generational hypothesis, frequent minor and rare major collection.",
      "Compare reference counting with tracing collection on cycles, pauses, and deterministic freeing.",
      "Understand a write barrier preserving generational and concurrent collection correctness.",
      "Tune a garbage collector by pause, throughput, and memory for a real workload.",
    ],
    explanationAr: [
      "تعريف القمامة وصولي لا استعمالي: كائن لا يمكن الوصول إليه من جذور (Roots) حية كمتغيرات مكدس وعامة وسجلات عبر مراجع، ولو كان سليم البنية. وسم وكنس (Mark-Sweep) يمشي من الجذور موسّمًا كل ما يصل إليه، ثم يكنس غير الموسوم لقائمة حرة. كلفته متناسبة مع كوْم حي وميت معًا، وتجزئة ذاكرة حرة مشكلته الكلاسيكية.",
      "فرضية الأجيال (Generational Hypothesis) ملاحظة تجريبية: أغلب الكائنات تموت صغيرة جدًا. جامع أجيال يخصص في جيل صغير يُجمع كثيرًا بنسخ ناجين قلائل لجيل كبير يُجمع نادرًا. نسخ الناجين يضغطهم بلا تجزئة ويكلف بقدر الحي لا الميت، فيصبح تخصيص قصير العمر شبه مجاني. حواجز كتابة تسجل مراجع من كبير لصغير حتى لا يفوت جمع صغير جذورًا مخفية.",
      "عدّ المراجع (Reference Counting) يحرر كائنًا فور وصول عدده صفرًا: تحرير حتمي فوري بلا توقفات جمع كبرى، وثمنه تحديث عداد عند كل نسخ مرجع ودورات مراجع لا تصل صفرًا أبدًا تحتاج كاشف دورات دوريًا كما في Python. ملكية Rust وARC في Swift عدّ مراجع بانضباط مترجم يقلل تحديثات زائدة.",
      "توقفات الجمع (Pauses) عدو زمن الاستجابة: جامع متزامن (Concurrent) يعمل أغلب عمله بجانب البرنامج بحواجز تحفظ صحة وسم أثناء تعديل مراجع، مقايضًا إنتاجية إجمالية بتوقفات قصيرة. ضبط جامع توازن ثلاثة: توقف أقصى، إنتاجية، وبصمة ذاكرة؛ تحسين اثنين يضغط الثالث. قياس حمل واقعي يحكم لا أرقام تسويقية.",
    ],
    explanationEn: [
      "Garbage is defined by reachability, not use: an object unreachable from live roots like stack variables, globals, and registers through references, however well-formed. Mark-sweep walks from roots marking everything reached, then sweeps the unmarked to a free list. Its cost is proportional to live plus dead heap together, and free-memory fragmentation is its classic problem.",
      "The generational hypothesis is an empirical observation: most objects die very young. A generational collector allocates in a young generation collected often by copying few survivors to an old generation collected rarely. Copying survivors compacts them without fragmentation and costs by live, not dead, amount, making short-lived allocation nearly free. Write barriers record old-to-young references so a minor collection misses no hidden roots.",
      "Reference counting frees an object the moment its count reaches zero: deterministic immediate freeing with no major collection pauses, at the cost of counter updates on every reference copy and reference cycles never reaching zero, needing a periodic cycle detector as in Python. Rust ownership and Swift ARC are reference counting with compiler discipline reducing redundant updates.",
      "Collection pauses are latency's enemy: a concurrent collector does most work beside the program with barriers preserving marking correctness while references mutate, trading total throughput for short pauses. Collector tuning balances three: maximum pause, throughput, and memory footprint; improving two pressures the third. Real workload measurement governs, not marketing numbers.",
    ],
    sections: [
      {
        title: {
          ar: "وسم من جذور وكنس ميت",
          en: "Mark from roots, sweep the dead",
        },
        paragraphs: {
          ar: [
            "رسم كائنات بعضها متصل بجذور مكدس وعامة وبعضها جزيرة دورة منقطعة: الوسم يصل المتصل فقط، والكنس يستعيد الجزيرة كلها رغم دورتها الداخلية. هذه قوة التتبع على عدّ مراجع: دورة منقطعة قمامة كاملة عنده وعالقة عند العداد.",
            "دقة الوسم محافظة أحيانًا: قيمة عددية تشبه مؤشرًا في جامع محافظ قد تبقي كائنًا ميتًا حيًا خطأً آمنًا لا فسادًا.",
          ],
          en: [
            "An object graph partly connected to stack and global roots and partly a disconnected cycle island: marking reaches only the connected; sweeping reclaims the whole island despite its internal cycle. This is tracing's power over reference counting: a disconnected cycle is complete garbage to it, stuck to the counter.",
            "Marking precision is sometimes conservative: a numeric value resembling a pointer in a conservative collector may keep a dead object alive, a safe error, not corruption.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Mark-sweep on a tiny object graph\ngraph = {'root': ['a','b'], 'a': ['c'], 'b': [], 'c': [],\n         'x': ['y'], 'y': ['x']}  # x<->y disconnected cycle\nmarked, stack = set(), ['root']\nwhile stack:\n    node = stack.pop()\n    if node in marked: continue\n    marked.add(node); stack += graph[node]\nall_objects = set(graph) - {'root'}\nprint('marked live:', sorted(marked - {'root'}))\nprint('swept garbage:', sorted(all_objects - marked))",
          explanation: {
            ar: "مثال عملي على: وسم من جذور وكنس ميت.",
            en: "Worked example: Mark from roots, sweep the dead.",
          },
        },
        table: {
          title: {
            ar: "قرار: أسلوب إدارة ذاكرة؟",
            en: "Decision: memory management style?",
          },
          headers: {
            ar: ["الأسلوب", "يكسب", "يدفع"],
            en: ["Style", "Gains", "Pays"],
          },
          rows: [
            {
              cellsAr: [
                "جمع تتبعي أجيال",
                "تخصيص رخيص ودورات محلولة",
                "توقفات وضبط معقد",
              ],
              cellsEn: [
                "Generational tracing",
                "Cheap allocation, cycles solved",
                "Pauses, complex tuning",
              ],
            },
            {
              cellsAr: ["عدّ مراجع", "تحرير حتمي فوري", "دورات وتحديث عدادات"],
              cellsEn: [
                "Reference counting",
                "Deterministic immediate freeing",
                "Cycles, counter updates",
              ],
            },
            {
              cellsAr: [
                "ملكية وعمر Rust",
                "لا جامع ولا توقفات",
                "انضباط مبرمج أشد",
              ],
              cellsEn: [
                "Rust ownership/lifetimes",
                "No collector, no pauses",
                "Stricter programmer discipline",
              ],
            },
            {
              cellsAr: [
                "تحرير يدوي C",
                "تحكم كامل وتوقيت دقيق",
                "تسريب واستعمال بعد تحرير",
              ],
              cellsEn: [
                "Manual C freeing",
                "Full control, precise timing",
                "Leaks, use-after-free",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قمامة تعريف وصول لا نية مبرمج",
            en: "Note: garbage is reachability, not programmer intent",
          },
          body: {
            ar: "كائن منقطع الجذور قمامة ولو نويت استعماله لاحقًا بلا مرجع؛ وكائن متصل حي ولو نسيته تمامًا.",
            en: "A root-disconnected object is garbage even if you meant to use it later without a reference; a connected object is live even if wholly forgotten.",
          },
        },
      },
      {
        title: {
          ar: "أجيال وحواجز كتابة",
          en: "Generations and write barriers",
        },
        paragraphs: {
          ar: [
            "جيل صغير يمتلئ بسرعة ويُجمع بنسخ ناجين قلائل مضغوطين؛ ناجون متكررون يرقّون لجيل كبير نادر الجمع. مرجع من كائن كبير لصغير جديد يجب أن يسجله حاجز كتابة في مجموعة متذكرة، وإلا جمع صغير يظن الصغير ميتًا وهو حي عبر الكبير. الحاجز تعليمات إضافية عند كل كتابة مرجع ثمن صحة الأجيال.",
            "تخصيص بمؤشر متقدم في جيل صغير رخيص كتحريك مؤشر؛ لهذا لغات جامع قمامة تخصص كائنات قصيرة بلا خوف تقريبًا.",
          ],
          en: [
            "A young generation fills fast and collects by copying few compacted survivors; repeated survivors promote to a rarely collected old generation. A reference from an old object to a new young one must be recorded by a write barrier in a remembered set, else a minor collection thinks the young object dead while live through the old. The barrier is extra instructions on every reference write, the price of generational correctness.",
            "Bump-pointer allocation in a young generation is cheap as moving a pointer; that is why garbage-collected languages allocate short-lived objects almost fearlessly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Generational intuition: most die young\nallocated = 100000\nsurvivors = 800   # still reachable at minor collection\nprint(f'allocated {allocated}, survivors copied {survivors}')\nprint(f'collection cost ~ survivors, not allocated: {survivors/allocated:.1%}')\nprint('dead young objects cost almost nothing to reclaim')",
          explanation: {
            ar: "مثال عملي على: أجيال وحواجز كتابة.",
            en: "Worked example: Generations and write barriers.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كائنات قصيرة العمر صديقة جامع",
            en: "Tip: short-lived objects are collector-friendly",
          },
          body: {
            ar: "لا تخف تخصيص مؤقتات صغيرة في لغات أجيال؛ خف كائنات طويلة ضخمة ومراجع عالمية متنامية.",
            en: "Do not fear small temporary allocation in generational languages; fear huge long-lived objects and growing global references.",
          },
        },
      },
      {
        title: {
          ar: "توقفات وإنتاجية وذاكرة: مثلث ضبط",
          en: "Pause, throughput, memory: the tuning triangle",
        },
        paragraphs: {
          ar: [
            "كوْم أكبر يجمع أندر فيحسن إنتاجية ويطيل توقفًا محتملًا وبصمة؛ كوْم أصغر يجمع أكثر بتوقفات أقصر وإنتاجية أقل. جامع متزامن يقصّر توقفًا بعمل موازٍ يستهلك معالجًا من البرنامج. لا ضبط أمثل بلا هدف خدمة معلن: زمن استجابة ذيلي أم إنتاجية إجمالية أم ذاكرة حاوية محدودة.",
            "تسريب في لغة جامع قمامة مرجع حي منسي في ذاكرة تخزين أو مستمع حدث لا يُلغى؛ أدوات لقطات كوْم تقارن نمو أصناف عبر زمن.",
          ],
          en: [
            "A larger heap collects rarer, improving throughput and lengthening possible pause and footprint; a smaller heap collects more with shorter pauses and lower throughput. A concurrent collector shortens pauses with parallel work consuming processor from the program. No optimal tuning without a declared service goal: tail latency, total throughput, or bounded container memory.",
            "A leak in a garbage-collected language is a forgotten live reference in a cache or unremoved event listener; heap snapshot tools compare class growth over time.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Tuning triangle: pick two, pressure the third\nfor heap_mb in [256, 1024, 4096]:\n    collections = max(1, 4096 // heap_mb)\n    print(f'heap {heap_mb:5d}MB -> ~{collections} collections per unit work, '\n          f'pause and footprint grow with heap')",
          explanation: {
            ar: "مثال عملي على: توقفات وإنتاجية وذاكرة: مثلث ضبط.",
            en: "Worked example: Pause, throughput, memory: the tuning triangle.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: استدعاء جمع قسري متكرر يضر",
            en: "Warning: forcing collection repeatedly harms",
          },
          body: {
            ar: "طلب جمع صريح في حلقة يلغي اقتصاد أجيال ويصنع توقفات بلا فائدة؛ دع الجامع يجدول بعتباته.",
            en: "Explicit collection requests in a loop destroy generational economics and create useless pauses; let the collector schedule by its thresholds.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اعتبار دورة مراجع حية دائمًا",
          en: "Treating a reference cycle as always live",
        },
        body: {
          ar: "دورة منقطعة جذور قمامة عند تتبع وعالقة عند عدّ بلا كاشف دورات.",
          en: "A root-disconnected cycle is garbage to tracing and stuck to counting without a cycle detector.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ذاكرة تخزين عالمية بلا حد في لغة جامع",
          en: "Unbounded global cache in a collected language",
        },
        body: {
          ar: "مراجع حية منسية تسريب كامل رغم جامع؛ حدّد حجمًا وسياسة إخلاء.",
          en: "Forgotten live references are a full leak despite a collector; bound size and eviction policy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ضبط جامع بلا هدف خدمة مقاس",
          en: "Tuning a collector without a measured service goal",
        },
        body: {
          ar: "توقف وإنتاجية وذاكرة مثلث؛ بلا أولوية معلنة كل ضبط عشوائي.",
          en: "Pause, throughput, memory form a triangle; without declared priority all tuning is random.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وسّم رسمًا مع دورات",
          en: "Mark a graph with cycles",
        },
        prompt: {
          ar: "رسم: جذر يشير a، وa يشير b وc، وb يشير a، وd وe يشير كل منهما للآخر بلا جذر، وf وحيد بلا مرجع. حدد حيًا وقمامة بوسم وكنس وبعدّ مراجع.",
          en: "Graph: root points to a; a to b and c; b to a; d and e point to each other with no root; f alone unreferenced. Determine live and garbage by mark-sweep and by reference counting.",
        },
        requirements: {
          ar: [
            "مجموعتا حي وقمامة عند تتبع.",
            "ما يعلقه عدّ مراجع بلا كاشف دورات؟",
          ],
          en: [
            "Live and garbage sets under tracing.",
            "What does reference counting strand without a cycle detector?",
          ],
        },
        hint: {
          ar: "دورة متصلة بجذر حية، ودورة منقطعة قمامة عند تتبع.",
          en: "A root-connected cycle is live; a disconnected cycle is garbage to tracing.",
        },
        solution: {
          language: "python",
          code: "print('tracing live: a,b,c   garbage: d,e,f')\nprint('refcount frees f only; d,e cycle stranded without detector')",
          explanation: {
            ar: "الوصول من جذور يحسم لا وجود مراجع داخلية.",
            en: "Root reachability decides, not internal references existing.",
          },
        },
      },
      {
        title: {
          ar: "اضبط جامعًا لخدمة",
          en: "Tune a collector for a service",
        },
        prompt: {
          ar: "خدمة واجهة برمجية بزمن استجابة ذيلي صارم وذاكرة حاوية محدودة مقابل معالجة دفعات إنتاجية قصوى. اقترح ضبط جامع لكل منهما بمقايضات معللة.",
          en: "An API service with strict tail latency and bounded container memory versus maximum-throughput batch processing. Propose collector tuning for each with justified tradeoffs.",
        },
        requirements: {
          ar: ["أولوية مثلث معلنة لكل سيناريو.", "مؤشر قياس يثبت نجاح ضبط."],
          en: [
            "Declared triangle priority per scenario.",
            "A measurement metric proving tuning success.",
          ],
        },
        hint: {
          ar: "ذيلي صارم يعني جامع متزامن وكوْم محسوب؛ دفعات تعني كوْم كبير وإنتاجية.",
          en: "Strict tail means concurrent collector and sized heap; batch means large heap and throughput.",
        },
        solution: {
          language: "python",
          code: "print('API: concurrent collector, bounded heap, watch p99 pause')\nprint('batch: large heap, throughput collector, watch total time')",
          explanation: {
            ar: "هدف خدمة يختار ركن مثلث يضحى به.",
            en: "Service goal chooses which triangle corner to sacrifice.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قمامة انقطاع وصول من جذور، ووسم وكنس يستعيد حتى دورات منقطعة.",
      "أجيال تستغل موت أغلب كائنات صغيرة بنسخ ناجين قلائل.",
      "عدّ مراجع تحرير حتمي فوري ودورات تحتاج كاشفًا.",
      "حواجز كتابة تحفظ صحة أجيال وجمع متزامن.",
      "توقف وإنتاجية وذاكرة مثلث ضبط بهدف خدمة مقاس.",
    ],
    takeawaysEn: [
      "Garbage is root unreachability; mark-sweep reclaims even disconnected cycles.",
      "Generations exploit most objects dying young by copying few survivors.",
      "Reference counting frees deterministically and immediately; cycles need a detector.",
      "Write barriers preserve generational and concurrent collection correctness.",
      "Pause, throughput, and memory form a tuning triangle by measured service goal.",
    ],
    glossary: [
      {
        term: "جمع القمامة (Garbage Collection)",
        definition: {
          ar: "استعادة كائنات منقطعة الوصول من جذور حية.",
          en: "Reclaiming objects unreachable from live roots.",
        },
      },
      {
        term: "الجذور (Roots)",
        definition: {
          ar: "متغيرات مكدس وعامة وسجلات تبدأ منها الحياة.",
          en: "Stack variables, globals, and registers where liveness starts.",
        },
      },
      {
        term: "الجيل (Generation)",
        definition: {
          ar: "طبقة عمر كائنات تجمع بتكرار يناسب موتها.",
          en: "An object-age tier collected at frequency fitting its mortality.",
        },
      },
      {
        term: "حاجز الكتابة (Write Barrier)",
        definition: {
          ar: "تعليمات تسجل كتابة مرجع لصحة جمع.",
          en: "Instructions recording a reference write for collection correctness.",
        },
      },
      {
        term: "التوقف (Pause)",
        definition: {
          ar: "زمن إيقاف برنامج لعمل جامع قمامة.",
          en: "Time a program stops for collector work.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Memory management menu\nstyles = [\n ('generational tracing', 'cheap alloc, cycles solved, pauses'),\n ('reference counting', 'deterministic free, cycles strand'),\n ('ownership', 'no collector, strict discipline'),\n ('manual', 'full control, leak and dangling risk'),\n]\nfor name, trade in styles: print(f'{name:24s} {trade}')",
    quiz: [
      {
        questionAr: "دورة كائنات منقطعة عن كل جذور عند جامع تتبعي:",
        questionEn:
          "An object cycle disconnected from all roots under a tracing collector is:",
        optionsAr: [
          "قمامة كاملة تُستعاد",
          "حية أبدًا",
          "خطأ ترجمة",
          "مسرّبة حتمًا",
        ],
        optionsEn: [
          "Complete garbage, reclaimed",
          "Live forever",
          "A compile error",
          "Necessarily leaked",
        ],
        answer: 0,
        explanationAr: "الوصول من جذور لا مراجع داخلية يحسم.",
        explanationEn: "Root reachability, not internal references, decides.",
      },
      {
        questionAr: "جمع جيل صغير رخيص لأن:",
        questionEn: "Young-generation collection is cheap because:",
        optionsAr: [
          "لا كائنات فيه",
          "أغلب كائناته ميتة ونسخ ناجين قلائل فقط يكلف",
          "الذاكرة لا نهائية",
          "لا جذور له",
        ],
        optionsEn: [
          "It has no objects",
          "Most of its objects are dead; copying few survivors is the cost",
          "Memory is infinite",
          "It has no roots",
        ],
        answer: 1,
        explanationAr: "كلفة نسخ بقدر حي لا ميت.",
        explanationEn: "Copying cost follows live, not dead, amount.",
      },
      {
        questionAr: "حاجز كتابة في جامع أجيال يسجل:",
        questionEn: "A write barrier in a generational collector records:",
        optionsAr: [
          "كل قراءة ذاكرة",
          "أسماء متغيرات",
          "مراجع من كائنات كبيرة لصغيرة حتى لا يفوت جمع صغير جذورًا",
          "زمن تنفيذ",
        ],
        optionsEn: [
          "Every memory read",
          "Variable names",
          "Old-to-young references so minor collection misses no roots",
          "Execution time",
        ],
        answer: 2,
        explanationAr: "مجموعة متذكرة جذور إضافية لجمع صغير.",
        explanationEn: "A remembered set is extra roots for minor collection.",
      },
      {
        questionAr: "تسريب في لغة جامع قمامة غالبًا:",
        questionEn: "A leak in a garbage-collected language is usually:",
        optionsAr: [
          "غياب جامع",
          "دورة منقطعة",
          "كائن صغير قصير",
          "مرجع حي منسي في تخزين أو مستمع بلا إلغاء",
        ],
        optionsEn: [
          "Absence of a collector",
          "A disconnected cycle",
          "A short-lived small object",
          "A forgotten live reference in a cache or unremoved listener",
        ],
        answer: 3,
        explanationAr: "حي بالوصول ولو منسي بالنية.",
        explanationEn: "Live by reachability even if forgotten by intent.",
      },
    ],
  },
  {
    slug: "diagnostics-language-servers-incremental",
    titleAr:
      "التشخيصات وخوادم اللغة (Diagnostics & Language Servers): رسائل خطأ ممتازة وتحليل تزايدي",
    titleEn:
      "Diagnostics and language servers: excellent error messages and incremental analysis",
    summaryAr:
      "المترجم واجهة مستخدم: تشخيصات (Diagnostics) بمواضع دقيقة واقتراحات إصلاح تصنع تجربة لغة، وخوادم لغة (Language Servers) ببروتوكول LSP تقدم إكمالًا وانتقالًا لتعريف وإعادة تسمية داخل محررات، وتحليل تزايدي (Incremental Analysis) يعيد حساب المتغير فقط عند كل ضغطة مفتاح. نفهم بنية تشخيص جيد، واستعادة أخطاء متعددة، واستعلامات طلب عند الحاجة كما في rust-analyzer وTypeScript.",
    summaryEn:
      "The compiler is a user interface: diagnostics with precise positions and fix suggestions make a language experience, language servers over LSP provide completion, go-to-definition, and rename inside editors, and incremental analysis recomputes only what changed at each keystroke. We understand good diagnostic structure, multi-error recovery, and demand-driven queries as in rust-analyzer and TypeScript.",
    duration: "75 دقيقة",
    source: "https://microsoft.github.io/language-server-protocol/",
    prerequisitesAr: [
      "الدرس السابق: جمع القمامة.",
      "مراحل واجهة أمامية ورموز بمواضع وشجرة مزينة بروابط أسماء.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Garbage collection.",
      "Front-end stages, positioned tokens, and a name-linked decorated tree.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "تشريح تشخيص ممتاز: موضع وسبب وسياق واقتراح إصلاح.",
      "استعادة بعد أخطاء متعددة بلا أخطاء وهمية متسلسلة.",
      "شرح بروتوكول LSP وخدمات إكمال وتعريف وإعادة تسمية.",
      "تصميم تحليل تزايدي باستعلامات تعتمد على مدخلات متغيرة فقط.",
      "قياس زمن استجابة محرر وموازنة دقة تحليل وسرعته.",
    ],
    objectivesEn: [
      "Dissect an excellent diagnostic: position, cause, context, and fix suggestion.",
      "Recover after multiple errors without cascading phantom errors.",
      "Explain the LSP protocol and completion, definition, and rename services.",
      "Design incremental analysis with queries depending only on changed inputs.",
      "Measure editor responsiveness and balance analysis accuracy and speed.",
    ],
    explanationAr: [
      "تشخيص ممتاز أربع طبقات: موضع دقيق بسطر وعمود وتسطير مدى، رسالة بلغة المستخدم تسمي المتوقع والموجود، سياق يشرح لماذا هذا خطأ بقاعدة لغة، واقتراح إصلاح قابل تطبيق آلي أحيانًا. Rust وElm وTypeScript رفعت سقف التوقع: خطأ يعلّم لا يعاقب. تشخيص غامض بلا موضع يكلف ساعات بحث، وهو دين تجربة مستخدم لا تفصيل تجميلي.",
      "استعادة أخطاء متعددة توازن: بلّغ عن كل خطأ مستقل في جولة واحدة، واكتم ظلال خطأ أول تسبب بأخطاء وهمية لاحقة. نقاط مزامنة عند حدود جمل ودوال، ونوع خطأ خاص ينتشر صامتًا بلا تشخيصات متسلسلة، وحد أقصى معقول لعدد تشخيصات. محرر يعرض خطأ واحدًا في كل حفظ تجربة بائسة مقارنة بقائمة كاملة دقيقة.",
      "بروتوكول LSP يفصل محررًا عن ذكاء لغة: محرر يرسل فتح ملف وتعديلات وطلبات إكمال وتعريف ومراجع وإعادة تسمية، وخادم لغة يحلل مشروعًا ويرد بمواضع ونتائج. خادم واحد يخدم محررات كثيرة، ومحرر واحد يخدم لغات كثيرة بخوادمها. إعادة تسمية آمنة تعتمد روابط أسماء دلالية لا بحث نصي أعمى.",
      "تحليل تزايدي (Incremental) يعيد حساب ما تغير فقط: استعلامات طلب عند الحاجة (Demand-Driven Queries) كتحليل ملف ونوع دالة وتوقيعها، كل استعلام يسجل مدخلاته، وتعديل يعيد فقط استعلامات تأثرت مدخلاتها فعلًا. rust-analyzer وSalsa تجسيد حديث، وTypeScript يعيد استعمال برنامج سابق بفحص تغير ملفات. هدف زمن استجابة ضغطة مفتاح بعشرات ميلي ثانية على مشاريع ضخمة.",
    ],
    explanationEn: [
      "An excellent diagnostic has four layers: precise position with line, column, and underlined span; a message in the user's language naming expected and found; context explaining why this is wrong by a language rule; and sometimes an automatically applicable fix suggestion. Rust, Elm, and TypeScript raised expectations: an error that teaches, not punishes. A vague positionless diagnostic costs hours of searching; it is user-experience debt, not cosmetic detail.",
      "Multi-error recovery balances: report every independent error in one round, suppress shadows of a first error causing phantom later errors. Synchronization points at statement and function boundaries, a special error type propagating silently without cascading diagnostics, and a reasonable diagnostic cap. An editor showing one error per save is a miserable experience beside a complete accurate list.",
      "The LSP protocol separates editor from language intelligence: an editor sends file opens, edits, and requests for completion, definition, references, and rename; a language server analyzes the project and replies with positions and results. One server serves many editors; one editor serves many languages via their servers. Safe rename depends on semantic name links, not blind text search.",
      "Incremental analysis recomputes only what changed: demand-driven queries like parsing a file, a function's type and signature, each query recording its inputs; an edit reruns only queries whose inputs actually changed. rust-analyzer and Salsa are a modern embodiment; TypeScript reuses a previous program by checking file changes. The goal is keystroke response in tens of milliseconds on huge projects.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح تشخيص يعلّم",
          en: "Anatomy of a teaching diagnostic",
        },
        paragraphs: {
          ar: [
            "خطأ نوع يقول: موضع الاستعمال مسطرًا، متوقع عدد وموجود نص، تعريف المتغير في موضع آخر مشار إليه، واقتراح تحويل أو تغيير إعلان. كل طبقة تختصر بحث مستخدم: أين، ماذا، لماذا، كيف أصلح. قارن برسالة «خطأ نوع» عارية بلا موضع.",
            "اقتراحات إصلاح آلية تحتاج ثقة عالية: إصلاح خاطئ يطبق بضغطة أسوأ من لا اقتراح. درجات ثقة واختبارات ذهبية لنصوص تشخيصات تحرس الجودة عبر إصدارات.",
          ],
          en: [
            "A type error says: use site underlined, expected number and found text, the variable's definition elsewhere pointed to, and a conversion or declaration-change suggestion. Each layer shortens user search: where, what, why, how to fix. Compare a bare 'type error' with no position.",
            "Automatic fix suggestions need high confidence: a wrong fix applied by a click is worse than no suggestion. Confidence levels and golden tests of diagnostic texts guard quality across releases.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "error: mismatched types\n  --> src/main.rs:4:18\n   |\n 4 |     let total = price + name;\n   |                 -----   ^^^^ expected number, found text\n   |                 |\n   |                 defined as number here\nhelp: convert name to a number or declare it as text arithmetic",
          explanation: {
            ar: "مثال عملي على: تشريح تشخيص يعلّم.",
            en: "Worked example: Anatomy of a teaching diagnostic.",
          },
        },
        table: {
          title: {
            ar: "قرار: خدمة محرر بأي تحليل؟",
            en: "Decision: editor service by which analysis?",
          },
          headers: {
            ar: ["الخدمة", "تحتاج", "كلفة تزايدية"],
            en: ["Service", "Needs", "Incremental cost"],
          },
          rows: [
            {
              cellsAr: [
                "تلوين نحو",
                "تحليل معجمي/نحوي متحمل أخطاء",
                "منخفضة، ملف واحد",
              ],
              cellsEn: [
                "Syntax highlighting",
                "Error-tolerant lexing/parsing",
                "Low, one file",
              ],
            },
            {
              cellsAr: [
                "انتقال لتعريف",
                "ربط أسماء دلالي",
                "متوسطة، نطاق ملف ومشروع",
              ],
              cellsEn: [
                "Go to definition",
                "Semantic name resolution",
                "Medium, file and project scope",
              ],
            },
            {
              cellsAr: [
                "إعادة تسمية آمنة",
                "روابط استعمالات كاملة مشروع",
                "عالية، بحث شامل",
              ],
              cellsEn: [
                "Safe rename",
                "Complete project use links",
                "High, whole search",
              ],
            },
            {
              cellsAr: [
                "تشخيصات أنواع",
                "فحص أنواع تزايدي",
                "عالية، استعلامات معتمدة",
              ],
              cellsEn: [
                "Type diagnostics",
                "Incremental type checking",
                "High, dependent queries",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تشخيصات واجهة عامة تختبر ذهبيًا",
            en: "Note: diagnostics are a public interface, golden-tested",
          },
          body: {
            ar: "نصوص أخطاء تتغير عشوائيًا تكسر توثيقًا واختبارات مستخدمين؛ عاملها كواجهة برمجية بإصدارات.",
            en: "Randomly changing error texts break documentation and user tests; treat them as a versioned programming interface.",
          },
        },
      },
      {
        title: {
          ar: "LSP: محرر يسأل وخادم يجيب",
          en: "LSP: editor asks, server answers",
        },
        paragraphs: {
          ar: [
            "فتح ملف يرسل نصه، تعديل يرسل فروقًا، طلب إكمال يرسل موضع مؤشر، وخادم يرد عناصر بتوثيق وأنواع. تشخيصات تُنشر عند كل تعديل بعد تحليل تزايدي. بروتوكول JSON-RPC بسيط الفكرة عميق التفاصيل: إلغاء طلبات قديمة، تقدم عمل، وقدرات عميل وخادم تتفاوض عند بدء.",
            "خادم لغة يعمل بملفات ناقصة وأخطاء مؤقتة أثناء كتابة، عكس مترجم دفعات يفترض برنامجًا كاملًا؛ تحمل أخطاء وتحليل جزئي شرطان أساسيان.",
          ],
          en: [
            "Opening a file sends its text, an edit sends diffs, a completion request sends cursor position, and a server replies with items carrying documentation and types. Diagnostics publish on each edit after incremental analysis. The JSON-RPC protocol is simple in idea, deep in detail: cancelling stale requests, work progress, and client-server capabilities negotiating at startup.",
            "A language server works with incomplete files and temporary errors while typing, unlike a batch compiler assuming a complete program; error tolerance and partial analysis are core requirements.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# LSP exchange sketch (JSON-RPC messages)\nmessages = [\n ('editor -> server', 'textDocument/didOpen  main.py'),\n ('editor -> server', 'textDocument/didChange  (diff)'),\n ('server -> editor', 'publishDiagnostics  [type error at 4:18]'),\n ('editor -> server', 'textDocument/completion  at 5:10'),\n ('server -> editor', 'items: [price: float, qty: int]'),\n]\nfor direction, msg in messages:\n    print(f'{direction:18s} {msg}')",
          explanation: {
            ar: "مثال عملي على: LSP: محرر يسأل وخادم يجيب.",
            en: "Worked example: LSP: editor asks, server answers.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعد تسمية بأداة دلالية لا بحث نصي",
            en: "Tip: rename with a semantic tool, not text search",
          },
          body: {
            ar: "بحث نصي يغير تعليقات ونصوصًا ومتغيرات مظللة خطأ؛ روابط أسماء تغير المقصود فقط.",
            en: "Text search changes comments, strings, and shadowed variables wrongly; name links change only the intended.",
          },
        },
      },
      {
        title: {
          ar: "استعلامات تزايدية بمدخلات مسجلة",
          en: "Incremental queries with recorded inputs",
        },
        paragraphs: {
          ar: [
            "استعلام نوع دالة يعتمد تحليل ملفها وتوقيعات دوال تناديها؛ تعديل تعليق في ملف بعيد لا يعيد حسابها لأن مدخلاتها لم تتغير قيمة. تسجيل اعتماديات دقيق يجعل إعادة حساب متناسبة مع أثر تعديل لا حجم مشروع. ذاكرة استعلامات مقايضة ذاكرة مقابل زمن استجابة.",
            "إلغاء عمل قديم عند تعديل جديد يمنع تشخيصات شبحية لنسخة ملف ماضية تظهر بعد إصلاحها؛ أرقام إصدارات مستندات تحرس ذلك.",
          ],
          en: [
            "A function-type query depends on its file's parse and signatures of functions it calls; editing a comment in a distant file does not recompute it because its input values did not change. Precise dependency recording makes recomputation proportional to edit impact, not project size. Query memoization trades memory for response time.",
            "Cancelling stale work on a new edit prevents ghost diagnostics for a past file version appearing after its fix; document version numbers guard that.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Demand-driven incremental queries with memoization\ncache = {}\ndef query(name, inputs, compute):\n    key = (name, inputs)\n    if key not in cache:\n        cache[key] = compute()\n        print(f'computed {name} from {inputs}')\n    else:\n        print(f'reused   {name} (inputs unchanged)')\n    return cache[key]\nquery('type(main)', ('file-v1','sig(add)-v1'), lambda: 'int')\nquery('type(main)', ('file-v1','sig(add)-v1'), lambda: 'int')\nquery('type(main)', ('file-v2','sig(add)-v1'), lambda: 'int')",
          explanation: {
            ar: "مثال عملي على: استعلامات تزايدية بمدخلات مسجلة.",
            en: "Worked example: Incremental queries with recorded inputs.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحليل كامل عند كل ضغطة مفتاح",
            en: "Warning: full analysis at every keystroke",
          },
          body: {
            ar: "مشروع ضخم يعاد تحليله كاملًا لكل حرف يعني محررًا متجمدًا؛ تزايدية شرط قابلية توسع لا تحسين اختياري.",
            en: "A huge project fully reanalyzed per character means a frozen editor; incrementality is a scalability requirement, not optional optimization.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تشخيص بلا موضع أو متوقع وموجود",
          en: "Diagnostic without position or expected/found",
        },
        body: {
          ar: "مستخدم يبحث عشوائيًا؛ أربع طبقات تشخيص حد أدنى مهني.",
          en: "The user searches randomly; four diagnostic layers are a professional minimum.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أخطاء وهمية متسلسلة بعد خطأ أول",
          en: "Cascading phantom errors after a first error",
        },
        body: {
          ar: "ظلال استعادة تخفي أخطاء مستقلة حقيقية؛ نوع خطأ صامت ومزامنة حدود.",
          en: "Recovery shadows hide real independent errors; silent error type and boundary synchronization.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة تسمية ببحث نصي أعمى",
          en: "Renaming by blind text search",
        },
        body: {
          ar: "تعليقات ونصوص ومظللات تتغير خطأ؛ روابط دلالية فقط.",
          en: "Comments, strings, and shadowed names change wrongly; semantic links only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اكتب تشخيصًا ممتازًا",
          en: "Write an excellent diagnostic",
        },
        prompt: {
          ar: "لخطأ نداء دالة بوسيطين بدل ثلاثة، اكتب تشخيصًا بأربع طبقات: موضع ومتوقع وموجود وسياق تعريف واقتراح إصلاح.",
          en: "For calling a function with two arguments instead of three, write a four-layer diagnostic: position, expected and found, definition context, and fix suggestion.",
        },
        requirements: {
          ar: [
            "تسطير موضع نداء وإشارة لموضع تعريف.",
            "اقتراح إصلاح محدد قابل تطبيق أو رفض آمن.",
          ],
          en: [
            "Underlined call site and pointer to definition site.",
            "Specific fix suggestion safely applicable or rejectable.",
          ],
        },
        hint: {
          ar: "سمِّ الوسيط الناقص باسمه ونوعه من تعريف الدالة.",
          en: "Name the missing parameter and its type from the function definition.",
        },
        solution: {
          language: "text",
          code: "error: area expects 3 arguments, got 2\n  --> main.py:7:5  area(width, height)\n  defined at geometry.py:2  def area(width, height, unit)\nhelp: add the missing argument: area(width, height, 'm2')",
          explanation: {
            ar: "أين وماذا ولماذا وكيف إصلاح في رسالة واحدة.",
            en: "Where, what, why, and how to fix in one message.",
          },
        },
      },
      {
        title: {
          ar: "صمم استعلامات تزايدية",
          en: "Design incremental queries",
        },
        prompt: {
          ar: "صمم استعلامات خادم لغة لتلوين وتشخيصات وإكمال في مشروع متعدد ملفات: مدخلات كل استعلام وما يعاد حسابه عند تعديل توقيع دالة.",
          en: "Design language-server queries for highlighting, diagnostics, and completion in a multi-file project: each query's inputs and what recomputes when a function signature changes.",
        },
        requirements: {
          ar: [
            "رسم اعتماديات استعلامات نصيًا.",
            "أثر تعديل توقيع مقابل تعديل تعليق.",
          ],
          en: [
            "Textual query dependency graph.",
            "Impact of signature edit versus comment edit.",
          ],
        },
        hint: {
          ar: "تعليق يغير تحليل ملف لا توقيعات؛ توقيع يغير مستدعين.",
          en: "A comment changes file parse, not signatures; a signature changes callers.",
        },
        solution: {
          language: "python",
          code: "print('parse(file) -> signatures(file) -> typecheck(callers)')\nprint('comment edit: reparse one file, signatures unchanged, stop')\nprint('signature edit: reparse, new signature, recheck callers only')",
          explanation: {
            ar: "إعادة حساب متناسبة مع أثر تعديل لا حجم مشروع.",
            en: "Recomputation proportional to edit impact, not project size.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تشخيص ممتاز موضع ومتوقع وموجود وسياق واقتراح إصلاح.",
      "استعادة متعددة بلا ظلال وهمية بمزامنة ونوع خطأ صامت.",
      "LSP يفصل محررًا عن ذكاء لغة بخادم يخدم محررات كثيرة.",
      "تحليل تزايدي باستعلامات مدخلات مسجلة يعيد متغيرًا فقط.",
      "خادم لغة يتحمل ملفات ناقصة وأخطاء مؤقتة أثناء كتابة.",
    ],
    takeawaysEn: [
      "An excellent diagnostic has position, expected and found, context, and fix suggestion.",
      "Multi-error recovery without phantom shadows via synchronization and silent error type.",
      "LSP separates editor from language intelligence with a server serving many editors.",
      "Incremental analysis with recorded-input queries recomputes only what changed.",
      "A language server tolerates incomplete files and temporary errors while typing.",
    ],
    glossary: [
      {
        term: "التشخيص (Diagnostic)",
        definition: {
          ar: "رسالة خطأ أو تحذير بموضع وسياق وإصلاح مقترح.",
          en: "An error or warning message with position, context, and suggested fix.",
        },
      },
      {
        term: "خادم اللغة (Language Server)",
        definition: {
          ar: "عملية تحليل تقدم خدمات محرر عبر LSP.",
          en: "An analysis process providing editor services over LSP.",
        },
      },
      {
        term: "LSP",
        definition: {
          ar: "بروتوكول رسائل بين محرر وخادم لغة.",
          en: "Message protocol between editor and language server.",
        },
      },
      {
        term: "التحليل التزايدي (Incremental Analysis)",
        definition: {
          ar: "إعادة حساب ما تغيرت مدخلاته فقط.",
          en: "Recomputing only what whose inputs changed.",
        },
      },
      {
        term: "الاستعلام عند الحاجة (Demand-Driven Query)",
        definition: {
          ar: "حساب مؤجل لطلب نتيجة بمدخلات مسجلة.",
          en: "Deferred computation on result request with recorded inputs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Compiler as user interface\nlayers = ['position: where', 'expected vs found: what',\n          'rule context: why', 'fix suggestion: how']\nfor layer in layers: print(layer)",
    quiz: [
      {
        questionAr: "تشخيص ممتاز يتضمن أساسًا:",
        questionEn: "An excellent diagnostic essentially includes:",
        optionsAr: [
          "اعتذارًا ورقم خطأ فقط",
          "موضعًا ومتوقعًا وموجودًا وسياقًا واقتراح إصلاح",
          "اسم ملف بلا سطر",
          "اقتراح إعادة تشغيل",
        ],
        optionsEn: [
          "An apology and error number only",
          "Position, expected and found, context, and fix suggestion",
          "A filename without line",
          "A restart suggestion",
        ],
        answer: 1,
        explanationAr: "أين وماذا ولماذا وكيف أربع طبقات.",
        explanationEn: "Where, what, why, how: four layers.",
      },
      {
        questionAr: "نوع خطأ صامت في فاحص يمنع:",
        questionEn: "A silent error type in a checker prevents:",
        optionsAr: [
          "كل الأخطاء",
          "التحليل التزايدي",
          "تشخيصات وهمية متسلسلة بعد خطأ أول",
          "الإكمال",
        ],
        optionsEn: [
          "All errors",
          "Incremental analysis",
          "Cascading phantom diagnostics after a first error",
          "Completion",
        ],
        answer: 2,
        explanationAr: "انتشار صامت يكتم ظلال استعادة.",
        explanationEn: "Silent propagation suppresses recovery shadows.",
      },
      {
        questionAr: "إعادة تسمية آمنة تعتمد على:",
        questionEn: "Safe rename depends on:",
        optionsAr: [
          "بحث نصي شامل",
          "تعبير نمطي ذكي",
          "حفظ ملفات",
          "روابط أسماء دلالية لاستعمالات كاملة",
        ],
        optionsEn: [
          "Comprehensive text search",
          "A clever regular expression",
          "Saving files",
          "Semantic name links to all uses",
        ],
        answer: 3,
        explanationAr: "دلالة لا نص تحدد المقصود بدقة.",
        explanationEn: "Semantics, not text, determines intent precisely.",
      },
      {
        questionAr: "تعديل تعليق في ملف بعيد بتحليل تزايدي جيد:",
        questionEn:
          "Editing a comment in a distant file under good incremental analysis:",
        optionsAr: [
          "لا يعيد حساب استعلامات لم تتغير مدخلاتها",
          "يعيد تحليل مشروع كامل",
          "يمسح ذاكرة كلها",
          "يوقف خادمًا",
        ],
        optionsEn: [
          "Does not recompute queries whose inputs are unchanged",
          "Reanalyzes the whole project",
          "Clears all memory",
          "Stops the server",
        ],
        answer: 0,
        explanationAr: "اعتماديات مسجلة تحصر أثر تعديل.",
        explanationEn: "Recorded dependencies bound edit impact.",
      },
    ],
  },
];
