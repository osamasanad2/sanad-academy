import type { CourseLesson } from "@/data/course-types";

/** الوحدة الثالثة: الكتابة والنشر والأخلاقيات والمشروع الختامي — Unit 3: writing, publishing, ethics, capstone. */
export const aiResearchUnit3Lessons: CourseLesson[] = [
  {
    slug: "writing-research-papers",
    titleAr:
      "كتابة الورقة البحثية (Writing Research Papers): من نتائج متناثرة إلى حجة علمية مقنعة",
    titleEn:
      "Writing Research Papers: From Scattered Results to a Convincing Scientific Argument",
    summaryAr:
      "الورقة البحثية حجة منظمة لا تقرير نشاط: سؤال مهم، فجوة واضحة، طريقة مبررة، تجربة عادلة، نتيجة صادقة بحدودها. تتعلم من الصفر بنية الورقة قسمًا قسمًا، وكتابة ملخص ومقدمة يشدان القارئ والمحكم، وقسم طريقة يعيد تنفيذها غيرك، ونتائج ومناقشة بلا مبالغة، وخاتمة وحدود أمينة، وأسلوبًا علميًا واضحًا بالعربية والإنجليزية، ومراجعة ذاتية قبل الإرسال.",
    summaryEn:
      "A research paper is an organized argument, not an activity report: an important question, clear gap, justified method, fair experiment, honest result with limits. From zero you learn paper structure section by section, writing an abstract and introduction gripping reader and reviewer, a method section others can reimplement, results and discussion without exaggeration, honest conclusion and limitations, clear scientific style in Arabic and English, and self-review before submission.",
    duration: "90 دقيقة",
    source: "https://www.cs.cmu.edu/~aldrich/courses/654-sp07/notes/review.pdf",
    prerequisitesAr: [
      "الوحدتان الأولى والثانية: سؤال وأدبيات وتجربة عادلة موثقة.",
      "تقرير تجربة مشروع الوحدة الثانية أو نتائج جاهزة للكتابة.",
      "استعداد للكتابة والمراجعة المتكررة؛ المسودة الأولى لا تُنشر.",
    ],
    prerequisitesEn: [
      "Units 1 and 2: question, literature, and a documented fair experiment.",
      "Your Unit 2 experiment report or results ready for writing.",
      "Readiness to write and revise repeatedly; first drafts are not published.",
    ],
    objectivesAr: [
      "بناء حجة ورقة: سؤال وفجوة ومساهمة وتجربة ونتيجة وحدود.",
      "كتابة ملخص ومقدمة يوضحان الأهمية والفجوة والمساهمة مبكرًا.",
      "كتابة قسم طريقة قابل لإعادة التنفيذ بتفاصيل كافية لا حشو.",
      "عرض نتائج ومناقشة بأرقام وعدم يقين وبلا مبالغة ادعاء.",
      "مراجعة ذاتية بقائمة محكم قبل الإرسال لأي جهة.",
    ],
    objectivesEn: [
      "Build a paper argument: question, gap, contribution, experiment, result, limits.",
      "Write abstract and introduction clarifying importance, gap, and contribution early.",
      "Write a reimplementable method section with sufficient detail, no padding.",
      "Present results and discussion with numbers and uncertainty, no exaggerated claims.",
      "Self-review with a reviewer checklist before submitting anywhere.",
    ],
    explanationAr: [
      "الورقة البحثية (Research Paper) حجة علمية منظمة تقنع قارئًا خبيرًا مشغولًا أن سؤالك مهم، وأن ما كان معروفًا لا يكفي، وأن طريقتك تجيب بعدالة، وأن نتيجتك صادقة بحدودها. كل قسم يخدم هذه الحجة: الملخص (Abstract) الحجة كلها في فقرة، المقدمة (Introduction) لماذا السؤال مهم وما الفجوة وما مساهمتك، الأعمال ذات الصلة (Related Work) خريطة المجال وموقعك، الطريقة (Method) ماذا فعلت بالضبط ولماذا، التجارب والنتائج (Experiments & Results) الدليل بأرقامه وعدم يقينه، المناقشة والحدود (Discussion & Limitations) معنى النتيجة وحدودها، الخاتمة (Conclusion) ما الذي أصبح معروفًا وما التالي. ورقة بلا حجة واضحة تقرير نشاط لا يقنع محكمًا.",
      "الملخص والمقدمة يقرران مصير ورقتك في دقائق قراءة أولى. ملخص قوي: مشكلة بجملة، فجوة بجملة، طريقة بجملة أو جملتين، نتيجة رئيسة برقم وعدم يقين، وأهمية بجملة. مقدمة قوية تتدرج من أهمية واسعة إلى سؤال محدد، وتعرض مساهماتك قائمة صريحة مبكرًا لا مفاجأة أخيرة، وتنذر بنتائجك الرئيسة دون إخفاء. المحكم الذي لا يفهم مساهمتك من الصفحة الأولى لن يبحث عنها في العاشرة. اكتب الملخص والمقدمة أخيرًا بعد نضج النتائج، واجعلهما وعدًا دقيقًا تفي به بقية الورقة حرفيًا بلا ادعاء زائد.",
      "قسم الطريقة (Method) عقد إعادة تنفيذ: تفاصيل كافية ليبني باحث كفء طريقتك من الورقة وكودك المرفق — بيانات وتقسيمات ومعالجة، بنية نموذج ومعاملات، تدريب وإعدادات وبذور، وخطوط أساس وضبطها. برر كل قرار تصميمي بسؤال أو دليل، واربط المكونات بفرضيتك واستئصالك لاحقًا. تجنب طرفين: غموض يخفي تفاصيل حاسمة، وحشو تفاصيل تافهة يخفي الفكرة. رسم بنية واضح ومعادلات معرفة الرموز وأمثلة صغيرة تجعل الطريقة مفهومة؛ وكل مصطلح يعرف عند أول ظهوره كما تعلمت في قراءة الأوراق.",
      "النتائج تعرض الدليل لا تحتفل به: جداول ورسوم بأرقام وعدم يقين وكلفة وشرائح، مقارنة بخطوط أساس قوية، واستئصال يبين صانع الفرق. المناقشة تفسر: ماذا تعني النتيجة لفرضيتك؟ أين تعمل الطريقة وأين تفشل؟ ما التفسيرات البديلة الباقية؟ الحدود (Limitations) قسم أمين لا اعتراف هزيمة: بيانات ولهجات ونطاقات لم تختبر، كلفة، تحيزات محتملة. مبالغة الادعاء — تعميم من لهجة لكل العربية، أو «الأول» بلا بحث شامل — أسرع طريق لرفض محكم خبير. اكتب مسودة، اتركها، راجعها بعين محكم، وكرر؛ الكتابة العلمية إعادة كتابة في جوهرها.",
    ],
    explanationEn: [
      "A research paper is an organized scientific argument convincing a busy expert reader that your question matters, prior knowledge is insufficient, your method answers fairly, and your result is honest with limits. Every section serves this argument: abstract, the whole argument in a paragraph; introduction, why the question matters, the gap, and your contribution; related work, the field map and your position; method, exactly what you did and why; experiments and results, evidence with numbers and uncertainty; discussion and limitations, result meaning and bounds; conclusion, what is now known and what is next. A paper without a clear argument is an activity report convincing no reviewer.",
      "Abstract and introduction decide your paper's fate in first minutes of reading. A strong abstract: problem in a sentence, gap in a sentence, method in one or two, main result with number and uncertainty, importance in a sentence. A strong introduction descends from broad importance to specific question, presents contributions as an explicit early list not a final surprise, and previews main results without hiding. A reviewer who does not grasp your contribution from page one will not hunt for it on page ten. Write abstract and introduction last, after results mature, making them a precise promise the rest of the paper fulfills literally without excess claims.",
      "The method section is a reimplementation contract: enough detail for a competent researcher to build your method from the paper and attached code — data, splits, and processing; model architecture and parameters; training, settings, and seeds; baselines and their tuning. Justify every design decision with a question or evidence, linking components to your hypothesis and later ablation. Avoid two extremes: vagueness hiding decisive details, and padding trivial details hiding the idea. A clear architecture figure, equations with defined symbols, and small examples make method understandable; every term defined at first appearance, as you learned reading papers.",
      "Results display evidence, not celebrate it: tables and figures with numbers, uncertainty, cost, and slices, comparison against strong baselines, and ablation showing the difference-maker. Discussion interprets: what does the result mean for your hypothesis? Where does the method work and fail? What alternative explanations remain? Limitations are an honest section, not a defeat confession: untested data, dialects, and scopes, cost, possible biases. Claim exaggeration — generalizing from one dialect to all Arabic, or 'first' without comprehensive search — is the fastest road to expert reviewer rejection. Draft, rest it, review with reviewer eyes, and repeat; scientific writing is essentially rewriting.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: هيكل ورقة وقالب ملخص يملأ بصدق",
          en: "From zero: paper structure and an honestly filled abstract template",
        },
        paragraphs: {
          ar: [
            "لنبنِ هيكل ورقة من مشروعك: عنوان يصف مساهمة لا موضوعًا عامًا، ملخص بخمس جمل وظيفية، مقدمة بمساهمات مرقمة، أعمال ذات صلة بمحاور، طريقة قابلة لإعادة تنفيذ، تجارب ونتائج وجداول، مناقشة وحدود، خاتمة، مراجع وملاحق تفاصيل. الكود التالي يولد قالب ملخص بجمل وظيفية وقائمة أقسام ويفحص أن كل جملة ملخص لها وظيفة معلنة. املأ القالب بنتائجك الحقيقية فقط؛ ملخص يعد بما لا تثبته الورقة خيانة للقارئ والمحكم معًا.",
            "عنوان الورقة إعلان مساهمة: «أثر التشكيل الكامل على تصنيف مشاعر اللهجات العربية: مقارنة موحدة» خير من «دراسة في الذكاء الاصطناعي والعربية». عنوان محدد يجذب القارئ الصحيح ويبعد غير المعني، ويعد بدقة ما ستفي به. راجع عنوانك وملخصك بعد اكتمال الورقة؛ كثيرًا ما تتغير المساهمة الحقيقية أثناء التجربة والكتابة، ويجب أن يعكسا الحقيقة النهائية لا الخطة الأولى.",
          ],
          en: [
            "Build a paper structure from your project: a title describing contribution not general topic, five-function-sentence abstract, introduction with numbered contributions, thematic related work, reimplementable method, experiments, results and tables, discussion and limitations, conclusion, references and detail appendices. The code below generates an abstract template with functional sentences and a section list, checking every abstract sentence has a declared function. Fill the template with your real results only; an abstract promising what the paper does not prove betrays reader and reviewer together.",
            "A paper title is a contribution announcement: 'Effect of Full Diacritization on Arabic Dialect Sentiment Classification: A Unified Comparison' beats 'A Study in AI and Arabic'. A specific title attracts the right reader, repels the uninterested, and precisely promises what you will fulfill. Review title and abstract after completing the paper; the real contribution often changes during experimentation and writing, and both must reflect final truth, not the first plan.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قالب ملخص بحثي بجمل وظيفية وقائمة أقسام\nabstract_parts = {\n    "مشكلة": "تصنيف مشاعر اللهجات العربية أقل دراسة من الفصحى.",\n    "فجوة": "لا مقارنة موحدة لأثر التشكيل عبر لهجات متعددة.",\n    "طريقة": "قارنا نموذجًا لغويًا محددًا بتشكيل وبدونه على بيانات متوازنة.",\n    "نتيجة": "رفع التشكيل الدقة نقطتين (فترة ثقة 95%: 0.8 إلى 3.2، خمس بذور).",\n    "أهمية": "يوجه معالجة النص العربي قبل النماذج في تطبيقات اللهجات.",\n}\nfor role, sentence in abstract_parts.items():  # كل جملة ووظيفتها\n    print(f"[{role}] {sentence}")\nprint("sentences:", len(abstract_parts), "| words:", sum(len(s.split()) for s in abstract_parts.values()))',
          explanation: {
            ar: "شرح سطرًا سطرًا: قاموس جمل ملخص بوظائفها الخمس، طباعتها، وعدّ الجمل والكلمات. الأرقام هنا نموذج صياغة تعليمي؛ في ورقتك كل رقم من تجربتك الموثقة. ملخص بلا رقم نتيجة وعدم يقين إعلان نوايا لا ملخص بحث.",
            en: "Line by line: abstract sentences dictionary with five functions, print them, count sentences and words. Numbers here are a teaching phrasing model; in your paper every number comes from your documented experiment. An abstract without a result number and uncertainty is a statement of intentions, not a research abstract.",
          },
          expectedOutput:
            "[مشكلة] تصنيف مشاعر اللهجات العربية أقل دراسة من الفصحى.\n[فجوة] لا مقارنة موحدة لأثر التشكيل عبر لهجات متعددة.\n[طريقة] قارنا نموذجًا لغويًا محددًا بتشكيل وبدونه على بيانات متوازنة.\n[نتيجة] رفع التشكيل الدقة نقطتين (فترة ثقة 95%: 0.8 إلى 3.2، خمس بذور).\n[أهمية] يوجه معالجة النص العربي قبل النماذج في تطبيقات اللهجات.\nsentences: 5 | words: 46",
        },
      },
      {
        title: {
          ar: "أسلوب علمي واضح بالعربية والإنجليزية",
          en: "Clear scientific style in Arabic and English",
        },
        paragraphs: {
          ar: [
            "الأسلوب العلمي الجيد واضح قبل أن يكون فخمًا: جمل قصيرة نسبيًا، فعل معلوم وفاعل واضح، مصطلح واحد للمفهوم الواحد طوال الورقة، تعريف عند أول ظهور، وأرقام بدقة مبررة لا عشرية زائفة. تجنب الحشو والادعاءات المطلقة — «يثبت قطعًا»، «ثوري»، «الأفضل دائمًا» — واستبدل بها قياسًا ونطاقًا: «في بياناتنا ونطاقنا، تحسنت الدقة كذا». الكتابة بالإنجليزية لمعظم المؤتمرات العالمية مهارة تبنى بالقراءة والمراجعة، والكتابة بالعربية العلمية الواضحة مساهمة بذاتها لمجتمعك؛ في الحالتين الوضوح والصدق معيار واحد.",
            "راجع كل فقرة بسؤال: ما جملتها الرئيسة؟ فقرة بلا جملة رئيسة واضحة في أولها أو آخرها غالبًا مشتتة. احذف كل جملة لا تخدم الحجة ولو أعجبتك صياغتها؛ الورقة ليست مكان استعراض بلاغي. اقرأ بصوت عالٍ أو اطلب قارئًا من خارج تخصصك الدقيق: مواضع تعثره مواضع غموضك. ومراجعك واستشهاداتك دقيقة كاملة؛ استشهاد ناقص أو منسوب خطأ يهز ثقة المحكم بكل أرقامك.",
          ],
          en: [
            "Good scientific style is clear before it is grand: relatively short sentences, active verbs with clear subjects, one term per concept throughout, definition at first appearance, and numbers with justified precision, not false decimals. Avoid padding and absolute claims — 'proves conclusively', 'revolutionary', 'always best' — replacing them with measurement and scope: 'in our data and scope, accuracy improved by X'. Writing in English for most global venues is a skill built by reading and revision, and clear scientific Arabic writing is itself a contribution to your community; in both, clarity and honesty are one standard.",
            "Review every paragraph asking: what is its main sentence? A paragraph without a clear main sentence at its start or end is usually scattered. Delete every sentence not serving the argument however much you like its phrasing; a paper is no place for rhetorical display. Read aloud or ask a reader outside your exact specialty: where they stumble is where you are unclear. References and citations must be accurate and complete; a missing or misattributed citation shakes reviewer trust in all your numbers.",
          ],
        },
      },
      {
        title: {
          ar: "مراجعة ذاتية بعين محكم قبل الإرسال",
          en: "Self-review with reviewer eyes before submission",
        },
        paragraphs: {
          ar: [
            "قبل إرسال ورقتك لأي جهة، راجعها بقائمة محكم خبير: هل المساهمة واضحة من الصفحة الأولى؟ هل خطوط الأساس أقوى المتاح ومضبوطة بعدالة؟ هل الاستئصال يبين صانع الفرق؟ هل الأرقام بعدم يقين وبذور متعددة؟ هل الحدود والفشل معلنة؟ هل الطريقة قابلة لإعادة التنفيذ والكود مرفق؟ هل كل ادعاء مدعوم بدليل أو استشهاد؟ اكتب نقدك الذاتي الأقسى أولًا وأصلح ما تستطيع، واعترف في الحدود بما لا تستطيع. محكم يجد نقدك معالجًا مسبقًا يحترم نضجك.",
            "اترك المسودة أيامًا ثم عد إليها بعين غريبة، واطلب قراءة زميل بأسئلة محددة لا «ما رأيك؟» العامة: أين تعثرت؟ ما المساهمة كما فهمتها؟ أي ادعاء لم يقنعك؟ راجع الشكل أيضًا: رسوم مقروءة، جداول مفسرة ذاتيًا بعناوين، مراجع كاملة، وحدود صفحات الجهة وتنسيقها. الكود التالي قائمة مراجعة ذاتية قابلة للتتبع؛ ورقة لا تجتازها لا ترسل مهما ضغط الموعد، فسمعتك أطول عمرًا من مؤتمر واحد.",
          ],
          en: [
            "Before submitting your paper anywhere, review it with an expert reviewer checklist: is the contribution clear from page one? Are baselines the strongest available, tuned fairly? Does ablation show the difference-maker? Are numbers with uncertainty and multiple seeds? Are limits and failures declared? Is the method reimplementable with code attached? Is every claim supported by evidence or citation? Write your harshest self-critique first, fix what you can, and admit in limitations what you cannot. A reviewer finding your critique pre-addressed respects your maturity.",
            "Rest the draft for days, return with stranger eyes, and request a colleague's reading with specific questions, not general 'what do you think?': where did you stumble? What is the contribution as you understood it? Which claim did not convince you? Review form too: readable figures, self-explanatory tables with captions, complete references, and the venue's page limits and format. The code below is a trackable self-review checklist; a paper not passing it is not submitted however pressing the deadline, because your reputation outlives one venue.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قائمة مراجعة ذاتية بعين محكم قبل الإرسال\nreview = {"مساهمة واضحة من الصفحة الأولى": True, "خطوط أساس قوية عادلة": True,\n          "استئصال يبين صانع الفرق": False, "أرقام بعدم يقين وبذور": True,\n          "حدود وفشل معلنة": False, "طريقة قابلة لإعادة تنفيذ وكود": True,\n          "كل ادعاء بدليل أو استشهاد": False}\nfor item, ok in review.items():\n    print(("✓" if ok else "○ أصلح قبل الإرسال:"), item)\nprint(f"ready: {sum(review.values())}/{len(review)}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: بنود مراجعة محكم وحالاتها، وطباعة ما يحتاج إصلاحًا ونسبة الجاهزية. أربعة من سبعة تعني ورقة غير جاهزة؛ أصلح البنود الناقصة قبل أن يراها محكم حقيقي.",
            en: "Line by line: reviewer items and statuses, printing what needs fixing and readiness ratio. Four of seven means an unready paper; fix missing items before a real reviewer sees it.",
          },
          expectedOutput:
            "✓ مساهمة واضحة من الصفحة الأولى\n✓ خطوط أساس قوية عادلة\n○ أصلح قبل الإرسال: استئصال يبين صانع الفرق\n✓ أرقام بعدم يقين وبذور\n○ أصلح قبل الإرسال: حدود وفشل معلنة\n✓ طريقة قابلة لإعادة تنفيذ وكود\n○ أصلح قبل الإرسال: كل ادعاء بدليل أو استشهاد\nready: 4/7",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: هل ورقتك جاهزة للإرسال؟",
          en: "Decision: is your paper submission-ready?",
        },
        headers: {
          ar: ["فحص", "جاهزة إذا", "غير جاهزة إذا"],
          en: ["Check", "Ready if", "Not ready if"],
        },
        rows: [
          {
            cellsAr: [
              "الحجة",
              "مساهمة واضحة من ملخص وصفحة أولى",
              "القارئ يخمن ما الجديد",
            ],
            cellsEn: [
              "Argument",
              "Contribution clear from abstract and page one",
              "Reader guesses what is new",
            ],
          },
          {
            cellsAr: [
              "الدليل",
              "خطوط قوية واستئصال وبذور وعدم يقين",
              "مقارنة ظالمة ورقم عارٍ وحيد",
            ],
            cellsEn: [
              "Evidence",
              "Strong baselines, ablation, seeds, uncertainty",
              "Unfair comparison, one naked number",
            ],
          },
          {
            cellsAr: [
              "الطريقة",
              "قابلة لإعادة تنفيذ وكود مرفق",
              "تفاصيل حاسمة غامضة أو مفقودة",
            ],
            cellsEn: [
              "Method",
              "Reimplementable with code attached",
              "Decisive details vague or missing",
            ],
          },
          {
            cellsAr: [
              "الصدق",
              "حدود وفشل ونطاق ادعاء معلنة",
              "تعميم واسع وادعاء أولوية غير مثبت",
            ],
            cellsEn: [
              "Honesty",
              "Limits, failures, claim scope declared",
              "Broad generalization, unproven priority claim",
            ],
          },
          {
            cellsAr: [
              "الشكل",
              "رسوم وجداول ومراجع وتنسيق جهة سليمة",
              "شكل مهمل يوحي بعمل مهمل",
            ],
            cellsEn: [
              "Form",
              "Figures, tables, references, venue format sound",
              "Sloppy form suggesting sloppy work",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مساهمة مدفونة في الصفحة العاشرة",
          en: "Mistake: contribution buried on page ten",
        },
        body: {
          ar: "المحكم المشغول لن يبحث عنها. مساهمات مرقمة صريحة في المقدمة وملخص يعد بدقة ما تثبته الورقة.",
          en: "The busy reviewer will not hunt for it. Numbered explicit contributions in the introduction and an abstract precisely promising what the paper proves.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مبالغة ادعاء تتجاوز الدليل",
          en: "Mistake: claim exaggeration exceeding evidence",
        },
        body: {
          ar: "تعميم لهجة لكل العربية أو أولوية غير مثبتة يهدم الثقة. ادعاء بنطاق قياسك وحدوده المعلنة فقط.",
          en: "Generalizing one dialect to all Arabic or unproven priority destroys trust. Claim only within your measurement scope and declared limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إرسال مسودة أولى بلا مراجعة ذاتية",
          en: "Mistake: submitting a first draft without self-review",
        },
        body: {
          ar: "الكتابة العلمية إعادة كتابة. اتركها، راجع بعين محكم، واطلب قراءة زميل بأسئلة محددة.",
          en: "Scientific writing is rewriting. Rest it, review with reviewer eyes, request a colleague's reading with specific questions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ملخص ومقدمة من مشروعك",
          en: "Exercise: abstract and introduction from your project",
        },
        prompt: {
          ar: "اكتب ملخص ورقتك بخمس جمل وظيفية (مشكلة، فجوة، طريقة، نتيجة برقم وعدم يقين، أهمية) ومقدمة بمساهمات مرقمة صريحة. راجعهما بسؤال: هل يفهم قارئ خبير مساهمتك ودليلك من الصفحة الأولى وحدها؟",
          en: "Write your paper abstract in five functional sentences (problem, gap, method, result with number and uncertainty, importance) and an introduction with explicit numbered contributions. Review asking: does an expert reader grasp your contribution and evidence from page one alone?",
        },
        requirements: {
          ar: [
            "ملخص خمس جمل وظيفية بأرقام حقيقية.",
            "مساهمات مرقمة لا ادعاءات فضفاضة.",
          ],
          en: [
            "Five functional abstract sentences with real numbers.",
            "Numbered contributions, not loose claims.",
          ],
        },
        hint: {
          ar: "كل جملة ملخص وظيفة واحدة؛ احذف ما بلا وظيفة.",
          en: "Each abstract sentence one function; delete functionless ones.",
        },
        solution: {
          language: "markdown",
          code: "# ملخص\n[مشكلة] .. [فجوة] .. [طريقة] .. [نتيجة برقم وعدم يقين] .. [أهمية] ..\n# مساهمات\n1. .. 2. .. 3. ..\n",
          explanation: {
            ar: "ملخص ومقدمة واضحان نصف معركة قبول الورقة.",
            en: "Clear abstract and introduction are half the paper acceptance battle.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نقد ذاتي أقسى من محكم",
          en: "Exercise: self-critique harsher than a reviewer",
        },
        prompt: {
          ar: "اكتب مراجعة نقدية لورقتك أو مسودتك كما يكتبها محكم خبير متشكك: مساهمة، خطوط أساس، استئصال، إحصاء، حدود، إعادة تنفيذ، ادعاءات. ثم خطة إصلاح مرتبة: ما يصلح قبل الإرسال، وما يعترف به في الحدود.",
          en: "Write a critical review of your paper or draft as a skeptical expert reviewer would: contribution, baselines, ablation, statistics, limits, reproducibility, claims. Then a prioritized fix plan: what to fix before submission, what to admit in limitations.",
        },
        requirements: {
          ar: [
            "نقد محدد بمواضع لا انطباعات عامة.",
            "خطة إصلاح واعترافات حدود صريحة.",
          ],
          en: [
            "Specific critique with locations, not general impressions.",
            "Fix plan and explicit limitation admissions.",
          ],
        },
        hint: {
          ar: "اسأل: لو أردت رفض هذه الورقة، ما أقوى أسبابي؟",
          en: "Ask: if I wanted to reject this paper, what are my strongest reasons?",
        },
        solution: {
          language: "markdown",
          code: "# نقد ذاتي\nضعف مساهمة: .. | خطوط أساس: .. | إحصاء: .. | حدود: ..\n# إصلاح قبل إرسال: .. | اعتراف في حدود: ..\n",
          explanation: {
            ar: "نقد ذاتي قاسٍ معالج مسبقًا علامة نضج يحترمها المحكمون.",
            en: "Harsh pre-addressed self-critique is a maturity reviewers respect.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الورقة حجة منظمة: سؤال وفجوة ومساهمة وتجربة ونتيجة وحدود.",
      "ملخص خمس جمل وظيفية ومقدمة بمساهمات مرقمة من الصفحة الأولى.",
      "طريقة قابلة لإعادة تنفيذ وتفاصيل كافية بلا حشو ولا غموض.",
      "نتائج بعدم يقين ومناقشة وحدود أمينة بلا مبالغة ادعاء.",
      "مراجعة ذاتية بعين محكم وإعادة كتابة قبل أي إرسال.",
    ],
    takeawaysEn: [
      "A paper is an organized argument: question, gap, contribution, experiment, result, limits.",
      "Five functional abstract sentences and numbered contributions from page one.",
      "Reimplementable method with sufficient detail, no padding or vagueness.",
      "Results with uncertainty, discussion, and honest limits without exaggerated claims.",
      "Reviewer-eyed self-review and rewriting before any submission.",
    ],
    glossary: [
      {
        term: "الملخص (Abstract)",
        definition: {
          ar: "فقرة تلخص مشكلة الورقة وفجوتها وطريقتها ونتيجتها وأهميتها.",
          en: "A paragraph summarizing problem, gap, method, result, and importance.",
        },
      },
      {
        term: "المساهمة (Contribution)",
        definition: {
          ar: "ما تضيفه الورقة جديدًا للمعرفة صراحة وبدليل.",
          en: "What the paper explicitly and evidentially adds as new knowledge.",
        },
      },
      {
        term: "قسم الطريقة (Method Section)",
        definition: {
          ar: "وصف قابل لإعادة تنفيذ لما فعلته ولماذا بالضبط.",
          en: "A reimplementable description of exactly what you did and why.",
        },
      },
      {
        term: "قسم الحدود (Limitations Section)",
        definition: {
          ar: "إعلان نطاق النتيجة وفشلها وما لم يختبر بصدق.",
          en: "Honest declaration of result scope, failures, and untested areas.",
        },
      },
      {
        term: "الحجة العلمية (Scientific Argument)",
        definition: {
          ar: "سلسلة ادعاءات مدعومة بدليل تقنع قارئًا خبيرًا.",
          en: "A chain of evidence-backed claims convincing an expert reader.",
        },
      },
      {
        term: "إعادة الكتابة (Rewriting)",
        definition: {
          ar: "مراجعات متكررة للمسودة حتى الوضوح والدقة والصدق.",
          en: "Repeated draft revisions toward clarity, precision, and honesty.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أقسام الورقة وحجة كل قسم\nsections = ["ملخص: الحجة كاملة", "مقدمة: أهمية وفجوة ومساهمة", "طريقة: إعادة تنفيذ",\n            "نتائج: دليل بعدم يقين", "حدود: صدق النطاق", "خاتمة: معروف وتالٍ"]\nfor s in sections:\n    print("-", s)',
    quiz: [
      {
        questionAr:
          "محكم لم يفهم مساهمتك من الصفحة الأولى. مشكلة ورقتك الأرجح؟",
        questionEn:
          "A reviewer did not grasp your contribution from page one. Likeliest paper problem?",
        optionsAr: [
          "مساهمة مدفونة أو ملخص ومقدمة غير واضحين",
          "المحكم كسول دائمًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "الورقة قصيرة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "المراجع قليلة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Buried contribution or unclear abstract and introduction",
          "Reviewer is always lazy, without any further checking or fair comparison",
          "Paper is short, because the number alone always suffices for judgment",
          "Few references, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr:
          "مساهمات صريحة مبكرة وملخص وظيفي واجب الكاتب لا بحث المحكم.",
        explanationEn:
          "Explicit early contributions and a functional abstract are the author's duty, not the reviewer's hunt.",
      },
      {
        questionAr: "نتيجتك على لهجة واحدة وادعيت تعميمًا لكل العربية. الحكم؟",
        questionEn:
          "Your result is on one dialect and you claimed generalization to all Arabic. Judgment?",
        optionsAr: [
          "ادعاء مشروع، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "مبالغة تتجاوز الدليل تهدم ثقة المحكم",
          "تسويق ذكي، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "اللهجات كلها متماثلة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Legitimate claim, without any further checking or fair comparison",
          "Exaggeration exceeding evidence destroying reviewer trust",
          "Smart marketing, because the number alone always suffices for judgment",
          "All dialects are identical, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "ادعاء بنطاق قياسك وحدوده المعلنة فقط.",
        explanationEn:
          "Claim only within your measurement scope and declared limits.",
      },
      {
        questionAr: "قسم طريقة بلا إعدادات وبذور وتفاصيل بيانات. عيبه الجوهري؟",
        questionEn:
          "A method section without settings, seeds, or data details. Its core flaw?",
        optionsAr: [
          "قصير جدًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "بلا رسوم ملونة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "غير قابل لإعادة التنفيذ؛ عقد التحقق مكسور",
          "مكتوب بالماضي، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Too short, without any further checking or fair comparison",
          "No colorful figures, because the number alone always suffices for judgment",
          "Not reimplementable; the verification contract is broken",
          "Written in past tense, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "تفاصيل كافية لإعادة بناء الطريقة شرط ثقة أساسي.",
        explanationEn:
          "Sufficient detail to rebuild the method is a basic trust condition.",
      },
      {
        questionAr: "قبل إرسال ورقتك بأسبوع، أعلى قيمة لوقتك؟",
        questionEn: "One week before submission, highest value for your time?",
        optionsAr: [
          "إضافة ادعاءات جديدة، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "إرسال مبكر بلا مراجعة، دون توثيق أو تحقق مستقل من النتيجة",
          "تغيير العنوان فقط، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "مراجعة ذاتية بعين محكم وإصلاح بنودها وحدود أمينة",
        ],
        optionsEn: [
          "Adding new claims, without any further checking or fair comparison",
          "Early submission without review, without documentation or independent verification",
          "Changing title only, because the number alone always suffices for judgment",
          "Reviewer-eyed self-review, fixing its items, honest limits",
        ],
        answer: 3,
        explanationAr: "نقد ذاتي قاسٍ معالج مسبقًا يرفع جودة الورقة وفرصها.",
        explanationEn:
          "Harsh pre-addressed self-critique raises paper quality and chances.",
      },
    ],
  },
  {
    slug: "figures-tables-posters",
    titleAr:
      "الرسوم والجداول والملصقات العلمية (Figures, Tables & Posters): دليل يرى ويفهم في ثوانٍ",
    titleEn:
      "Scientific Figures, Tables, and Posters: Evidence Seen and Understood in Seconds",
    summaryAr:
      "رسم واحد جيد يقنع أسرع من صفحة نص، ورسم مضلل يهدم ثقة محكم. تتعلم من الصفر تصميم رسوم وجداول نتائج أمينة ومقروءة: محاور موسومة، عدم يقين ظاهر، ألوان صديقة لعمى الألوان، عناوين تشرح ذاتيًا، وملصق علمي (Poster) يلخص بحثك لقارئ واقف في دقائق، وعرض تقديمي قصير يحكي قصة بحثك بلا إغراق شرائح.",
    summaryEn:
      "One good figure persuades faster than a page of text, and a misleading figure destroys reviewer trust. From zero you learn designing honest readable result figures and tables: labeled axes, visible uncertainty, colorblind-friendly colors, self-explanatory captions, a scientific poster summarizing your research for a standing reader in minutes, and a short talk telling your research story without slide drowning.",
    duration: "75 دقيقة",
    source: "https://www.nature.com/articles/nmeth.2814",
    prerequisitesAr: [
      "درس كتابة الورقة ونتائج تجربة موثقة بأرقام وعدم يقين.",
      "مقاييس وشرائح وإحصاء من الوحدة الثانية.",
      "أداة رسم بسيطة أو Python بمكتبة رسم عند توفرها.",
    ],
    prerequisitesEn: [
      "Paper-writing lesson and documented experiment results with uncertainty.",
      "Metrics, slices, and statistics from Unit 2.",
      "A simple drawing tool or Python with a plotting library if available.",
    ],
    objectivesAr: [
      "تصميم رسم نتائج بمحاور موسومة وعدم يقين ظاهر وعنوان ذاتي الشرح.",
      "بناء جدول نتائج يقارن بعدالة ويبرز المساهمة دون تضليل.",
      "اختيار ألوان وأشكال مقروءة لعمى الألوان والطباعة الرمادية.",
      "تصميم ملصق علمي يقرأ واقفًا في دقائق بمسار بصري واضح.",
      "عرض بحث قصير بقصة واحدة ورسوم قليلة قوية.",
    ],
    objectivesEn: [
      "Design a result figure with labeled axes, visible uncertainty, self-explaining caption.",
      "Build a results table comparing fairly and highlighting contribution without misleading.",
      "Choose colors and shapes readable for color blindness and grayscale printing.",
      "Design a scientific poster read standing in minutes with a clear visual path.",
      "Present research briefly with one story and few strong figures.",
    ],
    explanationAr: [
      "الرسم العلمي (Scientific Figure) دليل بصري: يرى القارئ فيه نمطًا أو مقارنة أو عدم يقين أسرع من أي فقرة. رسم جيد له رسالة واحدة واضحة، محاور موسومة بوحدات، مقياس أمين يبدأ من الصفر في الرسوم العمودية غالبًا، أشرطة خطأ أو فترات ثقة ظاهرة، وسيلة إيضاح مقروءة، وعنوان (Caption) يشرح ما يعرضه الرسم وكيف يقرأ وما استنتاجه دون حاجة للنص. رسم مضلل — محور مقصوص، ألوان صارخة بلا معنى، عدم يقين مخفي — يكشفه المحكم الخبير ويشكك بكل أرقامك. الأمانة البصرية جزء من الأمانة العلمية.",
      "جدول النتائج (Results Table) مقارنة مضغوطة: صفوف طرق مرتبة من خط أساس تافه لأقوى حديث لطريقتك واستئصالاتها، وأعمدة مقاييس وكلفة وعدم يقين، وأفضل قيمة مبرزة باعتدال دون تظليل كل خلية. أرقام بدقة مبررة — عشريتان غالبًا تكفيان — ووحدات واضحة، وعنوان يشرح البيانات والبذور والمقياس. جدول مزدحم بعشرين عمودًا لا يقرأ؛ انقل التفاصيل لملحق وأبق في المتن ما يخدم الحجة. القارئ يجب أن يرى في جدول واحد أين تقف مساهمتك بالضبط وبأي كلفة وعدم يقين.",
      "إمكانية الوصول البصرية واجب لا زخرفة: نحو واحد من كل اثني عشر رجلًا لديه عمى ألوان أحمر-أخضر، فلا تعتمد على هذين اللونين وحدهما للتمييز؛ استخدم لوحات صديقة لعمى الألوان وأشكال علامات مختلفة ووسومًا مباشرة على الخطوط. اختبر رسومك بتدرج رمادي وبحجم صغير كما ستطبع أو تعرض؛ خط صغير لا يقرأ ورسم ينهار رماديًا فشل تصميم. نص بديل ووصف للرسوم في النسخ الرقمية يخدم قارئات الشاشة. بحث عربي يصل لجمهوره كله بتصميم يراعي كل عين.",
      "الملصق العلمي (Scientific Poster) ورقتك لقارئ واقف في مؤتمر بدقائق: عنوان كبير يقرأ من بعيد، سؤال ومساهمة في أعلى الملصق، رسوم وجداول كبيرة قليلة تحكي القصة، نص قليل بخط مقروء من متر، ومسار بصري واضح بأعمدة أو تدفق، ورمز QR لكودك وورقتك وتواصل. ملصق مزدحم بنص ورقة كاملة صغير لا يقرأه أحد. والعرض التقديمي القصير قصة واحدة: مشكلة، فجوة، فكرة، دليل رئيس، حدود، سؤال للجمهور — شرائح قليلة برسوم كبيرة وكلامك يشرح لا يقرأ الشريحة. تدرب بصوت عالٍ وبوقت صارم؛ احترام وقت الجمهور جزء من احترافك.",
    ],
    explanationEn: [
      "A scientific figure is visual evidence: readers see a pattern, comparison, or uncertainty faster than in any paragraph. A good figure has one clear message, labeled axes with units, an honest scale usually starting at zero in bar charts, visible error bars or confidence intervals, a readable legend, and a caption explaining what it shows, how to read it, and its conclusion without needing the text. A misleading figure — truncated axis, screaming meaningless colors, hidden uncertainty — is spotted by expert reviewers and casts doubt on all your numbers. Visual honesty is part of scientific honesty.",
      "A results table is compressed comparison: method rows ordered from trivial baseline to strongest recent to your method and its ablations, columns of metrics, cost, and uncertainty, best value highlighted moderately without shading every cell. Numbers with justified precision — two decimals usually suffice — clear units, and a caption explaining data, seeds, and metric. A crowded twenty-column table is unreadable; move details to an appendix and keep in the body what serves the argument. Readers should see in one table exactly where your contribution stands, at what cost and uncertainty.",
      "Visual accessibility is a duty, not decoration: about one in twelve men has red-green color blindness, so never rely on those two colors alone for distinction; use colorblind-friendly palettes, different marker shapes, and direct labels on lines. Test figures in grayscale and small size as they will print or display; tiny unreadable text and a figure collapsing in grayscale are design failure. Alt text and figure descriptions in digital versions serve screen readers. Arabic research reaches its whole audience with design respecting every eye.",
      "A scientific poster is your paper for a standing conference reader in minutes: a large title readable from afar, question and contribution at the top, few large figures and tables telling the story, little text in font readable from a meter, a clear visual path in columns or flow, and a QR code to your code, paper, and contact. A crowded poster of a whole paper shrunk is read by nobody. A short talk is one story: problem, gap, idea, main evidence, limits, a question for the audience — few slides with large figures, your speech explaining not reading slides. Practice aloud with strict timing; respecting audience time is part of your professionalism.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: بيانات رسم أمين وجدول نتائج بلا تضليل",
          en: "From zero: honest figure data and a non-misleading results table",
        },
        paragraphs: {
          ar: [
            "لنبنِ بيانات رسم مقارنة طرق بعدم يقينها وكلفتها، ونطبع جدول نتائج نصيًا مرتبًا من الأرضية للأعلى كما سيظهر في ورقتك. لاحظ العناصر الأمينة: كل رقم بفترة ثقة، كلفة بجانب دقة، وترتيب يكشف المساهمة دون إخفاء خط أساس قوي. الكود التالي يولد جدولًا نصيًا وبيانات رسم عمودي بمحور يبدأ من الصفر وأشرطة خطأ، نموذجًا تنقله لأداة الرسم التي تستخدمها.",
            "قبل رسم أي نتيجة اسأل: ما رسالة الرسم الواحدة؟ مقارنة طرق، أثر متغير، توزيع أخطاء، أم منحنى تعلم؟ رسم برسالتين يشتت؛ قسّمه رسمين. واختر نوع الرسم لبياناتك: أعمدة لمقارنات منفصلة، خطوط لاتجاه عبر زمن أو حجم، نقاط انتشار لعلاقة متغيرين، وخريطة حرارة لمصفوفة ارتباك أو شرائح. نوع خاطئ يخفي النمط الذي تريد إظهاره ولو كانت الأرقام صحيحة.",
          ],
          en: [
            "Build comparison figure data for methods with uncertainty and cost, printing a text results table ordered floor to top as it will appear in your paper. Notice honest elements: every number with a confidence interval, cost beside accuracy, and ordering revealing contribution without hiding a strong baseline. The code below generates a text table and bar-chart data with a zero-starting axis and error bars, a model to transfer to your plotting tool.",
            "Before drawing any result ask: what is the figure's one message? Method comparison, variable effect, error distribution, or learning curve? A figure with two messages distracts; split it into two. Choose chart type for your data: bars for discrete comparisons, lines for trend over time or size, scatter for two-variable relationships, heatmap for a confusion matrix or slices. The wrong type hides the pattern you want to show even with correct numbers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# جدول نتائج أمين وبيانات رسم بعدم يقين وكلفة\nrows = [("majority", 54.0, 1.2, 1), ("dictionary", 72.0, 1.8, 2),\n        ("strong LM baseline", 86.4, 0.9, 30), ("our method", 90.1, 0.7, 32),\n        ("ablate diacritics", 87.0, 0.8, 31)]\nprint(f"{\'method\':20s} {\'acc%\':>6s} {\'+-95%CI\':>8s} {\'min\':>4s}")\nfor name, acc, ci, minutes in rows:  # صفوف مرتبة من الأرضية للأعلى\n    bar = "#" * int(acc / 2)  # شريط نصي بمقياس يبدأ من الصفر\n    print(f"{name:20s} {acc:6.1f} {ci:8.1f} {minutes:4d}  {bar}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: صفوف طرق بدقة وفترة ثقة وكلفة، طباعة جدول مرتب وأشرطة نصية بمقياس صفري البداية. الأرقام نموذج صياغة تعليمي؛ في ورقتك من تجربتك الموثقة. جدول كهذا يرى فيه القارئ المساهمة وكلفتها وعدم يقينها بنظرة واحدة.",
            en: "Line by line: method rows with accuracy, confidence interval, and cost, printing an ordered table and text bars on a zero-starting scale. Numbers are a teaching phrasing model; in your paper they come from your documented experiment. In such a table readers see contribution, cost, and uncertainty at a glance.",
          },
          expectedOutput:
            "method                 acc%  +-95%CI  min\nmajority               54.0      1.2    1  ###########################\ndictionary             72.0      1.8    2  ####################################\nstrong LM baseline     86.4      0.9   30  ###########################################\nour method             90.1      0.7   32  #############################################\nablate diacritics      87.0      0.8   31  ###########################################",
        },
      },
      {
        title: {
          ar: "عناوين ذاتية الشرح وألوان مقروءة للجميع",
          en: "Self-explaining captions and colors readable by everyone",
        },
        paragraphs: {
          ar: [
            "عنوان رسم جيد يجيب وحده: ماذا يعرض؟ على أي بيانات وبذور؟ كيف يقرأ؟ ما الاستنتاج؟ مثال: «الشكل 1: دقة تصنيف المشاعر عبر لهجتين وفصحى (متوسط خمس بذور، أشرطة خطأ فترة ثقة 95%). التشكيل الكامل يحسّن اللهجات أكثر من الفصحى». قارئ يتصفح الرسوم والعناوين فقط — وهم كثيرون — يفهم قصة ورقتك. عنوان مثل «النتائج» أو «الشكل 1» وحده إهدار لأقوى مساحة إقناع في الورقة.",
            "ألوانك رسالة لا زخرفة: لوحة محدودة متسقة عبر كل رسوم الورقة، لون واحد يميز طريقتك دائمًا، وألوان صديقة لعمى الألوان مع أشكال علامات مختلفة ووسوم مباشرة. تجنب قوس قزح المتدرج الذي يوهم بحدود غير موجودة، والأحمر والأخضر وحدهما للصواب والخطأ. اختبر كل رسم رماديًا وصغيرًا قبل الإرسال؛ ما لا يقرأ في الاختبار لن يقرأ في مؤتمر.",
          ],
          en: [
            "A good figure caption answers alone: what does it show? On what data and seeds? How is it read? What is the conclusion? Example: 'Figure 1: Sentiment accuracy across two dialects and MSA (mean of five seeds, error bars 95% confidence interval). Full diacritization improves dialects more than MSA'. A reader browsing only figures and captions — and they are many — understands your paper's story. A caption like 'Results' or 'Figure 1' alone wastes the paper's strongest persuasion space.",
            "Your colors are a message, not decoration: a limited palette consistent across all paper figures, one color always marking your method, colorblind-friendly colors with different marker shapes and direct labels. Avoid rainbow gradients implying nonexistent boundaries, and red-green alone for right and wrong. Test every figure in grayscale and small before submission; what fails the test will not be read at a venue.",
          ],
        },
      },
      {
        title: {
          ar: "ملصق وعرض قصير: قصتك في دقائق واقفًا",
          en: "Poster and short talk: your story in standing minutes",
        },
        paragraphs: {
          ar: [
            "صمم ملصقك من بعيد لقريب: عنوان يقرأ من ثلاثة أمتار، سؤال ومساهمة في شريط علوي واضح، رسم أو جدول رئيس كبير في المنتصف، أعمدة قليلة بعناوين كبيرة، نص نقاط قصيرة لا فقرات، وخلاصة وحدود ورمز QR. اترك فراغًا أبيض سخيًا؛ الازدحام يطرد القارئ الواقف. تدرب على شرح ملصقك في دقيقتين وثلاثين ثانية: نسختان لكل زائر حسب وقته واهتمامه، واسأله عن عمله فالملصق حوار لا محاضرة.",
            "عرضك القصير قصة واحدة بشرائح قليلة: عنوان وسؤال، مشكلة وفجوة برسم، فكرة برسم بنية، دليل رئيس بجدول أو رسم واحد قوي، حدود وخطوة تالية، وشكر وأسئلة. شريحة واحدة رسالة واحدة وخط كبير، وكلامك يضيف ما لا تكتبه الشريحة. تدرب بصوت عالٍ بمؤقت ونسخة احتياطية من الشرائح؛ تجاوز الوقت يسرق أسئلة الجمهور ويترك انطباع عدم احتراف مهما قوي المحتوى.",
          ],
          en: [
            "Design your poster far to near: title readable from three meters, question and contribution in a clear top band, one large main figure or table in the center, few columns with large headings, short bullet text not paragraphs, conclusion, limits, and a QR code. Leave generous white space; crowding repels the standing reader. Practice explaining your poster in two minutes and thirty seconds: two versions per visitor by their time and interest, and ask about their work — a poster is dialogue, not lecture.",
            "Your short talk is one story in few slides: title and question, problem and gap with a figure, idea with an architecture figure, main evidence in one strong table or figure, limits and next step, thanks and questions. One slide one message in large font, your speech adding what the slide does not write. Practice aloud with a timer and a backup copy of slides; overrunning steals audience questions and leaves an unprofessional impression however strong the content.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: محور مقصوص يضخم فرقًا تافهًا",
            en: "Warning: a truncated axis exaggerates a trivial difference",
          },
          body: {
            ar: "رسم عمودي يبدأ من 85% يجعل فرق نقطتين يبدو مضاعفة. ابدأ من الصفر أو صرّح بالمقياس وبرره، ودع الأرقام تتكلم بلا مسرحية بصرية.",
            en: "A bar chart starting at 85% makes a two-point gap look like doubling. Start at zero or declare and justify the scale, letting numbers speak without visual theatre.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: رسم أم جدول أم نص؟",
          en: "Decision: figure, table, or text?",
        },
        headers: {
          ar: ["دليلك", "العرض الأنسب", "لماذا"],
          en: ["Your evidence", "Best display", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "مقارنة طرق بأرقام وكلفة وعدم يقين",
              "جدول نتائج مرتب",
              "دقة أرقام ومقارنة صفوف فورية",
            ],
            cellsEn: [
              "Method comparison with numbers, cost, uncertainty",
              "Ordered results table",
              "Numeric precision, instant row comparison",
            ],
          },
          {
            cellsAr: [
              "اتجاه عبر زمن أو حجم بيانات",
              "رسم خطي بأشرطة خطأ",
              "نمط الاتجاه يرى بصريًا",
            ],
            cellsEn: [
              "Trend over time or data size",
              "Line chart with error bars",
              "Trend pattern seen visually",
            ],
          },
          {
            cellsAr: [
              "أخطاء وشرائح لهجات",
              "خريطة حرارة أو أعمدة شرائح",
              "فشل شريحة يقفز للعين",
            ],
            cellsEn: [
              "Errors and dialect slices",
              "Heatmap or slice bars",
              "Slice failure jumps to the eye",
            ],
          },
          {
            cellsAr: [
              "رقم واحد رئيس",
              "نص صريح في ملخص ونتائج",
              "رسم لرقم وحيد إهدار مساحة",
            ],
            cellsEn: [
              "One main number",
              "Explicit text in abstract and results",
              "A figure for one number wastes space",
            ],
          },
          {
            cellsAr: [
              "ملصق مؤتمر لقارئ واقف",
              "رسم رئيس كبير ونقاط قليلة",
              "يقرأ في دقائق من متر",
            ],
            cellsEn: [
              "Conference poster for standing reader",
              "Large main figure, few bullets",
              "Read in minutes from a meter",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسم بلا عدم يقين ولا وسوم محاور",
          en: "Mistake: a figure without uncertainty or axis labels",
        },
        body: {
          ar: "أعمدة جميلة مجهولة الوحدات والثقة زخرفة لا دليل. وسوم ووحدات وأشرطة خطأ وعنوان ذاتي الشرح دائمًا.",
          en: "Pretty bars of unknown units and confidence are decoration, not evidence. Labels, units, error bars, and self-explaining caption always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أحمر وأخضر وحدهما للتمييز",
          en: "Mistake: red and green alone for distinction",
        },
        body: {
          ar: "عمى ألوان أحمر-أخضر شائع. لوحة صديقة وأشكال علامات ووسوم مباشرة واختبار رمادي.",
          en: "Red-green color blindness is common. Friendly palette, marker shapes, direct labels, and a grayscale test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملصق ورقة صغيرة مزدحمة",
          en: "Mistake: a crowded shrunk-paper poster",
        },
        body: {
          ar: "قارئ واقف لن يقرأ فقرات صغيرة. رسم رئيس كبير ونقاط قليلة وفراغ سخي وشرح دقيقتين مدرب.",
          en: "A standing reader will not read small paragraphs. Large main figure, few bullets, generous space, practiced two-minute explanation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رسم وجدول نتائج من تجربتك",
          en: "Exercise: result figure and table from your experiment",
        },
        prompt: {
          ar: "من نتائج مشروعك، ابنِ جدول نتائج مرتبًا من الأرضية للأعلى بدقة وعدم يقين وكلفة، ورسمًا رئيسًا واحدًا برسالة واحدة ومحاور موسومة وأشرطة خطأ وعنوان ذاتي الشرح. اختبر الرسم رماديًا وصغيرًا ووثّق إصلاحاتك.",
          en: "From your project results, build an ordered results table floor to top with accuracy, uncertainty, and cost, and one main figure with one message, labeled axes, error bars, and a self-explaining caption. Test the figure in grayscale and small, documenting fixes.",
        },
        requirements: {
          ar: [
            "جدول ورسم أمينان بعناوين ذاتية الشرح.",
            "اختبار رمادي وصغير موثق الإصلاحات.",
          ],
          en: [
            "Honest table and figure with self-explaining captions.",
            "Grayscale and small test with documented fixes.",
          ],
        },
        hint: {
          ar: "اسأل قارئًا: ما رسالة الرسم في خمس ثوانٍ؟",
          en: "Ask a reader: what is the figure's message in five seconds?",
        },
        solution: {
          language: "markdown",
          code: "الشكل 1: دقة عبر شرائح (متوسط 5 بذور، أشرطة خطأ 95%). التشكيل يحسّن اللهجات أكثر.\n| طريقة | دقة | ±95% | كلفة |\n",
          explanation: {
            ar: "رسم يفهم في ثوانٍ وعنوان يشرح ذاتيًا أقوى إقناع بصري.",
            en: "A figure understood in seconds with a self-explaining caption is the strongest visual persuasion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ملصق وشرح دقيقتين",
          en: "Exercise: poster and two-minute explanation",
        },
        prompt: {
          ar: "صمم مخطط ملصق بحثك: عنوان بعيد القراءة، سؤال ومساهمة، رسم رئيس، أعمدة قليلة بنقاط، حدود ورمز QR. واكتب نص شرح دقيقتين وثلاثين ثانية، وتدرب عليه بصوت عالٍ بمؤقت ووثّق تعديلاتك بعد تجربة على زميل.",
          en: "Design your research poster layout: far-readable title, question and contribution, main figure, few bullet columns, limits and QR code. Write two-minute and thirty-second explanation scripts, practice aloud with a timer, and document changes after trying on a colleague.",
        },
        requirements: {
          ar: [
            "مخطط ملصق بمسار بصري وفراغ سخي.",
            "شرحان مدربان بمؤقت وتعديلات موثقة.",
          ],
          en: [
            "Poster layout with visual path and generous space.",
            "Two timed practiced explanations with documented changes.",
          ],
        },
        hint: {
          ar: "الملصق حوار: اسأل الزائر عن عمله أيضًا.",
          en: "A poster is dialogue: ask the visitor about their work too.",
        },
        solution: {
          language: "markdown",
          code: "# ملصق: عنوان كبير | سؤال ومساهمة | رسم رئيس | حدود | QR\nشرح دقيقتين: مشكلة، فجوة، فكرة، دليل، حدود، سؤال للزائر\n",
          explanation: {
            ar: "ملصق مقروء واقفًا وشرح مدرب يفتحان أبواب تعاون بحثي.",
            en: "A standing-readable poster and practiced explanation open research collaboration doors.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رسم برسالة واحدة ومحاور موسومة وعدم يقين وعنوان ذاتي الشرح.",
      "جدول مرتب من الأرضية للأعلى بدقة وكلفة وعدم يقين.",
      "ألوان صديقة لعمى الألوان واختبار رمادي وصغير دائمًا.",
      "ملصق لقارئ واقف: رسم رئيس كبير ونقاط قليلة وفراغ سخي.",
      "عرض قصير قصة واحدة بشرائح قليلة وتدرب بمؤقت.",
    ],
    takeawaysEn: [
      "A figure with one message, labeled axes, uncertainty, self-explaining caption.",
      "Ordered table floor to top with accuracy, cost, and uncertainty.",
      "Colorblind-friendly colors and always a grayscale small test.",
      "Poster for a standing reader: large main figure, few bullets, generous space.",
      "Short talk: one story, few slides, practiced with a timer.",
    ],
    glossary: [
      {
        term: "العنوان الشارح (Caption)",
        definition: {
          ar: "نص يشرح الرسم أو الجدول وبياناته واستنتاجه ذاتيًا.",
          en: "Text explaining a figure or table, its data, and conclusion self-containedly.",
        },
      },
      {
        term: "أشرطة الخطأ (Error Bars)",
        definition: {
          ar: "علامات عدم يقين حول قيمة مقاسة في رسم.",
          en: "Uncertainty marks around a measured value in a figure.",
        },
      },
      {
        term: "لوحة صديقة لعمى الألوان (Colorblind-Friendly Palette)",
        definition: {
          ar: "ألوان مميزة لمن لديهم عمى ألوان أحمر-أخضر وغيره.",
          en: "Colors distinguishable for red-green and other color blindness.",
        },
      },
      {
        term: "الملصق العلمي (Scientific Poster)",
        definition: {
          ar: "عرض بصري مكثف لبحث يقرأ واقفًا في مؤتمر بدقائق.",
          en: "A condensed visual research display read standing at a venue in minutes.",
        },
      },
      {
        term: "المسار البصري (Visual Path)",
        definition: {
          ar: "ترتيب عناصر يوجه عين القارئ بتسلسل مقصود.",
          en: "Element ordering guiding the reader's eye in an intended sequence.",
        },
      },
      {
        term: "خريطة الحرارة (Heatmap)",
        definition: {
          ar: "رسم مصفوفة بألوان شدة قيم كأخطاء وشرائح.",
          en: "A matrix figure with value-intensity colors, e.g. errors and slices.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# عناصر رسم أمين لا تُنسى\nelements = ["رسالة واحدة", "محاور موسومة بوحدات", "عدم يقين ظاهر",\n            "مقياس أمين", "عنوان ذاتي الشرح", "ألوان مقروءة للجميع"]\nfor e in elements:\n    print("-", e)',
    quiz: [
      {
        questionAr: "رسم عمودي يبدأ محوره من 85% ويظهر فرقًا ضخمًا. حكمك؟",
        questionEn:
          "A bar chart axis starts at 85% showing a huge gap. Judgment?",
        optionsAr: [
          "مقياس مضلل يضخم فرقًا صغيرًا؛ ابدأ من الصفر أو صرّح وبرر",
          "رسم مقنع ممتاز، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "الألوان جميلة إذن صحيح، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "المحور لا يهم، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Misleading scale exaggerating a small gap; start at zero or declare and justify",
          "Excellent persuasive figure, without any further checking or fair comparison",
          "Pretty colors so it is correct, because the number alone always suffices for judgment",
          "Axes do not matter, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr:
          "الأمانة البصرية جزء من الأمانة العلمية ويكشفها المحكمون.",
        explanationEn:
          "Visual honesty is part of scientific honesty and reviewers spot it.",
      },
      {
        questionAr: "عنوان رسم مكتوب: «النتائج». عيبه؟",
        questionEn: "A figure caption reads: 'Results'. Its flaw?",
        optionsAr: [
          "قصير جدًا فقط، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "لا يشرح بيانات ولا قراءة ولا استنتاجًا؛ عنوان ذاتي الشرح واجب",
          "بالعربية، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "بلا رقم شكل، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Merely too short, without any further checking or fair comparison",
          "Explains no data, reading, or conclusion; a self-explaining caption is required",
          "In Arabic, because the number alone always suffices for judgment",
          "No figure number, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "قارئ الرسوم والعناوين يجب أن يفهم القصة وحده.",
        explanationEn:
          "The figures-and-captions reader must understand the story alone.",
      },
      {
        questionAr: "تمييز طريقتين بالأحمر والأخضر فقط في رسمك. المشكلة؟",
        questionEn:
          "Distinguishing two methods by red and green only in your figure. Problem?",
        optionsAr: [
          "لا مشكلة، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "الألوان زاهية، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "عمى ألوان أحمر-أخضر شائع؛ أضف أشكالًا ووسومًا ولوحة صديقة",
          "الطباعة أرخص، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "No problem, without any further checking or fair comparison",
          "Colors are vivid, because the number alone always suffices for judgment",
          "Red-green color blindness is common; add shapes, labels, friendly palette",
          "Printing is cheaper, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "إمكانية الوصول البصرية واجب تصميم لا زخرفة.",
        explanationEn: "Visual accessibility is a design duty, not decoration.",
      },
      {
        questionAr: "ملصقك نص ورقة كاملة بخط صغير مزدحم. مصيره في مؤتمر؟",
        questionEn:
          "Your poster is a whole paper's text in small crowded font. Its venue fate?",
        optionsAr: [
          "يقرأه الجميع بعناية، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "يحتاج ألوانًا أكثر فقط، دون توثيق أو تحقق مستقل من النتيجة",
          "يفوز بجائزة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "لا يقرأه واقف في دقائق؛ رسم رئيس ونقاط قليلة وفراغ سخي",
        ],
        optionsEn: [
          "Everyone reads it carefully, without any further checking or fair comparison",
          "Only needs more colors, without documentation or independent verification",
          "Wins a prize, because the number alone always suffices for judgment",
          "No standing reader reads it in minutes; main figure, few bullets, generous space",
        ],
        answer: 3,
        explanationAr: "الملصق لقارئ واقف بدقائق لا لقارئ مكتبة بساعات.",
        explanationEn:
          "A poster is for a standing reader in minutes, not a library reader in hours.",
      },
    ],
  },
  {
    slug: "submitting-peer-review-rebuttal",
    titleAr:
      "التقديم والتحكيم والرد على المحكمين (Submitting, Peer Review & Rebuttal): من مسودة إلى منشور",
    titleEn: "Submitting, Peer Review, and Rebuttal: From Draft to Published",
    summaryAr:
      "النشر العلمي بوابة جودة لا يانصيب: اختيار جهة مناسبة، تقديم منضبط بمواعيد وتنسيق، تحكيم أقران (Peer Review) يفحص مساهمتك ودليلك، ورد على المحكمين (Rebuttal) مهني يحول النقد إلى ورقة أقوى، وقبول أو رفض يتعلم منه الباحث. تتعلم من الصفر خريطة جهات النشر في الذكاء الاصطناعي، ومعايير اختيارها، وأخلاقيات التقديم، وكتابة رد يقنع دون صدام.",
    summaryEn:
      "Scientific publishing is a quality gate, not a lottery: choosing a fitting venue, disciplined submission with deadlines and format, peer review examining your contribution and evidence, a professional rebuttal turning critique into a stronger paper, and acceptance or rejection a researcher learns from. From zero you learn the AI venue map, selection criteria, submission ethics, and writing a convincing rebuttal without confrontation.",
    duration: "80 دقيقة",
    source: "https://neurips.cc/Conferences/2024/CallForPapers",
    prerequisitesAr: [
      "دروس كتابة الورقة والرسوم والمراجعة الذاتية.",
      "مسودة ورقة أو مشروع بحثي يقترب من الاكتمال.",
      "فهم خطوط أساس وإحصاء وحدود من الوحدة الثانية.",
    ],
    prerequisitesEn: [
      "Paper writing, figures, and self-review lessons.",
      "A paper draft or research project nearing completion.",
      "Baselines, statistics, and limits from Unit 2.",
    ],
    objectivesAr: [
      "خريطة جهات نشر ذكاء اصطناعي: مؤتمرات ومجلات وورش ومسودات.",
      "اختيار جهة بملاءمة موضوع وجمهور وموعد ومستوى نضج عمل.",
      "تقديم منضبط: تنسيق وحدود وإخفاء هوية ومواد تكميلية وكود.",
      "فهم تحكيم الأقران ومعاييره وقراءة تقاريره بلا انفعال.",
      "كتابة رد محكمين مهني بنقاط محددة وتعديلات موثقة.",
    ],
    objectivesEn: [
      "Map AI venues: conferences, journals, workshops, and preprints.",
      "Choose a venue by topic fit, audience, deadline, and work maturity.",
      "Submit with discipline: format, limits, anonymization, supplementary material, code.",
      "Understand peer review and its criteria; read reports without emotion.",
      "Write a professional rebuttal with specific points and documented changes.",
    ],
    explanationAr: [
      "جهات النشر في الذكاء الاصطناعي أنواع: مؤتمرات كبرى محكمة مثل NeurIPS وICML وICLR للتعلم الآلي وACL للغة وCVPR للرؤية، تنشر أوراقًا كاملة بتحكيم صارم ومواعيد سنوية؛ مجلات علمية بتحكيم أبطأ ومساحة أطول؛ ورش عمل (Workshops) ملحقة بالمؤتمرات لأعمال ناشئة وموضوعات مركزة، بوابة ممتازة لباحث جديد؛ ومسودات arXiv للنشر الفوري غير المحكم. اختيار الجهة قرار استراتيجي: ملاءمة موضوع وجمهور يقرأ عملك، موعد يناسب نضج نتائجك، مستوى تنافسية واقعي، وسياسات كود وبيانات وأخلاقيات. ورقة عربية لغوية في ورشة لغة عربية قد تجد جمهورها الحقيقي أكثر من مؤتمر عام ضخم.",
      "التقديم المنضبط احترام لقواعد الجهة: تنسيق وحدود صفحات، إخفاء هوية (Anonymization) عند التحكيم المزدوج التعمية — حذف أسماء ومؤسسات وروابط تكشفك وإحالات ذاتية بصيغة الغائب — مواد تكميلية (Supplementary Material) بتفاصيل وكود، وإقرارات أخلاقيات وبيانات ومساهمات مؤلفين. مواعيد صارمة لا ترحم؛ خطط عكسيًا من الموعد بأسابيع للمراجعة الذاتية واختبار الإصدار. أخلاقيات تقديم صارمة: لا تقديم مزدوج لنفس العمل لجهتين محكمتين معًا، لا انتحال ولا إعادة نشر ذاتي خفية، وكل مؤلف مساهم فعلًا وموافق. خرق واحد يهدم سمعة بنيتها سنوات.",
      "تحكيم الأقران (Peer Review) فحص خبراء مستقلين لورقتك: جدة المساهمة وأهميتها، سلامة الطريقة والتجربة وعدالة المقارنة، قوة الدليل وإحصاؤه، وضوح الكتابة، وحدود معلنة. محكمون متطوعون مشغولون؛ وضوحك من الصفحة الأولى احترام لوقتهم وخدمة لورقتك. تقارير التحكيم نقد للعمل لا للشخص، ولو قست صياغتها أحيانًا. اقرأها بعد تهدئة انفعال، صنف ملاحظاتها: خطأ عندك يصلح، سوء فهم يوضح في النص، طلب تجربة إضافية يقيم بكلفته وقيمته، واعتراض جوهري يرد عليه بدليل. حتى الرفض بتقارير جيدة خريطة تحسين مجانية من خبراء.",
      "الرد على المحكمين (Rebuttal) وثيقة إقناع مهنية قصيرة: شكر محدد، رد نقطة نقطة بأرقام وتجارب إضافية عند الحاجة، تعديلات موثقة بمواضعها في الورقة، واعتراف صريح بما لا تستطيع إصلاحه وحدوده. لا صدام ولا سخرية ولا تجاهل ملاحظة صعبة؛ المحكم الذي أخطأ فهمًا غالبًا يشير لغموض في نصك أصلحه للقراء كلهم. رئيس منطقة أو محرر يقرر بموازنة التقارير والرد. قبول يفتح مراجعة أخيرة وعرضًا، ورفض يفتح تحسينًا وتقديمًا لجهة أنسب؛ باحثون كبار لديهم رفضات كثيرة موثقة في أدراجهم، والفرق أنهم تعلموا منها وأعادوا التقديم أقوى.",
    ],
    explanationEn: [
      "AI publication venues have types: major peer-reviewed conferences like NeurIPS, ICML, ICLR for machine learning, ACL for language, CVPR for vision, publishing full papers with strict review and annual deadlines; scientific journals with slower review and longer space; workshops attached to conferences for emerging work and focused topics, an excellent gate for a new researcher; and arXiv preprints for instant unreviewed posting. Venue choice is strategic: topic and audience fit who will read your work, a deadline matching result maturity, realistic competitiveness, and code, data, and ethics policies. An Arabic language paper in an Arabic NLP workshop may find its true audience more than in a huge general conference.",
      "Disciplined submission respects venue rules: format and page limits, anonymization under double-blind review — removing names, institutions, revealing links, and self-citations in third person — supplementary material with details and code, and ethics, data, and author-contribution declarations. Deadlines are unforgiving; plan backward weeks for self-review and release testing. Submission ethics are strict: no simultaneous double submission of the same work to two reviewed venues, no plagiarism or hidden self-republication, and every author truly contributing and consenting. One violation demolishes a reputation built over years.",
      "Peer review is independent experts examining your paper: contribution novelty and importance, method and experiment soundness and comparison fairness, evidence strength and statistics, writing clarity, and declared limits. Reviewers are busy volunteers; your clarity from page one respects their time and serves your paper. Review reports critique the work, not the person, however harsh their phrasing sometimes. Read them after emotions settle, classifying notes: your error to fix, misunderstanding to clarify in text, extra-experiment requests weighed by cost and value, and substantive objections answered with evidence. Even rejection with good reports is a free improvement map from experts.",
      "A rebuttal is a short professional persuasion document: specific thanks, point-by-point replies with numbers and extra experiments when needed, documented changes with their locations in the paper, and explicit admission of what you cannot fix and its limits. No confrontation, sarcasm, or ignoring a hard note; a reviewer who misunderstood usually points to ambiguity in your text — fix it for all readers. An area chair or editor decides balancing reports and rebuttal. Acceptance opens final revision and presentation; rejection opens improvement and submission to a fitter venue. Great researchers have many documented rejections in their drawers; the difference is they learned from them and resubmitted stronger.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: اختيار جهة وخطة تقديم عكسية من الموعد",
          en: "From zero: venue choice and a backward submission plan from the deadline",
        },
        paragraphs: {
          ar: [
            "لنبنِ قرار اختيار جهة عمليًا: ورقة لهجات عربية ناضجة بتجربة قوية قد تستهدف مؤتمر لغة رئيسًا، ونسخة ناشئة منها ورشة عربية متخصصة لبناء جمهور وملاحظات، ومسودة arXiv لنشر فوري وأولوية زمنية مع فهم أنها غير محكمة. معايير القرار مكتوبة: ملاءمة موضوع، جمهور، موعد، تنافسية واقعية، سياسات كود وأخلاقيات. الكود التالي يقيّم جهات افتراضية بمعايير موزونة ويطبع ترتيبًا، نموذج قرار منظم لا انطباع لحظي.",
            "خطة عكسية من موعد التقديم: قبل ثمانية أسابيع تجارب رئيسة مكتملة، قبل أربعة مسودة كاملة ومراجعة ذاتية، قبل أسبوعين قراءة زميل وإصلاحات وإصدار كود مختبر، قبل أيام تنسيق وإخفاء هوية ومواد تكميلية، ويوم التقديم هامش أعطال تقنية. من يبدأ الكتابة قبل الموعد بأسبوع يقدم مسودة أولى مهما كانت نتائجه قوية.",
          ],
          en: [
            "Build a practical venue decision: a mature Arabic dialect paper with a strong experiment may target a main language conference, an emerging version a specialized Arabic workshop to build audience and feedback, and an arXiv preprint for instant posting and timestamp priority, understanding it is unreviewed. Decision criteria written: topic fit, audience, deadline, realistic competitiveness, code and ethics policies. The code below scores hypothetical venues by weighted criteria and prints a ranking — an organized decision model, not a momentary impression.",
            "Backward plan from submission deadline: eight weeks before, main experiments complete; four weeks, full draft and self-review; two weeks, colleague reading, fixes, and tested code release; days before, format, anonymization, and supplementary material; submission day, margin for technical failures. Whoever starts writing a week before the deadline submits a first draft however strong the results.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم جهات نشر افتراضية بمعايير موزونة\nvenues = {\n    "main language conf": {"fit": 9, "audience": 8, "deadline": 6, "realism": 5},\n    "arabic workshop": {"fit": 10, "audience": 7, "deadline": 9, "realism": 8},\n    "general ML conf": {"fit": 6, "audience": 9, "deadline": 5, "realism": 4},\n}\nweights = {"fit": 3, "audience": 2, "deadline": 2, "realism": 2}  # أوزان معايير القرار\nfor name, scores in venues.items():\n    total = sum(scores[k] * weights[k] for k in weights)  # مجموع موزون\n    print(f"{name:22s} score={total}")\nprint("note: أرقام افتراضية لتدريب القرار المنظم")',
          explanation: {
            ar: "شرح سطرًا سطرًا: جهات بدرجات معايير، أوزان قرار معلنة، ومجموع موزون لكل جهة. ورشة متخصصة قد تتفوق لعمل ناشئ على مؤتمر عام ضخم؛ القرار بمعايير مكتوبة لا ببريق الأسماء.",
            en: "Line by line: venues with criterion scores, declared decision weights, and a weighted total per venue. A specialized workshop may beat a huge general conference for emerging work; decision by written criteria, not name glamour.",
          },
          expectedOutput:
            "main language conf     score=65\narabic workshop        score=78\ngeneral ML conf        score=54\nnote: أرقام افتراضية لتدريب القرار المنظم",
        },
      },
      {
        title: {
          ar: "قراءة تقارير التحكيم وتصنيف ملاحظاتها",
          en: "Reading review reports and classifying their notes",
        },
        paragraphs: {
          ar: [
            "عند وصول التقارير، لا ترد في ساعة الانفعال الأولى. اقرأ، اتركها يومًا، ثم صنف كل ملاحظة: (1) خطأ حقيقي عندي — أصلحه وأشكر. (2) سوء فهم سببه غموض نصي — أوضح في الورقة لا في الرد فقط. (3) طلب تجربة أو تحليل إضافي — أقيم كلفته وقيمته وأنفذ الأعلى قيمة. (4) اعتراض جوهري على مساهمة أو طريقة — أرد بدليل وأرقام وحدود صريحة. (5) ذوق أو تفضيل — أوازن دون أن أفسد حجة الورقة. تصنيف مكتوب يحول تقارير مؤلمة إلى خطة عمل واضحة.",
            "لاحظ اتفاق المحكمين واختلافهم: ملاحظة يكررها ثلاثة محكمين إشارة قوية لضعف حقيقي أو غموض عام، وملاحظة منفردة قد تكون ذوقًا أو خطأ فهم. درجات المحكمين وثقتهم بمعرفتهم سياق لتقاريرهم لا حكم نهائي وحده؛ رئيس المنطقة يقرأ الحجة كلها. هدفك في الرد إقناع قارئ عادل أن ملاحظات جوهرية عولجت، لا الفوز بجدال مع كل محكم على حدة.",
          ],
          en: [
            "When reports arrive, do not reply in the first emotional hour. Read, rest a day, then classify every note: (1) my real error — fix and thank. (2) Misunderstanding caused by my text's ambiguity — clarify in the paper, not only the reply. (3) Extra experiment or analysis request — weigh cost and value, run the highest-value. (4) Substantive objection to contribution or method — answer with evidence, numbers, and explicit limits. (5) Taste or preference — balance without breaking the paper's argument. Written classification turns painful reports into a clear action plan.",
            "Notice reviewer agreement and disagreement: a note repeated by three reviewers strongly signals real weakness or general ambiguity; a lone note may be taste or misunderstanding. Reviewer scores and confidence contextualize reports, not a final verdict alone; the area chair reads the whole argument. Your rebuttal goal is convincing a fair reader that substantive notes were addressed, not winning an argument with each reviewer separately.",
          ],
        },
      },
      {
        title: {
          ar: "كتابة رد محكمين يقنع دون صدام",
          en: "Writing a rebuttal that convinces without confrontation",
        },
        paragraphs: {
          ar: [
            "بنية رد مهني: شكر محدد بملاحظات أفادت فعلًا، ملخص تعديلات رئيسة وتجارب إضافية بأرقامها، رد نقطة نقطة مرقمًا كما في التقارير، مواضع تعديلات في الورقة، واعتراف حدود باقية وخططها. كل رد بدليل: رقم جديد، استئصال إضافي، توضيح نصي، أو استشهاد يصحح واقعة. عبارات مثل «المحكم لم يفهم» تستبدل بـ«نوضح في القسم كذا أن... وقد عدلنا النص ليبرز ذلك». أنت تكتب لقارئ عادل يقرر، لا لخصم تنتصر عليه.",
            "إن طلب محكم تجربة مستحيلة بمواردك أو خارج نطاق الورقة، اشرح بصدق واعرض بديلًا جزئيًا أو حدًا معلنًا وخطة مستقبلية محددة. وإن أخطأ محكم واقعة في ورقتك، صححها بأدب وإشارة موضع دقيقة. الكود التالي قالب رد نقطة نقطة قابل للتتبع؛ املأه من تصنيف ملاحظاتك ولا تترك ملاحظة جوهرية بلا رد، فالصمت عن الصعب أبلغ اعتراف عند القارئ العادل.",
          ],
          en: [
            "Professional rebuttal structure: specific thanks for notes that truly helped, summary of main changes and extra experiments with numbers, point-by-point replies numbered as in reports, change locations in the paper, and admission of remaining limits and plans. Every reply with evidence: a new number, extra ablation, textual clarification, or citation correcting a fact. Phrases like 'the reviewer did not understand' become 'we clarify in section X that... and revised the text to highlight this'. You write for a fair deciding reader, not an opponent to defeat.",
            "If a reviewer requests an experiment impossible with your resources or outside the paper's scope, explain honestly and offer a partial alternative or declared limit with a specific future plan. If a reviewer errs on a fact in your paper, correct it politely with a precise location pointer. The code below is a trackable point-by-point rebuttal template; fill it from your note classification and leave no substantive note unanswered, because silence on the hard one is the loudest admission to a fair reader.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قالب رد محكمين نقطة نقطة قابل للتتبع\npoints = [\n    ("R1: خط أساس حديث غائب", "أضفنا مقارنة به: دقته 86.4 مقابل 90.1 لنا، جدول 2"),\n    ("R2: بذرة واحدة فقط", "كررنا بخمس بذور: متوسط 90.1 وفترة ثقة 0.8-3.2 للفرق"),\n    ("R3: تعميم اللهجات واسع", "ضيّقنا الادعاء للهجتين المدروستين وصرّحنا بالحد في قسم الحدود"),\n]\nfor note, reply in points:  # كل ملاحظة وردها بدليل أو تعديل\n    print(note)\n    print("  ->", reply)\nprint("points answered:", len(points))',
          explanation: {
            ar: "شرح سطرًا سطرًا: ملاحظات محكمين وردود بدليل رقمي أو تعديل موثق، وطباعة نقطة نقطة. الأرقام نموذج صياغة؛ في ردك من تجاربك الفعلية. رد كهذا يقنع قارئًا عادلًا أن النقد عولج بجدية.",
            en: "Line by line: reviewer notes and replies with numeric evidence or documented change, printed point by point. Numbers are a phrasing model; in your rebuttal they come from actual experiments. Such a rebuttal convinces a fair reader that critique was seriously addressed.",
          },
          expectedOutput:
            "R1: خط أساس حديث غائب\n  -> أضفنا مقارنة به: دقته 86.4 مقابل 90.1 لنا، جدول 2\nR2: بذرة واحدة فقط\n  -> كررنا بخمس بذور: متوسط 90.1 وفترة ثقة 0.8-3.2 للفرق\nR3: تعميم اللهجات واسع\n  -> ضيّقنا الادعاء للهجتين المدروستين وصرّحنا بالحد في قسم الحدود\npoints answered: 3",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أين تقدم عملك ومتى؟",
          en: "Decision: where and when do you submit your work?",
        },
        headers: {
          ar: ["وضع عملك", "جهة مناسبة", "لماذا"],
          en: ["Your work's state", "Fitting venue", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "نتيجة ناشئة واعدة غير مكتملة",
              "ورشة متخصصة",
              "جمهور مركز وملاحظات لبناء أقوى",
            ],
            cellsEn: [
              "Promising emerging incomplete result",
              "Specialized workshop",
              "Focused audience and feedback to build stronger",
            ],
          },
          {
            cellsAr: [
              "تجربة قوية مكتملة ومساهمة واضحة",
              "مؤتمر رئيس في تخصصك",
              "تحكيم صارم وجمهور المجال الواسع",
            ],
            cellsEn: [
              "Strong complete experiment, clear contribution",
              "Main venue in your specialty",
              "Strict review and the field's broad audience",
            ],
          },
          {
            cellsAr: [
              "عمل طويل تفصيلي ناضج",
              "مجلة علمية",
              "مساحة وتحكيم أبطأ وأعمق",
            ],
            cellsEn: [
              "Long detailed mature work",
              "Scientific journal",
              "Space and slower deeper review",
            ],
          },
          {
            cellsAr: [
              "أولوية زمنية ونشر فوري",
              "مسودة arXiv مع فهم أنها غير محكمة",
              "سرعة وانتشار قبل التحكيم الرسمي",
            ],
            cellsEn: [
              "Timestamp priority and instant posting",
              "arXiv preprint, understanding it is unreviewed",
              "Speed and spread before formal review",
            ],
          },
          {
            cellsAr: [
              "رفض بتقارير مفيدة",
              "تحسين ثم جهة أنسب أو دورة تالية",
              "التقارير خريطة إصلاح مجانية",
            ],
            cellsEn: [
              "Rejection with useful reports",
              "Improve, then fitter venue or next cycle",
              "Reports are a free fix map",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقديم مزدوج لنفس العمل لجهتين محكمتين",
          en: "Mistake: double-submitting the same work to two reviewed venues",
        },
        body: {
          ar: "خرق أخلاقي يهدم السمعة وقد يحظر النشر. جهة محكمة واحدة في كل مرة، ومسودة علنية وفق سياسة الجهة.",
          en: "An ethical violation demolishing reputation and possibly banning publication. One reviewed venue at a time; public preprint per venue policy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رد انفعالي صدامي على المحكمين",
          en: "Mistake: an emotional confrontational rebuttal",
        },
        body: {
          ar: "الصدام يقنع القارئ العادل ضدك. شكر محدد ورد نقطة نقطة بدليل وتعديلات موثقة واعتراف حدود.",
          en: "Confrontation convinces the fair reader against you. Specific thanks, point-by-point evidence replies, documented changes, admitted limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار جهة ببريق الاسم لا ملاءمة العمل",
          en: "Mistake: choosing a venue by name glamour, not work fit",
        },
        body: {
          ar: "جمهور متخصص صغير قد يقرأ عملك العربي ويبني عليه أكثر من مؤتمر عام ضخم لا يراه.",
          en: "A small specialized audience may read and build on your Arabic work more than a huge general conference never seeing it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قرار جهة وخطة تقديم عكسية",
          en: "Exercise: venue decision and backward submission plan",
        },
        prompt: {
          ar: "لعملك الحالي، قيّم ثلاث جهات محتملة بمعايير مكتوبة موزونة (ملاءمة، جمهور، موعد، واقعية، سياسات)، واختر واحدة بمبرر، وابنِ خطة عكسية من موعدها: تجارب، مسودة، مراجعة ذاتية، قراءة زميل، إصدار كود، تنسيق وإخفاء هوية.",
          en: "For your current work, score three candidate venues by written weighted criteria (fit, audience, deadline, realism, policies), choose one with justification, and build a backward plan from its deadline: experiments, draft, self-review, colleague reading, code release, format and anonymization.",
        },
        requirements: {
          ar: [
            "قرار جهة بمعايير موزونة مكتوبة.",
            "خطة عكسية بمراحل ومواعيد وهامش أعطال.",
          ],
          en: [
            "Venue decision by written weighted criteria.",
            "Backward plan with stages, dates, and failure margin.",
          ],
        },
        hint: {
          ar: "واقعية التنافسية جزء من القرار لا إحباط منه.",
          en: "Competitiveness realism is part of the decision, not discouragement from it.",
        },
        solution: {
          language: "markdown",
          code: "# قرار جهة: معايير موزونة .. اختيار .. مبرر ..\n# خطة عكسية: -8 أسابيع تجارب، -4 مسودة، -2 قراءة زميل، -أيام تنسيق\n",
          explanation: {
            ar: "قرار منظم وخطة عكسية يحولان موعدًا مخيفًا إلى مراحل منجزة.",
            en: "An organized decision and backward plan turn a frightening deadline into completed stages.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رد محكمين على تقارير افتراضية",
          en: "Exercise: rebuttal to hypothetical reviews",
        },
        prompt: {
          ar: "تقارير افتراضية: محكم يطلب خط أساس حديثًا، وآخر يشكك ببذرة واحدة، وثالث يعترض على تعميم واسع. صنف الملاحظات، واكتب ردًا نقطة نقطة بدليل أو تعديل أو اعتراف حد، بأسلوب مهني بلا صدام، وملخص تعديلات بمواضعها.",
          en: "Hypothetical reviews: one requests a strong recent baseline, another doubts a single seed, a third objects to broad generalization. Classify the notes and write a point-by-point rebuttal with evidence, change, or admitted limit, in professional non-confrontational style, with a changes summary and locations.",
        },
        requirements: {
          ar: [
            "تصنيف ملاحظات ورد كامل لكل نقطة جوهرية.",
            "أسلوب مهني وتعديلات موثقة المواضع.",
          ],
          en: [
            "Note classification and complete reply to every substantive point.",
            "Professional style and changes with documented locations.",
          ],
        },
        hint: {
          ar: "اكتب لقارئ عادل يقرر لا لخصم تنتصر عليه.",
          en: "Write for a fair deciding reader, not an opponent to defeat.",
        },
        solution: {
          language: "markdown",
          code: "نشكر المحكمين على ملاحظات حسّنت الورقة.\nR1: أضفنا خط الأساس الحديث، جدول 2 .. R2: خمس بذور وفترة ثقة ..\nR3: ضيّقنا الادعاء وصرّحنا بالحد، قسم الحدود ..\n",
          explanation: {
            ar: "رد مهني بدليل يحول النقد إلى ورقة أقوى وفرصة قبول أعلى.",
            en: "A professional evidence rebuttal turns critique into a stronger paper and higher acceptance chance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جهات بأنواع: مؤتمرات ومجلات وورش ومسودات، واختيار بملاءمة لا بريق.",
      "تقديم منضبط بتنسيق وإخفاء هوية ومواد تكميلية وأخلاقيات صارمة.",
      "تحكيم أقران فحص مساهمة ودليل وعدالة؛ تقاريره خريطة تحسين.",
      "رد نقطة نقطة بدليل وتعديلات موثقة واعتراف حدود بلا صدام.",
      "رفض بتقارير جيدة تحسين وتقديم أقوى، لا نهاية باحث.",
    ],
    takeawaysEn: [
      "Venue types: conferences, journals, workshops, preprints; choose by fit, not glamour.",
      "Disciplined submission: format, anonymization, supplementary material, strict ethics.",
      "Peer review examines contribution, evidence, fairness; reports are an improvement map.",
      "Point-by-point evidence rebuttal, documented changes, admitted limits, no confrontation.",
      "Rejection with good reports means improvement and stronger resubmission, not a researcher's end.",
    ],
    glossary: [
      {
        term: "تحكيم الأقران (Peer Review)",
        definition: {
          ar: "فحص خبراء مستقلين لمساهمة ورقة ودليلها ووضوحها.",
          en: "Independent experts examining a paper's contribution, evidence, and clarity.",
        },
      },
      {
        term: "الرد على المحكمين (Rebuttal)",
        definition: {
          ar: "وثيقة رد مهني نقطة نقطة بدليل وتعديلات موثقة.",
          en: "A professional point-by-point reply document with evidence and documented changes.",
        },
      },
      {
        term: "إخفاء الهوية (Anonymization)",
        definition: {
          ar: "حذف ما يكشف المؤلفين عند تحكيم مزدوج التعمية.",
          en: "Removing author-revealing material under double-blind review.",
        },
      },
      {
        term: "المواد التكميلية (Supplementary Material)",
        definition: {
          ar: "تفاصيل وكود ونتائج إضافية ترافق الورقة المقدمة.",
          en: "Extra details, code, and results accompanying a submitted paper.",
        },
      },
      {
        term: "ورشة العمل (Workshop)",
        definition: {
          ar: "جهة مركزة ملحقة بمؤتمر لأعمال ناشئة وموضوعات محددة.",
          en: "A focused venue attached to a conference for emerging work and specific topics.",
        },
      },
      {
        term: "التقديم المزدوج (Double Submission)",
        definition: {
          ar: "تقديم نفس العمل لجهتين محكمتين معًا، خرق أخلاقي.",
          en: "Submitting the same work to two reviewed venues simultaneously, an ethical violation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# خريطة جهات نشر الذكاء الاصطناعي\nvenues = {"مؤتمرات رئيسة": "NeurIPS/ICML/ACL/CVPR", "مجلات": "تحكيم أبطأ ومساحة أطول",\n          "ورش": "أعمال ناشئة مركزة", "arXiv": "مسودة فورية غير محكمة"}\nfor kind, desc in venues.items():\n    print(kind, "->", desc)',
    quiz: [
      {
        questionAr: "عمل عربي ناشئ واعد غير مكتمل. أنسب بوابة أولى غالبًا؟",
        questionEn:
          "Promising emerging incomplete Arabic work. Usually the best first gate?",
        optionsAr: [
          "ورشة متخصصة بجمهور مركز وملاحظات بناءة",
          "أكبر مؤتمر عام فورًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "لا نشر أبدًا حتى الكمال، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "تقديم مزدوج لجهتين، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Specialized workshop with focused audience and constructive feedback",
          "Biggest general conference immediately, without any further checking or fair comparison",
          "Never publish until perfection, because the number alone always suffices for judgment",
          "Double-submit to two venues, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr: "ملاءمة جهة لمرحلة العمل وجمهوره قرار استراتيجي.",
        explanationEn:
          "Venue fit to work stage and audience is a strategic decision.",
      },
      {
        questionAr: "محكم أخطأ فهم نقطة جوهرية في ورقتك. ردك المهني؟",
        questionEn:
          "A reviewer misunderstood a substantive point in your paper. Professional reply?",
        optionsAr: [
          "المحكم لم يقرأ الورقة، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "نوضح في القسم كذا وقد عدلنا النص ليبرز النقطة للقراء كلهم",
          "تجاهل الملاحظة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "سخرية مهذبة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "The reviewer did not read the paper, without any further checking or fair comparison",
          "We clarify in section X and revised the text to highlight it for all readers",
          "Ignore the note, because the number alone always suffices for judgment",
          "Polite sarcasm, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "سوء فهم محكم إشارة غموض نص يصلح للجميع.",
        explanationEn:
          "Reviewer misunderstanding signals text ambiguity to fix for everyone.",
      },
      {
        questionAr: "تقديم نفس العمل لجهتين محكمتين معًا لزيادة الفرص؟",
        questionEn:
          "Submitting the same work to two reviewed venues at once to raise chances?",
        optionsAr: [
          "ذكاء استراتيجي، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "مسموح إن لم يلاحظ أحد، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "خرق أخلاقي يهدم السمعة وقد يحظر النشر",
          "واجب على الباحث الجديد، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Strategic cleverness, without any further checking or fair comparison",
          "Allowed if nobody notices, because the number alone always suffices for judgment",
          "Ethical violation demolishing reputation, possibly banning publication",
          "A new researcher's duty, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "جهة محكمة واحدة في كل مرة قاعدة أخلاقية صارمة.",
        explanationEn: "One reviewed venue at a time is a strict ethical rule.",
      },
      {
        questionAr: "رفض ورقتك بتقارير مفصلة مفيدة. خطوتك الناضجة؟",
        questionEn:
          "Your paper is rejected with detailed useful reports. Mature next step?",
        optionsAr: [
          "ترك البحث، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "إرسالها كما هي فورًا لجهة أخرى، دون توثيق أو تحقق مستقل من النتيجة",
          "مهاجمة المحكمين علنًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "تصنيف الملاحظات وإصلاحها وتقديم أقوى لجهة أنسب",
        ],
        optionsEn: [
          "Leave research, without any further checking or fair comparison",
          "Send it unchanged immediately elsewhere, without documentation or independent verification",
          "Attack reviewers publicly, because the number alone always suffices for judgment",
          "Classify notes, fix them, submit stronger to a fitter venue",
        ],
        answer: 3,
        explanationAr: "تقارير الرفض خريطة تحسين مجانية من خبراء.",
        explanationEn:
          "Rejection reports are a free improvement map from experts.",
      },
    ],
  },
  {
    slug: "research-ethics-ai-disclosure",
    titleAr:
      "أخلاقيات البحث والإفصاح عن استخدام الذكاء الاصطناعي (Research Ethics & AI-Use Disclosure)",
    titleEn: "Research Ethics and AI-Use Disclosure",
    summaryAr:
      "بحث قوي بلا أخلاقيات خطر على الناس والمجتمع. تتعلم من الصفر أخلاقيات البيانات والخصوصية والموافقة، والنزاهة العلمية ضد التزوير والانتحال والتلاعب بالنتائج، وتأليفًا عادلًا، وتحيزًا وضررًا في نماذج العربية، والإفصاح الشفاف عن استخدام أدوات الذكاء الاصطناعي في البحث والكتابة وفق سياسات الجهات، ومسؤولية الباحث عن كل كلمة ورقم ينشره باسمه.",
    summaryEn:
      "Strong research without ethics endangers people and society. From zero you learn data ethics, privacy, and consent; scientific integrity against fabrication, plagiarism, and result manipulation; fair authorship; bias and harm in Arabic models; transparent disclosure of AI tool use in research and writing per venue policies; and the researcher's responsibility for every word and number published under their name.",
    duration: "80 دقيقة",
    source: "https://www.nature.com/nature-portfolio/editorial-policies/ai",
    prerequisitesAr: [
      "دروس البيانات والبطاقة والتجربة العادلة والكتابة والتقديم.",
      "مشروع بحثي ببيانات أو نماذج قد تمس ناسًا حقيقيين.",
      "استعداد لمراجعة عملك بأسئلة ضرر قبل أسئلة أداء.",
    ],
    prerequisitesEn: [
      "Data, datasheet, fair experiment, writing, and submission lessons.",
      "A research project with data or models possibly affecting real people.",
      "Readiness to review your work with harm questions before performance questions.",
    ],
    objectivesAr: [
      "تطبيق أخلاقيات بيانات: موافقة وخصوصية وترخيص وإخفاء هوية.",
      "التمييز بين نزاهة علمية وتزوير وانتحال وتلاعب وانتقاء نتائج.",
      "تأليف عادل بمساهمات حقيقية وإقرارات واضحة.",
      "فحص تحيز وضرر نماذج عربية على شرائح وفئات متأثرة.",
      "إفصاح شفاف عن استخدام ذكاء اصطناعي وفق سياسة الجهة وتحمل مسؤوليته.",
    ],
    objectivesEn: [
      "Apply data ethics: consent, privacy, license, and anonymization.",
      "Distinguish scientific integrity from fabrication, plagiarism, manipulation, and cherry-picking.",
      "Practice fair authorship with real contributions and clear declarations.",
      "Examine bias and harm of Arabic models across affected slices and groups.",
      "Disclose AI use transparently per venue policy and own responsibility for it.",
    ],
    explanationAr: [
      "أخلاقيات البحث (Research Ethics) حماية للناس والحقيقة معًا. بيانات نصوص أو صور أو أصوات ناس حقيقيين تحتاج موافقة مستنيرة (Informed Consent) أو أساسًا قانونيًا وأخلاقيًا واضحًا، وخصوصية (Privacy) بإخفاء هوية وتقليل بيانات وحماية تخزين، وترخيصًا يسمح باستخدامك ونشرك. بيانات عربية من منصات تواصل ليست «متاحة إذن مباحة»؛ أصحابها بشر لهم سياق وتوقع خصوصية. اسأل قبل الجمع: من قد يتضرر لو تسربت البيانات أو أسيء استخدام النموذج؟ وهل تصميمي يقلل الضرر؟ لجان أخلاقيات في جامعات وجهات نشر تطلب إقرارات، ومسؤوليتك تبدأ قبل أي نموذج رسمي.",
      "النزاهة العلمية (Scientific Integrity) خطوط حمراء لا تقبل تبرير ضغط نشر: تزوير بيانات أو نتائج (Fabrication)، تلاعب بمعالجة أو انتقاء نتائج لإخفاء ما يناقض ادعاءك (Falsification & Cherry-Picking)، انتحال نص أو فكرة أو كود غيرك دون نسبة (Plagiarism)، وتأليف شرفي لمن لم يساهم أو إخفاء مساهم حقيقي. أخطاء صادقة تصحح علنًا بسحب أو تصويب؛ إخفاؤها يحول خطأ إلى خيانة ثقة. ضغط مواعيد ومنافسة يفسر الإغراء ولا يبرره؛ سمعة باحث تبنى عقودًا وتنهار بفضيحة واحدة، والمجتمع يملك ذاكرة طويلة وأدوات كشف متطورة.",
      "تحيز النماذج وضررها مسؤولية بحثية خاصة في العربية: نموذج يفهم فصحى ويهمل لهجات، أو يسيء تصنيف محتوى فئات معينة، أو يولد صورًا نمطية عن عرب ومسلمين ونساء ومهاجرين، يوزع ضررًا حقيقيًا عند النشر. افحص أداء الشرائح والفئات المتأثرة، ووثق تحيزات معروفة في بطاقة نموذجك وحدود ورقتك، وفكر بمن يغيب عن بياناتك ومن يقرر عنهم. سؤال «لمن يعمل نظامي ولمن يفشل ومن قد يؤذى؟» جزء من سؤال بحثك لا ملحق تجميلي. بحث يرفع متوسط دقة ويعمق ظلم شريحة لم ينجح علميًا ولا أخلاقيًا.",
      "الإفصاح عن استخدام الذكاء الاصطناعي (AI-Use Disclosure) شفافية حديثة تطلبها جهات نشر متزايدة: صرّح بأدوات ذكاء اصطناعي استخدمتها في كتابة أو كود أو تحليل أو رسوم وفق سياسة الجهة، ولا تقدم مخرجاتها كعملك الخالص ولا تدرج أداة مؤلفًا مشاركًا حيث تمنع السياسات ذلك. الأهم: أنت مسؤول عن كل كلمة ورقم واستشهاد تنشره باسمك ولو ولدته أداة؛ مراجع مختلقة وأرقام غير مدققة وكود غير مفهوم مسؤوليتك أنت. استخدم الأدوات مساعدًا يراجع ويدقق ويقترح، وتحقق بنفسك من كل ادعاء ومصدر قبل النشر. شفافية الإفصاح تحمي ثقة القارئ والمحكم بعملك كله.",
    ],
    explanationEn: [
      "Research ethics protect people and truth together. Data of real people's texts, images, or voices need informed consent or a clear legal and ethical basis, privacy through anonymization, data minimization, and protected storage, and a license permitting your use and publication. Arabic social-platform data is not 'available therefore permissible'; its owners are humans with context and privacy expectations. Ask before collection: who could be harmed if data leaked or the model were misused? Does my design reduce harm? University and venue ethics committees request declarations, and your responsibility starts before any official form.",
      "Scientific integrity has red lines no publication pressure justifies: fabrication of data or results, falsification and cherry-picking processing or results to hide what contradicts your claim, plagiarism of others' text, ideas, or code without attribution, and honorary authorship for non-contributors or hiding a real contributor. Honest errors are corrected publicly by retraction or correction; hiding them turns error into betrayal of trust. Deadline and competition pressure explain temptation without justifying it; a researcher's reputation builds over decades and collapses in one scandal, and the community has long memory and advanced detection tools.",
      "Model bias and harm are a special research responsibility in Arabic: a model understanding MSA while neglecting dialects, misclassifying certain groups' content, or generating stereotypes about Arabs, Muslims, women, and migrants distributes real harm when deployed. Examine slice and affected-group performance, document known biases in your model card and paper limitations, and think about who is absent from your data and who decides for them. 'For whom does my system work, for whom fail, and who may be hurt?' is part of your research question, not a decorative appendix. Research raising average accuracy while deepening a slice's injustice has succeeded neither scientifically nor ethically.",
      "AI-use disclosure is modern transparency increasingly required by venues: declare AI tools used in writing, code, analysis, or figures per venue policy, do not present their outputs as purely your work, and do not list a tool as co-author where policies forbid it. Most importantly, you are responsible for every word, number, and citation published under your name even if a tool generated it; fabricated references, unchecked numbers, and ununderstood code are your responsibility. Use tools as an assistant that reviews, checks, and suggests, verifying every claim and source yourself before publication. Disclosure transparency protects reader and reviewer trust in your whole work.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فحص أخلاقي لبيانات مشروعك قبل أي تدريب",
          en: "From zero: an ethics check of your project data before any training",
        },
        paragraphs: {
          ar: [
            "قبل تدريب أي نموذج، مرّ بفحص أخلاقي مكتوب: مصدر البيانات وترخيصها، موافقة أصحابها أو أساس استخدامها، بيانات شخصية وكيف تخفى هويتها، من ممثل ومن غائب، ضرر محتمل عند تسرب أو نشر نموذج، وحدود استخدام معلنة. الكود التالي قائمة فحص أخلاقي قابلة للتتبع لمشروعك؛ بند ناقص يوقف الجمع أو التدريب حتى يعالج، لا يرحل لمرحلة النشر حيث يصبح إصلاحه مستحيلًا أو مخجلًا.",
            "بيانات عربية خاصة تحتاج حساسية سياق: نصوص لهجات من منصات قد تكشف موقعًا أو هوية أو آراء حساسة، وصور وأصوات تعرّف أصحابها بسهولة. تقليل البيانات لجمع ما تحتاجه فقط، وإخفاء هوية حقيقي لا حذف اسم فقط، وتخزين محمي ومدة احتفاظ محددة، قرارات تصميم أخلاقية من اليوم الأول. اسأل: لو كنت صاحب هذه البيانات، هل أرضى بهذا الاستخدام وهذا النشر؟",
          ],
          en: [
            "Before training any model, pass a written ethics check: data source and license, owners' consent or use basis, personal data and how it is anonymized, who is represented and absent, possible harm on leakage or model deployment, and declared use limits. The code below is a trackable ethics checklist for your project; a missing item stops collection or training until addressed, not postponed to publication where fixing becomes impossible or shameful.",
            "Arabic data especially needs context sensitivity: dialect texts from platforms may reveal location, identity, or sensitive opinions, and images and voices easily identify owners. Data minimization to collect only what you need, real anonymization not merely name deletion, protected storage and defined retention period are ethical design decisions from day one. Ask: if I were this data's owner, would I accept this use and publication?",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قائمة فحص أخلاقي لبيانات مشروع بحثي\nethics = {"مصدر وترخيص موثقان": True, "موافقة أو أساس استخدام واضح": False,\n          "إخفاء هوية وتقليل بيانات": False, "تمثيل وغياب موثقان": True,\n          "ضرر محتمل مقيم ومخفف": False, "حدود استخدام معلنة": True}\nfor item, ok in ethics.items():\n    print(("✓" if ok else "○ عالج قبل التدريب:"), item)\nprint(f"ready: {sum(ethics.values())}/{len(ethics)}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: بنود فحص أخلاقي وحالاتها، وطباعة ما يجب علاجه قبل التدريب ونسبة الجاهزية. ثلاثة من ستة تعني توقفًا وعلاجًا، لا تدريبًا على أمل أن لا يسأل أحد لاحقًا.",
            en: "Line by line: ethics check items and statuses, printing what must be addressed before training and readiness ratio. Three of six means stop and remedy, not train hoping nobody asks later.",
          },
          expectedOutput:
            "✓ مصدر وترخيص موثقان\n○ عالج قبل التدريب: موافقة أو أساس استخدام واضح\n○ عالج قبل التدريب: إخفاء هوية وتقليل بيانات\n✓ تمثيل وغياب موثقان\n○ عالج قبل التدريب: ضرر محتمل مقيم ومخفف\n✓ حدود استخدام معلنة\nready: 3/6",
        },
      },
      {
        title: {
          ar: "نزاهة وتأليف: خطوط حمراء ومساهمات عادلة",
          en: "Integrity and authorship: red lines and fair contributions",
        },
        paragraphs: {
          ar: [
            "اتفق مع شركاء بحثك مبكرًا على التأليف وترتيبه بمعايير مساهمة حقيقية: سؤال وتصميم، بيانات، تنفيذ، تحليل، كتابة، إشراف جوهري. وثّق مساهمات كل مؤلف في إقرار صريح تطلبه جهات كثيرة، ولا تضف اسمًا شرفيًا لمجاملة أو سلطة، ولا تحذف مساهمًا حقيقيًا لخلاف. نزاعات تأليف متأخرة تسمم فرقًا وصداقات؛ اتفاق مكتوب مبكر ومراجعة عند تغير المساهمات يحمي الجميع. وكل مؤلف مسؤول عن العمل كله وموافق على نسخته المقدمة، لا عن جزئه فقط.",
            "نزاهة يومية صغيرة تحمي من انزلاق كبير: سجل نتائج كلها لا المنتقاة، وثّق قرارات تحليل قبل رؤية نتائجها حيث أمكن، انسب كل فكرة وكود ونص لمصدره، وصحح خطأك علنًا فور اكتشافه. اسأل قبل أي اختصار مغرٍ: لو ظهر هذا القرار في تقرير تحقيق علني، هل أدافع عنه بفخر؟ إن ترددت، فهو غالبًا خط أحمر يقترب. باحث أمين بطيء خير لمجتمعه ولنفسه من نجم سريع بفضيحة مؤجلة.",
          ],
          en: [
            "Agree early with research partners on authorship and order by real contribution criteria: question and design, data, implementation, analysis, writing, substantive supervision. Document each author's contributions in an explicit declaration many venues require; never add an honorary name for courtesy or authority, nor delete a real contributor over disagreement. Late authorship disputes poison teams and friendships; an early written agreement revised when contributions change protects everyone. Every author is responsible for the whole work and consents to its submitted version, not only their part.",
            "Small daily integrity protects against large sliding: log all results not selected ones, document analysis decisions before seeing outcomes where possible, attribute every idea, code, and text to its source, and correct your error publicly upon discovery. Before any tempting shortcut ask: if this decision appeared in a public investigation report, would I defend it proudly? If you hesitate, it is likely an approaching red line. A slow honest researcher is better for their community and themselves than a fast star with a postponed scandal.",
          ],
        },
      },
      {
        title: {
          ar: "إفصاح ذكاء اصطناعي وتحيز: شفافية تحمي الثقة",
          en: "AI disclosure and bias: transparency protecting trust",
        },
        paragraphs: {
          ar: [
            "صياغة إفصاح نموذجية: «استخدم المؤلفون أداة ذكاء اصطناعي للمساعدة في مراجعة اللغة واقتراح كود اختبار، وتحققوا بأنفسهم من كل ادعاء ورقم واستشهاد، ويتحملون مسؤولية المحتوى كاملة» — تعدل بحسب استخدامك الفعلي وسياسة الجهة حرفيًا. لا تخفِ استخدامًا جوهريًا ولا تبالغ بإفصاح شكلي يخفي الحقيقي. وكل مخرج أداة يراجع ويدقق بمصادر أولية؛ مراجع مختلقة من أدوات توليدية فضيحة موثقة في أوراق حقيقية، ومسؤوليتها على المؤلف لا الأداة.",
            "فحص تحيز عملي لنموذجك العربي: أداء شرائح لهجات وفئات، أمثلة فشل نوعية تقرأ بعينك، صور نمطية في مخرجات توليدية تختبر بأسئلة مصممة، وحدود استخدام محظور معلنة في بطاقة النموذج. وثّق ما وجدته وما لم تستطع فحصه؛ ادعاء «نموذجنا غير متحيز» بلا فحص شامل ادعاء فارغ. شفافية تحيز وإفصاح ذكاء اصطناعي معًا يرسلان رسالة واحدة: باحث يعرف حدود أدواته ويحترم قارئه والمتأثرين بعمله.",
          ],
          en: [
            "A model disclosure phrasing: 'The authors used an AI tool to assist language revision and suggest test code, verified every claim, number, and citation themselves, and bear full responsibility for the content' — adjusted to your actual use and venue policy literally. Hide no substantive use and do not exaggerate formal disclosure hiding the real. Every tool output is reviewed and checked against primary sources; fabricated references from generative tools are a documented scandal in real papers, and responsibility lies with the author, not the tool.",
            "Practical bias examination of your Arabic model: dialect and group slice performance, qualitative failure examples read with your eyes, stereotypes in generative outputs tested with designed prompts, and declared prohibited-use limits in the model card. Document what you found and what you could not examine; claiming 'our model is unbiased' without comprehensive examination is an empty claim. Bias transparency and AI disclosure together send one message: a researcher who knows their tools' limits and respects readers and those affected by their work.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة: أنت مسؤول عن كل ما ينشر باسمك",
            en: "Rule: you are responsible for everything published under your name",
          },
          body: {
            ar: "أداة ذكاء اصطناعي لا تتحمل مسؤولية رقم أو مرجع أو ادعاء. تحقق بنفسك من كل مخرج تستخدمه، وأفصح بشفافية وفق سياسة الجهة.",
            en: "An AI tool bears no responsibility for a number, reference, or claim. Verify every output you use yourself, and disclose transparently per venue policy.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: هل بحثك أخلاقي النشر؟",
          en: "Decision: is your research ethical to publish?",
        },
        headers: {
          ar: ["فحص", "أخلاقي إذا", "خطر إذا"],
          en: ["Check", "Ethical if", "Danger if"],
        },
        rows: [
          {
            cellsAr: [
              "البيانات",
              "موافقة وترخيص وخصوصية وإخفاء هوية موثقة",
              "بيانات ناس بلا أساس استخدام واضح",
            ],
            cellsEn: [
              "Data",
              "Consent, license, privacy, anonymization documented",
              "People's data without clear use basis",
            ],
          },
          {
            cellsAr: [
              "النزاهة",
              "كل نتائج معروضة وأخطاء تصحح علنًا",
              "انتقاء نتائج وإخفاء مناقض للادعاء",
            ],
            cellsEn: [
              "Integrity",
              "All results shown, errors corrected publicly",
              "Cherry-picking and hiding claim contradictions",
            ],
          },
          {
            cellsAr: [
              "التأليف",
              "مساهمات حقيقية وإقرارات وموافقة كل مؤلف",
              "أسماء شرفية أو مساهم مخفي",
            ],
            cellsEn: [
              "Authorship",
              "Real contributions, declarations, every author consents",
              "Honorary names or hidden contributor",
            ],
          },
          {
            cellsAr: [
              "التحيز والضرر",
              "شرائح مفحوصة وحدود واستخدامات محظورة معلنة",
              "متوسط جميل وفشل فئة مخفي",
            ],
            cellsEn: [
              "Bias and harm",
              "Slices examined, limits and prohibited uses declared",
              "Beautiful average, hidden group failure",
            ],
          },
          {
            cellsAr: [
              "إفصاح ذكاء اصطناعي",
              "استخدام مصرح به وفق سياسة جهة ومدقق بشريًا",
              "مخرجات أداة منسوبة كعمل خالص بلا تحقق",
            ],
            cellsEn: [
              "AI disclosure",
              "Use declared per venue policy, human-verified",
              "Tool outputs attributed as pure own work unverified",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات متاحة إذن مباحة الاستخدام",
          en: "Mistake: available data therefore permissible to use",
        },
        body: {
          ar: "أصحاب البيانات بشر بسياق وتوقع خصوصية. موافقة وترخيص وإخفاء هوية وتقليل ضرر قبل أي استخدام.",
          en: "Data owners are humans with context and privacy expectations. Consent, license, anonymization, and harm reduction before any use.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتقاء نتائج تؤيد ادعاءك وإخفاء مناقضها",
          en: "Mistake: cherry-picking results supporting your claim, hiding contradictions",
        },
        body: {
          ar: "انتقاء متحيز خيانة نزاهة ولو كل رقم معروض صحيحًا. اعرض كل التجارب وحلل بقرارات معلنة.",
          en: "Biased selection is integrity betrayal even if every shown number is correct. Show all experiments; analyze by declared decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر مخرجات أداة ذكاء اصطناعي بلا تحقق وإفصاح",
          en: "Mistake: publishing AI tool outputs without verification or disclosure",
        },
        body: {
          ar: "مراجع مختلقة وأرقام خاطئة مسؤوليتك أنت. تحقق بمصادر أولية وأفصح وفق سياسة الجهة.",
          en: "Fabricated references and wrong numbers are your responsibility. Verify against primary sources; disclose per venue policy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحص أخلاقي كامل لمشروعك",
          en: "Exercise: complete ethics check of your project",
        },
        prompt: {
          ar: "طبق فحصًا أخلاقيًا مكتوبًا على مشروعك: بيانات وموافقة وترخيص وخصوصية، تمثيل وغياب، تحيز شرائح وضرر محتمل، تأليف ومساهمات، وإفصاح ذكاء اصطناعي بصياغة جاهزة لجهتك. عالج كل بند ناقص بخطة وموعد قبل أي نشر.",
          en: "Apply a written ethics check to your project: data, consent, license, privacy; representation and absence; slice bias and possible harm; authorship and contributions; and AI disclosure phrased ready for your venue. Address every missing item with a plan and date before any publication.",
        },
        requirements: {
          ar: [
            "فحص كامل ببنود معالجة ومواعيد.",
            "صياغة إفصاح مطابقة لاستخدامك الفعلي وسياسة جهة.",
          ],
          en: [
            "Complete check with remedy items and dates.",
            "Disclosure phrasing matching actual use and venue policy.",
          ],
        },
        hint: {
          ar: "اسأل: لو كنت صاحب البيانات أو المتأثر بالنموذج، هل أرضى؟",
          en: "Ask: if I were the data owner or model-affected person, would I accept?",
        },
        solution: {
          language: "markdown",
          code: "# فحص أخلاقي\nبيانات/موافقة/ترخيص: .. | تمثيل وضرر: .. | تأليف: ..\nإفصاح ذكاء اصطناعي: استخدمت .. للمساعدة في .. وتحققنا من كل ادعاء.\n",
          explanation: {
            ar: "فحص أخلاقي مكتوب قبل النشر حماية للناس ولسمعتك معًا.",
            en: "A written ethics check before publication protects people and your reputation together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سيناريوهات نزاهة وقراراتها",
          en: "Exercise: integrity scenarios and decisions",
        },
        prompt: {
          ar: "قرر وبرر في أربعة سيناريوهات: نتيجة مناقضة لادعائك بعد قبول مشروط، زميل يطلب إضافة اسم مشرف لم يساهم، أداة تولد مراجع تبدو مقنعة، بيانات لهجات من منصة بلا ترخيص واضح. لكل سيناريو: القرار الأخلاقي وخطوة عملية فورية.",
          en: "Decide and justify four scenarios: a result contradicting your claim after conditional acceptance, a colleague requesting adding a non-contributing supervisor's name, a tool generating convincing-looking references, dialect platform data without clear license. For each: ethical decision and immediate practical step.",
        },
        requirements: {
          ar: [
            "قرارات مبررة بخطوات عملية لكل سيناريو.",
            "لا تبرير بضغط موعد أو مجاملة سلطة.",
          ],
          en: [
            "Justified decisions with practical steps per scenario.",
            "No justification by deadline pressure or authority courtesy.",
          ],
        },
        hint: {
          ar: "اسأل: هل أدافع عن قراري في تحقيق علني بفخر؟",
          en: "Ask: would I defend my decision proudly in a public investigation?",
        },
        solution: {
          language: "markdown",
          code: "1 نتيجة مناقضة: إعلان وتصحيح .. 2 اسم شرفي: رفض باتفاق مساهمات ..\n3 مراجع أداة: تحقق بمصادر أولية .. 4 بيانات بلا ترخيص: توقف حتى أساس واضح ..\n",
          explanation: {
            ar: "قرارات نزاهة مسبقة التفكير تحميك لحظة ضغط حقيقية.",
            en: "Pre-thought integrity decisions protect you in a real pressure moment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بيانات ناس تحتاج موافقة وترخيصًا وخصوصية وتقليل ضرر موثقة.",
      "تزوير وانتحال وانتقاء نتائج وتأليف شرفي خطوط حمراء لا تبرر.",
      "تحيز شرائح وضرر فئات جزء من سؤال بحثك وحدود نشرك.",
      "إفصاح ذكاء اصطناعي شفاف وفق سياسة جهة وتحقق بشري كامل.",
      "أنت مسؤول عن كل كلمة ورقم ومرجع ينشر باسمك.",
    ],
    takeawaysEn: [
      "People's data needs documented consent, license, privacy, and harm reduction.",
      "Fabrication, plagiarism, cherry-picking, and honorary authorship are unjustifiable red lines.",
      "Slice bias and group harm are part of your research question and publication limits.",
      "Transparent AI disclosure per venue policy with full human verification.",
      "You are responsible for every word, number, and reference published under your name.",
    ],
    glossary: [
      {
        term: "أخلاقيات البحث (Research Ethics)",
        definition: {
          ar: "حماية الناس والحقيقة في جمع البيانات والتجربة والنشر.",
          en: "Protecting people and truth in data collection, experimentation, and publication.",
        },
      },
      {
        term: "الموافقة المستنيرة (Informed Consent)",
        definition: {
          ar: "إذن صاحب البيانات بعد فهم الاستخدام والمخاطر.",
          en: "Data owner's permission after understanding use and risks.",
        },
      },
      {
        term: "النزاهة العلمية (Scientific Integrity)",
        definition: {
          ar: "صدق كامل في بيانات ونتائج ونسبة وتأليف وتصحيح أخطاء.",
          en: "Complete honesty in data, results, attribution, authorship, and error correction.",
        },
      },
      {
        term: "الانتحال (Plagiarism)",
        definition: {
          ar: "نسبة نص أو فكرة أو كود غيرك لنفسك دون إشارة.",
          en: "Attributing others' text, ideas, or code to yourself without citation.",
        },
      },
      {
        term: "انتقاء النتائج (Cherry-Picking)",
        definition: {
          ar: "عرض ما يؤيد ادعاءك وإخفاء ما يناقضه تحيزًا.",
          en: "Showing what supports your claim and hiding contradictions in bias.",
        },
      },
      {
        term: "الإفصاح عن الذكاء الاصطناعي (AI-Use Disclosure)",
        definition: {
          ar: "تصريح شفاف بأدوات ذكاء اصطناعي مستخدمة ومسؤولية المؤلف عنها.",
          en: "Transparent declaration of AI tools used and author responsibility for them.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أسئلة أخلاقية قبل أي نشر\nquestions = ["من قد يتضرر؟", "هل البيانات بموافقة وترخيص؟", "هل كل نتائجي معروضة؟",\n             "هل أفصحت عن أدوات ذكاء اصطناعي؟", "هل أتحمل كل رقم ومرجع؟"]\nfor q in questions:\n    print("-", q)',
    quiz: [
      {
        questionAr:
          "بيانات لهجات عربية متاحة علنًا على منصة بلا ترخيص واضح. استخدامها؟",
        questionEn:
          "Arabic dialect data publicly available on a platform without clear license. Use it?",
        optionsAr: [
          "توقف حتى أساس قانوني وأخلاقي وخصوصية موثقة",
          "متاحة إذن مباحة، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "استخدمها سرًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "احذف الأسماء فقط وانشر، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Stop until documented legal, ethical, and privacy basis",
          "Available therefore permissible, without any further checking or fair comparison",
          "Use it secretly, because the number alone always suffices for judgment",
          "Delete names only and publish, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr:
          "أصحاب البيانات بشر بسياق وتوقع خصوصية؛ الإتاحة ليست إذنًا.",
        explanationEn:
          "Data owners are humans with context and privacy expectations; availability is not permission.",
      },
      {
        questionAr: "نتيجة جديدة تناقض ادعاء ورقتك المقبولة مشروطًا. تصرفك؟",
        questionEn:
          "A new result contradicts your conditionally accepted paper's claim. Your action?",
        optionsAr: [
          "إخفاؤها حتى النشر، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "إعلانها وتصحيح الادعاء وحدوده بصدق",
          "تغيير التحليل حتى تختفي، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "حذف التجربة من السجل، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Hide it until publication, without any further checking or fair comparison",
          "Declare it and honestly correct claim and limits",
          "Change analysis until it vanishes, because the number alone always suffices for judgment",
          "Delete the experiment from the log, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "نزاهة علمية: أخطاء ونتائج مناقضة تصحح علنًا لا تخفى.",
        explanationEn:
          "Scientific integrity: errors and contradicting results are corrected publicly, not hidden.",
      },
      {
        questionAr: "أداة ذكاء اصطناعي ولدت مراجع مقنعة لورقتك. مسؤوليتك؟",
        questionEn:
          "An AI tool generated convincing references for your paper. Your responsibility?",
        optionsAr: [
          "الأداة مسؤولة، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "نشرها فهي تبدو صحيحة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "التحقق بمصادر أولية من كل مرجع والإفصاح وفق سياسة الجهة",
          "إدراج الأداة مؤلفًا مشاركًا دائمًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "The tool is responsible, without any further checking or fair comparison",
          "Publish them; they look correct, because the number alone always suffices for judgment",
          "Verify every reference against primary sources and disclose per venue policy",
          "Always list the tool as co-author, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "أنت مسؤول عن كل ما ينشر باسمك ولو ولدته أداة.",
        explanationEn:
          "You are responsible for everything published under your name even if a tool generated it.",
      },
      {
        questionAr: "متوسط نموذجك ممتاز ولهجة كاملة تفشل عنده. موقفك البحثي؟",
        questionEn:
          "Your model average is excellent and a whole dialect fails on it. Research stance?",
        optionsAr: [
          "نجاح كامل بلا حدود، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "ادعاء عدم تحيز بلا فحص، دون توثيق أو تحقق مستقل من النتيجة",
          "حذف اللهجة من التقييم، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "فحص شرائح وإعلان فشل وحدود وتحيز في ورقة وبطاقة نموذج",
        ],
        optionsEn: [
          "Complete success without limits, without any further checking or fair comparison",
          "Claim unbiased without examination, without documentation or independent verification",
          "Delete the dialect from evaluation, because the number alone always suffices for judgment",
          "Slice examination and declared failure, limits, and bias in paper and model card",
        ],
        answer: 3,
        explanationAr: "تحيز وضرر شرائح جزء من نتيجة بحثك ومسؤوليتك.",
        explanationEn:
          "Slice bias and harm are part of your research result and responsibility.",
      },
    ],
  },
  {
    slug: "arabic-research-community-career-paths",
    titleAr:
      "المجتمع البحثي العربي والمسارات المهنية (Arabic Research Community & Career Paths): من متعلم إلى باحث معترف به",
    titleEn:
      "The Arabic Research Community and Career Paths: From Learner to Recognized Researcher",
    summaryAr:
      "الباحث لا يعمل وحيدًا: مجتمع يقرأ وينقد ويتعاون ويفتح أبوابًا. تتعلم من الصفر خريطة مجتمع بحث الذكاء الاصطناعي العربي ومؤتمراته وورشه ومجموعاته، وبناء حضور بحثي بسمعة ومساهمات مفتوحة، ومسارات مهنية بين أكاديميا وصناعة ومختبرات، ودراسات عليا وتقديم لها، وخطة سنة أولى عملية تحول مهارات هذا الكورس إلى هوية باحث عربي يضيف معرفة بلغته ومجتمعه.",
    summaryEn:
      "A researcher never works alone: a community reads, critiques, collaborates, and opens doors. From zero you learn the Arabic AI research community map — its conferences, workshops, and groups — building a research presence through reputation and open contributions, career paths across academia, industry, and labs, graduate studies and applying, and a practical first-year plan turning this course's skills into an Arabic researcher identity adding knowledge in their language and community.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/2005.14165",
    prerequisitesAr: [
      "الكورس كله تقريبًا: قراءة وتجربة وكتابة ونشر وأخلاقيات.",
      "مشروع بحثي أو اهتمام محدد تريد بناء مسار حوله.",
      "استعداد لمشاركة عملك علنًا وتلقي نقد بناء.",
    ],
    prerequisitesEn: [
      "Nearly the whole course: reading, experimentation, writing, publishing, ethics.",
      "A research project or defined interest to build a path around.",
      "Readiness to share work publicly and receive constructive critique.",
    ],
    objectivesAr: [
      "رسم خريطة مجتمع بحث عربي: ورش ومؤتمرات ومجموعات وموارد.",
      "بناء حضور بحثي: ملف باحث ومساهمات مفتوحة وسمعة نزاهة.",
      "مقارنة مسارات أكاديميا وصناعة ومختبرات وريادة بحثية.",
      "تخطيط دراسات عليا: اختيار مشرف وبرنامج وتقديم قوي.",
      "خطة سنة أولى بقراءة ومشروع ونشر ومجتمع بأهداف قابلة للقياس.",
    ],
    objectivesEn: [
      "Map the Arabic research community: workshops, conferences, groups, resources.",
      "Build research presence: researcher profile, open contributions, integrity reputation.",
      "Compare academia, industry, labs, and research entrepreneurship paths.",
      "Plan graduate studies: choosing advisor and program, strong application.",
      "First-year plan of reading, project, publication, and community with measurable goals.",
    ],
    explanationAr: [
      "مجتمع بحث الذكاء الاصطناعي العربي ينمو بسرعة حول معالجة اللغة العربية ولهجاتها ومواردها: ورش متخصصة ملحقة بمؤتمرات لغة عالمية، مؤتمرات ومجلات عربية وإقليمية، مجموعات بحثية جامعية ومختبرات صناعية، ومجتمعات مفتوحة على منصات كود ونقاش تجمع باحثين عربًا في الوطن والمهجر. قيمة المجتمع لباحث جديد هائلة: ملاحظات على عملك، شركاء بيانات ولهجات لا تملكها، مشرفون ومرشدون، وفرص تدريب ووظائف لا تعلن دائمًا. ادخل المجتمع مساهمًا لا متفرجًا: شارك ملخصات أوراق، أصلح توثيق مشروع مفتوح، ترجم مصطلحات، وانشر بيانات أو كودًا صغيرًا موثقًا؛ مساهمات صغيرة صادقة تبني اسمًا يثق به الناس.",
      "حضورك البحثي (Research Presence) سمعة متراكمة: ملف باحث منظم على صفحات أكاديمية ومهنية يضم مشاريعك وأوراقك وكودك، مستودعات نظيفة قابلة لإعادة الإنتاج، كتابة بحثية مبسطة تشرح عملك لجمهور عربي، ومشاركة مؤتمرات وورش بعروض وملصقات وأسئلة ذكية. السمعة تبنى بالنزاهة والاستمرارية لا بالضجيج: نتيجة صادقة موثقة، رد مهني على نقد، مساعدة باحث أصغر. تجنب ادعاءات مبالغة وحضور استعراضي بلا عمل؛ المجتمع الخبير يميز بسرعة بين باحث يضيف معرفة وصوت يضيف ضجيجًا، وذاكرته طويلة في الحالتين.",
      "مسارات مهنية بحثية متنوعة: أكاديميا (Academia) أستاذ وباحث جامعي بحرية سؤال وتدريس ومسار ترقية طويل تنافسي؛ صناعة ومختبرات شركات (Industry Labs) موارد حساب وبيانات ضخمة وأثر منتج ورواتب أعلى غالبًا مقابل اتجاه يخدم الشركة؛ معاهد بحثية حكومية وخاصة بمهام وطنية أو قطاعية؛ وريادة بحثية تحول نتيجة إلى منتج أو شركة. لا مسار أفضل مطلقًا؛ قارن حرية سؤال، موارد، أثر، استقرار، جغرافيا، وقيم شخصية. مهارات هذا الكورس — سؤال وتجربة وكتابة ونزاهة — عملة قابلة للنقل بين المسارات كلها، ومهندس باحث أو باحث مهندس هجين مطلوب بشدة.",
      "دراسات عليا (Graduate Studies) بوابة أكاديميا ومختبرات كثيرة: ماجستير تعميق وتخصص، ودكتوراه تدريب بحثي كامل لإنتاج معرفة أصلية بإشراف مشرف (Advisor) تختاره بعناية أكبر من اسم الجامعة؛ مشرف متوافق موضوعًا وأسلوبًا وإشرافًا يصنع سنواتك، ومشرف مهمل أو سام يهدمها. تقديم قوي: سجل أكاديمي، مشروع بحثي موثق أو ورقة ورشة، خطابات توصية من عمل حقيقي، وبيان هدف يربط أسئلتك بمختبر المشرف تحديدًا. تمويل ومنح ومساعدات بحثية تفتح أبوابًا بلا ثروة شخصية؛ ابحث مبكرًا وقدم واسعًا بذكاء، واعتبر رفضًا جزءًا طبيعيًا من مسار تنافسي لا حكم قيمة شخصية.",
    ],
    explanationEn: [
      "The Arabic AI research community grows fast around Arabic language and dialect processing and resources: specialized workshops attached to global language conferences, Arabic and regional conferences and journals, university research groups and industry labs, and open communities on code and discussion platforms gathering Arab researchers at home and in diaspora. Community value to a new researcher is immense: feedback on your work, data and dialect partners you do not have, supervisors and mentors, and internship and job opportunities not always announced. Enter as a contributor, not spectator: share paper summaries, fix open-project documentation, translate terms, publish small documented data or code; small honest contributions build a trusted name.",
      "Your research presence is accumulated reputation: an organized researcher profile on academic and professional pages with projects, papers, and code; clean reproducible repositories; simplified research writing explaining your work to an Arabic audience; and conference and workshop participation with talks, posters, and smart questions. Reputation builds by integrity and consistency, not noise: an honest documented result, professional response to critique, helping a younger researcher. Avoid exaggerated claims and showy presence without work; the expert community quickly distinguishes a researcher adding knowledge from a voice adding noise, with long memory either way.",
      "Research career paths are diverse: academia as university professor and researcher with question freedom and teaching on a long competitive promotion path; industry and company labs with huge compute and data resources, product impact, and often higher salaries against direction serving the company; governmental and private research institutes with national or sector missions; and research entrepreneurship turning a result into product or company. No path is absolutely best; compare question freedom, resources, impact, stability, geography, and personal values. This course's skills — question, experiment, writing, integrity — are currency transferable across all paths, and a researcher-engineer hybrid is in strong demand.",
      "Graduate studies gate academia and many labs: a master's for deepening and specialization, and a doctorate as full research training to produce original knowledge under an advisor you choose more carefully than the university name; a compatible advisor in topic, style, and supervision makes your years, a neglectful or toxic one destroys them. A strong application: academic record, documented research project or workshop paper, recommendation letters from real work, and a statement of purpose linking your questions to the advisor's lab specifically. Funding, grants, and research assistantships open doors without personal wealth; search early, apply broadly and smartly, and treat rejection as a natural part of a competitive path, not a personal value judgment.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: خطة سنة أولى بحثية بأهداف قابلة للقياس",
          en: "From zero: a first research year plan with measurable goals",
        },
        paragraphs: {
          ar: [
            "لنبنِ سنة أولى عملية: كل أسبوع ورقة بمرور ثانٍ وملخص حلقة ستة، كل شهر مساهمة مجتمعية صغيرة أو ملخص منشور، ربع أول خريطة أدبيات وسؤال، ربع ثانٍ تجربة عادلة كاملة، ربع ثالث كتابة وورشة متخصصة وملصق، ربع رابع تحسين وتقديم أكبر أو مشروع تالٍ. أهداف قابلة للقياس لا أمنيات: خمسون ملخص ورقة، مستودع قابل لإعادة إنتاج، تقديم ورشة واحد، وشبكة عشرة باحثين تعرفهم ويعرفون عملك. الكود التالي يولد خطة سنة بمراحل وأهداف ويحسب تقدمك عند تحديث المنجز.",
            "عدّل الخطة لظروفك بصدق: طالب جامعي وموظف ووالد مسؤولياتهم مختلفة، واستمرارية صغيرة ثابتة تتفوق على حماس موسمي منهار. راجع خطتك فصليًا بمراجعة أسبوعية موسعة: ما تعلمت، ما تغير في اهتمامك، وأي هدف يعدل أو يحذف بلا ذنب. مسار بحثي ماراثون عقود؛ إيقاع مستدام وسمعة نزاهة وفضول حي أهم من سرعة سنة واحدة.",
          ],
          en: [
            "Build a practical first year: weekly one paper at second pass with six-line summary, monthly a small community contribution or published summary, first quarter literature map and question, second quarter a complete fair experiment, third quarter writing, specialized workshop, and poster, fourth quarter improvement and larger submission or next project. Measurable goals, not wishes: fifty paper summaries, a reproducible repository, one workshop submission, and a network of ten researchers who know you and your work. The code below generates a year plan with stages and goals and computes progress as you update completed items.",
            "Adjust the plan honestly to your circumstances: a university student, employee, and parent have different responsibilities, and small steady consistency beats collapsing seasonal enthusiasm. Review quarterly with an expanded weekly review: what you learned, how interests changed, which goal adjusts or drops without guilt. A research path is a decades marathon; sustainable rhythm, integrity reputation, and living curiosity matter more than one year's speed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خطة سنة بحثية أولى بأهداف قابلة للقياس\nplan = {"ملخصات أوراق أسبوعية": 50, "مساهمات مجتمعية": 12,\n        "خريطة أدبيات وسؤال": 1, "تجربة عادلة كاملة": 1,\n        "تقديم ورشة أو ملصق": 1, "مستودع قابل لإعادة إنتاج": 1}\ndone = {"ملخصات أوراق أسبوعية": 12, "مساهمات مجتمعية": 3,\n        "خريطة أدبيات وسؤال": 1}  # مثال تقدم ربع أول\nfor goal, target in plan.items():\n    got = done.get(goal, 0)\n    print(f"{goal}: {got}/{target}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: خطة أهداف سنوية بأعداد، تقدم منجز جزئي، وطباعة نسبة كل هدف. حدّث المنجز فصليًا؛ خطة تقاس تراجع وتعدل، وأمنية بلا أرقام تنسى.",
            en: "Line by line: annual goal plan with counts, partial completed progress, printing each goal's ratio. Update completed quarterly; a measured plan is reviewed and adjusted, a numberless wish is forgotten.",
          },
          expectedOutput:
            "ملخصات أوراق أسبوعية: 12/50\nمساهمات مجتمعية: 3/12\nخريطة أدبيات وسؤال: 1/1\nتجربة عادلة كاملة: 0/1\nتقديم ورشة أو ملصق: 0/1\nمستودع قابل لإعادة إنتاج: 0/1",
        },
      },
      {
        title: {
          ar: "اختيار مشرف ومسار: قرارات تصنع سنوات",
          en: "Choosing advisor and path: decisions making years",
        },
        paragraphs: {
          ar: [
            "اختيار مشرف دراسات عليا قرار سنوات: اقرأ أوراقه الحديثة، تحدث مع طلابه الحاليين والسابقين عن أسلوب إشراف وتمويل وتخرج، وافحص توافق موضوعك مع مختبره وحرية سؤالك داخله، ولاحظ سمعة نزاهة ومعاملة. اسم جامعة لامع بمشرف مهمل أسوأ من جامعة متوسطة بمشرف حاضر يبني باحثين. رسالة تواصل أولى قصيرة محددة: من أنت، سؤالك، ورقة له قرأتها وربطتها بعملك، وسؤال واضح عن فرص إشراف وتمويل. رسائل عامة منسوخة تحذف؛ رسالة مدروسة تفتح بابًا.",
            "مسارك المهني قرار قيم وموارد لا سباق مكانة: حرية سؤال أكاديميا مقابل موارد صناعة، أثر منتج سريع مقابل معرفة عميقة بطيئة، استقرار مقابل مغامرة ريادة. جرّب قبل الحسم: تدريب بحثي صيفي، مشروع مفتوح، ورشة ومؤتمر، حديث مع باحثين في كل مسار عن يومهم الحقيقي لا صورته اللامعة. ومهما اخترت، مهارات سؤال وتجربة وكتابة ونزاهة ومجتمع عربي تخدمك؛ هوية باحث تضيف معرفة بلغتها أثمن من لقب وظيفي واحد.",
          ],
          en: [
            "Choosing a graduate advisor is a years decision: read their recent papers, talk with current and former students about supervision style, funding, and graduation, examine your topic's fit with their lab and your question freedom inside it, and note integrity and treatment reputation. A glittering university name with a neglectful advisor is worse than a mid university with a present advisor who builds researchers. A first contact message short and specific: who you are, your question, a paper of theirs you read and linked to your work, and a clear question about supervision and funding opportunities. Copied generic messages are deleted; a studied message opens a door.",
            "Your career path is a values and resources decision, not a prestige race: academia question freedom against industry resources, fast product impact against slow deep knowledge, stability against entrepreneurship adventure. Try before deciding: summer research internship, open project, workshop and conference, conversations with researchers in each path about their real day, not its glittering image. Whatever you choose, question, experiment, writing, integrity, and Arabic community skills serve you; a researcher identity adding knowledge in its language is worth more than one job title.",
          ],
        },
      },
      {
        title: {
          ar: "مساهمات مفتوحة تبني اسمًا عربيًا موثوقًا",
          en: "Open contributions building a trusted Arabic name",
        },
        paragraphs: {
          ar: [
            "مساهمات مفتوحة صغيرة متراكمة تصنع حضورًا: مجموعة بيانات عربية صغيرة موثقة ببطاقة وترخيص، كود إعادة تنفيذ ورقة نظيف، ترجمة مصطلحات أو توثيق، ملخصات أوراق عربية مبسطة، إصلاح أخطاء مشاريع مفتوحة، ومراجعة عمل باحث أصغر بلطف ودقة. كل مساهمة بجودة ونزاهة وحدود معلنة؛ كمية بلا جودة ضجيج، وجودة بلا مشاركة كنز مدفون. المجتمع العربي خاصة يحتاج موارد لغته ولهجاته؛ مساهمتك الموثقة قد تخدم باحثين لا تعرفهم سنوات.",
            "حافظ على ملف باحث محدث: مشاريع وأوراق وكود وبيانات ومساهمات بروابط تعمل، وسيرة قصيرة صادقة بلا تضخيم. شارك عملك بكتابة مبسطة عربية تصل لغير المتخصصين وطلاب قادمين؛ تبسيط علمي أمين خدمة مجتمع وبناء جمهور، لا تسويق مبالغ. اسمك البحثي رأس مالك الطويل؛ استثمره بنزاهة واستمرارية وكرم معرفي، وسيفتح أبواب تعاون وإشراف ووظائف لا تفتحها شهادات وحدها.",
          ],
          en: [
            "Small accumulating open contributions make presence: a small documented Arabic dataset with datasheet and license, clean paper reimplementation code, term or documentation translation, simplified Arabic paper summaries, fixing open-project bugs, and reviewing a younger researcher's work kindly and precisely. Every contribution with quality, integrity, and declared limits; quantity without quality is noise, quality without sharing buried treasure. The Arabic community especially needs its language and dialect resources; your documented contribution may serve researchers you never know for years.",
            "Maintain an updated researcher profile: projects, papers, code, data, and contributions with working links, and an honest short biography without inflation. Share your work in simplified Arabic writing reaching non-specialists and coming students; honest scientific simplification is community service and audience building, not exaggerated marketing. Your research name is your long capital; invest it with integrity, consistency, and knowledge generosity, and it will open collaboration, supervision, and job doors certificates alone never open.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ادخل المجتمع مساهمًا صغيرًا صادقًا",
            en: "Tip: enter the community as a small honest contributor",
          },
          body: {
            ar: "ملخص ورقة مفيد، إصلاح توثيق، أو بيانات صغيرة موثقة تبني اسمًا أسرع من حضور صامت طويل أو ادعاءات كبيرة بلا عمل.",
            en: "A useful paper summary, documentation fix, or small documented dataset builds a name faster than long silent presence or big claims without work.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي مسار بحثي يناسبك الآن؟",
          en: "Decision: which research path fits you now?",
        },
        headers: {
          ar: ["أولويتك", "مسار مرجح", "تنبيه"],
          en: ["Your priority", "Likely path", "Caution"],
        },
        rows: [
          {
            cellsAr: [
              "حرية سؤال وتدريس ومعرفة عميقة",
              "أكاديميا ودراسات عليا",
              "مسار طويل تنافسي واختيار مشرف حاسم",
            ],
            cellsEn: [
              "Question freedom, teaching, deep knowledge",
              "Academia and graduate studies",
              "Long competitive path; advisor choice decisive",
            ],
          },
          {
            cellsAr: [
              "موارد ضخمة وأثر منتج وراتب",
              "مختبرات صناعة",
              "اتجاه يخدم شركة وحرية نشر مقيدة أحيانًا",
            ],
            cellsEn: [
              "Huge resources, product impact, salary",
              "Industry labs",
              "Direction serves company; publication freedom sometimes restricted",
            ],
          },
          {
            cellsAr: [
              "مهمة وطنية أو قطاعية مستقرة",
              "معاهد بحثية",
              "أولويات مؤسسة قد تحدد أسئلتك",
            ],
            cellsEn: [
              "Stable national or sector mission",
              "Research institutes",
              "Institution priorities may define your questions",
            ],
          },
          {
            cellsAr: [
              "تحويل نتيجة لمنتج وشركة",
              "ريادة بحثية",
              "مخاطرة سوق وتمويل بجانب بحث",
            ],
            cellsEn: [
              "Turning a result into product and company",
              "Research entrepreneurship",
              "Market and funding risk beside research",
            ],
          },
          {
            cellsAr: [
              "استكشاف قبل حسم",
              "تدريب ومشاريع مفتوحة وورش",
              "جرّب أيامًا حقيقية لا صورًا لامعة",
            ],
            cellsEn: [
              "Exploring before deciding",
              "Internships, open projects, workshops",
              "Try real days, not glittering images",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حضور استعراضي بلا عمل موثق",
          en: "Mistake: showy presence without documented work",
        },
        body: {
          ar: "مجتمع خبير يميز ضجيجًا من معرفة. مساهمات صغيرة صادقة ومستودعات نظيفة تبني اسمًا يدوم.",
          en: "An expert community distinguishes noise from knowledge. Small honest contributions and clean repositories build a lasting name.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار جامعة باسمها وإهمال المشرف",
          en: "Mistake: choosing a university by name, neglecting the advisor",
        },
        body: {
          ar: "مشرف مهمل في جامعة لامعة يهدم سنوات. توافق موضوع وأسلوب إشراف وسمعة معاملة أولًا.",
          en: "A neglectful advisor at a glittering university destroys years. Topic fit, supervision style, and treatment reputation first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة أمنيات بلا أهداف قابلة للقياس",
          en: "Mistake: a wish plan without measurable goals",
        },
        body: {
          ar: "سنة بحثية بأعداد ومراجعة فصلية واستمرارية صغيرة تتفوق على حماس موسمي منهار.",
          en: "A research year with counts, quarterly review, and small consistency beats collapsing seasonal enthusiasm.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة مجتمع وخطة سنة أولى",
          en: "Exercise: community map and first-year plan",
        },
        prompt: {
          ar: "ارسم خريطة مجتمع بحثك: ثلاث ورش أو مؤتمرات، ثلاث مجموعات أو مختبرات، خمسة باحثين تقرأ أعمالهم، وموارد عربية مفتوحة. ثم خطة سنة أولى بأهداف قابلة للقياس ومراجعة فصلية معدلة لظروفك بصدق.",
          en: "Map your research community: three workshops or conferences, three groups or labs, five researchers whose work you read, and open Arabic resources. Then a first-year plan with measurable goals and quarterly review honestly adjusted to your circumstances.",
        },
        requirements: {
          ar: [
            "خريطة مجتمع محددة الأسماء والروابط.",
            "خطة سنة بأعداد ومراجعة فصلية واقعية.",
          ],
          en: [
            "Community map with specific names and links.",
            "Year plan with counts and realistic quarterly review.",
          ],
        },
        hint: {
          ar: "ابدأ بمساهمة صغيرة واحدة هذا الشهر لا خريطة فقط.",
          en: "Start with one small contribution this month, not only a map.",
        },
        solution: {
          language: "markdown",
          code: "# مجتمع: ورش .. مجموعات .. باحثون .. موارد ..\n# سنة أولى: 50 ملخصًا، تجربة كاملة، تقديم ورشة، 12 مساهمة\n",
          explanation: {
            ar: "خريطة وخطة مقاسة تحولان نية بحثية إلى مسار متراكم.",
            en: "A map and measured plan turn research intention into a cumulative path.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ملف باحث ورسالة تواصل مشرف",
          en: "Exercise: researcher profile and advisor contact message",
        },
        prompt: {
          ar: "أنشئ ملف باحث منظمًا بمشاريعك وكودك ومساهماتك بروابط تعمل وسيرة صادقة قصيرة. واكتب رسالة تواصل قصيرة محددة لمشرف أو مختبر محتمل: من أنت، سؤالك، ورقة له قرأتها وربطتها بعملك، وسؤال فرص واضح.",
          en: "Create an organized researcher profile with projects, code, and contributions with working links and an honest short biography. Write a short specific contact message to a potential advisor or lab: who you are, your question, a paper of theirs you read and linked to your work, and a clear opportunities question.",
        },
        requirements: {
          ar: [
            "ملف محدث بروابط تعمل وسيرة بلا تضخيم.",
            "رسالة محددة مدروسة لا قالبًا عامًا منسوخًا.",
          ],
          en: [
            "Updated profile with working links, biography without inflation.",
            "Specific studied message, not a copied generic template.",
          ],
        },
        hint: {
          ar: "رسالة تثبت أنك قرأت عملهم فعلًا تفتح أبوابًا.",
          en: "A message proving you truly read their work opens doors.",
        },
        solution: {
          language: "markdown",
          code: "# ملف باحث: مشاريع .. أوراق .. كود .. مساهمات ..\nرسالة: أنا .. سؤالي .. قرأت ورقتكم .. وربطتها بعملي .. هل توجد فرصة ..؟\n",
          explanation: {
            ar: "حضور موثق ورسالة مدروسة بداية علاقات بحثية حقيقية.",
            en: "Documented presence and a studied message begin real research relationships.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مجتمع عربي بحثي يقرأ وينقد ويتعاون؛ ادخله مساهمًا صغيرًا صادقًا.",
      "حضور بحثي سمعة نزاهة واستمرارية ومساهمات مفتوحة موثقة.",
      "مسارات أكاديميا وصناعة ومعاهد وريادة بقيم وموارد مختلفة.",
      "مشرف دراسات عليا متوافق أهم من اسم جامعة لامع.",
      "خطة سنة مقاسة ومراجعة فصلية واستمرارية مستدامة.",
    ],
    takeawaysEn: [
      "An Arabic research community reads, critiques, collaborates; enter as a small honest contributor.",
      "Research presence is integrity reputation, consistency, and documented open contributions.",
      "Academia, industry, institute, and entrepreneurship paths with different values and resources.",
      "A compatible graduate advisor matters more than a glittering university name.",
      "A measured year plan, quarterly review, and sustainable consistency.",
    ],
    glossary: [
      {
        term: "الحضور البحثي (Research Presence)",
        definition: {
          ar: "سمعة باحث متراكمة بعمل موثق ومساهمات ونزاهة.",
          en: "A researcher's accumulated reputation through documented work, contributions, and integrity.",
        },
      },
      {
        term: "المشرف الأكاديمي (Advisor)",
        definition: {
          ar: "مرشد دراسات عليا يوجه سؤالك وتدريبك البحثي سنوات.",
          en: "A graduate mentor guiding your question and research training for years.",
        },
      },
      {
        term: "المساهمة المفتوحة (Open Contribution)",
        definition: {
          ar: "بيانات أو كود أو توثيق منشور يخدم مجتمع البحث.",
          en: "Published data, code, or documentation serving the research community.",
        },
      },
      {
        term: "مختبر صناعي (Industry Lab)",
        definition: {
          ar: "جهة بحث شركة بموارد ضخمة واتجاه منتج وأثر سوقي.",
          en: "A company research unit with huge resources, product direction, and market impact.",
        },
      },
      {
        term: "بيان الهدف (Statement of Purpose)",
        definition: {
          ar: "وثيقة تقديم دراسات عليا تربط أسئلتك ببرنامج ومشرف.",
          en: "A graduate application document linking your questions to program and advisor.",
        },
      },
      {
        term: "المرشد البحثي (Research Mentor)",
        definition: {
          ar: "باحث أخبر يوجه مسارك بنصيحة وملاحظات وفرص.",
          en: "A more experienced researcher guiding your path with advice, feedback, and opportunities.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مسارات بحثية وعملتها المشتركة\npaths = ["أكاديميا", "مختبرات صناعة", "معاهد بحثية", "ريادة بحثية"]\nprint(" | ".join(paths))\nprint("common currency: سؤال + تجربة عادلة + كتابة + نزاهة + مجتمع")',
    quiz: [
      {
        questionAr: "باحث جديد يريد دخول مجتمع بحث عربي. أقوى بداية؟",
        questionEn:
          "A new researcher wants to enter the Arabic research community. Strongest start?",
        optionsAr: [
          "مساهمات صغيرة صادقة موثقة وحضور مستمر",
          "ادعاءات كبيرة بلا عمل، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "صمت سنوات حتى الكمال، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "نسخ عمل غيره باسمه، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Small honest documented contributions and consistent presence",
          "Big claims without work, without any further checking or fair comparison",
          "Silence for years until perfection, because the number alone always suffices for judgment",
          "Copying others' work under his name, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr: "اسم يبنى بعمل موثق ونزاهة واستمرارية لا ضجيج.",
        explanationEn:
          "A name builds by documented work, integrity, and consistency, not noise.",
      },
      {
        questionAr: "اختيار برنامج دكتوراه: العامل الحاسم غالبًا؟",
        questionEn: "Choosing a doctoral program: usually the decisive factor?",
        optionsAr: [
          "اسم جامعة لامع فقط، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "مشرف متوافق موضوعًا وأسلوب إشراف وسمعة معاملة",
          "مدينة جميلة فقط، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "أقصر مدة ممكنة دائمًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Glittering university name only, without any further checking or fair comparison",
          "Compatible advisor in topic, supervision style, and treatment reputation",
          "Beautiful city only, because the number alone always suffices for judgment",
          "Shortest possible duration always, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "مشرف حاضر يبني باحثًا؛ مهمل يهدم سنوات ولو لمع الاسم.",
        explanationEn:
          "A present advisor builds a researcher; a neglectful one destroys years however glittering the name.",
      },
      {
        questionAr: "خطة سنة بحثية ناجحة صياغتها؟",
        questionEn: "A successful research year plan's phrasing?",
        optionsAr: [
          "أمنيات عامة بلا أرقام، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "حماس أسبوع ثم توقف، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "أهداف قابلة للقياس ومراجعة فصلية واستمرارية مستدامة",
          "مئة هدف مستحيل معًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "General wishes without numbers, without any further checking or fair comparison",
          "One week of enthusiasm then stop, because the number alone always suffices for judgment",
          "Measurable goals, quarterly review, sustainable consistency",
          "A hundred impossible goals together, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "قياس ومراجعة وإيقاع مستدام يحول نية إلى تقدم متراكم.",
        explanationEn:
          "Measurement, review, and sustainable rhythm turn intention into cumulative progress.",
      },
      {
        questionAr: "رسالة تواصل أولى بمشرف محتمل تفتح بابًا إذا:",
        questionEn: "A first advisor contact message opens a door if:",
        optionsAr: [
          "قالب عام منسوخ للجميع، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "مديح مبالغ بلا عمل، دون توثيق أو تحقق مستقل من النتيجة",
          "طويلة بسيرة ذاتية كاملة فقط، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "محددة بسؤالك وورقة له قرأتها وربطتها بعملك وسؤال فرص واضح",
        ],
        optionsEn: [
          "A generic template copied to everyone, without any further checking or fair comparison",
          "Exaggerated praise without work, without documentation or independent verification",
          "Long with only a full CV, because the number alone always suffices for judgment",
          "Specific with your question, a paper of theirs read and linked to your work, clear opportunities question",
        ],
        answer: 3,
        explanationAr: "رسالة مدروسة تثبت قراءة حقيقية وملاءمة سؤال.",
        explanationEn:
          "A studied message proves real reading and question fit.",
      },
    ],
  },
  {
    slug: "capstone-mini-research-project",
    titleAr:
      "المشروع الختامي: مشروع بحثي صغير كامل (Capstone Mini Research Project) من السؤال إلى الكتابة",
    titleEn:
      "Capstone: A Complete Mini Research Project from Question to Write-Up",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله في بحث صغير كامل حقيقي: سؤال ومراجعة أدبيات، فرضية ومعايير معلنة، بيانات وفحص أخلاقي، تجربة عادلة بخطوط أساس واستئصال، إحصاء بذور وفترات ثقة، سجل وقابلية إعادة إنتاج، كتابة ورقة صغيرة وملصق، وإفصاح أخلاقي وذكاء اصطناعي. تقييمه بسلّم مئة نقطة يكافئ عدالة الاختبار وصدق التفسير لا اتجاه النتيجة، وهو بوابتك لباحث عربي مستقل.",
    summaryEn:
      "A capstone gathering the whole course into a real complete mini research project: question and literature review, hypothesis and declared criteria, data and ethics check, fair experiment with baselines and ablation, seed statistics and confidence intervals, log and reproducibility, mini-paper and poster writing, and ethics and AI disclosure. Assessed by a 100-point rubric rewarding test fairness and honest interpretation, not result direction — your gate to independent Arabic researcher.",
    duration: "180 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "الكورس كله: وحدات قراءة وتجربة وكتابة ونشر وأخلاقيات.",
      "مشروعا وحدتين سابقتين أو سؤال وتجربة جاهزان للدمج.",
      "وقت مركز لتنفيذ وكتابة ومراجعة بلا استعجال ادعاء.",
    ],
    prerequisitesEn: [
      "The whole course: reading, experiment, writing, publishing, ethics units.",
      "Previous unit projects, or a question and experiment ready to integrate.",
      "Focused time to execute, write, and review without rushed claims.",
    ],
    objectivesAr: [
      "تنفيذ بحث صغير كامل من سؤال وأدبيات إلى كتابة وملصق.",
      "تجربة عادلة بخطوط أساس واستئصال ومقاييس وشرائح.",
      "إحصاء بذور وفترات ثقة وحجم أثر وتفسير صادق بحدود.",
      "سجل ومستودع قابل لإعادة إنتاج وفحص أخلاقي وإفصاح.",
      "تقييم ذاتي بسلّم مئة نقطة وخطة خطوة بحثية تالية.",
    ],
    objectivesEn: [
      "Execute a complete mini research project from question and literature to writing and poster.",
      "Fair experiment with baselines, ablation, metrics, and slices.",
      "Seed statistics, confidence intervals, effect size, and honest bounded interpretation.",
      "Log, reproducible repository, ethics check, and disclosure.",
      "Self-assessment by 100-point rubric and a next research step plan.",
    ],
    explanationAr: [
      "المشروع الختامي (Capstone Project) بحث صغير كامل لا تمرين مجمع: تختار سؤالًا صغيرًا مهمًا قابلًا للإنجاز بمواردك، وتراجع أدبياته بخريطة محاور وجدول مقارنة وفجوة مبررة، وتصوغ فرضية قابلة للدحض وفرضية صفرية وعتبات نجاح وفشل معلنة قبل التجربة. بياناتك موثقة ببطاقة وفحص أخلاقي وتقسيمات نظيفة وفحص تسرب. صغر النطاق فضيلة هنا: سؤال ضيق منجز بعدالة وصدق يعلمك حلقة البحث كاملة، وملحمة واسعة نصف منجزة تعلمك التشتت. اختر سؤالًا عربيًا يهمك فعلًا؛ فضول حقيقي وقود أسابيع التنفيذ والكتابة.",
      "تجربتك عادلة بمعايير الوحدة الثانية كلها: خطوط أساس متدرجة أقواها حديث مضبوط بجهد متماثل، استئصال كل مكوّن، مقاييس تناسب كلفة الأخطاء مع تحليل شرائح لهجات أو فئات ذات صلة، خمس بذور فأكثر بمتوسطات وانحراف وفترات ثقة وحجم أثر، وكلفة معلنة بجانب كل دقة. سجل تجارب كامل من الإطلاق، ومستودع يعمل من نسخ نظيف بأمر واحد يعيد جدولك الرئيس. إن دُحضت فرضيتك، منتجك نتيجة سلبية موثقة بنطاقها؛ سلّم التقييم لا يكافئ اتجاه نتيجة، فلا تخفِ ولا تجمّل ولا تنتقِ.",
      "كتابتك ورقة صغيرة بحجة كاملة: عنوان مساهمة، ملخص خمس جمل وظيفية برقم وعدم يقين، مقدمة بمساهمات مرقمة، أعمال ذات صلة بمحاور، طريقة قابلة لإعادة تنفيذ، نتائج وجداول ورسوم أمينة، مناقشة وحدود وفشل، خاتمة وخطوة تالية، مراجع دقيقة، وإفصاح أخلاقي وذكاء اصطناعي وفق استخدامك الفعلي. وملصق يلخص قصتك لقارئ واقف وشرح دقيقتين مدرب. راجع ذاتيًا بعين محكم قاسٍ قبل اعتبار المشروع منتهيًا، وأصلح بنود قائمتك أو اعترف بحدودها صراحة في النص.",
      "سلّم مئة نقطة: سؤال وأدبيات وفجوة 15، فرضية ومعايير وبيانات وأخلاقيات 15، عدالة خطوط أساس واستئصال 20، مقاييس وشرائح وإحصاء 20، سجل وإعادة إنتاج 10، كتابة وملصق 15، تفسير صادق وحدود وإفصاح 5. مشروع يبلغ 85 فأكثر بحث صغير حقيقي تستطيع عرضه على مجتمعك وتقديمه لورشة متخصصة وبدء مشروع تالٍ أعمق منه. خطوتك بعد الختام ليست شهادة بل عادة: ورقة أسبوعيًا، دفتر بحث حي، مجتمع تساهم فيه، وسؤال تالٍ يولد من حدود مشروعك الحالي. هكذا يبدأ باحث عربي مستقل يضيف معرفة بلغته.",
    ],
    explanationEn: [
      "The capstone project is a complete mini research project, not a compiled exercise: choose a small important question finishable with your resources, review its literature with a theme map, comparison table, and justified gap, and formulate a falsifiable hypothesis, null hypothesis, and success/failure thresholds declared before the experiment. Your data documented with a datasheet, ethics check, clean splits, and leakage check. Small scope is a virtue here: a narrow question completed fairly and honestly teaches the whole research loop; a broad half-finished epic teaches distraction. Choose an Arabic question you truly care about; real curiosity fuels weeks of execution and writing.",
      "Your experiment is fair by all Unit 2 criteria: graded baselines, strongest recent tuned with equal effort, ablation of every component, metrics fitting error costs with slice analysis of relevant dialects or groups, five-plus seeds with means, deviation, confidence intervals, and effect size, and declared cost beside every accuracy. A complete experiment log from launch, and a repository working from a fresh clone with one command reproducing your main table. If your hypothesis is refuted, your product is a documented negative result with scope; the rubric does not reward result direction, so hide nothing, beautify nothing, select nothing.",
      "Your writing is a mini-paper with a complete argument: contribution title, five functional abstract sentences with number and uncertainty, introduction with numbered contributions, thematic related work, reimplementable method, honest results, tables, and figures, discussion, limits, and failures, conclusion and next step, accurate references, and ethics and AI disclosure per your actual use. Plus a poster summarizing your story for a standing reader and a practiced two-minute explanation. Self-review with harsh reviewer eyes before considering the project finished, fixing checklist items or explicitly admitting their limits in the text.",
      "100-point rubric: question, literature, and gap 15; hypothesis, criteria, data, and ethics 15; baseline fairness and ablation 20; metrics, slices, and statistics 20; log and reproducibility 10; writing and poster 15; honest interpretation, limits, and disclosure 5. A project reaching 85+ is real mini research you can show your community, submit to a specialized workshop, and start a deeper next project from. Your step after the capstone is not a certificate but a habit: a paper weekly, a living research notebook, a community you contribute to, and a next question born from your current project's limits. This is how an independent Arabic researcher adding knowledge in their language begins.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: خطة تنفيذ ختامية بمراحل ومواعيد وسلّم مئة نقطة",
          en: "From zero: capstone execution plan with stages, dates, and 100-point rubric",
        },
        paragraphs: {
          ar: [
            "قسّم مشروعك مراحل بمواعيد واقعية: أسبوع سؤال وأدبيات وفجوة وفرضية ومعايير، أسبوع بيانات وفحص أخلاقي وخطوط أساس، أسبوع تجربة واستئصال وبذور وإحصاء، أسبوع كتابة ورسوم وملصق ومراجعة ذاتية وإصدار. كل مرحلة منتج مكتوب في دفترك وسجلك، لا نية في رأسك. الكود التالي يطبع مراحل وسلّم مئة نقطة ويحسب تقدمك عند تحديث منجز كل مرحلة؛ مشروع ختامي يدار كبحث حقيقي صغير بمواعيد وسجل ومراجعة، لا كواجب ليلة أخيرة.",
            "اختر نطاقًا ينجز في مواردك بصدق: بيانات موجودة موثقة أو جمع صغير أخلاقي، نموذج أو طريقة بكلفة حساب متاحة، وسؤال واحد لا ثلاثة. إن تعثرت مرحلة، شخّص بفحوص الدرس السابق وعدّل نطاقًا موثقًا بدل إخفاء تعثر أو تزوير تقدم. مرونة نطاق صادقة جزء من إدارة بحث حقيقي؛ ادعاء إنجاز غير موجود خيانة لتعلمك قبل أي مقيّم.",
          ],
          en: [
            "Divide your project into stages with realistic dates: a week for question, literature, gap, hypothesis, and criteria; a week for data, ethics check, and baselines; a week for experiment, ablation, seeds, and statistics; a week for writing, figures, poster, self-review, and release. Every stage a written product in your notebook and log, not an intention in your head. The code below prints stages and the 100-point rubric and computes progress as you update each stage's completion; a capstone is managed like real mini research with dates, log, and review, not a last-night assignment.",
            "Choose a scope honestly finishable with your resources: existing documented data or small ethical collection, a model or method with available compute cost, and one question not three. If a stage stumbles, diagnose with the earlier lesson's checks and adjust scope documentedly instead of hiding stumbling or fabricating progress. Honest scope flexibility is part of real research management; claiming nonexistent completion betrays your learning before any assessor.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مراحل مشروع ختامي وسلّم تقييم مئة نقطة\nrubric = {"سؤال وأدبيات وفجوة": 15, "فرضية ومعايير وبيانات وأخلاقيات": 15,\n          "عدالة خطوط أساس واستئصال": 20, "مقاييس وشرائح وإحصاء": 20,\n          "سجل وإعادة إنتاج": 10, "كتابة وملصق": 15, "تفسير وحدود وإفصاح": 5}\nstages = ["أسبوع1 سؤال وأدبيات", "أسبوع2 بيانات وخطوط أساس",\n          "أسبوع3 تجربة وإحصاء", "أسبوع4 كتابة وملصق ومراجعة"]\nfor s in stages:\n    print("-", s)\nprint("rubric total:", sum(rubric.values()))\nfor item, points in rubric.items():\n    print(f"○ {item}: {points}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: سلّم تقييم ببنود ومجموع مئة، مراحل تنفيذ أسبوعية، وطباعة قائمة تحقق. حدّث بنود السلّم بأدلة منجزة لا بانطباع؛ 85 فأكثر بحث صغير حقيقي جاهز لعرض مجتمع وورشة.",
            en: "Line by line: rubric items totaling one hundred, weekly execution stages, printing a checklist. Update rubric items by completed evidence, not impression; 85+ is real mini research ready for community showing and a workshop.",
          },
          expectedOutput:
            "- أسبوع1 سؤال وأدبيات\n- أسبوع2 بيانات وخطوط أساس\n- أسبوع3 تجربة وإحصاء\n- أسبوع4 كتابة وملصق ومراجعة\nrubric total: 100\n○ سؤال وأدبيات وفجوة: 15\n○ فرضية ومعايير وبيانات وأخلاقيات: 15\n○ عدالة خطوط أساس واستئصال: 20\n○ مقاييس وشرائح وإحصاء: 20\n○ سجل وإعادة إنتاج: 10\n○ كتابة وملصق: 15\n○ تفسير وحدود وإفصاح: 5",
        },
      },
      {
        title: {
          ar: "تنفيذ أمين: لا انتقاء ولا تجميل ولا إخفاء",
          en: "Honest execution: no selection, beautification, or hiding",
        },
        paragraphs: {
          ar: [
            "أثناء التنفيذ، انضباطك العلمي كله على المحك: سجل كل تجربة عند إطلاقها، اعرض كل بذور ونتائج لا أفضلها، قارن بأقوى خط أساس مضبوط بعدالة، وحلّل شرائح ولو أحرجتك، ووثق فشلًا ونتيجة سلبية بنطاقها. إغراء تجميل مشروع ختامي لتقييم أعلى مفهوم بشريًا ومرفوض علميًا؛ سلّم هذا المشروع يكافئ عدالة وصدقًا صراحة، وباحث يجمّل صغيره سيجمّل كبيره. منتجك الأمين، ولو دُحضت فرضيته، إنجاز بحثي حقيقي تفتخر بعرضه على مجتمعك.",
            "راجع أخلاقياتك وإفصاحك قبل الكتابة النهائية: بيانات بموافقة وترخيص وخصوصية، تأليف ومساهمات عادلة إن شاركك أحد، تحيز شرائح وحدود استخدام، وأدوات ذكاء اصطناعي استخدمتها مصرح بها ومدقق مخرجاتها بشريًا. مشروع ختامي بلا فحص أخلاقي ناقص مهما قويت أرقامه؛ باحث عربي مسؤول يحمي ناس بياناته وقراءه والمتأثرين بنموذجه كما يحمي دقة نتيجته.",
          ],
          en: [
            "During execution, your whole scientific discipline is at stake: log every experiment at launch, show all seeds and results not the best, compare against the strongest baseline tuned fairly, analyze slices even if they embarrass you, and document failure and negative results with scope. The temptation to beautify a capstone for higher assessment is humanly understandable and scientifically rejected; this project's rubric explicitly rewards fairness and honesty, and a researcher beautifying their miniature will beautify their large work. Your honest product, even with a refuted hypothesis, is a real research achievement to proudly show your community.",
            "Review ethics and disclosure before final writing: data with consent, license, and privacy; fair authorship and contributions if anyone partnered; slice bias and use limits; and AI tools you used declared with human-verified outputs. A capstone without an ethics check is incomplete however strong its numbers; a responsible Arabic researcher protects their data's people, readers, and model-affected groups as they protect result accuracy.",
          ],
        },
      },
      {
        title: {
          ar: "عرض ختامي وخطوة تالية: من مشروع صغير إلى مسار باحث",
          en: "Capstone presentation and next step: from mini project to researcher path",
        },
        paragraphs: {
          ar: [
            "اعرض مشروعك كما تعرض بحثًا حقيقيًا: ملصق أو شرائح قليلة بقصة سؤال وفجوة وفكرة ودليل وحدود، شرح دقيقتين مدرب، ونسخة أطول لأسئلة عميقة. اطلب نقدًا محددًا من زميل أو مجتمع: أين تعثر؟ أي ادعاء لم يقنع؟ ما تجربة تالية أعلى قيمة؟ وثّق النقد وخطة تحسين أو مشروع تالٍ يولد من حدودك الحالية. عرض ختامي ليس احتفال نهاية؛ إنه أول تقديم مجتمعي في مسار باحث طويل.",
            "خطوتك التالية خطة مكتوبة: ورشة متخصصة تقدم لها، سؤال أعمق أو بيانات أوسع، شراكة مجتمع أو مشرف، وقراءة أسبوعية مستمرة بدفتر حي. قيّم مشروعك بسلّم مئة نقطة بأدلة، واكتب دروسك الثلاثة الأهم وما ستفعله مختلفًا في مشروعك التالي. باحث يتعلم من صغيره بصدق يبني كبيره بثقة؛ وهذه عادة لا شهادة هي تخرجك الحقيقي من هذا الكورس إلى مجتمع بحث عربي تضيف إليه معرفة بلغتك.",
          ],
          en: [
            "Present your project as real research: a poster or few slides with a story of question, gap, idea, evidence, and limits, a practiced two-minute explanation, and a longer version for deep questions. Request specific critique from a colleague or community: where did you stumble? Which claim did not convince? What next experiment has highest value? Document critique and an improvement or next-project plan born from your current limits. A capstone presentation is not an end celebration; it is the first community presentation in a long researcher path.",
            "Your next step is a written plan: a specialized workshop to submit to, a deeper question or wider data, a community or advisor partnership, and continuous weekly reading with a living notebook. Assess your project by the 100-point rubric with evidence, and write your three most important lessons and what you will do differently in your next project. A researcher learning honestly from their miniature builds their large work confidently; this habit, not a certificate, is your real graduation from this course into an Arabic research community you add knowledge to in your language.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مشروع صغير منجز بعدالة خير من ملحمة نصف منجزة",
            en: "Tip: a small project completed fairly beats a half-finished epic",
          },
          body: {
            ar: "نطاق ضيق وسؤال واحد وتجربة عادلة وكتابة صادقة تعلمك حلقة البحث كاملة. وسّع في مشروعك التالي بعد إتقان الحلقة صغيرة.",
            en: "Narrow scope, one question, fair experiment, and honest writing teach the whole research loop. Expand in your next project after mastering the loop in miniature.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: هل مشروعك الختامي بحث صغير حقيقي؟",
          en: "Decision: is your capstone real mini research?",
        },
        headers: {
          ar: ["بند سلّم", "دليل إنجاز", "علامة نقص"],
          en: ["Rubric item", "Completion evidence", "Missing sign"],
        },
        rows: [
          {
            cellsAr: [
              "سؤال وأدبيات وفجوة 15",
              "خريطة محاور وجدول مقارنة وفجوة مبررة",
              "موضوع عام بلا فجوة موثقة",
            ],
            cellsEn: [
              "Question, literature, gap 15",
              "Theme map, comparison table, justified gap",
              "General topic without documented gap",
            ],
          },
          {
            cellsAr: [
              "فرضية وبيانات وأخلاقيات 15",
              "معايير معلنة وبطاقة بيانات وفحص أخلاقي",
              "فرضية فضفاضة وبيانات مجهولة الأساس",
            ],
            cellsEn: [
              "Hypothesis, data, ethics 15",
              "Declared criteria, datasheet, ethics check",
              "Loose hypothesis, data of unknown basis",
            ],
          },
          {
            cellsAr: [
              "عدالة واستئصال 20",
              "خط أساس قوي مضبوط واستئصال كل مكوّن",
              "دمية قش وادعاء مساهمة بلا اختبار",
            ],
            cellsEn: [
              "Fairness and ablation 20",
              "Strong tuned baseline, every component ablated",
              "Strawman and untested contribution claims",
            ],
          },
          {
            cellsAr: [
              "مقاييس وإحصاء 20",
              "شرائح وبذور وفترات ثقة وحجم أثر",
              "رقم عارٍ من تشغيل واحد منتقى",
            ],
            cellsEn: [
              "Metrics and statistics 20",
              "Slices, seeds, intervals, effect size",
              "Naked number from one selected run",
            ],
          },
          {
            cellsAr: [
              "كتابة وإفصاح 20",
              "ورقة صغيرة وملصق وحدود وإفصاح صريح",
              "ادعاء واسع بلا حدود ولا إفصاح",
            ],
            cellsEn: [
              "Writing and disclosure 20",
              "Mini-paper, poster, limits, explicit disclosure",
              "Broad claim without limits or disclosure",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق ملحمي لا ينجز بمواردك",
          en: "Mistake: an epic scope unfinishable with your resources",
        },
        body: {
          ar: "سؤال واحد ضيق منجز بعدالة يعلم الحلقة كاملة. وسّع بعد إتقان الصغير لا قبله.",
          en: "One narrow question completed fairly teaches the whole loop. Expand after mastering the miniature, not before.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميل نتيجة أو انتقاء أفضل بذرة للتقييم",
          en: "Mistake: beautifying results or selecting the best seed for assessment",
        },
        body: {
          ar: "سلّم يكافئ عدالة وصدقًا لا اتجاه نتيجة. اعرض كل بذور ونتائج وفشل بنطاقه.",
          en: "The rubric rewards fairness and honesty, not result direction. Show all seeds, results, and failure with scope.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع بلا كتابة وملصق ومراجعة ذاتية",
          en: "Mistake: a project without writing, poster, and self-review",
        },
        body: {
          ar: "بحث لا يكتب ويعرض وينقد لا يكتمل. ورقة صغيرة وملصق ونقد محكم ذاتي أجزاء إنجاز لا زخارف.",
          en: "Research not written, presented, and critiqued is incomplete. Mini-paper, poster, and reviewer self-critique are completion parts, not decorations.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تنفيذ مشروعك الختامي كاملًا",
          en: "Exercise: execute your complete capstone project",
        },
        prompt: {
          ar: "نفّذ مشروعك بمراحله الأربع: سؤال وأدبيات وفجوة وفرضية ومعايير، بيانات وفحص أخلاقي وخطوط أساس، تجربة واستئصال وبذور وإحصاء وشرائح، كتابة ورقة صغيرة وملصق ومراجعة ذاتية وإصدار قابل لإعادة إنتاج. وثّق كل مرحلة بسجل ودفتر وأدلة سلّم.",
          en: "Execute your project in four stages: question, literature, gap, hypothesis, criteria; data, ethics check, baselines; experiment, ablation, seeds, statistics, slices; mini-paper writing, poster, self-review, reproducible release. Document every stage with log, notebook, and rubric evidence.",
        },
        requirements: {
          ar: [
            "منتجات مراحل أربع مكتوبة وموثقة الأدلة.",
            "تجربة عادلة وكتابة صادقة مهما اتجاه النتيجة.",
          ],
          en: [
            "Four stage products written with documented evidence.",
            "Fair experiment and honest writing whatever the result direction.",
          ],
        },
        hint: {
          ar: "نطاق ضيق منجز بعدالة هدفك؛ وسّع لاحقًا.",
          en: "Narrow scope completed fairly is your goal; expand later.",
        },
        solution: {
          language: "markdown",
          code: "# مشروع ختامي\nمرحلة1 سؤال/أدبيات/فرضية | مرحلة2 بيانات/أخلاقيات/أساس\nمرحلة3 تجربة/استئصال/إحصاء | مرحلة4 كتابة/ملصق/مراجعة/إصدار\n",
          explanation: {
            ar: "تنفيذ مرحلي موثق يحول كورسًا كاملًا إلى بحث صغير حقيقي.",
            en: "Documented staged execution turns a whole course into real mini research.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم سلّم مئة نقطة وخطة تالية",
          en: "Exercise: 100-point rubric assessment and next plan",
        },
        prompt: {
          ar: "قيّم مشروعك بسلّم مئة نقطة بندًا بندًا بأدلة محددة لا انطباعات، واكتب دروسك الثلاثة الأهم، ونقدًا ذاتيًا قاسيًا، وخطة خطوة تالية: ورشة أو سؤال أعمق أو شراكة، بمواعيد وأهداف قابلة للقياس.",
          en: "Assess your project by the 100-point rubric item by item with specific evidence, not impressions, and write your three most important lessons, harsh self-critique, and a next-step plan: workshop, deeper question, or partnership, with dates and measurable goals.",
        },
        requirements: {
          ar: [
            "تقييم بأدلة لكل بند ومجموع صادق.",
            "دروس ونقد وخطة تالية بمواعيد وأهداف.",
          ],
          en: [
            "Evidence-based assessment per item and honest total.",
            "Lessons, critique, and next plan with dates and goals.",
          ],
        },
        hint: {
          ar: "85 فأكثر بحث صغير حقيقي؛ دونها خطة إصلاح محددة لا يأس.",
          en: "85+ is real mini research; below it a specific fix plan, not despair.",
        },
        solution: {
          language: "markdown",
          code: "# سلّم مئة نقطة: سؤال15 فرضية15 عدالة20 إحصاء20 سجل10 كتابة15 تفسير5\nمجموعي بأدلة: .. | دروسي: .. | خطوتي التالية بموعد: ..\n",
          explanation: {
            ar: "تقييم أمين وخطة تالية بوابة مشروعك إلى مسار باحث مستقل.",
            en: "Honest assessment and a next plan are your project's gate to an independent researcher path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي بحث صغير كامل من سؤال وأدبيات إلى كتابة وملصق.",
      "نطاق ضيق منجز بعدالة وصدق يعلم حلقة البحث كاملة.",
      "سلّم مئة نقطة يكافئ عدالة اختبار وصدق تفسير لا اتجاه نتيجة.",
      "سجل وإعادة إنتاج وأخلاقيات وإفصاح أجزاء إنجاز لا زخارف.",
      "خطوة تالية مكتوبة وعادة قراءة ومجتمع هي تخرجك الحقيقي.",
    ],
    takeawaysEn: [
      "Capstone is complete mini research from question and literature to writing and poster.",
      "Narrow scope completed fairly and honestly teaches the whole research loop.",
      "The 100-point rubric rewards test fairness and honest interpretation, not result direction.",
      "Log, reproducibility, ethics, and disclosure are completion parts, not decorations.",
      "A written next step and reading and community habit are your real graduation.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone Project)",
        definition: {
          ar: "بحث صغير كامل يجمع مهارات كورس في منتج حقيقي واحد.",
          en: "Complete mini research gathering course skills into one real product.",
        },
      },
      {
        term: "سلّم التقييم (Rubric)",
        definition: {
          ar: "بنود ونقاط معلنة تقيم عملًا بمعايير واضحة وأدلة.",
          en: "Declared items and points assessing work by clear criteria and evidence.",
        },
      },
      {
        term: "الورقة الصغيرة (Mini-Paper)",
        definition: {
          ar: "كتابة بحثية قصيرة بحجة كاملة من سؤال إلى حدود.",
          en: "Short research writing with a complete argument from question to limits.",
        },
      },
      {
        term: "النطاق الضيق (Narrow Scope)",
        definition: {
          ar: "تحديد سؤال وبيانات وطريقة بحجم ينجز بموارد متاحة.",
          en: "Bounding question, data, and method to a size finishable with available resources.",
        },
      },
      {
        term: "خطة خطوة تالية (Next-Step Plan)",
        definition: {
          ar: "مواعيد وأهداف مقاسة لورشة أو سؤال أو شراكة بعد مشروع.",
          en: "Dates and measured goals for a workshop, question, or partnership after a project.",
        },
      },
      {
        term: "باحث مستقل (Independent Researcher)",
        definition: {
          ar: "من يدير حلقة بحث كاملة بنزاهة ويضيف معرفة لمجتمعه.",
          en: "One who runs a complete research loop with integrity, adding knowledge to their community.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# سلّم مشروع ختامي بمئة نقطة\nrubric = {"سؤال وأدبيات": 15, "فرضية وبيانات": 15, "عدالة واستئصال": 20,\n          "مقاييس وإحصاء": 20, "سجل وإعادة إنتاج": 10, "كتابة وملصق": 15, "تفسير وإفصاح": 5}\nprint("total:", sum(rubric.values()))\nprint("reward: عدالة وصدق، لا اتجاه نتيجة")',
    quiz: [
      {
        questionAr:
          "فرضية مشروعك الختامي دُحضت بتجربة عادلة موثقة. تقييم مشروعك؟",
        questionEn:
          "Your capstone hypothesis was refuted by a documented fair experiment. Project assessment?",
        optionsAr: [
          "بحث صغير حقيقي؛ السلّم يكافئ عدالة وصدقًا لا اتجاه نتيجة",
          "فشل كامل صفر، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "أعد حتى تنجح الفرضية، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "جمّل الأرقام قبل التقييم، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Real mini research; rubric rewards fairness and honesty, not result direction",
          "Complete failure, zero, without any further checking or fair comparison",
          "Repeat until hypothesis succeeds, because the number alone always suffices for judgment",
          "Beautify numbers before assessment, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr: "نتيجة سلبية موثقة بنطاقها معرفة وإنجاز بحثي حقيقي.",
        explanationEn:
          "A documented negative result with scope is knowledge and real research achievement.",
      },
      {
        questionAr: "نطاق مشروع ختامي أنسب لمواردك ووقتك؟",
        questionEn: "Best capstone scope for your resources and time?",
        optionsAr: [
          "ملحمة واسعة بثلاثة أسئلة، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "سؤال واحد ضيق مهم ينجز بعدالة وصدق وكتابة كاملة",
          "موضوع بلا بيانات ولا مقياس، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "نسخ مشروع غيرك كاملًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Broad epic with three questions, without any further checking or fair comparison",
          "One narrow important question completed fairly, honestly, with full writing",
          "Topic without data or metric, because the number alone always suffices for judgment",
          "Copying someone else's whole project, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "صغير منجز يعلم الحلقة كاملة؛ التوسع لمشروع تالٍ.",
        explanationEn:
          "A completed miniature teaches the whole loop; expansion is for the next project.",
      },
      {
        questionAr:
          "مشروع بأرقام قوية بلا سجل ولا إعادة إنتاج ولا فحص أخلاقي. حكمه؟",
        questionEn:
          "A project with strong numbers but no log, reproducibility, or ethics check. Judgment?",
        optionsAr: [
          "مكتمل بامتياز، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "الأرقام تكفي دائمًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "ناقص جوهريًا؛ توثيق وأخلاقيات أجزاء إنجاز لا زخارف",
          "أضف ملصقًا ملونًا فقط، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Complete with excellence, without any further checking or fair comparison",
          "Numbers always suffice, because the number alone always suffices for judgment",
          "Substantively incomplete; documentation and ethics are completion parts, not decorations",
          "Only add a colorful poster, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "بحث لا يفحص ويعاد إنتاجه ويحمي ناسه لم يكتمل علميًا.",
        explanationEn:
          "Research that cannot be checked and reproduced and does not protect its people is scientifically incomplete.",
      },
      {
        questionAr: "بعد مشروع ختامي ناجح بسلّم 88، خطوتك الحقيقية التالية؟",
        questionEn:
          "After a successful capstone scoring 88, your real next step?",
        optionsAr: [
          "توقف؛ انتهى البحث، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "حذف سجل المشروع، دون توثيق أو تحقق مستقل من النتيجة",
          "ادعاء خبرة كاملة بالمجال، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "خطة مكتوبة: ورشة أو سؤال أعمق وقراءة أسبوعية ومجتمع مساهم",
        ],
        optionsEn: [
          "Stop; research is finished, without any further checking or fair comparison",
          "Delete the project log, without documentation or independent verification",
          "Claim complete field expertise, because the number alone always suffices for judgment",
          "Written plan: workshop or deeper question, weekly reading, contributing community",
        ],
        answer: 3,
        explanationAr:
          "عادة بحث ومجتمع وسؤال تالٍ هي التخرج الحقيقي لمسار باحث.",
        explanationEn:
          "Research habit, community, and a next question are the real graduation to a researcher path.",
      },
    ],
  },
];
