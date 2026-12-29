import type { CourseLesson } from "@/data/course-types";

export const agileUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "estimation-relative-sizing",
    titleAr: "التقدير والحجم النسبي (Estimation and Relative Sizing)",
    titleEn: "Estimation and Relative Sizing",
    summaryAr:
      "التقدير تنبؤ تحت عدم يقين لا التزام تعاقدي: نقاط قصة، مقاسات نسبية، بوكر تخطيط، وعد عناصر، وتقدير بلا تقدير عندما يكفي التدفق.",
    summaryEn:
      "Estimation is forecasting under uncertainty, not contractual commitment: story points, relative sizing, planning poker, item counting, and no-estimates when flow suffices.",
    duration: "90 دقيقة",
    source: "https://www.mountaingoatsoftware.com/agile/planning-poker",
    prerequisitesAr: [
      "الدرس السابق: ممارسات XP والجودة الهندسية (XP Engineering Practices and Quality).",
      "قصص صغيرة وسرعة فريق تاريخية إن وجدت.",
    ],
    prerequisitesEn: [
      "Previous lesson: XP Engineering Practices and Quality.",
      "Small stories and historical team velocity if available.",
    ],
    objectivesAr: [
      "شرح نقاط القصة (Story Points) قبل الالتزام بنطاق أو تاريخ.",
      "تطبيق بوكر التخطيط (Planning Poker) باستخدام دليل قابل للفحص.",
      "تحليل قصة مرجعية (Reference Story) مع موازنة القيمة والمخاطر.",
      "تصميم مخروط عدم اليقين (Cone of Uncertainty) في سياق منتج حقيقي.",
      "تقييم عد العناصر (Item Counting) عند اتخاذ قرار فريق.",
    ],
    objectivesEn: [
      "Explain story points before committing scope or date.",
      "Apply planning poker using inspectable evidence.",
      "Analyze reference story balancing value and risk.",
      "Design cone of uncertainty in a real product context.",
      "Evaluate item counting when making a team decision.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: وحدة نسبية لحجم العمل وتعقيده ومخاطره داخل فريق واحد، لا ساعات متنكرة. مثال عملي: 5 points. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "في العمل اليومي يظهر ذلك عندما تقدير متزامن يكشف اختلاف الفهم ويناقش الأطراف المتطرفة قبل الاتفاق. مثال عملي: reveal together. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: مثال متفق عليه لحجم معروف يقارن به الفريق القصص الجديدة باتساق. مثال عملي: login = 3. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: التقدير المبكر واسع الخطأ ويضيق مع التعلم والتنفيذ الفعلي. مثال عملي: early range wide. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Relative unit of work size, complexity, and risk within one team, not disguised hours. Practical example: 5 points. The real test is its effect on a decision or outcome, not activity around it.",
      "In daily work this appears when Simultaneous estimation revealing understanding differences and discussing extremes before agreement. Practical example: reveal together. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "The professional decision here rests on observable evidence, not taste: Agreed example of known size against which team compares new stories consistently. Practical example: login = 3. Its value appears when waiting, risk, or rework visibly falls.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Early estimates have wide error and narrow with learning and actual delivery. Practical example: early range wide. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
    ],
    sections: [
      {
        title: {
          ar: "لماذا نقدّر أصلًا (Why Estimate at All)",
          en: "Why Estimate at All",
        },
        paragraphs: {
          ar: [
            "وحدة نسبية لحجم العمل وتعقيده ومخاطره داخل فريق واحد، لا ساعات متنكرة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: 5 points.",
            "تقدير متزامن يكشف اختلاف الفهم ويناقش الأطراف المتطرفة قبل الاتفاق. حوّل بوكر التخطيط (Planning Poker) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: reveal together.",
          ],
          en: [
            "Relative unit of work size, complexity, and risk within one team, not disguised hours. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: 5 points.",
            "Simultaneous estimation revealing understanding differences and discussing extremes before agreement. Turn planning poker into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: reveal together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Relative sizing conversation starter\nstories = {'password reset':3,'social login':5,'billing export':8}\nfor name, points in stories.items(): print(name, points, 'points')\nprint('total relative size:', sum(stories.values()))",
          explanation: {
            ar: "أحجام نسبية للمقارنة والتنبؤ الداخلي.",
            en: "Relative sizes for comparison and internal forecasting.",
          },
          expectedOutput: "password reset 3 points\nsocial login 5 points\nbilling export 8 points\ntotal relative size: 16",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: أي تقدير يناسب القرار؟ (Which Estimate Fits the Decision?)",
            en: "Decision guide: Which Estimate Fits the Decision?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "قرار ترتيب قريب",
                "حجم نسبي سريع",
                "الدقة العالية لا تغير القرار",
              ],
              cellsEn: [
                "Near ordering decision",
                "Quick relative size",
                "High precision would not change decision",
              ],
            },
            {
              cellsAr: [
                "عقد بسعر ثابت",
                "نطاق وافتراضات ومخاطر صريحة",
                "التقدير وحده لا يحمل العقد",
              ],
              cellsEn: [
                "Fixed-price contract",
                "Explicit scope, assumptions, risks",
                "Estimate alone cannot carry contract",
              ],
            },
            {
              cellsAr: ["عناصر متشابهة صغيرة", "عد وإنتاجية", "أرخص وأصدق"],
              cellsEn: [
                "Small similar items",
                "Count and throughput",
                "Cheaper and honester",
              ],
            },
            {
              cellsAr: [
                "اختلاف تقدير كبير",
                "ناقش الفهم والمخاطر",
                "الاختلاف معلومة",
              ],
              cellsEn: [
                "Large estimation disagreement",
                "Discuss understanding and risks",
                "Disagreement is information",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: نقطة تساوي ساعة (Mistake: Point Equals Hour)",
            en: "Mistake: Point Equals Hour",
          },
          body: {
            ar: "تحويل النقاط لساعات يدمر النسبية ويصنع وعودًا زائفة.",
            en: "Converting points to hours destroys relativity and creates false promises.",
          },
        },
      },
      {
        title: {
          ar: "حجم نسبي وحوار (Relative Size and Conversation)",
          en: "Relative Size and Conversation",
        },
        paragraphs: {
          ar: [
            "مثال متفق عليه لحجم معروف يقارن به الفريق القصص الجديدة باتساق. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: login = 3.",
            "التقدير المبكر واسع الخطأ ويضيق مع التعلم والتنفيذ الفعلي. حوّل مخروط عدم اليقين (Cone of Uncertainty) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: early range wide.",
          ],
          en: [
            "Agreed example of known size against which team compares new stories consistently. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: login = 3.",
            "Early estimates have wide error and narrow with learning and actual delivery. Turn cone of uncertainty into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: early range wide.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Estimation Record\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Reference Story: \n- Cone of Uncertainty: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Estimation Record",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: مدير يقدّر للفريق (Mistake: Manager Estimates for Team)",
            en: "Mistake: Manager Estimates for Team",
          },
          body: {
            ar: "من سينفذ يملك معرفة التعقيد والمخاطر.",
            en: "Builders hold complexity and risk knowledge.",
          },
        },
      },
      {
        title: {
          ar: "بدائل وحدود (Alternatives and Limits)",
          en: "Alternatives and Limits",
        },
        paragraphs: {
          ar: [
            "إذا كانت العناصر صغيرة متشابهة، عدّها وإنتاجيتها قد يكفيان للتنبؤ دون نقاط. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: throughput forecast.",
            "تقسيم صغير متسق وتدفق مقاس يقلل كلفة التقدير عندما لا يغير القرار. حوّل تقدير بلا تقدير (No Estimates) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: small slices + flow.",
          ],
          en: [
            "If items are small and similar, counting them and throughput may suffice to forecast without points. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: throughput forecast.",
            "Consistently small slices and measured flow reduce estimation cost when it would not change decision. Turn no estimates into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: small slices + flow.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Story Points', 'Planning Poker', 'Reference Story', 'Cone of Uncertainty', 'Item Counting', 'No Estimates']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Story Points - attach evidence\n[ ] Planning Poker - attach evidence\n[ ] Reference Story - attach evidence\n[ ] Cone of Uncertainty - attach evidence\n[ ] Item Counting - attach evidence\n[ ] No Estimates - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: دقة عشرية مبكرة (Mistake: Early Decimal Precision)",
            en: "Mistake: Early Decimal Precision",
          },
          body: {
            ar: "الدقة الشكلية تخفي عدم يقين حقيقيًا.",
            en: "Formal precision hides real uncertainty.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقطة تساوي ساعة (Mistake: Point Equals Hour)",
          en: "Mistake: Point Equals Hour",
        },
        body: {
          ar: "تحويل النقاط لساعات يدمر النسبية ويصنع وعودًا زائفة.",
          en: "Converting points to hours destroys relativity and creates false promises.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مدير يقدّر للفريق (Mistake: Manager Estimates for Team)",
          en: "Mistake: Manager Estimates for Team",
        },
        body: {
          ar: "من سينفذ يملك معرفة التعقيد والمخاطر.",
          en: "Builders hold complexity and risk knowledge.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: دقة عشرية مبكرة (Mistake: Early Decimal Precision)",
          en: "Mistake: Early Decimal Precision",
        },
        body: {
          ar: "الدقة الشكلية تخفي عدم يقين حقيقيًا.",
          en: "Formal precision hides real uncertainty.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بوكر تخطيط (Exercise: Planning Poker)",
          en: "Exercise: Planning Poker",
        },
        prompt: {
          ar: "قدّر خمس قصص بقصة مرجعية وسجل أسباب الاختلاف.",
          en: "Estimate five stories against a reference and record disagreement reasons.",
        },
        requirements: {
          ar: ["كشف متزامن.", "نقاش الأطراف."],
          en: ["Simultaneous reveal.", "Discuss extremes."],
        },
        hint: {
          ar: "قارن لا تحسب ساعات.",
          en: "Compare, do not calculate hours.",
        },
        solution: {
          language: "markdown",
          code: "# Poker\nReference: password reset = 3\nStory: social login = ?\nReveal -> discuss 2 vs 8 -> agree 5",
          explanation: {
            ar: "الحوار أهم من الرقم.",
            en: "Conversation matters more than number.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنبؤ بالعد (Exercise: Count Forecast)",
          en: "Exercise: Count Forecast",
        },
        prompt: {
          ar: "بإنتاجية أسبوعية تاريخية تنبأ بإنهاء 40 عنصرًا بمدى.",
          en: "With historical weekly throughput forecast 40 items as range.",
        },
        requirements: {
          ar: ["نسب مئوية لا متوسط فقط.", "عناصر صغيرة متسقة."],
          en: ["Percentiles not only average.", "Consistently small items."],
        },
        hint: {
          ar: "استخدم بيانات فعلية.",
          en: "Use actual data.",
        },
        solution: {
          language: "python",
          code: "throughput=[6,8,7,9,7]; items=40\nfor label,t in [('slow',min(throughput)),('typical',7),('fast',max(throughput))]:\n    print(label, round(items/t,1),'weeks')",
          explanation: {
            ar: "العد قد يكفي للتنبؤ.",
            en: "Counting may suffice to forecast.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نقاط القصة (Story Points): وحدة نسبية لحجم العمل وتعقيده ومخاطره داخل فريق واحد، لا ساعات متنكرة.",
      "بوكر التخطيط (Planning Poker): تقدير متزامن يكشف اختلاف الفهم ويناقش الأطراف المتطرفة قبل الاتفاق.",
      "قصة مرجعية (Reference Story): مثال متفق عليه لحجم معروف يقارن به الفريق القصص الجديدة باتساق.",
      "مخروط عدم اليقين (Cone of Uncertainty): التقدير المبكر واسع الخطأ ويضيق مع التعلم والتنفيذ الفعلي.",
      "عد العناصر (Item Counting): إذا كانت العناصر صغيرة متشابهة، عدّها وإنتاجيتها قد يكفيان للتنبؤ دون نقاط.",
    ],
    takeawaysEn: [
      "Story Points: Relative unit of work size, complexity, and risk within one team, not disguised hours.",
      "Planning Poker: Simultaneous estimation revealing understanding differences and discussing extremes before agreement.",
      "Reference Story: Agreed example of known size against which team compares new stories consistently.",
      "Cone of Uncertainty: Early estimates have wide error and narrow with learning and actual delivery.",
      "Item Counting: If items are small and similar, counting them and throughput may suffice to forecast without points.",
    ],
    glossary: [
      {
        term: "نقاط القصة (Story Points)",
        definition: {
          ar: "وحدة نسبية لحجم العمل وتعقيده ومخاطره داخل فريق واحد، لا ساعات متنكرة.",
          en: "Relative unit of work size, complexity, and risk within one team, not disguised hours.",
        },
      },
      {
        term: "بوكر التخطيط (Planning Poker)",
        definition: {
          ar: "تقدير متزامن يكشف اختلاف الفهم ويناقش الأطراف المتطرفة قبل الاتفاق.",
          en: "Simultaneous estimation revealing understanding differences and discussing extremes before agreement.",
        },
      },
      {
        term: "قصة مرجعية (Reference Story)",
        definition: {
          ar: "مثال متفق عليه لحجم معروف يقارن به الفريق القصص الجديدة باتساق.",
          en: "Agreed example of known size against which team compares new stories consistently.",
        },
      },
      {
        term: "مخروط عدم اليقين (Cone of Uncertainty)",
        definition: {
          ar: "التقدير المبكر واسع الخطأ ويضيق مع التعلم والتنفيذ الفعلي.",
          en: "Early estimates have wide error and narrow with learning and actual delivery.",
        },
      },
      {
        term: "عد العناصر (Item Counting)",
        definition: {
          ar: "إذا كانت العناصر صغيرة متشابهة، عدّها وإنتاجيتها قد يكفيان للتنبؤ دون نقاط.",
          en: "If items are small and similar, counting them and throughput may suffice to forecast without points.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Relative sizing conversation starter\nstories = {'password reset':3,'social login':5,'billing export':8}\nfor name, points in stories.items(): print(name, points, 'points')\nprint('total relative size:', sum(stories.values()))",
    quiz: [
      {
        questionAr: "تقديران 2 و13 لقصة واحدة. القيمة؟",
        questionEn: "Estimates 2 and 13 for one story. Value?",
        optionsAr: [
          "اختلاف فهم أو خطر يحتاج نقاشًا",
          "خذ المتوسط فورًا",
          "الأصغر صح دائمًا",
          "الأكبر يعاقب",
        ],
        optionsEn: [
          "Understanding or risk difference needing discussion",
          "Average immediately",
          "Smaller always right",
          "Larger punished",
        ],
        answer: 0,
        explanationAr: "الاختلاف يكشف افتراضات.",
        explanationEn: "Disagreement reveals assumptions.",
      },
      {
        questionAr: "نقطة قصة تعني؟",
        questionEn: "Story point means?",
        optionsAr: [
          "ساعة عمل",
          "حجم نسبي داخل الفريق",
          "يوم عالمي",
          "راتب مطور",
        ],
        optionsEn: [
          "Work hour",
          "Relative size within team",
          "Universal day",
          "Developer salary",
        ],
        answer: 1,
        explanationAr: "وحدة محلية نسبية.",
        explanationEn: "Local relative unit.",
      },
      {
        questionAr: "عناصر دعم صغيرة متشابهة. تنبؤ أرخص؟",
        questionEn: "Small similar support items. Cheaper forecast?",
        optionsAr: [
          "بوكر لكل عنصر",
          "ساعات عشرية",
          "عد عناصر وإنتاجية تاريخية",
          "لا تنبؤ",
        ],
        optionsEn: [
          "Poker per item",
          "Decimal hours",
          "Item count and historical throughput",
          "No forecast",
        ],
        answer: 2,
        explanationAr: "التشابه يجعل العد كافيًا.",
        explanationEn: "Similarity makes counting enough.",
      },
      {
        questionAr: "تقدير مبكر جدًا يجب أن يكون؟",
        questionEn: "Very early estimate should be?",
        optionsAr: [
          "رقمًا دقيقًا واحدًا",
          "وعدًا تعاقديًا",
          "سرًا",
          "مدى واسعًا يضيق بالتعلم",
        ],
        optionsEn: [
          "One exact number",
          "Contractual promise",
          "Secret",
          "Wide range narrowing with learning",
        ],
        answer: 3,
        explanationAr: "مخروط عدم اليقين واسع مبكرًا.",
        explanationEn: "Cone of uncertainty is wide early.",
      },
    ],
  },
  {
    slug: "release-planning-monte-carlo",
    titleAr:
      "تخطيط الإصدار ومحاكاة مونت كارلو (Release Planning and Monte Carlo Forecasting)",
    titleEn: "Release Planning and Monte Carlo Forecasting",
    summaryAr:
      "نخطط إصدارات بمدى احتمالي ومحاكاة مونت كارلو من إنتاجية حقيقية، ونربط التاريخ بالنطاق والجودة والمخاطر بدل وعد واحد هش.",
    summaryEn:
      "Plan releases with probabilistic ranges and Monte Carlo simulation from real throughput, linking date, scope, quality, and risk instead of one fragile promise.",
    duration: "95 دقيقة",
    source: "https://www.scrum.org/resources/blog/monte-carlo-forecasting",
    prerequisitesAr: [
      "الدرس السابق: التقدير والحجم النسبي (Estimation and Relative Sizing).",
      "بيانات إنتاجية أو سرعة تاريخية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Estimation and Relative Sizing.",
      "Historical throughput or velocity data.",
    ],
    objectivesAr: [
      "شرح تخطيط الإصدار (Release Planning) باستخدام دليل قابل للفحص.",
      "تطبيق محاكاة مونت كارلو (Monte Carlo Simulation) مع موازنة القيمة والمخاطر.",
      "تحليل نطاق مرن (Flexible Scope) في سياق منتج حقيقي.",
      "تصميم علم الميزة (Feature Flag) عند اتخاذ قرار فريق.",
      "تقييم إطلاق تدريجي (Progressive Delivery) قبل الالتزام بنطاق أو تاريخ.",
    ],
    objectivesEn: [
      "Explain release planning using inspectable evidence.",
      "Apply monte carlo simulation balancing value and risk.",
      "Analyze flexible scope in a real product context.",
      "Design feature flag when making a team decision.",
      "Evaluate progressive delivery before committing scope or date.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: قرار ما يخرج ومتى ولمن وبأي مخاطر، يتحدث مع التعلم لا وثيقة ثابتة. مثال عملي: release train. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "في العمل اليومي يظهر ذلك عندما تشغيل آلاف سيناريوهات بسحب إنتاجية تاريخية عشوائيًا لتقدير احتمال تاريخ أو نطاق. مثال عملي: 85% by 12 June. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: ترتيب عناصر بحيث يمكن قطع الذيل دون كسر قيمة الإصدار الأساسية. مثال عملي: must/should/could. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: مفتاح يفصل النشر عن الإطلاق، يسمح بتجربة محدودة وإيقاف سريع. مثال عملي: flag: new_checkout. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Deciding what ships, when, to whom, and with what risk, updated with learning not fixed document. Practical example: release train. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "In daily work this appears when Running thousands of scenarios sampling historical throughput to estimate date or scope probability. Practical example: 85% by 12 June. Its value appears when waiting, risk, or rework visibly falls.",
      "The professional decision here rests on observable evidence, not taste: Ordering items so tail can be cut without breaking core release value. Practical example: must/should/could. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Switch separating deployment from release, allowing limited trial and fast disable. Practical example: flag: new_checkout. The real test is its effect on a decision or outcome, not activity around it.",
    ],
    sections: [
      {
        title: {
          ar: "مثلث التاريخ والنطاق والجودة (Date Scope Quality Triangle)",
          en: "Date Scope Quality Triangle",
        },
        paragraphs: {
          ar: [
            "قرار ما يخرج ومتى ولمن وبأي مخاطر، يتحدث مع التعلم لا وثيقة ثابتة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: release train.",
            "تشغيل آلاف سيناريوهات بسحب إنتاجية تاريخية عشوائيًا لتقدير احتمال تاريخ أو نطاق. حوّل محاكاة مونت كارلو (Monte Carlo Simulation) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: 85% by 12 June.",
          ],
          en: [
            "Deciding what ships, when, to whom, and with what risk, updated with learning not fixed document. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: release train.",
            "Running thousands of scenarios sampling historical throughput to estimate date or scope probability. Turn monte carlo simulation into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: 85% by 12 June.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Monte Carlo forecast from weekly throughput\nimport random, statistics\nrandom.seed(7)\nhistory = [6, 8, 7, 9, 7, 5]\nweeks = []\nfor _ in range(2000):\n    done = count = 0\n    while done < 60:\n        done += random.choice(history); count += 1\n    weeks.append(count)\nprint('median weeks:', statistics.median(weeks))\nprint('85th percentile:', sorted(weeks)[1700])",
          explanation: {
            ar: "محاكاة بسيطة لتنبؤ احتمالي قابل للتكرار.",
            en: "Simple repeatable probabilistic forecast simulation.",
          },
          expectedOutput: "median weeks: 9.0\n85th percentile: 10",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: ماذا نعد به؟ (What Do We Promise?)",
            en: "Decision guide: What Do We Promise?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "تاريخ سوق ثابت",
                "نطاق مرتب وقابل للقطع",
                "احمِ الأساس واقطع الذيل",
              ],
              cellsEn: [
                "Fixed market date",
                "Ordered cuttable scope",
                "Protect core, cut tail",
              ],
            },
            {
              cellsAr: [
                "نطاق تنظيمي ثابت",
                "تاريخ بمدى وسعة إضافية مبكرة",
                "لا تضغط الجودة أخيرًا",
              ],
              cellsEn: [
                "Fixed regulatory scope",
                "Range date and early extra capacity",
                "Do not squeeze quality last",
              ],
            },
            {
              cellsAr: [
                "ميزة خطيرة",
                "علم وإطلاق تدريجي وتراجع",
                "قلل نصف قطر الانفجار",
              ],
              cellsEn: [
                "Risky feature",
                "Flag, progressive rollout, rollback",
                "Reduce blast radius",
              ],
            },
            {
              cellsAr: [
                "بيانات إنتاجية قليلة",
                "مدى واسع وتحديث متكرر",
                "الصدق عن الجهل",
              ],
              cellsEn: [
                "Little throughput data",
                "Wide range, frequent update",
                "Honesty about ignorance",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: تاريخ واحد بلا احتمال (Mistake: Single Date Without Probability)",
            en: "Mistake: Single Date Without Probability",
          },
          body: {
            ar: "التاريخ الواحد يخفي المخاطر ويصنع صدمة.",
            en: "Single date hides risk and creates shock.",
          },
        },
      },
      {
        title: {
          ar: "محاكاة مونت كارلو (Monte Carlo Simulation)",
          en: "Monte Carlo Simulation",
        },
        paragraphs: {
          ar: [
            "ترتيب عناصر بحيث يمكن قطع الذيل دون كسر قيمة الإصدار الأساسية. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: must/should/could.",
            "مفتاح يفصل النشر عن الإطلاق، يسمح بتجربة محدودة وإيقاف سريع. حوّل علم الميزة (Feature Flag) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: flag: new_checkout.",
          ],
          en: [
            "Ordering items so tail can be cut without breaking core release value. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: must/should/could.",
            "Switch separating deployment from release, allowing limited trial and fast disable. Turn feature flag into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: flag: new_checkout.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Release Forecast and Rollout Plan\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Flexible Scope: \n- Feature Flag: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Release Forecast and Rollout Plan",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: نشر يساوي إطلاق (Mistake: Deploy Equals Release)",
            en: "Mistake: Deploy Equals Release",
          },
          body: {
            ar: "فصل النشر عن التعريض يمنح تحكمًا وأمانًا.",
            en: "Separating deployment from exposure gives control and safety.",
          },
        },
      },
      {
        title: {
          ar: "إصدار تدريجي آمن (Safe Incremental Release)",
          en: "Safe Incremental Release",
        },
        paragraphs: {
          ar: [
            "تعريض نسبة صغيرة من المستخدمين ثم التوسع بمراقبة، لتقليل أثر العطل. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: 1% -> 10% -> 100%.",
            "قائمة جودة وأمن ودعم وتراجع واتصال تثبت أن الإطلاق آمن تشغيليًا. حوّل جاهزية الإصدار (Release Readiness) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: rollback tested.",
          ],
          en: [
            "Exposing small user percentage then expanding with monitoring to reduce failure impact. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: 1% -> 10% -> 100%.",
            "Quality, security, support, rollback, and communication checklist proving operationally safe launch. Turn release readiness into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: rollback tested.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Release Planning', 'Monte Carlo Simulation', 'Flexible Scope', 'Feature Flag', 'Progressive Delivery', 'Release Readiness']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Release Planning - attach evidence\n[ ] Monte Carlo Simulation - attach evidence\n[ ] Flexible Scope - attach evidence\n[ ] Feature Flag - attach evidence\n[ ] Progressive Delivery - attach evidence\n[ ] Release Readiness - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: قطع اختبار عند الضغط (Mistake: Cutting Tests Under Pressure)",
            en: "Mistake: Cutting Tests Under Pressure",
          },
          body: {
            ar: "الجودة المقترضة تعود أعطالًا بعد الإطلاق.",
            en: "Borrowed quality returns as post-launch incidents.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تاريخ واحد بلا احتمال (Mistake: Single Date Without Probability)",
          en: "Mistake: Single Date Without Probability",
        },
        body: {
          ar: "التاريخ الواحد يخفي المخاطر ويصنع صدمة.",
          en: "Single date hides risk and creates shock.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر يساوي إطلاق (Mistake: Deploy Equals Release)",
          en: "Mistake: Deploy Equals Release",
        },
        body: {
          ar: "فصل النشر عن التعريض يمنح تحكمًا وأمانًا.",
          en: "Separating deployment from exposure gives control and safety.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: قطع اختبار عند الضغط (Mistake: Cutting Tests Under Pressure)",
          en: "Mistake: Cutting Tests Under Pressure",
        },
        body: {
          ar: "الجودة المقترضة تعود أعطالًا بعد الإطلاق.",
          en: "Borrowed quality returns as post-launch incidents.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مونت كارلو (Exercise: Monte Carlo)",
          en: "Exercise: Monte Carlo",
        },
        prompt: {
          ar: "حاكِ إنهاء 60 عنصرًا بإنتاجية أسبوعية تاريخية واحسب نسبًا.",
          en: "Simulate finishing 60 items with historical weekly throughput and compute percentiles.",
        },
        requirements: {
          ar: ["1000 محاكاة على الأقل.", "نسب 50 و85."],
          en: ["At least 1000 simulations.", "50th and 85th percentiles."],
        },
        hint: {
          ar: "اسحب من التاريخ لا الأمنية.",
          en: "Sample history, not wishes.",
        },
        solution: {
          language: "python",
          code: "import random,statistics\nrandom.seed(1); history=[6,8,7,9,7,5]; results=[]\nfor _ in range(1000):\n    done=weeks=0\n    while done<60:\n        done+=random.choice(history); weeks+=1\n    results.append(weeks)\nprint('median',statistics.median(results),'p85',sorted(results)[850])",
          explanation: {
            ar: "المحاكاة تحول التاريخ لاحتمال.",
            en: "Simulation turns history into probability.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة إطلاق (Exercise: Rollout Plan)",
          en: "Exercise: Rollout Plan",
        },
        prompt: {
          ar: "اكتب خطة إطلاق تدريجي بمعايير توسع وإيقاف وتراجع.",
          en: "Write progressive rollout plan with expand, stop, rollback criteria.",
        },
        requirements: {
          ar: ["نسب مستخدمين ومراقبة.", "مالك قرار إيقاف."],
          en: ["User percentages and monitoring.", "Stop decision owner."],
        },
        hint: {
          ar: "عرّف الخطر قبل الإطلاق.",
          en: "Define risk before launch.",
        },
        solution: {
          language: "markdown",
          code: "# Rollout\n1% internal -> 5% -> 25% -> 100%\nStop if error rate >1% or p95 >800ms\nRollback: flag off in 2 minutes",
          explanation: {
            ar: "الإطلاق الآمن قابل للعكس.",
            en: "Safe launch is reversible.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تخطيط الإصدار (Release Planning): قرار ما يخرج ومتى ولمن وبأي مخاطر، يتحدث مع التعلم لا وثيقة ثابتة.",
      "محاكاة مونت كارلو (Monte Carlo Simulation): تشغيل آلاف سيناريوهات بسحب إنتاجية تاريخية عشوائيًا لتقدير احتمال تاريخ أو نطاق.",
      "نطاق مرن (Flexible Scope): ترتيب عناصر بحيث يمكن قطع الذيل دون كسر قيمة الإصدار الأساسية.",
      "علم الميزة (Feature Flag): مفتاح يفصل النشر عن الإطلاق، يسمح بتجربة محدودة وإيقاف سريع.",
      "إطلاق تدريجي (Progressive Delivery): تعريض نسبة صغيرة من المستخدمين ثم التوسع بمراقبة، لتقليل أثر العطل.",
    ],
    takeawaysEn: [
      "Release Planning: Deciding what ships, when, to whom, and with what risk, updated with learning not fixed document.",
      "Monte Carlo Simulation: Running thousands of scenarios sampling historical throughput to estimate date or scope probability.",
      "Flexible Scope: Ordering items so tail can be cut without breaking core release value.",
      "Feature Flag: Switch separating deployment from release, allowing limited trial and fast disable.",
      "Progressive Delivery: Exposing small user percentage then expanding with monitoring to reduce failure impact.",
    ],
    glossary: [
      {
        term: "تخطيط الإصدار (Release Planning)",
        definition: {
          ar: "قرار ما يخرج ومتى ولمن وبأي مخاطر، يتحدث مع التعلم لا وثيقة ثابتة.",
          en: "Deciding what ships, when, to whom, and with what risk, updated with learning not fixed document.",
        },
      },
      {
        term: "محاكاة مونت كارلو (Monte Carlo Simulation)",
        definition: {
          ar: "تشغيل آلاف سيناريوهات بسحب إنتاجية تاريخية عشوائيًا لتقدير احتمال تاريخ أو نطاق.",
          en: "Running thousands of scenarios sampling historical throughput to estimate date or scope probability.",
        },
      },
      {
        term: "نطاق مرن (Flexible Scope)",
        definition: {
          ar: "ترتيب عناصر بحيث يمكن قطع الذيل دون كسر قيمة الإصدار الأساسية.",
          en: "Ordering items so tail can be cut without breaking core release value.",
        },
      },
      {
        term: "علم الميزة (Feature Flag)",
        definition: {
          ar: "مفتاح يفصل النشر عن الإطلاق، يسمح بتجربة محدودة وإيقاف سريع.",
          en: "Switch separating deployment from release, allowing limited trial and fast disable.",
        },
      },
      {
        term: "إطلاق تدريجي (Progressive Delivery)",
        definition: {
          ar: "تعريض نسبة صغيرة من المستخدمين ثم التوسع بمراقبة، لتقليل أثر العطل.",
          en: "Exposing small user percentage then expanding with monitoring to reduce failure impact.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Monte Carlo forecast from weekly throughput\nimport random, statistics\nrandom.seed(7)\nhistory = [6, 8, 7, 9, 7, 5]\nweeks = []\nfor _ in range(2000):\n    done = count = 0\n    while done < 60:\n        done += random.choice(history); count += 1\n    weeks.append(count)\nprint('median weeks:', statistics.median(weeks))\nprint('85th percentile:', sorted(weeks)[1700])",
    quiz: [
      {
        questionAr: "إدارة تطلب تاريخًا واحدًا مؤكدًا. الأفضل؟",
        questionEn: "Management asks one certain date. Best?",
        optionsAr: [
          "تاريخ متفائل",
          "مدى باحتمالات وخيارات نطاق",
          "تاريخ بعيد سرًا",
          "رفض التنبؤ",
        ],
        optionsEn: [
          "Optimistic date",
          "Range with probabilities and scope options",
          "Secret far date",
          "Refuse forecast",
        ],
        answer: 1,
        explanationAr: "الاحتمال أصدق من اليقين الزائف.",
        explanationEn: "Probability honester than false certainty.",
      },
      {
        questionAr: "ميزة خطيرة جاهزة تقنيًا. إطلاق آمن؟",
        questionEn: "Risky feature technically ready. Safe launch?",
        optionsAr: [
          "كل المستخدمين فورًا",
          "بلا مراقبة",
          "علم ونسبة صغيرة ومراقبة وتراجع",
          "إخفاء الميزة",
        ],
        optionsEn: [
          "All users immediately",
          "No monitoring",
          "Flag, small percentage, monitoring, rollback",
          "Hide feature",
        ],
        answer: 2,
        explanationAr: "قلل أثر الفشل.",
        explanationEn: "Reduce failure impact.",
      },
      {
        questionAr: "تاريخ ثابت ونطاق يزيد. المقايضة؟",
        questionEn: "Fixed date, scope grows. Trade-off?",
        optionsAr: [
          "ضغط جودة سرًا",
          "عمل بلا نوم",
          "تضخيم سرعة",
          "قطع ذيل أو سعة أو قبول خطر صريح",
        ],
        optionsEn: [
          "Secretly squeeze quality",
          "Work without sleep",
          "Inflate velocity",
          "Cut tail, add capacity, or accept explicit risk",
        ],
        answer: 3,
        explanationAr: "المثلث لا يختفي بالتمني.",
        explanationEn: "Triangle does not vanish by wishing.",
      },
      {
        questionAr: "مونت كارلو يحتاج أساسًا؟",
        questionEn: "Monte Carlo fundamentally needs?",
        optionsAr: [
          "بيانات إنتاجية تاريخية ممثلة",
          "رأي مدير",
          "نقاط موحدة عالميًا",
          "خطة مثالية",
        ],
        optionsEn: [
          "Representative historical throughput data",
          "Manager opinion",
          "Universal points",
          "Perfect plan",
        ],
        answer: 0,
        explanationAr: "المحاكاة تسحب من واقع سابق.",
        explanationEn: "Simulation samples past reality.",
      },
    ],
  },
  {
    slug: "risk-dependencies-raid",
    titleAr:
      "المخاطر والاعتماديات وسجل RAID (Risk, Dependencies, and RAID Log)",
    titleEn: "Risk, Dependencies, and RAID Log",
    summaryAr:
      "ندير المخاطر والافتراضات والقضايا والاعتماديات بسجل حي ومالكين وخطط استجابة، ونميز الخطر المستقبلي عن القضية الحالية.",
    summaryEn:
      "Manage risks, assumptions, issues, and dependencies with a living log, owners, and response plans, distinguishing future risk from current issue.",
    duration: "90 دقيقة",
    source: "https://www.pmi.org/learning/library/risk-management-project-7179",
    prerequisitesAr: [
      "الدرس السابق: تخطيط الإصدار ومحاكاة مونت كارلو (Release Planning and Monte Carlo Forecasting).",
      "خطة إصدار واعتماديات معروفة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Release Planning and Monte Carlo Forecasting.",
      "Release plan and known dependencies.",
    ],
    objectivesAr: [
      "شرح الخطر (Risk) مع موازنة القيمة والمخاطر.",
      "تطبيق القضية (Issue) في سياق منتج حقيقي.",
      "تحليل الافتراض (Assumption) عند اتخاذ قرار فريق.",
      "تصميم الاعتمادية (Dependency) قبل الالتزام بنطاق أو تاريخ.",
      "تقييم سجل RAID (RAID Log) باستخدام دليل قابل للفحص.",
    ],
    objectivesEn: [
      "Explain risk balancing value and risk.",
      "Apply issue in a real product context.",
      "Analyze assumption when making a team decision.",
      "Design dependency before committing scope or date.",
      "Evaluate raid log using inspectable evidence.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: حدث مستقبلي غير مؤكد قد يؤثر على هدف، يوصف بسبب وحدث وأثر. مثال عملي: if API delays.... قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "في العمل اليومي يظهر ذلك عندما مشكلة وقعت فعلًا وتحتاج حلًا الآن، لا احتمالًا مستقبليًا. مثال عملي: sandbox down today. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: شيء نعتبره صحيحًا للتخطيط ويجب اختباره أو مراقبته قبل أن يفاجئنا. مثال عملي: users have smartphones. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: حاجة لعمل أو قرار أو مورد خارج سيطرة الفريق المباشرة. مثال عملي: legal approval. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Uncertain future event that may affect objective, described by cause, event, and impact. Practical example: if API delays.... Its value appears when waiting, risk, or rework visibly falls.",
      "In daily work this appears when Problem already occurred needing solution now, not future probability. Practical example: sandbox down today. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "The professional decision here rests on observable evidence, not taste: Something treated as true for planning that must be tested or monitored before surprising us. Practical example: users have smartphones. The real test is its effect on a decision or outcome, not activity around it.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Need for work, decision, or resource outside team direct control. Practical example: legal approval. If team behavior or user experience does not change, the concept has not entered the work yet.",
    ],
    sections: [
      {
        title: {
          ar: "خطر أم قضية أم افتراض (Risk Issue or Assumption)",
          en: "Risk Issue or Assumption",
        },
        paragraphs: {
          ar: [
            "حدث مستقبلي غير مؤكد قد يؤثر على هدف، يوصف بسبب وحدث وأثر. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: if API delays....",
            "مشكلة وقعت فعلًا وتحتاج حلًا الآن، لا احتمالًا مستقبليًا. حوّل القضية (Issue) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: sandbox down today.",
          ],
          en: [
            "Uncertain future event that may affect objective, described by cause, event, and impact. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: if API delays....",
            "Problem already occurred needing solution now, not future probability. Turn issue into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: sandbox down today.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Risk exposure = probability x impact\nrisks = {'api delay': (0.4, 9), 'low adoption': (0.6, 7), 'staff leave': (0.3, 5)}\nfor name, (p, impact) in risks.items():\n    print(name, 'exposure', round(p*impact,1))",
          explanation: {
            ar: "ترتيب أولي للمخاطر لا يغني عن الحكم.",
            en: "Initial risk ranking does not replace judgment.",
          },
          expectedOutput: "api delay exposure 3.6\nlow adoption exposure 4.2\nstaff leave exposure 1.5",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: كيف نستجيب للخطر؟ (How to Respond to Risk?)",
            en: "Decision guide: How to Respond to Risk?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "خطر عالي الأثر والاحتمال",
                "تخفيف مبكر وخطة بديلة",
                "الانتظار يرفع الكلفة",
              ],
              cellsEn: [
                "High impact and probability risk",
                "Early mitigation and fallback",
                "Waiting raises cost",
              ],
            },
            {
              cellsAr: [
                "افتراض غير مختبر",
                "تجربة صغيرة الآن",
                "الافتراض الرخيص اليوم غالٍ غدًا",
              ],
              cellsEn: [
                "Untested assumption",
                "Small test now",
                "Cheap assumption today, expensive tomorrow",
              ],
            },
            {
              cellsAr: [
                "اعتمادية بلا مالك",
                "عيّن مالكًا وموعد حاجة",
                "بلا مالك لا متابعة",
              ],
              cellsEn: [
                "Dependency without owner",
                "Assign owner and need-by date",
                "No owner, no follow-up",
              ],
            },
            {
              cellsAr: [
                "قضية واقعة",
                "حل واحتواء لا تقييم احتمال",
                "الحاضر يحتاج فعلًا",
              ],
              cellsEn: [
                "Occurred issue",
                "Solve and contain, not probability scoring",
                "Present needs action",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: سجل مخاطر للأرشيف (Mistake: Risk Log for Archive)",
            en: "Mistake: Risk Log for Archive",
          },
          body: {
            ar: "السجل الذي لا يغير قرارًا أو موعدًا ديكور.",
            en: "A log changing no decision or date is decoration.",
          },
        },
      },
      {
        title: {
          ar: "تقييم واستجابة (Assess and Respond)",
          en: "Assess and Respond",
        },
        paragraphs: {
          ar: [
            "شيء نعتبره صحيحًا للتخطيط ويجب اختباره أو مراقبته قبل أن يفاجئنا. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: users have smartphones.",
            "حاجة لعمل أو قرار أو مورد خارج سيطرة الفريق المباشرة. حوّل الاعتمادية (Dependency) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: legal approval.",
          ],
          en: [
            "Something treated as true for planning that must be tested or monitored before surprising us. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: users have smartphones.",
            "Need for work, decision, or resource outside team direct control. Turn dependency into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: legal approval.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# RAID Log\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Assumption: \n- Dependency: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# RAID Log",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: خطر بصيغة عامة (Mistake: Vague Risk Wording)",
            en: "Mistake: Vague Risk Wording",
          },
          body: {
            ar: "قد تحدث مشاكل لا تقود لاستجابة؛ حدد سببًا وأثرًا.",
            en: "Problems may happen leads to no response; name cause and impact.",
          },
        },
      },
      {
        title: {
          ar: "اعتماديات بلا مفاجآت (Dependencies Without Surprises)",
          en: "Dependencies Without Surprises",
        },
        paragraphs: {
          ar: [
            "سجل حي للمخاطر والافتراضات والقضايا والاعتماديات بمالك وموعد واستجابة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: RAID reviewed weekly.",
            "تجنب أو تخفيف أو نقل أو قبول خطر، بزناد ومالك وكلفة واضحة. حوّل خطة الاستجابة (Response Plan) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: fallback provider.",
          ],
          en: [
            "Living log of risks, assumptions, issues, dependencies with owner, date, response. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: RAID reviewed weekly.",
            "Avoid, mitigate, transfer, or accept risk, with trigger, owner, and clear cost. Turn response plan into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: fallback provider.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Risk', 'Issue', 'Assumption', 'Dependency', 'RAID Log', 'Response Plan']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Risk - attach evidence\n[ ] Issue - attach evidence\n[ ] Assumption - attach evidence\n[ ] Dependency - attach evidence\n[ ] RAID Log - attach evidence\n[ ] Response Plan - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: قبول صامت (Mistake: Silent Acceptance)",
            en: "Mistake: Silent Acceptance",
          },
          body: {
            ar: "قبول الخطر قرار بمالك وحد تحمل، لا تجاهل.",
            en: "Accepting risk is a decision with owner and tolerance, not ignoring.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجل مخاطر للأرشيف (Mistake: Risk Log for Archive)",
          en: "Mistake: Risk Log for Archive",
        },
        body: {
          ar: "السجل الذي لا يغير قرارًا أو موعدًا ديكور.",
          en: "A log changing no decision or date is decoration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطر بصيغة عامة (Mistake: Vague Risk Wording)",
          en: "Mistake: Vague Risk Wording",
        },
        body: {
          ar: "قد تحدث مشاكل لا تقود لاستجابة؛ حدد سببًا وأثرًا.",
          en: "Problems may happen leads to no response; name cause and impact.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: قبول صامت (Mistake: Silent Acceptance)",
          en: "Mistake: Silent Acceptance",
        },
        body: {
          ar: "قبول الخطر قرار بمالك وحد تحمل، لا تجاهل.",
          en: "Accepting risk is a decision with owner and tolerance, not ignoring.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سجل RAID (Exercise: RAID Log)",
          en: "Exercise: RAID Log",
        },
        prompt: {
          ar: "اكتب عنصرًا من كل نوع RAID بمالك واستجابة وموعد.",
          en: "Write one item of each RAID type with owner, response, date.",
        },
        requirements: {
          ar: ["صياغة سبب حدث أثر للخطر.", "زناد لكل استجابة."],
          en: ["Cause-event-impact risk wording.", "Trigger per response."],
        },
        hint: {
          ar: "ميّز المستقبل عن الحاضر.",
          en: "Separate future from present.",
        },
        solution: {
          language: "markdown",
          code: "| Type | Item | Owner | Response | Date |\n|---|---|---|---|---|\n| Risk | API delay blocks pay | Sara | mock + fallback | Fri |",
          explanation: {
            ar: "السجل الحي يقود فعلًا.",
            en: "Living log drives action.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة اعتماديات (Exercise: Dependency Map)",
          en: "Exercise: Dependency Map",
        },
        prompt: {
          ar: "ارسم اعتماديات إصدار وحدد مسارًا حرجًا وبدائل.",
          en: "Map release dependencies, critical path, alternatives.",
        },
        requirements: {
          ar: ["مالك وموعد حاجة.", "بديل لكل حرجة."],
          en: ["Owner and need-by date.", "Alternative per critical item."],
        },
        hint: {
          ar: "ابحث عن نقطة فشل واحدة.",
          en: "Find single point of failure.",
        },
        solution: {
          language: "python",
          code: "deps={'pay':['api','legal'],'launch':['pay','support']}\nfor item, needs in deps.items(): print(item,'needs',', '.join(needs))",
          explanation: {
            ar: "الخريطة تكشف الانتظار.",
            en: "Map reveals waiting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخطر (Risk): حدث مستقبلي غير مؤكد قد يؤثر على هدف، يوصف بسبب وحدث وأثر.",
      "القضية (Issue): مشكلة وقعت فعلًا وتحتاج حلًا الآن، لا احتمالًا مستقبليًا.",
      "الافتراض (Assumption): شيء نعتبره صحيحًا للتخطيط ويجب اختباره أو مراقبته قبل أن يفاجئنا.",
      "الاعتمادية (Dependency): حاجة لعمل أو قرار أو مورد خارج سيطرة الفريق المباشرة.",
      "سجل RAID (RAID Log): سجل حي للمخاطر والافتراضات والقضايا والاعتماديات بمالك وموعد واستجابة.",
    ],
    takeawaysEn: [
      "Risk: Uncertain future event that may affect objective, described by cause, event, and impact.",
      "Issue: Problem already occurred needing solution now, not future probability.",
      "Assumption: Something treated as true for planning that must be tested or monitored before surprising us.",
      "Dependency: Need for work, decision, or resource outside team direct control.",
      "RAID Log: Living log of risks, assumptions, issues, dependencies with owner, date, response.",
    ],
    glossary: [
      {
        term: "الخطر (Risk)",
        definition: {
          ar: "حدث مستقبلي غير مؤكد قد يؤثر على هدف، يوصف بسبب وحدث وأثر.",
          en: "Uncertain future event that may affect objective, described by cause, event, and impact.",
        },
      },
      {
        term: "القضية (Issue)",
        definition: {
          ar: "مشكلة وقعت فعلًا وتحتاج حلًا الآن، لا احتمالًا مستقبليًا.",
          en: "Problem already occurred needing solution now, not future probability.",
        },
      },
      {
        term: "الافتراض (Assumption)",
        definition: {
          ar: "شيء نعتبره صحيحًا للتخطيط ويجب اختباره أو مراقبته قبل أن يفاجئنا.",
          en: "Something treated as true for planning that must be tested or monitored before surprising us.",
        },
      },
      {
        term: "الاعتمادية (Dependency)",
        definition: {
          ar: "حاجة لعمل أو قرار أو مورد خارج سيطرة الفريق المباشرة.",
          en: "Need for work, decision, or resource outside team direct control.",
        },
      },
      {
        term: "سجل RAID (RAID Log)",
        definition: {
          ar: "سجل حي للمخاطر والافتراضات والقضايا والاعتماديات بمالك وموعد واستجابة.",
          en: "Living log of risks, assumptions, issues, dependencies with owner, date, response.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Risk exposure = probability x impact\nrisks = {'api delay': (0.4, 9), 'low adoption': (0.6, 7), 'staff leave': (0.3, 5)}\nfor name, (p, impact) in risks.items():\n    print(name, 'exposure', round(p*impact,1))",
    quiz: [
      {
        questionAr: "بيئة اختبار سقطت اليوم. تصنيفها؟",
        questionEn: "Test environment fell today. Classification?",
        optionsAr: [
          "خطر مستقبلي",
          "افتراض",
          "قضية حالية تحتاج احتواء وحلًا",
          "اعتمادية فقط",
        ],
        optionsEn: [
          "Future risk",
          "Assumption",
          "Current issue needing containment and solution",
          "Dependency only",
        ],
        answer: 2,
        explanationAr: "الواقع يحتاج فعلًا.",
        explanationEn: "Occurred reality needs action.",
      },
      {
        questionAr: "خطر مكتوب: قد نتأخر. تحسينه؟",
        questionEn: "Risk written: we may be late. Improvement?",
        optionsAr: [
          "إضافة علامة تعجب",
          "حذفه",
          "جعله أطول فقط",
          "سبب وحدث وأثر ومالك واستجابة",
        ],
        optionsEn: [
          "Add exclamation",
          "Delete it",
          "Only make longer",
          "Cause, event, impact, owner, response",
        ],
        answer: 3,
        explanationAr: "الصياغة تقود الاستجابة.",
        explanationEn: "Wording drives response.",
      },
      {
        questionAr: "اعتمادية قانونية بلا موعد. الخطر؟",
        questionEn: "Legal dependency without date. Risk?",
        optionsAr: [
          "انتظار صامت يكسر الإصدار",
          "سرعة أعلى",
          "جودة أعلى",
          "لا خطر",
        ],
        optionsEn: [
          "Silent waiting breaks release",
          "Higher speed",
          "Higher quality",
          "No risk",
        ],
        answer: 0,
        explanationAr: "الموعد والمالك أساسيان.",
        explanationEn: "Date and owner essential.",
      },
      {
        questionAr: "قبول خطر يعني؟",
        questionEn: "Accepting risk means?",
        optionsAr: [
          "تجاهله",
          "قرار صريح بحد تحمل ومراقبة",
          "إخفاؤه",
          "لوم الفريق لاحقًا",
        ],
        optionsEn: [
          "Ignore it",
          "Explicit decision with tolerance and monitoring",
          "Hide it",
          "Blame team later",
        ],
        answer: 1,
        explanationAr: "القبول مسؤولية لا نسيان.",
        explanationEn: "Acceptance is accountability, not forgetting.",
      },
    ],
  },
];
