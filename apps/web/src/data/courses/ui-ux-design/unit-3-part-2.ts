import type { CourseLesson } from "@/data/course-types";

export const uiUxUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "design-handoff-dev-collaboration",
    titleAr:
      "تسليم التصميم (Design Handoff) والتعاون مع المطورين ومواصفات ورموز",
    titleEn: "Design handoff, developer collaboration, specs, and tokens",
    summaryAr:
      "تصميم لا يبنى كما صمم يضيع: تسليم (Handoff) بمواصفات مسافات وحالات وتفاعلات ومحتوى وحالات حافة، رموز تصميم مشتركة، تعاون مبكر مع مطورين ومراجعة بناء (Design QA)، ووثائق قرار تصل Figma بكود وإنتاج بلا فقد ترجمة.",
    summaryEn:
      "Design not built as designed is lost: handoff with spacing, state, interaction, content, and edge-case specs; shared design tokens; early developer collaboration and design QA; decision documentation connecting Figma to code and production without translation loss.",
    duration: "70 دقيقة",
    source:
      "https://help.figma.com/hc/en-us/categories/360002042954-Prototyping",
    prerequisitesAr: [
      "الدروس السابقة: أنظمة تصميم ومكونات ورموز ونماذج وحالات.",
      "شاشات ومكونات جاهزة تسليمًا لبناء فعلي.",
    ],
    prerequisitesEn: [
      "Previous lessons: design systems, components, tokens, prototypes, states.",
      "Screens and components ready to hand off for real building.",
    ],
    objectivesAr: [
      "تجهيز تسليم بمواصفات وحالات وتفاعلات ومحتوى وحالات حافة.",
      "مشاركة رموز ومكونات بخصائص تقابل كودًا مقابلًا.",
      "تعاون مبكر مع مطورين على جدوى وكلفة وبدائل.",
      "مراجعة بناء (Design QA) بقائمة فحص وإصلاح أولويات.",
      "توثيق قرارات تصميم وسببها لمن يأتي لاحقًا.",
    ],
    objectivesEn: [
      "Prepare handoff with specs, states, interactions, content, edge cases.",
      "Share tokens and components with properties matching counterpart code.",
      "Collaborate early with developers on feasibility, cost, alternatives.",
      "Review builds with design QA checklists and fix priorities.",
      "Document design decisions and their reasons for whoever comes later.",
    ],
    explanationAr: [
      "تسليم ليس رمي رابط Figma فوق جدار؛ عملية تعاون تبدأ قبل شاشات نهائية: مطور يراجع تدفقًا ونموذجًا مبكرًا فيكشف كلفة وقيود بيانات وأداء وبدائل أرخص بنفس قيمة. مفاجأة جدوى عند تسليم متأخر تعني إعادة تصميم تحت ضغط. مصمم يفهم قيود بناء ومطور يفهم هدف مستخدم فريق واحد لا خصمان.",
      "حزمة تسليم كاملة: شاشات بحالات فراغ وتحميل وخطأ ونجاح وجزئية، تفاعلات وانتقالات ومدد، مسافات وأحجام من رموز، محتوى حقيقي عربي وإنجليزي وأطول نصوص، سلوك تجاوب واتجاهين، وصول بتركيز وتسميات وتباين، وأصول مصدرة بصيغ صحيحة. كل سؤال مطور متوقع يجيب عنه تسليم أو قناة سريعة معلنة.",
      "رموز ومكونات بخصائص تقابل كودًا: زر variant وsize وstate في Figma يقابل props في مكتبة كود، ورموز لون ومسافة مصدر واحد يولد متغيرات تصميم وكود. تسمية متطابقة تمنع ترجمة خاطئة. تغيير نظام بإصدار معلن يصل الطرفين؛ انحراف صامت بين مكتبة تصميم وكود يولد منتجين مختلفين.",
      "مراجعة بناء (Design QA) مقارنة منهجية بين مصمم ومبني على أجهزة واتجاهات وحالات حقيقية: مسافات وخطوط وألوان وحالات وتفاعلات ووصول ومحتوى طويل. ملاحظات بأولوية وشاشة ودليل ومالك، لا قائمة ذوق. إصلاح كارثي وظيفي قبل تجميلي بكسل. تصميم لا يراجع بناءه يتنازل عن جودته عند أول تنفيذ.",
      "وثق قرارات: مشكلة وخيارات وسبب اختيار ودليل اختبار وقيود معروفة. وثيقة قرار قصيرة تنقذ فريقًا مستقبليًا من إعادة نقاش محسوم أو كسر سبب نسي. تسليم ناجح يقاس ببناء مطابق وأسئلة قليلة وإطلاق بلا مفاجآت، لا بجمال ملف Figma وحده.",
    ],
    explanationEn: [
      "Handoff is not throwing a Figma link over a wall; it is collaboration starting before final screens: a developer reviews flow and early prototype, revealing cost, data and performance constraints, and cheaper same-value alternatives. A feasibility surprise at late handoff means redesign under pressure. A designer understanding build constraints and a developer understanding user goals are one team, not opponents.",
      "A complete handoff package: screens with empty, loading, error, success, and partial states; interactions, transitions, and durations; spacing and sizes from tokens; real Arabic/English content and longest texts; responsive and both-direction behavior; accessibility focus, labels, and contrast; assets exported in correct formats. Every expected developer question is answered by the handoff or a declared fast channel.",
      "Tokens and components with properties matching code: button variant, size, and state in Figma correspond to props in the code library; color and spacing tokens from one source generate design and code variables. Matching names prevent mistranslation. Announced system version changes reach both sides; silent drift between design library and code creates two different products.",
      "Design QA is systematic comparison between designed and built on real devices, directions, and states: spacing, fonts, colors, states, interactions, accessibility, long content. Notes with priority, screen, evidence, and owner—not a taste list. Fix functional catastrophes before cosmetic pixels. Design that does not review its build surrenders quality at first implementation.",
      "Document decisions: problem, options, reason for choice, test evidence, known constraints. A short decision document saves a future team from re-debating settled issues or breaking a forgotten reason. Successful handoff is measured by faithful build, few questions, and launch without surprises—not Figma file beauty alone.",
    ],
    sections: [
      {
        title: {
          ar: "تعاون مبكر قبل شاشات نهائية",
          en: "Early collaboration before final screens",
        },
        paragraphs: {
          ar: [
            "ادعُ مطورًا لمراجعة تدفق ونموذج وإطارات: ما بيانات متاحة؟ ما كلفة حركة معقدة؟ ما حدود أداء وواجهات برمجية؟ بديل أبسط بقيمة نفسها؟ أسئلة مبكرة رخيصة، متأخرة إعادة بناء. شارك هدف مستخدم ودليل بحث حتى يقترح مطور حلولًا لهدف لا ينفذ صورة عمياء.",
            "اتفق على تعريف إنجاز (Definition of Done) يشمل حالات ووصولًا وتجاوبًا واتجاهين ومراجعة تصميم، لا «يعمل على جهازي». قناة أسئلة سريعة واجتماع قصير منتظم أثناء بناء يمنعان ارتجالًا صامتًا عند غموض.",
          ],
          en: [
            "Invite a developer to review flow, prototype, and wireframes: what data is available? What does complex motion cost? What are performance and API limits? A simpler same-value alternative? Early questions are cheap; late ones are rebuilding. Share user goal and research evidence so developers propose solutions for a goal, not blindly implement a picture.",
            "Agree a definition of done including states, accessibility, responsiveness, both directions, and design review—not 'works on my device.' A fast question channel and short regular meeting during build prevent silent improvisation at ambiguity.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Early dev review agenda:\n- User goal + evidence (5 min)\n- Flow walkthrough + failure paths\n- Data/API constraints and costs\n- Cheaper same-value alternatives\n- Definition of done: states, a11y, RTL/LTR,\n  responsive, design QA pass",
          explanation: {
            ar: "مراجعة مبكرة بجدوى وتعريف إنجاز شامل.",
            en: "Early review with feasibility and a complete definition of done.",
          },
          expectedOutput: "- Definition of done: states, a11y, RTL/LTR,",
        },
        table: {
          title: {
            ar: "قرار: عناصر حزمة تسليم كاملة",
            en: "Decision: complete handoff package elements",
          },
          headers: {
            ar: ["العنصر", "يجيب سؤال", "غيابه يعني"],
            en: ["Element", "Answers", "Its absence means"],
          },
          rows: [
            {
              cellsAr: [
                "حالات خمس لكل شاشة",
                "فراغ وخطأ وتحميل كيف تبدو؟",
                "ارتجال مطور عند حواف",
              ],
              cellsEn: [
                "Five states per screen",
                "How do empty/error/loading look?",
                "Developer improvisation at edges",
              ],
            },
            {
              cellsAr: [
                "رموز مسماة",
                "قيم دقيقة مطابقة كود؟",
                "قياس بكسل خاطئ وبطيء",
              ],
              cellsEn: [
                "Named tokens",
                "Exact values matching code?",
                "Wrong, slow pixel measuring",
              ],
            },
            {
              cellsAr: [
                "تفاعلات ومدد",
                "حركة وسلوك وتراجع؟",
                "سلوك مخترع متناقض",
              ],
              cellsEn: [
                "Interactions and durations",
                "Motion, behavior, undo?",
                "Invented inconsistent behavior",
              ],
            },
            {
              cellsAr: [
                "وصول واتجاهان",
                "تركيز وتسميات وRTL؟",
                "إصلاح متأخر مكلف",
              ],
              cellsEn: [
                "Accessibility and directions",
                "Focus, labels, RTL?",
                "Costly late repair",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مفاجأة جدوى متأخرة إعادة تصميم بضغط",
            en: "Tip: a late feasibility surprise is redesign under pressure",
          },
          body: {
            ar: "مطور في إطارات مبكرة أرخص من مطور عند تسليم نهائي.",
            en: "A developer at early wireframes is cheaper than at final handoff.",
          },
        },
      },
      {
        title: {
          ar: "حزمة تسليم بلا أسئلة متوقعة بلا جواب",
          en: "A handoff package with no expected question unanswered",
        },
        paragraphs: {
          ar: [
            "قائمة حزمة: شاشات وحالات خمس، تفاعلات ومدد، رموز مسافة ولون وخط، محتوى حقيقي وأطول نص، تجاوب واتجاهان، وصول تركيز وتسميات، أصول مصدرة، وروابط نموذج اختبار وقرارات. سمِّ إطارات وطبقات بأسماء مفهومة ونسخة معلنة؛ ملف «نهائي-أخير-2» فوضى إصدارات.",
            "مواصفات من رموز لا قياس يدوي كل عنصر: مسافة space-4 ولون color-primary وحجم font-body. مطور يقيس بكسلات من صورة يخطئ ويبطئ؛ رمز مسمى يطابق كودًا ويتحدث مركزيًا. علّق سلوكًا وحالات فشل بجانب شاشاتها.",
          ],
          en: [
            "Package checklist: screens and five states, interactions and durations, spacing/color/type tokens, real content and longest text, responsive and both directions, accessibility focus and labels, exported assets, test-prototype and decision links. Name frames and layers meaningfully with a declared version; a 'final-last-2' file is version chaos.",
            "Specs from tokens, not manually measuring every element: space-4 distance, color-primary, font-body size. A developer measuring pixels from an image errs and slows; a named token matches code and updates centrally. Annotate behavior and failure states beside their screens.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Handoff package v1.2:\nScreens: 12 + empty/loading/error/partial states\nInteractions: durations, transitions, undo rules\nTokens: color/space/type/radius (shared source)\nContent: real AR/EN, longest-text cases\nResponsive: 360/768/1280, RTL+LTR behavior\nA11y: focus order, labels, contrast notes",
          explanation: {
            ar: "حزمة تسليم شاملة حالات ورموزًا ووصولًا واتجاهين.",
            en: "A complete handoff package: states, tokens, accessibility, both directions.",
          },
          expectedOutput: "Screens: 12 + empty/loading/error/partial states",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: رابط Figma وحده ليس تسليمًا",
            en: "Note: a Figma link alone is not handoff",
          },
          body: {
            ar: "حالات وتفاعلات ومحتوى ووصول وقرارات جزء حزمة إلزامي.",
            en: "States, interactions, content, accessibility, and decisions are mandatory package parts.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة بناء وتوثيق قرارات",
          en: "Build review and decision documentation",
        },
        paragraphs: {
          ar: [
            "قارن مبنيًا بمصمم على جهاز حقيقي واتجاهين وحالات ومحتوى طويل: مسافات وخطوط وحالات تفاعل وتركيز وتباين وحركة. ملاحظة بأولوية ولقطة وفرق متوقع ومالك؛ كارثي وظيفي قبل بكسل تجميلي. أعد فحص إصلاحات حتى إغلاق، وسجل انحرافات مقبولة بسبب قيد موثق.",
            "وثيقة قرار قصيرة لكل اختيار مهم: مشكلة وخيارات ودليل وسبب وقيود ومراجعة مستقبلية. قرار بلا سبب يعاد نقاشه أو يكسر بجهل. تسليم ناجح بناء مطابق وأسئلة قليلة وإطلاق هادئ.",
          ],
          en: [
            "Compare built against designed on real devices, both directions, states, and long content: spacing, fonts, interaction states, focus, contrast, motion. Notes with priority, screenshot, expected difference, and owner; functional catastrophic before cosmetic pixel. Recheck fixes until closure; record accepted deviations with documented constraint reasons.",
            "A short decision document per important choice: problem, options, evidence, reason, constraints, future review. A decision without reason gets re-debated or broken in ignorance. Successful handoff is faithful build, few questions, calm launch.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Design QA notes (priority order):\n[P0] Confirm hidden below fold on 360px\n[P1] Focus ring missing on slot buttons\n[P1] Arabic long label clips in card\n[P2] Card radius 12 vs token 16\nEach: screenshot, expected, owner, recheck",
          explanation: {
            ar: "ملاحظات مراجعة بناء بأولوية ودليل ومالك.",
            en: "Design QA notes with priority, evidence, and owner.",
          },
          expectedOutput: "[P0] Confirm hidden below fold on 360px",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تصميم لا يراجع بناءه يتنازل عن جودته",
            en: "Warning: design not reviewing its build surrenders its quality",
          },
          body: {
            ar: "مراجعة منهجية على أجهزة وحالات حقيقية حتى إغلاق ملاحظات.",
            en: "Systematic review on real devices and states until notes close.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رمي رابط فوق جدار",
          en: "Mistake: throwing a link over a wall",
        },
        body: {
          ar: "تسليم تعاون مبكر وحزمة كاملة وقناة أسئلة لا ملف صامت.",
          en: "Handoff is early collaboration, complete package, question channel—not a silent file.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شاشات مثالية فقط",
          en: "Mistake: ideal screens only",
        },
        body: {
          ar: "فراغ وخطأ وانقطاع ومحتوى طويل ترتجل؛ حالات خمس إلزامية.",
          en: "Empty, error, disconnection, long content get improvised; five states mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لا مراجعة بناء",
          en: "Mistake: no build review",
        },
        body: {
          ar: "انحراف تنفيذ يمر لإنتاج؛ Design QA بأولويات حتى إغلاق.",
          en: "Implementation drift reaches production; prioritized design QA until closure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حزمة تسليم شاشة",
          en: "Exercise: a screen handoff package",
        },
        prompt: {
          ar: "جهز حزمة شاشة بحالات خمس ورموز وتفاعلات ومحتوى طويل ووصول واتجاهين وروابط نموذج وقرار.",
          en: "Prepare a screen package with five states, tokens, interactions, long content, accessibility, both directions, prototype and decision links.",
        },
        requirements: {
          ar: [
            "قائمة حزمة مكتملة موثقة إصدار.",
            "كل قيمة برمز مسمى لا قياس صورة.",
          ],
          en: [
            "Complete package checklist with documented version.",
            "Every value a named token, not image measuring.",
          ],
        },
        hint: {
          ar: "اسأل مطورًا ما أسئلته المتوقعة وأجبها سلفًا.",
          en: "Ask a developer their expected questions and answer them beforehand.",
        },
        solution: {
          language: "text",
          code: "Package: booking screen v1.0\nStates x5, tokens, interactions+durations,\nAR/EN longest text, 360/768/1280, RTL/LTR,\nfocus order + labels, prototype + decision doc",
          explanation: {
            ar: "حزمة تجيب أسئلة بناء قبل طرحها.",
            en: "A package answering build questions before they are asked.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة بناء بأولويات",
          en: "Exercise: prioritized build review",
        },
        prompt: {
          ar: "قارن نسخة مبنية أو نموذجًا بمصمم على عرضين واتجاهين ووثق ملاحظات بأولوية ودليل ومالك وإعادة فحص.",
          en: "Compare a built version or prototype against design at two widths and both directions; document notes with priority, evidence, owner, and recheck.",
        },
        requirements: {
          ar: [
            "ملاحظات وظيفية قبل تجميلية.",
            "كل ملاحظة بلقطة أو وصف فرق دقيق.",
          ],
          en: [
            "Functional notes before cosmetic ones.",
            "Every note with screenshot or precise difference description.",
          ],
        },
        hint: {
          ar: "اختبر حالات خطأ وفراغ لا مسارًا سعيدًا فقط.",
          en: "Test error and empty states, not only the happy path.",
        },
        solution: {
          language: "text",
          code: "[P0] CTA below fold 360px RTL\n[P1] Focus ring absent on slots\n[P2] Radius off-token\nRecheck after fix: P0/P1 closed, P2 accepted\nwith documented constraint",
          explanation: {
            ar: "مراجعة تحمي جودة تصميم حتى إنتاج.",
            en: "Review protecting design quality through production.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تسليم تعاون مبكر بجدوى وهدف مستخدم لا رمي رابط.",
      "حزمة حالات وتفاعلات ورموز ومحتوى ووصول واتجاهين.",
      "رموز وخصائص مكونات تقابل كودًا بتسمية متطابقة.",
      "مراجعة بناء بأولويات ودليل حتى إغلاق ملاحظات.",
      "قرارات موثقة بسبب ودليل تنقذ فريقًا مستقبليًا.",
    ],
    takeawaysEn: [
      "Handoff is early collaboration on feasibility and user goal, not link-throwing.",
      "Package of states, interactions, tokens, content, accessibility, both directions.",
      "Tokens and component properties matching code with identical naming.",
      "Build review with priorities and evidence until notes close.",
      "Decisions documented with reason and evidence save future teams.",
    ],
    glossary: [
      {
        term: "تسليم التصميم (Design Handoff)",
        definition: {
          ar: "نقل تصميم لبناء بمواصفات وحالات وتفاعلات وقرارات.",
          en: "Transferring design to build with specs, states, interactions, decisions.",
        },
      },
      {
        term: "مراجعة التصميم (Design QA)",
        definition: {
          ar: "مقارنة مبني بمصمم وإصلاح انحرافات بأولوية.",
          en: "Comparing built against designed and fixing deviations by priority.",
        },
      },
      {
        term: "تعريف الإنجاز (Definition of Done)",
        definition: {
          ar: "معايير اكتمال متفق عليها تشمل حالات ووصولًا ومراجعة.",
          en: "Agreed completion criteria including states, accessibility, review.",
        },
      },
      {
        term: "وثيقة قرار (Decision Document)",
        definition: {
          ar: "سجل مشكلة وخيارات وسبب اختيار ودليل وقيود.",
          en: "Record of problem, options, choice reason, evidence, constraints.",
        },
      },
      {
        term: "الانحراف (Drift)",
        definition: {
          ar: "تباعد تدريجي بين مكتبة تصميم وكود أو تنفيذ ومصمم.",
          en: "Gradual divergence between design library and code, or build and design.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Handoff package v1.2:\nScreens: 12 + empty/loading/error/partial states\nInteractions: durations, transitions, undo rules\nTokens: color/space/type/radius (shared source)\nContent: real AR/EN, longest-text cases\nResponsive: 360/768/1280, RTL+LTR behavior\nA11y: focus order, labels, contrast notes",
    quiz: [
      {
        questionAr: "تسليم رابط Figma بشاشات مثالية فقط. ما ينقص جوهريًا؟",
        questionEn:
          "Handing off a Figma link with ideal screens only. What is essentially missing?",
        optionsAr: [
          "ألوان أكثر",
          "شاشات تسويقية",
          "حالات وتفاعلات ورموز ومحتوى ووصول واتجاهين وقرارات",
          "شعار أكبر",
        ],
        optionsEn: [
          "More colors",
          "Marketing screens",
          "States, interactions, tokens, content, accessibility, both directions, decisions",
          "Bigger logo",
        ],
        answer: 2,
        explanationAr: "حزمة كاملة تجيب أسئلة بناء قبل ارتجال حواف.",
        explanationEn:
          "A complete package answers build questions before edge improvisation.",
      },
      {
        questionAr: "متى يدخل مطور عملية تصميم حكيمًا؟",
        questionEn: "When does a developer wisely enter the design process?",
        optionsAr: [
          "بعد شاشات نهائية فقط",
          "عند إطلاق",
          "لا يدخل أبدًا",
          "مبكرًا عند تدفق ونموذج لجدوى وكلفة وبدائل",
        ],
        optionsEn: [
          "Only after final screens",
          "At launch",
          "Never",
          "Early at flow and prototype for feasibility, cost, alternatives",
        ],
        answer: 3,
        explanationAr: "أسئلة مبكرة رخيصة؛ مفاجأة متأخرة إعادة بضغط.",
        explanationEn:
          "Early questions are cheap; late surprises are pressured rebuilds.",
      },
      {
        questionAr:
          "ملاحظة Design QA: بكسل لون مختلف وتأكيد مخفي أسفل طية. أولوية؟",
        questionEn:
          "Design QA notes: a pixel color difference and confirmation hidden below fold. Priority?",
        optionsAr: [
          "تأكيد مخفي P0 وظيفي قبل تجميلي بكسل",
          "بكسل أولًا لأنه مرئي",
          "متساويان دائمًا",
          "تجاهل كليهما",
        ],
        optionsEn: [
          "Hidden confirmation P0 functional before cosmetic pixel",
          "Pixel first because visible",
          "Always equal",
          "Ignore both",
        ],
        answer: 0,
        explanationAr: "كارثي وظيفي يمنع مهمة يسبق تلميعًا.",
        explanationEn:
          "A functional catastrophe blocking a task precedes polish.",
      },
      {
        questionAr: "قرار تصميم بلا سبب موثق بعد سنة. خطر؟",
        questionEn:
          "A design decision with no documented reason after a year. Risk?",
        optionsAr: [
          "يبقى مفهومًا تلقائيًا",
          "يعاد نقاشه أو يكسر بجهل سبب ودليل أصلي",
          "يتحسن وحده",
          "لا خطر",
        ],
        optionsEn: [
          "Stays understood automatically",
          "It gets re-debated or broken in ignorance of original reason and evidence",
          "Improves alone",
          "No risk",
        ],
        answer: 1,
        explanationAr: "وثيقة قرار قصيرة ذاكرة فريق مستقبلي.",
        explanationEn: "A short decision document is future-team memory.",
      },
    ],
  },
  {
    slug: "ux-portfolio-case-study-career",
    titleAr:
      "معرض أعمال UX (Portfolio) ودراسة حالة (Case Study) ومسار مهني ومقابلات",
    titleEn: "UX portfolio, case study, career path, and interviews",
    summaryAr:
      "إثبات مهارة بقصة قرارات لا معرض صور: معرض أعمال (Portfolio) بدراسات حالة (Case Studies) تعرض مشكلة وبحثًا وعملية وبدائل واختبارًا وأثرًا مقاسًا، وسيرة وملف مهني، ومقابلات تصميم بتمرين لوحي ونقد ومحفظة، وأخلاقية عرض عمل حقيقي بلا ادعاء.",
    summaryEn:
      "Proving skill with a decision story, not an image gallery: a portfolio with case studies showing problem, research, process, alternatives, testing, and measured impact; resume and professional profile; design interviews with whiteboard exercises, critique, and portfolio review; and honest presentation of real work without exaggeration.",
    duration: "70 دقيقة",
    source: "https://www.nngroup.com/articles/ux-career-advice/",
    prerequisitesAr: [
      "كل دروس الكورس: بحث وتدفقات وتصميم واختبار ومقاييس وتسليم.",
      "مشروع واحد على الأقل بعملية موثقة لعرضه دراسة حالة.",
    ],
    prerequisitesEn: [
      "All course lessons: research, flows, design, testing, metrics, handoff.",
      "At least one project with documented process to present as a case study.",
    ],
    objectivesAr: [
      "بناء دراسة حالة بقصة مشكلة وبحث وعملية وأثر مقاس.",
      "اختيار مشاريع معرض بجودة وعمق لا عدد صور.",
      "كتابة سيرة وملف مهني بأفعال وأثر وأدوات بصدق.",
      "الاستعداد لمقابلة تصميم: محفظة وتمرين ونقد وأسئلة.",
      "عرض عمل بأخلاقية: دورك الحقيقي وقيود وسرية عملاء.",
    ],
    objectivesEn: [
      "Build a case study with problem, research, process, and measured impact story.",
      "Select portfolio projects by quality and depth, not image count.",
      "Write resume and professional profile with actions, impact, and tools honestly.",
      "Prepare for design interviews: portfolio, exercise, critique, questions.",
      "Present work ethically: your real role, constraints, and client confidentiality.",
    ],
    explanationAr: [
      "معرض أعمال UX ليس معرض شاشات جميلة؛ دليل تفكير: كيف فهمت مشكلة؟ ما بحثك؟ ما بدائل رفضت ولماذا؟ كيف اختبرت؟ ما أثر مقاس؟ مسؤول توظيف يقرأ دراسة حالة بحثًا عن قرارات وسببية وتعاون، لا ذوق معزول. ثلاث دراسات عميقة تهزم عشر صور سطحية. مشروع شخصي أو إعادة تصميم موثقة عملية تصلح بداية صادقة.",
      "بنية دراسة حالة: سياق ومشكلة ودورك وفريق وقيود، بحث ورؤى، تعريف وفرضيات، تدفقات وإطارات وبدائل، تصميم ونظام، اختبار وإصلاحات، أثر مقاس أو متوقع بصدق، ودروس مستفادة. اعرض فشلًا وتصحيحه؛ كمال مصطنع يثير شكًا. صور قبل وبعد بدليل اختبار أقوى من قبل وبعد تجميلي.",
      "سيرة مهنية بأفعال وأثر: «قادت اختبار خمسة مستخدمين فارتفع إتمام حجز 60% إلى 100%» لا «مسؤول عن تصميم واجهات». أدوات بصدق مستوى، روابط معرض تعمل، وكلمات مفتاحية وصف وظيفة بلا حشو كاذب. ملف مهني متسق اسمًا وصورة وقصة تخصص: بحث أو منتج أو نظام تصميم أو وصول.",
      "مقابلة تصميم مراحل: محفظة تحكي قرارات بعمق، تمرين لوحي أو تصميم مباشر يقيس تفكيرًا وتعاونًا لا كمال رسم، نقد منتج قائم بمبادئ، وأسئلة سلوكية تعاون وخلاف وقيود. فكر بصوت عالٍ، اسأل عن مستخدم وهدف وقيود قبل حل، واعرض بدائل ومقايضات. صمت ورسم مثالي منعزل إشارة ضعف تعاون.",
      "أخلاقية عرض: دورك الحقيقي لا ادعاء عمل فريق، سرية عميل بتمويه بيانات واسم عند لزوم وإذن، أرقام أثر صادقة بمصدر أو وسم تقدير، ومشروع مفاهيمي يسمى مفاهيميًا لا منتجًا مطلقًا. صدق يبني ثقة توظيف؛ اكتشاف ادعاء ينهيها. مسار مهني نمو مستمر: تخصص تدريجي ومرشد ومجتمع ودراسة حالة جديدة كل مشروع مهم.",
    ],
    explanationEn: [
      "A UX portfolio is not a gallery of pretty screens; it is evidence of thinking: how did you understand the problem? What was your research? Which alternatives did you reject and why? How did you test? What measured impact? Hiring managers read case studies seeking decisions, causality, and collaboration, not isolated taste. Three deep studies beat ten shallow images. A personal project or documented redesign is an honest start.",
      "Case-study structure: context, problem, your role, team, constraints; research and insights; definition and hypotheses; flows, wireframes, alternatives; design and system; testing and fixes; measured or honestly expected impact; lessons learned. Show failure and its correction; artificial perfection raises suspicion. Before/after images with test evidence beat cosmetic before/after.",
      "Resume with actions and impact: 'Led five-user testing; booking completion rose 60% to 100%,' not 'Responsible for interface design.' Tools at honest levels, working portfolio links, job-description keywords without false stuffing. A consistent professional profile in name, photo, and specialization story: research, product, design systems, or accessibility.",
      "Design interview stages: portfolio narrating decisions deeply, whiteboard or live design exercise measuring thinking and collaboration not drawing perfection, critique of an existing product by principles, and behavioral questions on collaboration, conflict, constraints. Think aloud, ask about user, goal, and constraints before solutions, and show alternatives and trade-offs. Silent perfect isolated drawing signals weak collaboration.",
      "Presentation ethics: your real role, not claiming team work; client confidentiality by masking data and names when needed with permission; honest impact numbers with source or labeled estimates; a concept project named concept, not launched product. Honesty builds hiring trust; discovered exaggeration ends it. Career growth is continuous: gradual specialization, mentor, community, and a new case study per important project.",
    ],
    sections: [
      {
        title: {
          ar: "دراسة حالة تحكي قرارات لا صورًا",
          en: "A case study narrating decisions, not images",
        },
        paragraphs: {
          ar: [
            "افتح بنتيجة ومشكلة في فقرة: «حجز عيادة كان يفشل 40%؛ بحث واختبار وإعادة تدفق رفعا إتمامًا إلى 100% في إعادة اختبار». ثم عملية بأدلة: اقتباسات بحث وخريطة رحلة وإطارات وبدائل مرفوضة ونموذج اختبار وإصلاح. كل صورة بتعليق قرار وسبب، لا معرض صامت.",
            "اذكر دورك وفريقًا وقيود زمن وبيانات وتقنية؛ توظيف يقدر واقعية. دروس مستفادة صادقة: ما ستفعله مختلفًا. دراسة حالة تقرأ في خمس دقائق بعناوين واضحة وروابط نموذج؛ عمق إضافي اختياري لمن يريد.",
          ],
          en: [
            "Open with result and problem in one paragraph: 'Clinic booking failed 40%; research, testing, and flow redesign raised completion to 100% on retest.' Then process with evidence: research quotes, journey map, wireframes, rejected alternatives, test prototype, and fix. Every image captioned with decision and reason, not a silent gallery.",
            "State your role, team, and time/data/technology constraints; hiring values realism. Honest lessons learned: what you would do differently. A case study readable in five minutes with clear headings and prototype links; extra depth optional for those who want it.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Case study outline:\n1 Result + problem (one paragraph)\n2 Role, team, constraints, timeline\n3 Research insights (quotes, journey, metrics)\n4 Definition, flows, alternatives rejected\n5 Design system + key screens (captioned)\n6 Testing: failures found -> fixes -> retest\n7 Impact measured + lessons learned",
          explanation: {
            ar: "بنية دراسة حالة بقصة قرار وأثر مقاس.",
            en: "A case-study structure with decision story and measured impact.",
          },
          expectedOutput: "6 Testing: failures found -> fixes -> retest",
        },
        table: {
          title: {
            ar: "قرار: دراسة حالة قوية أم معرض صور؟",
            en: "Decision: strong case study or image gallery?",
          },
          headers: {
            ar: ["العنصر", "قوي", "ضعيف"],
            en: ["Element", "Strong", "Weak"],
          },
          rows: [
            {
              cellsAr: ["افتتاح", "مشكلة ونتيجة مقاسة", "شاشات جميلة بلا سياق"],
              cellsEn: [
                "Opening",
                "Problem and measured result",
                "Pretty screens without context",
              ],
            },
            {
              cellsAr: ["عملية", "بحث وبدائل واختبار وإصلاح", "صور نهائية فقط"],
              cellsEn: [
                "Process",
                "Research, alternatives, testing, fixes",
                "Final images only",
              ],
            },
            {
              cellsAr: ["دور", "دورك وفريق وقيود صريحة", "ادعاء كل شيء وحده"],
              cellsEn: [
                "Role",
                "Your role, team, constraints explicit",
                "Claiming everything alone",
              ],
            },
            {
              cellsAr: [
                "أثر",
                "أرقام بمصدر أو تقدير موسوم",
                "نجاح مبهم بلا دليل",
              ],
              cellsEn: [
                "Impact",
                "Numbers with source or labeled estimate",
                "Vague success without evidence",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ثلاث دراسات عميقة تهزم عشر صور",
            en: "Note: three deep studies beat ten images",
          },
          body: {
            ar: "توظيف يبحث عن تفكير وقرارات وتعاون لا معرض ذوق.",
            en: "Hiring seeks thinking, decisions, and collaboration, not a taste gallery.",
          },
        },
      },
      {
        title: {
          ar: "سيرة وملف بأثر صادق",
          en: "Resume and profile with honest impact",
        },
        paragraphs: {
          ar: [
            "كل نقطة خبرة فعل وأثر وسياق: قادت، اختبرت، صممت نظامًا، رفعت إتمامًا، خفضت أخطاء. أرقام بمصدر حقيقي أو تقدير موسوم. مهارات مرتبة بتخصص وروابط معرض ودراسات تعمل على هاتف. سيرة صفحة أو صفحتان بلا حشو أدوات لم تمسها.",
            "تخصص تدريجي بقصة: باحث UX أو مصمم منتج أو نظام تصميم أو وصول، مع أساس عام قوي. مشاريع جانبية موثقة عملية تملأ فجوة خبرة بصدق. مجتمع ومرشد ومراجعة محفظة أقران ترفع جودة قبل تقديم.",
          ],
          en: [
            "Every experience bullet is action, impact, context: led, tested, designed a system, raised completion, reduced errors. Numbers with real source or labeled estimate. Skills ordered by specialization; portfolio and case links working on phone. One or two pages without stuffing untouched tools.",
            "Gradual specialization with a story: UX researcher, product designer, design systems, or accessibility, on a strong general base. Side projects with documented process honestly fill experience gaps. Community, mentor, and peer portfolio review raise quality before applying.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Resume bullet examples:\n- Led 5-user usability test; booking completion\n  60% -> 100% on retest after sticky-CTA fix\n- Built token/component library (54 button\n  variants) adopted across 12 screens\n- Audited WCAG AA; fixed contrast + focus\n  barriers in core booking flow",
          explanation: {
            ar: "نقاط خبرة بفعل وأثر مقاس وسياق.",
            en: "Experience bullets with action, measured impact, and context.",
          },
          expectedOutput: "- Led 5-user usability test; booking completion",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فعل وأثر وسياق في كل نقطة",
            en: "Tip: action, impact, and context in every bullet",
          },
          body: {
            ar: "«مسؤول عن تصميم» وصف وظيفة؛ أثر مقاس دليل مهارة.",
            en: "'Responsible for design' is a job description; measured impact is skill evidence.",
          },
        },
      },
      {
        title: {
          ar: "مقابلة تصميم: تفكير بصوت عالٍ وتعاون",
          en: "Design interview: thinking aloud and collaboration",
        },
        paragraphs: {
          ar: [
            "تمرين لوحي: اسأل مستخدمًا وهدفًا وقيودًا ونجاحًا قبل رسم، اعرض بدائل ومقايضات، وفكر بصوت عالٍ كشريك لا مؤدٍ صامت. نقد منتج بمبادئ وهدف لا ذوق. محفظة احكِ قرارًا صعبًا وخلاف فريق ودليلًا حسمه. أسئلة ذكية عن فريق وبحث وقياس تظهر نضجًا.",
            "تحضير عملي: محاكاة مقابلات، دراسة حالة تحكى في عشر دقائق وثلاثين، أسئلة سلوكية بقصص حقيقية، وبحث شركة ومنتجها ومستخدميها. رفض ليس حكم قيمة؛ اطلب ملاحظات وحسّن دراسة حالة ومهارة ناقصة بوعي.",
          ],
          en: [
            "Whiteboard exercise: ask user, goal, constraints, and success before drawing; show alternatives and trade-offs; think aloud as a partner, not a silent performer. Critique a product by principles and goal, not taste. Portfolio: narrate a hard decision, team disagreement, and evidence that settled it. Smart questions about team, research, and measurement show maturity.",
            "Practical preparation: mock interviews, a case study told in ten and thirty minutes, behavioral questions with real stories, and research on the company, product, and users. Rejection is not a value verdict; request feedback and improve case study and missing skill consciously.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Whiteboard exercise opening:\n'Who is the user and what outcome matters?\nWhat constraints: time, platform, data?\nHow would we measure success?\nLet me sketch two approaches and trade-offs…'\nThink aloud, invite interviewer as collaborator",
          explanation: {
            ar: "افتتاح تمرين بأسئلة مستخدم وهدف وقيود وقياس.",
            en: "Opening an exercise with user, goal, constraint, and measurement questions.",
          },
          expectedOutput: "'Who is the user and what outcome matters?",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ادعاء دور أو أثر كاذب ينهي ثقة",
            en: "Warning: false role or impact claims end trust",
          },
          body: {
            ar: "دور حقيقي وسرية عميل وأرقام صادقة أو موسومة تقديرًا.",
            en: "Real role, client confidentiality, honest or estimate-labeled numbers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معرض صور بلا قصة",
          en: "Mistake: an image gallery without story",
        },
        body: {
          ar: "توظيف لا يرى تفكيرًا؛ مشكلة وبحث وبدائل واختبار وأثر.",
          en: "Hiring sees no thinking; problem, research, alternatives, testing, impact.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء عمل فريق وأرقام",
          en: "Mistake: claiming team work and numbers",
        },
        body: {
          ar: "اكتشاف ادعاء ينهي ثقة؛ دور حقيقي وأثر صادق موسوم.",
          en: "Discovered exaggeration ends trust; real role and honest labeled impact.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تمرين مقابلة صامت مثالي",
          en: "Mistake: a silent perfect interview exercise",
        },
        body: {
          ar: "يقيس تعاونًا وتفكيرًا لا كمال رسم؛ اسأل وفكر بصوت عالٍ.",
          en: "It measures collaboration and thinking, not drawing perfection; ask and think aloud.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دراسة حالة كاملة",
          en: "Exercise: a complete case study",
        },
        prompt: {
          ar: "اكتب دراسة حالة مشروع ببنية نتيجة ومشكلة وبحث وعملية واختبار وأثر ودروس وروابط نموذج.",
          en: "Write a project case study structured as result, problem, research, process, testing, impact, lessons, and prototype links.",
        },
        requirements: {
          ar: ["كل صورة بتعليق قرار وسبب.", "دور وقيود وأثر صادق موسوم."],
          en: [
            "Every image captioned with decision and reason.",
            "Role, constraints, and honest labeled impact.",
          ],
        },
        hint: {
          ar: "ابدأ بنتيجة ومشكلة في فقرة واحدة.",
          en: "Start with result and problem in one paragraph.",
        },
        solution: {
          language: "text",
          code: "Title: Raising clinic booking completion\nResult: 60% -> 100% retest success (5 users)\nStory: research -> journey pain -> flow redesign\n-> prototype test -> sticky CTA fix -> retest\nRole: solo designer, 3 weeks, concept project",
          explanation: {
            ar: "قصة قرار مقاسة تقنع توظيفًا أكثر من صور.",
            en: "A measured decision story persuading hiring more than images.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة مقابلة تصميم",
          en: "Exercise: a design-interview simulation",
        },
        prompt: {
          ar: "حاكِ مقابلة بمحفظة عشر دقائق وتمرين لوحي ونقد منتج وأسئلة سلوكية وسجل ملاحظات تحسين.",
          en: "Simulate an interview with a ten-minute portfolio, whiteboard exercise, product critique, and behavioral questions; record improvement notes.",
        },
        requirements: {
          ar: [
            "أسئلة مستخدم وهدف قبل حل تمرين.",
            "قصة قرار صعب بدليل في محفظة.",
          ],
          en: [
            "User and goal questions before exercise solution.",
            "A hard-decision story with evidence in portfolio.",
          ],
        },
        hint: {
          ar: "سجل نفسك وراجع صمتًا ووضوح قصة.",
          en: "Record yourself and review silence and story clarity.",
        },
        solution: {
          language: "text",
          code: "Mock: portfolio 10m, whiteboard 30m,\ncritique 15m, behavioral 15m\nFeedback: ask constraints earlier; quantify\nimpact; show rejected alternative reasoning",
          explanation: {
            ar: "محاكاة تكشف ضعف قصة قبل مقابلة حقيقية.",
            en: "Simulation reveals story weakness before a real interview.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معرض دليل تفكير: مشكلة وبحث وبدائل واختبار وأثر.",
      "ثلاث دراسات عميقة تهزم عشر صور سطحية.",
      "سيرة بفعل وأثر مقاس وسياق وأدوات صادقة.",
      "مقابلة تفكير بصوت عالٍ وأسئلة هدف وتعاون لا رسم صامت.",
      "أخلاقية دور وسرية وأرقام تبني ثقة توظيف.",
    ],
    takeawaysEn: [
      "Portfolio as thinking evidence: problem, research, alternatives, testing, impact.",
      "Three deep studies beat ten shallow images.",
      "Resume with action, measured impact, context, honest tools.",
      "Interview thinking aloud, goal questions, collaboration—not silent drawing.",
      "Role, confidentiality, and number ethics build hiring trust.",
    ],
    glossary: [
      {
        term: "معرض الأعمال (Portfolio)",
        definition: {
          ar: "مجموعة دراسات حالة تثبت مهارة وتفكير مصمم.",
          en: "Collection of case studies proving designer skill and thinking.",
        },
      },
      {
        term: "دراسة الحالة (Case Study)",
        definition: {
          ar: "قصة مشروع بمشكلة وعملية وقرارات وأثر مقاس.",
          en: "Project story with problem, process, decisions, measured impact.",
        },
      },
      {
        term: "تمرين لوحي (Whiteboard Exercise)",
        definition: {
          ar: "تمرين مقابلة تصميم مباشر يقيس تفكيرًا وتعاونًا.",
          en: "Live interview design exercise measuring thinking and collaboration.",
        },
      },
      {
        term: "الأثر المقاس (Measured Impact)",
        definition: {
          ar: "نتيجة رقمية بمصدر تدل قيمة عمل تصميم.",
          en: "Numeric result with source showing design work value.",
        },
      },
      {
        term: "سرية العميل (Client Confidentiality)",
        definition: {
          ar: "حماية بيانات واسم عميل عند عرض عمل بإذن وتمويه.",
          en: "Protecting client data and name when presenting work with permission and masking.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Resume bullet examples:\n- Led 5-user usability test; booking completion\n  60% -> 100% on retest after sticky-CTA fix\n- Built token/component library (54 button\n  variants) adopted across 12 screens\n- Audited WCAG AA; fixed contrast + focus\n  barriers in core booking flow",
    quiz: [
      {
        questionAr: "معرض عشر شاشات جميلة بلا مشكلة أو بحث أو أثر. ضعف توظيفي؟",
        questionEn:
          "A portfolio of ten pretty screens with no problem, research, or impact. Hiring weakness?",
        optionsAr: [
          "صور قليلة",
          "ألوان غير كافية",
          "لا ضعف",
          "لا دليل تفكير وقرارات وتعاون؛ صور ذوق فقط",
        ],
        optionsEn: [
          "Too few images",
          "Insufficient colors",
          "No weakness",
          "No evidence of thinking, decisions, collaboration; taste images only",
        ],
        answer: 3,
        explanationAr: "توظيف يقرأ قصة قرار وأثر مقاس.",
        explanationEn: "Hiring reads decision stories and measured impact.",
      },
      {
        questionAr: "نقطة سيرة: «مسؤول عن تصميم واجهات». تحسينها؟",
        questionEn:
          "Resume bullet: 'Responsible for interface design.' Improving it?",
        optionsAr: [
          "فعل وأثر مقاس وسياق كقيادة اختبار رفع إتمامًا",
          "إضافة أدوات كثيرة",
          "تكبير خط",
          "حذفها بلا بديل",
        ],
        optionsEn: [
          "Action, measured impact, context—like leading testing that raised completion",
          "Adding many tools",
          "Enlarging font",
          "Deleting without replacement",
        ],
        answer: 0,
        explanationAr: "أثر مقاس دليل مهارة لا وصف وظيفة.",
        explanationEn:
          "Measured impact is skill evidence, not job description.",
      },
      {
        questionAr: "تمرين لوحي: تبدأ رسم حل صامتًا فورًا. إشارة سلبية؟",
        questionEn:
          "Whiteboard exercise: you start silently drawing a solution immediately. Negative signal?",
        optionsAr: [
          "سرعة زائدة فقط",
          "لا أسئلة مستخدم وهدف وقيود ولا تفكير تعاوني بصوت عالٍ",
          "رسم جميل يزعج",
          "لا إشارة",
        ],
        optionsEn: [
          "Only excessive speed",
          "No user, goal, constraint questions and no collaborative thinking aloud",
          "Pretty drawing annoys",
          "No signal",
        ],
        answer: 1,
        explanationAr: "تمرين يقيس تفكيرًا وتعاونًا لا كمال رسم منعزل.",
        explanationEn:
          "The exercise measures thinking and collaboration, not isolated drawing perfection.",
      },
      {
        questionAr: "عرض مشروع فريق كعمل فردي وأرقام مخترعة. حكم؟",
        questionEn:
          "Presenting team work as solo and inventing numbers. Verdict?",
        optionsAr: [
          "تسويق ذكي مشروع",
          "توظيف لا يتحقق أبدًا",
          "ادعاء ينهي ثقة عند اكتشافه؛ دور حقيقي وأثر صادق موسوم",
          "أرقام زينة مقبولة",
        ],
        optionsEn: [
          "Legitimate clever marketing",
          "Hiring never verifies",
          "Exaggeration ending trust when discovered; real role and honest labeled impact",
          "Decorative numbers acceptable",
        ],
        answer: 2,
        explanationAr: "أخلاقية عرض أساس ثقة مهنية.",
        explanationEn:
          "Presentation ethics are the basis of professional trust.",
      },
    ],
  },
  {
    slug: "ui-ux-capstone-redesign",
    titleAr:
      "مشروع ختامي: إعادة تصميم منتج كامل من بحث إلى اختبار وتسليم (Capstone)",
    titleEn:
      "Capstone: full product redesign from research to testing and handoff",
    summaryAr:
      "مشروع ختامي يجمع كورس UI/UX كاملًا: اختيار منتج أو خدمة، بحث مستخدم وشخصيات ورحلة، تعريف مشكلة ووظائف، معمارية وتدفقات وإطارات، نظام تصميم بصري ومكونات، نموذج تفاعلي، اختبار قابلية وإرشادي ووصول، مقاييس وتسليم ودراسة حالة، بروبرك تقييم 100 نقطة وشهادة عند اجتياز بوابات وحدات 60% وامتحان نهائي.",
    summaryEn:
      "A capstone integrating the whole UI/UX course: choose a product or service; user research, personas, and journey; problem definition and jobs; architecture, flows, and wireframes; visual design system and components; interactive prototype; usability, heuristic, and accessibility testing; metrics, handoff, and case study—under a 100-point rubric with certificate on passing 60% unit gates and final exam.",
    duration: "300 دقيقة",
    source: "https://www.nngroup.com/articles/ux-metrics/",
    prerequisitesAr: [
      "كل وحدات الكورس: بحث وتجربة، تصميم بصري وتفاعلي، اختبار وتسليم.",
      "أخلاقية: بحث بموافقة وخصوصية، لا بيانات حقيقية حساسة، وعملك ودورك بصدق.",
    ],
    prerequisitesEn: [
      "All course units: research/experience, visual/interaction design, testing/delivery.",
      "Ethics: consented private research, no sensitive real data, honest work and role.",
    ],
    objectivesAr: [
      "تنفيذ بحث وتعريف مشكلة وشخصيات ورحلة بدليل حقيقي.",
      "تصميم معمارية وتدفقات وإطارات ونظام بصري ومكونات متسقة.",
      "بناء نموذج تفاعلي بمسارات نجاح وفشل وحالات كاملة.",
      "اختبار قابلية وإرشادي ووصول وإصلاح وإعادة اختبار مقاسة.",
      "تسليم ودراسة حالة بروبرك 100 نقطة وأثر ودروس.",
    ],
    objectivesEn: [
      "Execute research, problem definition, personas, and journey with real evidence.",
      "Design architecture, flows, wireframes, visual system, and consistent components.",
      "Build an interactive prototype with success/failure paths and full states.",
      "Run usability, heuristic, and accessibility testing; fix and retest measurably.",
      "Deliver handoff and case study under a 100-point rubric with impact and lessons.",
    ],
    explanationAr: [
      "اختر منتجًا أو خدمة بمستخدمين يمكن بحثهم ومهمة أساسية قابلة قياس: حجز عيادة، متجر محلي، منصة تعلم، خدمة حكومية. نطاق ضيق عميق يهزم منتجًا ضخمًا سطحيًا: مهمة رئيسية واحدة ومسارات داعمة قليلة بجودة كاملة. وثق سياقًا وقيودًا ودورك وجدولًا؛ مشروع مفاهيمي يسمى مفاهيميًا بصدق.",
      "روبرك 100 نقطة يوزع: بحث وتعريف مشكلة 15، شخصيات ورحلة ومعمارية وتدفقات 15، إطارات وتسلسل وطباعة وألوان ونظام مكونات 20، نموذج تفاعلي وحالات وتفاعل 15، اختبار قابلية وإرشادي ووصول وإصلاح وإعادة 20، مقاييس وتسليم ودراسة حالة وتقديم 15. كل بند بدليل قابل تحقق: بيانات واقتباسات وملفات ونموذج ونتائج اختبار، لا شرائح ادعاء.",
      "نفذ دورة كاملة لا واجهات فقط: مقابلات أو استبيان وتحليلات متاحة، بيان مشكلة ووظائف، خريطة موقع وتدفقات فشل، إطارات رمادية ثم نظام بصري رموز ومكونات حالات، نموذج Figma مربوط، اختبار خمسة مجربين وتقييم إرشادي وتدقيق وصول AA، إصلاح أشد عوائق وإعادة اختبار، ثم تسليم مواصفات ودراسة حالة بأثر مقاس أو متوقع موسوم.",
      "شهادة إتمام ترتبط باجتياز بوابات وحدات 60% وامتحان نهائي ومشروع بروبرك، وتمثل قدرة عملية: بحث وتعريف وهيكلة وتصميم بصري وتفاعلي واختبار ووصول ومقاييس وتسليم وعرض. مهارة تثبت بمنتج مختبر ودراسة حالة صادقة لا حفظ مصطلحات. قدم مشروعك كقصة قرارات بأدلة ودروس.",
    ],
    explanationEn: [
      "Choose a product or service with researchable users and a measurable core task: clinic booking, local store, learning platform, government service. Narrow deep scope beats huge shallow product: one main task and few supporting paths at full quality. Document context, constraints, your role, and timeline; a concept project is honestly named concept.",
      "The 100-point rubric allocates: research and problem definition 15; personas, journey, architecture, and flows 15; wireframes, hierarchy, typography, color, and component system 20; interactive prototype, states, and interaction 15; usability, heuristic, and accessibility testing with fix and retest 20; metrics, handoff, case study, and presentation 15. Each item with verifiable evidence: data, quotes, files, prototype, and test results—not claim slides.",
      "Execute a full cycle, not interfaces only: interviews or survey and available analytics; problem statement and jobs; sitemap and failure flows; gray wireframes then visual system of tokens and stateful components; linked Figma prototype; five-tester usability test, heuristic evaluation, and AA accessibility audit; fix worst barriers and retest; then handoff specs and case study with measured or labeled expected impact.",
      "The completion certificate ties to passing 60% unit gates, the final exam, and the rubric project, representing practical ability: research, definition, structuring, visual and interaction design, testing, accessibility, metrics, handoff, and presentation. Skill proven by a tested product and honest case study, not memorized terminology. Present your project as a decision story with evidence and lessons.",
    ],
    sections: [
      {
        title: {
          ar: "نطاق مشروع وبحث وتعريف بدليل",
          en: "Project scope, research, and evidence-based definition",
        },
        paragraphs: {
          ar: [
            "اختر مهمة أساسية واحدة ومستخدمين قابلين بحث وسياقًا واقعيًا. نفذ مقابلات خمسة إلى ثمانية أو استبيانًا ممثلًا وتحليل منافسين وتدقيق حالي، ثم شخصية أولية ورحلة بنقاط ألم وبيان مشكلة ووظائف ومقاييس نجاح وخط أساس. كل ادعاء بمصدر؛ افتراض يوسم افتراضًا وخطة تحقق.",
            "حدد نطاق شاشات ومسارات نجاح وفشل وقيود منصة واتجاهين ووصول منذ بداية. مشروع بلا نطاق يتمدد حتى لا يكتمل؛ نطاق ضيق مختبر كامل أفضل من موسوعة شاشات غير مختبرة.",
          ],
          en: [
            "Choose one core task, researchable users, and realistic context. Run five to eight interviews or a representative survey, competitor analysis, and current-state audit; then a primary persona, journey with pain points, problem statement, jobs, success metrics, and baseline. Every claim sourced; assumptions labeled with a verification plan.",
            "Define screen scope, success/failure paths, platform, both-direction, and accessibility constraints from the start. A project without scope expands until it never completes; a narrow fully tested scope beats an encyclopedia of untested screens.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Capstone scope:\nProduct: clinic booking redesign (concept)\nCore task: book appointment <2 min, mobile\nResearch: 6 interviews + funnel audit\nPersona: Sara, working mother, one-handed\nBaseline: completion 42%, SUS 58\nTargets: completion 75%, SUS 75, AA access",
          explanation: {
            ar: "نطاق وبحث وخط أساس وأهداف مشروع ختامي.",
            en: "Capstone scope, research, baseline, and targets.",
          },
          expectedOutput: "Baseline: completion 42%, SUS 58",
        },
        table: {
          title: {
            ar: "روبرك مشروع ختامي 100 نقطة",
            en: "Capstone project 100-point rubric",
          },
          headers: {
            ar: ["المجال", "النقاط", "دليل مطلوب"],
            en: ["Area", "Points", "Required evidence"],
          },
          rows: [
            {
              cellsAr: [
                "بحث وتعريف مشكلة",
                "15",
                "مقابلات/بيانات وبيان ووظائف وخط أساس",
              ],
              cellsEn: [
                "Research and problem definition",
                "15",
                "Interviews/data, statement, jobs, baseline",
              ],
            },
            {
              cellsAr: [
                "شخصيات ورحلة ومعمارية وتدفقات",
                "15",
                "شخصية ورحلة وخريطة وتدفقات فشل",
              ],
              cellsEn: [
                "Personas, journey, IA, flows",
                "15",
                "Persona, journey, sitemap, failure flows",
              ],
            },
            {
              cellsAr: [
                "إطارات وبصري ونظام مكونات",
                "20",
                "إطارات ورموز ومكونات حالات واتجاهان",
              ],
              cellsEn: [
                "Wireframes, visual, component system",
                "20",
                "Wireframes, tokens, stateful components, both directions",
              ],
            },
            {
              cellsAr: [
                "نموذج وحالات وتفاعل",
                "15",
                "نموذج مربوط ومسارات فشل وحالات خمس",
              ],
              cellsEn: [
                "Prototype, states, interaction",
                "15",
                "Linked prototype, failure paths, five states",
              ],
            },
            {
              cellsAr: [
                "اختبار ووصول وإصلاح وإعادة",
                "20",
                "نتائج خمسة مجربين وإرشادي وAA وقبل/بعد",
              ],
              cellsEn: [
                "Testing, access, fix, retest",
                "20",
                "Five-tester results, heuristic, AA, before/after",
              ],
            },
            {
              cellsAr: [
                "مقاييس وتسليم ودراسة حالة",
                "15",
                "حزمة تسليم ودراسة قصة وأثر ودروس",
              ],
              cellsEn: [
                "Metrics, handoff, case study",
                "15",
                "Handoff package, story case, impact, lessons",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نطاق ضيق عميق يهزم ضخمًا سطحيًا",
            en: "Note: narrow deep scope beats huge shallow scope",
          },
          body: {
            ar: "مهمة واحدة مختبرة كاملة دليل مهارة أقوى من شاشات كثيرة.",
            en: "One fully tested task is stronger skill evidence than many screens.",
          },
        },
      },
      {
        title: {
          ar: "هيكلة وتصميم ونموذج بحالات كاملة",
          en: "Structure, design, and prototype with full states",
        },
        paragraphs: {
          ar: [
            "خريطة موقع وتسميات مستخدم وفرز أو اختبار شجرة، تدفقات نجاح وفشل وحالات خمس، إطارات رمادية ببدائل، ثم تسلسل بصري وطباعة عربية وألوان أدوار وشبكة ومسافات ونظام مكونات متغيرات وحالات وتخطيط تلقائي. نموذج Figma مربوط بتراكبات ومتغيرات ومسارات فشل واتجاهين.",
            "وصول من تصميم لا فحص أخير: تباين AA وهدف لمس وتركيز وتسميات وحركة آمنة ومعنى لا بلون وحده. محتوى حقيقي عربي وإنجليزي وأطول نصوص وحالات فراغ وخطأ وانقطاع. تصميم يصمد ببيانات واقعية متطرفة لا مثالية.",
          ],
          en: [
            "Sitemap and user labels with card sort or tree test; success/failure flows and five states; gray wireframes with alternatives; then visual hierarchy, Arabic typography, role colors, grid, spacing, and a component system with variants, states, and Auto Layout. A linked Figma prototype with overlays, variables, failure paths, and both directions.",
            "Accessibility from design, not final inspection: AA contrast, touch targets, focus, labels, safe motion, meaning never by color alone. Real Arabic/English content, longest texts, and empty/error/disconnection states. Design surviving extreme realistic data, not ideal data.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Design deliverables:\nSitemap + tree test >=80% core findability\nFlows: success + 3 failure paths, 5 states\nSystem: tokens, type scale, 12 components\n  with variants/states, RTL+LTR, dark mode\nPrototype: linked, overlays, variables,\n  failure paths, real AR/EN content",
          explanation: {
            ar: "مخرجات هيكلة ونظام ونموذج بحالات واتجاهين.",
            en: "Structure, system, and prototype deliverables with states and both directions.",
          },
          expectedOutput: "Prototype: linked, overlays, variables,",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وصول من أول مكون لا فحص أخير",
            en: "Tip: accessibility from the first component, not final inspection",
          },
          body: {
            ar: "تباين وتركيز وهدف لمس قرارات نظام مبكرة رخيصة.",
            en: "Contrast, focus, and touch targets are cheap early system decisions.",
          },
        },
      },
      {
        title: {
          ar: "اختبار وإصلاح وتسليم ودراسة حالة بروبرك",
          en: "Testing, fixing, handoff, and case study under rubric",
        },
        paragraphs: {
          ar: [
            "اختبر نموذجًا بخمسة مجربين مهام سيناريو ومقاييس نجاح وزمن وأخطاء وSUS، وقيّم إرشاديًا بمراجعين، ودقق وصولًا آليًا ويدويًا وقارئ شاشة. أصلح كارثيًا وكبيرًا وأعد اختبارًا بمجربين جدد وقارن قبل وبعد. وثق مشاكل لم تصلح وسبب وخطورة وخطة.",
            "سلم حزمة مواصفات ورموز ومكونات وحالات وتفاعلات ووصول وقرارات، وادرس حالة بقصة نتيجة ومشكلة وبحث وبدائل واختبار وأثر ودروس. قيّم ذاتيًا بروبرك 100 بدليل لكل نقطة؛ نقطة بلا دليل صفر. قدم بثقة وصدق دور وقيود.",
          ],
          en: [
            "Test the prototype with five scenario-task testers and success/time/error/SUS metrics; evaluate heuristically with reviewers; audit accessibility automatically, manually, and by screen reader. Fix catastrophic and major problems, retest with fresh testers, and compare before/after. Document unfixed problems with reason, severity, and plan.",
            "Deliver a specs, tokens, components, states, interactions, accessibility, and decisions package; write a case study as result, problem, research, alternatives, testing, impact, and lessons story. Self-score with the 100-point rubric, evidence per point; a point without evidence is zero. Present with confidence and honest role and constraints.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Capstone rubric (100):\nResearch + problem definition        15\nPersonas/journey/IA/flows            15\nWireframes/visual/system/components  20\nPrototype/states/interaction         15\nUsability/heuristic/a11y fix+retest  20\nMetrics/handoff/case/presentation    15\nEvidence per point or zero for that point",
          explanation: {
            ar: "روبرك مشروع ختامي 100 نقطة بأدلة لكل بند.",
            en: "A 100-point capstone rubric with evidence per item.",
          },
          expectedOutput: "Usability/heuristic/a11y fix+retest  20",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نقطة روبرك بلا دليل صفر",
            en: "Warning: a rubric point without evidence is zero",
          },
          body: {
            ar: "بيانات وملفات ونموذج ونتائج اختبار تثبت، لا ادعاء شرائح.",
            en: "Data, files, prototype, and test results prove; slide claims do not.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهات بلا بحث واختبار",
          en: "Mistake: interfaces without research and testing",
        },
        body: {
          ar: "مشروع ختامي دورة كاملة بدليل؛ شاشات جميلة وحدها لا تجتاز روبرك.",
          en: "A capstone is a full evidence cycle; pretty screens alone do not pass the rubric.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق ضخم سطحي",
          en: "Mistake: huge shallow scope",
        },
        body: {
          ar: "مهمة واحدة عميقة مختبرة تهزم منتجًا كاملًا غير مختبر.",
          en: "One deep tested task beats a whole untested product.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أثر مخترع بلا مصدر",
          en: "Mistake: invented impact without source",
        },
        body: {
          ar: "أثر مقاس بمصدر أو متوقع موسوم تقديرًا بصدق.",
          en: "Measured impact with source, or expected impact honestly labeled estimate.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مشروع ختامي وروبرك ذاتي",
          en: "Exercise: capstone plan and self-rubric",
        },
        prompt: {
          ar: "اكتب خطة مشروع بنطاق وبحث ومهام وجدول ومخرجات روبرك وقيّم ذاتيًا مرحلة حالية بدليل.",
          en: "Write a project plan with scope, research, tasks, timeline, and rubric deliverables; self-score current stage with evidence.",
        },
        requirements: {
          ar: [
            "مهمة أساسية ومقاييس خط أساس وأهداف.",
            "دليل مخطط لكل بند روبرك.",
          ],
          en: [
            "A core task with baseline metrics and targets.",
            "Planned evidence for every rubric item.",
          ],
        },
        hint: {
          ar: "ابدأ بمهمة قابلة بحث وقياس لا منتج ضخم.",
          en: "Start with a researchable, measurable task, not a huge product.",
        },
        solution: {
          language: "text",
          code: "Plan: clinic booking, 4 weeks\nW1 research+definition, W2 IA/flows/wireframes\nW3 system+prototype, W4 test/fix/handoff/case\nRubric evidence mapped per deliverable",
          explanation: {
            ar: "خطة دورة كاملة بنطاق قابل إنجاز وقياس.",
            en: "A full-cycle plan with completable, measurable scope.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقديم مشروع وقصة قرارات",
          en: "Exercise: project presentation and decision story",
        },
        prompt: {
          ar: "قدم مشروعك في عشر دقائق بقصة مشكلة وبحث وبدائل واختبار وإصلاح وأثر ودروس وروبرك ذاتي.",
          en: "Present your project in ten minutes as problem, research, alternatives, testing, fix, impact, lessons, and self-rubric story.",
        },
        requirements: {
          ar: [
            "كل ادعاء بدليل أو وسم تقدير.",
            "دور وقيود ومشاكل متبقية صريحة.",
          ],
          en: [
            "Every claim with evidence or estimate label.",
            "Explicit role, constraints, and remaining problems.",
          ],
        },
        hint: {
          ar: "افتح بنتيجة ومشكلة واختم بدروس وخطوة تالية.",
          en: "Open with result and problem; close with lessons and next step.",
        },
        solution: {
          language: "text",
          code: "Present: result -> problem -> research ->\nalternatives -> design/system -> test failures\n-> fixes/retest -> impact -> lessons -> rubric\nQ&A: decisions defended by evidence",
          explanation: {
            ar: "تقديم قصة قرارات يثبت مهارة شاملة.",
            en: "A decision-story presentation proving comprehensive skill.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي دورة كاملة: بحث وتعريف وهيكلة وتصميم ونموذج واختبار وتسليم.",
      "نطاق ضيق عميق بمهمة مقاسة يهزم ضخمًا سطحيًا.",
      "روبرك 100: بحث 15 وهيكلة 15 وبصري 20 ونموذج 15 واختبار 20 وتسليم 15.",
      "كل نقطة بدليل قابل تحقق وأثر صادق موسوم.",
      "شهادة ببوابات 60% وامتحان ومشروع مختبر ودراسة حالة.",
    ],
    takeawaysEn: [
      "Capstone full cycle: research, definition, structure, design, prototype, testing, handoff.",
      "Narrow deep scope with a measurable task beats huge shallow scope.",
      "100 rubric: research 15, structure 15, visual 20, prototype 15, testing 20, delivery 15.",
      "Every point with verifiable evidence and honestly labeled impact.",
      "Certificate via 60% gates, exam, tested project, and case study.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "مشروع شامل يجمع مهارات كورس بمنتج مختبر ودراسة حالة.",
          en: "Comprehensive project integrating course skills in a tested product and case study.",
        },
      },
      {
        term: "روبرك التقييم (Rubric)",
        definition: {
          ar: "معايير ونقاط معلنة لتقييم عمل بأدلة لكل بند.",
          en: "Declared criteria and points evaluating work with evidence per item.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياس وضع حالي قبل تصميم لمقارنة أثر بعده.",
          en: "Current-state measurement before design for after-impact comparison.",
        },
      },
      {
        term: "دراسة الحالة (Case Study)",
        definition: {
          ar: "قصة مشروع بمشكلة وعملية وقرارات وأثر ودروس.",
          en: "Project story with problem, process, decisions, impact, lessons.",
        },
      },
      {
        term: "حزمة التسليم (Handoff Package)",
        definition: {
          ar: "مواصفات وحالات ورموز وتفاعلات ووصول وقرارات لبناء.",
          en: "Specs, states, tokens, interactions, accessibility, decisions for building.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Design deliverables:\nSitemap + tree test >=80% core findability\nFlows: success + 3 failure paths, 5 states\nSystem: tokens, type scale, 12 components\n  with variants/states, RTL+LTR, dark mode\nPrototype: linked, overlays, variables,\n  failure paths, real AR/EN content",
    quiz: [
      {
        questionAr:
          "مشروع ختامي شاشات جميلة بلا بحث أو اختبار أو أثر. تقييم روبرك؟",
        questionEn:
          "A capstone of pretty screens with no research, testing, or impact. Rubric verdict?",
        optionsAr: [
          "يفقد بنود بحث واختبار وأثر كبرى؛ دورة كاملة بدليل مطلوبة",
          "كامل بجماله",
          "روبرك للصور فقط",
          "بحث واختبار اختياريان",
        ],
        optionsEn: [
          "Loses major research, testing, and impact items; a full evidence cycle is required",
          "Complete by beauty",
          "Rubric is for images only",
          "Research and testing are optional",
        ],
        answer: 0,
        explanationAr: "مهارة تثبت بمنتج مختبر ودراسة حالة لا صور.",
        explanationEn:
          "Skill is proven by a tested product and case study, not images.",
      },
      {
        questionAr:
          "نطاق مشروع: منتج ضخم خمسون شاشة سطحية أم مهمة واحدة عميقة مختبرة؟",
        questionEn:
          "Project scope: a huge product of fifty shallow screens or one deep tested task?",
        optionsAr: [
          "ضخم دائمًا أفضل",
          "مهمة واحدة عميقة مختبرة كاملة دليل مهارة أقوى",
          "عدد شاشات وحده يحكم",
          "لا نطاق يلزم",
        ],
        optionsEn: [
          "Huge is always better",
          "One deep fully tested task is stronger skill evidence",
          "Screen count alone decides",
          "No scope needed",
        ],
        answer: 1,
        explanationAr: "ضيق عميق يكتمل ويقاس؛ ضخم سطحي يتبعثر.",
        explanationEn:
          "Narrow deep completes and measures; huge shallow scatters.",
      },
      {
        questionAr:
          "أثر مشروع لم يطلق بعد يعرض «رفع تحويل 30%» بلا مصدر. صواب؟",
        questionEn:
          "An unlaunched project's impact shows 'raised conversion 30%' with no source. Correct?",
        optionsAr: [
          "نعم تسويق مشروع",
          "أرقام زينة مقبولة",
          "لا؛ أثر متوقع يوسم تقديرًا بفرضية أو يقاس باختبار نموذج",
          "مصدر لا يهم",
        ],
        optionsEn: [
          "Yes, legitimate marketing",
          "Decorative numbers acceptable",
          "No; expected impact is labeled estimate with hypothesis or measured by prototype testing",
          "Source does not matter",
        ],
        answer: 2,
        explanationAr: "صدق أثر أساس روبرك وثقة تقديم.",
        explanationEn:
          "Honest impact is the basis of rubric and presentation trust.",
      },
      {
        questionAr: "توزيع روبرك ختامي صحيح مجموعًا؟",
        questionEn: "Which capstone rubric distribution sums correctly?",
        optionsAr: [
          "بصري 100 وحده",
          "بحث 50 وصور 50",
          "اختبار صفر وبقية 100",
          "بحث 15 وهيكلة 15 وبصري 20 ونموذج 15 واختبار 20 وتسليم 15 = 100",
        ],
        optionsEn: [
          "Visual 100 alone",
          "Research 50 and images 50",
          "Testing zero and rest 100",
          "Research 15, structure 15, visual 20, prototype 15, testing 20, delivery 15 = 100",
        ],
        answer: 3,
        explanationAr: "روبرك دورة كاملة متوازنة بمئة نقطة.",
        explanationEn: "A balanced full-cycle rubric of one hundred points.",
      },
    ],
  },
];
