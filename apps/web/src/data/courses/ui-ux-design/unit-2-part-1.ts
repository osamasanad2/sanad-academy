import type { CourseLesson } from "@/data/course-types";

export const uiUxUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "visual-hierarchy-gestalt",
    titleAr:
      "التسلسل البصري (Visual Hierarchy) ومبادئ غشتالت (Gestalt) والتوازن",
    titleEn: "Visual hierarchy, Gestalt principles, and balance",
    summaryAr:
      "العين لا تقرأ الشاشة بل تمسحها. التسلسل البصري (Visual Hierarchy) يقود الانتباه بالأهمية عبر حجم ووزن ولون ومساحة وموضع، ومبادئ غشتالت (Gestalt Principles) تفسر كيف تجمع العين العناصر: قرب وتشابه واستمرارية وإغلاق وشكل وأرضية، لبناء شاشات تفهم في ثوانٍ.",
    summaryEn:
      "The eye does not read screens; it scans them. Visual hierarchy guides attention by importance through size, weight, color, space, and position; Gestalt principles explain how the eye groups elements—proximity, similarity, continuity, closure, figure-ground—building screens understood in seconds.",
    duration: "70 دقيقة",
    source: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/",
    prerequisitesAr: [
      "الوحدة السابقة: بحث وشخصيات وتدفقات وإطارات سلكية رمادية.",
      "إطار سلكي جاهز لتطبيق تسلسل بصري عليه.",
    ],
    prerequisitesEn: [
      "Previous unit: research, personas, flows, gray wireframes.",
      "A ready wireframe to apply visual hierarchy to.",
    ],
    objectivesAr: [
      "بناء تسلسل بصري (Visual Hierarchy) بحجم ووزن ولون ومساحة.",
      "تطبيق مبادئ غشتالت: قرب وتشابه واستمرارية وإغلاق وشكل وأرضية.",
      "استخدام مساحة بيضاء (White Space) للتجميع والتنفس لا فراغًا ضائعًا.",
      "تحقيق توازن ومحاذاة (Alignment) واتساق بصري عبر الشاشة.",
      "اختبار تسلسل باختبار خمس ثوانٍ (Five-Second Test) وطمس.",
    ],
    objectivesEn: [
      "Build visual hierarchy with size, weight, color, and space.",
      "Apply Gestalt principles: proximity, similarity, continuity, closure, figure-ground.",
      "Use white space for grouping and breathing, not wasted emptiness.",
      "Achieve balance, alignment, and visual consistency across a screen.",
      "Test hierarchy with five-second and blur tests.",
    ],
    explanationAr: [
      "المستخدم يمسح بنمط F أو Z ولا يقرأ كل كلمة؛ التسلسل البصري يقرر ما يراه أولًا وثانيًا وما يتجاهله. أدواته: حجم أكبر للأهم، وزن خط أثقل، لون مشبع أو متباين، مساحة بيضاء حول العنصر، وموضع مبكر في مسار القراءة — يمينًا أولًا في العربية ويسارًا في الإنجليزية. إن كان كل شيء بارزًا فلا شيء بارز؛ التسلسل تضحية مقصودة ببروز الأقل أهمية.",
      "مبادئ غشتالت من علم نفس الإدراك: القرب (Proximity) يجمع المتقاربة مجموعة واحدة — عنوان قريب من فقرة يخصها وبعيد عن التالية. التشابه (Similarity) يجمع متماثلة الشكل أو اللون وظيفة واحدة. الاستمرارية (Continuity) تقود العين على خط أو منحنى. الإغلاق (Closure) يكمل العقل أشكالًا ناقصة. الشكل والأرضية (Figure-Ground) يفصل عنصرًا عن خلفيته كحوار منبثق فوق تعتيم.",
      "المساحة البيضاء (White Space) عنصر تصميم نشط: تجمع وتصل وتفصل وتمنح فخامة ووضوحًا. حشو كل فراغ بعناصر يرفع حملًا معرفيًا (Cognitive Load) ويخفي الأهم. مساحة حول زر رئيسي تبرزه أكثر من تكبيره؛ ومسافة بين مجموعات تعلن حدودها بلا خطوط فاصلة. صمم الفراغ كما تصمم العناصر.",
      "المحاذاة (Alignment) شبكة خفية تصطف عليها العناصر فتبدو الشاشة مقصودة لا مرتجلة؛ كل عنصر خارج المحاذاة بلا سبب ضجيج بصري. التوازن (Balance) توزيع وزن بصري لا يميل بجانب، والاتساق (Consistency) تكرار أنماط يعلم المستخدم مرة ويطبق دائمًا. اختبر: اطمس الشاشة أو اعرضها خمس ثوانٍ واسأل ما الأهم وما الخطوة التالية؛ إن عجز مجرب فالتسلسل فاشل مهما جملت التفاصيل.",
    ],
    explanationEn: [
      "Users scan in F or Z patterns and do not read every word; visual hierarchy decides what they see first, second, and ignore. Its tools: larger size for the important, heavier font weight, saturated or contrasting color, white space around an element, and early position in reading path—right first in Arabic, left in English. If everything stands out, nothing does; hierarchy is deliberate sacrifice of lesser prominence.",
      "Gestalt principles from perception psychology: proximity groups near elements as one—heading close to its paragraph, far from the next. Similarity groups same-shaped or colored elements as one function. Continuity leads the eye along a line or curve. Closure lets the mind complete incomplete shapes. Figure-ground separates an element from background, like a dialog over dimming.",
      "White space is an active design element: it groups, connects, separates, and grants luxury and clarity. Stuffing every gap raises cognitive load and hides the important. Space around a primary button highlights it more than enlarging it; distance between groups declares boundaries without divider lines. Design emptiness as you design elements.",
      "Alignment is an invisible grid elements line up on, making screens look intended, not improvised; every off-alignment element without reason is visual noise. Balance distributes visual weight without tipping; consistency repeats patterns users learn once and apply always. Test: blur the screen or show it five seconds and ask what matters and what is next; if a tester cannot answer, hierarchy failed however pretty the details.",
    ],
    sections: [
      {
        title: {
          ar: "أدوات التسلسل: حجم ووزن ولون ومساحة وموضع",
          en: "Hierarchy tools: size, weight, color, space, position",
        },
        paragraphs: {
          ar: [
            "رتب عناصر الشاشة بثلاثة مستويات: رئيسي يرى أولًا (عنوان وإجراء)، ثانوي يدعم (تفاصيل وبدائل)، ثالثي مرجعي (روابط وحواشٍ). امنح كل مستوى حجمًا ووزنًا ولونًا ثابتين عبر المنتج؛ تسلسل يتغير كل شاشة يجبر إعادة تعلم مستمرة. تباين المستويات يجب أن يكون واضحًا لا خجولًا: فرق نقطتين لا يصنع مستوى.",
            "لون مشبع واحد للإجراء الرئيسي يجذب العين أينما كان؛ توزيع اللون نفسه على عناصر كثيرة يفقد معناه. وموضع مبكر في مسار القراءة: في واجهة عربية RTL يبدأ المسح من اليمين، فإجراء رئيسي يسار الشاشة قد يرى متأخرًا إن لم يبرز بحجم ولون. صمم للاتجاهين معًا واختبرهما.",
          ],
          en: [
            "Rank screen elements in three levels: primary seen first (title and action), secondary supporting (details and alternatives), tertiary reference (links and footnotes). Give each level fixed size, weight, and color across the product; hierarchy changing every screen forces constant relearning. Level contrast must be clear, not shy: a two-point difference makes no level.",
            "One saturated color for the primary action draws the eye wherever it is; spreading that color across many elements loses its meaning. Early reading-path position matters: in Arabic RTL interfaces scanning starts right, so a primary action at screen-left may be seen late unless size and color highlight it. Design for both directions and test both.",
          ],
        },
        code: {
          language: "css",
          snippet:
            "/* Three hierarchy levels, consistent everywhere */\n.h-primary   { font-size: 28px; font-weight: 700; }\n.h-secondary { font-size: 17px; font-weight: 600; }\n.body        { font-size: 15px; font-weight: 400;\n               color: #3a4452; line-height: 1.7; }\n.btn-primary { background: #0b6e4f; color: #fff;\n               padding: 14px 28px; border-radius: 12px; }",
          explanation: {
            ar: "مستويات تسلسل ثابتة بأحجام وأوزان متمايزة بوضوح.",
            en: "Fixed hierarchy levels with clearly distinct sizes and weights.",
          },
          expectedOutput: ".h-primary   { font-size: 28px; font-weight: 700; }",
        },
        table: {
          title: {
            ar: "قرار: أي أداة تسلسل لأي هدف؟",
            en: "Decision: which hierarchy tool for which goal?",
          },
          headers: {
            ar: ["الهدف", "الأداة", "مثال"],
            en: ["Goal", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "إبراز إجراء رئيسي",
                "لون مشبع وحجم ومساحة",
                "زر تأكيد ممتلئ وحيد",
              ],
              cellsEn: [
                "Highlight primary action",
                "Saturated color, size, space",
                "Single filled confirm button",
              ],
            },
            {
              cellsAr: [
                "تجميع عناصر مرتبطة",
                "قرب ومحاذاة",
                "تسمية ملتصقة بحقلها",
              ],
              cellsEn: [
                "Group related elements",
                "Proximity and alignment",
                "Label hugging its field",
              ],
            },
            {
              cellsAr: ["توحيد وظيفة", "تشابه شكل ولون", "كل حذف أحمر دائمًا"],
              cellsEn: [
                "Unify a function",
                "Similar shape and color",
                "All delete always red",
              ],
            },
            {
              cellsAr: [
                "فصل حوار عن خلفية",
                "شكل وأرضية وتعتيم",
                "منبثق فوق طبقة معتمة",
              ],
              cellsEn: [
                "Separate dialog from background",
                "Figure-ground and dimming",
                "Modal over dimmed layer",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إن برز كل شيء لم يبرز شيء",
            en: "Note: if everything stands out, nothing does",
          },
          body: {
            ar: "التسلسل تضحية: أخفت الأقل أهمية ليظهر الأهم.",
            en: "Hierarchy is sacrifice: dim the less important so the important appears.",
          },
        },
      },
      {
        title: {
          ar: "غشتالت عمليًا: تجميع بلا خطوط",
          en: "Gestalt in practice: grouping without lines",
        },
        paragraphs: {
          ar: [
            "قرب: عنوان على بعد 8px من فقرته و32px من الفقرة السابقة يعلن انتماءه بلا خط. تشابه: كل أزرار الحذف حمراء وكل روابط زرقاء مسطرة فيتعلم المستخدم مرة. استمرارية: صف بطاقات بمحاذاة واحدة يقود العين أفقيًا. إغلاق: شعار ناقص يكمله العقل فيبدو ذكيًا. شكل وأرضية: بطاقة بيضاء بظل خفيف فوق خلفية رمادية تنفصل فورًا.",
            "أخطاء غشتالت شائعة: تسمية حقل أقرب للحقل السابق منها لحقلها فتقرأ خطأ؛ أزرار متشابهة الشكل مختلفة الوظيفة خطيرة؛ مجموعات بمسافات متساوية فلا حدود. راجع كل شاشة بسؤال: ما المجموعات التي تراها العين؟ هل تطابق مجموعات المعنى؟ مسافة ولون ومحاذاة أدوات إصلاح أرخص من إعادة بناء.",
          ],
          en: [
            "Proximity: a heading 8px from its paragraph and 32px from the previous declares belonging without lines. Similarity: all delete buttons red, all links blue underlined, learned once. Continuity: a row of aligned cards leads the eye horizontally. Closure: an incomplete logo the mind completes feels clever. Figure-ground: a white card with soft shadow over gray background separates instantly.",
            "Common Gestalt errors: a field label closer to the previous field than its own, misread; similarly shaped buttons with different functions, dangerous; groups with equal spacing, no boundaries. Review each screen asking: what groups does the eye see? Do they match meaning groups? Distance, color, and alignment are cheaper fixes than rebuilding.",
          ],
        },
        code: {
          language: "css",
          snippet:
            "/* Proximity grouping: tight inside, loose between */\n.field label { margin-bottom: 6px;  display: block; }\n.field       { margin-bottom: 24px; }\n.group-title { margin: 40px 0 12px; }\n/* Similarity: one style per function, everywhere */\n.btn-danger  { background: #b3261e; color: #fff; }",
          explanation: {
            ar: "مسافات تجمع وتفصل، وتشابه يوحد الوظيفة.",
            en: "Spacing groups and separates; similarity unifies function.",
          },
          expectedOutput: ".field       { margin-bottom: 24px; }",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مسافة قبل خط فاصل",
            en: "Tip: spacing before divider lines",
          },
          body: {
            ar: "جرّب زيادة مسافة بين مجموعات قبل إضافة خطوط؛ غالبًا تكفي وأنظف.",
            en: "Try more space between groups before adding lines; usually enough and cleaner.",
          },
        },
      },
      {
        title: {
          ar: "اختبار التسلسل: خمس ثوانٍ وطمس",
          en: "Testing hierarchy: five seconds and blur",
        },
        paragraphs: {
          ar: [
            "اختبار خمس ثوانٍ (Five-Second Test): اعرض الشاشة خمس ثوانٍ ثم أخفها واسأل: ما هذا؟ ما الأهم؟ ما الخطوة التالية؟ إجابات متعثرة تعني تسلسلًا ضعيفًا مهما أعجب الفريق. اختبار الطمس (Blur Test): اطمس التفاصيل وبقِ الكتل؛ إن لم يظهر إجراء رئيسي وعنوان كبتلتين بارزتين فأعد التوزيع.",
            "قارن قبل وبعد برقم: زمن إيجاد الإجراء الرئيسي، نسبة من يحدده صحيحًا في خمس ثوانٍ. تسلسل يقاس بسلوك عين ومهمة لا بانطباع اجتماع. واختبر عربيًا وإنجليزيًا؛ مسار مسح معكوس قد يقلب أولوياتك.",
          ],
          en: [
            "Five-second test: show the screen five seconds, hide it, ask: what is this? What matters most? What is the next step? Stumbling answers mean weak hierarchy however much the team likes it. Blur test: blur details keeping blocks; if primary action and title do not appear as prominent blocks, redistribute.",
            "Compare before/after with numbers: time to find the primary action, percentage identifying it correctly in five seconds. Hierarchy is measured by eye and task behavior, not meeting impressions. Test Arabic and English; a reversed scan path may flip your priorities.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Five-second test — booking screen (8 testers)\nWhat is this?      8/8 'book a doctor'\nMost important?    7/8 'pick a time'\nNext step?         5/8 'tap Confirm'  <- weak CTA\nFix: larger filled button + space around it\nRetest next-step:  8/8",
          explanation: {
            ar: "اختبار خمس ثوانٍ يكشف إجراء رئيسيًا ضعيف البروز.",
            en: "A five-second test exposing a weakly prominent primary action.",
          },
          expectedOutput: "Next step?         5/8 'tap Confirm'  <- weak CTA",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: جمال التفاصيل لا ينقذ تسلسلًا فاشلًا",
            en: "Warning: pretty details do not save failed hierarchy",
          },
          body: {
            ar: "إن لم يعرف المستخدم الخطوة التالية في ثوانٍ، فالشاشة فاشلة وظيفيًا.",
            en: "If users cannot tell the next step in seconds, the screen fails functionally.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل شيء كبير ومشبع",
          en: "Mistake: everything big and saturated",
        },
        body: {
          ar: "تنافس بروز شامل يلغي التسلسل؛ أخفت الثانوي ليظهر الرئيسي.",
          en: "Universal prominence competition cancels hierarchy; dim secondary so primary appears.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسمية أقرب لحقل غيرها",
          en: "Mistake: a label closer to another field",
        },
        body: {
          ar: "القرب يعلن انتماء؛ تسمية ملتصقة بالسابق تقرأ له خطأ.",
          en: "Proximity declares belonging; a label hugging the previous field is misread as its.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حشو كل فراغ",
          en: "Mistake: stuffing every gap",
        },
        body: {
          ar: "مساحة بيضاء تجمع وتريح؛ حشوها يرفع حملًا معرفيًا ويخفي الأهم.",
          en: "White space groups and rests; stuffing it raises cognitive load and hides the important.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعادة تسلسل شاشة مزدحمة",
          en: "Exercise: re-hierarchize a crowded screen",
        },
        prompt: {
          ar: "اختر شاشة مزدحمة وحدد مستوياتها الثلاثة، ثم أعد توزيع حجم ووزن ولون ومساحة ووثق قبل وبعد.",
          en: "Pick a crowded screen, define its three levels, then redistribute size, weight, color, and space, documenting before/after.",
        },
        requirements: {
          ar: [
            "ثلاثة مستويات معلنة بعناصرها.",
            "إجراء رئيسي واحد بلون مشبع وحيد.",
          ],
          en: [
            "Three declared levels with their elements.",
            "One primary action in a single saturated color.",
          ],
        },
        hint: {
          ar: "اطمس الشاشة أولًا لترى كتلها الحالية.",
          en: "Blur the screen first to see its current blocks.",
        },
        solution: {
          language: "css",
          code: "/* Before: 5 competing bold saturated elements */\n/* After: one primary, rest stepped down */\n.title{font-size:26px;font-weight:700}\n.meta{font-size:13px;color:#6b7280}\n.cta{background:#0b6e4f;color:#fff;padding:14px 28px}",
          explanation: {
            ar: "تضحية ببروز الثانوي تبرز الرئيسي فورًا.",
            en: "Sacrificing secondary prominence highlights the primary instantly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار خمس ثوانٍ",
          en: "Exercise: five-second test",
        },
        prompt: {
          ar: "اعرض شاشة صممتها على ثلاثة أشخاص خمس ثوانٍ واسألهم الأسئلة الثلاثة، ثم أصلح أضعف إجابة وأعد الاختبار.",
          en: "Show a screen you designed to three people for five seconds, ask the three questions, fix the weakest answer, and retest.",
        },
        requirements: {
          ar: [
            "ثلاثة مجربين لم يروا الشاشة قبلًا.",
            "إصلاح واحد مقاس قبل وبعد.",
          ],
          en: [
            "Three testers who never saw the screen.",
            "One fix measured before and after.",
          ],
        },
        hint: {
          ar: "لا تشرح الشاشة قبل الاختبار؛ الشرح يفسده.",
          en: "Do not explain the screen before testing; explanation ruins it.",
        },
        solution: {
          language: "text",
          code: "Q1 What is this? 3/3 booking\nQ2 Most important? 2/3 time slots\nQ3 Next step? 1/3 confirm  <- fix CTA prominence\nAfter fix Q3: 3/3",
          explanation: {
            ar: "قياس سلوكي سريع يهزم نقاش ذوق طويل.",
            en: "A quick behavioral measure beats long taste debate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العين تمسح؛ التسلسل البصري يقرر أول ما يرى وأهمه.",
      "حجم ووزن ولون ومساحة وموضع أدوات تسلسل بثلاثة مستويات.",
      "غشتالت: قرب وتشابه واستمرارية وإغلاق وشكل وأرضية.",
      "مساحة بيضاء عنصر نشط يجمع ويريح ويبرز.",
      "اختبر بخمس ثوانٍ وطمس، عربيًا وإنجليزيًا.",
    ],
    takeawaysEn: [
      "The eye scans; visual hierarchy decides what is seen first and most.",
      "Size, weight, color, space, position: hierarchy tools in three levels.",
      "Gestalt: proximity, similarity, continuity, closure, figure-ground.",
      "White space is active: it groups, rests, and highlights.",
      "Test with five seconds and blur, in Arabic and English.",
    ],
    glossary: [
      {
        term: "التسلسل البصري (Visual Hierarchy)",
        definition: {
          ar: "ترتيب بروز العناصر بحسب أهميتها للمهمة.",
          en: "Ordering element prominence by task importance.",
        },
      },
      {
        term: "مبادئ غشتالت (Gestalt Principles)",
        definition: {
          ar: "قوانين إدراك تجميع العين للعناصر مجموعات.",
          en: "Perception laws of how the eye groups elements.",
        },
      },
      {
        term: "المساحة البيضاء (White Space)",
        definition: {
          ar: "فراغ مقصود يجمع ويفصل ويريح العين.",
          en: "Intentional emptiness grouping, separating, resting the eye.",
        },
      },
      {
        term: "المحاذاة (Alignment)",
        definition: {
          ar: "اصطفاف عناصر على شبكة خفية مقصودة.",
          en: "Elements lining up on an intended invisible grid.",
        },
      },
      {
        term: "الحمل المعرفي (Cognitive Load)",
        definition: {
          ar: "جهد ذهني يبذله المستخدم لفهم واجهة واستخدامها.",
          en: "Mental effort users spend understanding and using an interface.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "/* Proximity grouping: tight inside, loose between */\n.field label { margin-bottom: 6px;  display: block; }\n.field       { margin-bottom: 24px; }\n.group-title { margin: 40px 0 12px; }\n/* Similarity: one style per function, everywhere */\n.btn-danger  { background: #b3261e; color: #fff; }",
    quiz: [
      {
        questionAr: "شاشة كل عناصرها كبيرة ومشبرة الألوان. المشكلة؟",
        questionEn:
          "A screen where every element is large and saturated. The problem?",
        optionsAr: [
          "الألوان جميلة فلا مشكلة",
          "الحجم الكبير دائمًا أفضل",
          "المساحة البيضاء زائدة",
          "لا تسلسل بصري: بروز شامل يلغي الأهمية",
        ],
        optionsEn: [
          "Colors are pretty so no problem",
          "Bigger is always better",
          "White space is excessive",
          "No visual hierarchy: universal prominence cancels importance",
        ],
        answer: 3,
        explanationAr: "إن برز كل شيء لم يبرز شيء؛ التسلسل تضحية مقصودة.",
        explanationEn:
          "If everything stands out, nothing does; hierarchy is deliberate sacrifice.",
      },
      {
        questionAr:
          "تسمية حقل على بعد 4px من الحقل السابق و20px من حقلها. مبدأ غشتالت المنتهك؟",
        questionEn:
          "A field label 4px from the previous field and 20px from its own. Which Gestalt principle is violated?",
        optionsAr: [
          "القرب (Proximity): العين تجمعها مع السابق خطأ",
          "الإغلاق (Closure)",
          "الاستمرارية (Continuity)",
          "الشكل والأرضية",
        ],
        optionsEn: [
          "Proximity: the eye groups it with the previous field wrongly",
          "Closure",
          "Continuity",
          "Figure-ground",
        ],
        answer: 0,
        explanationAr: "القرب يعلن انتماء؛ مسافة خاطئة تعلن انتماء خاطئًا.",
        explanationEn:
          "Proximity declares belonging; wrong distance declares wrong belonging.",
      },
      {
        questionAr: "اختبار خمس ثوانٍ: لا مجرب يعرف الخطوة التالية. الاستنتاج؟",
        questionEn:
          "Five-second test: no tester knows the next step. The conclusion?",
        optionsAr: [
          "المجربون غير منتبهين فقط",
          "إجراء رئيسي ضعيف البروز يحتاج حجمًا ولونًا ومساحة",
          "الشاشة تحتاج ألوانًا أكثر في كل مكان",
          "الاختبار غير صالح",
        ],
        optionsEn: [
          "Testers are just inattentive",
          "Primary action too weakly prominent; needs size, color, space",
          "Screen needs more colors everywhere",
          "The test is invalid",
        ],
        answer: 1,
        explanationAr: "عجز عن الخطوة التالية فشل تسلسل مقاس سلوكيًا.",
        explanationEn:
          "Inability to name the next step is behaviorally measured hierarchy failure.",
      },
      {
        questionAr: "مساحة بيضاء واسعة حول زر رئيسي تفعل ماذا؟",
        questionEn: "Wide white space around a primary button does what?",
        optionsAr: [
          "تضيع مساحة بلا فائدة",
          "تخفي الزر",
          "تبرزه وتجمعه وحدة مستقلة وتريح العين حوله",
          "تكسر المحاذاة حتمًا",
        ],
        optionsEn: [
          "Wastes space uselessly",
          "Hides the button",
          "Highlights it, groups it as its own unit, rests the eye around it",
          "Necessarily breaks alignment",
        ],
        answer: 2,
        explanationAr: "الفراغ عنصر نشط يبرز ويجمع ويفصل.",
        explanationEn: "Emptiness is active: it highlights, groups, separates.",
      },
    ],
  },
  {
    slug: "typography-color-systems",
    titleAr: "الطباعة (Typography) وأنظمة الألوان (Color Systems) والتباين",
    titleEn: "Typography, color systems, and contrast",
    summaryAr:
      "النص نصف الواجهة. طباعة (Typography) مقروءة بمقياس أحجام وارتفاع سطر وطول سطر، خاصة بالعربية وخطوطها، ونظام ألوان (Color System) بأدوار دلالية وحالات، وتباين (Contrast) يلبي WCAG، ووضع داكن (Dark Mode) مصمم لا معكوس آليًا.",
    summaryEn:
      "Text is half the interface. Readable typography with size scale, line height, and line length—especially for Arabic and its fonts—a color system with semantic roles and states, WCAG-meeting contrast, and a designed dark mode, not an automatic inversion.",
    duration: "75 دقيقة",
    source: "https://m3.material.io/styles/typography/overview",
    prerequisitesAr: [
      "الدرس السابق: تسلسل بصري ومبادئ غشتالت ومساحة بيضاء.",
      "إطار سلكي بتسلسل مستويات جاهز للطباعة والتلوين.",
    ],
    prerequisitesEn: [
      "Previous lesson: visual hierarchy, Gestalt, white space.",
      "A wireframe with level hierarchy ready for type and color.",
    ],
    objectivesAr: [
      "بناء مقياس طباعي (Type Scale) بأحجام وأوزان وارتفاعات سطر.",
      "اختيار خط عربي مقروء ومواءمته مع خط لاتيني واتجاهين.",
      "بناء نظام ألوان بأدوار دلالية: رئيسي وسطح ونص ونجاح وخطر.",
      "حساب تباين (Contrast Ratio) وتحقيق WCAG AA نصًا وعناصر.",
      "تصميم وضع داكن (Dark Mode) بألوان مخصصة لا عكس آلي.",
    ],
    objectivesEn: [
      "Build a type scale with sizes, weights, and line heights.",
      "Choose a readable Arabic font paired with Latin, both directions.",
      "Build a color system with semantic roles: primary, surface, text, success, danger.",
      "Compute contrast ratios and meet WCAG AA for text and elements.",
      "Design dark mode with dedicated colors, not automatic inversion.",
    ],
    explanationAr: [
      "مقياس طباعي (Type Scale) أحجام متناسبة بنسبة ثابتة — كضرب 1.25 — تنتج مستويات متمايزة متناغمة: 12، 15، 19، 24، 30. نص أساسي لا يقل عن 15-16px على الهاتف، وارتفاع سطر (Line Height) 1.5-1.8 للنص العربي المتصل الحروف ونقاطه، وطول سطر 45-75 حرفًا؛ سطر أطول يضيع العين عند العودة لبداية التالي. وزن عريض للعناوين لا للنص الطويل؛ عريض شامل صراخ متعب.",
      "العربية طباعة خاصة: حروف متصلة وتشكيل ونقاط تحتاج ارتفاع سطر أكبر وحجمًا أوضح من اللاتينية عند المقاس نفسه. خطوط عربية واجهات مجربة: IBM Plex Sans Arabic وCairo وTajawal وRubik Arabic. واءم خطًا لاتينيًا قريب الروح للأرقام والمصطلحات الإنجليزية، واختبر أرقامًا عربية ومشرقية واتجاه خلط نصوص ثنائية الاتجاه (BiDi) حتى لا تنقلب الجمل المختلطة.",
      "نظام ألوان بأدوار دلالية (Semantic Roles) لا أسماء لونية: رئيسي (Primary) للإجراء، سطح (Surface) للخلفيات، على السطح (On-Surface) للنص، نجاح وتحذير وخطر ومعلومة لحالات، وحدود ومعطل. كل دور درجات للحالات: افتراضي وتمرير وضغط ومعطل وتركيز. دلالية الأدوار تسمح بوضع داكن وسمات دون إعادة تلوين كل شاشة؛ لون مسمى «أزرق» لا يقول أين يستخدم.",
      "تباين WCAG AA: نص عادي 4.5:1 على الأقل، نص كبير 3:1، عناصر واجهة وحدود مهمة 3:1. رمادي فاتح أنيق على أبيض أشهر فشل مقروئية. الوضع الداكن ليس عكسًا: خلفيات رمادية داكنة لا سوداء صافية، ألوان مشبعة أقل حدة، ظلال أخف وحدود أوضح، وتباين يعاد حسابه. صمم الوضعين معًا من نظام الأدوار نفسه.",
    ],
    explanationEn: [
      "A type scale uses sizes in fixed ratio—multiplying by 1.25—producing distinct harmonious levels: 12, 15, 19, 24, 30. Body text at least 15-16px on phones, line height 1.5-1.8 for connected Arabic letters and dots, line length 45-75 characters; longer lines lose the eye returning to the next line start. Bold for headings, not long text; universal bold is tiring shouting.",
      "Arabic typography is special: connected letters, diacritics, and dots need larger line height and clearer size than Latin at the same measure. Proven Arabic UI fonts: IBM Plex Sans Arabic, Cairo, Tajawal, Rubik Arabic. Pair a kindred Latin font for numerals and English terms, and test Arabic/Eastern numerals and bidirectional text mixing so mixed sentences do not flip.",
      "A color system uses semantic roles, not color names: primary for action, surface for backgrounds, on-surface for text, success/warning/danger/info for states, borders and disabled. Each role has state shades: default, hover, pressed, disabled, focus. Semantic roles enable dark mode and themes without recoloring every screen; a color named 'blue' says nothing about where it is used.",
      "WCAG AA contrast: normal text at least 4.5:1, large text 3:1, UI elements and important borders 3:1. Elegant light gray on white is the famous readability failure. Dark mode is not inversion: dark gray backgrounds, not pure black; less harsh saturated colors; lighter shadows, clearer borders; contrast recomputed. Design both modes together from the same role system.",
    ],
    sections: [
      {
        title: {
          ar: "مقياس طباعي عربي مقروء",
          en: "A readable Arabic type scale",
        },
        paragraphs: {
          ar: [
            "ابنِ مقياسًا بنسبة 1.25 من أساس 16: تسمية 12، جسم 16، عنوان فرعي 20، عنوان 25، عرض 31. ارتفاع سطر عربي 1.7 للجسم و1.3 للعناوين الكبيرة. تباعد حروف (Letter Spacing) صفر للعربية؛ تباعد يفكك اتصال الحروف ويدمر الكلمة، بخلاف لاتينية عناوين كبيرة قد تستفيد. أرقام جدولية (Tabular Numbers) لأسعار وجداول تصطف عموديًا.",
            "اختبر مقروئية بنص عربي حقيقي طويل على هاتف متوسط في إضاءة شمس: إن أجهدت العين فالحجم أو التباين أو ارتفاع السطر ناقص. خط جميل في عرض تقديمي قد يفشل في جدول بيانات كثيف؛ اختر لسياق الاستخدام لا لذوق العرض.",
          ],
          en: [
            "Build a 1.25-ratio scale from base 16: caption 12, body 16, subheading 20, heading 25, display 31. Arabic line height 1.7 for body, 1.3 for large headings. Letter spacing zero for Arabic; spacing disconnects letters and destroys words, unlike Latin large headings that may benefit. Tabular numbers for prices and tables aligning vertically.",
            "Test readability with long real Arabic text on a mid-range phone in sunlight: if eyes strain, size, contrast, or line height is lacking. A font beautiful in a presentation may fail in dense data tables; choose for usage context, not showcase taste.",
          ],
        },
        code: {
          language: "css",
          snippet:
            "/* Arabic-first type scale (1.25 ratio) */\n:root{ --font-ar:'IBM Plex Sans Arabic',sans-serif; }\n.display{font-size:31px;line-height:1.3;font-weight:700}\n.heading{font-size:25px;line-height:1.35;font-weight:700}\n.body{font-size:16px;line-height:1.75;font-weight:400}\n.caption{font-size:12.5px;line-height:1.6;color:#4b5563}\n.price{font-variant-numeric:tabular-nums}",
          explanation: {
            ar: "مقياس عربي بارتفاع سطر سخي وأرقام جدولية.",
            en: "An Arabic scale with generous line height and tabular numerals.",
          },
          expectedOutput:
            ".body{font-size:16px;line-height:1.75;font-weight:400}",
        },
        table: {
          title: {
            ar: "قرار: حدود تباين WCAG AA",
            en: "Decision: WCAG AA contrast thresholds",
          },
          headers: {
            ar: ["العنصر", "الحد الأدنى", "ملاحظة"],
            en: ["Element", "Minimum", "Note"],
          },
          rows: [
            {
              cellsAr: ["نص عادي", "4.5:1", "جسم وتسميات وروابط"],
              cellsEn: ["Normal text", "4.5:1", "Body, labels, links"],
            },
            {
              cellsAr: ["نص كبير", "3:1", "18pt أو 14pt عريض فأكثر"],
              cellsEn: ["Large text", "3:1", "18pt, or 14pt bold and up"],
            },
            {
              cellsAr: ["عناصر واجهة", "3:1", "حدود حقول وأيقونات مهمة"],
              cellsEn: ["UI elements", "3:1", "Input borders, important icons"],
            },
            {
              cellsAr: ["نص معطل", "مستثنى رسميًا", "لكن اجعله مقروءًا عمليًا"],
              cellsEn: [
                "Disabled text",
                "Officially exempt",
                "Still keep it practically readable",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تباعد حروف يكسر العربية",
            en: "Warning: letter spacing breaks Arabic",
          },
          body: {
            ar: "لا تطبق letter-spacing على نص عربي؛ يفكك اتصال الحروف ويشوه الكلمات.",
            en: "Never apply letter-spacing to Arabic text; it disconnects letters and deforms words.",
          },
        },
      },
      {
        title: {
          ar: "ألوان بأدوار دلالية وحالات",
          en: "Colors with semantic roles and states",
        },
        paragraphs: {
          ar: [
            "عرّف متغيرات أدوار: --primary و--on-primary و--surface و--on-surface و--success و--danger و--border و--disabled. كل شاشة تستخدم أدوارًا لا قيمًا لونية مباشرة؛ تغيير سمة أو وضع داكن يبدل قيم المتغيرات فقط. وثق لكل دور استعماله المسموح والممنوع: خطر للحذف والأخطاء فقط، لا زخرفة.",
            "لون وحده لا يحمل معنى: نجاح أخضر وخطر أحمر يرافقان أيقونة ونصًا، لأن عمى ألوان أحمر-أخضر شائع. حالة معطلة باهتة لكن مقروءة، وتركيز (Focus) بحلقة واضحة لا لون خفيف يختفي. نظام حالات كامل يمنع ارتجال كل شاشة درجاتها.",
          ],
          en: [
            "Define role variables: --primary, --on-primary, --surface, --on-surface, --success, --danger, --border, --disabled. Every screen uses roles, not direct color values; theme or dark-mode change swaps variable values only. Document each role's allowed and forbidden use: danger for deletion and errors only, not decoration.",
            "Color alone never carries meaning: green success and red danger accompany icon and text, because red-green color blindness is common. Disabled states are faded yet readable; focus has a clear ring, not a faint vanishing tint. A complete state system prevents each screen improvising its shades.",
          ],
        },
        code: {
          language: "css",
          snippet:
            ":root{\n  --primary:#0b6e4f; --on-primary:#ffffff;\n  --surface:#ffffff; --on-surface:#17202a;\n  --success:#137333; --danger:#b3261e;\n  --border:#c9d1d9;  --disabled:#9aa3ad;\n}\n[data-theme='dark']{\n  --primary:#4cc38a; --on-primary:#06281a;\n  --surface:#161b22; --on-surface:#e6edf3;\n  --border:#30363d;\n}",
          explanation: {
            ar: "أدوار دلالية تبدل قيمها بين فاتح وداكن.",
            en: "Semantic roles swapping values between light and dark.",
          },
          expectedOutput: "  --primary:#0b6e4f; --on-primary:#ffffff;",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الدور لا اللون",
            en: "Tip: name the role, not the color",
          },
          body: {
            ar: "«primary» يقول أين يستخدم؛ «green-600» لا يقول شيئًا عند تغيير سمة.",
            en: "'primary' says where it is used; 'green-600' says nothing when themes change.",
          },
        },
      },
      {
        title: {
          ar: "تباين ووضع داكن محسوبان",
          en: "Computed contrast and dark mode",
        },
        paragraphs: {
          ar: [
            "احسب تباين كل زوج نص وخلفية بأداة، ولا تثق بعينك على شاشة مكتب مضيئة. نص رمادي #777 على أبيض تباينه قرب 4.5 حديًا؛ أفتح منه يفشل AA. نص فوق صورة يحتاج طبقة تعتيم أو ظلًا محسوبًا؛ صورة تتغير فتباينها يتغير. حدود حقول إدخال مهمة 3:1 حتى ترى في شمس.",
            "وضع داكن ناجح: خلفية #121212 لا أسود صافي يهتز مع نص أبيض، أسطح مرتفعة أفتح تدريجيًا بدل ظلال، ألوان رئيسية أقل تشبعًا حتى لا تتوهج، وتباين معاد حسابه لكل دور. اختبر صورًا وأيقونات في الداكن؛ شعار داكن على داكن يختفي بصمت.",
          ],
          en: [
            "Compute contrast for every text/background pair with a tool; do not trust your eye on a bright office screen. Gray #777 on white is near 4.5 borderline; lighter fails AA. Text over images needs a dimming layer or computed shadow; images change, so contrast changes. Important input borders need 3:1 to be seen in sunlight.",
            "Successful dark mode: #121212 background, not pure black vibrating against white text; elevated surfaces progressively lighter instead of shadows; primary colors less saturated so they do not glow; contrast recomputed per role. Test images and icons in dark; a dark logo on dark disappears silently.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# WCAG contrast ratio between two hex colors\ndef lum(hexc):\n    rgb=[int(hexc[i:i+2],16)/255 for i in (1,3,5)]\n    rgb=[c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4 for c in rgb]\n    return 0.2126*rgb[0]+0.7152*rgb[1]+0.0722*rgb[2]\ndef ratio(a,b):\n    la,lb=sorted([lum(a),lum(b)],reverse=True)\n    return (la+0.05)/(lb+0.05)\nprint('gray #777 on white:', round(ratio('#777777','#ffffff'),2))\nprint('body #17202a on white:', round(ratio('#17202a','#ffffff'),2))",
          explanation: {
            ar: "حساب تباين WCAG برمجيًا لأزواج نص وخلفية.",
            en: "Computing WCAG contrast programmatically for text/background pairs.",
          },
          expectedOutput: "gray #777 on white: 4.48\nbody #17202a on white: 16.45",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أناقة رمادية فاتحة أشهر فشل مقروئية",
            en: "Note: elegant light gray is the famous readability failure",
          },
          body: {
            ar: "احسب تباينًا ولا تثق بانطباع شاشة مضيئة في مكتب.",
            en: "Compute contrast; do not trust a bright office screen impression.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تباعد حروف على عربية",
          en: "Mistake: letter spacing on Arabic",
        },
        body: {
          ar: "يفكك اتصال الحروف ويشوه الكلمات؛ تباعد صفر للعربية دائمًا.",
          en: "Disconnects letters and deforms words; Arabic spacing is always zero.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معنى باللون وحده",
          en: "Mistake: meaning by color alone",
        },
        body: {
          ar: "أحمر وأخضر وحدهما يختفيان لعمى ألوان شائع؛ أضف أيقونة ونصًا.",
          en: "Red and green alone vanish for common color blindness; add icon and text.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وضع داكن بعكس آلي",
          en: "Mistake: dark mode by automatic inversion",
        },
        body: {
          ar: "أسود صافي وألوان متوهجة وظلال ميتة؛ صمم أدوارًا داكنة مخصصة.",
          en: "Pure black, glowing colors, dead shadows; design dedicated dark roles.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مقياس طباعي ثنائي اللغة",
          en: "Exercise: a bilingual type scale",
        },
        prompt: {
          ar: "ابنِ مقياسًا من خمسة مستويات بخط عربي ولاتيني متوائمين، واختبره بنص حقيقي طويل على عرض هاتف.",
          en: "Build a five-level scale with paired Arabic and Latin fonts, testing it with long real text at phone width.",
        },
        requirements: {
          ar: [
            "أحجام وارتفاعات سطر موثقة لكل مستوى.",
            "طول سطر بين 45 و75 حرفًا.",
          ],
          en: [
            "Documented sizes and line heights per level.",
            "Line length between 45 and 75 characters.",
          ],
        },
        hint: {
          ar: "ابدأ بأساس 16 ونسبة 1.25.",
          en: "Start with base 16 and ratio 1.25.",
        },
        solution: {
          language: "css",
          code: ".display{font-size:31px;line-height:1.3;font-weight:700}\n.heading{font-size:25px;line-height:1.35;font-weight:700}\n.sub{font-size:20px;line-height:1.45;font-weight:600}\n.body{font-size:16px;line-height:1.75}\n.caption{font-size:12.5px;line-height:1.6}",
          explanation: {
            ar: "مقياس متناسب بارتفاع عربي سخي.",
            en: "A proportional scale with generous Arabic line height.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نظام ألوان بأدوار وتباين",
          en: "Exercise: a role color system with contrast",
        },
        prompt: {
          ar: "عرّف ثمانية أدوار لونية فاتحة وداكنة واحسب تباين أزواج النص والخلفية ووثق نجاح AA.",
          en: "Define eight color roles in light and dark, compute text/background contrast pairs, and document AA passes.",
        },
        requirements: {
          ar: ["أدوار دلالية لا أسماء ألوان.", "كل زوج نص 4.5:1 على الأقل."],
          en: [
            "Semantic roles, not color names.",
            "Every text pair at least 4.5:1.",
          ],
        },
        hint: {
          ar: "ابدأ برئيسي وسطح ونص ونجاح وخطر وحدود.",
          en: "Start with primary, surface, text, success, danger, border.",
        },
        solution: {
          language: "text",
          code: "Light: on-surface #17202a / surface #fff = 16.4 ✓\nLight: on-primary #fff / primary #0b6e4f = 6.1 ✓\nDark:  on-surface #e6edf3 / surface #161b22 = 13.9 ✓\nDark:  on-primary #06281a / primary #4cc38a = 7.8 ✓",
          explanation: {
            ar: "أدوار محسوبة التباين في الوضعين معًا.",
            en: "Roles with computed contrast in both modes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مقياس طباعي متناسب، جسم 16 وارتفاع عربي 1.7 وطول سطر مضبوط.",
      "عربية بلا تباعد حروف، وخط واجهة مجرب موائم للاتينية.",
      "ألوان بأدوار دلالية وحالات، لا أسماء لونية مبعثرة.",
      "تباين AA محسوب: نص 4.5 وكبير وعناصر 3.",
      "وضع داكن مصمم بأدوار مخصصة لا عكس آلي، ومعنى لا باللون وحده.",
    ],
    takeawaysEn: [
      "Proportional type scale, body 16, Arabic line height 1.7, controlled line length.",
      "Arabic with zero letter spacing; proven UI font paired with Latin.",
      "Colors by semantic roles and states, not scattered color names.",
      "Computed AA contrast: text 4.5, large and elements 3.",
      "Dark mode designed with dedicated roles, not inversion; meaning never by color alone.",
    ],
    glossary: [
      {
        term: "الطباعة (Typography)",
        definition: {
          ar: "فن اختيار خطوط وأحجام ومسافات نص مقروء.",
          en: "Art of choosing fonts, sizes, spacing for readable text.",
        },
      },
      {
        term: "المقياس الطباعي (Type Scale)",
        definition: {
          ar: "أحجام خط متناسبة بنسبة ثابتة لمستويات نص.",
          en: "Font sizes in fixed ratio for text levels.",
        },
      },
      {
        term: "الدور الدلالي (Semantic Role)",
        definition: {
          ar: "اسم لون بوظيفته: رئيسي وسطح وخطر.",
          en: "A color named by function: primary, surface, danger.",
        },
      },
      {
        term: "نسبة التباين (Contrast Ratio)",
        definition: {
          ar: "فرق إضاءة نص وخلفية مقاسًا من 1 إلى 21.",
          en: "Measured luminance difference of text and background, 1 to 21.",
        },
      },
      {
        term: "الوضع الداكن (Dark Mode)",
        definition: {
          ar: "سمة خلفيات داكنة بأدوار ألوان مخصصة وتباين محسوب.",
          en: "Dark-background theme with dedicated color roles and computed contrast.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: ":root{\n  --primary:#0b6e4f; --on-primary:#ffffff;\n  --surface:#ffffff; --on-surface:#17202a;\n  --success:#137333; --danger:#b3261e;\n  --border:#c9d1d9;  --disabled:#9aa3ad;\n}\n[data-theme='dark']{\n  --primary:#4cc38a; --on-primary:#06281a;\n  --surface:#161b22; --on-surface:#e6edf3;\n  --border:#30363d;\n}",
    quiz: [
      {
        questionAr: "نص رمادي #999 على أبيض تباينه قرب 2.8. الحكم؟",
        questionEn: "Gray #999 text on white, contrast near 2.8. Verdict?",
        optionsAr: [
          "يفشل WCAG AA للنص العادي 4.5 ويجب تعتيمه",
          "أنيق فيمر",
          "يكفي لأنه رمادي",
          "التباين لا يهم على هواتف حديثة",
        ],
        optionsEn: [
          "Fails WCAG AA normal text 4.5 and must darken",
          "Elegant, so it passes",
          "Sufficient because it is gray",
          "Contrast does not matter on modern phones",
        ],
        answer: 0,
        explanationAr: "حد النص العادي 4.5:1 محسوبًا لا انطباعًا.",
        explanationEn:
          "Normal-text threshold is 4.5:1 computed, not impression.",
      },
      {
        questionAr: "مصمم يطبق letter-spacing واسعًا على عنوان عربي. النتيجة؟",
        questionEn:
          "A designer applies wide letter-spacing to an Arabic heading. Result?",
        optionsAr: [
          "مقروئية أفضل دائمًا",
          "تفكك اتصال الحروف وتشوه الكلمات",
          "لا أثر",
          "ترجمة تلقائية",
        ],
        optionsEn: [
          "Always better readability",
          "Disconnected letters and deformed words",
          "No effect",
          "Automatic translation",
        ],
        answer: 1,
        explanationAr: "العربية متصلة الحروف؛ تباعدها صفر دائمًا.",
        explanationEn: "Arabic letters connect; its spacing is always zero.",
      },
      {
        questionAr: "لماذا أسماء أدوار دلالية بدل أسماء ألوان؟",
        questionEn: "Why semantic role names instead of color names?",
        optionsAr: [
          "أسماء أجمل فقط",
          "ألوان أكثر",
          "تقول أين يستخدم اللون وتسمح بسمات ووضع داكن بتبديل قيم",
          "لا فرق عملي",
        ],
        optionsEn: [
          "Prettier names only",
          "More colors",
          "They say where color is used and enable themes/dark mode by swapping values",
          "No practical difference",
        ],
        answer: 2,
        explanationAr: "الدور وظيفة؛ اللون قيمة قابلة للتبديل.",
        explanationEn: "Role is function; color is a swappable value.",
      },
      {
        questionAr: "نجاح أخضر وخطر أحمر بلا أيقونة أو نص. الخطر؟",
        questionEn:
          "Green success and red danger with no icon or text. The risk?",
        optionsAr: [
          "الألوان باهتة",
          "النص يبطئ الواجهة",
          "لا خطر",
          "عمى ألوان أحمر-أخضر شائع يمحو المعنى",
        ],
        optionsEn: [
          "Colors are dull",
          "Text slows the interface",
          "No risk",
          "Common red-green color blindness erases meaning",
        ],
        answer: 3,
        explanationAr: "معنى لا يحمل باللون وحده أبدًا.",
        explanationEn: "Meaning is never carried by color alone.",
      },
    ],
  },
  {
    slug: "layout-grid-spacing-responsive",
    titleAr:
      "التخطيط (Layout) والشبكات (Grids) والمسافات والتصميم المتجاوب (Responsive)",
    titleEn: "Layout, grids, spacing, and responsive design",
    summaryAr:
      "هيكل يصمد على كل شاشة: شبكة أعمدة (Column Grid) وهوامش ومزاريب، نظام مسافات (Spacing System) بمضاعفات 4 أو 8، نقاط تحول (Breakpoints) عند كسر المحتوى لا عند أجهزة مشهورة، وتخطيطات مرنة بسلوك محدد لكل عنصر بين هاتف ولوحي ومكتبي واتجاهين.",
    summaryEn:
      "Structure surviving every screen: column grids, margins and gutters; a spacing system in multiples of 4 or 8; breakpoints where content breaks, not at famous devices; flexible layouts with defined behavior per element across phone, tablet, desktop, and both directions.",
    duration: "75 دقيقة",
    source:
      "https://m3.material.io/foundations/layout/understanding-layout/overview",
    prerequisitesAr: [
      "الدروس السابقة: تسلسل بصري وطباعة وألوان بأدوار.",
      "شاشة مصممة لمقاس واحد جاهزة للتعميم.",
    ],
    prerequisitesEn: [
      "Previous lessons: visual hierarchy, typography, role colors.",
      "A screen designed at one size ready to generalize.",
    ],
    objectivesAr: [
      "بناء شبكة أعمدة (Grid) بهوامش ومزاريب وعرض محتوى أقصى.",
      "تطبيق نظام مسافات (Spacing) بمضاعفات ثابتة عبر المنتج.",
      "اختيار نقاط تحول (Breakpoints) عند كسر محتوى فعلي.",
      "تحديد سلوك كل عنصر متجاوب: تمدد والتفاف وإخفاء وإعادة ترتيب.",
      "تصميم RTL وLTR بخصائص منطقية (Logical Properties) لا فيزيائية.",
    ],
    objectivesEn: [
      "Build a column grid with margins, gutters, and max content width.",
      "Apply a spacing system in fixed multiples across the product.",
      "Choose breakpoints where content actually breaks.",
      "Define each element's responsive behavior: stretch, wrap, hide, reorder.",
      "Design RTL and LTR with logical properties, not physical ones.",
    ],
    explanationAr: [
      "الشبكة (Grid) أعمدة ومزاريب (Gutters) بينها وهوامش (Margins) حولها: هاتف 4 أعمدة بهامش 16، لوحي 8، مكتبي 12 بهامش أوسع وعرض محتوى أقصى قرب 1200 حتى لا تتمدد أسطر القراءة بلا حد. عناصر تصطف على أعمدة أو تمتد عبرها؛ خروج عن الشبكة قرار مقصود نادر لا ارتجال متكرر. شبكة ثابتة تجعل شاشات فريق كامل تبدو منتجًا واحدًا.",
      "نظام مسافات (Spacing System) بمضاعفات 4: 4، 8، 12، 16، 24، 32، 48، 64. كل حشوة وهامش وفجوة من السلم؛ مسافات عشوائية 13 و27 تصنع ضجيجًا بصريًا لا يسميه المستخدم لكن يشعر به. مسافة داخل مجموعة أصغر من بين مجموعات دائمًا تطبيقًا لغشتالت القرب. وثق السلم رموزًا (Tokens) يستخدمها تصميم وكود معًا.",
      "نقاط التحول (Breakpoints) عند كسر المحتوى لا عند مقاسات أجهزة مشهورة: ضيّق الشاشة حتى يضيق سطر أو تتصادم عناصر أو يصغر هدف لمس، هناك نقطة تحول. أنماط متجاوبة: أعمدة تنهار لعمود واحد، تنقل جانبي يصير سفليًا أو قائمة، جدول يصير بطاقات، صورة تقص بذكاء. كل عنصر سلوكه معلن: يتمدد، يلتف، يختفي، يعاد ترتيبه بأولوية مهمة.",
      "اتجاهان من تصميم واحد بخصائص منطقية (Logical Properties): بداية ونهاية (Inline-Start/End) بدل يمين ويسار، فينعكس التخطيط تلقائيًا بين عربية وإنجليزية. أيقونات اتجاهية تنعكس — سهم رجوع وتقدم — وشعارات وصور ووسائط تشغيل لا تنعكس. اختبر أطول نصوص عربية وإنجليزية في أضيق عرض؛ تجاوب يختبر بمحتوى حقيقي متطرف لا مثالي.",
    ],
    explanationEn: [
      "A grid is columns, gutters between them, and margins around: phone 4 columns with 16 margin, tablet 8, desktop 12 with wider margins and max content width near 1200 so reading lines do not stretch unbounded. Elements align to columns or span them; leaving the grid is a rare deliberate decision, not repeated improvisation. A fixed grid makes a whole team's screens look like one product.",
      "A spacing system in multiples of 4: 4, 8, 12, 16, 24, 32, 48, 64. Every padding, margin, and gap from the scale; random 13 and 27 spacings create visual noise users cannot name but feel. Space inside a group is always smaller than between groups, applying Gestalt proximity. Document the scale as tokens design and code share.",
      "Breakpoints occur where content breaks, not at famous device sizes: narrow the screen until a line cramps, elements collide, or a touch target shrinks; there is a breakpoint. Responsive patterns: columns collapse to one, side navigation becomes bottom or menu, tables become cards, images crop smartly. Each element's behavior is declared: stretch, wrap, hide, reorder by task priority.",
      "Two directions from one design via logical properties: inline-start/end instead of right/left, so layout mirrors automatically between Arabic and English. Directional icons mirror—back and forward arrows—while logos, images, and media playback do not. Test longest Arabic and English text at narrowest width; responsiveness is tested with extreme real content, not ideal.",
    ],
    sections: [
      {
        title: {
          ar: "شبكة ومسافات: سلم واحد لكل شيء",
          en: "Grid and spacing: one scale for everything",
        },
        paragraphs: {
          ar: [
            "عرّف رموز مسافة: space-1=4 حتى space-16=64، واستخدمها حشوة وفجوة وهامشًا. بطاقة بحشوة 16 وفجوة عناصر 8 ومسافة بين بطاقات 16 وبين أقسام 40: إيقاع بصري منتظم يشعر به المستخدم نظامًا. انحراف واحد مقصود يبرز؛ انحرافات عشوائية كثيرة فوضى.",
            "عرض محتوى أقصى يحمي مقروئية: نص بلا حد على شاشة عريضة أسطر 150 حرفًا ترهق العودة. حاوية 1200 للمحتوى العام و720 للنص الطويل. هوامش جانبية تنمو مع الشاشة بدل تمدد المحتوى؛ فراغ جانبي مقصود لا ضائع.",
          ],
          en: [
            "Define spacing tokens: space-1=4 through space-16=64; use them for padding, gaps, margins. A card with 16 padding, 8 element gaps, 16 between cards, 40 between sections: regular visual rhythm users feel as order. One deliberate deviation highlights; many random deviations are chaos.",
            "Max content width protects readability: unbounded text on wide screens makes 150-character lines exhausting to return from. Container 1200 for general content, 720 for long text. Side margins grow with screen instead of content stretching; side emptiness is intentional, not wasted.",
          ],
        },
        code: {
          language: "css",
          snippet:
            ":root{ --s1:4px; --s2:8px; --s3:12px; --s4:16px;\n       --s6:24px; --s8:32px; --s12:48px; }\n.container{ max-width:1200px; margin-inline:auto;\n            padding-inline:var(--s4); }\n.card{ padding:var(--s4); margin-bottom:var(--s4); }\n.prose{ max-width:720px; }",
          explanation: {
            ar: "رموز مسافة وحاوية بعرض أقصى وخصائص منطقية.",
            en: "Spacing tokens, max-width container, logical properties.",
          },
          expectedOutput: ".container{ max-width:1200px; margin-inline:auto;",
        },
        table: {
          title: {
            ar: "قرار: سلوك عنصر عند ضيق الشاشة",
            en: "Decision: element behavior when screen narrows",
          },
          headers: {
            ar: ["العنصر", "سلوك متجاوب", "مثال"],
            en: ["Element", "Responsive behavior", "Example"],
          },
          rows: [
            {
              cellsAr: ["أعمدة بطاقات", "تنهار تدريجيًا", "3 ثم 2 ثم عمود واحد"],
              cellsEn: [
                "Card columns",
                "Collapse gradually",
                "3 then 2 then one column",
              ],
            },
            {
              cellsAr: [
                "تنقل جانبي",
                "يتحول سفليًا أو قائمة",
                "شريط سفلي على هاتف",
              ],
              cellsEn: [
                "Side navigation",
                "Becomes bottom or menu",
                "Bottom bar on phone",
              ],
            },
            {
              cellsAr: [
                "جدول عريض",
                "بطاقات أو تمرير مثبت",
                "بطاقة لكل صف بعناوين",
              ],
              cellsEn: [
                "Wide table",
                "Cards or pinned scroll",
                "Card per row with labels",
              ],
            },
            {
              cellsAr: ["عنصر ثانوي", "يخفى مع بديل وصول", "تفاصيل عند النقر"],
              cellsEn: [
                "Secondary element",
                "Hides with access alternative",
                "Details on tap",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مسافة من السلم أو لا مسافة",
            en: "Tip: spacing from the scale or no spacing",
          },
          body: {
            ar: "كل قيمة خارج مضاعفات 4 تحتاج تبريرًا مكتوبًا وإلا عدّلها.",
            en: "Every value outside multiples of 4 needs written justification or adjustment.",
          },
        },
      },
      {
        title: {
          ar: "نقاط تحول عند كسر المحتوى",
          en: "Breakpoints where content breaks",
        },
        paragraphs: {
          ar: [
            "ابدأ بأضيق عرض واقعي 320-360 ورتب عمودًا واحدًا بأولوية مهمة، ثم وسّع: عند 600 تقريبًا عمودان لبطاقات، عند 900 تنقل جانبي وثلاثة أعمدة، عند 1200 عرض أقصى يستقر. أرقام تقريبية يضبطها محتواك؛ نقطة تحول لأن «هذا مقاس آيفون» تخنق عند جهاز جديد. المحتوى يقود، الجهاز يتبع.",
            "جداول عريضة على هاتف: بطاقات مكدسة بعناوين حقول، أو تمرير أفقي مع عمود أول مثبت ومؤشر تمرير واضح. إخفاء أعمدة ثانوية مع إتاحة تفاصيل عند النقر. لا تصغر خط جدول حتى يستحيل؛ حوّل بنيته. وهدف لمس لا يقل عن 44px في أي عرض.",
          ],
          en: [
            "Start at narrowest realistic width 320-360, single column by task priority, then widen: around 600 two card columns, around 900 side navigation and three columns, at 1200 max width settles. Approximate numbers your content tunes; a breakpoint because 'this is an iPhone size' chokes on a new device. Content leads, device follows.",
            "Wide tables on phones: stacked cards with field labels, or horizontal scroll with pinned first column and clear scroll indicator. Hide secondary columns with details on tap. Never shrink table font to impossibility; transform its structure. Touch targets never below 44px at any width.",
          ],
        },
        code: {
          language: "css",
          snippet:
            ".cards{ display:grid; gap:16px;\n        grid-template-columns:1fr; }\n@media (min-width:600px){\n  .cards{ grid-template-columns:1fr 1fr; } }\n@media (min-width:900px){\n  .cards{ grid-template-columns:repeat(3,1fr); }\n  .layout{ display:grid; grid-template-columns:240px 1fr; } }",
          explanation: {
            ar: "أعمدة تتكاثر عند كسر محتوى لا مقاس جهاز.",
            en: "Columns multiplying at content breaks, not device sizes.",
          },
          expectedOutput: "@media (min-width:600px){",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المحتوى يقود نقطة التحول",
            en: "Note: content leads the breakpoint",
          },
          body: {
            ar: "ضيّق حتى ينكسر شيء، هناك ضع نقطة التحول وأصلح الكسر.",
            en: "Narrow until something breaks; there place the breakpoint and fix the break.",
          },
        },
      },
      {
        title: {
          ar: "اتجاهان بخصائص منطقية",
          en: "Two directions with logical properties",
        },
        paragraphs: {
          ar: [
            "استخدم margin-inline-start وpadding-inline-end وinset-inline-start بدل left وright، وtext-align:start بدل left. تخطيط واحد ينعكس بين RTL وLTR بلا نسختين تتباعدان. أيقونة رجوع تشير لبداية القراءة فتنعكس؛ شعار وصورة منتج وزر تشغيل وسائط لا تنعكس لأن معناها فيزيائي.",
            "أرقام وهواتف وروابط داخل نص عربي اتجاهها يسار ليمين داخل سياق يمين ليسار؛ اختبر خلطًا حقيقيًا: «اتصل على 0100 123 4567 قبل 5 مساءً». علامات ترقيم وأقواس حول إنجليزية داخل عربية مواضعها تخدع؛ اختبر بمحتوى واقعي لا جمل نظيفة.",
          ],
          en: [
            "Use margin-inline-start, padding-inline-end, inset-inline-start instead of left/right, and text-align:start instead of left. One layout mirrors between RTL and LTR without two diverging copies. Back icons point to reading start and mirror; logos, product images, and media play buttons do not mirror because their meaning is physical.",
            "Numbers, phones, and links inside Arabic text run left-to-right within a right-to-left context; test real mixing: 'Call 0100 123 4567 before 5 PM' in Arabic. Punctuation and parentheses around English inside Arabic deceive in placement; test with realistic content, not clean sentences.",
          ],
        },
        code: {
          language: "css",
          snippet:
            ".row{ display:flex; gap:12px; }\n.avatar{ margin-inline-end:4px; }\n.badge{ inset-inline-end:8px; position:absolute; }\n.title{ text-align:start; }\n/* One layout mirrors RTL/LTR automatically.\n   Mirror: back/forward arrows.\n   Never mirror: logos, photos, play buttons. */",
          explanation: {
            ar: "خصائص منطقية تنعكس تلقائيًا بين الاتجاهين.",
            en: "Logical properties mirroring automatically between directions.",
          },
          expectedOutput: ".avatar{ margin-inline-end:4px; }",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعكس شعارات وصورًا وأزرار تشغيل",
            en: "Warning: never mirror logos, photos, play buttons",
          },
          body: {
            ar: "انعكاسها خطأ بصري فاضح؛ الاتجاهية فقط لأسهم تنقل وتقدم.",
            en: "Mirroring them is a glaring visual error; only navigation/progress arrows are directional.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقاط تحول بأسماء أجهزة",
          en: "Mistake: breakpoints named after devices",
        },
        body: {
          ar: "أجهزة تتغير ومحتوى يبقى؛ ضع نقطة عند كسر محتوى فعلي.",
          en: "Devices change, content remains; place points at actual content breaks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسافات عشوائية",
          en: "Mistake: random spacing",
        },
        body: {
          ar: "13 و27 و19 ضجيج بصري؛ سلم مضاعفات 4 لكل مسافة.",
          en: "13, 27, 19 are visual noise; a multiples-of-4 scale for every space.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: يمين ويسار فيزيائيان",
          en: "Mistake: physical right and left",
        },
        body: {
          ar: "نسختا تخطيط تتباعدان؛ خصائص منطقية تنعكس تلقائيًا.",
          en: "Two layouts diverge; logical properties mirror automatically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نظام مسافات وشبكة",
          en: "Exercise: spacing system and grid",
        },
        prompt: {
          ar: "عرّف سلم مسافات وشبكة لثلاثة عروض وطبقهما على شاشة قائمة بإصلاح كل مسافة خارج السلم.",
          en: "Define a spacing scale and grid for three widths and apply them to an existing screen, fixing every off-scale space.",
        },
        requirements: {
          ar: ["رموز مسافة موثقة بمضاعفات 4.", "هوامش وأعمدة لكل عرض."],
          en: [
            "Documented spacing tokens in multiples of 4.",
            "Margins and columns per width.",
          ],
        },
        hint: {
          ar: "قِس مسافات شاشتك الحالية واكتشف عشوائيتها.",
          en: "Measure your current screen's spacings and discover their randomness.",
        },
        solution: {
          language: "css",
          code: "/* Grid: phone 4col/16 margin, tablet 8col/24,\n   desktop 12col/32, container max 1200 */\n.section{padding-block:48px}\n.card{padding:16px;gap:8px}\n.stack>*+*{margin-top:16px}",
          explanation: {
            ar: "إيقاع مسافات منتظم يشعر به المستخدم نظامًا.",
            en: "Regular spacing rhythm users feel as order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجاوب شاشة بثلاثة عروض",
          en: "Exercise: one screen responsive at three widths",
        },
        prompt: {
          ar: "صمم شاشة قائمة وبطاقات عند 360 و768 و1280 بسلوك معلن لكل عنصر واتجاهين عربي وإنجليزي.",
          en: "Design a list-and-cards screen at 360, 768, and 1280 with declared behavior per element, in Arabic and English directions.",
        },
        requirements: {
          ar: ["ثلاثة عروض موثقة بسلوك عناصر.", "فحص RTL وLTR بأطول نص واقعي."],
          en: [
            "Three widths documented with element behavior.",
            "RTL and LTR check with longest realistic text.",
          ],
        },
        hint: {
          ar: "ابدأ بالأضيق ثم وسّع عند كسر محتوى.",
          en: "Start narrowest, widen at content breaks.",
        },
        solution: {
          language: "text",
          code: "360: 1 col, bottom nav, cards stacked\n768: 2 col cards, top nav\n1280: 3 col, side nav, container 1200 centered\nRTL/LTR: logical props, arrows mirror, logo not",
          explanation: {
            ar: "سلوك معلن يمنع ارتجال كل عرض.",
            en: "Declared behavior prevents improvising each width.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شبكة أعمدة وهوامش وعرض أقصى هيكل كل شاشة.",
      "مسافات بمضاعفات 4 رموزًا مشتركة تصميمًا وكودًا.",
      "نقاط تحول عند كسر محتوى لا أسماء أجهزة.",
      "كل عنصر سلوك متجاوب معلن: تمدد والتفاف وإخفاء وترتيب.",
      "خصائص منطقية لاتجاهين، وأسهم تنعكس وشعارات لا.",
    ],
    takeawaysEn: [
      "Column grid, margins, max width: every screen's skeleton.",
      "Spacing in multiples of 4 as shared design/code tokens.",
      "Breakpoints at content breaks, not device names.",
      "Each element has declared responsive behavior: stretch, wrap, hide, reorder.",
      "Logical properties for both directions; arrows mirror, logos do not.",
    ],
    glossary: [
      {
        term: "الشبكة (Grid)",
        definition: {
          ar: "أعمدة ومزاريب وهوامش تنظم اصطفاف عناصر.",
          en: "Columns, gutters, margins organizing element alignment.",
        },
      },
      {
        term: "نظام المسافات (Spacing System)",
        definition: {
          ar: "سلم مسافات بمضاعفات ثابتة لكل حشوة وفجوة.",
          en: "Spacing scale in fixed multiples for all padding and gaps.",
        },
      },
      {
        term: "نقطة التحول (Breakpoint)",
        definition: {
          ar: "عرض شاشة يتغير عنده التخطيط لكسر محتوى.",
          en: "Screen width where layout changes due to content breaking.",
        },
      },
      {
        term: "التصميم المتجاوب (Responsive Design)",
        definition: {
          ar: "تخطيط يتكيف مع عروض شاشات وسياقات مختلفة.",
          en: "Layout adapting to different screen widths and contexts.",
        },
      },
      {
        term: "الخاصية المنطقية (Logical Property)",
        definition: {
          ar: "خاصية بداية ونهاية تنعكس مع اتجاه النص.",
          en: "Start/end property mirroring with text direction.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: ".cards{ display:grid; gap:16px;\n        grid-template-columns:1fr; }\n@media (min-width:600px){\n  .cards{ grid-template-columns:1fr 1fr; } }\n@media (min-width:900px){\n  .cards{ grid-template-columns:repeat(3,1fr); }\n  .layout{ display:grid; grid-template-columns:240px 1fr; } }",
    quiz: [
      {
        questionAr: "نقطة تحول عند 768 لأن «هذا مقاس لوحي مشهور». النقد؟",
        questionEn:
          "A breakpoint at 768 because 'that is a famous tablet size.' The critique?",
        optionsAr: [
          "768 رقم خاطئ دائمًا",
          "نقاط التحول عند كسر محتوى لا أسماء أجهزة تتغير",
          "لوحيات لا تستخدم",
          "نقاط تحول ممنوعة",
        ],
        optionsEn: [
          "768 is always wrong",
          "Breakpoints belong at content breaks, not changing device names",
          "Tablets are unused",
          "Breakpoints are banned",
        ],
        answer: 1,
        explanationAr: "المحتوى يقود؛ ضيّق حتى ينكسر شيء.",
        explanationEn: "Content leads; narrow until something breaks.",
      },
      {
        questionAr: "مسافات شاشة: 13 و27 و19 و31. المشكلة والحل؟",
        questionEn: "Screen spacings: 13, 27, 19, 31. Problem and solution?",
        optionsAr: [
          "أرقام فردية ممنوعة قانونًا",
          "مسافات كبيرة جدًا",
          "عشوائية ضجيجية؛ سلم مضاعفات 4 رموزًا موحدة",
          "لا مشكلة",
        ],
        optionsEn: [
          "Odd numbers are legally banned",
          "Spacings too large",
          "Random noise; a multiples-of-4 scale as unified tokens",
          "No problem",
        ],
        answer: 2,
        explanationAr: "إيقاع مسافات منتظم نظام يشعر به المستخدم.",
        explanationEn: "Regular spacing rhythm is order users feel.",
      },
      {
        questionAr: "جدول 9 أعمدة على هاتف 360. الحل الأفضل؟",
        questionEn: "A 9-column table on a 360 phone. Best solution?",
        optionsAr: [
          "خط 8px ليتناسب",
          "حذف الجدول",
          "إجبار وضع أفقي فقط",
          "بطاقات مكدسة بعناوين أو تمرير بعمود مثبت، لا تصغير خط",
        ],
        optionsEn: [
          "8px font to fit",
          "Delete the table",
          "Force landscape only",
          "Stacked labeled cards or pinned-column scroll, not font shrinking",
        ],
        answer: 3,
        explanationAr: "حوّل بنية الجدول لا تصغرها حتى الاستحالة.",
        explanationEn:
          "Transform table structure; do not shrink it to impossibility.",
      },
      {
        questionAr: "أي عنصر لا ينعكس بين RTL وLTR؟",
        questionEn: "Which element does not mirror between RTL and LTR?",
        optionsAr: [
          "شعار وصورة منتج وزر تشغيل وسائط",
          "سهم رجوع",
          "تنقل جانبي",
          "محاذاة نص بداية",
        ],
        optionsEn: [
          "Logo, product photo, media play button",
          "Back arrow",
          "Side navigation",
          "Start text alignment",
        ],
        answer: 0,
        explanationAr: "معناها فيزيائي؛ الاتجاهية لأسهم تنقل فقط.",
        explanationEn:
          "Their meaning is physical; directionality is for navigation arrows only.",
      },
    ],
  },
  {
    slug: "design-systems-components-figma",
    titleAr:
      "أنظمة التصميم (Design Systems) والمكونات في Figma: رموز ومتغيرات وحالات",
    titleEn: "Design systems and Figma components: tokens, variants, states",
    summaryAr:
      "اتساق على نطاق فريق: نظام تصميم (Design System) برموز (Design Tokens) ومكونات (Components) بمتغيرات (Variants) وحالات وخصائص، مكتبات Figma مشتركة، وتوثيق استعمال يمنع مئة زر مختلف في منتج واحد ويصل تصميمًا بكود.",
    summaryEn:
      "Consistency at team scale: a design system with tokens and components with variants, states, and properties; shared Figma libraries; usage documentation preventing a hundred different buttons in one product and connecting design to code.",
    duration: "80 دقيقة",
    source:
      "https://help.figma.com/hc/en-us/categories/360002051613-Design-systems",
    prerequisitesAr: [
      "الدروس السابقة: طباعة وألوان أدوار وشبكة ومسافات رموز.",
      "شاشات مصممة بمكونات متكررة جاهزة للتوحيد.",
    ],
    prerequisitesEn: [
      "Previous lessons: typography, role colors, grid, spacing tokens.",
      "Designed screens with repeated components ready to unify.",
    ],
    objectivesAr: [
      "تعريف رموز تصميم (Design Tokens) لونًا ومسافة وخطًا ونصف قطر.",
      "بناء مكون Figma بمتغيرات (Variants) نوع وحجم وحالة.",
      "استخدام تخطيط تلقائي (Auto Layout) لمكونات تتمدد بمحتواها.",
      "توثيق مكون: غرض واستعمال وحالات وممنوعات وإمكانية وصول.",
      "إدارة مكتبة مشتركة وإصدارات وتغييرات بلا كسر شاشات.",
    ],
    objectivesEn: [
      "Define design tokens for color, spacing, type, radius.",
      "Build a Figma component with type, size, and state variants.",
      "Use Auto Layout for components stretching with content.",
      "Document a component: purpose, usage, states, don'ts, accessibility.",
      "Manage a shared library, versions, and changes without breaking screens.",
    ],
    explanationAr: [
      "نظام التصميم ليس ملف ألوان بل منتج داخلي: رموز ومكونات وأنماط وتوثيق وحوكمة وإصدارات. رموز التصميم (Design Tokens) قرارات مسماة: color-primary وspace-4 وradius-card وfont-body، تستهلكها أدوات تصميم وكود من مصدر واحد؛ تغيير رمز ينتشر باتساق بدل مطاردة قيم مبعثرة. رموز دلالية بأدوار لا قيم خام كما تعلمت في الألوان.",
      "مكون (Component) عنصر قابل لإعادة استخدام بتعريف واحد ونسخ كثيرة: عدّل الأصل تتحدث النسخ. متغيرات (Variants) تجمع صور المكون: نوع رئيسي وثانوي وخطر، حجم صغير ومتوسط وكبير، حالة افتراضية وتمرير وضغط ومعطلة وتركيز. خصائص (Properties) نص وأيقونة وإظهار وإخفاء. زر بلا حالة معطلة وتركيز مكون ناقص سيُرتجل في كل شاشة.",
      "التخطيط التلقائي (Auto Layout) في Figma يجعل مكونات تتصرف ككود: حشوة وفجوة ومحاذاة وتمدد مع نص عربي أطول أو إنجليزي أقصر بلا كسر. مكون ثابت العرض ينهار عند أول ترجمة طويلة. ابنِ مكونات متداخلة: زر داخل بطاقة داخل قائمة، كل بمستوى مسؤولية واحد، وسمِّ طبقات بأسماء مفهومة لا Rectangle 47.",
      "توثيق كل مكون: غرضه، متى يستخدم ومتى لا، حالاته، محتواه النصي، إمكانية وصوله — هدف لمس وتباين وتركيز وقارئ شاشة — وأمثلة صحيحة وخاطئة. مكتبة مشتركة بإصدارات وتغييرات معلنة؛ تغيير كاسر بلا إعلان يفاجئ فرقًا بشاشات محطمة. نظام بلا حوكمة يتحول مقبرة مكونات متشابهة.",
    ],
    explanationEn: [
      "A design system is not a color file but an internal product: tokens, components, patterns, documentation, governance, versions. Design tokens are named decisions—color-primary, space-4, radius-card, font-body—consumed by design tools and code from one source; changing a token propagates consistently instead of hunting scattered values. Semantic role tokens, not raw values, as learned in colors.",
      "A component is a reusable element with one definition and many instances: edit the main, instances update. Variants group a component's forms: primary/secondary/danger type, small/medium/large size, default/hover/pressed/disabled/focus state. Properties cover text, icon, show/hide. A button without disabled and focus states is an incomplete component improvised on every screen.",
      "Auto Layout in Figma makes components behave like code: padding, gap, alignment, stretching with longer Arabic or shorter English text without breaking. A fixed-width component collapses at the first long translation. Build nested components: button inside card inside list, each with one responsibility level, naming layers meaningfully, not Rectangle 47.",
      "Document every component: purpose, when to use and not, states, text content, accessibility—touch target, contrast, focus, screen reader—and correct/incorrect examples. A shared library with versions and announced changes; a breaking change unannounced surprises teams with shattered screens. A system without governance becomes a graveyard of similar components.",
    ],
    sections: [
      {
        title: {
          ar: "رموز تصميم: قرارات مسماة مصدر واحد",
          en: "Design tokens: named decisions, one source",
        },
        paragraphs: {
          ar: [
            "طبقات رموز: خام (blue-600) ثم دلالي (color-primary) ثم مكوني (button-bg). شاشات وكود يستهلكان دلاليًا ومكونيًا؛ خام داخلي فقط. تغيير هوية علامة يبدل دلاليًا فينتشر. رموز مسافة ونصف قطر وظل وخط وحركة بجانب لون؛ نظام لون فقط نصف نظام.",
            "سمِّ رموزًا بنمط ثابت: فئة-دور-حالة كـ color-danger-hover وspace-inline-md. أسماء متسقة قابلة بحث وتنبؤ. وثق كل رمز بقيم فاتح وداكن واستعماله؛ رمز بلا توثيق يستخدم خطأ ثم يهجر.",
          ],
          en: [
            "Token layers: raw (blue-600), then semantic (color-primary), then component (button-bg). Screens and code consume semantic and component tokens; raw is internal only. Brand identity change swaps semantic and propagates. Spacing, radius, shadow, type, and motion tokens beside color; a color-only system is half a system.",
            "Name tokens in a fixed pattern: category-role-state, like color-danger-hover and space-inline-md. Consistent names are searchable and predictable. Document each token with light/dark values and usage; an undocumented token gets misused then abandoned.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "color": {\n    "primary": {"light": "#0b6e4f", "dark": "#4cc38a"},\n    "danger":  {"light": "#b3261e", "dark": "#f28b82"}\n  },\n  "space": {"sm": 8, "md": 16, "lg": 24},\n  "radius": {"button": 12, "card": 16},\n  "font": {"body": {"size": 16, "lineHeight": 1.75}}\n}',
          explanation: {
            ar: "رموز دلالية بقيم وضعين تستهلك تصميمًا وكودًا.",
            en: "Semantic tokens with two-mode values consumed by design and code.",
          },
          expectedOutput:
            '    "primary": {"light": "#0b6e4f", "dark": "#4cc38a"},',
        },
        table: {
          title: {
            ar: "قرار: مكون جديد أم متغير قائم؟",
            en: "Decision: new component or existing variant?",
          },
          headers: {
            ar: ["الحالة", "القرار", "سبب"],
            en: ["Case", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "لون زر جديد لوظيفة قائمة",
                "متغير نوع جديد",
                "سلوك واحد بصور متعددة",
              ],
              cellsEn: [
                "New button color for existing function",
                "New type variant",
                "One behavior, multiple forms",
              ],
            },
            {
              cellsAr: [
                "سلوك تفاعل مختلف جوهريًا",
                "مكون جديد موثق",
                "خلطه يفسد بساطة القائم",
              ],
              cellsEn: [
                "Fundamentally different interaction behavior",
                "New documented component",
                "Mixing ruins existing simplicity",
              ],
            },
            {
              cellsAr: [
                "استعمال مرة واحدة تجريبي",
                "عنصر محلي مؤقت",
                "لا تضخم مكتبة بلا تكرار",
              ],
              cellsEn: [
                "One-off experimental use",
                "Temporary local element",
                "Do not bloat library without repetition",
              ],
            },
            {
              cellsAr: [
                "تكرار في ثلاث شاشات",
                "ترقية لمكون مكتبة",
                "قاعدة الثلاثة للاتساق",
              ],
              cellsEn: [
                "Repeated in three screens",
                "Promote to library component",
                "Rule of three for consistency",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: رمز دلالي لا قيمة خام في الشاشات",
            en: "Note: semantic tokens, not raw values, in screens",
          },
          body: {
            ar: "قيمة لونية مباشرة في شاشة دين اتساق يطارد لاحقًا.",
            en: "A direct color value in a screen is consistency debt hunted later.",
          },
        },
      },
      {
        title: {
          ar: "مكون زر بمتغيرات وحالات كاملة",
          en: "A button component with full variants and states",
        },
        paragraphs: {
          ar: [
            "مصفوفة متغيرات زر: نوع 3 × حجم 3 × حالة 5 = 45 صورة منظمة بمكون واحد وخصائص نص وأيقونة. لا ترسم كل صورة يدويًا بلا نظام؛ متغيرات Figma تولد مصفوفة قابلة اختيار من خصائص. حالة تركيز بحلقة واضحة، معطلة باهتة مقروءة، تحميل بدوّار ونص «جارٍ...» يمنع نقرًا مزدوجًا.",
            "تخطيط تلقائي بحشوة أفقية ورأسية وفجوة أيقونة ونص؛ نص عربي طويل يمدد زرًا أو يلتف بسطرين بقاعدة معلنة. هدف لمس أدنى 44px حتى لحجم صغير بصريًا بحشوة غير مرئية. مكون يختبر بأطول نص وأضيق حاوية قبل اعتماده.",
          ],
          en: [
            "Button variant matrix: type 3 × size 3 × state 5 = 45 organized forms in one component with text and icon properties. Do not hand-draw each form unsystematically; Figma variants generate a property-selectable matrix. Focus state with clear ring, disabled faded yet readable, loading with spinner and 'Working…' text preventing double taps.",
            "Auto Layout with horizontal/vertical padding and icon-text gap; long Arabic text stretches the button or wraps to two lines by declared rule. Minimum 44px touch target even for visually small size via invisible padding. A component is tested with longest text and narrowest container before approval.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Component: Button\nVariants: type[primary|secondary|danger]\n          size[sm|md|lg]\n          state[default|hover|pressed|disabled|focus|loading]\nProperties: label(text), icon(show/hide), iconSide\nAuto Layout: padding 12/20, gap 8, radius token\nMin touch target: 44px (invisible padding on sm)",
          explanation: {
            ar: "مصفوفة متغيرات وخصائص وتخطيط تلقائي لمكون زر.",
            en: "Variant matrix, properties, and Auto Layout for a button component.",
          },
          expectedOutput: "Variants: type[primary|secondary|danger]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حالة تركيز وتحميل ليستا زينة",
            en: "Tip: focus and loading states are not decoration",
          },
          body: {
            ar: "غيابهما يرتجل في كل شاشة ويكسر لوحة مفاتيح ونقرًا مزدوجًا.",
            en: "Their absence gets improvised per screen, breaking keyboard use and double-tap safety.",
          },
        },
      },
      {
        title: {
          ar: "توثيق وحوكمة مكتبة مشتركة",
          en: "Documentation and shared-library governance",
        },
        paragraphs: {
          ar: [
            "صفحة توثيق مكون: غرض، استعمال وممنوعات بصور، حالات، محتوى نصي — زر فعل واضح لا «موافق» غامض — إمكانية وصول، وروابط كود مقابل. توثيق بجانب مكون في مكتبة Figma وصفحة نظام يقرأها مطورون؛ وثيقة منفصلة تنسى وتتقادم.",
            "حوكمة: مالك نظام، قناة طلب مكون جديد، مراجعة قبل إضافة حتى لا يتضخم بمتشابهات، إصدارات دلالية وتغييرات معلنة ومهلة ترحيل لتغيير كاسر. قس تبني نظام: نسبة شاشات بمكونات مكتبة مقابل عناصر مرتجلة؛ نظام لا يستخدم زينة مكتبية.",
          ],
          en: [
            "Component documentation page: purpose, usage and don'ts with images, states, text content—clear verb button, not vague 'OK'—accessibility, and matching code links. Documentation beside the component in the Figma library and a system page developers read; a separate document gets forgotten and stale.",
            "Governance: a system owner, a new-component request channel, review before adding so it does not bloat with similars, semantic versions, announced changes, and migration grace for breaking changes. Measure system adoption: percentage of screens using library components versus improvised elements; an unused system is library decoration.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Component doc: Button\nPurpose: trigger one clear action\nUse: primary=one per screen; danger=destructive\nDon't: two primaries; vague label 'OK'\nA11y: 44px target, AA contrast, focus ring,\n      label read by screen reader as action\nCode: <Button variant size state> (same props)",
          explanation: {
            ar: "توثيق مكون بغرض وممنوعات ووصول ومقابل كود.",
            en: "Component documentation with purpose, don'ts, accessibility, code counterpart.",
          },
          expectedOutput: "Don't: two primaries; vague label 'OK'",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نظام بلا حوكمة مقبرة متشابهات",
            en: "Warning: a system without governance is a similars graveyard",
          },
          body: {
            ar: "كل فريق يضيف زره الخاص فيعود فوضى الاتساق باسم نظام.",
            en: "Each team adds its own button and consistency chaos returns under a system name.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مكونات بلا حالات",
          en: "Mistake: components without states",
        },
        body: {
          ar: "معطل وتركيز وتحميل ترتجل كل شاشة فتتناقض؛ مصفوفة حالات كاملة.",
          en: "Disabled, focus, loading improvised per screen contradict; full state matrix required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عرض ثابت ينهار بترجمة",
          en: "Mistake: fixed width collapsing on translation",
        },
        body: {
          ar: "نص عربي أطول يكسر زرًا ثابتًا؛ تخطيط تلقائي يتمدد بقاعدة.",
          en: "Longer Arabic text breaks a fixed button; Auto Layout stretches by rule.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير كاسر بلا إعلان",
          en: "Mistake: breaking change without announcement",
        },
        body: {
          ar: "شاشات فرق تتحطم فجأة ويفقد نظام ثقة مستخدميه الداخليين.",
          en: "Team screens shatter suddenly and the system loses internal users' trust.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مكون زر كامل في Figma",
          en: "Exercise: a complete button component in Figma",
        },
        prompt: {
          ar: "ابنِ زرًا بمتغيرات نوع وحجم وحالة وخصائص نص وأيقونة وتخطيط تلقائي واختبره بنص عربي طويل.",
          en: "Build a button with type, size, state variants, text and icon properties, and Auto Layout; test with long Arabic text.",
        },
        requirements: {
          ar: [
            "ثلاثة أنواع وثلاثة أحجام وست حالات.",
            "هدف لمس 44px وتركيز واضح.",
          ],
          en: [
            "Three types, three sizes, six states.",
            "44px touch target and clear focus.",
          ],
        },
        hint: {
          ar: "ابدأ بحجم متوسط رئيسي ثم ولّد مصفوفة متغيرات.",
          en: "Start with medium primary, then generate the variant matrix.",
        },
        solution: {
          language: "text",
          code: "Button: 3 types x 3 sizes x 6 states = 54 variants\nProps: label, icon on/off\nTest: 'تأكيد حجز الموعد الآن' stretches, no clip\nFocus ring visible on keyboard tab",
          explanation: {
            ar: "مكون واحد يغني عن مئة زر مرتجل.",
            en: "One component replacing a hundred improvised buttons.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رموز وتوثيق مكون",
          en: "Exercise: tokens and component documentation",
        },
        prompt: {
          ar: "عرّف رموز لون ومسافة ونصف قطر وخط لمنتجك ووثق مكون بطاقة بغرض وممنوعات ووصول.",
          en: "Define color, spacing, radius, and type tokens for your product and document a card component with purpose, don'ts, and accessibility.",
        },
        requirements: {
          ar: ["رموز دلالية بقيم فاتح وداكن.", "توثيق بمثال صحيح وخاطئ."],
          en: [
            "Semantic tokens with light and dark values.",
            "Documentation with correct and incorrect examples.",
          ],
        },
        hint: {
          ar: "استخرج رموزًا من شاشات قائمة لا من فراغ.",
          en: "Extract tokens from existing screens, not from void.",
        },
        solution: {
          language: "json",
          code: '{"color-primary":{"light":"#0b6e4f","dark":"#4cc38a"},\n "space-md":16,"radius-card":16,\n "card-doc":"Use: grouped summary. Don\'t: nest cards\n deeper than one level. A11y: heading order kept."}',
          explanation: {
            ar: "رموز وتوثيق يصلان تصميمًا بكود واتساقًا.",
            en: "Tokens and documentation connecting design, code, consistency.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نظام تصميم منتج داخلي: رموز ومكونات وتوثيق وحوكمة.",
      "رموز دلالية مصدر واحد لتصميم وكود ووضعين.",
      "مكون بمتغيرات نوع وحجم وحالة وخصائص وتخطيط تلقائي.",
      "حالات كاملة: افتراضي وتمرير وضغط ومعطل وتركيز وتحميل.",
      "توثيق وممنوعات وإصدارات معلنة تحفظ ثقة فرق.",
    ],
    takeawaysEn: [
      "A design system is an internal product: tokens, components, documentation, governance.",
      "Semantic tokens are one source for design, code, and both modes.",
      "Components with type/size/state variants, properties, Auto Layout.",
      "Full states: default, hover, pressed, disabled, focus, loading.",
      "Documentation, don'ts, and announced versions keep team trust.",
    ],
    glossary: [
      {
        term: "نظام التصميم (Design System)",
        definition: {
          ar: "رموز ومكونات وأنماط وتوثيق وحوكمة اتساق منتج.",
          en: "Tokens, components, patterns, documentation, governance for product consistency.",
        },
      },
      {
        term: "رمز التصميم (Design Token)",
        definition: {
          ar: "قرار تصميم مسمى يستهلك تصميمًا وكودًا.",
          en: "A named design decision consumed by design and code.",
        },
      },
      {
        term: "المكون (Component)",
        definition: {
          ar: "عنصر قابل إعادة استخدام بتعريف واحد ونسخ كثيرة.",
          en: "Reusable element with one definition and many instances.",
        },
      },
      {
        term: "المتغير (Variant)",
        definition: {
          ar: "صورة مكون ضمن مصفوفة نوع وحجم وحالة.",
          en: "A component form within a type/size/state matrix.",
        },
      },
      {
        term: "التخطيط التلقائي (Auto Layout)",
        definition: {
          ar: "سلوك Figma لحشوة وفجوة وتمدد مكون مع محتواه.",
          en: "Figma behavior for component padding, gap, stretch with content.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Component: Button\nVariants: type[primary|secondary|danger]\n          size[sm|md|lg]\n          state[default|hover|pressed|disabled|focus|loading]\nProperties: label(text), icon(show/hide), iconSide\nAuto Layout: padding 12/20, gap 8, radius token\nMin touch target: 44px (invisible padding on sm)",
    quiz: [
      {
        questionAr: "زر في كل شاشة بلون وحجم مختلفين قليلًا. الحل النظامي؟",
        questionEn:
          "A button slightly different in color and size on every screen. The system solution?",
        optionsAr: [
          "تنبيه المصممين للانتباه أكثر",
          "توحيد يدوي كل شهر",
          "مكون مكتبة واحد بمتغيرات ورموز دلالية تستخدمه كل الشاشات",
          "حذف أزرار",
        ],
        optionsEn: [
          "Tell designers to pay more attention",
          "Manual unification monthly",
          "One library component with variants and semantic tokens used by all screens",
          "Remove buttons",
        ],
        answer: 2,
        explanationAr: "تعريف واحد ونسخ كثيرة يمنع انحراف اتساق.",
        explanationEn:
          "One definition, many instances prevents consistency drift.",
      },
      {
        questionAr: "مكون زر بلا حالتي تركيز وتحميل. النقص العملي؟",
        questionEn:
          "A button component without focus and loading states. The practical gap?",
        optionsAr: [
          "زر أجمل",
          "حجم ملف أصغر",
          "لا نقص",
          "لوحة مفاتيح بلا مؤشر ونقر مزدوج بلا منع، وارتجال كل شاشة",
        ],
        optionsEn: [
          "A prettier button",
          "Smaller file size",
          "No gap",
          "Keyboard with no indicator, double-tap unprevented, per-screen improvisation",
        ],
        answer: 3,
        explanationAr: "حالات كاملة جزء تعريف مكون لا زينة لاحقة.",
        explanationEn:
          "Full states are part of component definition, not later decoration.",
      },
      {
        questionAr: "نص عربي طويل يكسر زرًا ثابت العرض. الإصلاح؟",
        questionEn: "Long Arabic text breaks a fixed-width button. The fix?",
        optionsAr: [
          "تخطيط تلقائي بحشوة وفجوة يتمدد أو يلتف بقاعدة معلنة",
          "تصغير خط حتى يتناسب دائمًا",
          "اختصار كل نصوص عربية",
          "منع عربية في أزرار",
        ],
        optionsEn: [
          "Auto Layout with padding and gap stretching or wrapping by declared rule",
          "Shrink font until it always fits",
          "Abbreviate all Arabic text",
          "Ban Arabic in buttons",
        ],
        answer: 0,
        explanationAr: "مكون يتصرف ككود مع محتوى متغير الطول.",
        explanationEn:
          "A component behaves like code with variable-length content.",
      },
      {
        questionAr: "تغيير كاسر في مكتبة بلا إعلان أو إصدار. الأثر؟",
        questionEn:
          "A breaking library change with no announcement or version. The effect?",
        optionsAr: [
          "تحديث أسرع",
          "شاشات فرق تتحطم فجأة ويفقد نظام ثقة مستخدميه",
          "اتساق أعلى فورًا",
          "لا أثر",
        ],
        optionsEn: [
          "Faster update",
          "Team screens shatter suddenly; the system loses its users' trust",
          "Instantly higher consistency",
          "No effect",
        ],
        answer: 1,
        explanationAr: "حوكمة وإصدارات معلنة تحفظ ثقة نظام داخلي.",
        explanationEn:
          "Governance and announced versions preserve internal-system trust.",
      },
    ],
  },
];
