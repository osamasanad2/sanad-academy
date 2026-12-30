import type { CourseLesson } from "@/data/course-types";

export const digitalForensicsUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-digital-forensics-legal-frame",
    titleAr:
      "ما الجنائيات الرقمية؟ (Digital Forensics) الإطار القانوني والأخلاقي من الصفر",
    titleEn: "What Is Digital Forensics? The Legal and Ethical Frame from Zero",
    summaryAr:
      "الجنائيات الرقمية (Digital Forensics) هي علم جمع الأدلة الرقمية وحفظها وتحليلها وتقديمها بطريقة تقبلها جهة تحقيق أو محكمة. في هذا الدرس من الصفر المطلق تفهم الفرق بين المحقق والهاكر، ومبدأ «لا تلمس الأصل»، وسلسلة الحيازة (Chain of Custody)، وتبني أول سجل حيازة وبصمة رقمية بيدك.",
    summaryEn:
      "Digital forensics is the science of collecting, preserving, analyzing, and presenting digital evidence so an investigation or court can trust it. From absolute zero you learn investigator vs hacker, the 'never touch the original' principle, chain of custody, and you build your first custody log and hash by hand.",
    duration: "70 دقيقة",
    source: "https://www.nist.gov/programs-projects/digital-forensics",
    prerequisitesAr: [
      "لا خلفية سابقة: كل مصطلح يُشرح عربيًا وإنجليزيًا عند أول ظهوره.",
      "حاسوب بطرفية (Terminal) وPython 3 لتشغيل المثال الأول.",
    ],
    prerequisitesEn: [
      "No prior background: every term is explained in Arabic and English at first use.",
      "A computer with a terminal and Python 3 for the first example.",
    ],
    objectivesAr: [
      "تعريف الجنائيات الرقمية وتمييزها عن الاستجابة للحوادث واختبار الاختراق.",
      "شرح مبادئ: التصريح القانوني، العمل على نسخة، التوثيق، وقابلية إعادة الإنتاج.",
      "بناء سجل سلسلة حيازة (Chain of Custody) كامل لقطعة دليل واحدة.",
      "حساب بصمة SHA-256 لملف وتفسير معناها كدليل سلامة.",
      "تسمية مراحل القضية: التعرف، الجمع، الحفظ، التحليل، العرض.",
    ],
    objectivesEn: [
      "Define digital forensics and distinguish it from incident response and penetration testing.",
      "Explain authorization, work-on-a-copy, documentation, and reproducibility.",
      "Build a complete chain-of-custody log for one evidence item.",
      "Compute a SHA-256 hash and explain it as integrity proof.",
      "Name the case phases: identification, collection, preservation, analysis, presentation.",
    ],
    explanationAr: [
      "تخيل محققًا في مسرح جريمة تقليدي: لا يمسح البصمات بيده، يصور كل شيء قبل لمسه، يضع كل قطعة في كيس مرقم، ويكتب من لمسها ومتى. الجنائيات الرقمية (Digital Forensics) هي الفكرة نفسها على الحواسيب والهواتف والشبكات: الدليل الرقمي (Digital Evidence) هو أي معلومة مخزنة أو منقولة رقميًا يمكن أن تثبت أو تنفي واقعة: ملف، رسالة، سجل دخول، صورة، أو حتى وقت حذف ملف. الفرق الخطير أن الدليل الرقمي هش: مجرد فتح ملف يغير وقت وصوله، وتشغيل حاسوب يكتب آلاف التغييرات. لذلك المحقق الجيد لا «يستكشف» الجهاز الأصلي أبدًا؛ يوثق، يصور نسخة مطابقة بتًا ببت (Forensic Image)، ثم يحلل النسخة فقط.",
      "ثلاثة أسئلة تحكم كل خطوة. أولًا: هل لدي تصريح قانوني صريح (Authorization)؟ فحص جهاز لا تملكه دون إذن مالكه أو أمر قضائي قد يكون جريمة، ويجعل الدليل مرفوضًا. في هذا الكورس كل التدريب على أجهزة وصور تملكها أو بيئات مختبر مصممة للتدريب. ثانيًا: هل غيّرت الدليل؟ مبدأ لوكارد الشهير يقول كل تماس يترك أثرًا؛ مهمتك تقليل أثرك وتوثيقه. ثالثًا: هل يستطيع محقق آخر إعادة خطواتي والوصول للنتيجة نفسها؟ هذه قابلية إعادة الإنتاج (Reproducibility) هي ما يفرق العلم عن الانطباع، وهي أساس قبول الدليل في المحكمة إلى جانب سلامته وموثوقية الأداة.",
      "سلسلة الحيازة (Chain of Custody) هي السجل الذي يثبت أين كان الدليل ومن لمسه منذ لحظة ضبطه حتى عرضه: رقم القضية، وصف القطعة ورقمها التسلسلي، من سلّم ومن استلم، التاريخ والوقت، والغرض من كل نقل. أي فجوة في السلسلة تفتح باب الطعن: «ربما عُبث بالقرص في تلك الليلة». يرافقها البصمة الرقمية (Hash): قيمة قصيرة محسوبة من محتوى الملف أو الصورة؛ إن تغير بت واحد تغيرت البصمة كليًا، فنثبت أن النسخة التي حللناها هي نفسها التي جمعناها. مراحل العمل القياسية خمس: التعرف على مصادر الدليل، جمعه، حفظه، تحليله، ثم عرض النتائج في تقرير واضح يفهمه غير التقني.",
    ],
    explanationEn: [
      "Picture a traditional crime-scene investigator: they do not wipe fingerprints with a hand; they photograph everything before touching it, bag each item with a number, and record who handled it and when. Digital forensics is the same idea on computers, phones, and networks: digital evidence is any stored or transmitted digital information that can prove or disprove a fact — a file, a message, a login record, a photo, even the time a file was deleted. The dangerous difference is fragility: merely opening a file changes its access time, and booting a computer writes thousands of changes. So a good investigator never 'explores' the original device; they document, make a bit-for-bit forensic image, and analyze only the copy.",
      "Three questions govern every step. First: do I have explicit legal authorization? Examining a device you do not own without the owner's permission or a court order can be a crime and makes evidence inadmissible. In this course all practice is on devices and images you own or lab environments built for training. Second: did I change the evidence? Locard's famous principle says every contact leaves a trace; your job is to minimize and document yours. Third: could another investigator repeat my steps and reach the same result? This reproducibility is what separates science from impression, and underlies court admissibility alongside integrity and tool reliability.",
      "Chain of custody is the record proving where evidence was and who touched it from seizure to presentation: case number, item description and serial, who handed over and who received, date and time, and the purpose of each transfer. Any gap invites challenge: 'perhaps the disk was tampered with that night.' It pairs with a hash: a short value computed from file or image content; change one bit and the hash changes completely, proving the copy analyzed is the copy collected. The standard phases are five: identification of evidence sources, collection, preservation, analysis, and presentation in a report a non-technical reader can follow.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أول نجاح عملي — بصمة وسجل حيازة بيدك",
          en: "From zero: first success — a hash and custody log by hand",
        },
        paragraphs: {
          ar: [
            "قبل أي أداة احترافية، افهم الفكرة بمثال صغير يعمل فعلًا. (1) نكتب ملف دليل تجريبيًا أنت أنشأته بنفسك. (2) نحسب بصمته SHA-256 (خوارزمية بصمة تنتج 64 حرفًا ست عشريًا). (3) نطبع البصمة والحجم. (4) نغيّر حرفًا واحدًا ونعيد الحساب لنرى بصمة مختلفة كليًا. شغّل الكود ثم غيّر كلمة واحدة في النص ولاحظ: لا علاقة ظاهرة بين البصمتين رغم أن التغيير حرف واحد — هذا مقصود، ويسمى تأثير الانهيار (Avalanche Effect).",
            "تجهيز الأدوات: ثبّت Python من python.org، وافتح الطرفية واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. أنشئ مجلدًا خاصًا للتدريب باسم df-lab ولا تعمل أبدًا على ملفاتك الشخصية الحقيقية في التمارين.",
          ],
          en: [
            "Before any professional tool, grasp the idea with a small example that really runs. (1) Write a sample evidence file you created yourself. (2) Compute its SHA-256 hash (a hashing algorithm producing 64 hex characters). (3) Print hash and size. (4) Change one character and recompute to see a completely different hash. Run it, then change one word and observe: no visible relation between the two hashes despite a one-character change — that is intentional, called the avalanche effect.",
            "Tooling: install Python from python.org, open a terminal, run python3 --version; a version number means you are ready. Create a dedicated df-lab folder and never practice on your real personal files.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# بصمة ملف دليل تجريبي أنشأته بنفسك\nimport hashlib\ndata = b'Sanad Academy forensic sample\\nCase: DF-001\\n'\nprint('sha256', hashlib.sha256(data).hexdigest())\nprint('size', len(data))\n# تغيير حرف واحد فقط: إضافة x في النهاية\nprint('tampered', hashlib.sha256(data + b'x').hexdigest()[:16] + '...')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) نستورد مكتبة البصمات. (2) بيانات الملف التجريبي 43 بايت. (3) نحسب SHA-256 ونطبعها ست عشريًا. (4) الحجم. (5) بصمة النسخة المعدلة بحرف واحد تبدأ 8b6ac303 مختلفة تمامًا عن الأصلية e69fdd4d: هكذا نكشف أي عبث.",
            en: "Line by line: (1) import the hashing library. (2) the 43-byte sample file data. (3) compute and print SHA-256 in hex. (4) size. (5) the one-character-tampered hash starts 8b6ac303, wholly different from the original e69fdd4d: that is how tampering is detected.",
          },
          expectedOutput:
            "sha256 e69fdd4d9076fd89480849d3cbe41a565d43defc85c9b9160af7a4d38daf314c\nsize 43\ntampered 8b6ac3036f875a86...",
        },
      },
      {
        title: {
          ar: "من يفعل ماذا؟ الجنائيات وجيرانها",
          en: "Who does what? Forensics and its neighbours",
        },
        paragraphs: {
          ar: [
            "يخلط كثيرون بين أدوار متجاورة. المستجيب للحوادث (Incident Responder) يوقف النزيف الآن: يعزل خادمًا مخترقًا ويعيد الخدمة. المحقق الجنائي يجيب لاحقًا وبدقة قابلة للدفاع: ماذا حدث، من، متى، وبأي دليل؟ مختبر الاختراق (Penetration Tester) يهاجم بتصريح ليجد الثغرات قبل المهاجم. قد يجتمع الدوران في شخص واحد في حادث صغير، لكن الهدف يختلف: السرعة في الاستجابة، والدقة والتوثيق في الجنائيات. قرار متسرع في الاستجابة — كإعادة تشغيل جهاز — قد يدمر دليلًا يحتاجه التحقيق، لذا ينسق الفريقان منذ الدقيقة الأولى.",
            "القبول في المحكمة (Admissibility) يختلف باختلاف البلد والقضية، ولا يقدم هذا الكورس استشارة قانونية؛ لكن المبادئ العالمية ثابتة تقريبًا: جمع مشروع بتصريح، سلامة مثبتة بالبصمات وسلسلة الحيازة، أدوات موثوقة معروفة ومختبرة، منهجية موثقة قابلة لإعادة الإنتاج، وخبير يستطيع شرح كل خطوة بلغة بسيطة. إن سقط ركن واحد اهتز الدليل كله مهما كانت النتيجة التقنية صحيحة.",
          ],
          en: [
            "Many confuse neighbouring roles. The incident responder stops the bleeding now: isolate a compromised server, restore service. The forensic investigator answers later, defensibly: what happened, who, when, on what evidence? The penetration tester attacks with authorization to find flaws first. One person may wear two hats in a small incident, but goals differ: speed in response, precision and documentation in forensics. A hasty response decision — rebooting a machine — can destroy evidence the investigation needs, so the teams coordinate from minute one.",
            "Admissibility varies by country and case, and this course is not legal advice; but near-universal principles hold: lawful authorized collection, integrity proven by hashes and chain of custody, reliable tested tools, a documented reproducible method, and an expert who can explain each step plainly. If one pillar falls, the whole evidence shakes however correct the technical result.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي دور وأي هدف؟",
            en: "Decision: which role, which goal?",
          },
          headers: {
            ar: ["الموقف", "الدور الأول", "الهدف الحاكم"],
            en: ["Situation", "First role", "Governing goal"],
          },
          rows: [
            {
              cellsAr: [
                "خادم يسرّب بيانات الآن",
                "استجابة حوادث (IR)",
                "إيقاف الضرر مع حفظ الدليل قدر الإمكان",
              ],
              cellsEn: [
                "Server leaking data now",
                "Incident response",
                "Stop harm while preserving evidence",
              ],
            },
            {
              cellsAr: [
                "موظف متهم بتسريب ملفات قبل شهر",
                "جنائيات رقمية",
                "إثبات أو نفي موثق قابل للعرض",
              ],
              cellsEn: [
                "Employee accused of leaking files last month",
                "Digital forensics",
                "Documented proof or disproof, presentable",
              ],
            },
            {
              cellsAr: [
                "شركة تريد معرفة ثغراتها قبل إطلاق",
                "اختبار اختراق مصرح",
                "اكتشاف الثغرات لا جمع أدلة قضية",
              ],
              cellsEn: [
                "Company wants flaws found before launch",
                "Authorized pen test",
                "Find weaknesses, not case evidence",
              ],
            },
            {
              cellsAr: [
                "جهاز شخص آخر دون إذنه",
                "لا أحد — توقف",
                "لا تصريح يعني لا فحص إطلاقًا",
              ],
              cellsEn: [
                "Someone else's device, no permission",
                "Nobody — stop",
                "No authorization means no examination",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سجل الحيازة عمليًا: من الورقة إلى الملف",
          en: "Custody log in practice: from paper to file",
        },
        paragraphs: {
          ar: [
            "كل قطعة دليل تحمل ملصقًا: رقم القضية، رقم القطعة، الوصف، الرقم التسلسلي إن وجد، اسم من ضبطها وتاريخ ووقت الضبط ومكانه. وكل نقل بعد ذلك سطر جديد في السجل: من، إلى، متى، لماذا، وتوقيع أو تأكيد استلام. في المختبرات الصغيرة يكفي جدول منظم محفوظ مع ملف القضية؛ المهم ألا توجد فجوة زمنية بلا مسؤول معروف. صوّر الجهاز وحالته وشاشته إن كانت تعمل قبل أي لمس، ودوّن الوقت الذي يظهره الجهاز مقابل وقتك الحقيقي — فرق الساعة قد يفسر لاحقًا تناقضًا ظاهريًا في الخط الزمني.",
            "قاعدة عملية ترافقك طوال الكورس: وثّق كأن شخصًا معاديًا سيقرأ ملاحظاتك بعد سنة ويبحث عن ثغرة، واشرح كأن قاضيًا ذكيًا بلا خلفية تقنية سيقرأ تقريرك. هذان القارئان معًا يصنعان محققًا محترفًا.",
          ],
          en: [
            "Every evidence item carries a label: case number, item number, description, serial if any, who seized it, date, time, and place. Every later transfer is a new log line: from, to, when, why, and a signature or receipt confirmation. In small labs a disciplined table kept with the case file suffices; what matters is no time gap without a known custodian. Photograph the device, its state, and its screen if on, before touching anything, and note the device clock versus your real time — a clock offset may later explain an apparent timeline contradiction.",
            "A practical rule for the whole course: document as if a hostile reader will audit your notes in a year hunting for a gap, and explain as if a smart judge with no technical background will read your report. Those two readers together make a professional investigator.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# سجل سلسلة حيازة بسيط لقطعة واحدة\nlog = [\n ('2026-01-05 09:00', 'ضبط', 'المحقق أ', 'قرص DF-001-01 صُوّر وخُتم'),\n ('2026-01-05 11:30', 'نقل', 'المختبر', 'استلام مع بصمة مطابقة'),\n ('2026-01-06 08:15', 'تحليل', 'المحقق ب', 'العمل على صورة لا الأصل'),\n]\nfor t, action, who, note in log:\n    print(t, '|', action, '|', who, '|', note)",
          explanation: {
            ar: "ثلاثة أسطر تغطي حياة القطعة بلا فجوة: ضبط، نقل للمختبر، تحليل على صورة. أي فترة بلا سطر هي سؤال سيُطرح عليك لاحقًا.",
            en: "Three lines cover the item's life with no gap: seizure, transfer to lab, analysis on an image. Any period without a line is a question you will be asked later.",
          },
          expectedOutput:
            "2026-01-05 09:00 | ضبط | المحقق أ | قرص DF-001-01 صُوّر وخُتم\n2026-01-05 11:30 | نقل | المختبر | استلام مع بصمة مطابقة\n2026-01-06 08:15 | تحليل | المحقق ب | العمل على صورة لا الأصل",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة لا تُكسر: التصريح أولًا",
            en: "Unbreakable rule: authorization first",
          },
          body: {
            ar: "لا تفحص أي جهاز أو حساب أو شبكة لا تملكها دون تصريح صريح موثق من مالكها أو جهة مختصة. الفضول ليس تصريحًا، وحسن النية لا يصلح دليلًا جُمع بغير حق.",
            en: "Never examine a device, account, or network you do not own without explicit documented authorization from its owner or a competent authority. Curiosity is not authorization, and good intent does not fix unlawfully collected evidence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: «ألقي نظرة سريعة» على الجهاز الأصلي",
          en: "Mistake: a 'quick look' at the original device",
        },
        body: {
          ar: "فتح الملفات وتشغيل البرامج يغير الأوقات والسجلات وربما يفعّل حذفًا أو تشفيرًا. وثّق وصوّر وانسخ أولًا، ثم انظر في النسخة.",
          en: "Opening files and running programs changes times and logs and may trigger deletion or encryption. Document, photograph, image first — then look at the copy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توثيق من الذاكرة في نهاية اليوم",
          en: "Mistake: documenting from memory at day's end",
        },
        body: {
          ar: "الأوقات والأسماء تختلط، والسجل المتأخر يبدو مفبركًا حتى لو كان صادقًا. اكتب أثناء العمل، وصحح بخط واحد وتوقيع لا بمحو.",
          en: "Times and names blur, and a late log looks fabricated even when honest. Write during the work; correct with a single line and initials, never erasure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين إثبات حدوث فعل وإثبات فاعله",
          en: "Mistake: confusing proving an act with proving its actor",
        },
        body: {
          ar: "الدليل قد يثبت أن ملفًا نُسخ من حساب، لا أن صاحب الحساب شخصيًا فعلها. اذكر حدود الدليل صراحة في كل استنتاج.",
          en: "Evidence may prove a file was copied from an account, not that the account owner personally did it. State evidence limits explicitly in every conclusion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سجل حيازة لقضية تجريبية",
          en: "Exercise: custody log for a practice case",
        },
        prompt: {
          ar: "اختر جهازًا تملكه (قرصًا خارجيًا قديمًا مثلًا) واكتب له ملصق دليل وسجل حيازة من خمسة أسطر: ضبط، نقل، تصوير، تحليل، إرجاع أو حفظ.",
          en: "Pick a device you own (an old external drive) and write its evidence label plus a five-line custody log: seizure, transfer, imaging, analysis, return or storage.",
        },
        requirements: {
          ar: [
            "رقم قضية وقطعة ووصف ورقم تسلسلي أو علامة مميزة.",
            "كل سطر: وقت، من، إلى، غرض — بلا فجوات زمنية مجهولة.",
          ],
          en: [
            "Case and item numbers, description, serial or distinguishing mark.",
            "Each line: time, from, to, purpose — no unexplained time gaps.",
          ],
        },
        hint: {
          ar: "اسأل نفسك: لو سُئلت بعد سنة أين كان القرص ليلة الثلاثاء، هل يجيب سجلي؟",
          en: "Ask: if questioned in a year where the drive was on Tuesday night, does my log answer?",
        },
        solution: {
          language: "bash",
          code: "cat > custody.txt <<'EOF'\nCase DF-001 Item 01: external HDD, label LAB-01\n2026-01-05 09:00 seized by A, photographed, sealed\n2026-01-05 11:30 transferred A -> lab, seal intact\n2026-01-06 08:15 imaged by B, hash recorded\n2026-01-06 12:00 original to safe, analysis on image\nEOF\ncat custody.txt",
          explanation: {
            ar: "سجل قصير لكنه مغلق: كل انتقال له مسؤول ووقت وغرض، والأصل في الخزنة بينما التحليل على الصورة.",
            en: "A short but closed log: every transfer has a custodian, time, and purpose; the original sits in a safe while analysis uses the image.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكشف العبث بالبصمة",
          en: "Exercise: detect tampering by hash",
        },
        prompt: {
          ar: "أنشئ ملفًا نصيًا، احسب بصمته SHA-256، ثم عدّل حرفًا واحدًا واحسب مجددًا، واشرح بجملة لماذا لا تكفي مقارنة الحجم أو وقت التعديل.",
          en: "Create a text file, hash it with SHA-256, change one character, hash again, and explain in one sentence why size or modification time comparison is not enough.",
        },
        requirements: {
          ar: [
            "بصمتان كاملتان مسجلتان مع اسم الملف.",
            "جملة تفسير تذكر أن الحجم والوقت قابلان للتزوير أو التطابق صدفة.",
          ],
          en: [
            "Two full hashes recorded with the filename.",
            "One sentence noting size and time can be forged or coincide by chance.",
          ],
        },
        hint: {
          ar: "في لينكس: sha256sum file.txt وفي بايثون مكتبة hashlib.",
          en: "On Linux: sha256sum file.txt; in Python: the hashlib library.",
        },
        solution: {
          language: "bash",
          code: "printf 'evidence note\\n' > note.txt\nsha256sum note.txt\nprintf 'evidence note!\\n' > note.txt\nsha256sum note.txt",
          explanation: {
            ar: "تغيير حرف واحد قلب البصمة كليًا؛ لهذا البصمة دليل سلامة والحجم وحده ليس كذلك.",
            en: "One changed character flipped the hash completely; that is why a hash proves integrity and size alone does not.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجنائيات الرقمية علم دليل: جمع مشروع، حفظ سليم، تحليل موثق، عرض مفهوم.",
      "لا تلمس الأصل: وثّق وصوّر واعمل على صورة مطابقة دائمًا.",
      "سلسلة الحيازة والبصمة معًا يثبتان أن الدليل لم يُعبث به.",
      "التصريح القانوني شرط قبل أي فحص، والتدريب على ما تملكه فقط.",
      "اذكر حدود الدليل: إثبات الفعل لا يعني تلقائيًا إثبات الفاعل.",
    ],
    takeawaysEn: [
      "Digital forensics is evidence science: lawful collection, sound preservation, documented analysis, clear presentation.",
      "Never touch the original: document, photograph, and always work on an image.",
      "Chain of custody plus hashing prove evidence was not tampered with.",
      "Legal authorization comes before any examination; practice only on what you own.",
      "State evidence limits: proving an act does not automatically prove the actor.",
    ],
    glossary: [
      {
        term: "Digital Forensics",
        termAr: "الجنائيات الرقمية",
        definition: {
          ar: "علم جمع الأدلة الرقمية وحفظها وتحليلها وعرضها بموثوقية.",
          en: "Collecting, preserving, analyzing, and presenting digital evidence reliably.",
        },
      },
      {
        term: "Chain of Custody",
        termAr: "سلسلة الحيازة",
        definition: {
          ar: "سجل من لمس الدليل وأين كان ومتى منذ ضبطه حتى عرضه.",
          en: "Record of who handled evidence, where, and when, from seizure to presentation.",
        },
      },
      {
        term: "Hash (SHA-256)",
        termAr: "البصمة الرقمية",
        definition: {
          ar: "قيمة قصيرة من محتوى البيانات تكشف أي تغيير ولو ببت واحد.",
          en: "A short value from data content that reveals any change, even one bit.",
        },
      },
      {
        term: "Forensic Image",
        termAr: "الصورة الجنائية",
        definition: {
          ar: "نسخة مطابقة بتًا ببت من وسيط التخزين تُحلل بدل الأصل.",
          en: "A bit-for-bit copy of storage media analyzed instead of the original.",
        },
      },
      {
        term: "Authorization",
        termAr: "التصريح القانوني",
        definition: {
          ar: "إذن صريح موثق من المالك أو جهة مختصة قبل أي فحص.",
          en: "Explicit documented permission from the owner or authority before any examination.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أول بصمة وسجل حيازة\nimport hashlib\ndata = b'Sanad Academy forensic sample\\nCase: DF-001\\n'\nprint(hashlib.sha256(data).hexdigest())\nprint('custody: seized -> lab -> imaged -> safe')",
    quiz: [
      {
        questionAr:
          "محقق فتح ملفات الجهاز الأصلي «ليأخذ فكرة» قبل التصوير. ما المشكلة الأساسية؟",
        questionEn:
          "An investigator opened files on the original device 'to get an idea' before imaging. The core problem?",
        optionsAr: [
          "غيّر الدليل نفسه: أوقات وسجلات وربما محتوى",
          "استهلك بطارية الجهاز دون داعٍ في مسرح الفحص الأول",
          "جعل الشاشة أكثر سطوعًا مما كانت عليه عند الضبط",
          "نسي أن يضع ملصقًا ملونًا جميلًا على غطاء الجهاز",
        ],
        optionsEn: [
          "He changed the evidence itself: times, logs, possibly content",
          "He drained the device battery unnecessarily at the scene",
          "He made the screen brighter than it was at seizure",
          "He forgot a nice colored label on the device cover",
        ],
        answer: 0,
        explanationAr:
          "أي تماس يغير الدليل الرقمي الهش؛ التوثيق والتصوير يسبقان أي استكشاف، والتحليل على النسخة فقط.",
        explanationEn:
          "Any contact alters fragile digital evidence; documentation and imaging come before exploration, and analysis uses the copy only.",
      },
      {
        questionAr: "ما وظيفة سلسلة الحيازة (Chain of Custody)؟",
        questionEn: "What is the function of chain of custody?",
        optionsAr: [
          "تسريع تحليل القرص بأدوات أحدث وأقوى",
          "إثبات أين كان الدليل ومن لمسه بلا فجوات",
          "تشفير الدليل حتى لا يقرأه إلا المحقق",
          "حذف الملفات غير المهمة من الصورة الجنائية مهما كانت الظروف والأدلة المتقاطعة الأخرى",
        ],
        optionsEn: [
          "Speeding disk analysis with newer stronger tools",
          "Proving where evidence was and who touched it, gap-free",
          "Encrypting evidence so only the investigator reads it",
          "Deleting unimportant files from the forensic image whatever the circumstances and other intersecting evidence",
        ],
        answer: 1,
        explanationAr:
          "السلسلة المغلقة تمنع الطعن بأن الدليل عُبث به في فترة مجهولة المسؤول.",
        explanationEn:
          "A closed chain blocks claims that evidence was tampered with during an unaccounted period.",
      },
      {
        questionAr:
          "بصمة SHA-256 لصورة قرص طابقت بصمة الأصل عند الجمع. ماذا يثبت ذلك؟",
        questionEn:
          "An image's SHA-256 matched the original's at collection. What does that prove?",
        optionsAr: [
          "أن المتهم هو من استخدم الجهاز شخصيًا",
          "أن كل ملفات القرص قانونية وسليمة المحتوى",
          "أن الأداة المستخدمة معتمدة في كل محاكم العالم في كل الحالات ودون أي استثناء أو سياق",
          "أن الصورة مطابقة للأصل لحظة الجمع والتحقق",
        ],
        optionsEn: [
          "That the accused personally used the device",
          "That every file on the disk is lawful in content",
          "That the tool is certified in every court worldwide in every case, without any exception or context",
          "The image matched the original at collection and verification",
        ],
        answer: 3,
        explanationAr:
          "البصمة تثبت السلامة والمطابقة، لا هوية الفاعل ولا مشروعية المحتوى.",
        explanationEn:
          "A hash proves integrity and match, not actor identity or content lawfulness.",
      },
      {
        questionAr:
          "زميل يعرض عليك فحص هاتف شريكه «لأنه يظن أنه يخفي شيئًا». التصرف الصحيح؟",
        questionEn:
          "A colleague asks you to examine their partner's phone 'because something is hidden'. Correct action?",
        optionsAr: [
          "الفحص سريعًا دون ترك أثر ثم إخباره بالنتيجة",
          "الرفض: لا تصريح من المالك ولا جهة مختصة",
          "نسخ الهاتف أولًا ثم طلب الإذن بعد الاطمئنان بصورة مطلقة لا تحتمل تفسيرًا بديلًا واحدًا",
          "فحص الرسائل فقط دون الصور احترامًا للخصوصية",
        ],
        optionsEn: [
          "Examine quickly leaving no trace, then report",
          "Refuse: no authorization from owner or authority",
          "Copy the phone first, ask permission afterwards in absolute terms allowing no alternative explanation at all",
          "Check messages only, not photos, for privacy",
        ],
        answer: 1,
        explanationAr:
          "لا تصريح يعني لا فحص؛ الفضول وحسن النية لا يصنعان إذنًا قانونيًا.",
        explanationEn:
          "No authorization means no examination; curiosity and good intent are not legal permission.",
      },
    ],
  },
  {
    slug: "evidence-types-order-of-volatility",
    titleAr:
      "أنواع الأدلة وترتيب التطاير (Order of Volatility): ماذا تجمع أولًا؟",
    titleEn: "Evidence Types and Order of Volatility: What to Collect First",
    summaryAr:
      "ليست كل الأدلة متساوية في العمر: ذاكرة الوصول العشوائي (RAM) تموت مع إطفاء الجهاز، والقرص يعيش سنوات. تتعلم تصنيف الأدلة وترتيب التطاير (Order of Volatility) وقرار «الجهاز يعمل: أطفئ أم أبقِ؟» وتبني قائمة جمع مرتبة لقضية تجريبية.",
    summaryEn:
      "Not all evidence ages equally: RAM dies at power-off, disks live for years. Learn evidence classification, the order of volatility, the 'machine is on: pull the plug or keep it running?' decision, and build an ordered collection list for a practice case.",
    duration: "65 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/86/final",
    prerequisitesAr: [
      "الدرس السابق: الإطار القانوني وسلسلة الحيازة والبصمة.",
      "فهم بسيط أن الحاسوب فيه ذاكرة مؤقتة وقرص دائم؛ يُشرح هنا من الصفر.",
    ],
    prerequisitesEn: [
      "Previous lesson: legal frame, chain of custody, hashing.",
      "A basic idea of temporary memory vs permanent disk; explained here from zero.",
    ],
    objectivesAr: [
      "تصنيف الأدلة: متطايرة ودائمة، ومباشرة وغير مباشرة، وأصل ونسخة.",
      "ترتيب الجمع من الأكثر تطايرًا إلى الأقل دون فقدان دليل.",
      "اتخاذ قرار الجهاز العامل: التقاط الذاكرة أم الإطفاء الفوري ولماذا.",
      "التعرف على مصادر: ذاكرة، قرص، شبكة، سحابة، أجهزة طرفية، ورق.",
      "بناء خطة جمع مكتوبة مرتبة بالأولوية والوقت التقديري.",
    ],
    objectivesEn: [
      "Classify evidence: volatile vs persistent, direct vs indirect, original vs copy.",
      "Order collection from most to least volatile without losing evidence.",
      "Decide on a running machine: capture memory or power off, and why.",
      "Recognize sources: memory, disk, network, cloud, peripherals, paper.",
      "Build a written collection plan ordered by priority and estimated time.",
    ],
    explanationAr: [
      "تخيل أنك وصلت مكتبًا والجهاز يعمل وشاشته مفتوحة على محادثة. إن أطفأته فورًا ماتت ذاكرة الوصول العشوائي (RAM: الذاكرة المؤقتة التي تحمل البرامج العاملة والاتصالات المفتوحة ومفاتيح التشفير أحيانًا) وضاع ما لم يُحفظ على القرص. وإن تركته يعمل فقد يعبث به مهاجم عن بُعد أو يعمل مؤقّت حذف. هذا التوتر هو قلب ترتيب التطاير (Order of Volatility): اجمع أولًا ما يختفي أسرع. الترتيب الكلاسيكي من RFC 3227: سجلات المعالج والذاكرة المخبئية، ثم RAM، ثم حالة الشبكة والعمليات العاملة، ثم القرص، ثم السجلات البعيدة والأرشيف، وأخيرًا الوسائط المادية والورق.",
      "الأدلة أنواع. المتطاير (Volatile) يضيع بالإطفاء أو مرور الوقت: RAM، الاتصالات الحالية، العمليات العاملة، محتوى الشاشة. الدائم (Persistent) يبقى: القرص، الهاتف، النسخ الاحتياطية، سجلات الخوادم. وهناك دليل مباشر يثبت واقعة بنفسه كرسالة، وغير مباشر (ظرفي) يحتاج استنتاجًا كوقت تعديل ملف. ومصادر اليوم تتجاوز الجهاز: حسابات سحابية، مزود إنترنت، كاميرات مراقبة، سجلات دخول المبنى، وحتى ورقة كلمة مرور بجانب لوحة المفاتيح — صوّرها ولا تلمسها قبل التوثيق، وبتصريح يشملها.",
      "قاعدة الجهاز العامل العملية: إن كان يعمل ومشفرًا أو مفتوحًا على جلسة مهمة، التقط الذاكرة وحالة الشبكة أولًا بأدوات موثقة ثم صوّر القرص؛ وإن كان يدمر بيانات أمامك (حذف جارٍ، تشفير فدية نشط) فقد يكون قطع الطاقة أو الشبكة أولًا هو الصواب مع توثيق سبب القرار. لا توجد إجابة واحدة؛ يوجد قرار مبرر موثق. وكل خطوة على جهاز حي تغيره قليلًا حتمًا — نسجل الأداة والإصدار والوقت والأثر المتوقع، فالشفافية تحمي الدليل أكثر من ادعاء الكمال.",
    ],
    explanationEn: [
      "You arrive at an office; the machine is on, screen open on a chat. Power it off now and RAM (random-access memory: temporary memory holding running programs, open connections, sometimes encryption keys) dies, losing whatever was never saved to disk. Leave it running and a remote attacker or a deletion timer may act. This tension is the heart of the order of volatility: collect first what disappears fastest. The classic RFC 3227 order: CPU registers and cache, then RAM, then network state and running processes, then disk, then remote logs and archives, finally physical media and paper.",
      "Evidence has types. Volatile evidence vanishes at power-off or with time: RAM, current connections, running processes, screen content. Persistent evidence remains: disk, phone, backups, server logs. Direct evidence proves a fact itself, like a message; indirect (circumstantial) evidence needs inference, like a file modification time. Today's sources exceed the device: cloud accounts, ISP records, CCTV, building access logs, even a password note beside the keyboard — photograph it, do not touch before documenting, and ensure authorization covers it.",
      "The practical live-machine rule: if it is running and encrypted or open on an important session, capture memory and network state first with documented tools, then image the disk; if it is actively destroying data (deletion in progress, live ransomware encryption), cutting power or network first may be right, with the reason documented. There is no single answer; there is a justified, documented decision. Every step on a live machine changes it slightly — record tool, version, time, and expected impact; transparency protects evidence more than claimed perfection.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: رتّب الجمع قبل أن يختفي الدليل",
          en: "From zero: order collection before evidence vanishes",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: قائمة مصادر لكل منها «عمر» تقديري قبل الاختفاء، نرتبها من الأقصر عمرًا. (1) نعرف المصادر وأعمارها بالدقائق. (2) نرتب تصاعديًا. (3) نطبع خطة الجمع. غيّر عمر الشبكة إلى 5 دقائق ولاحظ كيف تتقدم في الخطة: الأولوية تتبع سرعة الفقدان لا أهمية المصدر وحدها، فقد يكون القرص أهم لكنه ينتظر.",
            "في قضية حقيقية تضيف لكل مصدر: الأداة، والمسؤول، والتصريح الذي يغطيه، ومكان الحفظ وبصمته بعد الجمع. الخطة المكتوبة قبل اللمس تمنع الارتجال تحت الضغط.",
          ],
          en: [
            "A small working example: sources each with an estimated 'lifetime' before vanishing, sorted shortest first. (1) Define sources and lifetimes in minutes. (2) Sort ascending. (3) Print the collection plan. Change network lifetime to 5 minutes and watch it move up: priority follows speed of loss, not importance alone — the disk may matter most yet it can wait.",
            "In a real case add per source: tool, owner, covering authorization, storage location, and post-collection hash. A plan written before touching prevents improvisation under pressure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# خطة جمع مرتبة بالتطاير: الأقصر عمرًا أولًا\nsources = [('RAM', 0), ('network state', 10), ('disk image', 100000),\n           ('cloud logs', 43200), ('paper notes', 1000000)]\nfor name, minutes in sorted(sources, key=lambda s: s[1]):\n    print(f'{name:15s} lifetime~{minutes} min')",
          explanation: {
            ar: "الترتيب يضع RAM أولًا لأن عمرها صفر عند الإطفاء، ثم حالة الشبكة، بينما القرص والورق ينتظران. لاحظ أن سجلات السحابة قد تُحذف بسياسة احتفاظ فلا تؤجلها أسابيع.",
            en: "Sorting puts RAM first (zero lifetime at power-off), then network state, while disk and paper wait. Note cloud logs may expire by retention policy — do not postpone them for weeks.",
          },
          expectedOutput:
            "RAM             lifetime~0 min\nnetwork state   lifetime~10 min\ncloud logs      lifetime~43200 min\ndisk image      lifetime~100000 min\npaper notes     lifetime~1000000 min",
        },
      },
      {
        title: {
          ar: "قرار الجهاز العامل وحدوده",
          en: "The running-machine decision and its limits",
        },
        paragraphs: {
          ar: [
            "ثلاثة أسئلة تحسم القرار: هل القرص مشفر والمفتاح في الذاكرة؟ هل توجد جلسة أو محادثة مفتوحة لا تُستعاد؟ هل يجري تدمير أو تسريب نشط الآن؟ إجاباتك ترسم الطريق: التقاط حي موثق، أو عزل شبكة مع إبقاء الطاقة، أو إطفاء فوري. صوّر الشاشة والكابلات والأجهزة الموصولة قبل أي فصل، ودوّن وقت الجهاز مقابل وقتك، ومن كان حاضرًا. وإن كان الجهاز مطفأً أصلًا فلا تشغّله «لترى»؛ صوّر قرصه عبر مانع كتابة كما في درس التصوير.",
            "الهواتف حالة خاصة: قفل الشاشة والتشفير يجعلان حالة «مفتوح ومتصل» ثمينة وهشة؛ أبقِه مشحونًا ومعزولًا عن الشبكة بحقيبة فاراداي (Faraday Bag: حقيبة تحجب الإشارات) عند الحاجة وبإجراءات جهة مختصة. لا تخمن رمزًا ولا تجرب بصمات؛ المحاولات الفاشلة قد تمسح الجهاز.",
          ],
          en: [
            "Three questions decide: is the disk encrypted with the key in memory? Is there an open session or chat that cannot be recovered? Is destruction or exfiltration actively happening? Answers draw the path: documented live capture, network isolation keeping power, or immediate power-off. Photograph screen, cables, and attached devices before disconnecting anything; note device time vs yours and who was present. If the machine is already off, never boot it 'to see'; image its disk through a write blocker as in the imaging lesson.",
            "Phones are special: screen lock and encryption make 'unlocked and connected' precious and fragile; keep it charged and network-isolated in a Faraday bag (signal-blocking bag) when needed, under competent-authority procedure. Never guess a PIN or try fingerprints; failed attempts can wipe the device.",
          ],
        },
        table: {
          title: {
            ar: "قرار: جهاز يعمل عند وصولك",
            en: "Decision: a running machine on arrival",
          },
          headers: {
            ar: ["الحالة", "الخطوة الأولى", "لماذا"],
            en: ["State", "First step", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "يعمل، قرص مشفر، جلسة مفتوحة",
                "التقاط RAM وحالة الشبكة موثقًا",
                "المفتاح والجلسة يموتان بالإطفاء",
              ],
              cellsEn: [
                "On, encrypted disk, open session",
                "Documented RAM + network capture",
                "Key and session die at power-off",
              ],
            },
            {
              cellsAr: [
                "حذف أو تشفير فدية جارٍ الآن",
                "عزل الشبكة وربما قطع الطاقة فورًا",
                "إيقاف التدمير يسبق كمال الجمع",
              ],
              cellsEn: [
                "Deletion or ransomware running now",
                "Isolate network, maybe cut power now",
                "Stopping destruction beats perfect collection",
              ],
            },
            {
              cellsAr: [
                "مطفأ أصلًا وبارد",
                "لا تشغيل؛ تصوير عبر مانع كتابة",
                "التشغيل يكتب ويغير الدليل",
              ],
              cellsEn: [
                "Already off and cold",
                "Do not boot; image via write blocker",
                "Booting writes and alters evidence",
              ],
            },
            {
              cellsAr: [
                "هاتف مفتوح غير مقفل",
                "شحن وعزل إشارة وتوثيق، بلا تجريب رمز",
                "القفل قد يغلق الباب نهائيًا",
              ],
              cellsEn: [
                "Phone on and unlocked",
                "Charge, isolate signal, document; no PIN guessing",
                "Locking may close the door permanently",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من القائمة إلى ملف القضية",
          en: "From list to case file",
        },
        paragraphs: {
          ar: [
            "خطة الجمع وثيقة قضية: لكل مصدر سطر فيه الأولوية والأداة والمسؤول والوقت وبصمة الناتج ومكان حفظه. بعد الجمع قارن المخطط بالمنفذ واشرح أي انحراف. هذا الانضباط يبدو إداريًا لكنه ما يجعل تحليلك بعد شهر مفهومًا وقابلًا للدفاع، ويمنع اكتشاف مصدر مهم بعد انتهاء الاحتفاظ به لدى المزود.",
            "تذكر أن «الدائم» نسبي: سجلات الخوادم تُدوّر وتحذف، وكاميرات المراقبة تكتب فوق القديم خلال أيام، وسياسات السحابة تحتفظ بمدد محددة. اسأل عن مدد الاحتفاظ مبكرًا واطلب الحفظ القانوني (Legal Hold) عبر القنوات المختصة عند الحاجة.",
          ],
          en: [
            "The collection plan is a case document: each source gets priority, tool, owner, time, output hash, and storage. After collection, compare plan vs executed and explain deviations. This discipline looks administrative, yet it makes your analysis defensible a month later and prevents discovering a key source after provider retention expired.",
            "Remember 'persistent' is relative: server logs rotate and delete, CCTV overwrites within days, cloud policies retain for fixed periods. Ask about retention early and request a legal hold through proper channels when needed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# أسئلة حسم الجهاز العامل\nanswers = {'encrypted': True, 'open_session': True, 'destroying': False}\nif answers['destroying']:\n    print('isolate network / cut power now, document why')\nelif answers['encrypted'] or answers['open_session']:\n    print('live capture RAM + network first, then image')\nelse:\n    print('photograph, document, image via write blocker')",
          explanation: {
            ar: "منطق قرار بسيط: التدمير النشط أولًا، ثم قيمة الذاكرة والجلسة، وإلا التصوير الهادئ. في الواقع تضيف التصريح والسلامة وحضور الشهود.",
            en: "Simple decision logic: active destruction first, then memory/session value, else calm imaging. In reality add authorization, safety, and witnesses.",
          },
          expectedOutput: "live capture RAM + network first, then image",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: «الدائم» له تاريخ انتهاء أيضًا",
            en: "Warning: 'persistent' also expires",
          },
          body: {
            ar: "سجلات وكاميرات وسحابة تُحذف بسياسات احتفاظ قصيرة أحيانًا. اسأل عن المدة في أول يوم، لا بعد انتهاء التحليل.",
            en: "Logs, CCTV, and cloud data are deleted by sometimes-short retention policies. Ask about periods on day one, not after analysis ends.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطفاء كل جهاز فورًا كقاعدة عمياء",
          en: "Mistake: powering off everything blindly",
        },
        body: {
          ar: "قد تقتل مفتاح تشفير وجلسة ومحادثة لا تُستعاد. القرار بحسب الحالة وموثق السبب.",
          en: "You may kill an encryption key, session, and unrecoverable chat. Decide by state, documented.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترك الجهاز يعمل بلا عزل ولا مراقبة",
          en: "Mistake: leaving it running unisolated, unwatched",
        },
        body: {
          ar: "مهاجم أو مؤقت حذف قد يعمل أثناء انتظارك. اعزل الشبكة عند الحاجة وابقَ حاضرًا وموثقًا.",
          en: "An attacker or deletion timer may act while you wait. Isolate network when needed, stay present, document.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان المصادر خارج الجهاز",
          en: "Mistake: forgetting sources beyond the device",
        },
        body: {
          ar: "سحابة وكاميرات وسجلات مبنى ومزود قد تحمل الحقيقة بينما القرص نظيف. خريطة مصادر قبل الجمع.",
          en: "Cloud, CCTV, building logs, and providers may hold the truth while the disk is clean. Map sources before collecting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة جمع لمكتب تجريبي",
          en: "Exercise: collection plan for a practice office",
        },
        prompt: {
          ar: "سيناريو: حاسوب يعمل مشفر، هاتف مقفل بجانبه، خادم ملفات، كاميرا مدخل تحتفظ 7 أيام. اكتب خطة جمع مرتبة بالتطاير مع أداة ومسؤول لكل مصدر.",
          en: "Scenario: running encrypted PC, locked phone beside it, file server, entrance camera retaining 7 days. Write a volatility-ordered collection plan with tool and owner per source.",
        },
        requirements: {
          ar: [
            "ترتيب مبرر من الأكثر تطايرًا.",
            "تنبيه احتفاظ الكاميرا وطلب حفظ مبكر.",
          ],
          en: [
            "Justified order from most volatile.",
            "Camera retention flagged with early preservation request.",
          ],
        },
        hint: {
          ar: "ابدأ بما يموت بالإطفاء، ولا تنسَ ما يموت بالتقادم.",
          en: "Start with what dies at power-off; do not forget what dies by retention.",
        },
        solution: {
          language: "bash",
          code: "cat > plan.txt <<'EOF'\n1 RAM + network state (live capture, documented)\n2 screen photos + device clock offset\n3 disk image via write blocker, hash\n4 phone: charge, Faraday bag, authority procedure\n5 server logs + cloud export (check retention)\n6 CCTV: request hold today, 7-day overwrite\nEOF\ncat plan.txt",
          explanation: {
            ar: "خطة تحترم التطاير والاحتفاظ معًا: ذاكرة أولًا، وكاميرا لا تنتظر نهاية الأسبوع.",
            en: "A plan respecting volatility and retention together: memory first, camera not waiting for the weekend.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف عشرة أدلة",
          en: "Exercise: classify ten evidence items",
        },
        prompt: {
          ar: "صنّف: RAM، قرص، محادثة مفتوحة، نسخة سحابية، كاميرا، ورقة كلمة مرور، سجل خادم، اتصال شبكة حالي، هاتف مطفأ، بريد لدى مزود — متطاير أم دائم، ومتى تجمعه؟",
          en: "Classify: RAM, disk, open chat, cloud backup, CCTV, password note, server log, current network connection, powered-off phone, provider email — volatile or persistent, and when collected?",
        },
        requirements: {
          ar: ["تصنيف وتعليل لكل عنصر.", "ترتيب جمع نهائي واحد."],
          en: [
            "Classification with reasoning per item.",
            "One final collection order.",
          ],
        },
        hint: {
          ar: "اسأل: هل يضيع بالإطفاء؟ هل يضيع بالوقت والاحتفاظ؟",
          en: "Ask: lost at power-off? Lost by time and retention?",
        },
        solution: {
          language: "bash",
          code: "cat > classify.txt <<'EOF'\nvolatile: RAM, open chat, current connections\npersistent-but-expiring: CCTV, server logs, provider email\npersistent: disk, cloud backup, off phone, paper note\norder: volatile -> expiring -> persistent\nEOF\ncat classify.txt",
          explanation: {
            ar: "الفئة الوسطى هي الفخ: دائمة تقنيًا لكنها تنتهي بسياسة احتفاظ.",
            en: "The middle class is the trap: technically persistent, yet expiring by retention policy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اجمع ما يختفي أسرع أولًا: ذاكرة وشبكة قبل قرص وورق.",
      "قرار الجهاز العامل مبرر وموثق، لا قاعدة عمياء.",
      "المصادر تتجاوز الجهاز: سحابة وكاميرات وسجلات ومزودون.",
      "«الدائم» ينتهي بسياسات احتفاظ؛ اسأل واطلب الحفظ مبكرًا.",
      "كل لمسة على جهاز حي موثقة بالأداة والوقت والأثر.",
    ],
    takeawaysEn: [
      "Collect what vanishes fastest first: memory and network before disk and paper.",
      "The running-machine decision is justified and documented, not a blind rule.",
      "Sources exceed the device: cloud, CCTV, logs, providers.",
      "'Persistent' expires by retention; ask and request holds early.",
      "Every live-machine touch is documented with tool, time, and impact.",
    ],
    glossary: [
      {
        term: "Order of Volatility",
        termAr: "ترتيب التطاير",
        definition: {
          ar: "جمع الأدلة من الأسرع اختفاءً إلى الأبطأ.",
          en: "Collecting evidence from fastest-vanishing to slowest.",
        },
      },
      {
        term: "RAM",
        termAr: "ذاكرة الوصول العشوائي",
        definition: {
          ar: "ذاكرة مؤقتة تحمل البرامج والاتصالات والمفاتيح وتضيع بالإطفاء.",
          en: "Temporary memory holding programs, connections, keys; lost at power-off.",
        },
      },
      {
        term: "Volatile Evidence",
        termAr: "الدليل المتطاير",
        definition: {
          ar: "دليل يضيع بالإطفاء أو مرور وقت قصير.",
          en: "Evidence lost at power-off or within a short time.",
        },
      },
      {
        term: "Faraday Bag",
        termAr: "حقيبة فاراداي",
        definition: {
          ar: "حقيبة تحجب إشارات الهاتف لعزله عن الشبكة.",
          en: "Signal-blocking bag isolating a phone from networks.",
        },
      },
      {
        term: "Legal Hold",
        termAr: "الحفظ القانوني",
        definition: {
          ar: "طلب رسمي بوقف حذف بيانات ذات صلة بقضية.",
          en: "Formal request to stop deleting case-relevant data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# ترتيب الجمع بالتطاير\nfor s in ['RAM','network','cloud logs','disk','paper']:\n    print('collect:', s)",
    quiz: [
      {
        questionAr:
          "وصلت وجهاز مشفر يعمل وجلسة مفتوحة، ولا تدمير نشط. أول خطوة؟",
        questionEn:
          "Encrypted machine running, open session, no active destruction. First step?",
        optionsAr: [
          "إطفاء فوري بسحب القابس دون أي توثيق مسبق",
          "التقاط موثق للذاكرة وحالة الشبكة قبل الإطفاء",
          "فتح كل الملفات لتصفحها ومعرفة أهميتها أولًا",
          "تثبيت تحديثات النظام حتى يصبح الجهاز آمنًا دون حاجة لتوثيق أو تحقق أو مراجعة لاحقة",
        ],
        optionsEn: [
          "Immediate power pull with no prior documentation",
          "Documented memory and network capture before power-off",
          "Open all files to browse and judge importance",
          "Install system updates to make the machine safe with no need for documentation, verification, or later review",
        ],
        answer: 1,
        explanationAr:
          "المفتاح والجلسة في الذاكرة ويموتان بالإطفاء؛ الالتقاط الحي الموثق يحفظهما.",
        explanationEn:
          "Key and session live in memory and die at power-off; documented live capture preserves them.",
      },
      {
        questionAr: "أي مصدر «دائم» لكنه قد يضيع خلال أيام إن أهملته؟",
        questionEn:
          "Which 'persistent' source may vanish within days if neglected?",
        optionsAr: [
          "قرص صلب مختوم في خزنة المختبر منذ الضبط",
          "ورقة ملاحظات مصورة ومحفوظة في ملف القضية",
          "صورة جنائية ببصمة مسجلة على وسيطين منفصلين",
          "تسجيلات كاميرات تحتفظ أسبوعًا ثم تكتب فوقها",
        ],
        optionsEn: [
          "A sealed hard disk in the lab safe since seizure",
          "A photographed note filed in the case folder",
          "A hashed forensic image on two separate media",
          "CCTV retaining a week then overwriting itself",
        ],
        answer: 3,
        explanationAr:
          "الاحتفاظ القصير يجعل الدائم عاجلًا؛ اطلب الحفظ في أول يوم.",
        explanationEn:
          "Short retention makes persistent evidence urgent; request a hold on day one.",
      },
      {
        questionAr: "جهاز مطفأ بارد عند وصولك. التصرف الصحيح؟",
        questionEn: "Machine off and cold on arrival. Correct action?",
        optionsAr: [
          "لا تشغّله؛ وثّق وصوّر قرصه عبر مانع كتابة",
          "شغّله بسرعة لترى سطح المكتب ثم أطفئه",
          "ادخل وضع الاسترداد وتصفح الملفات المهمة",
          "وصّله بالشبكة ليتزامن وقته مع الخادم",
        ],
        optionsEn: [
          "Do not boot it; document and image via write blocker",
          "Boot quickly to see the desktop, then shut down",
          "Enter recovery mode and browse important files",
          "Connect it to the network to sync its clock",
        ],
        answer: 0,
        explanationAr:
          "التشغيل يكتب آلاف التغييرات ويدمر أوقاتًا وسجلات؛ الصورة أولًا.",
        explanationEn:
          "Booting writes thousands of changes, destroying times and logs; image first.",
      },
      {
        questionAr:
          "لماذا نوثق أثر أداة الالتقاط الحي على الذاكرة بدل ادعاء عدم التغيير؟",
        questionEn:
          "Why document a live-capture tool's memory footprint instead of claiming no change?",
        optionsAr: [
          "لأن التوثيق يلغي أي أثر فعلي للأداة على الذاكرة بصورة مطلقة لا تحتمل تفسيرًا بديلًا واحدًا",
          "الشفافية تحمي الدليل؛ الادعاء الكاذب يهدم المصداقية",
          "لأن المحكمة تحب الأوراق الكثيرة بلا حدود",
          "لأن الأداة بلا أثر أصلًا والتوثيق مجرد شكل",
        ],
        optionsEn: [
          "Because documentation erases the tool's actual footprint in absolute terms allowing no alternative explanation at all",
          "Transparency protects evidence; false claims destroy credibility",
          "Because courts love unlimited paperwork for its own sake",
          "Because the tool has no footprint and logging is mere form",
        ],
        answer: 1,
        explanationAr:
          "كل أداة حية تلمس الذاكرة؛ تسجيل الأداة والإصدار والأثر يجعل النتيجة قابلة للدفاع.",
        explanationEn:
          "Every live tool touches memory; recording tool, version, and impact makes results defensible.",
      },
    ],
  },
];
