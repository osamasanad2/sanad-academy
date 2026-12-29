import type { CourseLesson } from "@/data/course-types";

export const uiUxUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "usability-testing",
    titleAr:
      "اختبار قابلية الاستخدام (Usability Testing): مهام ومقاييس وملاحظة بلا توجيه",
    titleEn: "Usability testing: tasks, metrics, and unguided observation",
    summaryAr:
      "مشاهدة مستخدمين حقيقيين ينجزون مهام بلا مساعدة: اختبار قابلية استخدام (Usability Testing) مراقب وغير مراقب، مهام سيناريو واقعية، تفكير بصوت عالٍ (Think Aloud)، مقاييس نجاح وزمن وأخطاء ورضا، وتحليل شدة مشاكل يقود إصلاحًا معاد اختباره.",
    summaryEn:
      "Watching real users complete tasks unaided: moderated and unmoderated usability testing, realistic scenario tasks, think-aloud, success/time/error/satisfaction metrics, and problem-severity analysis driving retested fixes.",
    duration: "80 دقيقة",
    source: "https://www.nngroup.com/articles/usability-testing-101/",
    prerequisitesAr: [
      "الوحدتان السابقتان: بحث ونماذج تفاعلية وتدفقات وحالات.",
      "نموذج تفاعلي أو منتج قائم ومهام أساسية لاختبارها.",
    ],
    prerequisitesEn: [
      "Previous units: research, interactive prototypes, flows, states.",
      "An interactive prototype or existing product and core tasks to test.",
    ],
    objectivesAr: [
      "كتابة مهام سيناريو (Scenario Tasks) واقعية بلا تلميح حل.",
      "إجراء جلسة مراقبة بتفكير بصوت عالٍ وصمت منضبط.",
      "قياس نجاح مهمة وزمن وأخطاء ورضا وSUS بعد جلسة.",
      "تصنيف مشاكل بشدة وتكرار وأثر على مهمة.",
      "إصلاح أشد مشكلة وإعادة اختبار بمجربين جدد.",
    ],
    objectivesEn: [
      "Write realistic scenario tasks without hinting solutions.",
      "Run a moderated session with think-aloud and disciplined silence.",
      "Measure task success, time, errors, satisfaction, and post-session SUS.",
      "Classify problems by severity, frequency, and task impact.",
      "Fix the worst problem and retest with fresh testers.",
    ],
    explanationAr: [
      "اختبار قابلية الاستخدام مشاهدة سلوك لا سؤال رأي: مجرب ينجز مهمة واقعية في نموذج أو منتج بينما تراقب أين يتعثر وينحرف ويستسلم. خمسة مجربين لكل شريحة يكشفون أغلب مشاكل كبيرة في اختبار نوعي؛ اكتشاف مشاكل لا يحتاج عينة إحصائية، قياس نسب دقيقة يحتاج أكثر. اختبر مبكرًا وكرر صغيرًا بدل اختبار ضخم متأخر واحد.",
      "مهمة سيناريو جيدة واقعية ومحددة وبلا تلميح واجهة: «احجز موعد طبيب أسنان صباح غد» لا «انقر زر الحجز الأخضر واختر أول موعد». لا تذكر أسماء عناصر تريد اختبار إيجادها. رتب مهام من عام لخاص، وامنح سياق دافع وقيودًا حقيقية، ومعيار نجاح معلنًا قبل جلسة: إتمام صحيح بلا مساعدة.",
      "جلسة مراقبة: ترحيب يطمئن أن منتجًا يختبر لا شخص، تفكير بصوت عالٍ (Think Aloud) يكشف نموذجًا ذهنيًا، وصمت منضبط عند تعثر — تدخل فقط عند توقف كامل وسجل مساعدة فشلًا جزئيًا. أسئلة محايدة: «ما تتوقع حدوثه؟» لا «ألا ترى الزر؟». غير مراقب عن بعد أسرع وأوسع لكن بلا تعمق لحظي؛ اختر بسؤال وميزانية ومرحلة.",
      "مقاييس لكل مهمة: نجاح كامل أو جزئي أو فشل، زمن إتمام، أخطاء وانحرافات، ورضا بعد مهمة ومقياس SUS بعد جلسة. مشكلة تصنف شدة: كارثية تمنع مهمة، كبيرة تبطئ وتخطئ، صغيرة تزعج، تجميلية تلمع. أولوية بشدة وتكرار وكلفة إصلاح؛ أصلح كارثية واحدة قبل عشر تجميلية، وأعد اختبار إصلاح بمجربين جدد لا تعلموا سابقًا.",
    ],
    explanationEn: [
      "Usability testing observes behavior, not opinion: a tester completes a realistic task in a prototype or product while you watch where they stumble, detour, and give up. Five testers per segment reveal most major problems in qualitative testing; discovering problems needs no statistical sample, measuring precise rates needs more. Test early and iterate small instead of one huge late test.",
      "A good scenario task is realistic, specific, and hints no interface: 'Book a dentist appointment tomorrow morning,' not 'Click the green booking button and pick the first slot.' Never name elements whose findability you test. Order tasks general to specific, give motive context and real constraints, and declare success criteria before the session: correct completion unaided.",
      "Moderated session: a welcome reassuring the product is tested, not the person; think-aloud revealing mental models; disciplined silence at stumbles—intervene only at total stop and record help as partial failure. Neutral questions: 'What do you expect to happen?' not 'Don't you see the button?' Unmoderated remote is faster and broader but without live probing; choose by question, budget, and stage.",
      "Metrics per task: full, partial, or failed success; completion time; errors and detours; post-task satisfaction and post-session SUS. Problems classify by severity: catastrophic blocks the task, major slows and errs, minor annoys, cosmetic polishes. Prioritize by severity, frequency, and fix cost; fix one catastrophic before ten cosmetic, and retest the fix with fresh testers who have not learned before.",
    ],
    sections: [
      {
        title: {
          ar: "مهام سيناريو بلا تلميح حل",
          en: "Scenario tasks without solution hints",
        },
        paragraphs: {
          ar: [
            "اكتب مهمة بسياق ودافع وهدف ومعيار نجاح: «طفلك مريض وتحتاج طبيب أطفال غدًا قبل الظهر قرب منزلك؛ احجز موعدًا يناسبك». لا أسماء أزرار أو أقسام. مهمة مفتوحة تكشف إيجادًا وتوقعًا؛ مهمة موجهة تختبر تنفيذًا فقط. امزج مهام اكتشاف وإتمام واسترداد خطأ كإلغاء وتعديل.",
            "تجنب مهام مركبة طويلة تخفي موضع فشل؛ قسمها مهام قصيرة قابلة قياس منفصل. واختبر مهامك تجريبيًا على زميل: إن سأل «ماذا تقصد؟» فصياغة غامضة، وإن نجح فورًا بتلميح ضمني فمهمة ملوثة.",
          ],
          en: [
            "Write a task with context, motive, goal, and success criterion: 'Your child is sick and you need a pediatrician tomorrow before noon near home; book a suitable appointment.' No button or section names. Open tasks reveal findability and expectation; directed tasks test execution only. Mix discovery, completion, and error-recovery tasks like cancel and edit.",
            "Avoid long compound tasks hiding failure location; split into short separately measurable tasks. Pilot tasks on a colleague: if they ask 'what do you mean?' wording is vague; if they succeed instantly by an implicit hint, the task is contaminated.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Task script (no UI hints):\n'Your child is sick. Book a pediatrician\nappointment tomorrow before noon near home.'\nSuccess: correct booking confirmed unaided\nRecord: success / time / errors / quotes\nNever say: 'Tap the green Book button…'",
          explanation: {
            ar: "مهمة سيناريو واقعية بمعيار نجاح معلن.",
            en: "A realistic scenario task with declared success criterion.",
          },
          expectedOutput: "Success: correct booking confirmed unaided",
        },
        table: {
          title: {
            ar: "قرار: شدة مشكلة وأولوية إصلاح",
            en: "Decision: problem severity and fix priority",
          },
          headers: {
            ar: ["الشدة", "الأثر", "الأولوية"],
            en: ["Severity", "Impact", "Priority"],
          },
          rows: [
            {
              cellsAr: [
                "كارثية (Catastrophic)",
                "تمنع مهمة أساسية",
                "إصلاح فوري قبل إطلاق",
              ],
              cellsEn: [
                "Catastrophic",
                "Blocks a core task",
                "Fix immediately before launch",
              ],
            },
            {
              cellsAr: [
                "كبيرة (Major)",
                "تبطئ وتسبب أخطاء متكررة",
                "إصلاح قبل إطلاق غالبًا",
              ],
              cellsEn: [
                "Major",
                "Slows and causes repeated errors",
                "Usually fix before launch",
              ],
            },
            {
              cellsAr: [
                "صغيرة (Minor)",
                "إزعاج بلا منع إتمام",
                "جدولة بعد كبيرة",
              ],
              cellsEn: [
                "Minor",
                "Annoyance without blocking completion",
                "Schedule after major",
              ],
            },
            {
              cellsAr: [
                "تجميلية (Cosmetic)",
                "تلميع بصري فقط",
                "عند فراغ قدرة",
              ],
              cellsEn: [
                "Cosmetic",
                "Visual polish only",
                "When capacity allows",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تسمية عنصر في مهمة تلوث اختبار إيجاد",
            en: "Warning: naming an element in a task contaminates findability testing",
          },
          body: {
            ar: "إن ذكرت اسم زر فقد اختبرت قراءة تعليمات لا إيجاد واجهة.",
            en: "If you name the button, you tested instruction-reading, not interface findability.",
          },
        },
      },
      {
        title: {
          ar: "جلسة منضبطة: صمت وأسئلة محايدة",
          en: "A disciplined session: silence and neutral questions",
        },
        paragraphs: {
          ar: [
            "افتتح: «نختبر منتجًا لا أنت؛ لا إجابات خاطئة؛ فكر بصوت عالٍ». أثناء تعثر اصمت وعدّ عشر ثوانٍ قبل أي سؤال محايد: «ما الذي تفكر فيه الآن؟». مساعدة مباشرة تسجل فشلًا جزئيًا لمهمة. اختم بأسئلة انطباع وSUS و«ما أشد لحظة إحباط؟».",
            "غير مراقب: تعليمات مكتوبة واضحة ومهام قصيرة وتسجيل شاشة وصوت وفحص جودة مجربين. أسرع لقياس نجاح وزمن على نطاق، أضعف لتفسير لماذا. مراقب لتفسير عميق مبكر، غير مراقب لقياس واسع بعد إصلاحات كبيرة.",
          ],
          en: [
            "Open: 'We test a product, not you; no wrong answers; think aloud.' During stumbles stay silent, count ten seconds before any neutral question: 'What are you thinking now?' Direct help records partial task failure. Close with impression questions, SUS, and 'What was the most frustrating moment?'",
            "Unmoderated: clear written instructions, short tasks, screen and voice recording, tester quality checks. Faster for measuring success and time at scale, weaker at explaining why. Moderated for deep early explanation, unmoderated for broad measurement after major fixes.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Moderator script:\nOpen: 'We test the product, not you.'\nDuring: silence 10s, then 'What are you\nthinking now?' / 'What did you expect?'\nNever: 'Don't you see the button there?'\nClose: SUS survey + worst-moment question",
          explanation: {
            ar: "نص مشرف محايد يحمي بيانات تعثر حقيقية.",
            en: "A neutral moderator script protecting real stumble data.",
          },
          expectedOutput: "Open: 'We test the product, not you.'",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمتك أثناء تعثر هو البيانات",
            en: "Tip: your silence during stumbles is the data",
          },
          body: {
            ar: "إنقاذ مجرب مبكرًا يخفي عائقًا سيواجه آلاف مستخدمين وحدهم.",
            en: "Rescuing a tester early hides a barrier thousands of users will face alone.",
          },
        },
      },
      {
        title: {
          ar: "تحليل شدة وإصلاح معاد اختباره",
          en: "Severity analysis and retested fixes",
        },
        paragraphs: {
          ar: [
            "جدول مشاكل: وصف ودليل — مجربون واقتباس وتسجيل — شدة وتكرار وكلفة إصلاح ومالك. كارثية تمنع مهمة أساسية تسبق كل شيء. اربط كل مشكلة بقرار تصميم مقترح وفرضية تحسن مقاسة: «زر مثبت أسفل يرفع نجاح حجز من 60% إلى 90%».",
            "أعد اختبار إصلاح بمجربين جدد ومهام نفسها وقارن نجاحًا وزمنًا وأخطاء قبل وبعد. إصلاح بلا إعادة اختبار أمل؛ وإصلاح يخلق مشكلة جديدة شائع — زر مثبت يحجب محتوى — لا يكشف إلا إعادة. دورة اختبار وإصلاح وإعادة قلب تحسين تجربة.",
          ],
          en: [
            "Problem table: description and evidence—testers, quote, recording—severity, frequency, fix cost, owner. A catastrophic blocker of a core task precedes everything. Tie each problem to a proposed design decision and measured improvement hypothesis: 'Sticky footer button raises booking success from 60% to 90%.'",
            "Retest fixes with fresh testers and same tasks; compare success, time, and errors before/after. A fix without retest is hope; a fix creating a new problem is common—a sticky button occluding content—revealed only by retesting. The test-fix-retest cycle is the heart of experience improvement.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Task metrics before/after a fix\nbefore={'success':3,'n':5,'median_s':65,'errors':7}\nafter ={'success':5,'n':5,'median_s':41,'errors':2}\nfor label,d in [('before',before),('after',after)]:\n    print(label, f\"{d['success']/d['n']:.0%} success\",\n          d['median_s'],'s', d['errors'],'errors')",
          explanation: {
            ar: "مقارنة نجاح وزمن وأخطاء قبل إصلاح وبعده.",
            en: "Comparing success, time, and errors before and after a fix.",
          },
          expectedOutput: "before 60% success 65 s 7 errors\nafter 100% success 41 s 2 errors",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خمسة مجربين يكشفون كوارث لا نسبًا دقيقة",
            en: "Note: five testers reveal catastrophes, not precise rates",
          },
          body: {
            ar: "اكتشاف مشاكل نوعي صغير؛ قياس نسبة دقيقة يحتاج عينة أكبر.",
            en: "Qualitative problem discovery is small; precise rate measurement needs larger samples.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سؤال رأي بدل مشاهدة سلوك",
          en: "Mistake: asking opinion instead of observing behavior",
        },
        body: {
          ar: "«هل يعجبك؟» مجاملة؛ مهمة منجزة أو فاشلة دليل.",
          en: "'Do you like it?' is flattery; a completed or failed task is evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنقاذ مجرب عند أول تعثر",
          en: "Mistake: rescuing a tester at first stumble",
        },
        body: {
          ar: "يخفي عائقًا حقيقيًا؛ صمت وأسئلة محايدة وتسجيل مساعدة.",
          en: "Hides a real barrier; silence, neutral questions, record help.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاح بلا إعادة اختبار",
          en: "Mistake: fixing without retesting",
        },
        body: {
          ar: "إصلاح قد يفشل أو يخلق مشكلة؛ مجربون جدد ومهام نفسها.",
          en: "A fix may fail or create problems; fresh testers, same tasks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة اختبار كاملة",
          en: "Exercise: a complete test plan",
        },
        prompt: {
          ar: "اكتب خطة اختبار نموذج: شريحة وخمس مهام سيناريو ومعايير نجاح ومقاييس ونص مشرف محايد.",
          en: "Write a prototype test plan: segment, five scenario tasks, success criteria, metrics, and a neutral moderator script.",
        },
        requirements: {
          ar: ["مهام بلا أسماء عناصر واجهة.", "مقاييس نجاح وزمن وأخطاء وSUS."],
          en: [
            "Tasks with no interface element names.",
            "Success, time, error, and SUS metrics.",
          ],
        },
        hint: {
          ar: "جرّب مهامك على زميل قبل مجربين حقيقيين.",
          en: "Pilot your tasks on a colleague before real testers.",
        },
        solution: {
          language: "text",
          code: "Segment: parents booking child appointments\nTasks: book / reschedule / cancel / find results\nMetrics: success, time, errors, SUS\nModerator: neutral probes only, 10s silence rule",
          explanation: {
            ar: "خطة تحمي بيانات تعثر من توجيه مشرف.",
            en: "A plan protecting stumble data from moderator steering.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جلسات وتحليل شدة",
          en: "Exercise: sessions and severity analysis",
        },
        prompt: {
          ar: "أجرِ اختبارًا على خمسة أشخاص وحلل مشاكل بشدة وتكرار وأصلح أشدها وأعد اختبارًا بمجربين جدد.",
          en: "Test five people, analyze problems by severity and frequency, fix the worst, and retest with fresh testers.",
        },
        requirements: {
          ar: ["خمس جلسات مسجلة ملاحظات واقتباسات.", "مقارنة قبل وبعد برقم."],
          en: [
            "Five sessions with recorded notes and quotes.",
            "Before/after comparison with numbers.",
          ],
        },
        hint: {
          ar: "لا تشرح واجهة قبل مهمة مهما تعثر مجرب.",
          en: "Never explain the interface before a task, however much a tester stumbles.",
        },
        solution: {
          language: "text",
          code: "Findings: confirm below fold (catastrophic, 3/5)\nFix: sticky footer CTA\nRetest fresh 5: success 60% -> 100%, 65s -> 41s",
          explanation: {
            ar: "دورة اختبار وإصلاح وإعادة بدليل مقاس.",
            en: "A test-fix-retest cycle with measured evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار استخدام مشاهدة سلوك مهام لا سؤال رأي.",
      "مهام سيناريو واقعية بلا أسماء عناصر تلمح حلًا.",
      "صمت منضبط وتفكير بصوت عالٍ وأسئلة محايدة.",
      "مقاييس نجاح وزمن وأخطاء وSUS وشدة مشاكل مرتبة.",
      "أصلح كارثيًا أولًا وأعد اختبارًا بمجربين جدد.",
    ],
    takeawaysEn: [
      "Usability testing observes task behavior, not opinion.",
      "Realistic scenario tasks naming no solution-hinting elements.",
      "Disciplined silence, think-aloud, neutral questions.",
      "Success, time, error, SUS metrics and ranked problem severity.",
      "Fix catastrophic first; retest with fresh testers.",
    ],
    glossary: [
      {
        term: "اختبار قابلية الاستخدام (Usability Testing)",
        definition: {
          ar: "مشاهدة مستخدمين ينجزون مهام لاكتشاف عوائق.",
          en: "Observing users completing tasks to discover barriers.",
        },
      },
      {
        term: "مهمة سيناريو (Scenario Task)",
        definition: {
          ar: "مهمة بسياق ودافع واقعيين بلا تلميح واجهة.",
          en: "A task with realistic context and motive, no interface hints.",
        },
      },
      {
        term: "التفكير بصوت عالٍ (Think Aloud)",
        definition: {
          ar: "نطق مجرب أفكاره أثناء مهمة لكشف نموذجه الذهني.",
          en: "Tester verbalizing thoughts during a task, revealing mental model.",
        },
      },
      {
        term: "شدة المشكلة (Problem Severity)",
        definition: {
          ar: "تصنيف أثر مشكلة من كارثية إلى تجميلية.",
          en: "Classifying problem impact from catastrophic to cosmetic.",
        },
      },
      {
        term: "نسبة نجاح مهمة (Task Success Rate)",
        definition: {
          ar: "نسبة مجربين أتموا مهمة صحيحًا بلا مساعدة.",
          en: "Percentage of testers completing a task correctly unaided.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Moderator script:\nOpen: 'We test the product, not you.'\nDuring: silence 10s, then 'What are you\nthinking now?' / 'What did you expect?'\nNever: 'Don't you see the button there?'\nClose: SUS survey + worst-moment question",
    quiz: [
      {
        questionAr:
          "مهمة اختبار: «انقر زر الحجز الأخضر واختر أول موعد». عيبها؟",
        questionEn:
          "Test task: 'Click the green booking button and pick the first slot.' Its flaw?",
        optionsAr: [
          "واضحة جدًا",
          "قصيرة جدًا",
          "تلمح حلًا وتسمي عناصر، فتختبر اتباع تعليمات لا إيجاد واجهة",
          "بلا سياق فقط",
        ],
        optionsEn: [
          "Too clear",
          "Too short",
          "Hints the solution and names elements, testing instruction-following not findability",
          "Only lacking context",
        ],
        answer: 2,
        explanationAr: "مهمة سيناريو هدف وسياق بلا أسماء عناصر.",
        explanationEn:
          "A scenario task gives goal and context, no element names.",
      },
      {
        questionAr: "مجرب يتعثر وينظر لمشرف. تصرف صحيح؟",
        questionEn:
          "A tester stumbles and looks at the moderator. Correct behavior?",
        optionsAr: [
          "إرشاده للزر فورًا",
          "شرح واجهة كاملة",
          "إنهاء جلسة",
          "صمت ثم سؤال محايد «ما تفكر فيه الآن؟» وتسجيل تعثر",
        ],
        optionsEn: [
          "Guide them to the button immediately",
          "Explain the whole interface",
          "End the session",
          "Silence, then neutral 'What are you thinking now?' and record the stumble",
        ],
        answer: 3,
        explanationAr: "إنقاذ مبكر يخفي عائقًا سيواجه مستخدمين وحدهم.",
        explanationEn: "Early rescue hides a barrier users will face alone.",
      },
      {
        questionAr:
          "خمسة مجربين كلهم يعجبهم تصميم لكن اثنين يفشلان مهمة أساسية. استنتاج؟",
        questionEn:
          "Five testers all like the design but two fail a core task. Conclusion?",
        optionsAr: [
          "مشكلة كبيرة أو كارثية رغم إعجاب؛ سلوك يهزم رأيًا",
          "تصميم ناجح بالإعجاب",
          "مجربان مخطئان",
          "زد ألوانًا",
        ],
        optionsEn: [
          "A major or catastrophic problem despite liking; behavior beats opinion",
          "Design succeeds by liking",
          "Two testers are wrong",
          "Add colors",
        ],
        answer: 0,
        explanationAr: "اختبار استخدام يقيس إتمام مهام لا مجاملة.",
        explanationEn:
          "Usability testing measures task completion, not flattery.",
      },
      {
        questionAr: "إصلاح عائق ثم إطلاق بلا إعادة اختبار. خطر؟",
        questionEn: "Fixing a barrier then launching without retest. Risk?",
        optionsAr: [
          "لا خطر إن بدا منطقيًا",
          "إصلاح قد يفشل أو يخلق مشكلة جديدة لا تكشف إلا بإعادة",
          "إعادة تفسد إصلاحًا",
          "مجربون جدد ممنوعون",
        ],
        optionsEn: [
          "No risk if it looks logical",
          "The fix may fail or create a new problem revealed only by retesting",
          "Retesting ruins fixes",
          "Fresh testers are banned",
        ],
        answer: 1,
        explanationAr: "دورة اختبار وإصلاح وإعادة بدليل مقاس.",
        explanationEn: "Test-fix-retest cycle with measured evidence.",
      },
    ],
  },
  {
    slug: "heuristic-evaluation-design-critique",
    titleAr:
      "التقييم الإرشادي (Heuristic Evaluation) ونقد التصميم بمبادئ نيلسن العشرة",
    titleEn:
      "Heuristic evaluation and design critique with Nielsen's ten principles",
    summaryAr:
      "فحص خبير سريع قبل اختبار مستخدمين: تقييم إرشادي (Heuristic Evaluation) بمبادئ نيلسن العشرة — حالة نظام وعالم حقيقي وتحكم واتساق ووقاية وتعرف ومرونة وبساطة واسترداد خطأ ومساعدة — بمراجعين مستقلين وشدة مشاكل ونقد تصميم بناء بلا ذوق شخصي.",
    summaryEn:
      "Fast expert inspection before user testing: heuristic evaluation with Nielsen's ten principles—system status, real world, control, consistency, prevention, recognition, flexibility, minimalism, error recovery, help—with independent reviewers, problem severity, and constructive design critique without personal taste.",
    duration: "70 دقيقة",
    source: "https://www.nngroup.com/articles/ten-usability-heuristics/",
    prerequisitesAr: [
      "الدروس السابقة: اختبار استخدام وتفاعل وتغذية وحالات خطأ.",
      "شاشات أو نموذج جاهز لفحص خبير منهجي.",
    ],
    prerequisitesEn: [
      "Previous lessons: usability testing, interaction, feedback, error states.",
      "Screens or a prototype ready for systematic expert inspection.",
    ],
    objectivesAr: [
      "تطبيق مبادئ نيلسن العشرة فحصًا منهجيًا لشاشات وتدفقات.",
      "إجراء تقييم بمراجعين مستقلين وتجميع مشاكل بلا تكرار.",
      "تصنيف انتهاكات بشدة وأثر ومبدأ منتهك ودليل شاشة.",
      "نقد تصميم (Design Critique) بناء بهدف ومبدأ واقتراح لا ذوق.",
      "دمج تقييم إرشادي واختبار مستخدمين بتكامل لا استبدال.",
    ],
    objectivesEn: [
      "Apply Nielsen's ten heuristics systematically to screens and flows.",
      "Run evaluation with independent reviewers and deduplicate problems.",
      "Classify violations by severity, impact, violated heuristic, and screen evidence.",
      "Give constructive design critique by goal, principle, and suggestion, not taste.",
      "Combine heuristic evaluation and user testing complementarily, not as substitutes.",
    ],
    explanationAr: [
      "مبادئ نيلسن العشرة عدسة فحص خبير: رؤية حالة نظام، مطابقة عالم حقيقي بلغة مستخدم، تحكم وحرية وتراجع، اتساق ومعايير، وقاية أخطاء، تعرف بدل تذكر، مرونة وكفاءة خبراء ومبتدئين، تصميم جمالي بسيط بلا ضجيج، مساعدة تعرف خطأ واسترداده، وتوثيق ومساعدة عند حاجة. كل مبدأ سؤال فحص لكل شاشة وتدفق وحالة.",
      "ثلاثة إلى خمسة مراجعين مستقلين يفحصون وحدهم أولًا حتى لا يؤثر أحدهم بآخر، ثم تجمع مشاكل وتلغى مكررات وتصنف شدة. مراجع واحد يجد جزءًا؛ استقلال يكشف أكثر. فحص بمهام أساسية ومسارات فشل وحالات فراغ وخطأ، لا شاشات مثالية فقط. تقييم إرشادي سريع ورخيص يصفي كوارث واضحة قبل اختبار مستخدمين أغلى.",
      "نقد تصميم بناء يبدأ بهدف ومستخدم ومهمة، يصف ملاحظة بدليل شاشة، يربطها بمبدأ أو بيانات، ويقترح اتجاه إصلاح ويترك قرارًا لصاحب تصميم. «لا يعجبني الأزرق» ذوق؛ «زر تأكيد أسفل طية ينتهك رؤية حالة وإجراء، وثلاثة مجربين فاتهم» نقد. افصل نقد عمل عن نقد شخص، واطلب نقدًا محدد السؤال لا «ما رأيكم؟» عامًا.",
      "تقييم إرشادي لا يستبدل اختبار مستخدمين: خبير يتوقع مشاكل ولا يعيش سياق مستخدم ودوافعه ونموذجه الذهني الحقيقي. ترتيب حكيم: فحص إرشادي يزيل عوائق واضحة، ثم اختبار مستخدمين يكشف مفاجآت سلوك، ثم إصلاح وإعادة. طريقتان متكاملتان بأدلة مختلفة أقوى من واحدة متكررة.",
    ],
    explanationEn: [
      "Nielsen's ten heuristics are an expert-inspection lens: visibility of system status, match with the real world in user language, user control and freedom with undo, consistency and standards, error prevention, recognition rather than recall, flexibility and efficiency for experts and beginners, aesthetic minimalist design without noise, help recognizing and recovering from errors, and documentation/help when needed. Each heuristic is an inspection question for every screen, flow, and state.",
      "Three to five independent reviewers inspect alone first so none influences another, then problems merge, duplicates remove, and severity classifies. One reviewer finds a portion; independence reveals more. Inspect core tasks, failure paths, and empty/error states, not only ideal screens. Heuristic evaluation is fast and cheap, filtering obvious catastrophes before pricier user testing.",
      "Constructive design critique starts with goal, user, and task; describes an observation with screen evidence; ties it to a principle or data; suggests a fix direction; and leaves the decision to the design owner. 'I dislike the blue' is taste; 'Confirm below the fold violates status/action visibility, and three testers missed it' is critique. Separate critiquing work from critiquing the person, and request critique with a specific question, not generic 'thoughts?'",
      "Heuristic evaluation does not replace user testing: experts predict problems but do not live users' context, motives, and real mental models. Wise order: heuristic inspection removes obvious barriers, then user testing reveals behavior surprises, then fix and retest. Two complementary methods with different evidence beat one repeated.",
    ],
    sections: [
      {
        title: {
          ar: "العشرة أسئلة فحص لكل شاشة",
          en: "The ten as inspection questions per screen",
        },
        paragraphs: {
          ar: [
            "حالة نظام: هل يعرف مستخدم ما يحدث الآن؟ عالم حقيقي: لغة وترتيب مألوفان؟ تحكم: خروج وتراجع وإلغاء؟ اتساق: كلمة وفعل وشكل واحد لمعنى واحد؟ وقاية: منع خطأ قبل رسالته؟ تعرف: خيارات مرئية بدل تذكر رموز؟ مرونة: اختصارات خبراء ومسارات مبتدئين؟ بساطة: كل عنصر يخدم مهمة؟ استرداد: خطأ يشرح إصلاحه؟ مساعدة: بحثية ومهمة لا موسوعة؟",
            "امشِ تدفقًا كاملًا بكل مبدأ مرة، وسجل انتهاكًا بشاشة ودليل وشدة. فحص عشوائي بلا مهام يفوت مسارات فشل وحالات حدية؛ مهام أساسية وفراغ وخطأ وانقطاع جزء فحص إلزامي.",
          ],
          en: [
            "System status: does the user know what is happening now? Real world: familiar language and order? Control: exit, undo, cancel? Consistency: one word, action, and form per meaning? Prevention: error prevented before its message? Recognition: visible options instead of recalled codes? Flexibility: expert shortcuts and beginner paths? Minimalism: every element serves the task? Recovery: error explains its fix? Help: searchable and task-focused, not an encyclopedia?",
            "Walk a full flow once per heuristic, recording violations with screen, evidence, and severity. Random inspection without tasks misses failure paths and edge states; core tasks, empty, error, and disconnection are mandatory inspection parts.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Heuristic check — booking flow\n1 Status: payment spinner? yes, with label\n2 Real world: 'slot' jargon -> 'appointment time'\n3 Control: cancel + undo present? undo missing\n4 Consistency: 'Confirm' vs 'Book now' same act\n5 Prevention: past dates selectable -> disable\n... continue through 10, log severity each",
          explanation: {
            ar: "فحص مبادئ متسلسل بدليل وشدة لكل انتهاك.",
            en: "Sequential heuristic inspection with evidence and severity per violation.",
          },
          expectedOutput: "3 Control: cancel + undo present? undo missing",
        },
        table: {
          title: {
            ar: "قرار: مبادئ نيلسن العشرة باختصار",
            en: "Decision: Nielsen's ten heuristics in brief",
          },
          headers: {
            ar: ["المبدأ", "سؤال فحص", "انتهاك مثال"],
            en: ["Heuristic", "Inspection question", "Example violation"],
          },
          rows: [
            {
              cellsAr: ["حالة نظام", "هل يعرف ما يحدث الآن؟", "صمت بعد إرسال"],
              cellsEn: [
                "System status",
                "Do they know what happens now?",
                "Silence after submit",
              ],
            },
            {
              cellsAr: [
                "عالم حقيقي",
                "لغة مستخدم مألوفة؟",
                "مصطلحات داخلية غامضة",
              ],
              cellsEn: [
                "Real world",
                "Familiar user language?",
                "Vague internal jargon",
              ],
            },
            {
              cellsAr: ["تحكم وحرية", "خروج وتراجع متاحان؟", "حذف بلا تراجع"],
              cellsEn: [
                "Control and freedom",
                "Exit and undo available?",
                "Delete without undo",
              ],
            },
            {
              cellsAr: [
                "اتساق ومعايير",
                "معنى واحد بشكل واحد؟",
                "زرا تأكيد مختلفان",
              ],
              cellsEn: [
                "Consistency and standards",
                "One meaning, one form?",
                "Two different confirm buttons",
              ],
            },
            {
              cellsAr: [
                "وقاية أخطاء",
                "منع قبل رسالة؟",
                "تاريخ ماضٍ قابل اختيار",
              ],
              cellsEn: [
                "Error prevention",
                "Prevented before message?",
                "Past date selectable",
              ],
            },
            {
              cellsAr: ["تعرف لا تذكر", "خيارات مرئية؟", "رموز يجب حفظها"],
              cellsEn: [
                "Recognition not recall",
                "Visible options?",
                "Codes that must be memorized",
              ],
            },
            {
              cellsAr: [
                "مرونة وكفاءة",
                "مسارات مبتدئ وخبير؟",
                "لا اختصار ولا إعادة حجز",
              ],
              cellsEn: [
                "Flexibility and efficiency",
                "Beginner and expert paths?",
                "No shortcut or rebooking",
              ],
            },
            {
              cellsAr: [
                "بساطة جمالية",
                "كل عنصر يخدم مهمة؟",
                "زخرفة تنافس إجراء",
              ],
              cellsEn: [
                "Aesthetic minimalism",
                "Every element serves task?",
                "Decoration competing with action",
              ],
            },
            {
              cellsAr: [
                "استرداد خطأ",
                "خطأ يشرح إصلاحه؟",
                "«إدخال غير صالح» فقط",
              ],
              cellsEn: [
                "Error recovery",
                "Error explains its fix?",
                "Bare 'Invalid input'",
              ],
            },
            {
              cellsAr: [
                "مساعدة وتوثيق",
                "مساعدة مهمة قابلة بحث؟",
                "موسوعة بلا بحث",
              ],
              cellsEn: [
                "Help and documentation",
                "Searchable task help?",
                "Encyclopedia without search",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مبدأ بلا دليل شاشة رأي",
            en: "Note: a heuristic without screen evidence is opinion",
          },
          body: {
            ar: "سجل شاشة وسلوكًا منتهكًا وشدة لكل ملاحظة.",
            en: "Record screen, violating behavior, and severity for every note.",
          },
        },
      },
      {
        title: {
          ar: "مراجعون مستقلون وتجميع شدة",
          en: "Independent reviewers and severity merging",
        },
        paragraphs: {
          ar: [
            "كل مراجع يفحص وحده بقائمة مبادئ ومهام، ثم جلسة تجميع تلغي مكررات وتوحد وصف مشكلة وتصنف شدة بتصويت أو نقاش دليل. اختلاف مراجعين على شدة يكشف افتراضات سياق تحسم بمهمة ومستخدم لا صوت أعلى. تقرير نهائي مشاكل مرتبة لا محضر آراء.",
            "شدة بأثر مهمة وتكرار واستمرارية: عائق يمنع حجزًا كارثي ولو رآه مراجع واحد؛ زخرفة مزعجة صغيرة ولو رآها كلهم. كلفة إصلاح عامل جدولة لا تخفيض شدة؛ مشكلة كارثية مكلفة تبقى كارثية بخطة مرحلية.",
          ],
          en: [
            "Each reviewer inspects alone with heuristic list and tasks; then a merging session removes duplicates, unifies problem descriptions, and classifies severity by vote or evidence debate. Reviewer disagreement on severity reveals context assumptions settled by task and user, not loudest voice. Final report is ranked problems, not opinion minutes.",
            "Severity by task impact, frequency, and persistence: a barrier blocking booking is catastrophic even if one reviewer saw it; annoying decoration is minor even if all saw it. Fix cost is a scheduling factor, not a severity reducer; an expensive catastrophic problem remains catastrophic with a phased plan.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Merge reviewer findings, rank by severity x frequency\nfindings=[('confirm below fold',4,3),('jargon slot',2,4),\n          ('no undo',3,2),('icon inconsistent',1,5)]\nfor name,sev,freq in sorted(findings,key=lambda x:-x[1]*x[2]):\n    print(f'{name:22s} score={sev*freq}')",
          explanation: {
            ar: "ترتيب مشاكل بشدة وتكرار بعد تجميع مراجعين.",
            en: "Ranking problems by severity and frequency after reviewer merging.",
          },
          expectedOutput: "confirm below fold     score=12\njargon slot            score=8\nno undo                score=6\nicon inconsistent      score=5",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: استقلال أولًا ثم تجميع",
            en: "Tip: independence first, then merging",
          },
          body: {
            ar: "فحص جماعي من بداية يجعل الجميع يرون ما يراه أول متكلم.",
            en: "Group inspection from the start makes everyone see what the first speaker sees.",
          },
        },
      },
      {
        title: {
          ar: "نقد بناء بهدف ومبدأ واقتراح",
          en: "Constructive critique by goal, principle, suggestion",
        },
        paragraphs: {
          ar: [
            "صيغة نقد: هدف ومهمة، ملاحظة بدليل، مبدأ أو بيانات، أثر على مستخدم، اقتراح اتجاه، سؤال لصاحب قرار. «لهدف حجز سريع، تأكيد أسفل طية فات ثلاثة مجربين وينتهك رؤية إجراء؛ جرّب تثبيته أسفل وقارن نجاحًا». نقد قابل تنفيذ وقياس لا ذوق متنكر خبرة.",
            "اطلب نقدًا بسؤال محدد ومرحلة: «هل تسلسل هذه شاشة يقود لتأكيد؟» لا «ما رأيكم؟». وافصل توليد أفكار عن تقييمها؛ نقد مبكر قاسٍ يقتل بدائل، ونقد متأخر لطيف يمرر كوارث. أمان نفسي وصراحة دليل معًا.",
          ],
          en: [
            "Critique format: goal and task, observation with evidence, principle or data, user impact, suggested direction, question for decision owner. 'For fast booking, below-fold confirmation was missed by three testers and violates action visibility; try sticky footer and compare success.' Actionable, measurable critique, not taste disguised as expertise.",
            "Request critique with a specific question and stage: 'Does this screen's hierarchy lead to confirmation?' not 'Thoughts?' Separate idea generation from evaluation; harsh early critique kills alternatives, gentle late critique passes catastrophes. Psychological safety and evidence frankness together.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Critique format:\nGoal: book in under 2 minutes (Sara, mobile)\nObservation: Confirm below fold; 3/5 testers missed\nPrinciple: visibility of action / hierarchy\nImpact: partial failures, abandonment\nSuggestion: sticky footer CTA; retest success\nQuestion: any content the sticky bar would hide?",
          explanation: {
            ar: "نقد بهدف ودليل ومبدأ وأثر واقتراح وسؤال.",
            en: "Critique with goal, evidence, principle, impact, suggestion, question.",
          },
          expectedOutput: "Observation: Confirm below fold; 3/5 testers missed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ذوق شخصي ليس نقد تصميم",
            en: "Warning: personal taste is not design critique",
          },
          body: {
            ar: "اربط كل ملاحظة بهدف ومبدأ أو بيانات وأثر مستخدم.",
            en: "Tie every note to goal, principle or data, and user impact.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجع واحد وحكم نهائي",
          en: "Mistake: one reviewer, final verdict",
        },
        body: {
          ar: "يرى جزءًا فقط؛ ثلاثة إلى خمسة مستقلين ثم تجميع شدة.",
          en: "Sees only a portion; three to five independent reviewers, then severity merging.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقد ذوق بلا مبدأ",
          en: "Mistake: taste critique without principle",
        },
        body: {
          ar: "«لا يعجبني» لا يصلح شيئًا؛ هدف ودليل ومبدأ وأثر واقتراح.",
          en: "'I dislike it' fixes nothing; goal, evidence, principle, impact, suggestion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إرشادي يستبدل مستخدمين",
          en: "Mistake: heuristics replacing users",
        },
        body: {
          ar: "خبير يتوقع ولا يعيش سياقًا؛ فحص ثم اختبار مستخدمين متكاملان.",
          en: "Experts predict without living context; inspection then user testing complement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقييم إرشادي كامل",
          en: "Exercise: a full heuristic evaluation",
        },
        prompt: {
          ar: "قيّم تدفق منتج بالمبادئ العشرة مع مراجعين آخرين مستقلين، وجمّع مشاكل بشدة ودليل وإصلاح مقترح.",
          en: "Evaluate a product flow with the ten heuristics alongside other independent reviewers; merge problems with severity, evidence, and proposed fixes.",
        },
        requirements: {
          ar: [
            "ثلاثة مراجعين مستقلين على الأقل.",
            "كل مشكلة بمبدأ وشاشة وشدة.",
          ],
          en: [
            "At least three independent reviewers.",
            "Every problem with heuristic, screen, severity.",
          ],
        },
        hint: {
          ar: "امشِ كل مبدأ عبر تدفق كامل مرة.",
          en: "Walk each heuristic across the full flow once.",
        },
        solution: {
          language: "text",
          code: "Top findings:\n[Catastrophic] Confirm below fold (status/action)\n[Major] No undo after cancel (control)\n[Major] Past dates selectable (prevention)\n[Minor] 'Slot' jargon (real world)",
          explanation: {
            ar: "مشاكل مرتبة بدليل لا آراء مبعثرة.",
            en: "Ranked problems with evidence, not scattered opinions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نقد تصميم بناء",
          en: "Exercise: constructive design critique",
        },
        prompt: {
          ar: "اكتب نقدًا لشاشة بصيغة هدف وملاحظة ومبدأ وأثر واقتراح وسؤال، واطلب نقدًا بسؤال محدد لعملك.",
          en: "Write critique of a screen in goal/observation/principle/impact/suggestion/question format, and request critique of your work with a specific question.",
        },
        requirements: {
          ar: [
            "لا ملاحظة ذوق بلا مبدأ أو بيانات.",
            "اقتراح قابل قياس بإعادة اختبار.",
          ],
          en: [
            "No taste note without principle or data.",
            "A suggestion measurable by retest.",
          ],
        },
        hint: {
          ar: "ابدأ بهدف مستخدم ومهمته لا بشكل شاشة.",
          en: "Start with user goal and task, not screen form.",
        },
        solution: {
          language: "text",
          code: "Goal: rebook in 30s for returning patients\nObservation: no rebook action on past visit\nPrinciple: flexibility/efficiency + recognition\nSuggestion: 'Book again' on past appointment\nMeasure: rebook task time before/after",
          explanation: {
            ar: "نقد يقود قرارًا وقياسًا لا جدال ذوق.",
            en: "Critique leading to decision and measurement, not taste argument.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عشرة نيلسن عدسة فحص: حالة وعالم وتحكم واتساق ووقاية وتعرف ومرونة وبساطة واسترداد ومساعدة.",
      "مراجعون مستقلون ثم تجميع وشدة بدليل شاشة.",
      "نقد بناء هدف وملاحظة ومبدأ وأثر واقتراح وسؤال.",
      "فحص إرشادي يصفي كوارث قبل اختبار مستخدمين ولا يستبدله.",
      "مشكلة كارثية واحدة قبل تجميلية كثيرة.",
    ],
    takeawaysEn: [
      "Nielsen's ten as inspection lens: status, real world, control, consistency, prevention, recognition, flexibility, minimalism, recovery, help.",
      "Independent reviewers, then merging and severity with screen evidence.",
      "Constructive critique: goal, observation, principle, impact, suggestion, question.",
      "Heuristic inspection filters catastrophes before user testing, never replaces it.",
      "One catastrophic problem before many cosmetic ones.",
    ],
    glossary: [
      {
        term: "التقييم الإرشادي (Heuristic Evaluation)",
        definition: {
          ar: "فحص خبير واجهة بمبادئ قابلية استخدام معروفة.",
          en: "Expert inspection of an interface against known usability principles.",
        },
      },
      {
        term: "مبادئ نيلسن (Nielsen Heuristics)",
        definition: {
          ar: "عشرة مبادئ عامة لتصميم واجهات قابلة استخدام.",
          en: "Ten general principles for usable interface design.",
        },
      },
      {
        term: "نقد التصميم (Design Critique)",
        definition: {
          ar: "تقييم بناء بهدف ودليل ومبدأ واقتراح إصلاح.",
          en: "Constructive evaluation by goal, evidence, principle, fix suggestion.",
        },
      },
      {
        term: "التعرف بدل التذكر (Recognition over Recall)",
        definition: {
          ar: "إظهار خيارات بدل مطالبة ذاكرة باستدعائها.",
          en: "Showing options instead of demanding memory recall.",
        },
      },
      {
        term: "الوقاية من الأخطاء (Error Prevention)",
        definition: {
          ar: "منع خطأ بتصميم قبل حدوثه ورسالته.",
          en: "Preventing errors by design before occurrence and message.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Merge reviewer findings, rank by severity x frequency\nfindings=[('confirm below fold',4,3),('jargon slot',2,4),\n          ('no undo',3,2),('icon inconsistent',1,5)]\nfor name,sev,freq in sorted(findings,key=lambda x:-x[1]*x[2]):\n    print(f'{name:22s} score={sev*freq}')",
    quiz: [
      {
        questionAr: "إرسال بلا أي مؤشر معالجة ثلاث ثوانٍ. أي مبدأ نيلسن ينتهك؟",
        questionEn:
          "Submission with no processing indicator for three seconds. Which Nielsen heuristic is violated?",
        optionsAr: [
          "بساطة جمالية",
          "مرونة وكفاءة",
          "مساعدة وتوثيق",
          "رؤية حالة النظام (Visibility of System Status)",
        ],
        optionsEn: [
          "Aesthetic minimalism",
          "Flexibility and efficiency",
          "Help and documentation",
          "Visibility of system status",
        ],
        answer: 3,
        explanationAr: "مستخدم يجب أن يعرف ما يحدث الآن دائمًا.",
        explanationEn: "Users must always know what is happening now.",
      },
      {
        questionAr: "لماذا مراجعون مستقلون قبل تجميع؟",
        questionEn: "Why independent reviewers before merging?",
        optionsAr: [
          "حتى لا يؤثر أول متكلم ببقية ويكشف كل مراجع مشاكل مختلفة",
          "لإطالة اجتماع",
          "لتصويت على ذوق",
          "لا سبب",
        ],
        optionsEn: [
          "So the first speaker does not influence others and each reviewer reveals different problems",
          "To lengthen the meeting",
          "To vote on taste",
          "No reason",
        ],
        answer: 0,
        explanationAr: "استقلال يكشف مشاكل أكثر من فحص جماعي موجه.",
        explanationEn:
          "Independence reveals more problems than steered group inspection.",
      },
      {
        questionAr: "نقد: «لا يعجبني هذا الأزرق». تحويله نقدًا بناء؟",
        questionEn:
          "Critique: 'I dislike this blue.' Converting it to constructive critique?",
        optionsAr: [
          "تكراره بصوت أعلى",
          "ربطه بهدف وتباين مقاس وأثر مستخدم واقتراح بديل مختبر",
          "حذف أزرق فورًا",
          "سؤال فريق ذوقه",
        ],
        optionsEn: [
          "Repeat it louder",
          "Tie it to goal, measured contrast, user impact, and a tested alternative suggestion",
          "Delete blue immediately",
          "Poll team taste",
        ],
        answer: 1,
        explanationAr: "نقد بهدف ودليل ومبدأ وأثر واقتراح.",
        explanationEn:
          "Critique by goal, evidence, principle, impact, suggestion.",
      },
      {
        questionAr: "تقييم إرشادي نظيف بلا مشاكل. هل يغني عن اختبار مستخدمين؟",
        questionEn:
          "A clean heuristic evaluation with no problems. Does it replace user testing?",
        optionsAr: [
          "نعم نهائيًا",
          "نعم إن كان مراجعًا واحدًا",
          "لا؛ خبير يتوقع ولا يعيش سياق مستخدم ودوافعه ونموذجه الذهني",
          "اختبار مستخدمين للذوق فقط",
        ],
        optionsEn: [
          "Yes, definitively",
          "Yes if one reviewer",
          "No; experts predict without living user context, motives, and mental models",
          "User testing is only for taste",
        ],
        answer: 2,
        explanationAr: "طريقتان متكاملتان بأدلة مختلفة.",
        explanationEn: "Two complementary methods with different evidence.",
      },
    ],
  },
  {
    slug: "ux-metrics-ab-testing-heart",
    titleAr: "مقاييس تجربة (UX Metrics) واختبار A/B وإطار HEART وتحليلات سلوك",
    titleEn:
      "UX metrics, A/B testing, the HEART framework, and behavior analytics",
    summaryAr:
      "قرارات تصميم بأدلة كمية: مقاييس تجربة (UX Metrics) بإطار HEART — سعادة وانخراط وتبنٍّ واحتفاظ ونجاح مهمة — قمع تحويل واحتفاظ وأفواج (Cohorts)، واختبار A/B بعينة ودلالة إحصائية وأخلاقية، بلا مقاييس غرور أو أنماط خادعة ترفع رقمًا وتدمر ثقة.",
    summaryEn:
      "Design decisions with quantitative evidence: UX metrics via the HEART framework—Happiness, Engagement, Adoption, Retention, Task success—conversion funnels, retention and cohorts, and A/B testing with sample, statistical significance, and ethics, without vanity metrics or dark patterns raising a number while destroying trust.",
    duration: "80 دقيقة",
    source: "https://www.nngroup.com/articles/ux-metrics/",
    prerequisitesAr: [
      "الدروس السابقة: اختبار استخدام وبيان مشكلة ومقاييس نجاح وخط أساس.",
      "منتج أو نموذج بمهام ومقاييس أولية قابلة تتبع.",
    ],
    prerequisitesEn: [
      "Previous lessons: usability testing, problem statement, success metrics, baseline.",
      "A product or prototype with trackable tasks and initial metrics.",
    ],
    objectivesAr: [
      "بناء مقاييس HEART بأهداف وإشارات ومقاييس لكل بعد.",
      "قراءة قمع تحويل واحتفاظ وأفواج (Cohorts) بلا استنتاج متسرع.",
      "تصميم اختبار A/B بفرضية وعينة ومدة ودلالة إحصائية.",
      "تمييز مقاييس غرور وأنماط خادعة (Dark Patterns) ورفضها.",
      "ربط مقياس تجربة بقرار تصميم وحراسة جودة وثقة.",
    ],
    objectivesEn: [
      "Build HEART metrics with goals, signals, and metrics per dimension.",
      "Read conversion funnels, retention, and cohorts without hasty conclusions.",
      "Design an A/B test with hypothesis, sample, duration, and statistical significance.",
      "Recognize and reject vanity metrics and dark patterns.",
      "Tie a UX metric to a design decision with quality and trust guardrails.",
    ],
    explanationAr: [
      "إطار HEART من Google خمسة أبعاد: سعادة (Happiness) رضا وSUS، انخراط (Engagement) تكرار وعمق استخدام ذي معنى، تبنٍّ (Adoption) مستخدمون جدد ينجحون أول مرة، احتفاظ (Retention) عودة عبر زمن، نجاح مهمة (Task Success) إتمام وزمن وأخطاء. لكل بعد هدف وإشارة سلوكية ومقياس رقمي؛ لا تقس كل شيء، اختر أبعادًا تخدم قرارًا حاليًا.",
      "قمع تحويل يكشف أين يهجر مستخدمون خطوة بخطوة؛ احتفاظ بأفواج (Cohorts) يقارن مجموعات بدأت زمنًا مختلفًا فيكشف تحسن منتج أو تدهوره بلا خلط قدماء وجدد. انخفاض احتفاظ يوم أول مشكلة تفعيل (Activation) غالبًا: لم يصل مستخدم لقيمة أولى سريعًا. رقم بلا تقسيم شريحة وسياق يخفي قصصًا متعاكسة.",
      "اختبار A/B يقارن نسختين بتوزيع عشوائي لقياس أثر تغيير واحد بفرضية معلنة: «زر مثبت يرفع إتمام حجز». عينة كافية ومدة دورة أسبوع كاملة على الأقل ودلالة إحصائية (Statistical Significance) وحد أدنى أثر عملي؛ إيقاف مبكر عند نتيجة جميلة صدفة انحياز. اختبار بلا حركة مرور كافية يعطي ضجيجًا متنكر يقين.",
      "مقاييس غرور — تنزيلات وإعجابات ومشاهدات — ترتفع بلا قيمة مستخدم. أنماط خادعة (Dark Patterns) ترفع تحويلًا بخداع: إلغاء مخفي، اشتراك متنكر زر، تأكيد مهين، رسوم مفاجئة. ربح قصير يدمر ثقة واحتفاظًا وسمعة وربما قانونًا. كل مقياس نمو تحرسه مقاييس ثقة وشكاوى وإلغاء ورضا؛ تصميم أخلاقي قرار عمل ذكي لا ترف.",
      "مقياس شمالي واحد لقيمة مسلمة تحرسه جودة، ولوحة مقاييس بتعريفات ثابتة ومصادر ومالكين. تغير تعريف مقياس بصمت يكسر مقارنة زمنية. اربط كل تجربة بقرار: إن نجحت نعمم، إن فشلت نتعلم ونوثق، إن تعادلت نبقي أبسط. بيانات بلا قرارات فضول مكلف.",
    ],
    explanationEn: [
      "Google's HEART framework has five dimensions: Happiness—satisfaction and SUS; Engagement—meaningful frequency and depth of use; Adoption—new users succeeding first time; Retention—returning over time; Task Success—completion, time, errors. Each dimension gets a goal, behavioral signal, and numeric metric; do not measure everything, choose dimensions serving a current decision.",
      "Conversion funnels reveal where users abandon step by step; cohort retention compares groups starting at different times, revealing product improvement or decline without mixing old and new. Day-one retention drop is usually an activation problem: users did not reach first value fast. A number without segment and context splits hides opposing stories.",
      "A/B testing compares two versions with random assignment to measure one change's effect under a declared hypothesis: 'Sticky button raises booking completion.' Sufficient sample, at least a full weekly cycle duration, statistical significance, and minimum practical effect; early stopping at a pretty result is chance bias. A test without enough traffic yields noise disguised as certainty.",
      "Vanity metrics—downloads, likes, views—rise without user value. Dark patterns raise conversion by deception: hidden cancellation, subscription disguised as button, confirm-shaming, surprise fees. Short gain destroys trust, retention, reputation, and possibly legality. Every growth metric is guarded by trust, complaint, cancellation, and satisfaction metrics; ethical design is smart business, not luxury.",
      "One North Star metric for delivered value guarded by quality, and a metrics dashboard with fixed definitions, sources, and owners. Silently changing a metric definition breaks time comparison. Tie every experiment to a decision: if it wins, roll out; if it fails, learn and document; if tied, keep simpler. Data without decisions is expensive curiosity.",
    ],
    sections: [
      {
        title: {
          ar: "HEART: هدف وإشارة ومقياس لكل بعد",
          en: "HEART: goal, signal, metric per dimension",
        },
        paragraphs: {
          ar: [
            "لكل بعد مختار اكتب هدفًا بشريًا وإشارة سلوك ومقياسًا: احتفاظ هدف «مرضى يعودون لمتابعة» إشارة «حجز ثانٍ خلال 90 يومًا» مقياس «نسبة فوج». نجاح مهمة هدف «حجز بلا مساعدة» مقياس إتمام وزمن وأخطاء. سعادة SUS ورضا بعد مهمة. أبعاد بلا قرار حالي تؤجل؛ لوحة عشرين مقياسًا لا يقرأها أحد.",
            "وازن أبعادًا متعارضة: انخراط أعلى بزمن شاشة قد يعني تيهًا لا قيمة؛ نجاح مهمة أسرع مع رضا منخفض ضغط خادع. HEART كامل يمنع تحسين بعد بتدمير آخر بصمت.",
          ],
          en: [
            "For each chosen dimension write a human goal, behavior signal, and metric: Retention goal 'patients return for follow-up,' signal 'second booking within 90 days,' metric 'cohort percentage.' Task Success goal 'booking unaided,' metrics completion, time, errors. Happiness via SUS and post-task satisfaction. Dimensions without a current decision wait; a twenty-metric dashboard nobody reads.",
            "Balance conflicting dimensions: higher engagement by screen time may mean being lost, not value; faster task success with low satisfaction is deceptive pressure. Full HEART prevents improving one dimension by silently destroying another.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HEART — clinic booking\nHappiness: SUS >= 75, post-task satisfaction\nEngagement: completed visits / active patient / month\nAdoption: % new users first booking in 7 days\nRetention: % cohort second booking in 90 days\nTask success: completion %, median time, errors",
          explanation: {
            ar: "أبعاد HEART بأهداف ومقاييس قابلة قرار.",
            en: "HEART dimensions with decision-ready goals and metrics.",
          },
          expectedOutput: "Retention: % cohort second booking in 90 days",
        },
        table: {
          title: {
            ar: "قرار: مقياس قيمة أم غرور؟",
            en: "Decision: value metric or vanity?",
          },
          headers: {
            ar: ["المقياس", "النوع", "لماذا"],
            en: ["Metric", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مواعيد مكتملة ناجحة أسبوعيًا",
                "قيمة شمالية",
                "قيمة مسلمة فعلية",
              ],
              cellsEn: [
                "Successful completed appointments weekly",
                "North Star value",
                "Actually delivered value",
              ],
            },
            {
              cellsAr: [
                "تنزيلات تطبيق",
                "غرور غالبًا",
                "لا تقول استعمالًا أو نجاحًا",
              ],
              cellsEn: [
                "App downloads",
                "Usually vanity",
                "Says nothing about use or success",
              ],
            },
            {
              cellsAr: ["احتفاظ فوج 90 يومًا", "قيمة", "عودة تدل رضا وحاجة"],
              cellsEn: [
                "90-day cohort retention",
                "Value",
                "Return signals satisfaction and need",
              ],
            },
            {
              cellsAr: ["زمن شاشة وحده", "غرور خطر", "قد يعني انخراطًا أو تيهًا"],
              cellsEn: [
                "Screen time alone",
                "Dangerous vanity",
                "May mean engagement or being lost",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: زمن شاشة أعلى قد يعني تيهًا",
            en: "Note: more screen time may mean being lost",
          },
          body: {
            ar: "انخراط بلا نجاح مهمة ورضا رقم غرور متنكر.",
            en: "Engagement without task success and satisfaction is vanity in disguise.",
          },
        },
      },
      {
        title: {
          ar: "قمع وأفواج: أين ولماذا ومن",
          en: "Funnels and cohorts: where, why, and who",
        },
        paragraphs: {
          ar: [
            "قمع خطوات بنسب انتقال وهجر يحدد أشد تسرب؛ قسمه بشريحة وجهاز ومصدر دخول فتظهر قصص مختلفة: هاتف يهجر دفعًا ومكتبي يكمل. ثم بحث نوعي يفسر سبب تسرب قبل إعادة تصميم عشوائية. رقم يحدد موضعًا، إنسان يفسر سببًا.",
            "احتفاظ أفواج بجدول بدء أسبوعي ونسب عودة أسابيع تالية يقارن تحسينات إصدارات بعدل. متوسط احتفاظ شامل يخفي تدهور جدد خلف وفاء قدماء. راقب تفعيل أول قيمة: نسبة تصل لحظة «آها» وزمنها؛ تحسينها يرفع احتفاظًا لاحقًا غالبًا.",
          ],
          en: [
            "A step funnel with transition and abandonment rates locates the worst leak; split by segment, device, and entry source and different stories appear: phone abandons payment, desktop completes. Then qualitative research explains leak cause before random redesign. Numbers locate; humans explain.",
            "Cohort retention in a weekly-start table with following-week return rates fairly compares release improvements. Overall average retention hides new-user decline behind old-user loyalty. Watch first-value activation: percentage reaching the 'aha' moment and its time; improving it usually raises later retention.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Funnel + cohort retention sketch\nfunnel=[('visit',10000),('pick slot',6200),\n        ('details',4800),('pay',2900),('booked',2700)]\nfor (a,n),(b,m) in zip(funnel,funnel[1:]):\n    print(f'{a}->{b}: {m/n:.0%} pass')\ncohorts={'Jan':[100,42,31,26],'Feb':[100,48,37,31]}\nprint('Feb cohort retains better:',cohorts['Feb'][3]>cohorts['Jan'][3])",
          explanation: {
            ar: "قمع يحدد تسربًا وأفواج تقارن إصدارات بعدل.",
            en: "A funnel locating leakage and cohorts fairly comparing releases.",
          },
          expectedOutput: "visit->pick slot: 62% pass\npick slot->details: 77% pass\ndetails->pay: 60% pass\npay->booked: 93% pass\nFeb cohort retains better: True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قسم الرقم قبل تفسيره",
            en: "Tip: segment the number before interpreting it",
          },
          body: {
            ar: "متوسط شامل يخفي قصص شرائح متعاكسة تمامًا.",
            en: "An overall average hides completely opposing segment stories.",
          },
        },
      },
      {
        title: {
          ar: "A/B منضبط وأخلاقي",
          en: "Disciplined, ethical A/B testing",
        },
        paragraphs: {
          ar: [
            "فرضية واحدة وتغيير رئيسي واحد وتوزيع عشوائي ومقياس نجاح وحراسة معلنة قبل بدء. احسب عينة لأثر أدنى عملي، وشغل دورة أسبوع كاملة على الأقل لتغطية أيام مختلفة، ولا توقف عند دلالة مبكرة جميلة. وثق نتيجة سلبية كما إيجابية؛ إخفاء فشل يكرر تجارب ميتة.",
            "أخلاقية تجربة: لا خداع ولا أسعار تمييزية خفية ولا حجب وصول أو أمان عن مجموعة. نمط خادع يفوز باختبار قصير ويخسر ثقة واحتفاظًا طويلًا؛ حراسة شكاوى وإلغاء ورضا تكشفه. إن احتاج تصميم خداعًا لينجح فعرض قيمته ضعيف.",
          ],
          en: [
            "One hypothesis, one main change, random assignment, success and guardrail metrics declared before starting. Compute sample for minimum practical effect, run at least a full weekly cycle covering different days, and do not stop at pretty early significance. Document negative results like positive; hiding failure repeats dead experiments.",
            "Experiment ethics: no deception, hidden discriminatory pricing, or withholding access/safety from a group. A dark pattern wins a short test and loses long trust and retention; complaint, cancellation, and satisfaction guardrails expose it. If design needs deception to succeed, its value proposition is weak.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# A/B result sketch: completion A vs B\nimport math\na=(270,1000); b=(320,1000)\npa,pb=a[0]/a[1],b[0]/b[1]\nse=math.sqrt(pa*(1-pa)/a[1]+pb*(1-pb)/b[1])\nz=(pb-pa)/se\nprint(f'A {pa:.1%} B {pb:.1%} diff {pb-pa:.1%} z={z:.2f}')\nprint('significant ~95%:', abs(z)>1.96)",
          explanation: {
            ar: "دلالة تقريبية لفرق إتمام بين نسختين.",
            en: "Approximate significance for completion difference between versions.",
          },
          expectedOutput: "A 27.0% B 32.0% diff 5.0% z=2.46\nsignificant ~95%: True",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إيقاف مبكر عند نتيجة جميلة انحياز",
            en: "Warning: early stopping at a pretty result is bias",
          },
          body: {
            ar: "عينة ومدة معلنتان قبل بدء، ونتيجة سلبية توثق كما إيجابية.",
            en: "Sample and duration declared before starting; negative results documented like positive.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقياس غرور يقود تصميمًا",
          en: "Mistake: a vanity metric leading design",
        },
        body: {
          ar: "تنزيلات وإعجابات ترتفع بلا قيمة؛ قس نجاح مهمة واحتفاظًا ورضا.",
          en: "Downloads and likes rise without value; measure task success, retention, satisfaction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: A/B بعينة ضئيلة وإيقاف مبكر",
          en: "Mistake: A/B with tiny sample and early stopping",
        },
        body: {
          ar: "ضجيج متنكر يقين؛ عينة ومدة ودلالة معلنة قبل بدء.",
          en: "Noise disguised as certainty; sample, duration, significance declared beforehand.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نمط خادع يرفع تحويلًا",
          en: "Mistake: a dark pattern raising conversion",
        },
        body: {
          ar: "خداع يدمر ثقة واحتفاظًا وسمعة؛ حراسة شكاوى وإلغاء ورضا.",
          en: "Deception destroys trust, retention, reputation; guard with complaints, cancellation, satisfaction.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لوحة HEART لمنتج",
          en: "Exercise: a HEART dashboard for a product",
        },
        prompt: {
          ar: "ابنِ جدول HEART بهدف وإشارة ومقياس وخط أساس وهدف لكل بعد، واختر مقياسًا شماليًا وحراستين.",
          en: "Build a HEART table with goal, signal, metric, baseline, and target per dimension; choose a North Star and two guardrails.",
        },
        requirements: {
          ar: ["خمسة أبعاد موثقة تعريفات ثابتة.", "حراسة ثقة ورضا بجانب نمو."],
          en: [
            "Five dimensions with fixed documented definitions.",
            "Trust and satisfaction guardrails beside growth.",
          ],
        },
        hint: {
          ar: "ابدأ بقيمة مسلمة لمستخدم لا نشاط شركة.",
          en: "Start with value delivered to users, not company activity.",
        },
        solution: {
          language: "text",
          code: "North Star: successful bookings/week\nGuardrails: complaints <1%, SUS >=75,\n  cancellation completion >95% (no dark pattern)\nHEART table with baseline -> target per dimension",
          explanation: {
            ar: "مقاييس قيمة محروسة بثقة لا غرور.",
            en: "Value metrics guarded by trust, not vanity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تصميم اختبار A/B أخلاقي",
          en: "Exercise: design an ethical A/B test",
        },
        prompt: {
          ar: "صمم اختبارًا بفرضية وتغيير واحد ومقياس نجاح وحراسة وعينة ومدة وقرار لكل نتيجة محتملة.",
          en: "Design a test with hypothesis, one change, success and guardrail metrics, sample, duration, and a decision for each possible outcome.",
        },
        requirements: {
          ar: ["عينة ومدة معلنتان قبل بدء.", "قرار فوز وخسارة وتعادل موثق."],
          en: [
            "Sample and duration declared before starting.",
            "Documented win, lose, and tie decisions.",
          ],
        },
        hint: {
          ar: "اختر تغييرًا واحدًا قابل عزو أثره.",
          en: "Choose one change whose effect can be attributed.",
        },
        solution: {
          language: "text",
          code: "Hypothesis: sticky CTA raises completion 5pts\nA current / B sticky, random 50/50\nSuccess: completion; Guard: complaints, SUS\nRun: full 2 weeks, min sample precomputed\nWin: roll out. Lose: document. Tie: keep simpler.",
          explanation: {
            ar: "تجربة منضبطة أخلاقية بقرارات معلنة سلفًا.",
            en: "A disciplined ethical experiment with predeclared decisions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "HEART سعادة وانخراط وتبنٍّ واحتفاظ ونجاح مهمة بأهداف وإشارات ومقاييس.",
      "قمع يحدد تسربًا وأفواج تقارن بعدل وتقسيم يكشف قصصًا.",
      "A/B فرضية وعشوائية وعينة ومدة ودلالة بلا إيقاف مبكر.",
      "مقاييس غرور وأنماط خادعة ترفض ولو رفعت رقمًا قصيرًا.",
      "مقياس شمالي قيمة تحرسه ثقة ورضا وشكاوى وإلغاء.",
    ],
    takeawaysEn: [
      "HEART: happiness, engagement, adoption, retention, task success with goals, signals, metrics.",
      "Funnels locate leakage, cohorts compare fairly, segmentation reveals stories.",
      "A/B: hypothesis, randomization, sample, duration, significance, no early stopping.",
      "Vanity metrics and dark patterns rejected even if they raise a short-term number.",
      "A North Star value metric guarded by trust, satisfaction, complaints, cancellation.",
    ],
    glossary: [
      {
        term: "إطار HEART (HEART Framework)",
        definition: {
          ar: "أبعاد مقاييس تجربة: سعادة وانخراط وتبنٍّ واحتفاظ ونجاح مهمة.",
          en: "UX metric dimensions: happiness, engagement, adoption, retention, task success.",
        },
      },
      {
        term: "اختبار A/B (A/B Testing)",
        definition: {
          ar: "مقارنة نسختين بتوزيع عشوائي لقياس أثر تغيير.",
          en: "Comparing two versions with random assignment to measure change effect.",
        },
      },
      {
        term: "الفوج (Cohort)",
        definition: {
          ar: "مجموعة بدأت استعمالًا في فترة واحدة وتتبع عبر زمن.",
          en: "A group starting use in one period, tracked over time.",
        },
      },
      {
        term: "النمط الخادع (Dark Pattern)",
        definition: {
          ar: "تصميم يخدع مستخدمًا لفعل ضد مصلحته.",
          en: "Design deceiving users into actions against their interest.",
        },
      },
      {
        term: "الدلالة الإحصائية (Statistical Significance)",
        definition: {
          ar: "احتمال فرق ملاحظ ليس صدفة ضمن حدود معلنة.",
          en: "Probability an observed difference is not chance within declared bounds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Funnel + cohort retention sketch\nfunnel=[('visit',10000),('pick slot',6200),\n        ('details',4800),('pay',2900),('booked',2700)]\nfor (a,n),(b,m) in zip(funnel,funnel[1:]):\n    print(f'{a}->{b}: {m/n:.0%} pass')\ncohorts={'Jan':[100,42,31,26],'Feb':[100,48,37,31]}\nprint('Feb cohort retains better:',cohorts['Feb'][3]>cohorts['Jan'][3])",
    quiz: [
      {
        questionAr: "تنزيلات ترتفع واحتفاظ ونجاح مهمة ينخفضان. قراءة صحيحة؟",
        questionEn:
          "Downloads rise while retention and task success fall. Correct reading?",
        optionsAr: [
          "مقياس غرور يخفي قيمة متدهورة؛ عالج تفعيلًا ونجاح مهمة",
          "منتج ينجح بالتنزيلات",
          "احتفاظ لا يهم",
          "زد إعلانات فقط",
        ],
        optionsEn: [
          "A vanity metric hides deteriorating value; fix activation and task success",
          "Product succeeds by downloads",
          "Retention does not matter",
          "Just add ads",
        ],
        answer: 0,
        explanationAr: "قيمة مسلمة واحتفاظ ونجاح يهزمون نشاطًا سطحيًا.",
        explanationEn:
          "Delivered value, retention, and success beat surface activity.",
      },
      {
        questionAr: "اختبار A/B يتقدم B بعد يومين بعينة صغيرة. تصرف منضبط؟",
        questionEn:
          "In an A/B test B leads after two days with a small sample. Disciplined behavior?",
        optionsAr: [
          "إيقاف وتعميم فورًا",
          "إكمال عينة ومدة معلنتين قبل حكم دلالة وأثر",
          "إعلان فوز للفريق",
          "تغيير مقياس نجاح",
        ],
        optionsEn: [
          "Stop and roll out immediately",
          "Complete declared sample and duration before judging significance and effect",
          "Announce victory to the team",
          "Change the success metric",
        ],
        answer: 1,
        explanationAr: "إيقاف مبكر عند نتيجة جميلة انحياز صدفة.",
        explanationEn: "Early stopping at a pretty result is chance bias.",
      },
      {
        questionAr: "إخفاء إلغاء اشتراك يرفع احتفاظًا مقاسًا قصيرًا. حكم تصميمي؟",
        questionEn:
          "Hiding subscription cancellation raises short-term measured retention. Design verdict?",
        optionsAr: [
          "ذكاء نمو مشروع",
          "احتفاظ بأي وسيلة نجاح",
          "نمط خادع يدمر ثقة واحتفاظًا حقيقيًا وسمعة ويرفض",
          "مقياس وحده يحكم",
        ],
        optionsEn: [
          "Legitimate growth cleverness",
          "Retention by any means is success",
          "A dark pattern destroying trust, real retention, and reputation; rejected",
          "The metric alone decides",
        ],
        answer: 2,
        explanationAr: "حراسة ثقة وشكاوى وإلغاء تكشف خداعًا قصيرًا.",
        explanationEn:
          "Trust, complaint, and cancellation guardrails expose short-term deception.",
      },
      {
        questionAr: "احتفاظ شامل ثابت لكن فوج جدد يتدهور. أداة كشفته؟",
        questionEn:
          "Overall retention is flat but the new cohort deteriorates. What revealed it?",
        optionsAr: [
          "متوسط شامل وحده",
          "إعجابات",
          "زمن شاشة",
          "تحليل أفواج يقارن مجموعات بدء زمنية بعدل",
        ],
        optionsEn: [
          "Overall average alone",
          "Likes",
          "Screen time",
          "Cohort analysis fairly comparing time-start groups",
        ],
        answer: 3,
        explanationAr: "متوسط يخفي وفاء قدماء تدهور جدد.",
        explanationEn:
          "Averages hide new-user decline behind old-user loyalty.",
      },
    ],
  },
  {
    slug: "mobile-web-platform-guidelines",
    titleAr:
      "تصميم الهاتف والويب (Mobile & Web) وإرشادات المنصات Material وHuman Interface",
    titleEn:
      "Mobile and web design with Material and Human Interface guidelines",
    summaryAr:
      "سياقات استعمال مختلفة تصمم بوعي: هاتف بيد واحدة وإبهام وانقطاع، ويب بفأرة ولوحة ونوافذ متعددة، وإرشادات Material Design لأندرويد وHuman Interface Guidelines لآبل، وأنماط تنقل وإيماءات وملاحظات منصة تحترم توقع مستخدم دون نسخ أعمى.",
    summaryEn:
      "Different usage contexts designed consciously: phone one-handed with thumb and interruptions, web with mouse, keyboard, and multiple windows; Material Design guidelines for Android and Human Interface Guidelines for Apple; platform navigation, gesture, and feedback patterns respecting user expectation without blind copying.",
    duration: "75 دقيقة",
    source: "https://developer.apple.com/design/human-interface-guidelines/",
    prerequisitesAr: [
      "الدروس السابقة: تجاوب وشبكات وتفاعل ووصول ومكونات.",
      "منتج يعمل هاتفًا وويبًا أو أحدهما بسياق واضح.",
    ],
    prerequisitesEn: [
      "Previous lessons: responsive design, grids, interaction, accessibility, components.",
      "A product running on phone and web, or one with clear context.",
    ],
    objectivesAr: [
      "تصميم هاتف لمنطقة إبهام ويد واحدة وانقطاعات متكررة.",
      "تمييز أنماط Material وHIG تنقلًا وإيماءات ومكونات.",
      "تصميم ويب لفأرة ولوحة وتمرير ونوافذ وروابط قابلة مشاركة.",
      "اختيار تطبيق أصلي أو ويب متجاوب أو هجين بمعايير مهمة وسياق.",
      "احترام توقع منصة مع هوية علامة متسقة عبر منصات.",
    ],
    objectivesEn: [
      "Design phone for thumb zone, one hand, and frequent interruptions.",
      "Distinguish Material and HIG patterns in navigation, gestures, components.",
      "Design web for mouse, keyboard, scrolling, windows, and shareable links.",
      "Choose native app, responsive web, or hybrid by task and context criteria.",
      "Respect platform expectation with consistent brand identity across platforms.",
    ],
    explanationAr: [
      "هاتف سياق قاسٍ: يد واحدة وإبهام يصل أسفل شاشة أسهل من أعلاها، إضاءة شمس وحركة وانقطاعات ومكالمات وإشعارات، اتصال متذبذب وبطارية محدودة. إجراء رئيسي في منطقة إبهام سفلية، أهداف لمس 44px على الأقل، حفظ حالة عند انقطاع، ومهام قصيرة قابلة استئناف. تصميم مكتبي مصغر على هاتف فشل سياق لا حجم فقط.",
      "Material Design لأندرويد وHuman Interface Guidelines لآبل لغتا توقع: تنقل سفلي وشريط تطبيق وزر عائم في Material، شريط تبويب وتنقل هرمي وإيماءات رجوع في HIG، ومكونات وحركات وطباعة لكل منصة. احترام إرشادات يجعل منتجًا مألوفًا فورًا؛ كسرها يحتاج سبب قيمة واضحًا لا غرور علامة. هوية علامة بألوان ومحتوى وصوت، لا بإعادة اختراع زر رجوع.",
      "ويب سياق غنى: فأرة دقيقة وتمرير ولوحة مفاتيح ونوافذ وتبويبات وروابط عميقة قابلة مشاركة وحفظ وبحث محرك. حالات تمرير مؤشر، اختصارات لوحة، تحديد نص ونسخ، وعودة متصفح تعمل كما يتوقع مستخدم. كسر زر عودة أو رابط لا يشارك خيانة ويب. تجاوب ويب من هاتف لمكتبي بشبكة ونقاط تحول كما تعلمت.",
      "اختيار منصة بقرار مهمة: تطبيق أصلي لأداء وإشعارات وقدرات جهاز وتجربة منصة عميقة بكلفة بناء وصيانة مضاعفة؛ ويب متجاوب لوصول فوري وروابط وتحديث بلا متجر؛ هجين أو PWA وسط بقدرات متزايدة. ابدأ حيث مستخدموك ومهمتهم وميزانيتك، لا حيث حماس تقني. منتج ويب ممتاز يهزم تطبيقًا أصليًا مهملًا.",
    ],
    explanationEn: [
      "Phone is a harsh context: one hand, thumb reaching screen bottom easier than top, sunlight, motion, interruptions, calls and notifications, fluctuating connection, limited battery. Primary action in the lower thumb zone, touch targets at least 44px, state saved on interruption, short resumable tasks. A shrunken desktop design on phone is a context failure, not only size.",
      "Material Design for Android and Human Interface Guidelines for Apple are expectation languages: bottom navigation, app bar, and floating action button in Material; tab bar, hierarchical navigation, and back gestures in HIG; components, motion, and typography per platform. Respecting guidelines makes a product instantly familiar; breaking them needs a clear value reason, not brand vanity. Brand identity via color, content, and voice, not reinventing the back button.",
      "Web is a rich context: precise mouse, hover, keyboard, windows, tabs, deep links shareable and bookmarkable, search engines. Hover states, keyboard shortcuts, text selection and copying, and browser back working as users expect. Breaking back or unshareable links betrays the web. Responsive web from phone to desktop with grid and breakpoints as learned.",
      "Platform choice by task decision: native app for performance, notifications, device capabilities, and deep platform experience at doubled build/maintenance cost; responsive web for instant access, links, and store-free updates; hybrid or PWA in between with growing capabilities. Start where your users, task, and budget are, not technical enthusiasm. An excellent web product beats a neglected native app.",
    ],
    sections: [
      {
        title: {
          ar: "هاتف: إبهام وانقطاع واستئناف",
          en: "Phone: thumb, interruption, resumption",
        },
        paragraphs: {
          ar: [
            "منطقة إبهام مريحة أسفل ووسط شاشة لإجراءات متكررة، وأعلى شاشة لمعلومة وتنقل أقل تكرارًا وخطورة. حذف وحذف حساب بعيد عن إبهام عابر. شريط تنقل سفلي 3-5 وجهات رئيسية بأيقونة وتسمية نصية؛ أيقونة وحدها تخمين. حفظ مسودة وحالة تمرير وموضع عند مكالمة أو تبديل تطبيق.",
            "إشعارات باحترام: قيمة فورية وسيطرة مستخدم وتوقيت مناسب، لا إزعاج نمو. عمل دون اتصال لمهام أساسية بمزامنة معلنة عند عودة. بطارية وبيانات موارد مستخدم تحترم بصور مضغوطة وتحميل كسول وطلبات قليلة.",
          ],
          en: [
            "Comfortable thumb zone at screen bottom and center for frequent actions; top for information and less frequent, dangerous navigation. Deletion and account removal far from a passing thumb. Bottom navigation with 3-5 main destinations, icon plus text label; icon alone is guessing. Save draft, scroll state, and position on calls or app switching.",
            "Notifications with respect: immediate value, user control, suitable timing, not growth annoyance. Offline work for core tasks with declared sync on return. Battery and data are user resources respected via compressed images, lazy loading, and few requests.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Mobile layout rules:\n- Primary CTA in lower thumb zone, full width\n- Bottom nav 3-5 items, icon + text label\n- Touch targets >= 44px, spacing >= 8px\n- Draft autosaved; resume after interruption\n- Destructive actions far from casual thumb",
          explanation: {
            ar: "قواعد هاتف بإبهام وانقطاع وهدف لمس.",
            en: "Phone rules for thumb, interruption, and touch targets.",
          },
          expectedOutput: "- Primary CTA in lower thumb zone, full width",
        },
        table: {
          title: {
            ar: "قرار: أصلي أم ويب أم هجين؟",
            en: "Decision: native, web, or hybrid?",
          },
          headers: {
            ar: ["الخيار", "يناسب", "كلفة وحد"],
            en: ["Option", "Fits", "Cost and limit"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق أصلي (Native)",
                "أداء وقدرات جهاز وإشعارات عميقة",
                "بناء وصيانة منصتين ومتجر",
              ],
              cellsEn: [
                "Native app",
                "Performance, device capabilities, deep notifications",
                "Two-platform build/maintenance and stores",
              ],
            },
            {
              cellsAr: [
                "ويب متجاوب (Responsive Web)",
                "وصول فوري وروابط وتحديث سريع",
                "قدرات جهاز وإشعارات محدودة نسبيًا",
              ],
              cellsEn: [
                "Responsive web",
                "Instant access, links, fast updates",
                "Relatively limited device/notification capabilities",
              ],
            },
            {
              cellsAr: [
                "هجين/PWA",
                "وسط بقدرات متزايدة وتثبيت",
                "فروق منصات وحدود متصفح",
              ],
              cellsEn: [
                "Hybrid/PWA",
                "Middle ground, growing capabilities, installable",
                "Platform differences and browser limits",
              ],
            },
            {
              cellsAr: [
                "ويب أولًا ثم أصلي",
                "تحقق طلب قبل استثمار كبير",
                "تجربة أولى أقل عمق منصة",
              ],
              cellsEn: [
                "Web first, then native",
                "Validate demand before large investment",
                "First experience less platform-deep",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مكتبي مصغر ليس تصميم هاتف",
            en: "Note: shrunken desktop is not phone design",
          },
          body: {
            ar: "سياق يد وحركة وانقطاع يغير أولويات لا مقاسات فقط.",
            en: "Hand, motion, and interruption context changes priorities, not only sizes.",
          },
        },
      },
      {
        title: {
          ar: "Material وHIG: توقع منصة يحترم",
          en: "Material and HIG: respecting platform expectation",
        },
        paragraphs: {
          ar: [
            "أندرويد Material: شريط تطبيق علوي، تنقل سفلي أو درج، زر إجراء عائم لفعل رئيسي واحد، مكونات وحالات وحركة بمواصفات معروفة. آبل HIG: شريط تبويب سفلي، تنقل هرمي بسهم رجوع وإيماءة حافة، قوائم ولوحات بأسلوب نظام. مستخدم ينقل عادات منصة لمنتجك؛ احترامها تعلم مجاني.",
            "هوية علامة لا تعني مكونات غريبة في كل منصة؛ ألوان وخطوط وصوت محتوى وصور تحمل هوية، وسلوك تنقل ورجوع وإيماءات يتبع منصة. كسر إرشاد لسبب قيمة موثق واختبار مستخدمين، لا لأن فريقًا ملّ معيارًا.",
          ],
          en: [
            "Android Material: top app bar, bottom navigation or drawer, floating action button for one primary action, known-spec components, states, and motion. Apple HIG: bottom tab bar, hierarchical navigation with back arrow and edge gesture, system-style menus and sheets. Users transfer platform habits to your product; respecting them is free learning.",
            "Brand identity does not mean strange components per platform; colors, fonts, content voice, and imagery carry identity, while navigation, back, and gesture behavior follow the platform. Break a guideline for a documented value reason and user testing, not because a team tired of a standard.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Platform expectations:\nAndroid/Material: app bar, bottom nav,\n  FAB for one primary action, back gesture/button\niOS/HIG: tab bar, hierarchical nav,\n  edge-swipe back, system sheets and alerts\nBrand layer: color, type, voice, imagery\nBehavior layer: follow the platform",
          explanation: {
            ar: "هوية علامة فوق سلوك منصة متوقع.",
            en: "Brand identity above expected platform behavior.",
          },
          expectedOutput: "Behavior layer: follow the platform",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عادات منصة تعلم مجاني",
            en: "Tip: platform habits are free learning",
          },
          body: {
            ar: "كل نمط مألوف تحترمه يوفر شرحًا وتعثرًا على مستخدم.",
            en: "Every familiar pattern you respect saves users explanation and stumbling.",
          },
        },
      },
      {
        title: {
          ar: "ويب: روابط وعودة ولوحة وتمرير",
          en: "Web: links, back, keyboard, hover",
        },
        paragraphs: {
          ar: [
            "كل حالة مهمة برابط عميق قابل مشاركة وحفظ وعودة متصفح تعمل بتوقع. تمرير مؤشر يكشف تلميحات لا يخفي إجراءات أساسية عن لمس ولوحة. اختصارات لوحة لخبراء بلا كسر معايير متصفح. تحديد نص ونسخ يعملان؛ منع نسخ عداء مستخدم.",
            "أداء ويب تجربة: تحميل سريع وهيكل عظمي وصور متجاوبة وخطوط محسنة. صفحة بطيئة تهجر قبل تصميم يرى. قياس أداء حقيقي على أجهزة واتصالات مستخدمين لا مكتب ألياف. ويب ممتاز سريع وروابطه صادقة وعودته موثوقة.",
          ],
          en: [
            "Every important state has a deep link shareable and bookmarkable; browser back works as expected. Hover reveals hints without hiding core actions from touch and keyboard. Keyboard shortcuts for experts without breaking browser standards. Text selection and copying work; blocking copy is user hostility.",
            "Web performance is experience: fast loading, skeletons, responsive images, optimized fonts. A slow page abandons before design is seen. Measure real performance on user devices and connections, not office fiber. Excellent web is fast, honest in links, reliable in back behavior.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Web contract:\n- Deep link per important state, shareable\n- Browser back/forward always work as expected\n- Hover hints, never hover-only core actions\n- Keyboard shortcuts without breaking browser keys\n- Text selectable and copyable",
          explanation: {
            ar: "عقد ويب بروابط وعودة ولوحة ونسخ.",
            en: "A web contract of links, back, keyboard, and copying.",
          },
          expectedOutput: "- Browser back/forward always work as expected",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كسر زر عودة خيانة ويب",
            en: "Warning: breaking the back button betrays the web",
          },
          body: {
            ar: "عودة متصفح توقع أساسي؛ كسرها يحبس مستخدمًا ويهجره.",
            en: "Browser back is a core expectation; breaking it traps and abandons users.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مكتبي مصغر على هاتف",
          en: "Mistake: shrunken desktop on phone",
        },
        body: {
          ar: "سياق إبهام وانقطاع وحركة يغير أولويات وتخطيطًا لا مقاسًا فقط.",
          en: "Thumb, interruption, and motion context changes priorities and layout, not only size.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة اختراع رجوع منصة",
          en: "Mistake: reinventing platform back",
        },
        body: {
          ar: "هوية لا تبرر كسر عادة تنقل؛ سلوك منصة وهوية محتوى ولون.",
          en: "Identity does not justify breaking navigation habit; platform behavior, brand content and color.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إجراءات ويب بتمرير فقط",
          en: "Mistake: hover-only web actions",
        },
        body: {
          ar: "لمس ولوحة لا يصلانها؛ تمرير تلميح وإجراء ظاهر بديل دائمًا.",
          en: "Touch and keyboard cannot reach them; hover hints, visible action alternative always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعادة تصميم هاتف بإبهام",
          en: "Exercise: thumb-first phone redesign",
        },
        prompt: {
          ar: "أعد ترتيب شاشة هاتف بإجراء رئيسي منطقة إبهام وتنقل سفلي مسمى وأهداف لمس وحفظ انقطاع.",
          en: "Rearrange a phone screen with primary action in thumb zone, labeled bottom navigation, touch targets, and interruption saving.",
        },
        requirements: {
          ar: [
            "إجراء رئيسي سفلي وخطير بعيد عن إبهام عابر.",
            "أهداف 44px وتنقل أيقونة ونص.",
          ],
          en: [
            "Primary action low; dangerous far from casual thumb.",
            "44px targets and icon-plus-text navigation.",
          ],
        },
        hint: {
          ar: "امسك هاتفًا بيد واحدة وجرّب مهمة ماشيًا.",
          en: "Hold a phone one-handed and try the task while walking.",
        },
        solution: {
          language: "text",
          code: "Before: CTA top-right, icon-only nav, 32px targets\nAfter: sticky bottom CTA, labeled bottom nav,\n44px targets, draft autosave on interruption",
          explanation: {
            ar: "سياق هاتف حقيقي يقود تخطيطًا لا تصغير مكتبي.",
            en: "Real phone context drives layout, not desktop shrinking.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار منصة مبرر",
          en: "Exercise: a justified platform decision",
        },
        prompt: {
          ar: "لمنتج تختاره قارن أصليًا وويبًا وهجينًا بمهمة ومستخدم وميزانية وقدرات واختر بمعايير موثقة.",
          en: "For a chosen product, compare native, web, and hybrid by task, user, budget, and capabilities; choose with documented criteria.",
        },
        requirements: {
          ar: [
            "معايير مهمة وسياق وكلفة صريحة.",
            "خطة تحقق طلب قبل استثمار كبير.",
          ],
          en: [
            "Explicit task, context, and cost criteria.",
            "A demand-validation plan before large investment.",
          ],
        },
        hint: {
          ar: "ابدأ حيث مستخدموك فعلًا لا حماس تقني.",
          en: "Start where your users actually are, not technical enthusiasm.",
        },
        solution: {
          language: "text",
          code: "Decision: responsive web first\nWhy: link sharing core, update speed, budget\nRevisit native when: push + offline demand proven\nby retention data, not opinion",
          explanation: {
            ar: "قرار منصة بمهمة وبيانات لا موضة تقنية.",
            en: "A platform decision by task and data, not tech fashion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هاتف إبهام ويد وانقطاع واستئناف وأهداف لمس كبيرة.",
      "Material وHIG لغتا توقع تحترمان وهوية فوقهما.",
      "ويب روابط عميقة وعودة صادقة ولوحة وتمرير تلميحي.",
      "منصة بقرار مهمة وسياق وميزانية لا حماس تقني.",
      "أداء واتصال وبطارية موارد مستخدم جزء تجربة.",
    ],
    takeawaysEn: [
      "Phone: thumb, one hand, interruption, resumption, large touch targets.",
      "Material and HIG are expectation languages respected, identity above them.",
      "Web: deep links, honest back, keyboard, hinting hover.",
      "Platform by task, context, and budget decision, not tech enthusiasm.",
      "Performance, connection, and battery are user resources, part of experience.",
    ],
    glossary: [
      {
        term: "منطقة الإبهام (Thumb Zone)",
        definition: {
          ar: "مساحة شاشة يصلها إبهام يد واحدة براحة.",
          en: "Screen area a one-handed thumb reaches comfortably.",
        },
      },
      {
        term: "إرشادات Material (Material Design)",
        definition: {
          ar: "نظام تصميم Google وإرشادات أندرويد وتفاعل.",
          en: "Google's design system and Android interaction guidelines.",
        },
      },
      {
        term: "إرشادات واجهة بشرية (Human Interface Guidelines)",
        definition: {
          ar: "إرشادات Apple لتصميم منصاتها وتفاعلاتها.",
          en: "Apple's guidelines for designing its platforms and interactions.",
        },
      },
      {
        term: "الرابط العميق (Deep Link)",
        definition: {
          ar: "رابط يصل لحالة أو محتوى محدد داخل منتج.",
          en: "A link reaching a specific state or content inside a product.",
        },
      },
      {
        term: "تطبيق ويب تقدمي (PWA)",
        definition: {
          ar: "ويب قابل تثبيت وقدرات قريبة تطبيق أصلي.",
          en: "Installable web with near-native capabilities.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Platform expectations:\nAndroid/Material: app bar, bottom nav,\n  FAB for one primary action, back gesture/button\niOS/HIG: tab bar, hierarchical nav,\n  edge-swipe back, system sheets and alerts\nBrand layer: color, type, voice, imagery\nBehavior layer: follow the platform",
    quiz: [
      {
        questionAr: "إجراء رئيسي متكرر أعلى يمين هاتف بعيد إبهام. مشكلة سياق؟",
        questionEn:
          "A frequent primary action at phone top-right, far from thumb. Context problem?",
        optionsAr: [
          "لونه فقط",
          "خارج منطقة إبهام يد واحدة؛ انقله سفليًا كبيرًا",
          "يحتاج أيقونة فقط",
          "هاتف لا يحتاج إجراءات",
        ],
        optionsEn: [
          "Only its color",
          "Outside one-handed thumb zone; move it low and large",
          "Needs icon only",
          "Phones need no actions",
        ],
        answer: 1,
        explanationAr: "هاتف يد وحركة وانقطاع لا مكتبي مصغر.",
        explanationEn:
          "Phone is hand, motion, interruption—not shrunken desktop.",
      },
      {
        questionAr: "فريق يعيد اختراع زر رجوع غريب لهوية علامة. نقد؟",
        questionEn:
          "A team reinvents a strange back button for brand identity. Critique?",
        optionsAr: [
          "هوية تبرر أي كسر",
          "رجوع لا يهم",
          "هوية بلون ومحتوى وصوت؛ سلوك تنقل يتبع توقع منصة",
          "مستخدمون يتعلمون دائمًا",
        ],
        optionsEn: [
          "Identity justifies any break",
          "Back does not matter",
          "Identity via color, content, voice; navigation behavior follows platform expectation",
          "Users always learn",
        ],
        answer: 2,
        explanationAr: "عادات منصة تعلم مجاني لا يهدر لغرور.",
        explanationEn:
          "Platform habits are free learning not wasted on vanity.",
      },
      {
        questionAr: "إجراء ويب أساسي يظهر بتمرير مؤشر فقط. من يستبعد؟",
        questionEn: "A core web action appears only on hover. Who is excluded?",
        optionsAr: [
          "فأرة فقط تستفيد",
          "لا أحد",
          "متصفحات قديمة فقط",
          "لمس ولوحة مفاتيح وقارئ شاشة بلا مؤشر",
        ],
        optionsEn: [
          "Only mouse benefits",
          "Nobody",
          "Only old browsers",
          "Touch, keyboard, and screen-reader users without a pointer",
        ],
        answer: 3,
        explanationAr: "تمرير تلميح وإجراء ظاهر بديل دائمًا.",
        explanationEn: "Hover hints; a visible action alternative always.",
      },
      {
        questionAr:
          "منتج روابط مشاركة وتحديث سريع وميزانية ضيقة. بداية منصة حكيمة؟",
        questionEn:
          "A product needing link sharing, fast updates, tight budget. Wise platform start?",
        optionsAr: [
          "ويب متجاوب أولًا وتحقق طلب قبل أصلي مكلف",
          "أصلي منصتين فورًا",
          "لا منتج",
          "هجين بلا معايير",
        ],
        optionsEn: [
          "Responsive web first, validate demand before costly native",
          "Native on two platforms immediately",
          "No product",
          "Hybrid without criteria",
        ],
        answer: 0,
        explanationAr: "منصة بمهمة وسياق وميزانية لا حماس تقني.",
        explanationEn:
          "Platform by task, context, and budget, not tech enthusiasm.",
      },
    ],
  },
];
