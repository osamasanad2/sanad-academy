import type { CourseLesson } from "@/data/course-types";

export const dataVisualizationUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "storytelling-with-data",
    titleAr:
      "سرد القصة بالبيانات (Storytelling): رسالة واحدة وعنوان نتيجة وتنظيف بصري",
    titleEn:
      "Storytelling with data: one message, result title, and visual decluttering",
    summaryAr:
      "تحول رسمًا صحيحًا إلى قصة مقنعة: رسالة واحدة، عنوان يقول النتيجة، إبراز وتعليق، حذف زخارف، وبنية بداية ووسط ودعوة لقرار.",
    summaryEn:
      "Turn a correct chart into a persuasive story: one message, a result title, highlight and annotation, removing decoration, and a beginning-middle-decision structure.",
    duration: "105 دقيقة",
    source: "https://matplotlib.org/stable/tutorials/pyplot.html",
    prerequisitesAr: [
      "الدرس السابق: خرائط حرارية (Heatmaps) ولوحات صغيرة (Small Multiples) وإعادة صنع رسم سيئ.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Heatmaps, small multiples, and remaking a bad chart.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "صياغة رسالة واحدة في جملة",
      "كتابة عنوان نتيجة بدل عنوان موضوع",
      "إبراز دليل الرسالة وتعليقه",
      "حذف زخارف بصرية لا تخدم",
      "بنية قصة: سياق وتوتر وقرار",
    ],
    objectivesEn: [
      "State one message in a sentence",
      "Write a result title instead of a topic title",
      "Highlight and annotate the message evidence",
      "Remove visual decoration that does not serve",
      "Story structure: context, tension, decision",
    ],
    explanationAr: [
      "سرد القصة بالبيانات (Data Storytelling) ترتيب الأدلة البصرية لتقود القارئ من سؤال إلى قرار. الرسم الصحيح يعرض؛ القصة تقنع بصدق دون مبالغة.",
      "عنوان الموضوع «المبيعات الشهرية» يسمي، وعنوان النتيجة «المبيعات هبطت 20% بعد رفع السعر» يخبر. القارئ المشغول يقرأ العنوان أولًا وربما وحده.",
      "الحبر غير البياناتي (Chartjunk) كل زخرفة لا تحمل معلومة: خلفيات مصورة وثلاثي أبعاد وإطارات ثقيلة وشبكات صاخبة. احذفها فيبرز الدليل.",
      "بنية القصة ثلاث: سياق (أين كنا؟) وتوتر (ما تغير ولماذا يهم؟) وقرار (ماذا نفعل؟). كل رسم في العرض يخدم خطوة واحدة منها.",
    ],
    explanationEn: [
      "Data storytelling arranges visual evidence to lead readers from question to decision. A correct chart displays; a story persuades honestly without exaggeration.",
      "A topic title 'Monthly sales' names; a result title 'Sales fell 20% after the price rise' informs. Busy readers read the title first, perhaps only.",
      "Chartjunk is any decoration carrying no information: picture backgrounds, 3D, heavy frames, loud grids. Remove it and evidence stands out.",
      "Story structure is three: context (where were we?), tension (what changed and why it matters?), decision (what do we do?). Each chart in a deck serves one step.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قبل وبعد العنوان",
          en: "Start here: easy example first — before/after title",
        },
        paragraphs: {
          ar: [
            "نفس الخط بعنوانين: موضوع ثم نتيجة مع تعليق على نقطة الهبوط. اشعر بفرق القراءة.",
            "اكتب عنوان نتيجة لبياناتك أنت في جملة واحدة برقم.",
          ],
          en: [
            "Same line, two titles: topic then result with an annotation at the drop. Feel the reading difference.",
            "Write a result title for your own data in one sentence with a number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\nmonths = ["Jan","Feb","Mar","Apr","May","Jun"]\nsales = [100, 102, 98, 80, 78, 82]\nfig, ax = plt.subplots()\nax.plot(months, sales, marker="o", color="#2a7f62")\nax.annotate("Price rise", xy=(3, 80), xytext=(3.4, 92),\n            arrowprops={"arrowstyle": "->"})\nax.set_title("Sales fell about 20% after the April price rise")\nax.set_ylabel("Items (thousands)")\nfig.savefig("story-title.png")\nprint("drop %:", round((80-98)/98*100))',
          explanation: {
            ar: "(1) استيراد. (2) أشهر. (3) مبيعات تهبط في أبريل. (4) لوحة ومحاور. (5) خط بنقاط. (6)(7) تعليق يربط الهبوط برفع السعر. (8) عنوان نتيجة برقم تقريبي صادق. (9) وحدة. (10) حفظ. (11) حساب نسبة الهبوط تحققًا.",
            en: "(1) Import. (2) Months. (3) Sales dropping in April. (4) Figure/axes. (5) Line with markers. (6)(7) Annotation linking drop to price rise. (8) Result title with honest approximate number. (9) Unit. (10) Save. (11) Drop percent check.",
          },
          expectedOutput: "drop %: -18",
        },
        table: {
          title: {
            ar: "قرار: عناصر قصة مقنعة",
            en: "Decision: persuasive story elements",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["رسالة واحدة", "جملة برقم", "القارئ يتذكر واحدة"],
              cellsEn: [
                "One message",
                "Sentence with number",
                "Readers remember one",
              ],
            },
            {
              cellsAr: ["عنوان", "نتيجة لا موضوع", "يقرأ أولًا ووحده"],
              cellsEn: [
                "Title",
                "Result not topic",
                "Read first, perhaps only",
              ],
            },
            {
              cellsAr: ["إبراز", "لون قوي للدليل فقط", "العين حيث الرسالة"],
              cellsEn: [
                "Highlight",
                "Strong color for evidence only",
                "Eye where message is",
              ],
            },
            {
              cellsAr: ["خاتمة", "قرار ومسؤول وموعد", "قصة تنتهي بفعل"],
              cellsEn: [
                "Ending",
                "Decision, owner, date",
                "Story ends in action",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "تنظيف بصري خطوة خطوة",
          en: "Visual decluttering step by step",
        },
        paragraphs: {
          ar: [
            "احذف إطارين علويًا وأيمن، خفف الشبكة، وحّد اللون وأبرز الرسالة، سمِّ مباشرة. كل حذف يزيد وضوحًا.",
            "spines هي حدود منطقة الرسم؛ إخفاء اثنين منها عرف مهني شائع.",
          ],
          en: [
            "Remove top/right spines, lighten grid, unify color with one highlight, label directly. Each removal adds clarity.",
            "Spines are plot-area borders; hiding two is common professional practice.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'fig, ax = plt.subplots()\nproducts = ["Coffee", "Tea", "Juice"]\nsales = [50, 30, 20]\ncolors = ["#2a7f62", "#c9c9c9", "#c9c9c9"]\nbars = ax.bar(products, sales, color=colors)\nax.bar_label(bars, fmt="%g%%")\nfor side in ["top", "right"]:\n    ax.spines[side].set_visible(False)\nax.set_ylim(0, 58)\nax.set_title("Coffee is half of all sales")\nfig.savefig("declutter.png")\nprint("saved declutter.png")',
          explanation: {
            ar: "(1) لوحة ومحاور. (2)(3) منتجات وحصص. (4) لون قوي للرسالة ورمادي لغيرها. (5) أعمدة. (6) نسب فوقها. (7)(8) إخفاء إطارين زائدين. (9) مساحة للنسب. (10) عنوان نتيجة. (11) حفظ. (12) تأكيد.",
            en: "(1) Figure/axes. (2)(3) Products/shares. (4) Strong color for message, gray rest. (5) Bars. (6) Percents on top. (7)(8) Hide two extra spines. (9) Headroom for labels. (10) Result title. (11) Save. (12) Confirm.",
          },
          expectedOutput: "saved declutter.png",
        },
      },
      {
        title: {
          ar: "قوس قصة في ثلاث شرائح",
          en: "Story arc in three slides",
        },
        paragraphs: {
          ar: [
            "شريحة سياق: مبيعات مستقرة. توتر: هبوط بعد سعر. قرار: تجربة سعر وسط وقياس. كل شريحة رسم واحد ورسالة واحدة.",
            "اختم بسؤال قرار محدد ومسؤول وموعد، لا «شكرًا» فقط.",
          ],
          en: [
            "Context slide: stable sales. Tension: drop after price. Decision: test a middle price and measure. One chart, one message per slide.",
            "End with a specific decision question, owner, and date—not just 'thank you'.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'story = [\n    ("Context", "Sales were stable near 100k"),\n    ("Tension", "April price rise, sales fell 18%"),\n    ("Decision", "Test middle price for one month"),\n]\nfor step, message in story:\n    print(step, "->", message)',
          explanation: {
            ar: "(1) قائمة خطوات القصة. (2) سياق. (3) توتر برقم. (4) قرار قابل للتنفيذ. (5) إغلاق. (6) حلقة تطبع الخطوات. (7) كل خطوة ورسالتها.",
            en: "(1) Story steps list. (2) Context. (3) Tension with number. (4) Actionable decision. (5) Close. (6) Loop printing steps. (7) Each step and message.",
          },
          expectedOutput:
            "Context -> Sales were stable near 100k\nTension -> April price rise, sales fell 18%\nDecision -> Test middle price for one month",
        },
      },
      {
        title: {
          ar: "قصة بيانات بثلاثة أجزاء: سياق ودليل وقرار",
          en: "Data story in three parts: context, evidence, decision",
        },
        paragraphs: {
          ar: [
            "قصة بيانات ليست تزيين أرقام بل ترتيبها لقرار: سياق سؤال وجمهور، ودليل رسوم متسلسلة كل رسم رسالة واحدة، وقرار أو توصية بكلفة وخطوة تالية. عنوان كل رسم نتيجة لا موضوع: «مبيعات نهاية أسبوع تقود نموًا» لا «مبيعات». في الكود هيكل قصة بأرقام؛ تسلسل يبني حجة: مشكلة، وسبب مرجح بدليل، وخيار، وأثر متوقع. رسوم كثيرة بلا تسلسل اجتماع أرقام لا قصة.",
            "وتنظيف بصري يخدم رسالة: احذف شبكة ثقيلة وحدودًا وزخرفة، وأبرز نقطة رسالة بلون وباقي رمادي، وسمّ مباشرة. واختبر قصة على شخص خارج مشروع: هل يعيد رسالة وقرارًا بعد دقيقة؟ وصدق قصة حدود وبدائل؛ انتقاء رسوم تؤيد توصية وإخفاء مناقض دعاية. قصة قوية تجعل قرارًا صعبًا واضحًا لا تجعل ضعيفًا يبدو قويًا.",
          ],
          en: [
            "A data story is not decorating numbers but ordering them for a decision: question and audience context, evidence in sequenced charts each with one message, and a decision or recommendation with cost and next step. Each chart title is a result, not a topic: 'weekend sales drive growth', not 'sales'. The code shows a story structure with numbers; sequence builds an argument: problem, likely cause with evidence, option, expected effect. Many charts without sequence are a numbers meeting, not a story.",
            "Visual cleaning serves the message: remove heavy grid, borders, and decoration, highlight the message point in color with the rest gray, and label directly. Test the story on someone outside the project: can they repeat message and decision after a minute? Story honesty includes limits and alternatives; selecting charts supporting a recommendation and hiding contradicting ones is propaganda. A strong story makes a hard decision clear, not a weak one look strong.",
          ],
        },
        code: {
          language: "python",
          snippet: "story = [\n    (\"context\", \"weekend orders 80/day vs weekday 51/day\"),\n    (\"evidence\", \"Saturday peak 96; staffing flat all week\"),\n    (\"decision\", \"add 2 weekend staff, cost 400/week\"),\n    (\"expected\", \"shorter waits, protect 39% weekend revenue share\"),\n]\nfor part, text in story:\n    print(f\"{part:9s}: {text}\")",
          explanation: {
            ar: "هيكل قصة من سياق ودليل لقرار وأثر متوقع بأرقام متسقة يجعل توصية قابلة نقاش واعتماد.",
            en: "A story structure from context and evidence to decision and expected effect with consistent numbers makes a recommendation discussable and adoptable.",
          },
          expectedOutput: "context  : weekend orders 80/day vs weekday 51/day\nevidence : Saturday peak 96; staffing flat all week\ndecision : add 2 weekend staff, cost 400/week\nexpected : shorter waits, protect 39% weekend revenue share",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عنوان موضوع غامض",
          en: "Mistake: vague topic title",
        },
        body: {
          ar: "«بيانات» لا تخبر؛ عنوان نتيجة برقم.",
          en: "'Data' informs nobody; result title with number.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: زخارف تنافس الدليل",
          en: "Mistake: decoration competing with evidence",
        },
        body: {
          ar: "احذف كل ما لا يحمل معلومة.",
          en: "Delete everything carrying no information.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مبالغة تتجاوز البيانات",
          en: "Mistake: exaggeration beyond data",
        },
        body: {
          ar: "قصة صادقة بحدودها؛ المبالغة تقتل الثقة.",
          en: "Honest story with limits; exaggeration kills trust.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "عنوان نتيجة",
          en: "Result title",
        },
        prompt: {
          ar: "حول «درجات الطلاب» لعنوان نتيجة ببيانات متوسط ارتفع من 70 إلى 82.",
          en: "Turn 'Student grades' into a result title: mean rose from 70 to 82.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'old, new = 70, 82\nprint(f"Average grade rose from {old} to {new}")\nprint("Gain:", new - old, "points")',
          explanation: {
            ar: "عنوان يخبر بالنتيجة والرقمين معًا.",
            en: "Title informs with result and both numbers.",
          },
        },
      },
      {
        title: {
          ar: "نظف رسمًا",
          en: "Declutter a chart",
        },
        prompt: {
          ar: "ارسم أعمدة مبرزة بلا إطارين علوي وأيمن وعنوان نتيجة.",
          en: "Draw highlighted bars without top/right spines and a result title.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.bar(["A","B"], [70, 30], color=["#2a7f62", "#c9c9c9"])\nfor side in ["top", "right"]:\n    ax.spines[side].set_visible(False)\nax.set_title("A holds 70% of sales")\nfig.savefig("clean.png")\nprint("saved clean.png")',
          explanation: {
            ar: "حذف الإطارين والإبراز والعنوان يجعل الرسالة فورية.",
            en: "Spine removal, highlight, and title make the message instant.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رسالة واحدة في جملة برقم",
      "عنوان نتيجة لا عنوان موضوع",
      "احذف كل زخرفة بلا معلومة",
      "سياق وتوتر وقرار بمسؤول وموعد",
    ],
    takeawaysEn: [
      "One message in a sentence with a number",
      "Result title, not topic title",
      "Delete decoration without information",
      "Context, tension, decision with owner/date",
    ],
    glossary: [
      {
        term: "Data Storytelling",
        termAr: "سرد القصة بالبيانات",
        definition: {
          ar: "ترتيب أدلة بصرية من سؤال لقرار.",
          en: "Arranging visual evidence from question to decision.",
        },
      },
      {
        term: "Result Title",
        termAr: "عنوان النتيجة",
        definition: {
          ar: "عنوان يخبر بما وجدته لا بموضوعه.",
          en: "Title stating the finding, not the topic.",
        },
      },
      {
        term: "Chartjunk",
        termAr: "الحبر الزخرفي الزائد",
        definition: {
          ar: "زخرفة لا تحمل معلومة.",
          en: "Decoration carrying no information.",
        },
      },
      {
        term: "Decluttering",
        termAr: "التنظيف البصري",
        definition: {
          ar: "حذف عناصر لا تخدم القراءة.",
          en: "Removing elements not serving reading.",
        },
      },
    ],
    code: 'import matplotlib.pyplot as plt\nmonths = ["Jan","Feb","Mar","Apr","May","Jun"]\nsales = [100, 102, 98, 80, 78, 82]\nfig, ax = plt.subplots()\nax.plot(months, sales, marker="o", color="#2a7f62")\nax.annotate("Price rise", xy=(3, 80), xytext=(3.4, 92),\n            arrowprops={"arrowstyle": "->"})\nax.set_title("Sales fell about 20% after the April price rise")\nax.set_ylabel("Items (thousands)")\nfig.savefig("story-title.png")\nprint("drop %:", round((80-98)/98*100))',
    quiz: [
      {
        questionAr: "عنوان نتيجة صواب:",
        questionEn: "Correct result title:",
        optionsAr: [
          "المبيعات الشهرية",
          "رسم بياني 1",
          "بيانات الشركة",
          "المبيعات هبطت 18% بعد رفع السعر",
        ],
        optionsEn: [
          "Monthly sales",
          "Chart 1",
          "Company data",
          "Sales fell 18% after price rise",
        ],
        answer: 3,
        explanationAr: "يخبر بالنتيجة ورقمها.",
        explanationEn: "States finding and number.",
      },
      {
        questionAr: "الحبر الزخرفي الزائد هو:",
        questionEn: "Chartjunk is:",
        optionsAr: [
          "زخرفة لا تحمل معلومة",
          "قيم فوق الأعمدة",
          "عنوان نتيجة",
          "شريط ألوان",
        ],
        optionsEn: [
          "Decoration with no information",
          "Values on bars",
          "Result title",
          "Colorbar",
        ],
        answer: 0,
        explanationAr: "يحذف ليبرز الدليل.",
        explanationEn: "Removed so evidence stands out.",
      },
      {
        questionAr: "بنية قصة بيانات:",
        questionEn: "Data story structure:",
        optionsAr: [
          "مقدمة واعتذار وخاتمة",
          "سياق وتوتر وقرار",
          "ألوان وخطوط وصور",
          "سؤال بلا إجابة",
        ],
        optionsEn: [
          "Intro, apology, ending",
          "Context, tension, decision",
          "Colors, fonts, images",
          "Question without answer",
        ],
        answer: 1,
        explanationAr: "تنتهي بفعل محدد.",
        explanationEn: "Ends in specific action.",
      },
      {
        questionAr: "إبراز كل الأعمدة بألوان قوية مختلفة:",
        questionEn: "Highlighting every bar in strong different colors:",
        optionsAr: [
          "رسالة أوضح",
          "قراءة أسرع دائمًا",
          "لا شيء يبرز فتضيع الرسالة",
          "حفظ أصغر",
        ],
        optionsEn: [
          "Clearer message",
          "Always faster reading",
          "Nothing stands out; message lost",
          "Smaller file",
        ],
        answer: 2,
        explanationAr: "الإبراز ندرة مقصودة.",
        explanationEn: "Highlighting is deliberate scarcity.",
      },
    ],
  },
  {
    slug: "interactive-charts-plotly",
    titleAr:
      "الرسوم التفاعلية (Interactive Charts) بـPlotly: تلميح وتصفية وتكبير",
    titleEn: "Interactive charts with Plotly: hover, filtering, and zoom",
    summaryAr:
      "تبني رسمًا تفاعليًا يمر فوقه القارئ فيرى القيم، ويصفي بوسيلة إيضاح، ويكبر منطقة، وتحفظه HTML يشارك، مع معرفة متى الثابت أفضل.",
    summaryEn:
      "Build an interactive chart readers hover for values, filter via legend, and zoom into regions; save shareable HTML; and know when static is better.",
    duration: "75 دقيقة",
    source: "https://plotly.com/python/plotly-express/",
    prerequisitesAr: [
      "الدرس السابق: سرد القصة بالبيانات (Storytelling): رسالة واحدة وعنوان نتيجة وتنظيف بصري.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Storytelling with data: one message, result title, and visual decluttering.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "تثبيت Plotly وبناء أول رسم تفاعلي",
      "تلميح Hover غني ببيانات إضافية",
      "تصفية سلاسل من وسيلة الإيضاح",
      "حفظ HTML تفاعلي ومشاركته",
      "قرار تفاعلي أم ثابت حسب الجمهور",
    ],
    objectivesEn: [
      "Install Plotly and build a first interactive chart",
      "Rich hover tooltip with extra data",
      "Filter series from the legend",
      "Save and share interactive HTML",
      "Decide interactive vs static by audience",
    ],
    explanationAr: [
      "الرسم التفاعلي (Interactive Chart) يستجيب للقارئ: تلميح (Hover Tooltip) عند المرور يعرض القيم الدقيقة، ونقر وسيلة الإيضاح يخفي سلسلة، وسحب يكبّر منطقة. الاستكشاف بيد القارئ.",
      "Plotly مكتبة رسوم تفاعلية، وواجهتها Plotly Express أوامر قصيرة من DataFrame: px.bar وpx.line وpx.scatter بأسماء أعمدة. الناتج HTML يعمل في المتصفح بلا خادم.",
      "التفاعلية قوة ومسؤولية: قارئ قد يصفي ليخفي ما يزعجه أو يكبر ليضخم. اضبط العرض الافتراضي صادقًا كاملًا، واجعل التفاعل استكشافًا إضافيًا لا شرط فهم الرسالة.",
      "الثابت أفضل للطباعة والتقارير الرسمية ورسالة واحدة محكمة؛ التفاعلي أفضل للاستكشاف وبيانات كثيرة وجمهور يحلل بنفسه. اسأل: هل يحتاج القارئ أن يسأل الرسم أسئلته؟",
    ],
    explanationEn: [
      "An interactive chart responds to readers: a hover tooltip shows exact values, legend clicks hide series, dragging zooms a region. Exploration is in the reader's hands.",
      "Plotly is an interactive charting library; Plotly Express is its short-command interface from a DataFrame: px.bar, px.line, px.scatter by column names. Output HTML runs in a browser without a server.",
      "Interactivity is power and responsibility: readers may filter away discomfort or zoom to exaggerate. Make the default view honest and complete; interaction is extra exploration, not required to grasp the message.",
      "Static wins for print, formal reports, and one controlled message; interactive wins for exploration, large data, and self-analyzing audiences. Ask: must readers ask the chart their own questions?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أعمدة تفاعلية",
          en: "Start here: easy example first — interactive bars",
        },
        paragraphs: {
          ar: [
            "ثبّت plotly بـpip ثم ابن أعمدة من DataFrame بسطر واحد تقريبًا واحفظ HTML وافتحه بمتصفحك ومرّر فوق الأعمدة.",
            "غيّر لونًا أو قيمة وأعد الحفظ؛ الملف يتحدث.",
          ],
          en: [
            "Install plotly with pip, build bars from a DataFrame in about one line, save HTML, open in your browser, and hover the bars.",
            "Change a color or value and re-save; the file updates.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\nimport plotly.express as px\ndf = pd.DataFrame({\n    "product": ["Coffee", "Tea", "Juice"],\n    "sales": [50, 30, 20],\n})\nfig = px.bar(df, x="product", y="sales",\n             title="Items sold today")\nfig.write_html("interactive-bars.html")\nprint("saved interactive-bars.html")',
          explanation: {
            ar: "(1) استيراد Pandas. (2) Plotly Express باسم px. (3) بناء جدول. (4) منتجات. (5) مبيعات. (6) إغلاق. (7)(8) px.bar يرسم أعمدة تفاعلية بأسماء الأعمدة وعنوان. (9) حفظ HTML يعمل بالمتصفح. (10) تأكيد.",
            en: "(1) Import Pandas. (2) Plotly Express as px. (3) Build table. (4) Products. (5) Sales. (6) Close. (7)(8) px.bar draws interactive bars by column names with title. (9) Save browser-ready HTML. (10) Confirm.",
          },
          expectedOutput: "saved interactive-bars.html",
        },
        table: {
          title: {
            ar: "قرار: تفاعلي أم ثابت؟",
            en: "Decision: interactive or static?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "استكشاف قارئ محلل",
                "تفاعلي Plotly",
                "أسئلة القارئ بنفسه",
              ],
              cellsEn: [
                "Analyst reader exploring",
                "Interactive Plotly",
                "Reader's own questions",
              ],
            },
            {
              cellsAr: ["تقرير مطبوع رسمي", "ثابت PNG", "رسالة محكمة واحدة"],
              cellsEn: [
                "Formal printed report",
                "Static PNG",
                "One controlled message",
              ],
            },
            {
              cellsAr: [
                "بيانات ضخمة متداخلة",
                "تفاعلي بتكبير وتصفية",
                "الثابت يعمى",
              ],
              cellsEn: [
                "Huge overlapping data",
                "Interactive zoom/filter",
                "Static blinds",
              ],
            },
            {
              cellsAr: [
                "جمهور عام ورسالة واحدة",
                "ثابت واضح",
                "لا عبء استكشاف",
              ],
              cellsEn: [
                "General audience, one message",
                "Clear static",
                "No exploration burden",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "خطوط ملونة وتلميح غني وتصفية",
          en: "Colored lines, rich hover, and filtering",
        },
        paragraphs: {
          ar: [
            "color باسم عمود يفصل السلاسل بألوان ووسيلة إيضاح قابلة للنقر للتصفية.",
            "hover_data يضيف أعمدة للتلميح كعدد الطلبات بجانب المبيعات.",
          ],
          en: [
            "color by column name splits series with colors and a clickable legend for filtering.",
            "hover_data adds columns to the tooltip, like order count beside sales.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'df2 = pd.DataFrame({\n    "day": [1, 2, 3, 1, 2, 3],\n    "branch": ["A", "A", "A", "B", "B", "B"],\n    "sales": [10, 14, 13, 8, 9, 12],\n    "orders": [5, 7, 6, 4, 5, 6],\n})\nfig = px.line(df2, x="day", y="sales", color="branch",\n              markers=True, hover_data=["orders"],\n              title="Daily sales by branch")\nfig.write_html("interactive-lines.html")\nprint("saved interactive-lines.html")',
          explanation: {
            ar: "(1) بناء جدول طويل. (2) أيام مكررة لكل فرع. (3) عمود الفرع. (4) مبيعات. (5) طلبات للتلميح. (6) إغلاق. (7)(8)(9) خطوط ملونة بنقاط وتلميح غني وعنوان. (10) حفظ HTML. (11) تأكيد.",
            en: "(1) Build long table. (2) Days repeated per branch. (3) Branch column. (4) Sales. (5) Orders for tooltip. (6) Close. (7)(8)(9) Colored lines with markers, rich hover, title. (10) Save HTML. (11) Confirm.",
          },
          expectedOutput: "saved interactive-lines.html",
        },
      },
      {
        title: {
          ar: "مبعثر تفاعلي وتكبير منطقة مزدحمة",
          en: "Interactive scatter and zooming a crowded region",
        },
        paragraphs: {
          ar: [
            "نقاط كثيرة متداخلة: التكبير بالسحب وتلميح كل نقطة يجعل الاستكشاف ممكنًا حيث الثابت يعمى.",
            "اضبط محاور افتراضية كاملة صادقة؛ التكبير اختيار قارئ لا إخفاء منك.",
          ],
          en: [
            "Many overlapping points: drag-zoom and per-point hover make exploration possible where static blinds.",
            "Set honest full default axes; zoom is the reader's choice, not your hiding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'df3 = pd.DataFrame({\n    "price": [10, 15, 20, 25, 30],\n    "quantity": [90, 75, 70, 55, 45],\n    "product": ["A", "B", "C", "D", "E"],\n})\nfig = px.scatter(df3, x="price", y="quantity",\n                 hover_name="product",\n                 title="Price vs quantity (drag to zoom)")\nfig.write_html("interactive-scatter.html")\nprint("saved interactive-scatter.html")',
          explanation: {
            ar: "(1) بناء جدول. (2) أسعار. (3) كميات. (4) أسماء منتجات للتلميح. (5) إغلاق. (6)(7)(8) مبعثر تفاعلي باسم في التلميح وعنوان يدعو للتكبير. (9) حفظ. (10) تأكيد.",
            en: "(1) Build table. (2) Prices. (3) Quantities. (4) Product names for hover. (5) Close. (6)(7)(8) Interactive scatter with hover name and zoom-inviting title. (9) Save. (10) Confirm.",
          },
          expectedOutput: "saved interactive-scatter.html",
        },
      },
      {
        title: {
          ar: "تفاعل يجيب سؤالًا ثانيًا لا يخفي رسالة أولى",
          en: "Interaction answering a second question, not hiding the first message",
        },
        paragraphs: {
          ar: [
            "رسم تفاعلي Plotly بتلميح عند تمرير وتصفية وتكبير يناسب استكشافًا وبيانات كثيفة وجمهورًا يحفر بنفسه. لكن رسالة أولى يجب تظهر بلا تفاعل؛ إن احتاج قارئ نقرًا ليفهم نقطة أساسية فتصميم فاشل. في الكود إعداد رسم تفاعلي ببيانات وتلميح غني بوحدات وسياق؛ تلميح يعرض قيمة ونسبة ومقارنة لا تكرار محور. واختبر على هاتف: تمرير لا يوجد لمسًا، فبديل نقر وجدول بيانات مرافق.",
            "وأداء تفاعل ببيانات مجمعة مسبقًا ونقاط معقولة العدد، فمئة ألف نقطة خام تبطئ متصفحًا وتخفي نمطًا. وتصفية بافتراضيات ذات معنى وحالة رابط قابلة مشاركة إن أمكن. وتفاعل لأجل استعراض مكتبة يشتت قرارًا؛ اسأل ما سؤال ثانٍ يجيبه تفاعل لا يجيبه ثابت؟ إن لا جواب فرسم ثابت أسرع وأصدق وأسهل طباعة وأرشفة.",
          ],
          en: [
            "An interactive Plotly chart with hover tooltip, filtering, and zoom suits exploration, dense data, and an audience digging themselves. But the first message must appear without interaction; if a reader needs clicking to understand a core point, design failed. The code sets up an interactive chart with data and a rich tooltip with units and context; a tooltip shows value, percentage, and comparison, not axis repetition. Test on a phone: hover does not exist by touch, so a tap alternative and accompanying data table.",
            "Interaction performance with pre-aggregated data and a reasonable point count, because a hundred thousand raw points slow a browser and hide pattern. Filtering with meaningful defaults and shareable link state if possible. Interaction for library showmanship distracts a decision; ask what second question interaction answers that static does not? If no answer, a static chart is faster, honester, and easier to print and archive.",
          ],
        },
        code: {
          language: "python",
          snippet: "points = [(\"Sat\", 96, \"39% weekend share\"), (\"Sun\", 64, \"weekend\"),\n          (\"Mon\", 42, \"weekday\")]\nfor day, orders, note in points:\n    tooltip = f\"{day}: {orders} orders ({note})\"\n    print(\"hover tooltip ->\", tooltip)\nprint(\"first message visible without hovering: Saturday is peak\")",
          explanation: {
            ar: "تلميحات غنية بقيمة وسياق تضيف طبقة ثانية، ورسالة ذروة سبت ظاهرة بلا أي تفاعل.",
            en: "Rich tooltips with value and context add a second layer, and Saturday's peak message is visible without any interaction.",
          },
          expectedOutput: "hover tooltip -> Sat: 96 orders (39% weekend share)\nhover tooltip -> Sun: 64 orders (weekend)\nhover tooltip -> Mon: 42 orders (weekday)\nfirst message visible without hovering: Saturday is peak",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسالة لا تفهم إلا بتفاعل",
          en: "Mistake: message requiring interaction",
        },
        body: {
          ar: "الافتراضي كامل صادق والتفاعل إضافة استكشاف.",
          en: "Default complete and honest; interaction is extra.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفاعلي لطباعة",
          en: "Mistake: interactive for print",
        },
        body: {
          ar: "الورق لا يمرّر؛ صدّر ثابتًا للتقارير المطبوعة.",
          en: "Paper cannot hover; export static for print.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تلميح يعرض كل الأعمدة",
          en: "Mistake: tooltip showing every column",
        },
        body: {
          ar: "اختر ما يفيد القارئ فقط في hover_data.",
          en: "Pick only reader-useful hover_data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أعمدة تفاعلية مدن",
          en: "Interactive city bars",
        },
        prompt: {
          ar: "ابن أعمدة Plotly لمبيعات ثلاث مدن واحفظ HTML.",
          en: "Build Plotly bars for three cities' sales and save HTML.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import pandas as pd, plotly.express as px\ndf = pd.DataFrame({"city": ["A","B","C"],\n                   "sales": [90, 55, 40]})\nfig = px.bar(df, x="city", y="sales", title="Sales by city")\nfig.write_html("cities.html")\nprint("saved cities.html")',
          explanation: {
            ar: "نفس نمط الدرس ببيانات مدن.",
            en: "Same lesson pattern with city data.",
          },
        },
      },
      {
        title: {
          ar: "قرار صيغة",
          en: "Format decision",
        },
        prompt: {
          ar: "لثلاثة مواقف اختر تفاعليًا أو ثابتًا واطبع: عرض مجلس، تحليل ذاتي، ملصق مطبوع.",
          en: "For three situations choose interactive/static and print: board deck, self-analysis, printed poster.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'choices = ["static", "interactive", "static"]\nfor choice in choices:\n    print(choice)',
          explanation: {
            ar: "المجلس والملصق ثابتان والتحليل الذاتي تفاعلي.",
            en: "Board and poster static; self-analysis interactive.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تلميح وتصفية وتكبير بيد القارئ",
      "Plotly Express أوامر قصيرة من DataFrame",
      "الافتراضي صادق كامل دائمًا",
      "ثابت للطباعة وتفاعلي للاستكشاف",
    ],
    takeawaysEn: [
      "Hover, filter, zoom in reader's hands",
      "Plotly Express: short commands from DataFrame",
      "Default view always honest and complete",
      "Static for print, interactive for exploration",
    ],
    glossary: [
      {
        term: "Interactive Chart",
        termAr: "الرسم التفاعلي",
        definition: {
          ar: "رسم يستجيب لمرور ونقر وتكبير القارئ.",
          en: "Chart responding to reader hover/click/zoom.",
        },
      },
      {
        term: "Hover Tooltip",
        termAr: "تلميح المرور",
        definition: {
          ar: "صندوق قيم يظهر عند مرور المؤشر.",
          en: "Value box appearing on cursor hover.",
        },
      },
      {
        term: "Plotly Express",
        termAr: "واجهة Plotly المختصرة",
        definition: {
          ar: "أوامر قصيرة لرسوم تفاعلية من جدول.",
          en: "Short commands for interactive charts from a table.",
        },
      },
      {
        term: "Filter",
        termAr: "التصفية",
        definition: {
          ar: "إخفاء أو إظهار سلاسل باختيار القارئ.",
          en: "Hiding/showing series by reader choice.",
        },
      },
    ],
    code: 'import pandas as pd\nimport plotly.express as px\ndf = pd.DataFrame({\n    "product": ["Coffee", "Tea", "Juice"],\n    "sales": [50, 30, 20],\n})\nfig = px.bar(df, x="product", y="sales",\n             title="Items sold today")\nfig.write_html("interactive-bars.html")\nprint("saved interactive-bars.html")',
    quiz: [
      {
        questionAr: "نقر اسم سلسلة في وسيلة إيضاح Plotly:",
        questionEn: "Clicking a series name in Plotly's legend:",
        optionsAr: [
          "يخفيها أو يظهرها تصفية",
          "يحذف البيانات",
          "يحفظ الصورة",
          "يغير العنوان",
        ],
        optionsEn: [
          "Hides/shows it as a filter",
          "Deletes data",
          "Saves image",
          "Changes title",
        ],
        answer: 0,
        explanationAr: "تصفية تفاعلية بيد القارئ.",
        explanationEn: "Interactive filtering by reader.",
      },
      {
        questionAr: "تقرير مطبوع رسمي برسالة واحدة. الأفضل:",
        questionEn: "Formal printed report, one message. Best:",
        optionsAr: ["تفاعلي HTML", "ثابت واضح PNG", "دائرة متحركة", "بلا رسم"],
        optionsEn: [
          "Interactive HTML",
          "Clear static PNG",
          "Animated pie",
          "No chart",
        ],
        answer: 1,
        explanationAr: "الورق لا يتفاعل.",
        explanationEn: "Paper does not interact.",
      },
      {
        questionAr: "العرض الافتراضي لرسم تفاعلي يجب أن:",
        questionEn: "An interactive chart's default view must:",
        optionsAr: [
          "يخفي نصف البيانات",
          "يبدأ مكبرًا مضخمًا",
          "يكون كاملًا صادقًا يفهم وحده",
          "بلا عنوان",
        ],
        optionsEn: [
          "Hide half the data",
          "Start zoomed exaggerating",
          "Be complete, honest, understood alone",
          "Have no title",
        ],
        answer: 2,
        explanationAr: "التفاعل إضافة لا شرط فهم.",
        explanationEn: "Interaction is extra, not a comprehension condition.",
      },
      {
        questionAr: "hover_data وظيفته:",
        questionEn: "hover_data's job:",
        optionsAr: [
          "تلوين الأعمدة",
          "حفظ HTML",
          "ترتيب الصفوف",
          "إضافة أعمدة مفيدة لتلميح المرور",
        ],
        optionsEn: [
          "Color bars",
          "Save HTML",
          "Sort rows",
          "Add useful columns to hover tooltip",
        ],
        answer: 3,
        explanationAr: "تلميح غني بما يفيد فقط.",
        explanationEn: "Rich tooltip with only what's useful.",
      },
    ],
  },
  {
    slug: "dashboards-streamlit",
    titleAr:
      "لوحات المعلومات (Dashboards) بـStreamlit: مؤشرات وفلاتر ورسوم حية",
    titleEn: "Dashboards with Streamlit: KPIs, filters, and live charts",
    summaryAr:
      "تبني لوحة معلومات ويب بـPython فقط: مؤشرات أداء رئيسية أعلى، فلاتر جانبية، رسوم تتحدث مع الاختيار، وتشغلها محليًا وتشاركها.",
    summaryEn:
      "Build a web dashboard in pure Python: KPI cards on top, sidebar filters, charts updating with selections; run it locally and share it.",
    duration: "85 دقيقة",
    source: "https://docs.streamlit.io/get-started/fundamentals/main-concepts",
    prerequisitesAr: [
      "الدرس السابق: الرسوم التفاعلية (Interactive Charts) بـPlotly: تلميح وتصفية وتكبير.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Interactive charts with Plotly: hover, filtering, and zoom.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "شرح لوحة المعلومات ومؤشر الأداء KPI",
      "تثبيت Streamlit وتشغيل أول لوحة",
      "بطاقات مؤشرات أعلى اللوحة",
      "فلتر جانبي يحدث الرسوم",
      "تخطيط أعمدة وترتيب قراءة",
    ],
    objectivesEn: [
      "Explain dashboards and KPIs",
      "Install Streamlit and run a first dashboard",
      "KPI cards at the top",
      "Sidebar filter updating charts",
      "Column layout and reading order",
    ],
    explanationAr: [
      "لوحة المعلومات (Dashboard) صفحة واحدة تجمع مؤشرات ورسومًا لمتابعة حالة عمل بنظرة وتحديث دوري. ليست تقرير قصة؛ هي غرفة مراقبة قرارات متكررة.",
      "مؤشر الأداء الرئيسي (KPI) رقم واحد مهم يقارن بهدف أو فترة سابقة: مبيعات اليوم مقابل أمس بنسبة تغير. بلا مقارنة الرقم وحده صامت.",
      "Streamlit مكتبة تحول سكربت Python لصفحة ويب تفاعلية: كل تفاعل يعيد تشغيل السكربت من الأعلى بقيم الفلاتر الجديدة. تكتب Python فقط بلا HTML أو JavaScript.",
      "ترتيب القراءة: مؤشرات أعلى، فلاتر جانبًا، رسم رئيسي وسطًا، تفاصيل أسفل. القارئ يبدأ بالخلاصة ثم يغوص عند الحاجة.",
    ],
    explanationEn: [
      "A dashboard is one page gathering indicators and charts to monitor a business at a glance with periodic updates. Not a story report; a control room for repeated decisions.",
      "A KPI is one important number compared with a target or previous period: today's sales vs yesterday with percent change. Without comparison a lone number is silent.",
      "Streamlit turns a Python script into an interactive web page: each interaction reruns the script top-down with new filter values. You write only Python, no HTML or JavaScript.",
      "Reading order: KPIs top, filters side, main chart center, details below. Readers start with the summary and dive when needed.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أول لوحة",
          en: "Start here: easy example first — first dashboard",
        },
        paragraphs: {
          ar: [
            "ثبّت streamlit بـpip واحفظ app.py وشغّله بـstreamlit run app.py فيفتح متصفحك محليًا.",
            "غيّر عنوان اللوحة واحفظ؛ Streamlit يعرض إعادة التشغيل فورًا.",
          ],
          en: [
            "Install streamlit with pip, save app.py, run streamlit run app.py; your browser opens locally.",
            "Change the dashboard title and save; Streamlit offers instant rerun.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import streamlit as st\nimport pandas as pd\nst.title("Sales dashboard")\ndf = pd.DataFrame({\n    "product": ["Coffee", "Tea", "Juice"],\n    "sales": [50, 30, 20],\n})\nst.bar_chart(df.set_index("product"))\nst.write("Total items:", int(df["sales"].sum()))',
          explanation: {
            ar: "(1) استيراد Streamlit باسم st. (2) Pandas للجدول. (3) عنوان اللوحة. (4) بناء جدول. (5) منتجات. (6) مبيعات. (7) إغلاق. (8) bar_chart يرسم أعمدة تفاعلية من الجدول. (9) كتابة المجموع على الصفحة.",
            en: "(1) Import Streamlit as st. (2) Pandas for table. (3) Dashboard title. (4) Build table. (5) Products. (6) Sales. (7) Close. (8) bar_chart draws interactive bars from table. (9) Write total on page.",
          },
          expectedOutput: "Total items: 100  (shown on the web page)",
        },
        table: {
          title: {
            ar: "قرار: عناصر لوحة ناجحة",
            en: "Decision: successful dashboard elements",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["أعلى الصفحة", "بطاقات KPI بمقارنة", "خلاصة بنظرة"],
              cellsEn: [
                "Top of page",
                "KPI cards with comparison",
                "Summary at a glance",
              ],
            },
            {
              cellsAr: ["جانب الصفحة", "فلاتر قليلة واضحة", "تحكم بلا ازدحام"],
              cellsEn: [
                "Page side",
                "Few clear filters",
                "Control without clutter",
              ],
            },
            {
              cellsAr: ["وسط الصفحة", "رسم رئيسي واحد", "سؤال اللوحة الأساسي"],
              cellsEn: [
                "Page center",
                "One main chart",
                "Dashboard's core question",
              ],
            },
            {
              cellsAr: ["أسفل الصفحة", "جدول تفاصيل ومصدر", "غوص عند الحاجة"],
              cellsEn: [
                "Page bottom",
                "Detail table and source",
                "Dive when needed",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "بطاقات مؤشرات بمقارنة",
          en: "KPI cards with comparison",
        },
        paragraphs: {
          ar: [
            "st.metric يعرض رقمًا ودلتا تغير عن فترة سابقة في بطاقة. ثلاث بطاقات في أعمدة أعلى اللوحة.",
            "دلتا موجبة خضراء وسالبة حمراء افتراضيًا؛ انتبه لمعنى الاتجاه في مؤشرات كالتكلفة.",
          ],
          en: [
            "st.metric shows a number and change delta vs previous period in a card. Three cards in columns atop the dashboard.",
            "Positive delta green, negative red by default; mind direction meaning for metrics like cost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'col1, col2, col3 = st.columns(3)\ncol1.metric("Sales today", "120", "+20 vs yesterday")\ncol2.metric("Orders", "45", "+5")\ncol3.metric("Avg order", "2.7", "-0.3")\nst.caption("Updated: today 09:00, source: shop log")',
          explanation: {
            ar: "(1) ثلاثة أعمدة تخطيط. (2) بطاقة مبيعات بدلتا موجبة. (3) بطاقة طلبات. (4) بطاقة متوسط بدلتا سالبة. (5) تعليق مصدر ووقت تحديث أسفل المؤشرات.",
            en: "(1) Three layout columns. (2) Sales card with positive delta. (3) Orders card. (4) Average card with negative delta. (5) Source/update caption under KPIs.",
          },
          expectedOutput: "Three KPI cards across the top of the page",
        },
      },
      {
        title: {
          ar: "فلتر جانبي يحدث الرسم",
          en: "Sidebar filter updating the chart",
        },
        paragraphs: {
          ar: [
            "selectbox في الشريط الجانبي يختار فرعًا فيصفى الجدول ويتحدث الرسم والمؤشرات عند إعادة التشغيل التلقائية.",
            "أضف خيار «الكل» افتراضيًا حتى يبدأ القارئ بالصورة الكاملة الصادقة.",
          ],
          en: [
            "A sidebar selectbox picks a branch; the table filters and chart/KPIs update on automatic rerun.",
            "Add an 'All' default so readers start with the complete honest picture.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'data = pd.DataFrame({\n    "branch": ["A", "A", "B", "B"],\n    "product": ["Coffee", "Tea", "Coffee", "Tea"],\n    "sales": [50, 30, 40, 35],\n})\nchoice = st.sidebar.selectbox("Branch", ["All", "A", "B"])\nview = data if choice == "All" else data[data["branch"] == choice]\nst.metric("Items", int(view["sales"].sum()))\nst.bar_chart(view.groupby("product")["sales"].sum())',
          explanation: {
            ar: "(1) بناء جدول فروع. (2) فرع كل صف. (3) منتج. (4) مبيعات. (5) إغلاق. (6) قائمة اختيار جانبية. (7) تصفية الجدول حسب الاختيار أو الكل. (8) مؤشر مجموع المصفى. (9) رسم مجمع حسب المنتج يتحدث مع الفلتر.",
            en: "(1) Build branch table. (2) Branch per row. (3) Product. (4) Sales. (5) Close. (6) Sidebar selectbox. (7) Filter table by choice or all. (8) Filtered total KPI. (9) Product-aggregated chart updating with filter.",
          },
          expectedOutput: "Choosing branch B shows Items: 75",
        },
      },
      {
        title: {
          ar: "لوحة Streamlit بمؤشرات أولًا وفلاتر محدودة",
          en: "Streamlit dashboard with indicators first and limited filters",
        },
        paragraphs: {
          ar: [
            "لوحة معلومات Streamlit تجيب أسئلة متكررة ببيانات محدثة: مؤشرات رئيسة أعلى بسياق مقارنة بفترة سابقة وهدف، ثم رسوم تفصيل، وفلاتر محدودة بتاريخ وفئة. في الكود حساب مؤشرات بسياق؛ رقم بلا مقارنة نصف معلومة، فطلبات اليوم بجانب تغير عن أسبوع ماضٍ وهدف. وافتراضيات فلاتر تري صورة كاملة أولًا لا شاشة فارغة تنتظر اختيارًا. كل فلتر إضافي تعقيد واختبار، فيبرر بسؤال مستخدم متكرر.",
            "وبيانات لوحة بمصدر وتحديث أخير معلن، فقرار على بيانات قديمة بلا علم خطر. وتخزين مؤقت لاستعلامات ثقيلة وحدود صفوف حتى لا تنهار لوحة بفلتر واسع. وصلاحيات وصول لبيانات حساسة لا تعتمد إخفاء رابط. لوحة ناجحة تستبدل تقارير يدوية متكررة وتقاس بزمن إجابة سؤال، لا بعدد رسومها وفلاترها.",
          ],
          en: [
            "A Streamlit dashboard answers repeated questions with updated data: key indicators on top with comparison context to previous period and goal, then detail charts, and limited date and category filters. The code calculates indicators with context; a number without comparison is half information, so today's orders beside change from last week and goal. Filter defaults show the full picture first, not an empty screen awaiting selection. Every extra filter is complexity and testing, justified by a repeated user question.",
            "Dashboard data with source and declared last update, because deciding on old data unknowingly is danger. Caching for heavy queries and row limits so a wide filter does not collapse the dashboard. Access permissions for sensitive data do not rely on hiding a link. A successful dashboard replaces repeated manual reports and is measured by question-answer time, not chart and filter count.",
          ],
        },
        code: {
          language: "python",
          snippet: "today, last_week_same_day, goal = 96, 84, 100\nprint(f\"orders today: {today}\")\nprint(f\"vs last week: {(today-last_week_same_day)/last_week_same_day:+.0%}\")\nprint(f\"vs goal: {today/goal:.0%} of {goal}\")\nprint(\"data updated: today 09:00, source: orders table\")",
          explanation: {
            ar: "مؤشر بسياق مقارنة وهدف وتحديث معلن يجيب هل نحن بخير في ثوانٍ، لا رقم معزول يخمن معناه.",
            en: "An indicator with comparison context, goal, and declared update answers are-we-okay in seconds, not an isolated number whose meaning is guessed.",
          },
          expectedOutput: "orders today: 96\nvs last week: +14%\nvs goal: 96% of 100\ndata updated: today 09:00, source: orders table",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مؤشر بلا مقارنة",
          en: "Mistake: KPI without comparison",
        },
        body: {
          ar: "رقم وحده صامت؛ دلتا أو هدف دائمًا.",
          en: "A lone number is silent; always delta or target.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فلاتر كثيرة تربك",
          en: "Mistake: too many confusing filters",
        },
        body: {
          ar: "ابدأ بفلترين أو ثلاثة أساسية فقط.",
          en: "Start with two or three essential filters.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة بلا وقت تحديث ومصدر",
          en: "Mistake: dashboard without update time/source",
        },
        body: {
          ar: "قارئ يظنها حية وهي قديمة؛ اكتب الوقت والمصدر.",
          en: "Readers assume live while stale; state time and source.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "لوحة مصغرة",
          en: "Mini dashboard",
        },
        prompt: {
          ar: "لوحة بعنوان وبطاقتي مؤشر ورسم أعمدة من جدول صغير.",
          en: "Dashboard with title, two KPI cards, and bar chart from a small table.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import streamlit as st, pandas as pd\nst.title("My shop")\ndf = pd.DataFrame({"p": ["A", "B"], "s": [70, 30]})\nc1, c2 = st.columns(2)\nc1.metric("Total", int(df["s"].sum()))\nc2.metric("Top share", "70%")\nst.bar_chart(df.set_index("p"))',
          explanation: {
            ar: "شغّل بـstreamlit run app.py وافتح المتصفح.",
            en: "Run streamlit run app.py and open the browser.",
          },
        },
      },
      {
        title: {
          ar: "فلتر منتج",
          en: "Product filter",
        },
        prompt: {
          ar: "أضف فلتر منتج جانبيًا يحدث مجموع المبيعات المعروض.",
          en: "Add a sidebar product filter updating displayed total sales.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'choice = st.sidebar.selectbox("Product", ["All", "Coffee", "Tea"])\nview = data if choice == "All" else data[data["product"] == choice]\nst.write("Items:", int(view["sales"].sum()))',
          explanation: {
            ar: "يعتمد على جدول data من قسم الدرس الثالث.",
            en: "Uses the data table from the lesson's third section.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لوحة غرفة مراقبة لا تقرير قصة",
      "KPI بمقارنة دلتا أو هدف دائمًا",
      "Streamlit Python فقط بلا ويب يدوي",
      "مؤشرات أعلى وفلاتر جانبًا وتفاصيل أسفل",
    ],
    takeawaysEn: [
      "Dashboard is a control room, not a story report",
      "KPI always with delta or target comparison",
      "Streamlit is pure Python, no manual web",
      "KPIs top, filters side, details below",
    ],
    glossary: [
      {
        term: "Dashboard",
        termAr: "لوحة المعلومات",
        definition: {
          ar: "صفحة مؤشرات ورسوم لمتابعة حالة بنظرة.",
          en: "One page of indicators/charts monitoring status at a glance.",
        },
      },
      {
        term: "KPI",
        termAr: "مؤشر الأداء الرئيسي",
        definition: {
          ar: "رقم مهم مقارن بهدف أو فترة سابقة.",
          en: "Key number compared with target or previous period.",
        },
      },
      {
        term: "Streamlit",
        termAr: "مكتبة لوحات Python",
        definition: {
          ar: "تحول سكربت Python لصفحة ويب تفاعلية.",
          en: "Turns a Python script into an interactive web page.",
        },
      },
      {
        term: "Sidebar Filter",
        termAr: "الفلتر الجانبي",
        definition: {
          ar: "أداة اختيار جانبية تصفي العرض.",
          en: "Side selection tool filtering the view.",
        },
      },
    ],
    code: 'import streamlit as st\nimport pandas as pd\nst.title("Sales dashboard")\ndf = pd.DataFrame({\n    "product": ["Coffee", "Tea", "Juice"],\n    "sales": [50, 30, 20],\n})\nst.bar_chart(df.set_index("product"))\nst.write("Total items:", int(df["sales"].sum()))',
    quiz: [
      {
        questionAr: "مؤشر مبيعات 120 وحده بلا دلتا أو هدف:",
        questionEn: "Sales KPI 120 alone, no delta/target:",
        optionsAr: [
          "نجاح مؤكد",
          "رقم صامت لا يقيم",
          "فشل مؤكد",
          "معدل لكل فرد",
        ],
        optionsEn: [
          "Certain success",
          "Silent number, cannot judge",
          "Certain failure",
          "Per-person rate",
        ],
        answer: 1,
        explanationAr: "المقارنة تعطي المعنى.",
        explanationEn: "Comparison gives meaning.",
      },
      {
        questionAr: "Streamlit عند تغيير فلتر:",
        questionEn: "When a Streamlit filter changes:",
        optionsAr: [
          "يحذف البيانات",
          "يحفظ PNG",
          "يعيد تشغيل السكربت بقيم جديدة",
          "يغلق الصفحة",
        ],
        optionsEn: [
          "Deletes data",
          "Saves PNG",
          "Reruns script with new values",
          "Closes page",
        ],
        answer: 2,
        explanationAr: "نموذج إعادة التشغيل من الأعلى.",
        explanationEn: "Top-down rerun model.",
      },
      {
        questionAr: "ترتيب لوحة قراءة سليم:",
        questionEn: "Sound dashboard reading order:",
        optionsAr: [
          "تفاصيل أعلى ومؤشرات أسفل",
          "فلاتر وسطًا فقط",
          "رسوم بلا مؤشرات",
          "مؤشرات أعلى وفلاتر جانبًا ورسم وسطًا",
        ],
        optionsEn: [
          "Details top, KPIs bottom",
          "Filters center only",
          "Charts without KPIs",
          "KPIs top, filters side, chart center",
        ],
        answer: 3,
        explanationAr: "خلاصة ثم غوص.",
        explanationEn: "Summary then dive.",
      },
      {
        questionAr: "لوحة بلا وقت تحديث خطرها:",
        questionEn: "Dashboard without update time risks:",
        optionsAr: [
          "ظن بيانات قديمة حية",
          "بطء الرسم",
          "ألوان باهتة",
          "حجم ملف",
        ],
        optionsEn: [
          "Stale data assumed live",
          "Slow chart",
          "Pale colors",
          "File size",
        ],
        answer: 0,
        explanationAr: "الوقت والمصدر ثقة.",
        explanationEn: "Time and source are trust.",
      },
    ],
  },
  {
    slug: "dashboard-design-performance-sharing",
    titleAr: "تصميم اللوحات وأداؤها ومشاركتها: تخزين مؤقت وعربي RTL وإتاحة",
    titleEn:
      "Dashboard design, performance, and sharing: caching, Arabic RTL, and accessibility",
    summaryAr:
      "تصمم لوحة سريعة مقروءة: تخزين مؤقت للبيانات، تحديث مجدول، عناوين عربية واتجاه RTL، تباين وخطوط، ونشر آمن بلا أسرار.",
    summaryEn:
      "Design a fast readable dashboard: data caching, scheduled refresh, Arabic titles and RTL direction, contrast and fonts, and safe publishing without secrets.",
    duration: "95 دقيقة",
    source: "https://docs.streamlit.io/develop/concepts/architecture/caching",
    prerequisitesAr: [
      "الدرس السابق: لوحات المعلومات (Dashboards) بـStreamlit: مؤشرات وفلاتر ورسوم حية.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Dashboards with Streamlit: KPIs, filters, and live charts.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "تخزين مؤقت لقراءة بيانات ثقيلة",
      "تحديث مجدول وعرض وقت آخر تحديث",
      "عناوين عربية واتجاه RTL في اللوحة",
      "تباين وخطوط وإتاحة لوحة",
      "نشر آمن بلا أسرار في الشيفرة",
    ],
    objectivesEn: [
      "Cache heavy data loading",
      "Scheduled refresh and last-updated display",
      "Arabic titles and RTL in the dashboard",
      "Dashboard contrast, fonts, accessibility",
      "Safe publishing without secrets in code",
    ],
    explanationAr: [
      "التخزين المؤقت (Caching) حفظ نتيجة قراءة أو حساب ثقيل لإعادة استخدامها بدل تكرارها كل تفاعل. في Streamlit يزين الدالة بـst.cache_data فيسرع اللوحة كثيرًا.",
      "الاتجاه من اليمين لليسار (RTL) ترتيب واجهة العربية: تبدأ القراءة يمينًا. عناوين عربية بخط واضح وأرقام ووحدات مفهومة، ورسوم بأسماء عربية عند جمهور عربي.",
      "أداء اللوحة (Performance) زمن انتظار القارئ: بيانات مجمعة مسبقًا بدل خام ضخم، ورسوم بعدد نقاط معقول، وتحميل كسول للتفاصيل. لوحة بطيئة لا تستخدم مهما جملت.",
      "النشر الآمن (Safe Publishing): أسرار ككلمات مرور قواعد البيانات في متغيرات بيئة أو مدير أسرار لا في الشيفرة أو Git، وصلاحيات وصول لمن يحتاج فقط، وبيانات أفراد مجمعة لا مكشوفة.",
    ],
    explanationEn: [
      "Caching stores a heavy load/computation result for reuse instead of repeating it each interaction. In Streamlit, decorating with st.cache_data speeds dashboards greatly.",
      "RTL is Arabic interface direction: reading starts from the right. Arabic titles in a clear font, understandable numbers/units, and Arabic chart labels for Arabic audiences.",
      "Dashboard performance is reader wait time: pre-aggregated data instead of huge raw, reasonable point counts, lazy detail loading. A slow dashboard goes unused however pretty.",
      "Safe publishing: secrets like database passwords in environment variables or a secret manager, never code or Git; access only for those who need it; individual data aggregated, not exposed.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تخزين مؤقت",
          en: "Start here: easy example first — caching",
        },
        paragraphs: {
          ar: [
            "دالة قراءة مزينة بـcache_data تنفذ مرة ثم تعيد النتيجة المحفوظة عند كل تفاعل.",
            "ttl يحدد عمر التخزين بالثواني حتى لا تقدم البيانات للأبد.",
          ],
          en: [
            "A load function decorated with cache_data runs once, then returns the stored result each interaction.",
            "ttl sets cache lifetime in seconds so data does not go stale forever.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import streamlit as st\nimport pandas as pd\n\n@st.cache_data(ttl=3600)\ndef load_sales():\n    return pd.DataFrame({\n        "product": ["Coffee", "Tea"],\n        "sales": [50, 30],\n    })\n\ndf = load_sales()\nst.title("لوحة المبيعات")\nst.bar_chart(df.set_index("product"))\nst.caption("آخر تحديث: اليوم 09:00")',
          explanation: {
            ar: "(1)(2) استيراد Streamlit وPandas. (3) فراغ. (4) مزين التخزين المؤقت بعمر ساعة. (5) تعريف دالة القراءة. (6) إرجاع جدول. (7) منتجات. (8) مبيعات. (9) إغلاق الجدول. (10) فراغ. (11) استدعاء يستخدم المحفوظ. (12) عنوان عربي. (13) رسم أعمدة. (14) وقت تحديث عربي.",
            en: "(1)(2) Import Streamlit/Pandas. (3) Blank. (4) Cache decorator, one-hour TTL. (5) Define load function. (6) Return table. (7) Products. (8) Sales. (9) Close table. (10) Blank. (11) Call uses cached result. (12) Arabic title. (13) Bar chart. (14) Arabic update time.",
          },
          expectedOutput: "Dashboard loads instantly after the first run",
        },
        table: {
          title: {
            ar: "قرار: لوحة سريعة آمنة مقروءة",
            en: "Decision: fast, safe, readable dashboard",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قراءة ثقيلة متكررة",
                "تخزين مؤقت بـttl",
                "سرعة مع حداثة",
              ],
              cellsEn: [
                "Repeated heavy load",
                "Cache with ttl",
                "Speed with freshness",
              ],
            },
            {
              cellsAr: ["بيانات ضخمة", "تجميع مسبق قبل الرسم", "متصفح خفيف"],
              cellsEn: [
                "Huge data",
                "Pre-aggregate before charting",
                "Light browser",
              ],
            },
            {
              cellsAr: [
                "جمهور عربي",
                "عناوين عربية وRTL وخط واضح",
                "قراءة طبيعية",
              ],
              cellsEn: [
                "Arabic audience",
                "Arabic titles, RTL, clear font",
                "Natural reading",
              ],
            },
            {
              cellsAr: [
                "سر قاعدة بيانات",
                "متغير بيئة/مدير أسرار",
                "لا أسرار في Git",
              ],
              cellsEn: [
                "Database secret",
                "Environment/secret manager",
                "No secrets in Git",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "تجميع مسبق لبيانات كبيرة",
          en: "Pre-aggregating big data",
        },
        paragraphs: {
          ar: [
            "مليون صف خام لا يرسل للمتصفح؛ جمّع في Pandas لقيم لكل فئة ثم ارسم الملخص الصغير.",
            "قارن حجم الخام والملخص واطبعهما لتشعر بالفرق.",
          ],
          en: [
            "A million raw rows should not ship to the browser; aggregate in Pandas to per-category values and chart the small summary.",
            "Compare raw vs summary size and print both to feel the difference.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\nrng = np.random.default_rng(7)\nraw = pd.DataFrame({\n    "product": rng.choice(["Coffee", "Tea", "Juice"], 100000),\n    "sales": rng.integers(1, 5, 100000),\n})\nsummary = raw.groupby("product")["sales"].sum().reset_index()\nprint("raw rows:", len(raw))\nprint(summary)',
          explanation: {
            ar: "(1) NumPy للعشوائية المضبوطة. (2) مولد ببذرة ثابتة لتكرار النتيجة. (3) جدول خام كبير. (4) منتجات عشوائية مئة ألف. (5) مبيعات صغيرة عشوائية. (6) إغلاق. (7) تجميع لثلاثة صفوف ملخصة. (8) حجم الخام. (9) عرض الملخص الجاهز للرسم.",
            en: "(1) NumPy for controlled randomness. (2) Seeded generator for reproducibility. (3) Big raw table. (4) 100k random products. (5) Small random sales. (6) Close. (7) Aggregate to three summary rows. (8) Raw size. (9) Show chart-ready summary.",
          },
          expectedOutput:
            "raw rows: 100000\n  product  sales\n0  Coffee  83053\n1   Juice  84424\n2     Tea  82515",
        },
      },
      {
        title: {
          ar: "أسرار من البيئة لا الشيفرة",
          en: "Secrets from environment, not code",
        },
        paragraphs: {
          ar: [
            "اقرأ سرًا من متغير بيئة ولا تطبعه ولا تحفظه في Git. في النشر السحابي مدير أسرار المنصة مكانه.",
            "إن غاب المتغير أوقف برسالة واضحة بدل سر افتراضي مكشوف.",
          ],
          en: [
            "Read a secret from an environment variable; never print it or commit it. In cloud publishing, the platform secret manager is its home.",
            "If the variable is missing, stop with a clear message instead of an exposed default secret.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import os\napi_key = os.environ.get("SHOP_API_KEY")\nif not api_key:\n    print("Missing SHOP_API_KEY environment variable")\nelse:\n    print("API key loaded safely, length:", len(api_key))',
          explanation: {
            ar: "(1) مكتبة نظام التشغيل. (2) قراءة متغير البيئة دون كشف قيمة في الشيفرة. (3) فحص الغياب. (4) رسالة واضحة عند الغياب. (5) وإلا. (6) تأكيد التحميل بطول فقط دون طباعة السر.",
            en: "(1) OS module. (2) Read environment variable, no value in code. (3) Check missing. (4) Clear message if missing. (5) Else. (6) Confirm load by length only, never printing the secret.",
          },
          expectedOutput: "Missing SHOP_API_KEY environment variable",
        },
      },
      {
        title: {
          ar: "لوحة عربية سريعة: RTL وأداء ومشاركة آمنة",
          en: "Fast Arabic dashboard: RTL, performance, and safe sharing",
        },
        paragraphs: {
          ar: [
            "لوحة عربية باتجاه RTL حقيقي: ترتيب مؤشرات يبدأ يمينًا، وتسميات عربية بخط واضح، وأرقام وتواريخ بصيغة جمهور، ومحاور لا تنعكس معانيها خطأ. اختبر نصًا عربيًا طويلًا وفلاتر على شاشة ضيقة، فتصميم إنجليزي مترجم حرفيًا يكسر محاذاة وقراءة. في الكود قياس زمن تحميل مجمع مقابل خام؛ تجميع مسبق وتخزين مؤقت يجعلان لوحة تستجيب بثوانٍ لا دقائق، فلوحة بطيئة تهجر مهما صحت أرقامها.",
            "ومشاركة لوحة بصلاحيات ورابط ونسخة ثابتة لتقرير رسمي بتاريخ، فلوحة حية تتغير أرقامها لا تصلح مرجع قرار ماضٍ بلا لقطة. وإتاحة بتباين وبدائل نصية وجداول مرافقة. وراقب استخدام لوحة: رسوم لا ينظرها أحد تحذف، وأسئلة متكررة خارجها تضاف. تصميم لوحة منتج حي يتحسن بملاحظة مستخدمين لا ذوق مصمم وحده.",
          ],
          en: [
            "An Arabic dashboard with true RTL direction: indicator order starts right, Arabic labels in a clear font, numbers and dates in audience format, and axes whose meanings do not wrongly reverse. Test long Arabic text and filters on a narrow screen, because a literally translated English design breaks alignment and reading. The code measures aggregated versus raw load time; pre-aggregation and caching make a dashboard respond in seconds, not minutes, because a slow dashboard is abandoned however correct its numbers.",
            "Sharing a dashboard with permissions, a link, and a fixed dated version for an official report, because a live dashboard whose numbers change is unfit as a past-decision reference without a snapshot. Accessibility with contrast, text alternatives, and accompanying tables. Monitor dashboard use: charts nobody looks at are deleted, and repeated questions outside it are added. Dashboard design is a living product improved by user observation, not designer taste alone.",
          ],
        },
        code: {
          language: "python",
          snippet: "raw_rows, aggregated_rows = 2_000_000, 365\nprint(\"raw rows to browser:\", f\"{raw_rows:,}\")\nprint(\"daily aggregated rows:\", aggregated_rows)\nprint(f\"reduction: {raw_rows/aggregated_rows:,.0f}x less data\")\nprint(\"aggregate on server, cache, send summaries to dashboard\")",
          explanation: {
            ar: "تجميع يومي مسبق يقلل بيانات مرسلة للوحة آلاف المرات، فتستجيب فلاتر بثوانٍ وتبقى أرقام دقيقة.",
            en: "Daily pre-aggregation reduces data sent to the dashboard thousands of times, so filters respond in seconds with accurate numbers.",
          },
          expectedOutput: "raw rows to browser: 2,000,000\ndaily aggregated rows: 365\nreduction: 5,479x less data\naggregate on server, cache, send summaries to dashboard",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر في الشيفرة أو Git",
          en: "Mistake: secret in code or Git",
        },
        body: {
          ar: "مسرب يجب تبديله؛ بيئة أو مدير أسرار فقط.",
          en: "Leaked and must rotate; environment/secret manager only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخزين بلا عمر ttl",
          en: "Mistake: cache without ttl",
        },
        body: {
          ar: "بيانات قديمة للأبد؛ حدد عمرًا واعرض وقت تحديث.",
          en: "Stale forever; set lifetime and show update time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خام ضخم للمتصفح",
          en: "Mistake: huge raw data to browser",
        },
        body: {
          ar: "جمّع مسبقًا وارسم الملخص.",
          en: "Pre-aggregate and chart the summary.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "دالة مخزنة",
          en: "Cached function",
        },
        prompt: {
          ar: "اكتب دالة قراءة مزينة بـcache_data تعيد جدول منتجين واعرضه.",
          en: "Write a cache_data-decorated load returning a two-product table and display it.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import streamlit as st, pandas as pd\n@st.cache_data(ttl=600)\ndef load():\n    return pd.DataFrame({"p": ["A", "B"], "s": [5, 3]})\nst.dataframe(load())',
          explanation: {
            ar: "ttl=600 يعني تحديثًا كل عشر دقائق على الأكثر.",
            en: "ttl=600 refreshes at most every ten minutes.",
          },
        },
      },
      {
        title: {
          ar: "فحص سر آمن",
          en: "Safe secret check",
        },
        prompt: {
          ar: "اقرأ متغير بيئة واطبع وجوده فقط دون قيمته.",
          en: "Read an environment variable and print only its presence, not value.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import os\nvalue = os.environ.get("MY_SECRET")\nprint("present:" , bool(value))',
          explanation: {
            ar: "bool يحول الوجود لصح/خطأ دون كشف السر.",
            en: "bool turns presence into true/false without revealing the secret.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تخزين مؤقت بـttl سرعة وحداثة",
      "جمّع مسبقًا قبل إرسال للمتصفح",
      "عربي RTL وخط واضح وتباين",
      "أسرار في البيئة لا الشيفرة أبدًا",
    ],
    takeawaysEn: [
      "Cache with ttl: speed and freshness",
      "Pre-aggregate before shipping to browser",
      "Arabic RTL, clear font, contrast",
      "Secrets in environment, never code",
    ],
    glossary: [
      {
        term: "Caching",
        termAr: "التخزين المؤقت",
        definition: {
          ar: "حفظ نتيجة ثقيلة لإعادة استخدامها.",
          en: "Storing a heavy result for reuse.",
        },
      },
      {
        term: "TTL",
        termAr: "عمر التخزين",
        definition: {
          ar: "مدة صلاحية المحفوظ قبل تحديثه.",
          en: "How long cached data stays valid.",
        },
      },
      {
        term: "RTL",
        termAr: "الاتجاه يمينًا لليسار",
        definition: {
          ar: "ترتيب واجهة العربية من اليمين.",
          en: "Arabic interface direction from the right.",
        },
      },
      {
        term: "Environment Variable",
        termAr: "متغير البيئة",
        definition: {
          ar: "قيمة خارج الشيفرة كسر أو إعداد.",
          en: "Value outside code, like a secret or setting.",
        },
      },
    ],
    code: 'import streamlit as st\nimport pandas as pd\n\n@st.cache_data(ttl=3600)\ndef load_sales():\n    return pd.DataFrame({\n        "product": ["Coffee", "Tea"],\n        "sales": [50, 30],\n    })\n\ndf = load_sales()\nst.title("لوحة المبيعات")\nst.bar_chart(df.set_index("product"))\nst.caption("آخر تحديث: اليوم 09:00")',
    quiz: [
      {
        questionAr: "st.cache_data يفيد في:",
        questionEn: "st.cache_data helps:",
        optionsAr: [
          "تلوين الرسوم",
          "حذف الفلاتر",
          "تسريع قراءة ثقيلة متكررة",
          "ترجمة العناوين",
        ],
        optionsEn: [
          "Color charts",
          "Remove filters",
          "Speed repeated heavy loads",
          "Translate titles",
        ],
        answer: 2,
        explanationAr: "نتيجة محفوظة يعاد استخدامها.",
        explanationEn: "Stored result reused.",
      },
      {
        questionAr: "ttl في التخزين المؤقت:",
        questionEn: "Cache ttl is:",
        optionsAr: [
          "عدد الأعمدة",
          "لون الرسم",
          "حجم الخط",
          "عمر صلاحية المحفوظ",
        ],
        optionsEn: [
          "Column count",
          "Chart color",
          "Font size",
          "Cached data lifetime",
        ],
        answer: 3,
        explanationAr: "يمنع قدمًا أبديًا.",
        explanationEn: "Prevents eternal staleness.",
      },
      {
        questionAr: "سر قاعدة بيانات مكانه الصحيح:",
        questionEn: "A database secret belongs in:",
        optionsAr: [
          "متغير بيئة أو مدير أسرار",
          "شيفرة منشورة",
          "عنوان لوحة",
          "تعليق في Git",
        ],
        optionsEn: [
          "Environment variable or secret manager",
          "Published code",
          "Dashboard title",
          "Git comment",
        ],
        answer: 0,
        explanationAr: "ما دخل Git مسرب.",
        explanationEn: "Whatever enters Git is leaked.",
      },
      {
        questionAr: "بيانات مليون صف للوحة متصفح:",
        questionEn: "Million-row data for a browser dashboard:",
        optionsAr: [
          "إرسال الخام كله",
          "تجميع مسبق وارسم ملخصًا",
          "حذف نصفها عشوائيًا",
          "رسم كل نقطة",
        ],
        optionsEn: [
          "Ship all raw",
          "Pre-aggregate, chart summary",
          "Randomly delete half",
          "Plot every point",
        ],
        answer: 1,
        explanationAr: "الملخص صغير وسريع وصادق.",
        explanationEn: "Summary is small, fast, honest.",
      },
    ],
  },
];
