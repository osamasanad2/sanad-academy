import type { CourseLesson } from "@/data/course-types";

export const uiUxUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "interaction-design-microinteractions",
    titleAr:
      "تصميم التفاعل (Interaction Design) والتفاعلات الدقيقة (Microinteractions) والتغذية الراجعة",
    titleEn: "Interaction design, microinteractions, and feedback",
    summaryAr:
      "كيف يستجيب المنتج للمس ونقر وانتظار وخطأ؟ تصميم تفاعل (Interaction Design) بإمكانيات فعل (Affordances) ودوال (Signifiers) وتغذية راجعة (Feedback) فورية، وتفاعلات دقيقة (Microinteractions) بحركة هادفة، وحالات نظام واضحة، ووقاية من أخطاء وتراجع (Undo) بدل تأكيدات مزعجة.",
    summaryEn:
      "How does a product respond to touch, click, waiting, and error? Interaction design with affordances, signifiers, and instant feedback; microinteractions with purposeful motion; clear system states; and error prevention with undo instead of annoying confirmations.",
    duration: "75 دقيقة",
    source: "https://www.nngroup.com/articles/feedback/",
    prerequisitesAr: [
      "الدروس السابقة: مكونات وحالات وتدفقات وحالات شاشات.",
      "مكونات نظام تصميم جاهزة لتصميم سلوكها.",
    ],
    prerequisitesEn: [
      "Previous lessons: components, states, flows, screen states.",
      "Design-system components ready to design behavior for.",
    ],
    objectivesAr: [
      "تمييز إمكانية فعل (Affordance) ودالة (Signifier) في عناصر واجهة.",
      "تصميم تغذية راجعة (Feedback) فورية لكل فعل وحالة نظام.",
      "بناء تفاعل دقيق (Microinteraction): مشغل وقواعد وتغذية وحلقة.",
      "حركة (Motion) هادفة بمدة ومنحنى واتجاه يشرح علاقات.",
      "وقاية أخطاء وتراجع (Undo) ورسائل خطأ قابلة إصلاح.",
    ],
    objectivesEn: [
      "Distinguish affordance and signifier in interface elements.",
      "Design instant feedback for every action and system state.",
      "Build a microinteraction: trigger, rules, feedback, loop.",
      "Purposeful motion with duration, easing, and direction explaining relations.",
      "Error prevention, undo, and fixable error messages.",
    ],
    explanationAr: [
      "إمكانية الفعل (Affordance) ما يمكن فعله بعنصر: زر يمكن ضغطه وحقل يمكن الكتابة فيه. الدالة (Signifier) ما يعلن ذلك: ظل زر وحدود حقل وسهم قائمة. عنصر قابل نقر بلا دالة كنز مخفي؛ دالة بلا فعل — نص مسطر لا يفتح شيئًا — خيانة توقع. صمم فعلًا ودالة معًا، واجعل قابلة النقر تبدو قابلة نقر بلا تخمين.",
      "تغذية راجعة (Feedback) تجيب فورًا: هل وصل فعلي؟ هل يعالج؟ هل نجح أو فشل ولماذا؟ ضغط زر يغير حالته لحظيًا، إرسال يعرض تقدمًا، نجاح يؤكد، فشل يشرح ويوجه. صمت بعد فعل يدفع نقرًا مكررًا وقلقًا ومغادرة. زمن استجابة محسوس: فوري تحت 100ms، مؤشر تقدم بعد ثانية، شرح وتوقع بعد عشر ثوانٍ.",
      "تفاعل دقيق (Microinteraction) لحظة صغيرة كاملة: مشغل (Trigger) كنقر قلب، قواعد (Rules) تبدل حالة وتحفظ، تغذية راجعة حركة ولون وعدد، وحلقة أو وضع (Loop/Mode) يحدد تكرارًا ومدة. أمثلة: إعجاب يمتلئ، سحب لتحديث، كلمة مرور تظهر قوتها أثناء كتابة. دقيق جيد يشرح ويطمئن ويسعد باعتدال؛ مبالغة حركة تشتت وتبطئ وتدوخ.",
      "حركة هادفة تشرح علاقة: عنصر يتمدد من بطاقته لصفحة تفاصيله يعلن مصدره، قائمة تنزلق من زرها تعلن انتماءها. مدد قصيرة 150-300ms لواجهة، منحنيات تخفيف (Easing) طبيعية، اتجاه متسق مع اتجاه قراءة وتنقل. حركة بلا معنى زخرفة مكلفة أداءً وانتباهًا، واحترام تقليل حركة (Reduced Motion) لمن يتأذى بها شرط وصول.",
      "وقاية أخطاء قبل رسائلها: قيود إدخال ذكية، افتراضات آمنة، تعطيل مستحيل، وتأكيد عند لا رجعة فقط. تراجع (Undo) ألطف من تأكيد متكرر: احذف مع شريط «حذف — تراجع» ثوانٍ بدل حوار «هل أنت متأكد؟» كل مرة يعلم النقر الأعمى. رسالة خطأ جيدة: ما حدث، لماذا، كيف يصلح، بلغة بشرية وقرب موضع الخطأ.",
    ],
    explanationEn: [
      "An affordance is what can be done with an element: a button can be pressed, a field typed in. A signifier announces it: button shadow, field border, menu arrow. A tappable element without a signifier is hidden treasure; a signifier without action—underlined text opening nothing—betrays expectation. Design action and signifier together; make tappable look tappable without guessing.",
      "Feedback answers instantly: did my action arrive? Is it processing? Did it succeed or fail, and why? Button press changes state immediately, submission shows progress, success confirms, failure explains and guides. Silence after action drives repeated taps, anxiety, and exit. Perceived response time: instant under 100ms, progress indicator after a second, explanation and expectation after ten seconds.",
      "A microinteraction is a small complete moment: a trigger like tapping a heart, rules toggling state and saving, feedback of motion, color, and count, and a loop/mode defining repetition and duration. Examples: a like filling, pull-to-refresh, password strength while typing. A good microinteraction explains, reassures, and delights moderately; excessive motion distracts, slows, and dizzy.",
      "Purposeful motion explains relations: an element expanding from its card to its detail page declares origin; a menu sliding from its button declares belonging. Short durations 150-300ms for UI, natural easing curves, direction consistent with reading and navigation. Meaningless motion is costly decoration in performance and attention; respecting reduced motion for those harmed by it is an accessibility requirement.",
      "Error prevention before error messages: smart input constraints, safe defaults, disabling the impossible, confirmation only at irreversibility. Undo is kinder than repeated confirmation: delete with a 'Deleted — Undo' bar for seconds instead of 'Are you sure?' dialogs every time teaching blind tapping. A good error message: what happened, why, how to fix, in human language near the error site.",
    ],
    sections: [
      {
        title: {
          ar: "دوال واضحة: قابل النقر يبدو قابل نقر",
          en: "Clear signifiers: tappable looks tappable",
        },
        paragraphs: {
          ar: [
            "زر بحدود أو تعبئة وظل خفيف وحشوة سخية يعلن ضغطًا؛ نص عادي بلون رابط وخط سفلي يعلن فتحًا؛ حقل بحدود وتسمية ومثال يعلن كتابة. صور بطاقات قابلة نقر تحتاج إشارة: سهم أو زر أو تأثير تمرير. اختبر بسؤال مجرب: ما الذي تستطيع فعله هنا؟ تردد يعني دوال ضعيفة.",
            "حالات تمرير وضغط وتركيز دوال زمنية: عنصر يتغير عند مرور مؤشر يعلن تفاعلًا قبل نقر. على لمس لا تمرير، فدوال ثابتة أهم. لا تخفِ إجراءات أساسية خلف إيماءات سرية بلا بديل مرئي؛ سحب وحده لحذف يخفيه عن أغلب مستخدمين.",
          ],
          en: [
            "A button with border or fill, soft shadow, and generous padding announces pressing; plain text in link color underlined announces opening; a field with border, label, and example announces typing. Tappable card images need a cue: arrow, button, or hover effect. Test by asking a tester: what can you do here? Hesitation means weak signifiers.",
            "Hover, pressed, and focus states are temporal signifiers: an element changing under the cursor announces interaction before clicking. On touch there is no hover, so static signifiers matter more. Never hide core actions behind secret gestures without a visible alternative; swipe-only deletion hides it from most users.",
          ],
        },
        code: {
          language: "css",
          snippet:
            ".btn{ padding:12px 20px; border-radius:12px;\n      background:var(--primary); color:#fff;\n      box-shadow:0 1px 2px rgb(0 0 0/.15); cursor:pointer; }\n.btn:hover{ filter:brightness(1.07); }\n.btn:active{ transform:translateY(1px); }\n.btn:focus-visible{ outline:3px solid #7cc7ff;\n                    outline-offset:2px; }",
          explanation: {
            ar: "دوال شكل وحالات تمرير وضغط وتركيز لزر.",
            en: "Form signifiers and hover/pressed/focus states for a button.",
          },
          expectedOutput: ".btn:focus-visible{ outline:3px solid #7cc7ff;",
        },
        table: {
          title: {
            ar: "قرار: تغذية راجعة بحسب زمن انتظار",
            en: "Decision: feedback by waiting time",
          },
          headers: {
            ar: ["زمن استجابة", "تغذية مطلوبة", "مثال"],
            en: ["Response time", "Required feedback", "Example"],
          },
          rows: [
            {
              cellsAr: ["أقل 100ms", "تغيير حالة فوري", "زر ينضغط ويتلون"],
              cellsEn: [
                "Under 100ms",
                "Instant state change",
                "Button presses and colors",
              ],
            },
            {
              cellsAr: ["حتى ثانية", "مؤشر نشاط خفيف", "دوّار صغير في زر"],
              cellsEn: [
                "Up to a second",
                "Light activity indicator",
                "Small spinner in button",
              ],
            },
            {
              cellsAr: ["ثوانٍ", "تقدم محدد وتوقع", "رفع 3 من 5 صور"],
              cellsEn: [
                "Seconds",
                "Determinate progress and expectation",
                "Uploading 3 of 5 photos",
              ],
            },
            {
              cellsAr: [
                "طويل",
                "شرح وخيار إلغاء وإشعار",
                "سنعلمك عند الانتهاء",
              ],
              cellsEn: [
                "Long",
                "Explanation, cancel option, notification",
                "We will notify you when done",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إيماءة سرية بلا بديل مرئي إخفاء",
            en: "Note: a secret gesture without visible alternative is hiding",
          },
          body: {
            ar: "سحب لحذف وحده يخفي إجراء عن أغلب مستخدمين؛ أضف زرًا ظاهرًا.",
            en: "Swipe-only deletion hides the action from most users; add a visible button.",
          },
        },
      },
      {
        title: {
          ar: "تغذية راجعة وتفاعلات دقيقة هادفة",
          en: "Feedback and purposeful microinteractions",
        },
        paragraphs: {
          ar: [
            "كل فعل له صدى فوري: نقر يغير حالة، إرسال يعرض تقدمًا محددًا إن أمكن — «رفع 3 من 5 صور» أصدق من دوّار — نجاح يؤكد برقم مرجعي، فشل يشرح ويبقي بيانات. تحديث متفائل (Optimistic Update) يعرض نجاحًا فوريًا ويتراجع عند فشل خادم مع إعلان؛ سرعة محسوسة بلا كذب نهائي.",
            "حركة بمدة 150-300ms ومنحنى تخفيف يبدأ سريعًا ويهدأ، واتجاه يشرح مصدرًا ووجهة. احترم prefers-reduced-motion بتقليل حركة لتلاشٍ بسيط. تفاعل دقيق يبالغ — قلب ينفجر نجومًا كل نقر — يسعد مرة ويزعج مئة؛ اعتدال وسياق جدية منتج يحكمان.",
          ],
          en: [
            "Every action has instant echo: tap changes state, submission shows determinate progress if possible—'Uploading 3 of 5 photos' is honester than a spinner—success confirms with reference number, failure explains and preserves data. Optimistic update shows instant success and rolls back on server failure with announcement; perceived speed without final lying.",
            "Motion at 150-300ms duration with easing starting fast and settling, direction explaining origin and destination. Respect prefers-reduced-motion by reducing to simple fade. An excessive microinteraction—a heart exploding stars every tap—delights once and annoys a hundred times; moderation and product-seriousness context govern.",
          ],
        },
        code: {
          language: "css",
          snippet:
            ".like{ transition:transform .18s ease-out,\n                  color .18s ease-out; }\n.like[aria-pressed='true']{ color:#d6336c;\n                            transform:scale(1.15); }\n@media (prefers-reduced-motion: reduce){\n  .like{ transition:none; }\n  .like[aria-pressed='true']{ transform:none; }\n}",
          explanation: {
            ar: "تفاعل دقيق بحركة قصيرة واحترام تقليل حركة.",
            en: "A microinteraction with short motion and reduced-motion respect.",
          },
          expectedOutput: "@media (prefers-reduced-motion: reduce){",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تقدم محدد أصدق من دوّار",
            en: "Tip: determinate progress is honester than a spinner",
          },
          body: {
            ar: "«3 من 5» يطمئن ويعلم توقعًا؛ دوّار غامض يقلق ويهجر.",
            en: "'3 of 5' reassures and sets expectation; a vague spinner anxieties and abandons.",
          },
        },
      },
      {
        title: {
          ar: "وقاية وتراجع ورسائل خطأ تصلح",
          en: "Prevention, undo, and fixable error messages",
        },
        paragraphs: {
          ar: [
            "امنع خطأ بقيود: منتقي تاريخ بدل كتابة حرة، لوحة مفاتيح رقمية لهاتف، تحقق فوري أثناء كتابة لا عند إرسال فقط، وافتراضات آمنة. عطّل زر إرسال ناقص مع شرح ما ينقص قرب زر؛ تعطيل صامت يحير. تأكيد فقط لفعل لا رجعة فيه أو مكلف، بنص عواقب محدد لا «هل أنت متأكد؟» عام.",
            "تراجع بعد حذف وأرشفة وإرسال بريد بمهلة ثوانٍ ألطف وأسرع من تأكيدات تعلم نقرًا أعمى. رسالة خطأ قرب حقلها: «رقم هاتف ناقص: أدخل 11 رقمًا مثل 0100...» لا «إدخال غير صالح» أعلى صفحة. احفظ بيانات عند فشل دائمًا؛ إعادة إدخال عقاب يدفع هجرًا.",
          ],
          en: [
            "Prevent errors with constraints: date picker instead of free typing, numeric keypad for phone, inline validation while typing not only on submit, safe defaults. Disable an incomplete submit button with explanation of what is missing near it; silent disabling confuses. Confirm only irreversible or costly actions, with specific consequence text, not generic 'Are you sure?'",
            "Undo after delete, archive, and email send with a seconds-long window is kinder and faster than confirmations teaching blind tapping. Error message near its field: 'Phone number incomplete: enter 11 digits like 0100…' not 'Invalid input' atop the page. Always preserve data on failure; re-entry is punishment driving abandonment.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Error message anatomy:\n✗ Invalid input. (what? where? how to fix?)\n✓ Phone number is incomplete — enter 11 digits,\n  e.g. 0100 123 4567. [field highlighted, data kept]\nDelete pattern:\n✓ 'Appointment deleted' [Undo] (8 seconds)\n✗ 'Are you sure?' dialog on every delete",
          explanation: {
            ar: "رسالة خطأ تصلح وتراجع ألطف من تأكيد متكرر.",
            en: "A fixable error message and undo kinder than repeated confirmation.",
          },
          expectedOutput: "✓ 'Appointment deleted' [Undo] (8 seconds)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تأكيد متكرر يعلم نقرًا أعمى",
            en: "Warning: repeated confirmation teaches blind tapping",
          },
          body: {
            ar: "حوار «متأكد؟» كل مرة يضغط بلا قراءة؛ تراجع يحمي بلا إزعاج.",
            en: "An 'Are you sure?' dialog every time gets tapped unread; undo protects without annoyance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قابل نقر بلا دالة",
          en: "Mistake: tappable without a signifier",
        },
        body: {
          ar: "صورة تنقر بلا إشارة كنز مخفي؛ أضف زرًا أو سهمًا أو تأثيرًا.",
          en: "A tappable image without cue is hidden treasure; add button, arrow, or effect.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صمت بعد فعل",
          en: "Mistake: silence after action",
        },
        body: {
          ar: "يدفع نقرًا مكررًا وقلقًا؛ كل فعل صدى فوري حالة أو تقدم أو تأكيد.",
          en: "Drives repeated taps and anxiety; every action echoes instantly as state, progress, or confirmation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حركة مبالغ فيها",
          en: "Mistake: excessive motion",
        },
        body: {
          ar: "تشتت وتبطئ وتدوخ؛ حركة قصيرة هادفة تحترم تقليل حركة.",
          en: "Distracts, slows, dizzies; short purposeful motion respecting reduced motion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق دوال وتغذية",
          en: "Exercise: signifier and feedback audit",
        },
        prompt: {
          ar: "في شاشة منتج حدد خمسة عناصر تفاعلية ودوالها وتغذيتها الفورية، وأصلح عنصرًا صامتًا أو مخفيًا.",
          en: "On a product screen, identify five interactive elements, their signifiers and instant feedback, and fix a silent or hidden one.",
        },
        requirements: {
          ar: ["خمسة عناصر بدالة وتغذية موثقة.", "إصلاح واحد قبل وبعد."],
          en: [
            "Five elements with documented signifier and feedback.",
            "One before/after fix.",
          ],
        },
        hint: {
          ar: "اسأل شخصًا جديدًا ما يستطيع فعله في الشاشة.",
          en: "Ask a newcomer what they can do on the screen.",
        },
        solution: {
          language: "text",
          code: "Card image: tappable, no cue -> add 'View details ›'\nSubmit: silent 3s -> spinner + 'Sending…' + disable\nDelete: confirm dialog -> delete + Undo bar 8s",
          explanation: {
            ar: "دوال وتغذية واضحة تمنع تخمينًا وقلقًا.",
            en: "Clear signifiers and feedback prevent guessing and anxiety.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تفاعل دقيق كامل العناصر",
          en: "Exercise: a complete microinteraction",
        },
        prompt: {
          ar: "صمم تفاعلًا دقيقًا بمشغل وقواعد وتغذية وحلقة وحركة وبديل تقليل حركة، ونفذه نموذجًا أو كودًا بسيطًا.",
          en: "Design a microinteraction with trigger, rules, feedback, loop, motion, and reduced-motion alternative; implement as prototype or simple code.",
        },
        requirements: {
          ar: ["أربعة عناصر موثقة ومدة حركة.", "حالة قارئ شاشة معلنة برمجيًا."],
          en: [
            "Four documented elements and motion duration.",
            "Screen-reader state announced programmatically.",
          ],
        },
        hint: {
          ar: "اختر لحظة متكررة: إعجاب أو حفظ أو نسخ.",
          en: "Pick a repeated moment: like, save, or copy.",
        },
        solution: {
          language: "text",
          code: "Trigger: tap bookmark\nRules: toggle saved, persist, count updates\nFeedback: icon fills 180ms, toast 'Saved'\nLoop: tap again unsaves with Undo\nReduced motion: instant fill, no scale",
          explanation: {
            ar: "لحظة صغيرة كاملة تشرح وتطمئن باعتدال.",
            en: "A small complete moment explaining and reassuring moderately.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فعل ودالة معًا: قابل نقر يبدو قابل نقر بلا تخمين.",
      "كل فعل تغذية فورية: حالة وتقدم وتأكيد أو شرح فشل.",
      "تفاعل دقيق مشغل وقواعد وتغذية وحلقة باعتدال.",
      "حركة 150-300ms هادفة تحترم تقليل حركة.",
      "وقاية وتراجع ألطف من تأكيدات، وخطأ يشرح إصلاحه قرب موضعه.",
    ],
    takeawaysEn: [
      "Action and signifier together: tappable looks tappable without guessing.",
      "Every action gets instant feedback: state, progress, confirmation, or failure explanation.",
      "Microinteraction: trigger, rules, feedback, loop, in moderation.",
      "Purposeful 150-300ms motion respecting reduced motion.",
      "Prevention and undo kinder than confirmations; errors explain fixes at their site.",
    ],
    glossary: [
      {
        term: "إمكانية الفعل (Affordance)",
        definition: {
          ar: "ما يمكن فعله بعنصر: ضغط أو كتابة أو سحب.",
          en: "What can be done with an element: press, type, drag.",
        },
      },
      {
        term: "الدالة (Signifier)",
        definition: {
          ar: "إشارة مرئية تعلن إمكانية فعل عنصر.",
          en: "Visible cue announcing an element's possible action.",
        },
      },
      {
        term: "التغذية الراجعة (Feedback)",
        definition: {
          ar: "استجابة نظام فورية تخبر بنتيجة فعل وحالته.",
          en: "Instant system response reporting an action's result and state.",
        },
      },
      {
        term: "التفاعل الدقيق (Microinteraction)",
        definition: {
          ar: "لحظة تفاعل صغيرة كاملة بمشغل وقواعد وتغذية.",
          en: "Small complete interaction moment with trigger, rules, feedback.",
        },
      },
      {
        term: "التراجع (Undo)",
        definition: {
          ar: "إلغاء فعل منجز خلال مهلة بدل تأكيد مسبق.",
          en: "Reversing a completed action within a window instead of pre-confirming.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: ".like{ transition:transform .18s ease-out,\n                  color .18s ease-out; }\n.like[aria-pressed='true']{ color:#d6336c;\n                            transform:scale(1.15); }\n@media (prefers-reduced-motion: reduce){\n  .like{ transition:none; }\n  .like[aria-pressed='true']{ transform:none; }\n}",
    quiz: [
      {
        questionAr:
          "صورة بطاقة تنقر لفتح تفاصيل بلا أي إشارة. المشكلة بمصطلح الدرس؟",
        questionEn:
          "A card image taps to open details with no cue. The problem in lesson terms?",
        optionsAr: [
          "دالة بلا فعل",
          "تغذية زائدة",
          "حركة مبالغ فيها",
          "إمكانية فعل بلا دالة تعلنها",
        ],
        optionsEn: [
          "A signifier without action",
          "Excess feedback",
          "Excessive motion",
          "An affordance without a signifier announcing it",
        ],
        answer: 3,
        explanationAr: "قابل نقر مخفي كنز لا يجده أغلب مستخدمين.",
        explanationEn: "Hidden tappable is treasure most users never find.",
      },
      {
        questionAr: "بعد نقر إرسال صمت ثلاث ثوانٍ ثم نجاح. أثر الصمت؟",
        questionEn:
          "After tapping submit, three seconds of silence then success. Silence's effect?",
        optionsAr: [
          "نقر مكرر وقلق واحتمال إرسال مزدوج",
          "ثقة أعلى",
          "سرعة محسوسة أعلى",
          "لا أثر",
        ],
        optionsEn: [
          "Repeated taps, anxiety, possible double submission",
          "Higher trust",
          "Higher perceived speed",
          "No effect",
        ],
        answer: 0,
        explanationAr: "كل فعل صدى فوري حالة أو تقدم أو تأكيد.",
        explanationEn:
          "Every action echoes instantly as state, progress, or confirmation.",
      },
      {
        questionAr: "حذف متكرر بحوار «هل أنت متأكد؟» كل مرة. بديل ألطف وأأمن؟",
        questionEn:
          "Repeated deletion with an 'Are you sure?' dialog every time. A kinder, safer alternative?",
        optionsAr: [
          "حواران تأكيد متتاليان",
          "حذف فوري مع شريط تراجع ثوانٍ",
          "حذف صامت بلا إعلان",
          "منع حذف",
        ],
        optionsEn: [
          "Two consecutive confirmation dialogs",
          "Instant delete with an undo bar for seconds",
          "Silent delete with no announcement",
          "Ban deletion",
        ],
        answer: 1,
        explanationAr: "تأكيد متكرر يعلم نقرًا أعمى؛ تراجع يحمي بلا إزعاج.",
        explanationEn:
          "Repeated confirmation teaches blind tapping; undo protects without annoyance.",
      },
      {
        questionAr: "حركة واجهة 900ms لكل انتقال قائمة. النقد؟",
        questionEn: "900ms UI motion for every menu transition. The critique?",
        optionsAr: [
          "أسرع من اللازم",
          "حركة ممنوعة",
          "بطيئة مشتتة؛ حركة واجهة 150-300ms هادفة تحترم تقليل حركة",
          "تحتاج ألوانًا أكثر",
        ],
        optionsEn: [
          "Too fast",
          "Motion is banned",
          "Slow and distracting; UI motion is purposeful 150-300ms respecting reduced motion",
          "Needs more colors",
        ],
        answer: 2,
        explanationAr: "حركة تشرح علاقة بسرعة لا تستعرض نفسها.",
        explanationEn:
          "Motion explains relations quickly; it does not show off.",
      },
    ],
  },
  {
    slug: "prototyping-figma-interactive",
    titleAr:
      "النمذجة التفاعلية (Prototyping) في Figma: تدفقات ومتغيرات واختبار مبكر",
    titleEn:
      "Interactive prototyping in Figma: flows, variables, early testing",
    summaryAr:
      "من شاشات ساكنة إلى تجربة تنقر وتختبر: نموذج تفاعلي (Interactive Prototype) في Figma بروابط وانتقالات وتراكبات (Overlays) ومتغيرات (Variables) وشروط، بمستوى دقة يناسب سؤال اختبار، يشارك برابط ويختبر مع مستخدمين قبل كتابة كود.",
    summaryEn:
      "From static screens to a clickable, testable experience: an interactive Figma prototype with links, transitions, overlays, variables, and conditions, at fidelity matching the test question, shared by link and tested with users before writing code.",
    duration: "80 دقيقة",
    source:
      "https://help.figma.com/hc/en-us/categories/360002042954-Prototyping",
    prerequisitesAr: [
      "الدروس السابقة: تدفقات وإطارات ومكونات وتفاعل وتغذية.",
      "شاشات ومكونات نظام تصميم جاهزة للربط.",
    ],
    prerequisitesEn: [
      "Previous lessons: flows, wireframes, components, interaction, feedback.",
      "Screens and design-system components ready to link.",
    ],
    objectivesAr: [
      "ربط شاشات بتدفق نموذج (Prototype Flow) ونقاط بداية.",
      "استخدام تراكبات (Overlays) لقوائم وحوارات ولوحات سفلية.",
      "متغيرات وشروط (Variables & Conditions) لحالات ديناميكية بسيطة.",
      "انتقالات وحركة ذكية (Smart Animate) هادفة باعتدال.",
      "مشاركة نموذج واختباره بمهام وتسجيل ملاحظات قابلة إصلاح.",
    ],
    objectivesEn: [
      "Link screens into a prototype flow with starting points.",
      "Use overlays for menus, dialogs, and bottom sheets.",
      "Variables and conditions for simple dynamic states.",
      "Purposeful transitions and Smart Animate in moderation.",
      "Share a prototype, test it with tasks, record fixable notes.",
    ],
    explanationAr: [
      "النموذج التفاعلي (Prototype) محاكاة تجربة بلا كود إنتاج: شاشات مربوطة بنقرات وانتقالات تحاكي منتجًا بما يكفي لاختبار مهمة واكتشاف ارتباك. دقته بسؤالك: هيكل وتدفق بنموذج رمادي سريع، تفاعل دقيق وحركة بدقة عالية، محتوى حقيقي دائمًا. نموذج يبهر فريقًا ولا يختبر مهمة عرض تقديمي لا أداة بحث.",
      "في Figma اربط عناصر بوجهاتها بأسهم نموذج، وحدد نقطة بداية لكل تدفق — حجز، إلغاء، تسجيل — وسمِّ تدفقات بأسماء مهام. تراكبات (Overlays) لقوائم وحوارات ولوحات سفلية فوق شاشة بلا نسخها، مع إغلاق بنقر خارج أو زر. تمرير أفقي لبطاقات وعمودي لصفحات طويلة بمحاكاة واقعية؛ نموذج بلا تمرير يخفي محتوى أسفل طية.",
      "متغيرات (Variables) تحفظ حالة: موعد مختار، عدد عناصر سلة، وضع داكن، وشروط (Conditions) تفرع تدفقًا: إن اختير موعد فعّل تأكيدًا. تفاعلات مكونات (Component Interactions) تجعل زرًا وقلب إعجاب يبدلان حالة في كل نسخ. ديناميكية بسيطة ترفع واقعية اختبار؛ محاكاة منطق كامل في Figma هدر يقترب من بناء منتج مرتين.",
      "شارك رابط نموذج بإعدادات عرض مناسبة جهاز وملء شاشة، واختبر بمهام لا جولة شرح: «احجز موعد غد» واصمت وراقب تعثرًا. سجل نجاح مهمة وزمنًا وأخطاء واقتباسات، وأصلح أشد عائق ثم أعد اختبارًا. نموذج يختبر مبكرًا يوفر كودًا يعاد؛ نموذج يعرض متأخرًا لإعجاب يضيع فرصته.",
    ],
    explanationEn: [
      "An interactive prototype simulates experience without production code: screens linked by taps and transitions mimicking a product enough to test a task and discover confusion. Fidelity follows your question: structure and flow in a fast gray model, microinteraction and motion in high fidelity, real content always. A prototype dazzling a team but testing no task is a presentation, not a research tool.",
      "In Figma, link elements to destinations with prototype arrows; set a starting point per flow—book, cancel, sign up—and name flows by tasks. Overlays for menus, dialogs, and bottom sheets above a screen without copying it, closing by outside tap or button. Horizontal scroll for cards, vertical for long pages, realistically simulated; a prototype without scrolling hides below-fold content.",
      "Variables hold state: chosen slot, cart count, dark mode; conditions branch flows: if a slot is chosen, enable confirmation. Component interactions make buttons and like-hearts toggle state across instances. Simple dynamics raise test realism; simulating full logic in Figma is waste approaching building the product twice.",
      "Share a prototype link with suitable device and fullscreen presentation settings; test with tasks, not a guided tour: 'Book tomorrow's appointment,' then stay silent and watch stumbles. Record task success, time, errors, and quotes; fix the worst obstacle and retest. A prototype tested early saves rewritten code; one shown late for admiration wastes its chance.",
    ],
    sections: [
      {
        title: {
          ar: "تدفقات مربوطة بنقاط بداية مهام",
          en: "Linked flows with task starting points",
        },
        paragraphs: {
          ar: [
            "كل تدفق مهمة نقطة بداية مسماة: «حجز موعد» و«إلغاء» و«تسجيل جديد». اربط كل عنصر تفاعلي بوجهته أو علّمه غير فعال بنموذج اختبار حتى لا ينقر مجرب فراغًا محيرًا. مسارات فشل مربوطة أيضًا: موعد ممتلئ ودفع مرفوض؛ نموذج مسار سعيد فقط يختبر نصف تجربة.",
            "انتقالات بسيطة فورية أو انزلاق اتجاهي يشرح تقدمًا وعودة؛ حركة ذكية (Smart Animate) لعنصر يتمدد أو يتحرك بين شاشتين بمدة قصيرة. انتقالات استعراضية طويلة تبطئ اختبارًا وتخفي ارتباك هيكل خلف انبهار.",
          ],
          en: [
            "Each task flow has a named starting point: 'Book appointment,' 'Cancel,' 'New signup.' Link every interactive element to its destination or mark it inactive in the test model so testers do not tap confusing void. Failure paths linked too: full slot, declined payment; a happy-path-only prototype tests half the experience.",
            "Simple instant transitions or directional slide explaining progress and return; Smart Animate for an element expanding or moving between screens, short duration. Long showy transitions slow testing and hide structural confusion behind dazzle.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Prototype flows (Figma)\n▶ Book appointment: Home -> Slots -> Details\n    -> Confirm -> Booked ✓ (fail: slot full,\n    payment declined paths linked)\n▶ Cancel: My appointments -> Detail -> Undo bar\n▶ Signup: Welcome -> Phone -> Code -> Home\nOverlays: filter sheet, date picker, help dialog",
          explanation: {
            ar: "تدفقات مهام بمسارات فشل وتراكبات موثقة.",
            en: "Task flows with failure paths and overlays documented.",
          },
          expectedOutput: "▶ Book appointment: Home -> Slots -> Details",
        },
        table: {
          title: {
            ar: "قرار: دقة نموذج بحسب سؤال اختبار",
            en: "Decision: prototype fidelity by test question",
          },
          headers: {
            ar: ["سؤال اختبار", "دقة نموذج", "مثال"],
            en: ["Test question", "Prototype fidelity", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "هل الهيكل مفهوم؟",
                "منخفضة رمادية سريعة",
                "إطارات مربوطة بنقرات",
              ],
              cellsEn: [
                "Is structure understood?",
                "Fast low gray",
                "Wireframes linked by taps",
              ],
            },
            {
              cellsAr: [
                "هل تدفق مهمة سلس؟",
                "متوسطة بنصوص حقيقية",
                "شاشات مربوطة وفشل",
              ],
              cellsEn: [
                "Is task flow smooth?",
                "Mid with real text",
                "Linked screens and failure",
              ],
            },
            {
              cellsAr: [
                "هل تفاعل دقيق واضح؟",
                "عالية بحركة وحالات",
                "قلب إعجاب وتراجع",
              ],
              cellsEn: [
                "Is microinteraction clear?",
                "High with motion and states",
                "Like heart and undo",
              ],
            },
            {
              cellsAr: [
                "هل محتوى مقنع؟",
                "عالية بمحتوى حقيقي كامل",
                "صفحة منتج نهائية",
              ],
              cellsEn: [
                "Is content convincing?",
                "High with full real content",
                "Final product page",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نموذج مسار سعيد فقط نصف اختبار",
            en: "Note: a happy-path-only prototype is half a test",
          },
          body: {
            ar: "اربط فشلًا وفراغًا وخطأ كما تربط نجاحًا.",
            en: "Link failure, empty, and error as you link success.",
          },
        },
      },
      {
        title: {
          ar: "متغيرات وشروط وحالات مكونات",
          en: "Variables, conditions, and component states",
        },
        paragraphs: {
          ar: [
            "متغير موعد مختار يفعّل زر تأكيد ويعرض ملخصًا؛ متغير سلة يزيد عددًا عند إضافة؛ متغير وضع يبدل ألوان رموز. شروط تفرع: إن لا موعد فتأكيد معطل مع شرح. ديناميكية تكفي لواقعية مهمة اختبار، لا محاكاة قاعدة بيانات كاملة.",
            "تفاعلات داخل مكونات: قلب يمتلئ، مفتاح تبديل ينزلق، حقل يبرز عند تركيز. تعريف مرة في مكون ينتشر نسخًا. اختبر حالات متغيرات عند حدود: سلة فارغة وممتلئة، اسم طويل، موعد أخير. حدود تكشف كسر تخطيط قبل كود.",
          ],
          en: [
            "A chosen-slot variable enables the confirm button and shows a summary; a cart variable increments on add; a mode variable swaps token colors. Conditions branch: if no slot, confirm is disabled with explanation. Dynamics enough for task-test realism, not full database simulation.",
            "Interactions inside components: a heart fills, a toggle slides, a field highlights on focus. Defined once in a component, it spreads to instances. Test variable states at boundaries: empty and full cart, long name, last slot. Boundaries reveal layout breakage before code.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Variables:\n  selectedSlot = null | '10:00'\n  cartCount = 0\n  theme = light | dark\nCondition: if selectedSlot == null\n  -> Confirm disabled + hint 'Pick a time first'\n  else Confirm enabled + summary shows slot",
          explanation: {
            ar: "متغيرات وشروط تحاكي حالة ديناميكية بسيطة.",
            en: "Variables and conditions simulating simple dynamic state.",
          },
          expectedOutput: "Condition: if selectedSlot == null",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ديناميكية بقدر سؤال الاختبار",
            en: "Tip: dynamics sized to the test question",
          },
          body: {
            ar: "محاكاة منطق كامل في نموذج بناء منتج مرتين؛ كفاية واقعية مهمة.",
            en: "Simulating full logic in a prototype builds the product twice; task realism suffices.",
          },
        },
      },
      {
        title: {
          ar: "اختبار نموذج بمهام لا جولة إعجاب",
          en: "Testing a prototype with tasks, not an admiration tour",
        },
        paragraphs: {
          ar: [
            "جلسة اختبار: مهمة مكتوبة، صمت مراقب، تفكير بصوت عالٍ من مجرب، تسجيل نجاح وزمن وأخطاء واقتباسات. لا تشرح واجهة قبل مهمة؛ شرحك يخفي ارتباكها الحقيقي. خمسة مجربين يكشفون أغلب عوائق كبيرة؛ أصلح أشدها وأعد اختبارًا بمجربين جدد.",
            "شارك رابطًا بإعداد جهاز صحيح وملء شاشة وبلا واجهة Figma مشتتة. وثق إصدار نموذج مختبر ونتائجه بجانب قرارات إصلاح؛ نموذج بلا سجل اختبار رأي مصمم متنكر تجربة.",
          ],
          en: [
            "Test session: written task, observer silence, think-aloud from tester, recording success, time, errors, quotes. Do not explain the interface before the task; your explanation hides its real confusion. Five testers reveal most major obstacles; fix the worst and retest with fresh testers.",
            "Share a link with correct device settings, fullscreen, no distracting Figma UI. Document tested prototype version and results beside fix decisions; a prototype without a test record is designer opinion disguised as experience.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Prototype test — booking flow v3, 5 testers\nTask: 'Book tomorrow morning appointment'\nSuccess: 4/5 · Median time: 48s\nWorst obstacle: 3 testers missed Confirm\n  below fold -> sticky footer CTA in v4\nQuotes: 'I thought picking time finished it.'",
          explanation: {
            ar: "نتائج اختبار نموذج بعائق أشد وإصلاح محدد.",
            en: "Prototype test results with worst obstacle and specific fix.",
          },
          expectedOutput: "Success: 4/5 · Median time: 48s",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شرح الواجهة قبل اختبار يفسده",
            en: "Warning: explaining the interface before testing ruins it",
          },
          body: {
            ar: "مهمة وصمت ومراقبة؛ ارتباك مجرب هو البيانات لا إحراج.",
            en: "Task, silence, observation; tester confusion is the data, not embarrassment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج عرض إعجاب",
          en: "Mistake: an admiration-show prototype",
        },
        body: {
          ar: "جولة شرح لفريق لا تكشف ارتباك مستخدم؛ مهام وصمت ومراقبة.",
          en: "A team explanation tour reveals no user confusion; tasks, silence, observation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عناصر ميتة تنقر فراغًا",
          en: "Mistake: dead elements tapping void",
        },
        body: {
          ar: "مجرب ينقر زرًا بلا وجهة فيرتبك بلا معنى؛ اربط أو علّم غير فعال.",
          en: "Testers tap a button with no destination and confuse meaninglessly; link or mark inactive.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محاكاة منطق كامل",
          en: "Mistake: simulating full logic",
        },
        body: {
          ar: "بناء منتج مرتين يهدر زمن اختبار؛ ديناميكية بقدر سؤال.",
          en: "Building the product twice wastes test time; dynamics sized to the question.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نموذج تدفق كامل بفشل",
          en: "Exercise: a complete flow prototype with failure",
        },
        prompt: {
          ar: "اربط تدفق حجز أو شراء في Figma بمسار سعيد ومساري فشل وتراكب واحد ونقطة بداية مسماة.",
          en: "Link a booking or purchase flow in Figma with happy path, two failure paths, one overlay, and a named starting point.",
        },
        requirements: {
          ar: ["كل عنصر تفاعلي مربوط أو معلّم.", "انتقالات قصيرة هادفة."],
          en: [
            "Every interactive element linked or marked.",
            "Short purposeful transitions.",
          ],
        },
        hint: {
          ar: "امشِ التدفق كنقر مجرب جديد بلا شرح.",
          en: "Walk the flow tapping as a new tester without explanation.",
        },
        solution: {
          language: "text",
          code: "Flow: Book -> slots -> details -> confirm\nFail A: slot full -> alternatives overlay\nFail B: payment declined -> retry / pay later\nStart point named: 'Book appointment v1'",
          explanation: {
            ar: "نموذج يختبر تجربة كاملة لا مسارًا مثاليًا.",
            en: "A prototype testing a complete experience, not an ideal path.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار نموذج بخمسة مجربين",
          en: "Exercise: prototype test with five testers",
        },
        prompt: {
          ar: "اختبر نموذجك بمهمة مكتوبة على خمسة أشخاص وسجل نجاحًا وزمنًا وأشد عائق وإصلاحًا ثم أعد اختبارًا.",
          en: "Test your prototype with a written task on five people; record success, time, worst obstacle, and a fix, then retest.",
        },
        requirements: {
          ar: ["خمسة مجربين بلا شرح مسبق.", "إصلاح واحد معاد اختباره."],
          en: ["Five testers with no prior explanation.", "One fix retested."],
        },
        hint: {
          ar: "اصمت أثناء تعثر مجرب؛ صمتك بيانات.",
          en: "Stay silent while a tester stumbles; your silence is data.",
        },
        solution: {
          language: "text",
          code: "Task success 3/5, median 65s\nObstacle: confirm below fold missed by 3\nFix: sticky footer CTA\nRetest: 5/5, median 41s",
          explanation: {
            ar: "إصلاح مقاس يثبت قيمة نموذج مبكر.",
            en: "A measured fix proving early-prototype value.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نموذج تفاعلي محاكاة اختبار مهمة بلا كود إنتاج.",
      "دقة بسؤال اختبار ومحتوى حقيقي دائمًا ومسارات فشل مربوطة.",
      "تراكبات ومتغيرات وشروط لديناميكية بقدر واقعية مهمة.",
      "انتقالات قصيرة هادفة لا استعراض يخفي ارتباكًا.",
      "اختبر بمهام وصمت وخمسة مجربين وأصلح أشد عائق وأعد.",
    ],
    takeawaysEn: [
      "An interactive prototype simulates task testing without production code.",
      "Fidelity by test question, real content always, failure paths linked.",
      "Overlays, variables, conditions for dynamics sized to task realism.",
      "Short purposeful transitions, not showmanship hiding confusion.",
      "Test with tasks, silence, five testers; fix worst obstacle and retest.",
    ],
    glossary: [
      {
        term: "النموذج التفاعلي (Interactive Prototype)",
        definition: {
          ar: "محاكاة قابلة نقر لتجربة قبل بناء منتج.",
          en: "Clickable simulation of an experience before building the product.",
        },
      },
      {
        term: "التراكب (Overlay)",
        definition: {
          ar: "طبقة فوق شاشة لقائمة أو حوار أو لوحة سفلية.",
          en: "Layer above a screen for menu, dialog, or bottom sheet.",
        },
      },
      {
        term: "المتغير (Variable)",
        definition: {
          ar: "قيمة حالة محفوظة في نموذج كموعد مختار وعدد سلة.",
          en: "Stored state value in a prototype like chosen slot or cart count.",
        },
      },
      {
        term: "الحركة الذكية (Smart Animate)",
        definition: {
          ar: "انتقال Figma يحرك عناصر متطابقة بين شاشتين بسلاسة.",
          en: "Figma transition smoothly animating matching elements between screens.",
        },
      },
      {
        term: "نقطة بداية (Starting Point)",
        definition: {
          ar: "بداية تدفق نموذج مسماة بمهمة اختبار.",
          en: "Named prototype-flow start by test task.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Variables:\n  selectedSlot = null | '10:00'\n  cartCount = 0\n  theme = light | dark\nCondition: if selectedSlot == null\n  -> Confirm disabled + hint 'Pick a time first'\n  else Confirm enabled + summary shows slot",
    quiz: [
      {
        questionAr:
          "نموذج جميل يعرضه مصمم شارحًا كل شاشة لفريق معجب. ما ينقصه كأداة بحث؟",
        questionEn:
          "A beautiful prototype a designer presents explaining each screen to an admiring team. What does it lack as research?",
        optionsAr: [
          "اختبار مهام مع مستخدمين بلا شرح ومراقبة تعثر",
          "ألوان أكثر",
          "شاشات إضافية",
          "حركة أطول",
        ],
        optionsEn: [
          "Task testing with users without explanation, observing stumbles",
          "More colors",
          "Extra screens",
          "Longer motion",
        ],
        answer: 0,
        explanationAr: "نموذج بلا اختبار مهمة عرض تقديمي لا دليل.",
        explanationEn:
          "A prototype without task testing is presentation, not evidence.",
      },
      {
        questionAr: "زر تأكيد معطل حتى اختيار موعد في نموذج. تقنية Figma؟",
        questionEn:
          "A confirm button disabled until a slot is chosen in a prototype. Figma technique?",
        optionsAr: [
          "نسخ شاشات كثيرة يدويًا",
          "متغير موعد مختار وشرط يفعّل زرًا",
          "حذف زر",
          "انتقال طويل",
        ],
        optionsEn: [
          "Manually copying many screens",
          "Chosen-slot variable and a condition enabling the button",
          "Deleting the button",
          "A long transition",
        ],
        answer: 1,
        explanationAr: "متغيرات وشروط تحاكي حالة ديناميكية بسيطة.",
        explanationEn:
          "Variables and conditions simulate simple dynamic state.",
      },
      {
        questionAr: "دقة نموذج لاختبار فهم هيكل تنقل؟",
        questionEn:
          "Prototype fidelity for testing navigation-structure understanding?",
        optionsAr: [
          "عالية بحركة سينمائية",
          "بلا نصوص",
          "منخفضة رمادية سريعة بنصوص حقيقية وروابط نقر",
          "منتج مبني كاملًا",
        ],
        optionsEn: [
          "High with cinematic motion",
          "No text",
          "Fast low gray with real text and tap links",
          "Fully built product",
        ],
        answer: 2,
        explanationAr: "دقة بسؤال اختبار؛ هيكل لا يحتاج تلميعًا.",
        explanationEn:
          "Fidelity by test question; structure needs no polishing.",
      },
      {
        questionAr: "مجرب يتعثر في اختبار نموذج وينظر إليك. تصرفك الصحيح؟",
        questionEn:
          "A tester stumbles in a prototype test and looks at you. Your correct behavior?",
        optionsAr: [
          "شرح واجهة فورًا",
          "إكمال مهمة عنه",
          "لوم مجرب",
          "صمت وتسجيل تعثر واقتباس، تدخل فقط عند توقف كامل",
        ],
        optionsEn: [
          "Explain interface immediately",
          "Complete the task for them",
          "Blame the tester",
          "Silence, record stumble and quote, intervene only at total stop",
        ],
        answer: 3,
        explanationAr: "تعثر مجرب بيانات تصميم لا إحراج يخفى بشرح.",
        explanationEn:
          "Tester stumbling is design data, not embarrassment hidden by explanation.",
      },
    ],
  },
  {
    slug: "accessibility-inclusive-design",
    titleAr:
      "إمكانية الوصول (Accessibility) والتصميم الشامل (Inclusive Design) وWCAG",
    titleEn: "Accessibility, inclusive design, and WCAG",
    summaryAr:
      "تصميم يعمل للجميع: إمكانية وصول (Accessibility) بمعايير WCAG ومبادئ POUR — قابل إدراك وتشغيل وفهم ومتانة — قارئات شاشة ولوحة مفاتيح وتركيز وتباين وهدف لمس ونص بديل، وتصميم شامل (Inclusive Design) يعتبر اختلاف قدرات وسياقات من البداية لا إصلاحًا لاحقًا.",
    summaryEn:
      "Design that works for everyone: accessibility by WCAG standards and POUR principles—perceivable, operable, understandable, robust—screen readers, keyboard, focus, contrast, touch targets, alt text, and inclusive design considering differing abilities and contexts from the start, not as later repair.",
    duration: "80 دقيقة",
    source: "https://www.w3.org/WAI/WCAG22/quickref/",
    prerequisitesAr: [
      "الدروس السابقة: تباين وألوان وحالات تركيز ومكونات وتفاعل.",
      "شاشة ومكونات جاهزة لتدقيق وصول شامل.",
    ],
    prerequisitesEn: [
      "Previous lessons: contrast, colors, focus states, components, interaction.",
      "A screen and components ready for a full accessibility audit.",
    ],
    objectivesAr: [
      "شرح مبادئ WCAG الأربعة POUR ومستويات A وAA وAAA.",
      "تصميم تنقل لوحة مفاتيح وتركيز مرئي وترتيب منطقي.",
      "كتابة نص بديل (Alt Text) وتسميات قارئ شاشة دلالية.",
      "تحقيق تباين وهدف لمس وحركة آمنة وعدم اعتماد لون وحده.",
      "تدقيق وصول بأدوات واختبار يدوي وقارئ شاشة فعلي.",
    ],
    objectivesEn: [
      "Explain WCAG's four POUR principles and A/AA/AAA levels.",
      "Design keyboard navigation, visible focus, and logical order.",
      "Write alt text and semantic screen-reader labels.",
      "Meet contrast, touch target, safe motion, and no color-only meaning.",
      "Audit accessibility with tools, manual testing, and a real screen reader.",
    ],
    explanationAr: [
      "إمكانية الوصول ليست ميزة لأقلية بل جودة للجميع: تباين يساعد في شمس، ترجمة مرئية في ضجيج، هدف لمس كبير ليد مرتجفة أو قفاز، لوحة مفاتيح لذراع مكسورة مؤقتًا. إعاقة دائمة أو مؤقتة أو ظرفية تصيب كل إنسان. تصميم شامل يبدأ باختلاف قدرات وسياقات ولغات وأجهزة، لا يضيف وصولًا طبقة أخيرة مكلفة.",
      "WCAG أربعة مبادئ POUR: قابل إدراك (Perceivable) نص بديل وتباين وترجمة؛ قابل تشغيل (Operable) لوحة مفاتيح ووقت كافٍ وحركة آمنة؛ قابل فهم (Understandable) لغة واضحة وسلوك متوقع وأخطاء تصلح؛ متين (Robust) دلالات برمجية صحيحة لقارئات شاشة وتقنيات مساعدة. مستوى AA هدف عملي شائع قانونيًا ومهنيًا؛ A حد أدنى، AAA مثالي لأجزاء محددة.",
      "لوحة مفاتيح تكشف تصميمًا: كل تفاعلي يصل بـTab بترتيب بصري منطقي، تركيز مرئي بحلقة واضحة لا يختفي، Enter وSpace يفعلان، Escape يغلق حوارات ويعيد تركيزًا لمشغله، ولا فخ تركيز (Focus Trap) إلا حوار مشروط مقصود. تخطي محتوى (Skip Link) يتجاوز تنقلًا متكررًا. من لا يستطيع فأرة يجب أن ينجز كل مهمة.",
      "قارئ شاشة يقرأ دلالات لا مظهرًا: عناوين هرمية مرتبة، تسميات حقول مرتبطة، أزرار بأسماء فعل، روابط بوصف وجهة لا «اضغط هنا»، نص بديل صور يصف وظيفة أو معنى لا «صورة»، وحالات معلنة برمجيًا — موسع ومختار ومعطل. ترتيب قراءة منطقي بلا اعتماد موضع بصري فقط. اختبر بقارئ فعلي VoiceOver أو TalkBack أو NVDA لا تخمين.",
      "هدف لمس 44px على الأقل ومسافة بين أهداف، تباين AA محسوب، معنى لا بلون وحده، حركة تحترم تقليلًا وبلا وميض خطر، مهلات زمنية قابلة تمديد، ولغة بسيطة واتجاه ولغة معلنان برمجيًا للعربية والإنجليزية. تدقيق بأدوات آلية يكشف جزءًا — تباين وتسميات مفقودة — ويدوي وقارئ شاشة يكشفان الباقي؛ آلي وحده شهادة زائفة.",
    ],
    explanationEn: [
      "Accessibility is not a minority feature but quality for all: contrast helps in sunlight, captions in noise, large touch targets for trembling hands or gloves, keyboard for a temporarily broken arm. Permanent, temporary, or situational disability touches every human. Inclusive design starts with differing abilities, contexts, languages, and devices; it does not add access as a costly final layer.",
      "WCAG has four POUR principles: Perceivable—alt text, contrast, captions; Operable—keyboard, enough time, safe motion; Understandable—clear language, predictable behavior, fixable errors; Robust—correct programmatic semantics for screen readers and assistive tech. AA is the common practical legal/professional target; A is minimum, AAA ideal for specific parts.",
      "Keyboard reveals design: every interactive reachable by Tab in logical visual order, visible focus ring never disappearing, Enter/Space activate, Escape closes dialogs returning focus to trigger, no focus trap except intentional modal. A skip link bypasses repeated navigation. Whoever cannot use a mouse must complete every task.",
      "Screen readers read semantics, not appearance: ordered heading hierarchy, associated field labels, buttons named by action, links describing destination not 'click here,' image alt text describing function or meaning not 'image,' and programmatically announced states—expanded, selected, disabled. Logical reading order without relying on visual position alone. Test with a real reader—VoiceOver, TalkBack, or NVDA—not guessing.",
      "Touch targets at least 44px with spacing between, computed AA contrast, meaning never by color alone, motion respecting reduction with no dangerous flashing, extendable time limits, simple language, and programmatically declared language/direction for Arabic and English. Automated audit tools catch part—contrast, missing labels—manual and screen-reader testing catch the rest; automated alone is a false certificate.",
    ],
    sections: [
      {
        title: {
          ar: "لوحة مفاتيح وتركيز: مهمة كاملة بلا فأرة",
          en: "Keyboard and focus: a full task without a mouse",
        },
        paragraphs: {
          ar: [
            "امشِ شاشتك بـTab فقط: هل ترى تركيزًا دائمًا؟ هل ترتيبه يطابق بصريًا؟ هل تصل كل إجراء وتفعله بـEnter أو Space؟ هل يغلق Escape حوارًا ويعيد تركيزًا؟ هل تستطيع تخطي تنقل متكرر برابط تخطٍّ؟ أي «لا» عائق وصول يصلح قبل إطلاق لا بعده بشكوى.",
            "حلقة تركيز واضحة بتباين 3:1 على الأقل وسمك ظاهر، لا إزالة outline بلا بديل أبدًا. تركيز داخل حوار مشروط يحبس قصدًا حتى إغلاق، وخلفية لا تصل بلوحة أثناءه. مؤشر تركيز يختفي خلف تذييل مثبت يعدل بتمرير وحشوة.",
          ],
          en: [
            "Walk your screen with Tab only: do you always see focus? Does order match visual? Can you reach and activate every action with Enter or Space? Does Escape close dialogs returning focus? Can you skip repeated navigation with a skip link? Any 'no' is an accessibility barrier fixed before launch, not after complaint.",
            "A clear focus ring with at least 3:1 contrast and visible thickness; never remove outline without replacement. Focus inside a modal traps intentionally until close; background unreachable by keyboard meanwhile. A focus indicator hidden behind a sticky footer is fixed with scroll padding.",
          ],
        },
        code: {
          language: "css",
          snippet:
            ":focus-visible{ outline:3px solid #1a73e8;\n                outline-offset:2px; border-radius:4px; }\n.skip-link{ position:absolute; inset-inline-start:8px;\n            top:-48px; }\n.skip-link:focus{ top:8px; }\n/* Never: outline:none without a replacement */",
          explanation: {
            ar: "تركيز مرئي ورابط تخطٍّ يظهران بلوحة مفاتيح.",
            en: "Visible focus and a skip link appearing by keyboard.",
          },
          expectedOutput: ":focus-visible{ outline:3px solid #1a73e8;",
        },
        table: {
          title: {
            ar: "قرار: مبادئ POUR وأمثلتها",
            en: "Decision: POUR principles and examples",
          },
          headers: {
            ar: ["المبدأ", "يعني", "مثال فحص"],
            en: ["Principle", "Means", "Check example"],
          },
          rows: [
            {
              cellsAr: [
                "قابل إدراك (Perceivable)",
                "محتوى يرى أو يسمع بدائل",
                "نص بديل وتباين وترجمة",
              ],
              cellsEn: [
                "Perceivable",
                "Content seen or heard via alternatives",
                "Alt text, contrast, captions",
              ],
            },
            {
              cellsAr: [
                "قابل تشغيل (Operable)",
                "كل مهمة بلا فأرة وبوقت كافٍ",
                "Tab وتركيز وهدف لمس",
              ],
              cellsEn: [
                "Operable",
                "Every task without mouse, enough time",
                "Tab, focus, touch target",
              ],
            },
            {
              cellsAr: [
                "قابل فهم (Understandable)",
                "لغة وسلوك متوقعان وأخطاء تصلح",
                "رسائل خطأ بشرية قرب حقل",
              ],
              cellsEn: [
                "Understandable",
                "Predictable language/behavior, fixable errors",
                "Human errors near fields",
              ],
            },
            {
              cellsAr: [
                "متين (Robust)",
                "دلالات تعمل مع تقنيات مساعدة",
                "عناوين وتسميات وحالات برمجية",
              ],
              cellsEn: [
                "Robust",
                "Semantics working with assistive tech",
                "Headings, labels, programmatic states",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إزالة outline بلا بديل إعماء لوحة مفاتيح",
            en: "Warning: removing outline without replacement blinds keyboard users",
          },
          body: {
            ar: "حلقة تركيز واضحة شرط تشغيل لا زخرفة اختيارية.",
            en: "A clear focus ring is an operability requirement, not optional decoration.",
          },
        },
      },
      {
        title: {
          ar: "دلالات قارئ شاشة ونص بديل",
          en: "Screen-reader semantics and alt text",
        },
        paragraphs: {
          ar: [
            "عناوين H1 ثم H2 ثم H3 بلا قفز، تسمية label مرتبطة بحقلها، زر button حقيقي لا div ينقر، رابط a بوجهة موصوفة. نص بديل وظيفي: صورة منتج «حذاء جري أحمر مقاس 42» لا «صورة حذاء» ولا اسم ملف؛ صورة زخرفية بديل فارغ تتجاهلها قارئات. أيقونة زر بلا نص تحتاج تسمية وصول «إغلاق».",
            "حالات برمجية: aria-expanded لقوائم، aria-selected لتبويبات، aria-live لإعلانات نجاح وخطأ دون نقل تركيز قسرًا. لا تفرط ARIA؛ دلالة HTML أصلية أولًا وقاعدة «لا ARIA خير من ARIA خاطئة». اختبر مهمة كاملة بقارئ شاشة وعينان مغمضتان أو شاشة معتمة.",
          ],
          en: [
            "Headings H1 then H2 then H3 without skipping, label associated with its field, a real button element not a clickable div, a link with described destination. Functional alt text: product image 'Red running shoe size 42,' not 'shoe image' or filename; decorative images get empty alt readers ignore. Icon-only buttons need an accessible name 'Close.'",
            "Programmatic states: aria-expanded for menus, aria-selected for tabs, aria-live for success/error announcements without forcibly moving focus. Do not overuse ARIA; native HTML semantics first, and the rule 'no ARIA is better than wrong ARIA.' Test a full task with a screen reader, eyes closed or screen dimmed.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<label for="phone">Phone number</label>\n<input id="phone" type="tel" autocomplete="tel"\n       aria-describedby="phone-hint phone-error">\n<p id="phone-hint">11 digits, e.g. 0100 123 4567</p>\n<p id="phone-error" role="alert"></p>\n<button aria-label="Close dialog">×</button>\n<img src="shoe.jpg" alt="Red running shoe, size 42">',
          explanation: {
            ar: "تسميات مرتبطة ووصف خطأ وبديل وظيفي دلاليًا.",
            en: "Associated labels, error description, and functional alt semantically.",
          },
          expectedOutput: '<label for="phone">Phone number</label>',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: دلالة أصلية قبل ARIA",
            en: "Tip: native semantics before ARIA",
          },
          body: {
            ar: "button وlabel وa حقيقية تعطي وصولًا مجانًا؛ div مع ARIA دين.",
            en: "Real button, label, and a elements give access free; div with ARIA is debt.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق وصول: آلي ويدوي وقارئ فعلي",
          en: "Accessibility audit: automated, manual, real reader",
        },
        paragraphs: {
          ar: [
            "أدوات آلية — Lighthouse وaxe — تكشف تباينًا وتسميات وترتيب عناوين جزئيًا بسرعة. يدوي يكشف ترتيب Tab وتركيزًا وفخاخًا وهدف لمس وحركة. قارئ شاشة فعلي يكشف دلالات وإعلانات وترتيب قراءة. مستخدمون ذوو إعاقة في اختبار حقيقي يكشفون ما لا يخطر لغيرهم؛ لا شيء عنا دوننا.",
            "وثق تدقيقًا بمستوى WCAG AA وبنود ناجحة وفاشلة وخطورة وإصلاح ومالك وموعد، وأعد فحصًا بعد إصلاح. بيان إمكانية وصول (Accessibility Statement) صادق بحدود معروفة وقناة إبلاغ أفضل من ادعاء كمال كاذب. وصول عملية مستمرة بكل مكون جديد لا شهادة مرة.",
          ],
          en: [
            "Automated tools—Lighthouse and axe—quickly catch contrast, labels, and heading order partially. Manual testing catches Tab order, focus, traps, touch targets, motion. A real screen reader catches semantics, announcements, reading order. Disabled users in real testing reveal what others never imagine; nothing about us without us.",
            "Document an audit at WCAG AA with passed/failed items, severity, fix, owner, date; recheck after fixing. An honest accessibility statement with known limits and a reporting channel beats false perfection claims. Access is a continuous process with every new component, not a one-time certificate.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "A11y audit — booking flow, WCAG 2.2 AA\nAutomated (axe): 3 contrast fails, 1 missing label\nManual keyboard: focus lost after dialog close\nScreen reader: slot buttons read as 'button'\n  without time -> add aria-labels with times\nFix owners + dates assigned; retest scheduled",
          explanation: {
            ar: "تدقيق ثلاثي الطبقات ببنود ومالكين وإعادة فحص.",
            en: "A three-layer audit with items, owners, and recheck.",
          },
          expectedOutput: "Manual keyboard: focus lost after dialog close",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: آلي وحده شهادة وصول زائفة",
            en: "Note: automated alone is a false accessibility certificate",
          },
          body: {
            ar: "أدوات تكشف جزءًا؛ يدوي وقارئ ومستخدمون حقيقيون يكشفون الباقي.",
            en: "Tools catch part; manual, reader, and real users catch the rest.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وصول طبقة أخيرة",
          en: "Mistake: access as a final layer",
        },
        body: {
          ar: "إصلاح متأخر مكلف وناقص؛ اختلاف قدرات من أول قرار تصميم.",
          en: "Late repair is costly and incomplete; differing abilities from the first design decision.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: div ينقر بلا دلالة",
          en: "Mistake: a clickable div without semantics",
        },
        body: {
          ar: "قارئ ولوحة لا يريانه زرًا؛ عناصر أصلية button وa وlabel.",
          en: "Reader and keyboard do not see it as a button; native button, a, label elements.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدقيق آلي فقط",
          en: "Mistake: automated audit only",
        },
        body: {
          ar: "يفوت ترتيب تركيز ودلالات وسياق؛ يدوي وقارئ ومستخدمون حقيقيون.",
          en: "Misses focus order, semantics, context; manual, reader, real users required.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مهمة بلوحة مفاتيح فقط",
          en: "Exercise: a task by keyboard only",
        },
        prompt: {
          ar: "أنجز مهمة أساسية في منتج بلوحة مفاتيح فقط ووثق كل عائق تركيز أو ترتيب أو فخ وإصلاحه.",
          en: "Complete a core task in a product by keyboard only and document every focus, order, or trap barrier and its fix.",
        },
        requirements: {
          ar: [
            "مهمة كاملة من بداية لنهاية بلا فأرة.",
            "عائقان على الأقل بإصلاح مقترح.",
          ],
          en: [
            "A full task start to finish without mouse.",
            "At least two barriers with proposed fixes.",
          ],
        },
        hint: {
          ar: "أخفِ مؤشر فأرة حتى لا تغش نفسك.",
          en: "Hide the mouse pointer so you do not cheat yourself.",
        },
        solution: {
          language: "text",
          code: "Task: book appointment, keyboard only\nBarrier 1: focus invisible on slot buttons\nBarrier 2: dialog Escape does not return focus\nFixes: focus ring token; return focus to trigger",
          explanation: {
            ar: "لوحة مفاتيح تكشف عوائق لا تراها فأرة.",
            en: "Keyboard reveals barriers a mouse never sees.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق AA لشاشة",
          en: "Exercise: an AA audit of one screen",
        },
        prompt: {
          ar: "دقق شاشة بأداة آلية وفحص يدوي وقارئ شاشة، ووثق بنود POUR فاشلة بخطورة وإصلاح ومالك.",
          en: "Audit a screen with an automated tool, manual check, and screen reader; document failing POUR items with severity, fix, and owner.",
        },
        requirements: {
          ar: ["ثلاث طبقات فحص موثقة.", "كل فشل بإصلاح قابل تحقق."],
          en: [
            "Three documented check layers.",
            "Every failure with a verifiable fix.",
          ],
        },
        hint: {
          ar: "ابدأ بمهمة أساسية لا شاشة تسويقية.",
          en: "Start with a core task screen, not a marketing page.",
        },
        solution: {
          language: "text",
          code: "Perceivable: caption gray 2.8:1 -> darken to AA\nOperable: 32px icon targets -> 44px padding\nUnderstandable: 'Invalid' -> specific fix message\nRobust: div buttons -> native <button> + labels",
          explanation: {
            ar: "تدقيق POUR عملي بإصلاحات محددة لا شعارات.",
            en: "A practical POUR audit with specific fixes, not slogans.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وصول جودة للجميع: دائم ومؤقت وظرفي، من أول قرار.",
      "WCAG POUR: إدراك وتشغيل وفهم ومتانة، وAA هدف عملي.",
      "لوحة مفاتيح وتركيز مرئي وترتيب منطقي بلا فخاخ.",
      "دلالات أصلية ونص بديل وظيفي وحالات معلنة لقارئ شاشة.",
      "تدقيق آلي ويدوي وقارئ ومستخدمون حقيقيون باستمرار.",
    ],
    takeawaysEn: [
      "Access is quality for all: permanent, temporary, situational, from first decision.",
      "WCAG POUR: perceivable, operable, understandable, robust; AA is the practical target.",
      "Keyboard, visible focus, logical order, no traps.",
      "Native semantics, functional alt text, announced states for screen readers.",
      "Continuous audit: automated, manual, reader, real users.",
    ],
    glossary: [
      {
        term: "إمكانية الوصول (Accessibility)",
        definition: {
          ar: "قابلية منتج استخدامًا بقدرات وسياقات مختلفة.",
          en: "A product's usability across differing abilities and contexts.",
        },
      },
      {
        term: "التصميم الشامل (Inclusive Design)",
        definition: {
          ar: "تصميم يبدأ باختلاف بشر وسياقات لا متوسط مثالي.",
          en: "Design starting with human/context difference, not an ideal average.",
        },
      },
      {
        term: "قارئ الشاشة (Screen Reader)",
        definition: {
          ar: "تقنية مساعدة تنطق دلالات واجهة ومحتواها.",
          en: "Assistive tech speaking interface semantics and content.",
        },
      },
      {
        term: "النص البديل (Alt Text)",
        definition: {
          ar: "وصف نصي لوظيفة صورة أو معناها لقارئات.",
          en: "Text description of an image's function or meaning for readers.",
        },
      },
      {
        term: "حلقة التركيز (Focus Ring)",
        definition: {
          ar: "مؤشر مرئي لعنصر لوحة مفاتيح الحالي.",
          en: "Visible indicator of the current keyboard element.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '<label for="phone">Phone number</label>\n<input id="phone" type="tel" autocomplete="tel"\n       aria-describedby="phone-hint phone-error">\n<p id="phone-hint">11 digits, e.g. 0100 123 4567</p>\n<p id="phone-error" role="alert"></p>\n<button aria-label="Close dialog">×</button>\n<img src="shoe.jpg" alt="Red running shoe, size 42">',
    quiz: [
      {
        questionAr: "زر div ينقر بلا tabindex أو دور أو تسمية. من يتضرر وكيف؟",
        questionEn:
          "A clickable div button with no tabindex, role, or label. Who is harmed and how?",
        optionsAr: [
          "لا أحد، ينقر بفأرة",
          "لوحة مفاتيح وقارئ شاشة لا يصلانه ولا يعرفانه زرًا",
          "مصممون فقط",
          "محركات بحث فقط",
        ],
        optionsEn: [
          "Nobody; it clicks by mouse",
          "Keyboard and screen-reader users cannot reach it or know it is a button",
          "Only designers",
          "Only search engines",
        ],
        answer: 1,
        explanationAr: "دلالة أصلية button تعطي وصولًا مجانًا؛ div صامت.",
        explanationEn:
          "Native button semantics give access free; a div is silent.",
      },
      {
        questionAr: "نص بديل صورة منتج «IMG_2041.jpg». الحكم؟",
        questionEn: "Product image alt text 'IMG_2041.jpg.' Verdict?",
        optionsAr: [
          "مقبول لأنه موجود",
          "أفضل من وصف طويل",
          "فاشل: بديل يصف وظيفة ومعنى كحذاء جري أحمر مقاس 42",
          "قارئات تفضل أسماء ملفات",
        ],
        optionsEn: [
          "Acceptable because it exists",
          "Better than long description",
          "Failing: alt describes function and meaning, like red running shoe size 42",
          "Readers prefer filenames",
        ],
        answer: 2,
        explanationAr: "بديل وظيفي لا اسم ملف ولا كلمة صورة.",
        explanationEn: "Functional alt, not filename or the word image.",
      },
      {
        questionAr: "تدقيق آلي Lighthouse 100 في وصول. استنتاج آمن؟",
        questionEn:
          "Automated Lighthouse accessibility score 100. Safe conclusion?",
        optionsAr: [
          "وصول كامل مضمون",
          "لا حاجة اختبار آخر",
          "WCAG AAA محقق",
          "بداية جيدة فقط؛ يلزم يدوي وقارئ ومستخدمون حقيقيون",
        ],
        optionsEn: [
          "Full access guaranteed",
          "No further testing needed",
          "WCAG AAA achieved",
          "A good start only; manual, reader, and real users still required",
        ],
        answer: 3,
        explanationAr: "آلي يكشف جزءًا؛ ترتيب ودلالات وسياق تحتاج بشرًا.",
        explanationEn:
          "Automated catches part; order, semantics, context need humans.",
      },
      {
        questionAr: "أي مثال تصميم شامل ظرفي؟",
        questionEn: "Which is a situational inclusive-design example?",
        optionsAr: [
          "ترجمة مرئية تنفع في ضجيج وتباين ينفع في شمس وهدف كبير لقفاز",
          "لون علامة جديد",
          "شعار أكبر",
          "حركة أسرع",
        ],
        optionsEn: [
          "Captions helping in noise, contrast in sunlight, large targets for gloves",
          "A new brand color",
          "A bigger logo",
          "Faster motion",
        ],
        answer: 0,
        explanationAr: "إعاقة ظرفية تصيب الجميع؛ وصول جودة شاملة.",
        explanationEn:
          "Situational disability touches everyone; access is universal quality.",
      },
    ],
  },
];
