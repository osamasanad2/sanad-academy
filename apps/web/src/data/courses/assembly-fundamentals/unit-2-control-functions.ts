import type { CourseLesson } from "@/data/course-types";

export const assemblyUnit2Lessons: CourseLesson[] = [
  {
    slug: "compare-conditional-jumps-signed-unsigned",
    titleAr: "المقارنة والقفز الشرطي: موقع مقابل غير موقع وsetcc وcmov",
    titleEn:
      "Comparison and conditional jumps: signed vs unsigned, setcc, and cmov",
    summaryAr:
      "cmp وtest، وعائلة je/jne/jl/jb، وخطأ خلط الموقع بغير الموقع، وبدائل بلا قفز.",
    summaryEn:
      "cmp and test, the je/jne/jl/jb family, the signed/unsigned mixup bug, and branchless alternatives.",
    duration: "70 دقيقة",
    source:
      "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html",
    prerequisitesAr: [
      "أعلام ZF/SF/CF/OF من درس التعليمات.",
      "تمثيل موقع وغير موقع.",
    ],
    prerequisitesEn: [
      "ZF/SF/CF/OF flags from the instructions lesson.",
      "Signed and unsigned representation.",
    ],
    objectivesAr: [
      "اختيار قفز صحيح لنوع المقارنة.",
      "بناء if/else بالتجميع.",
      "استخدام setcc وcmov عند المناسبة.",
      "توقع أثر تنبؤ التفرع بمدخل.",
    ],
    objectivesEn: [
      "Choose the right jump for the comparison type.",
      "Build if/else in assembly.",
      "Use setcc and cmov where fitting.",
      "Anticipate branch prediction effects.",
    ],
    explanationAr: [
      "cmp a,b تحسب a-b للأعلام فقط. بعدها: je مساواة (ZF=1) وjne عدمها. للموقع: jl أصغر وjge أكبر أو يساوي. لغير الموقع: jb أصغر (below) وjae أكبر أو يساوي (above). الخلط بين jl وjb مع قيم سالبة أو عناوين خطأ صامت كلاسيكي.",
      "test a,a أو test a,قناع هي and للأعلام: فحص صفر أو بت. وtest eax,eax ثم js يعني سالب. أنماط تقرأها في كل مخرجات مترجم.",
      "setcc تكتب بايتًا 0 أو 1 حسب شرط (sete, setl) وcmov تنقل بشرط دون قفز: cmovg rax,rdi. بلا قفز يعني تنبؤ تفرع لا يخطئ، لكنه ينفذ دائمًا؛ المترجم يوازن. لا تحسّن يدويًا قبل قياس.",
      "المعالج الحديث يتنبأ باتجاه القفز ويتنفيذ تخمينيًا؛ خطأ التنبؤ يكلف عشرات الدورات. حلقات منتظمة تتنبأ جيدًا وبيانات عشوائية الشرط سيئة. فهم هذا يفسر لماذا فرز البيانات قد يسرع كودًا دون تغييره.",
    ],
    explanationEn: [
      "cmp a,b computes a-b for flags only. Then: je equal (ZF=1), jne not. Signed: jl less, jge greater-or-equal. Unsigned: jb below, jae above-or-equal. Mixing jl and jb with negatives or addresses is a classic silent bug.",
      "test a,a or test a,mask is and for flags: zero or bit checks. test eax,eax then js means negative. Patterns seen in all compiler output.",
      "setcc writes byte 0 or 1 by condition (sete, setl); cmov moves conditionally without jumping: cmovg rax,rdi. Branchless avoids misprediction but always executes; compilers balance. Do not hand-optimise before measuring.",
      "Modern CPUs predict jump direction and execute speculatively; misprediction costs tens of cycles. Regular loops predict well, random-condition data poorly. This explains why sorting data can speed unchanged code.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "دالة max موقع.",
            "شرح: (1) افترض a أكبر في rax. (2) قارن a بـb. (3) إن a>=b موقعًا اقفز للنهاية. (4) وإلا rax=b.",
          ],
          en: [
            "Signed max function.",
            "Explanation: (1) Assume a is max in rax. (2) Compare a with b. (3) If a>=b signed, jump to end. (4) Else rax=b.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "max2:\n    mov rax, rdi\n    cmp rdi, rsi\n    jge .done      ; signed >=\n    mov rax, rsi\n.done:\n    ret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "max2(7, 12) = 12",
        },
      },
      {
        title: {
          ar: "نفس البتات حكمان مختلفان",
          en: "Same bits, two verdicts",
        },
        paragraphs: {
          ar: [
            "قارن ‎-1 بـ1: موقعًا ‎-1 أصغر (jl تؤخذ)، وغير موقع 0xFFFF... أكبر (jb لا تؤخذ). نوع C هو ما يقرر أي قفز يولده المترجم؛ قارئ التجميع يستنتج النوع من القفز.",
          ],
          en: [
            "Compare -1 with 1: signed -1 is less (jl taken); unsigned 0xFFFF... is greater (jb not taken). The C type decides which jump the compiler emits; assembly readers infer type from the jump.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "a = -1\nprint(a < 1)                    # signed: True\nprint((a & (2**64-1)) < 1)      # unsigned: False",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "True\nFalse",
        },
      },
      {
        title: {
          ar: "بلا قفز: cmov وsetcc",
          en: "Branchless: cmov and setcc",
        },
        paragraphs: {
          ar: [
            "max بـcmovg في ثلاث تعليمات بلا قفز، وis_positive بـsetg. لاحظ setcc تكتب بايتًا فقط؛ صفر السجل قبلها بـxor.",
          ],
          en: [
            "max with cmovg in three instructions, no jump; is_positive with setg. Note setcc writes a byte only; zero the register first with xor.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "mov rax, rdi\ncmp rsi, rdi\ncmovg rax, rsi   ; if b > a, rax = b\nret\n\nxor eax, eax\ncmp rdi, 0\nsetg al          ; rax = (x > 0) ? 1 : 0",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "branchless max and predicate",
        },
        table: {
          title: {
            ar: "عائلة القفز",
            en: "Jump family",
          },
          headers: {
            ar: ["الشرط", "موقع", "غير موقع"],
            en: ["Condition", "Signed", "Unsigned"],
          },
          rows: [
            { cellsAr: ["أصغر", "jl", "jb"], cellsEn: ["Less", "jl", "jb"] },
            {
              cellsAr: ["أصغر أو يساوي", "jle", "jbe"],
              cellsEn: ["Less or equal", "jle", "jbe"],
            },
            { cellsAr: ["أكبر", "jg", "ja"], cellsEn: ["Greater", "jg", "ja"] },
            { cellsAr: ["يساوي", "je", "je"], cellsEn: ["Equal", "je", "je"] },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "jl على عناوين أو أحجام",
          en: "jl on addresses or sizes",
        },
        body: {
          ar: "العناوين والأحجام غير موقعة؛ استخدم jb/ja وإلا انقلب الحكم عند بت عالٍ.",
          en: "Addresses and sizes are unsigned; use jb/ja or verdict flips at high bit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "setcc بايت فقط",
          en: "setcc is byte only",
        },
        body: {
          ar: "بقية السجل تبقى متسخة إن لم تصفره قبلها.",
          en: "Rest of register stays dirty unless zeroed first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: min غير موقع",
          en: "Exercise 1: unsigned min",
        },
        prompt: {
          ar: "اكتب min لوسيطين غير موقعين بقفز صحيح.",
          en: "Write unsigned min of two arguments with correct jump.",
        },
        requirements: {
          ar: ["jb أو cmovb."],
          en: ["jb or cmovb."],
        },
        hint: {
          ar: "غير موقع يعني below.",
          en: "Unsigned means below.",
        },
        solution: {
          language: "asm",
          code: "mov rax, rdi\ncmp rsi, rdi\ncmovb rax, rsi\nret",
          explanation: {
            ar: "min غير موقع.",
            en: "Unsigned min.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: توقع",
          en: "Exercise 2: predict",
        },
        prompt: {
          ar: "cmp بقيمتين 3 و5 ثم jl: تؤخذ؟ وjb؟",
          en: "cmp 3 with 5 then jl: taken? jb?",
        },
        requirements: {
          ar: ["كلاهما أصغر بالمعنيين."],
          en: ["Less in both senses."],
        },
        hint: {
          ar: "موجبتان صغيرتان تتفق القراءتان.",
          en: "Small positives agree both readings.",
        },
        solution: {
          language: "text",
          code: "jl taken; jb taken (3 < 5 signed and unsigned)",
          explanation: {
            ar: "كلاهما يؤخذ.",
            en: "Both taken.",
          },
        },
      },
    ],
    takeawaysAr: [
      "cmp أعلام وقفز يقرؤها؛ النوع يختار العائلة.",
      "jl موقع وjb غير موقع؛ الخلط خطأ صامت.",
      "cmov/setcc بديل بلا قفز يوازن بالقياس.",
    ],
    takeawaysEn: [
      "cmp sets flags, jumps read them; type picks the family.",
      "jl signed, jb unsigned; mixing is a silent bug.",
      "cmov/setcc branchless alternative, balanced by measurement.",
    ],
    glossary: [
      {
        term: "Branch prediction",
        termAr: "تنبؤ التفرع",
        definition: {
          ar: "تخمين اتجاه قفز وتنفيذ تخميني.",
          en: "Guessing jump direction, speculative execution.",
        },
      },
      {
        term: "cmov",
        termAr: "نقل شرطي",
        definition: {
          ar: "نقل حسب أعلام دون قفز.",
          en: "Move by flags without jumping.",
        },
      },
      {
        term: "Below/Above",
        termAr: "أدنى/أعلى",
        definition: {
          ar: "مصطلحا غير الموقع في القفز.",
          en: "Unsigned jump terminology.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — signed max\n# mov rax,rdi / cmp rdi,rsi / jge .done / mov rax,rsi / .done: ret",
    quiz: [
      {
        questionAr: "مقارنة حجمين غير موقعين أصغر؟",
        questionEn: "Unsigned sizes, less-than jump?",
        optionsAr: ["jb", "js", "jo", "jl"],
        optionsEn: ["jb", "js", "jo", "jl"],
        answer: 0,
        explanationAr: "below لغير الموقع.",
        explanationEn: "Below for unsigned.",
      },
      {
        questionAr: "‎-1 مقابل 1 بـjb؟",
        questionEn: "-1 vs 1 with jb?",
        optionsAr: ["تؤخذ", "لا تؤخذ؛ غير موقع أكبر", "خطأ", "ZF=1"],
        optionsEn: ["Taken", "Not taken; unsigned greater", "Error", "ZF=1"],
        answer: 1,
        explanationAr: "0xFFFF... ضخم غير موقع.",
        explanationEn: "0xFFFF... huge unsigned.",
      },
      {
        questionAr: "setg al دون تصفير rax؟",
        questionEn: "setg al without zeroing rax?",
        optionsAr: ["فيض", "آمن", "بايتات عليا متسخة", "قفز"],
        optionsEn: ["Overflow", "Safe", "Dirty upper bytes", "Jump"],
        answer: 2,
        explanationAr: "setcc بايت فقط.",
        explanationEn: "setcc byte only.",
      },
      {
        questionAr: "cmov يفيد لأنه؟",
        questionEn: "cmov helps because?",
        optionsAr: [
          "يقرأ ذاكرة",
          "يغير أعلام",
          "أقصر دائمًا",
          "لا قفز يتنبأ خطأ",
        ],
        optionsEn: [
          "Reads memory",
          "Changes flags",
          "Always shorter",
          "No jump to mispredict",
        ],
        answer: 3,
        explanationAr: "بلا تفرع.",
        explanationEn: "Branchless.",
      },
    ],
  },
  {
    slug: "loops-and-arrays-in-assembly",
    titleAr: "الحلقات والمصفوفات بالتجميع: مؤشر يمشي وعداد ينقص",
    titleEn: "Loops and arrays in assembly: walking pointer and counting down",
    summaryAr:
      "ترجمة for إلى قفز، وجمع مصفوفة بمؤشر، وقراءة نسخة المترجم -O2 سطرًا سطرًا.",
    summaryEn:
      "Translating for into jumps, summing an array with a pointer, and reading the compiler's -O2 version line by line.",
    duration: "70 دقيقة",
    source: "https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html",
    prerequisitesAr: ["قفز شرطي وعنونة مصفوفة.", "اتفاقية وسائط rdi/rsi."],
    prerequisitesEn: [
      "Conditional jumps and array addressing.",
      "Argument convention rdi/rsi.",
    ],
    objectivesAr: [
      "كتابة حلقة جمع مصفوفة صحيحة الحدود.",
      "اختيار مؤشر ماشٍ أو فهرس بوعي.",
      "قراءة مخرجات -O2 وفهم تحويلاتها.",
      "حماية حالة n=0 وسالب.",
    ],
    objectivesEn: [
      "Write an array-sum loop with correct bounds.",
      "Choose walking pointer or index deliberately.",
      "Read -O2 output and its transformations.",
      "Guard n=0 and negative cases.",
    ],
    explanationAr: [
      "حلقة for بثلاثة أجزاء تصبح بالتجميع: تهيئة، ووسم قمة فيه فحص وقفز خروج، وجسم، وزيادة، وقفز عودة. خطأ الحدود الأشهر: فحص بعد الجسم فينفذ مرة مع n=0. افحص قبل الجسم أو احرس المدخل.",
      "جمع مصفوفة long: مؤشر يمشي 8 بايتات كل دورة وعداد ينقص حتى صفر. المؤشر الماشي يلغي حساب فهرس*8 كل مرة؛ المترجم يفعل الشيء نفسه غالبًا.",
      "نسخة gcc ‏-O2 الحقيقية التي ولدناها: test rsi,rsi وjle للخروج إن n<=0، وlea rdx,[rdi+rsi*8] مؤشر نهاية، وحلقة add من [rdi] ثم add rdi,8 وcmp مع النهاية وjne. قارنها بكتابتك: نفس الخوارزمية بترتيب أنظف.",
      "أداء الحلقة: سلسلة add rax متتابعة اعتماد متسلسل يحد السرعة بزمن كمون الجمع؛ المترجم قد يفك الحلقة (Unrolling) بمجاميع جزئية. لا تفك يدويًا قبل قياس وفهم.",
    ],
    explanationEn: [
      "A for loop becomes: initialisation, top label with test and exit jump, body, increment, jump back. Commonest bounds bug: testing after the body so it runs once with n=0. Test before the body or guard input.",
      "Summing a long array: pointer walks 8 bytes per iteration, counter decrements to zero. Walking pointer removes index*8 computation; compilers usually do the same.",
      "Real gcc -O2 output we generated: test rsi,rsi and jle exit if n<=0, lea rdx,[rdi+rsi*8] end pointer, loop add from [rdi], add rdi,8, cmp with end, jne. Compare with yours: same algorithm, cleaner order.",
      "Loop performance: chained add rax is a serial dependency bounded by add latency; compilers may unroll with partial sums. Do not hand-unroll before measuring and understanding.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "جمع مصفوفة بعداد.",
            "شرح: (1) صفر المجموع. (2) إن n<=0 اقفز للنهاية حماية. (3) أضف *p. (4) قدم المؤشر 8. (5) أنقص n وكرر إن لم يصفر.",
          ],
          en: [
            "Array sum with counter.",
            "Explanation: (1) Zero sum. (2) If n<=0 jump to end as guard. (3) Add *p. (4) Advance pointer 8. (5) Decrement n, repeat if nonzero.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "sum:\n    xor eax, eax\n    test rsi, rsi\n    jle .done\n.loop:\n    add rax, [rdi]\n    add rdi, 8\n    dec rsi\n    jne .loop\n.done:\n    ret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "sum([10,20,12], 3) = 42",
        },
      },
      {
        title: {
          ar: "ماذا فعل المترجم بـ-O2؟",
          en: "What did the compiler do at -O2?",
        },
        paragraphs: {
          ar: [
            "مخرج حقيقي من gcc 13 على sum بلغة C. لاحظ مؤشر النهاية بدل العداد، وxor eax,eax تصفيرًا، وغياب أي إطار مكدس لأن الدالة ورقية لا تنادي أحدًا.",
          ],
          en: [
            "Real gcc 13 output for C sum. Note end pointer instead of counter, xor eax,eax zeroing, and no stack frame because the function is a leaf calling nobody.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "sum:\n    test rsi, rsi\n    jle .L4\n    lea rdx, [rdi+rsi*8]   ; end pointer\n    xor eax, eax\n.L3:\n    add rax, QWORD PTR [rdi]\n    add rdi, 8\n    cmp rdi, rdx\n    jne .L3\n    ret\n.L4:\n    xor eax, eax\n    ret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "same sum, end-pointer loop",
        },
      },
      {
        title: {
          ar: "حدود آمنة",
          en: "Safe bounds",
        },
        paragraphs: {
          ar: [
            "n سالب من مدخل غير موثوق: فحص موقع jle يخرج بصفر، لكن لو كان n حجمًا غير موقع ضخمًا لقرأت الحلقة ذاكرة لا تملكها. تحقق من الأحجام عند حدود الثقة في لغة عالية قبل التجميع.",
          ],
          en: [
            "Negative n from untrusted input: signed jle exits with zero, but a huge unsigned size would read memory you do not own. Validate sizes at trust boundaries in the high-level language before assembly.",
          ],
        },
        code: {
          language: "c",
          snippet:
            "if (n < 0 || n > MAX_ITEMS) return -1;  /* validate first */\nreturn sum(a, n);",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "invalid sizes rejected before the loop",
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: جمع مصفوفة درجات بيدك سجلًّا سجلًّا",
          "en": "Hands-on: summing a grades array register by register"
        },
        "paragraphs": {
          "ar": [
            "المصفوفة (Array) سلسلة قيم متجاورة في الذاكرة، وكل عنصر فيها على بُعد ثابت من بدايتها. تخيّل درجات خمسة طلاب محفوظة كأعداد صحيحة من 8 بايتات لكل درجة، ونريد مجموعها لحساب المتوسط لاحقًا. في لغة التجميع لا توجد حلقة جاهزة باسمها؛ تبنيها أنت من عدّاد ومقارنة وقفزة، وهذا بالضبط ما يفعله المترجم عنك في اللغات العليا.",
            "تتبّع سطرًا سطرًا: xor eax, eax يصفّر المجموع لأن أي قيمة مع نفسها بصريًا تعطي صفرًا. lea rsi, [rel grades] يضع عنوان بداية المصفوفة في rsi. xor ecx, ecx يصفّر العدّاد. عند الملصق .loop: الأمر add rax, [rsi + rcx*8] يجمع العنصر الحالي، لأن rcx*8 هو الإزاحة بالبايتات لعنصر حجمه 8. ثم inc rcx يزيد العدّاد، وcmp rcx, 5 يقارنه بالعدد، وjb .loop يقفز للعودة ما دام العدّاد أصغر. في النهاية rax يحمل المجموع 425، ومتوسطه 85. جرّب تغيير درجة واحدة وتوقّع المجموع الجديد قبل التشغيل؛ هذا التوقّع هو التعلم الحقيقي."
          ],
          "en": [
            "An array is a run of values adjacent in memory, each at a fixed distance from its start. Imagine five students' grades stored as 8-byte integers, and we want their sum to compute the average later. Assembly has no ready-made loop by name; you build it from a counter, a comparison, and a jump, exactly what a compiler does for you in high-level languages.",
            "Trace line by line: xor eax, eax zeroes the sum because any value XORed with itself gives zero. lea rsi, [rel grades] puts the array's start address in rsi. xor ecx, ecx zeroes the counter. At the .loop label, add rax, [rsi + rcx*8] adds the current element, because rcx*8 is the byte offset for an 8-byte element. Then inc rcx increments the counter, cmp rcx, 5 compares it with the count, and jb .loop jumps back while the counter is smaller. Finally rax holds the sum 425, whose average is 85. Change one grade and predict the new sum before running; that prediction is the real learning."
          ]
        },
        "code": {
          "language": "asm",
          "snippet": "; جمع خمس درجات: كل درجة 8 بايتات\nsection .data\ngrades: dq 90, 85, 78, 92, 80  ; الدرجات في الذاكرة\nsection .text\nglobal sum_grades\nsum_grades:\n    xor eax, eax          ; المجموع = 0\n    lea rsi, [rel grades] ; عنوان بداية المصفوفة\n    xor ecx, ecx          ; العدّاد = 0\n.loop:\n    add rax, [rsi + rcx*8] ; أضف الدرجة الحالية\n    inc rcx                ; العدّاد++\n    cmp rcx, 5             ; هل وصلنا للخمسة؟\n    jb .loop               ; لا: عد للعنصر التالي\n    ret                    ; نعم: المجموع في rax",
          "explanation": {
            "ar": "حلقة مبنية يدويًا من عدّاد ومقارنة وقفزة شرطية، والإزاحة rcx*8 لأن كل عنصر 8 بايتات.",
            "en": "A hand-built loop from counter, comparison, and conditional jump; the offset is rcx*8 because each element is 8 bytes."
          },
          "expectedOutput": "rax = 425  (90+85+78+92+80)"
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فحص بعد الجسم مع n=0",
          en: "Testing after body with n=0",
        },
        body: {
          ar: "ينفذ الجسم مرة ويقرأ خارج المصفوفة؛ افحص قبل الجسم.",
          en: "Body runs once reading out of bounds; test before body.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تقديم المؤشر بحجم خاطئ",
          en: "Advancing pointer by wrong size",
        },
        body: {
          ar: "عنصر long ثمانية بايتات وint أربعة؛ خطأ الحجم يزحف بالقراءة.",
          en: "long element 8 bytes, int 4; wrong size drifts reads.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عد عناصر موجبة",
          en: "Exercise 1: count positives",
        },
        prompt: {
          ar: "عدل حلقة الجمع لعد العناصر الأكبر من صفر في مصفوفة long.",
          en: "Adapt sum loop to count elements > 0 in a long array.",
        },
        requirements: {
          ar: ["cmp qword [rdi],0 وjle تخطي وinc rax."],
          en: ["cmp qword [rdi],0, jle skip, inc rax."],
        },
        hint: {
          ar: "قارن قبل الجمع.",
          en: "Compare before adding.",
        },
        solution: {
          language: "asm",
          code: "cmp qword ptr [rdi], 0\njle .next\ninc rax\n.next:\nadd rdi, 8",
          explanation: {
            ar: "عد موجبات.",
            en: "Counts positives.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تتبع",
          en: "Exercise 2: trace",
        },
        prompt: {
          ar: "تتبع sum على [5] وn=1: كم مرة ينفذ add rax,[rdi]؟",
          en: "Trace sum on [5], n=1: how many add rax,[rdi]?",
        },
        requirements: {
          ar: ["مرة واحدة ثم dec يصفر."],
          en: ["Once, then dec zeroes."],
        },
        hint: {
          ar: "عد الدورات.",
          en: "Count iterations.",
        },
        solution: {
          language: "text",
          code: "1 iteration; rax=5",
          explanation: {
            ar: "مرة.",
            en: "Once.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حلقة: فحص قبل جسم وحدود محروسة.",
      "مؤشر ماشٍ أسلوب المترجم نفسه.",
      "قراءة -O2 مهارة تحقق لا سحر.",
    ],
    takeawaysEn: [
      "Loop: test before body, guarded bounds.",
      "Walking pointer is the compiler's own style.",
      "Reading -O2 is a verification skill, not magic.",
    ],
    glossary: [
      {
        term: "Leaf function",
        termAr: "دالة ورقية",
        definition: {
          ar: "لا تنادي دوال أخرى فلا إطار غالبًا.",
          en: "Calls nobody, often no frame.",
        },
      },
      {
        term: "Loop unrolling",
        termAr: "فك الحلقة",
        definition: {
          ar: "تكرار الجسم لتقليل قفز واعتماد.",
          en: "Repeating body to cut jumps/dependency.",
        },
      },
      {
        term: "End pointer",
        termAr: "مؤشر نهاية",
        definition: {
          ar: "عنوان بعد آخر عنصر لفحص التوقف.",
          en: "Address past last element for stop test.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — array sum loop\n# xor eax,eax / test rsi,rsi / jle .done\n# .loop: add rax,[rdi] / add rdi,8 / dec rsi / jne .loop / ret",
    quiz: [
      {
        questionAr: "فحص n قبل الجسم يحمي من؟",
        questionEn: "Testing n before body guards against?",
        optionsAr: ["تنفيذ مرة مع n=0", "فيض", "قفز بعيد", "بطء"],
        optionsEn: [
          "Running once with n=0",
          "Overflow",
          "Far jump",
          "Slowness",
        ],
        answer: 0,
        explanationAr: "حدود آمنة.",
        explanationEn: "Safe bounds.",
      },
      {
        questionAr: "مؤشر نهاية في -O2 هو؟",
        questionEn: "End pointer in -O2 is?",
        optionsAr: ["rdi+n", "rdi+n*8", "rsp", "صفر"],
        optionsEn: ["rdi+n", "rdi+n*8", "rsp", "Zero"],
        answer: 1,
        explanationAr: "عناصر 8 بايتات.",
        explanationEn: "8-byte elements.",
      },
      {
        questionAr: "دالة ورقية غالبًا بلا؟",
        questionEn: "Leaf function often has no?",
        optionsAr: ["أعلام", "ret", "إطار مكدس", "وسائط"],
        optionsEn: ["Flags", "ret", "Stack frame", "Arguments"],
        answer: 2,
        explanationAr: "لا نداءات فلا حفظ.",
        explanationEn: "No calls, no saving.",
      },
      {
        questionAr: "تقديم مؤشر long يكون؟",
        questionEn: "Advancing a long pointer is?",
        optionsAr: ["16", "1", "4", "8"],
        optionsEn: ["16", "1", "4", "8"],
        answer: 3,
        explanationAr: "حجم العنصر.",
        explanationEn: "Element size.",
      },
    ],
  },
  {
    slug: "stack-push-pop-red-zone",
    titleAr: "المكدس: push وpop واتجاه النمو والمنطقة الحمراء",
    titleEn: "The stack: push, pop, growth direction, and the red zone",
    summaryAr:
      "rsp ينقص عند الدفع، وحفظ سجلات، ومنطقة حمراء 128 بايتًا في System V وحدودها.",
    summaryEn:
      "rsp decreases on push, saving registers, and the 128-byte System V red zone and its limits.",
    duration: "65 دقيقة",
    source: "https://refspecs.linuxfoundation.org/elf/x86_64-abi-0.99.pdf",
    prerequisitesAr: ["سجل rsp ودوره.", "نداء دالة بمدخل."],
    prerequisitesEn: [
      "rsp register and its role.",
      "Function calls at entry level.",
    ],
    objectivesAr: [
      "تتبع rsp مع push/pop/call/ret.",
      "حفظ واستعادة سجل بترتيب صحيح.",
      "شرح المنطقة الحمراء ومتى تمنع.",
      "تشخيص مكدس غير متوازن.",
    ],
    objectivesEn: [
      "Trace rsp through push/pop/call/ret.",
      "Save and restore registers in correct order.",
      "Explain the red zone and when it is forbidden.",
      "Diagnose an unbalanced stack.",
    ],
    explanationAr: [
      "المكدس منطقة ذاكرة تنمو نحو عناوين أصغر في x86-64 وARM64. push rax: ينقص rsp بمقدار 8 ثم يكتب rax عند [rsp]. pop rax عكسها. call تدفع عنوان العودة ثم تقفز، وret تسحبه وتقفز إليه. كل دفع يجب أن يقابله سحب قبل العودة وإلا قفزت ret إلى بيانات.",
      "استخدامات: حفظ سجل ستدمره، وتمرير وسائط زائدة عن السجلات، ومتغيرات محلية، وعناوين عودة. ترتيب الاستعادة عكس الحفظ تمامًا لأن المكدس LIFO.",
      "المنطقة الحمراء (Red Zone): في System V على لينكس 128 بايتًا أسفل rsp محفوظة للدالة الحالية لا تلمسها معالجات إشارات؛ دوال ورقية تخزن محلياتها هناك بلا تحريك rsp. ممنوعة في النواة ويندوز، فلا تعتمد عليها عبر منصات.",
      "فيض المكدس: استدعاء ذاتي عميق أو محلية ضخمة تتجاوز صفحة الحماية فـsegfault. حجم مكدس خيط افتراضيًا نحو 8MB في لينكس. مصفوفات محلية عملاقة مكانها الكومة.",
    ],
    explanationEn: [
      "The stack grows toward lower addresses on x86-64 and ARM64. push rax: rsp decreases by 8, then rax written at [rsp]. pop rax reverses. call pushes return address and jumps; ret pops it and jumps there. Every push needs a matching pop before return or ret jumps into data.",
      "Uses: saving registers you will clobber, passing excess arguments, local variables, return addresses. Restore order is exact reverse of saving because the stack is LIFO.",
      "Red zone: System V on Linux reserves 128 bytes below rsp for the current function, untouched by signal handlers; leaf functions store locals there without moving rsp. Forbidden in kernel and Windows; do not rely on it cross-platform.",
      "Stack overflow: deep recursion or huge locals cross the guard page into segfault. Default thread stack about 8MB on Linux. Giant local arrays belong on the heap.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "حفظ rbx واستخدامه واستعادته.",
            "شرح: (1) ادفع rbx فينقص rsp ثمانية. (2) استخدمه بحرية. (3) اسحبه فيعود لقيمته وrsp لمكانه. (4) ret آمنة الآن.",
          ],
          en: [
            "Save rbx, use it, restore it.",
            "Explanation: (1) Push rbx, rsp drops 8. (2) Use freely. (3) Pop restores value and rsp. (4) ret is safe now.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "f:\n    push rbx\n    mov rbx, rdi\n    lea rax, [rbx + rbx*2]  ; 3*x\n    pop rbx\n    ret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "f(14) = 42, rbx preserved",
        },
      },
      {
        title: {
          ar: "تتبع rsp بالأرقام",
          en: "Tracing rsp numerically",
        },
        paragraphs: {
          ar: [
            "ابدأ rsp=0x1000 عند دخول دالة (عنوان عودة عند [0x1000]). push rbx يجعله 0xFF8، وpush r12 يجعله 0xFF0، وسحبان يعيدانه 0x1000. أي انحراف عند ret يعني قفزًا لعنوان خاطئ.",
          ],
          en: [
            "Start rsp=0x1000 at function entry (return address at [0x1000]). push rbx makes 0xFF8, push r12 makes 0xFF0, two pops restore 0x1000. Any drift at ret means jumping to a wrong address.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "entry rsp=0x1000 [ret addr]\npush rbx -> rsp=0x0FF8\npush r12 -> rsp=0x0FF0\npop r12, pop rbx -> rsp=0x1000",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "balanced stack",
        },
      },
      {
        title: {
          ar: "المنطقة الحمراء بوعي",
          en: "Red zone consciously",
        },
        paragraphs: {
          ar: [
            "دالة ورقية تخزن قيمة عند [rsp-8] دون تحريك rsp: قانوني في System V لينكس فقط. إن ناديت دالة أخرى كتبت فوقها بلا رحمة، فالمنطقة لدالة لا تنادي.",
          ],
          en: [
            "A leaf function storing at [rsp-8] without moving rsp: legal only in System V Linux. Call another function and it overwrites it; the zone is for non-calling functions.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "leaf:\n    mov [rsp-8], rdi   ; red zone, leaf only\n    lea rax, [rdi+1]\n    ret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "valid on Linux System V leaf only",
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: ماذا يفعل push وpop بعنوان العودة؟",
          "en": "Hands-on: what do push and pop do to the return address?"
        },
        "paragraphs": {
          "ar": [
            "المكدس (Stack) منطقة ذاكرة تنمو نحو العناوين الأصغر، ومؤشره rsp يشير دائمًا إلى آخر قيمة دُفعت. حين تستدعي دالة أخرى، يدفع أمر call عنوان العودة (Return Address) على المكدس حتى يعرف ret أين يرجع. فهم هذه الحركة الواحدة يفسّر نصف أخطاء التجميع وأشهر ثغراته.",
            "تتبّع المثال: قبل push rbx كان rsp عند عنوان ما، وبعده نقص 8 بايتات لأن rbx سجلّ من 8 بايتات، والقيمة القديمة محفوظة على المكدس. نغيّر rbx بحرية داخل الدالة، وقبل ret نستعيدها بـpop rbx فيعود rsp كما كان تمامًا. القاعدة الذهبية: كل push يقابله pop قبل العودة، وإلا قرأ ret قيمة خاطئة كأنها عنوان عودة وقفز إلى مكان عشوائي. لهذا السبب نفسه يُعدّ تجاوز مخزن مؤقت على المكدس خطيرًا: من يكتب فوق عنوان العودة يتحكم في وجهة القفزة."
          ],
          "en": [
            "The stack is a memory region growing toward lower addresses, and its pointer rsp always points at the last pushed value. When you call another function, the call instruction pushes the return address onto the stack so ret knows where to go back. Understanding this one movement explains half of assembly bugs and its most famous vulnerabilities.",
            "Trace the example: before push rbx, rsp sat at some address; after it, rsp decreased by 8 bytes because rbx is an 8-byte register, and the old value is preserved on the stack. We change rbx freely inside the function, and before ret we restore it with pop rbx, returning rsp exactly as it was. The golden rule: every push is matched by a pop before returning, otherwise ret reads a wrong value as the return address and jumps somewhere random. For the same reason a stack buffer overflow is dangerous: whoever overwrites the return address controls the jump destination."
          ]
        },
        "code": {
          "language": "asm",
          "snippet": "; حفظ سجلّ واستعادته حول عمل الدالة\nsave_demo:\n    push rbx        ; احفظ قيمة rbx القديمة (rsp ينقص 8)\n    mov rbx, 42     ; استخدم rbx بحرية الآن\n    add rbx, 8      ; rbx = 50\n    mov rax, rbx    ; النتيجة في rax\n    pop rbx         ; استعد القيمة القديمة (rsp يزيد 8)\n    ret             ; عد لعنوان العودة الصحيح",
          "explanation": {
            "ar": "كل push يقابله pop قبل ret، فيبقى عنوان العودة سليمًا وقيمة المستدعي محفوظة.",
            "en": "Every push is matched by a pop before ret, keeping the return address intact and the caller's value preserved."
          },
          "expectedOutput": "rax = 50, and rbx restored to its caller's value"
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استعادة بترتيب خاطئ",
          en: "Restoring in wrong order",
        },
        body: {
          ar: "push rbx ثم push r12 يستعادان pop r12 ثم pop rbx؛ العكس يبدل القيم.",
          en: "push rbx then r12 restore as pop r12 then rbx; reverse swaps values.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "منطقة حمراء في نواة أو ويندوز",
          en: "Red zone in kernel or Windows",
        },
        body: {
          ar: "غير محفوظة هناك؛ مقاطعة أو نداء نظام قد يدمر بياناتك.",
          en: "Not preserved there; interrupt or syscall may destroy your data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: وازن",
          en: "Exercise 1: balance",
        },
        prompt: {
          ar: "دالة دفعت rbx وr12 وsub rsp,16: اكتب خاتمتها الصحيحة.",
          en: "Function pushed rbx, r12 and sub rsp,16: write its epilogue.",
        },
        requirements: {
          ar: ["اعكس العمليات بالترتيب."],
          en: ["Reverse operations in order."],
        },
        hint: {
          ar: "أضف ثم اسحب بعكس الدفع.",
          en: "Add back, pop in reverse push order.",
        },
        solution: {
          language: "asm",
          code: "add rsp, 16\npop r12\npop rbx\nret",
          explanation: {
            ar: "مكدس متوازن.",
            en: "Balanced stack.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: احسب rsp",
          en: "Exercise 2: compute rsp",
        },
        prompt: {
          ar: "rsp=0x2000 ثم push rax وcall: ما rsp داخل الدالة المستدعاة؟",
          en: "rsp=0x2000, push rax, call: rsp inside callee?",
        },
        requirements: {
          ar: ["دفعان كل 8."],
          en: ["Two pushes of 8."],
        },
        hint: {
          ar: "call تدفع عنوان عودة.",
          en: "call pushes return address.",
        },
        solution: {
          language: "text",
          code: "0x2000 - 8 - 8 = 0x1FF0",
          explanation: {
            ar: "0x1FF0.",
            en: "0x1FF0.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المكدس ينمو لأسفل وpush/pop متوازنان دائمًا.",
      "الاستعادة عكس الحفظ LIFO.",
      "منطقة حمراء 128 بايتًا لينكس System V ورقي فقط.",
    ],
    takeawaysEn: [
      "Stack grows down; push/pop always balanced.",
      "Restore is reverse of save, LIFO.",
      "128-byte red zone: Linux System V leaf only.",
    ],
    glossary: [
      {
        term: "Red zone",
        termAr: "منطقة حمراء",
        definition: {
          ar: "128 بايتًا أسفل rsp محفوظة ورقيًا.",
          en: "128 bytes below rsp preserved for leaf.",
        },
      },
      {
        term: "LIFO",
        termAr: "آخر داخل أول خارج",
        definition: {
          ar: "ترتيب المكدس.",
          en: "Stack ordering.",
        },
      },
      {
        term: "Guard page",
        termAr: "صفحة حماية",
        definition: {
          ar: "صفحة غير مهيأة تكشف فيض مكدس.",
          en: "Unmapped page catching stack overflow.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — save/use/restore\n# push rbx / mov rbx,rdi / lea rax,[rbx+rbx*2] / pop rbx / ret",
    quiz: [
      {
        questionAr: "push rax يفعل بـrsp؟",
        questionEn: "push rax does what to rsp?",
        optionsAr: ["ينقصه 8 ثم يكتب", "لا يغيره", "يصفره", "يزيده 8"],
        optionsEn: ["-8 then writes", "No change", "Zeroes", "+8"],
        answer: 0,
        explanationAr: "نمو لأسفل.",
        explanationEn: "Grows down.",
      },
      {
        questionAr: "ترتيب استعادة push rbx; push r12؟",
        questionEn: "Restore order after push rbx; push r12?",
        optionsAr: [
          "pop rbx; pop r12",
          "pop r12; pop rbx",
          "أي ترتيب",
          "ret مباشرة",
        ],
        optionsEn: [
          "pop rbx; pop r12",
          "pop r12; pop rbx",
          "Any order",
          "ret directly",
        ],
        answer: 1,
        explanationAr: "LIFO.",
        explanationEn: "LIFO.",
      },
      {
        questionAr: "المنطقة الحمراء حجمها؟",
        questionEn: "Red zone size?",
        optionsAr: ["16", "64", "128 بايتًا", "صفحة"],
        optionsEn: ["16", "64", "128 bytes", "A page"],
        answer: 2,
        explanationAr: "System V.",
        explanationEn: "System V.",
      },
      {
        questionAr: "ret مع مكدس غير متوازن؟",
        questionEn: "ret with unbalanced stack?",
        optionsAr: [
          "تصحح نفسها",
          "تطبع خطأ",
          "تعمل",
          "تقفز لبيانات كأنها عنوان",
        ],
        optionsEn: [
          "Self-corrects",
          "Prints error",
          "Works",
          "Jumps into data as address",
        ],
        answer: 3,
        explanationAr: "تسحب أعلى المكدس عنوانًا.",
        explanationEn: "Pops top as address.",
      },
    ],
  },
  {
    slug: "call-ret-system-v-calling-convention",
    titleAr: "النداء والعودة واتفاقية System V: وسائط وسجلات محفوظة ومحاذاة",
    titleEn:
      "Call, return, and the System V convention: arguments, saved registers, alignment",
    summaryAr:
      "rdi إلى r9 وسائط، وrax ناتج، وcaller/callee-saved، ومحاذاة 16 بايتًا قبل call.",
    summaryEn:
      "rdi to r9 arguments, rax result, caller/callee-saved, and 16-byte alignment before call.",
    duration: "75 دقيقة",
    source: "https://refspecs.linuxfoundation.org/elf/x86_64-abi-0.99.pdf",
    prerequisitesAr: ["مكدس push/pop.", "سجلات x86-64."],
    prerequisitesEn: ["Stack push/pop.", "x86-64 registers."],
    objectivesAr: [
      "تمرير ستة وسائط صحيحة الترتيب.",
      "احترام سجلات محفوظة من الطرفين.",
      "حساب محاذاة المكدس قبل نداء.",
      "معرفة وسائط إضافية وعائمة ومتغيرة.",
    ],
    objectivesEn: [
      "Pass six arguments in correct order.",
      "Respect both sides' saved registers.",
      "Compute stack alignment before a call.",
      "Know extra, floating, and variadic arguments.",
    ],
    explanationAr: [
      "اتفاقية System V AMD64 (لينكس وماك): وسائط صحيحة ومؤشرات في rdi, rsi, rdx, rcx, r8, r9 بالترتيب، والسابع فصاعدًا على المكدس. ناتج صحيح في rax (وrdx لجزء ثانٍ). وسائط double في xmm0-xmm7 وناتجها xmm0.",
      "سجلات محفوظة من المستدعى (Callee-saved): rbx, rbp, r12-r15؛ إن استخدمتها دالة أعادتها كما كانت. الباقي محفوظة من المنادي (Caller-saved): قد تدمرها أي دالة تناديها، فاحفظ ما تحتاجه بعد النداء بنفسك. أغلب أخطاء التجميع اليدوي هنا.",
      "محاذاة: قبل تعليمة call يجب أن يكون rsp مضاعفًا لـ16؛ فعند دخول المستدعاة rsp%16=8 لأن call دفعت عنوان عودة 8 بايتات. كسر المحاذاة قد ينهار مع تعليمات متجهية محاذاة في مكتبات. عند دخولك: احسب دفعاتك وsub لتعيد المحاذاة قبل ندائك التالي.",
      "دوال متغيرة الوسائط كـprintf: al يحمل عدد سجلات xmm المستخدمة. ونداء دالة بمؤشر: call rax بعد تحميل العنوان. ويندوز اتفاقية مختلفة (rcx,rdx,r8,r9 ومساحة ظل 32 بايتًا)؛ لا تخلط.",
    ],
    explanationEn: [
      "System V AMD64 (Linux, macOS): integer/pointer arguments in rdi, rsi, rdx, rcx, r8, r9 in order, seventh onward on stack. Integer result in rax (rdx second part). double arguments in xmm0-xmm7, result xmm0.",
      "Callee-saved: rbx, rbp, r12-r15; a function using them restores them. The rest are caller-saved: any call may destroy them, so save what you need after a call yourself. Most hand-assembly bugs live here.",
      "Alignment: before call, rsp must be multiple of 16; at callee entry rsp%16=8 because call pushed an 8-byte return address. Breaking alignment can crash aligned vector instructions in libraries. On entry, count your pushes and sub to realign before your next call.",
      "Variadic functions like printf: al holds number of xmm registers used. Indirect call: call rax after loading address. Windows differs (rcx,rdx,r8,r9 plus 32-byte shadow space); do not mix.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "نداء add2 من تجميع.",
            "شرح: (1) الوسيط الأول rdi=40. (2) الثاني rsi=2. (3) call تدفع عودة وتقفز. (4) الناتج rax=42 بعد العودة.",
          ],
          en: [
            "Calling add2 from assembly.",
            "Explanation: (1) First argument rdi=40. (2) Second rsi=2. (3) call pushes return and jumps. (4) Result rax=42 after return.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "mov rdi, 40\nmov rsi, 2\ncall add2      ; rax = 42 on return",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "rax = 42",
        },
      },
      {
        title: {
          ar: "محاذاة بالأرقام",
          en: "Alignment numerically",
        },
        paragraphs: {
          ar: [
            "عند دخول دالتك rsp%16=8. إن دفعت rbp أصبح 0 محاذيًا فتستطيع النداء مباشرة. إن دفعت سجلين أصبح 8 فتحتاج sub rsp,8 قبل call. احسب دائمًا لا تخمن.",
          ],
          en: [
            "At your entry rsp%16=8. Push rbp and it becomes 0 aligned, call directly. Push two registers and it is 8, needing sub rsp,8 before call. Always compute, never guess.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "f:\n    push rbp        ; rsp%16: 8 -> 0, aligned for call\n    call helper\n    pop rbp\n    ret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "aligned call",
        },
      },
      {
        title: {
          ar: "من يحفظ ماذا؟",
          en: "Who saves what?",
        },
        paragraphs: {
          ar: [
            "قيمة تحتاجها بعد نداء: ضعها في rbx بعد حفظه أو على مكدسك، لا في rcx الذي قد يدمره المستدعى شرعيًا. الاتفاقية عقد؛ من يكسره يلوم نفسه لا المكتبة.",
          ],
          en: [
            "A value needed after a call: keep it in saved rbx or on your stack, not rcx which the callee may legally destroy. The convention is a contract; breakers blame themselves, not the library.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "push rbx\nmov rbx, rdi    ; survives calls\ncall helper\nlea rax, [rbx+1]\npop rbx\nret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "value preserved across call",
        },
        table: {
          title: {
            ar: "سجلات محفوظة",
            en: "Saved registers",
          },
          headers: {
            ar: ["الفئة", "السجلات", "القاعدة"],
            en: ["Class", "Registers", "Rule"],
          },
          rows: [
            {
              cellsAr: ["Callee-saved", "rbx,rbp,r12-r15", "المستدعى يعيدها"],
              cellsEn: ["Callee-saved", "rbx,rbp,r12-r15", "Callee restores"],
            },
            {
              cellsAr: ["Caller-saved", "الباقي", "قد تدمر بالنداء"],
              cellsEn: ["Caller-saved", "The rest", "Call may destroy"],
            },
            {
              cellsAr: ["وسائط", "rdi,rsi,rdx,rcx,r8,r9", "بالترتيب"],
              cellsEn: ["Arguments", "rdi,rsi,rdx,rcx,r8,r9", "In order"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قيمة في rcx عبر نداء",
          en: "Value in rcx across a call",
        },
        body: {
          ar: "قد تدمر شرعيًا؛ انقلها لمحفوظ أو مكدس قبل call.",
          en: "May be legally destroyed; move to saved/stack before call.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "محاذاة مكسورة تنهار بعيدًا",
          en: "Broken alignment crashes far away",
        },
        body: {
          ar: "الانهيار داخل مكتبة متجهية لا عند ندائك؛ احسب rsp%16 دائمًا.",
          en: "Crash inside vector library, not at your call; always compute rsp%16.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: رتب وسائط",
          en: "Exercise 1: order arguments",
        },
        prompt: {
          ar: "نادِ f(1,2,3,4,5,6) بتحميل السجلات الستة.",
          en: "Call f(1,2,3,4,5,6) loading six registers.",
        },
        requirements: {
          ar: ["rdi=1 حتى r9=6."],
          en: ["rdi=1 through r9=6."],
        },
        hint: {
          ar: "الترتيب المعلن.",
          en: "Declared order.",
        },
        solution: {
          language: "asm",
          code: "mov rdi,1\nmov rsi,2\nmov rdx,3\nmov rcx,4\nmov r8,5\nmov r9,6\ncall f",
          explanation: {
            ar: "وسائط مرتبة.",
            en: "Arguments ordered.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: محاذاة",
          en: "Exercise 2: alignment",
        },
        prompt: {
          ar: "دخول rsp%16=8 ودفعت 3 سجلات: هل تستطيع call مباشرة؟",
          en: "Entry rsp%16=8, pushed 3 registers: call directly?",
        },
        requirements: {
          ar: ["8-24 ≡ 0 mod 16."],
          en: ["8-24 ≡ 0 mod 16."],
        },
        hint: {
          ar: "احسب باقي القسمة.",
          en: "Compute remainder.",
        },
        solution: {
          language: "text",
          code: "(8 - 24) mod 16 = 0 -> aligned, call directly",
          explanation: {
            ar: "نعم محاذى.",
            en: "Yes aligned.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وسائط rdi-r9 وناتج rax وxmm للعائم.",
      "callee-saved تعاد وcaller-saved قد تدمر.",
      "قبل call: ‏rsp مضاعف 16.",
    ],
    takeawaysEn: [
      "Arguments rdi-r9, result rax, xmm for floating.",
      "Callee-saved restored; caller-saved may die.",
      "Before call: rsp multiple of 16.",
    ],
    glossary: [
      {
        term: "Calling convention",
        termAr: "اتفاقية استدعاء",
        definition: {
          ar: "عقد وسائط وناتج وحفظ سجلات.",
          en: "Contract for arguments, result, saving.",
        },
      },
      {
        term: "Callee-saved",
        termAr: "محفوظة من المستدعى",
        definition: {
          ar: "يعيدها المستدعى كما كانت.",
          en: "Callee restores them.",
        },
      },
      {
        term: "Stack alignment",
        termAr: "محاذاة مكدس",
        definition: {
          ar: "rsp مضاعف 16 قبل call.",
          en: "rsp multiple of 16 before call.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — System V call\n# mov rdi,40 / mov rsi,2 / call add2  -> rax=42",
    quiz: [
      {
        questionAr: "الوسيط الثالث الصحيح؟",
        questionEn: "Third integer argument?",
        optionsAr: ["rdx", "rcx", "r8", "rsi"],
        optionsEn: ["rdx", "rcx", "r8", "rsi"],
        answer: 0,
        explanationAr: "rdi,rsi,rdx.",
        explanationEn: "rdi,rsi,rdx.",
      },
      {
        questionAr: "أي سجل callee-saved؟",
        questionEn: "Which is callee-saved?",
        optionsAr: ["rcx", "r12", "rsi", "rax"],
        optionsEn: ["rcx", "r12", "rsi", "rax"],
        answer: 1,
        explanationAr: "r12-r15 محفوظة.",
        explanationEn: "r12-r15 saved.",
      },
      {
        questionAr: "قبل call يجب rsp؟",
        questionEn: "Before call rsp must be?",
        optionsAr: ["صفرًا", "مضاعف 8 فقط", "مضاعف 16", "فرديًا"],
        optionsEn: ["Zero", "Multiple of 8 only", "Multiple of 16", "Odd"],
        answer: 2,
        explanationAr: "محاذاة System V.",
        explanationEn: "System V alignment.",
      },
      {
        questionAr: "printf متغيرة: al يحمل؟",
        questionEn: "Variadic printf: al holds?",
        optionsAr: ["طول نص", "صفر دائمًا", "عدد وسائط", "عدد سجلات xmm"],
        optionsEn: [
          "String length",
          "Always zero",
          "Argument count",
          "Number of xmm registers",
        ],
        answer: 3,
        explanationAr: "للمتغيرة العائمة.",
        explanationEn: "For variadic floating.",
      },
    ],
  },
  {
    slug: "stack-frames-locals-alignment",
    titleAr:
      "إطارات المكدس والمتغيرات المحلية: rbp وإزاحات سالبة ومصفوفات محلية",
    titleEn: "Stack frames and locals: rbp, negative offsets, and local arrays",
    summaryAr:
      "مقدمة وخاتمة دالة قياسية، ومحليات عند [rbp-8]، ومحاذاة إطار، وحماية حدود مصفوفة محلية.",
    summaryEn:
      "Standard prologue/epilogue, locals at [rbp-8], frame alignment, and local array bounds safety.",
    duration: "70 دقيقة",
    source: "https://refspecs.linuxfoundation.org/elf/x86_64-abi-0.99.pdf",
    prerequisitesAr: ["اتفاقية استدعاء ومحاذاة.", "مكدس push/pop."],
    prerequisitesEn: ["Calling convention and alignment.", "Stack push/pop."],
    objectivesAr: [
      "بناء إطار بـrbp وقراءته.",
      "وضع محليات بإزاحات صحيحة.",
      "حساب حجم إطار محاذيًا.",
      "حماية مصفوفة محلية من تجاوز.",
    ],
    objectivesEn: [
      "Build and read an rbp frame.",
      "Place locals at correct offsets.",
      "Compute aligned frame size.",
      "Protect a local array from overflow.",
    ],
    explanationAr: [
      "مقدمة قياسية: push rbp ثم mov rbp,rsp ثم sub rsp,N للمحليات. الآن [rbp+16] أول وسيط مكدس، [rbp+8] عنوان عودة، [rbp] ‏rbp السابق، [rbp-8] أول محلي. خاتمة: leave (تعادل mov rsp,rbp ثم pop rbp) ثم ret. المترجم بـ-O2 يحذف rbp غالبًا ويعنون نسبة لـrsp؛ rbp للتصحيح وسلاسل إطارات.",
      "حجم الإطار يقرّب لمحاذاة النداءات الداخلية: دخول rsp%16=8، ودفع rbp يجعله 0، فاختر N مضاعف 16 لتبقى محاذيًا قبل call. محليان 8 بايتات يحتاجان 16 لا 16؟ محليان مجموعهما 16 أصلًا؛ محلي واحد يحتاج تقريبًا إلى 16 إن ناديت.",
      "مصفوفة محلية char buf[64] عند [rbp-64] تنمو نحو rbp؛ كتابة buf[64] وما بعدها تفسد rbp المحفوظ ثم عنوان العودة: ثغرة تجاوز مكدس كلاسيكية. دفاعات حديثة: كناري مكدس يكشف الفساد قبل ret، وNX يمنع تنفيذ البيانات، وحدود صريحة في الكود هي الدفاع الأول.",
      "لا تعيد عنوان محلي: إطاره يموت عند ret والمؤشر يتدلى. أعد قيمة أو اكتب في ذاكرة منادي أو كومة بملكية واضحة.",
    ],
    explanationEn: [
      "Standard prologue: push rbp, mov rbp,rsp, sub rsp,N for locals. Now [rbp+16] first stack argument, [rbp+8] return address, [rbp] saved rbp, [rbp-8] first local. Epilogue: leave (mov rsp,rbp; pop rbp) then ret. Compilers at -O2 often omit rbp addressing via rsp; rbp aids debugging and frame chains.",
      "Frame size rounds for inner-call alignment: entry rsp%16=8, pushing rbp makes 0, so pick N multiple of 16 to stay aligned before call. Two 8-byte locals total 16 already; one local rounds to 16 if you call.",
      "Local char buf[64] at [rbp-64] grows toward rbp; writing buf[64] and beyond corrupts saved rbp then return address: classic stack overflow. Modern defences: stack canary detects corruption before ret, NX blocks executing data, explicit bounds in code are first defence.",
      "Never return a local's address: its frame dies at ret and the pointer dangles. Return a value, write into caller memory, or heap with clear ownership.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "دالة بمحليين.",
            "شرح: (1) إطار rbp. (2) حجز 16 محاذيًا. (3) محلي عند -8 وآخر -16. (4) جمعهما ناتجًا. (5) leave/ret.",
          ],
          en: [
            "Function with two locals.",
            "Explanation: (1) rbp frame. (2) Reserve aligned 16. (3) Locals at -8 and -16. (4) Sum as result. (5) leave/ret.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "f:\n    push rbp\n    mov rbp, rsp\n    sub rsp, 16\n    mov [rbp-8], rdi\n    mov [rbp-16], rsi\n    mov rax, [rbp-8]\n    add rax, [rbp-16]\n    leave\n    ret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "f(40, 2) = 42",
        },
      },
      {
        title: {
          ar: "خريطة إطار",
          en: "Frame map",
        },
        paragraphs: {
          ar: [
            "ارسم الإطار قبل كتابته: عناوين عالية وسائط مكدس وعودة وrbp محفوظ ومحليات وعناوين منخفضة rsp. رسم واحد يمنع إزاحات خاطئة كثيرة.",
          ],
          en: [
            "Draw the frame before writing: high addresses stack args, return, saved rbp, locals, low rsp. One drawing prevents many offset bugs.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "[rbp+16] stack arg 7\n[rbp+8]  return address\n[rbp]    saved rbp\n[rbp-8]  local 1\n[rbp-16] local 2  <- rsp after sub 16",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "frame layout",
        },
      },
      {
        title: {
          ar: "تجاوز مصفوفة محلية دفاعيًا",
          en: "Local array overflow, defensively",
        },
        paragraphs: {
          ar: [
            "كتابة غير محدودة في buf محلية تصل لعنوان العودة. لا نعلم استغلالًا؛ نعلم منعًا: حدود حجم صريحة، ونسخ محدود، وكناري مترجم (-fstack-protector-strong افتراضي في توزيعات كثيرة)، واختبار مدخلات طويلة.",
          ],
          en: [
            "Unbounded writing into local buf reaches the return address. We teach prevention, not exploitation: explicit size bounds, bounded copies, compiler canary (-fstack-protector-strong default in many distros), and long-input tests.",
          ],
        },
        code: {
          language: "c",
          snippet:
            "char buf[64];\nif (len >= sizeof buf) return -1;  /* bound first */\nmemcpy(buf, src, len); buf[len] = '\\0';",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "overflow rejected before copy",
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "نسخ بلا حد في محلية",
          en: "Unbounded copy into a local",
        },
        body: {
          ar: "يفيض نحو عنوان العودة؛ حد الحجم قبل النسخ دائمًا واختبر أطول مدخل.",
          en: "Overflows toward return address; bound size before copying, test longest input.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة عنوان محلي",
          en: "Returning a local address",
        },
        body: {
          ar: "الإطار يموت عند ret فيتدلى المؤشر؛ أعد قيمة أو ذاكرة منادي.",
          en: "Frame dies at ret, pointer dangles; return value or caller memory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حجم إطار",
          en: "Exercise 1: frame size",
        },
        prompt: {
          ar: "ثلاثة محليات 8 بايتات ودالة تنادي أخرى بعد push rbp: كم sub؟",
          en: "Three 8-byte locals, calls another after push rbp: sub how much?",
        },
        requirements: {
          ar: ["24 تقرب لمضاعف 16: ‏32."],
          en: ["24 rounds to multiple of 16: 32."],
        },
        hint: {
          ar: "حاذِ قبل النداء.",
          en: "Align before call.",
        },
        solution: {
          language: "asm",
          code: "sub rsp, 32   ; 24 locals + 8 padding",
          explanation: {
            ar: "إطار محاذى.",
            en: "Aligned frame.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إزاحة",
          en: "Exercise 2: offset",
        },
        prompt: {
          ar: "أين عنوان العودة نسبة لـrbp بعد مقدمة قياسية؟",
          en: "Where is return address relative to rbp after standard prologue?",
        },
        requirements: {
          ar: ["[rbp+8]."],
          en: ["[rbp+8]."],
        },
        hint: {
          ar: "فوق rbp المحفوظ.",
          en: "Above saved rbp.",
        },
        solution: {
          language: "text",
          code: "[rbp+8]",
          explanation: {
            ar: "إزاحة +8.",
            en: "Offset +8.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إطار: push rbp وsub محاذى وleave/ret.",
      "محليات بإزاحات سالبة ترسم قبل الكتابة.",
      "حدود مصفوفة محلية دفاع أول وكناري شبكة أمان.",
    ],
    takeawaysEn: [
      "Frame: push rbp, aligned sub, leave/ret.",
      "Locals at negative offsets, drawn before writing.",
      "Local array bounds first defence, canary safety net.",
    ],
    glossary: [
      {
        term: "Prologue",
        termAr: "مقدمة دالة",
        definition: {
          ar: "بناء إطار وحفظ سجلات.",
          en: "Frame setup and saving.",
        },
      },
      {
        term: "Stack canary",
        termAr: "كناري مكدس",
        definition: {
          ar: "قيمة سرية تكشف تجاوزًا قبل ret.",
          en: "Secret value detecting overflow before ret.",
        },
      },
      {
        term: "Dangling pointer",
        termAr: "مؤشر متدلٍ",
        definition: {
          ar: "يشير لذاكرة ماتت صلاحيتها.",
          en: "Points to dead memory.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — frame with locals\n# push rbp / mov rbp,rsp / sub rsp,16\n# mov [rbp-8],rdi / mov [rbp-16],rsi / ... / leave / ret",
    quiz: [
      {
        questionAr: "أول محلي بعد مقدمة قياسية؟",
        questionEn: "First local after standard prologue?",
        optionsAr: ["[rbp-8]", "[rsp+16]", "[rbp]", "[rbp+8]"],
        optionsEn: ["[rbp-8]", "[rsp+16]", "[rbp]", "[rbp+8]"],
        answer: 0,
        explanationAr: "أسفل rbp المحفوظ.",
        explanationEn: "Below saved rbp.",
      },
      {
        questionAr: "leave تعادل؟",
        questionEn: "leave equals?",
        optionsAr: ["ret", "mov rsp,rbp ثم pop rbp", "push rbp", "sub rsp,16"],
        optionsEn: [
          "ret",
          "mov rsp,rbp then pop rbp",
          "push rbp",
          "sub rsp,16",
        ],
        answer: 1,
        explanationAr: "تفكيك إطار.",
        explanationEn: "Frame teardown.",
      },
      {
        questionAr: "تجاوز buf محلية يهدد؟",
        questionEn: "Local buf overflow threatens?",
        optionsAr: ["سجلات xmm", ".rodata", "عنوان العودة", "rip مباشرة فقط"],
        optionsEn: [
          "xmm registers",
          ".rodata",
          "Return address",
          "Only rip directly",
        ],
        answer: 2,
        explanationAr: "نحو أعلى الإطار.",
        explanationEn: "Toward frame top.",
      },
      {
        questionAr: "إعادة عنوان محلي؟",
        questionEn: "Returning local address?",
        optionsAr: [
          "سريعة ومطلوبة",
          "محمية بكناري",
          "آمنة",
          "مؤشر متدلٍ بعد ret",
        ],
        optionsEn: [
          "Fast and required",
          "Canary-protected",
          "Safe",
          "Dangling after ret",
        ],
        answer: 3,
        explanationAr: "الإطار يموت.",
        explanationEn: "Frame dies.",
      },
    ],
  },
  {
    slug: "strings-structs-offsets-alignment",
    titleAr: "النصوص والبنى بالتجميع: حلقة بايت وإزاحات حقول وحشو محاذاة",
    titleEn:
      "Strings and structs in assembly: byte loops, field offsets, alignment padding",
    summaryAr:
      "strlen بحلقة بايت، ووصول حقول بنية بإزاحات، وحشو محاذاة يفسر sizeof أكبر من مجموع الحقول.",
    summaryEn:
      "strlen byte loop, struct field access by offsets, and alignment padding explaining sizeof larger than field sum.",
    duration: "70 دقيقة",
    source: "https://refspecs.linuxfoundation.org/elf/x86_64-abi-0.99.pdf",
    prerequisitesAr: ["حلقات وعنونة بإزاحة.", "أحجام أنواع ومحاذاة بمدخل."],
    prerequisitesEn: [
      "Loops and displacement addressing.",
      "Type sizes and alignment intro.",
    ],
    objectivesAr: [
      "كتابة strlen ونسخ محدود بأمان.",
      "حساب إزاحات حقول بنية مع حشو.",
      "قراءة sizeof وتفسيره.",
      "ترتيب حقول لتقليل حشو بوعي.",
    ],
    objectivesEn: [
      "Write strlen and bounded copy safely.",
      "Compute struct field offsets with padding.",
      "Read and explain sizeof.",
      "Order fields to reduce padding deliberately.",
    ],
    explanationAr: [
      "نص C بايتات تنتهي بصفر. strlen: مؤشر يمشي وعداد حتى بايت صفر. كل بايت يقرأ بـmovzx أو cmp byte ptr. نص بلا صفر ختامي قراءة خارج الحدود حتى صدفة صفر: لهذا واجهات محدودة الحجم أأمن.",
      "بنية حقولها بإزاحات ثابتة من البداية: struct { char c; long x; int y; } إزاحاتها c=0 ثم حشو 7 ثم x=8 ثم y=16 ثم حشو ختامي 4 ليصبح sizeof=24 (مضاعف محاذاة أكبر حقل 8). الوصول بالتجميع [rdi+8] لقراءة x.",
      "ترتيب الحقول تنازليًا بالحجم يقلل الحشو: long ثم int ثم char يعطي 16 بدل 24. لكن ترتيبًا يخدم قراءة بشرية أو بروتوكولًا شبكيًا قد يفرض نفسه؛ قس ولا تعبث ببنى بروتوكول.",
      "نسخ بنية كاملة قد يكون تعليمات متجهية أو rep movsb؛ المترجم يختار حسب الحجم. rep movsb تاريخيًا بطيئة وصارت سريعة بميزات حديثة؛ لا تحكم بذاكرة قديمة، قس على عتادك.",
    ],
    explanationEn: [
      "A C string is bytes ending in zero. strlen: walking pointer and counter until a zero byte. Each byte read with movzx or cmp byte ptr. A string without terminator reads out of bounds until a chance zero: hence size-bounded interfaces are safer.",
      "Struct fields sit at fixed offsets: struct { char c; long x; int y; } offsets c=0, padding 7, x=8, y=16, tail padding 4, sizeof=24 (multiple of largest alignment 8). Assembly access [rdi+8] reads x.",
      "Ordering fields by descending size reduces padding: long, int, char gives 16 not 24. But human readability or a wire protocol may dictate order; measure, and never shuffle protocol structs.",
      "Whole-struct copy may be vector instructions or rep movsb; compiler chooses by size. rep movsb was historically slow, now fast on modern features; do not judge by old memory, measure on your hardware.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "strlen بحلقة بايت.",
            "شرح: (1) صفر العداد. (2) قارن بايتًا عند rdi+rax بصفر. (3) إن صفر انتهى. (4) زد العداد وكرر.",
          ],
          en: [
            "strlen byte loop.",
            "Explanation: (1) Zero counter. (2) Compare byte at rdi+rax with zero. (3) If zero, done. (4) Increment and repeat.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "my_strlen:\n    xor eax, eax\n.loop:\n    cmp byte ptr [rdi + rax], 0\n    je .done\n    inc rax\n    jmp .loop\n.done:\n    ret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: 'my_strlen("Sanad") = 5',
        },
      },
      {
        title: {
          ar: "إزاحات بنية وحشو",
          en: "Struct offsets and padding",
        },
        paragraphs: {
          ar: [
            "تحقق بـC: اطبع sizeof وإزاحات offsetof. أرقام حقيقية بقواعد محاذاة System V على x86-64.",
          ],
          en: [
            "Verify in C: print sizeof and offsetof. Real numbers under System V alignment on x86-64.",
          ],
        },
        code: {
          language: "c",
          snippet:
            "struct S { char c; long x; int y; };\n/* offsetof: c=0 x=8 y=16, sizeof=24 */\nstruct T { long x; int y; char c; };\n/* offsetof: x=0 y=8 c=12, sizeof=16 */",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "S: 24 bytes, T: 16 bytes",
        },
      },
      {
        title: {
          ar: "وصول حقول بالتجميع",
          en: "Field access in assembly",
        },
        paragraphs: {
          ar: [
            "قراءة s->x وجمع s->y: إزاحتان وحجمان مختلفان. خطأ إزاحة واحدة يقرأ حشوًا أو حقلًا آخر بصمت؛ ولّد إزاحات من offsetof في اختبار لا من ذاكرة.",
          ],
          en: [
            "Read s->x and add s->y: two offsets, two sizes. One offset error silently reads padding or another field; generate offsets from offsetof in a test, not memory.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "mov rax, [rdi + 8]        ; s->x (long)\nmovsxd rcx, dword ptr [rdi + 16]  ; s->y (int, sign-extend)\nadd rax, rcx\nret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "x + y with correct sizes",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نص بلا صفر ختامي",
          en: "String without terminator",
        },
        body: {
          ar: "strlen تقرأ خارج الحدود؛ فضل واجهات بطول صريح عند حدود ثقة.",
          en: "strlen reads out of bounds; prefer explicit-length interfaces at trust boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "sizeof ليست مجموع حقول",
          en: "sizeof is not field sum",
        },
        body: {
          ar: "حشو محاذاة يضيف بايتات؛ احسب بـoffsetof لا بجمع ذهني.",
          en: "Alignment padding adds bytes; compute with offsetof, not mental sum.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إزاحات",
          en: "Exercise 1: offsets",
        },
        prompt: {
          ar: "struct { int a; char b; long c; } ما إزاحة c وsizeof؟",
          en: "struct { int a; char b; long c; }: offset of c and sizeof?",
        },
        requirements: {
          ar: ["a=0,b=4,حشو,c=8,sizeof=16."],
          en: ["a=0,b=4,padding,c=8,sizeof=16."],
        },
        hint: {
          ar: "محاذاة long ثمانية.",
          en: "long alignment eight.",
        },
        solution: {
          language: "text",
          code: "offsetof(c)=8, sizeof=16",
          explanation: {
            ar: "8 و16.",
            en: "8 and 16.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نسخ محدود",
          en: "Exercise 2: bounded copy",
        },
        prompt: {
          ar: "لماذا تفضل نسخًا بطول أقصى على strcpy؟",
          en: "Why prefer max-length copy over strcpy?",
        },
        requirements: {
          ar: ["يمنع تجاوز وجهة."],
          en: ["Prevents destination overflow."],
        },
        hint: {
          ar: "حد صريح قبل كتابة.",
          en: "Explicit bound before writing.",
        },
        solution: {
          language: "text",
          code: "Bounded copy stops at destination capacity; strcpy trusts source terminator",
          explanation: {
            ar: "أمان حدود.",
            en: "Bounds safety.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نص صفر ختامي وحلقة بايت وحدود صريحة أأمن.",
      "حقول بإزاحات وحشو محاذاة يفسر sizeof.",
      "إزاحات من offsetof لا من ذاكرة.",
    ],
    takeawaysEn: [
      "Zero-terminated strings, byte loops, explicit bounds safer.",
      "Fields by offsets; padding explains sizeof.",
      "Offsets from offsetof, not memory.",
    ],
    glossary: [
      {
        term: "Padding",
        termAr: "حشو",
        definition: {
          ar: "بايتات فراغ لمحاذاة حقل.",
          en: "Gap bytes aligning a field.",
        },
      },
      {
        term: "offsetof",
        termAr: "إزاحة حقل",
        definition: {
          ar: "بعد حقل عن بداية بنية.",
          en: "Field distance from struct start.",
        },
      },
      {
        term: "Alignment",
        termAr: "محاذاة",
        definition: {
          ar: "عنوان مضاعف حجم النوع غالبًا.",
          en: "Address multiple of type size, usually.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — strlen loop\n# xor eax,eax / .loop: cmp byte ptr [rdi+rax],0 / je .done / inc rax / jmp .loop",
    quiz: [
      {
        questionAr: "sizeof struct{char;long;int}؟",
        questionEn: "sizeof struct{char;long;int}?",
        optionsAr: ["24", "20", "13", "16"],
        optionsEn: ["24", "20", "13", "16"],
        answer: 0,
        explanationAr: "حشو حتى 24.",
        explanationEn: "Padding to 24.",
      },
      {
        questionAr: "إزاحة x في نفس البنية؟",
        questionEn: "Offset of x in same struct?",
        optionsAr: ["1", "8", "4", "16"],
        optionsEn: ["1", "8", "4", "16"],
        answer: 1,
        explanationAr: "بعد حشو 7.",
        explanationEn: "After 7 padding.",
      },
      {
        questionAr: "strlen على بلا صفر؟",
        questionEn: "strlen without terminator?",
        optionsAr: [
          "تنهار دائمًا فورًا",
          "تتوقف عند حد",
          "تقرأ خارج حدود",
          "تعيد -1",
        ],
        optionsEn: [
          "Always crashes instantly",
          "Stops at bound",
          "Reads out of bounds",
          "Returns -1",
        ],
        answer: 2,
        explanationAr: "حتى صفر صدفة.",
        explanationEn: "Until chance zero.",
      },
      {
        questionAr: "ترتيب حقول تنازلي الحجم؟",
        questionEn: "Descending-size field order?",
        optionsAr: ["يغير معنى", "ممنوع", "يزيد حشو", "يقلل حشو غالبًا"],
        optionsEn: [
          "Changes meaning",
          "Forbidden",
          "More padding",
          "Usually less padding",
        ],
        answer: 3,
        explanationAr: "تعبئة أكفأ.",
        explanationEn: "Tighter packing.",
      },
    ],
  },
];
