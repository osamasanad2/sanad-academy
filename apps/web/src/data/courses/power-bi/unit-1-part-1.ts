import type { CourseLesson } from "@/data/course-types";

export const powerBiUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-power-bi-components",
    titleAr:
      "ما Power BI ومكوناته (What Is Power BI and Its Components): من جدول مبيعات صغير إلى قرار",
    titleEn:
      "What Power BI is and its components: from a small sales table to a decision",
    summaryAr:
      "من الصفر بلا خلفية: ما ذكاء الأعمال (Business Intelligence) ولماذا لا يكفي جدول Excel وحده، مكونات Power BI الأربعة (Desktop وService وMobile وGateway)، وبيانات مثال صغيرة من 6 صفوف ترافقك طوال الكورس وتتحقق من كل رقم بيدك، مع صدق كامل عن Windows والتراخيص والبدائل.",
    summaryEn:
      "From zero with no background: what business intelligence is and why a lone spreadsheet is not enough, Power BI's four components (Desktop, Service, Mobile, Gateway), and a tiny 6-row example dataset that accompanies you all course so you can verify every number by hand, with full honesty about Windows, licensing, and alternatives.",
    duration: "70 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview",
    prerequisitesAr: [
      "لا خلفية سابقة مطلوبة؛ يفيد أن تكون رأيت جدولًا إلكترونيًا من قبل.",
      "موضع الكورس: عائلة تحليل وهندسة البيانات، بعد تحليل البيانات وتصورها وقبل ذكاء الأعمال الأوسع.",
    ],
    prerequisitesEn: [
      "No prior background required; having seen a spreadsheet helps.",
      "Placement: data analysis and engineering family, after data analysis and visualization.",
    ],
    objectivesAr: [
      "تعريف ذكاء الأعمال وPower BI بلغة بسيطة وربطهما بقرار عمل.",
      "تمييز المكونات الأربعة: Desktop وService وMobile وGateway ووظيفة كل منها.",
      "قراءة بيانات المثال الستة وحساب إجمالي المبيعات 300 يدويًا.",
      "شرح متطلبات Windows وحساب العمل والتراخيص بصدق قبل أي التزام.",
      "مقارنة Power BI بـTableau وLooker Studio واختيار الأنسب لسيناريو.",
    ],
    objectivesEn: [
      "Define business intelligence and Power BI simply and tie them to a business decision.",
      "Distinguish the four components: Desktop, Service, Mobile, Gateway, and each one's job.",
      "Read the six example rows and compute total sales 300 by hand.",
      "Explain Windows, work-account, and licensing requirements honestly before committing.",
      "Compare Power BI with Tableau and Looker Studio and choose for a scenario.",
    ],
    explanationAr: [
      "ذكاء الأعمال (Business Intelligence - BI) تحويل بيانات خام متناثرة إلى إجابات موثوقة عن أسئلة عمل: كم بعنا؟ أين؟ هل ننمو؟ Power BI منصة Microsoft لذلك: تتصل بالمصادر، تنظف وتشكّل البيانات، تبني نموذجًا (Model) بعلاقات، تحسب مقاييس (Measures) بلغة DAX، وتعرض لوحات تفاعلية يشاركها الفريق.",
      "المكونات: Power BI Desktop تطبيق Windows لبناء التقارير والنموذج محليًا، وPower BI Service خدمة سحابية للنشر والمشاركة والتحديث المجدول، وتطبيقات Mobile للعرض على الهاتف، وOn-premises Data Gateway جسر آمن يصل الخدمة السحابية بمصادر داخل شبكة الشركة. ملف العمل المحلي امتداده ‎.pbix‎.",
      "صدق المتطلبات: Desktop يعمل على Windows فقط، لا نسخة أصلية لـmacOS أو Linux (الحلول: آلة افتراضية أو Parallels على Mac بكلفة وأداء أقل). Desktop نفسه مجاني للتنزيل والبناء المحلي، لكن النشر والمشاركة في الخدمة يحتاجان حساب عمل أو مدرسة (Work/School Account) وترخيصًا مدفوعًا عادة (Pro أو Premium Per User أو سعة Fabric)؛ الحساب الشخصي Gmail لا يكفي عادة، والأسعار تتغير فراجع صفحة Microsoft الرسمية قبل الشراء.",
    ],
    explanationEn: [
      "Business intelligence (BI) turns scattered raw data into trusted answers to business questions: how much did we sell, where, are we growing? Power BI is Microsoft's platform for that: connect to sources, clean and shape data, build a model with relationships, calculate measures in DAX, and present interactive dashboards the team shares.",
      "Components: Power BI Desktop is the Windows app for building reports and the model locally; Power BI Service is the cloud service for publishing, sharing, and scheduled refresh; Mobile apps display on phones; the On-premises Data Gateway is a secure bridge from the cloud service to sources inside the company network. The local working file is .pbix.",
      "Honest requirements: Desktop runs on Windows only—no native macOS or Linux version (workarounds: a VM or Parallels on Mac, with cost and performance trade-offs). Desktop itself is free to download and build locally, but publishing and sharing in the service need a work or school account and usually a paid license (Pro, Premium Per User, or Fabric capacity); a personal Gmail account is usually not enough, and prices change, so check Microsoft's official page before buying.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — جدولنا الصغير وإجماليه",
          en: "Start here: easy example first—our small table and its total",
        },
        paragraphs: {
          ar: [
            "هذا جدول مبيعات متجر صغير من 6 طلبات فقط، قصدًا: كل رقم في هذا الكورس تستطيع التحقق منه بآلة حاسبة. الإيراد لكل صف = الكمية × سعر الوحدة: الصف الأول 2×50=100، والثاني 3×20=60، والثالث 1×20=20، والرابع 1×50=50، والخامس 1×40=40، والسادس 2×15=30. المجموع 100+60+20+50+40+30=300.",
            "لاحظ أن الجدول يحمل سنتين (2024 و2025) ومنطقتين (North وSouth) ومنتجين وثلاثة عملاء؛ بهذا وحده نتعلم التجميع والفلترة والنمو السنوي والترتيب. غيّر قيمة واحدة في ذهنك — لو صار سعر الصف الأول 60 لصار إيراده 120 والإجمالي 320 — وهذه عادة التحقق التي سترافقك.",
          ],
          en: [
            "This is a tiny store sales table of just 6 orders, on purpose: every number in this course you can verify with a calculator. Revenue per row = quantity × unit price: row 1 is 2×50=100, row 2 is 3×20=60, row 3 is 1×20=20, row 4 is 1×50=50, row 5 is 1×40=40, row 6 is 2×15=30. Total 100+60+20+50+40+30=300.",
            "Notice the table spans two years (2024, 2025), two regions (North, South), two products, three customers; with that alone we learn aggregation, filtering, year-over-year growth, and ranking. Change one value mentally—if row 1's price were 60, its revenue would be 120 and the total 320—that verification habit will accompany you.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "OrderID | Date       | Customer | Region | Product  | Qty | UnitPrice | UnitCost\n1       | 2025-01-05 | Sara     | North  | Keyboard | 2   | 50        | 30\n2       | 2025-01-12 | Omar     | South  | Mouse    | 3   | 20        | 12\n3       | 2025-02-03 | Sara     | North  | Mouse    | 1   | 20        | 12\n4       | 2025-02-10 | Lina     | North  | Keyboard | 1   | 50        | 30\n5       | 2024-01-08 | Sara     | North  | Keyboard | 1   | 40        | 30\n6       | 2024-02-06 | Omar     | South  | Mouse    | 2   | 15        | 12\n\nRevenue per row: 100, 60, 20, 50, 40, 30\nTotal Revenue = 300",
          explanation: {
            ar: "بيانات المثال الستة وإيراد كل صف وإجماليها 300.",
            en: "The six example rows, each row's revenue, and the 300 total.",
          },
          expectedOutput: "Total Revenue = 300",
        },
      },
      {
        title: {
          ar: "رحلة البيانات: من المصدر إلى القرار في خمس محطات",
          en: "The data journey: source to decision in five stops",
        },
        paragraphs: {
          ar: [
            "(1) الاتصال (Connect): Excel أو CSV أو قاعدة بيانات أو خدمة سحابية. (2) التشكيل (Shape) بـPower Query: تنظيف وتحويل أنواع وتوحيد أسماء. (3) النمذجة (Model): جداول وعلاقات ومقاييس DAX. (4) التصور (Visualize): رسوم وبطاقات ولوحات تفاعلية. (5) النشر (Publish): إلى الخدمة ليصلها الفريق محدثة ومؤمنة بصلاحيات.",
            "أخطاء كل محطة تلوث ما بعدها: مصدر خاطئ أو تنظيف ناقص يجعل أجمل لوحة كاذبة. لذلك ترتيب الكورس هو ترتيب الرحلة نفسه، والمشروع الختامي لوحة تنفيذية تمر بالمحطات الخمس كاملة.",
          ],
          en: [
            "(1) Connect: Excel, CSV, a database, or a cloud service. (2) Shape with Power Query: clean, fix types, unify names. (3) Model: tables, relationships, DAX measures. (4) Visualize: charts, cards, interactive dashboards. (5) Publish: to the service so the team gets it refreshed and permission-secured.",
            "Errors at each stop pollute the next: a wrong source or incomplete cleaning makes the prettiest dashboard a lie. So the course order is the journey order, and the capstone is an executive dashboard passing all five stops.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مكون أستخدم الآن؟",
            en: "Decision: which component do I use now?",
          },
          headers: {
            ar: ["الحاجة", "المكون", "لماذا"],
            en: ["Need", "Component", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بناء نموذج وتقرير من الصفر",
                "Power BI Desktop",
                "أدوات النمذجة وDAX كاملة محليًا",
              ],
              cellsEn: [
                "Build a model and report from scratch",
                "Power BI Desktop",
                "Full modeling and DAX tools locally",
              ],
            },
            {
              cellsAr: [
                "مشاركة الفريق وتحديث يومي تلقائي",
                "Power BI Service",
                "نشر وصلاحيات وتحديث مجدول",
              ],
              cellsEn: [
                "Team sharing and daily auto-refresh",
                "Power BI Service",
                "Publishing, permissions, scheduled refresh",
              ],
            },
            {
              cellsAr: [
                "مدير يطّلع من هاتفه في الطريق",
                "Power BI Mobile",
                "عرض وتنبيهات لا بناء",
              ],
              cellsEn: [
                "Manager checking from a phone",
                "Power BI Mobile",
                "Viewing and alerts, not building",
              ],
            },
            {
              cellsAr: [
                "مصدر داخل شبكة الشركة لا يصل للسحابة",
                "Data Gateway",
                "جسر آمن بلا فتح منافذ داخلية",
              ],
              cellsEn: [
                "Source inside the company network",
                "Data Gateway",
                "Secure bridge without opening internal ports",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "البدائل بصدق: Tableau وLooker Studio وExcel وحده",
          en: "Alternatives honestly: Tableau, Looker Studio, and Excel alone",
        },
        paragraphs: {
          ar: [
            "Tableau منافس قوي بصريًا ويعمل على Mac أيضًا، لكن تراخيصه مدفوعة عادة (Creator) ونسخته المجانية Tableau Public تنشر بياناتك علنًا فلا تصلح لبيانات شركة. Looker Studio من Google مجاني بحساب Google وممتاز لتقارير تسويق سريعة، لكن نمذجته وحساباته أضعف من DAX ولا نموذج علاقات حقيقي. Excel وحده يكفي لتحليل فردي صغير، ويتعثر مع مصادر متعددة وتحديث ومشاركة مؤمنة.",
            "قاعدة اختيار عملية: بيئة Microsoft وبيانات شركة ونموذج معقد ← Power BI؛ فريق تصميم بصري على Mac وميزانية تراخيص ← Tableau؛ تقارير Google Ads/Analytics سريعة ومجانية ← Looker Studio. لا أداة أفضل مطلقًا؛ الأفضل ما يناسب بياناتك وفريقك وميزانيتك.",
          ],
          en: [
            "Tableau is a strong visual competitor and runs on Mac too, but its licenses are usually paid (Creator) and its free Tableau Public publishes your data publicly, so it does not suit company data. Google's Looker Studio is free with a Google account and great for quick marketing reports, but its modeling and calculations are weaker than DAX with no real relationship model. Excel alone suffices for small solo analysis and struggles with multiple sources, refresh, and secured sharing.",
            "Practical rule: Microsoft environment, company data, complex model → Power BI; visual design team on Mac with license budget → Tableau; quick free Google Ads/Analytics reports → Looker Studio. No tool is best absolutely; the best fits your data, team, and budget.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه تراخيص: مجاني لا يعني مشاركة مجانية",
            en: "Licensing warning: free does not mean free sharing",
          },
          body: {
            ar: "Desktop مجاني للبناء والتعلم المحلي، لكن مشاركة تقارير العمل مع زملاء تحتاج عادة تراخيص مدفوعة لكل ناشر ومستهلك أو سعة مدفوعة؛ خطط للكلفة قبل بناء نظام كامل عليها، وتحقق من صفحة الأسعار الرسمية لأنها تتغير.",
            en: "Desktop is free for local building and learning, but sharing work reports with colleagues usually needs paid licenses per publisher and consumer or paid capacity; plan the cost before building a whole system on it, and check the official pricing page because it changes.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض أنه يعمل على Mac أو Linux",
          en: "Mistake: assuming it runs on Mac or Linux",
        },
        body: {
          ar: "Desktop لـWindows فقط؛ على Mac تحتاج Windows افتراضيًا أو بديلًا كـTableau/Looker Studio. اكتشف ذلك قبل وعد فريقك.",
          en: "Desktop is Windows-only; on Mac you need virtualized Windows or an alternative like Tableau/Looker Studio. Discover that before promising your team.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين التقرير واللوحة",
          en: "Mistake: confusing report and dashboard",
        },
        body: {
          ar: "التقرير (Report) صفحات رسوم تفاعلية تُبنى في Desktop؛ لوحة المعلومات (Dashboard) في الخدمة تجمع عناصر مثبتة من تقارير. مصطلحان مختلفان في Power BI تحديدًا.",
          en: "A report is pages of interactive visuals built in Desktop; a dashboard in the service pins tiles from reports. Two distinct terms in Power BI specifically.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نشر بيانات حساسة لاختبار مجاني",
          en: "Mistake: publishing sensitive data to a free test",
        },
        body: {
          ar: "لا ترفع بيانات عملاء حقيقية إلى حساب تجريبي أو Tableau Public؛ استخدم بيانات مثالنا أو بيانات مجهّلة حتى تستقر الصلاحيات والتراخيص.",
          en: "Never upload real customer data to a trial account or Tableau Public; use our example data or anonymized data until permissions and licenses settle.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب بيدك قبل الأداة",
          en: "Exercise: compute by hand before the tool",
        },
        prompt: {
          ar: "من جدول المثال: احسب إيراد North وإيراد South وإيراد كل منتج، وتأكد أن مجموعي التقسيمين 300.",
          en: "From the example table: compute North revenue, South revenue, and each product's revenue, and confirm both splits sum to 300.",
        },
        requirements: {
          ar: [
            "اكتب الصفوف الداخلة في كل مجموع.",
            "لا تستخدم أداة؛ آلة حاسبة فقط.",
          ],
          en: ["Write which rows enter each sum.", "No tool; calculator only."],
        },
        hint: {
          ar: "North صفوفها 1 و3 و4 و5.",
          en: "North rows are 1, 3, 4, 5.",
        },
        solution: {
          language: "text",
          code: "North = 100+20+50+40 = 210\nSouth = 60+30 = 90\nKeyboard = 100+50+40 = 190\nMouse = 60+20+30 = 110\nCheck: 210+90 = 300 and 190+110 = 300",
          explanation: {
            ar: "تقسيمان مختلفان للإجمالي نفسه 300؛ هذه فكرة التجميع كلها.",
            en: "Two different splits of the same 300 total; that is the whole idea of aggregation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر الأداة لثلاثة سيناريوهات",
          en: "Exercise: choose the tool for three scenarios",
        },
        prompt: {
          ar: "(أ) شركة على Microsoft 365 وبيانات مبيعات داخلية. (ب) مسوّق يريد تقرير Google Ads مجانيًا اليوم. (ج) محلل على Mac بلا Windows وميزانية ترخيص. اختر وعلل بسطر.",
          en: "(a) A Microsoft 365 company with internal sales data. (b) A marketer wanting a free Google Ads report today. (c) An analyst on Mac without Windows but with license budget. Choose and justify in one line each.",
        },
        requirements: {
          ar: ["اذكر حدّ كل اختيار."],
          en: ["State each choice's limit."],
        },
        hint: {
          ar: "فكر في البيئة والكلفة والعلنية.",
          en: "Think environment, cost, and publicness.",
        },
        solution: {
          language: "text",
          code: "(a) Power BI: Microsoft fit + model + RLS\n(b) Looker Studio: free + Google connectors\n(c) Tableau: native Mac (paid Creator license)",
          explanation: {
            ar: "لا فائز مطلق؛ الملاءمة للبيئة والميزانية تحسم.",
            en: "No absolute winner; fit to environment and budget decides.",
          },
        },
      },
    ],
    takeawaysAr: [
      "BI إجابات موثوقة عن أسئلة عمل، وPower BI منصة Microsoft لذلك.",
      "Desktop للبناء، Service للنشر، Mobile للعرض، Gateway للجسر الداخلي.",
      "بيانات مثالنا 6 صفوف وإجماليها 300 تتحقق منه دائمًا.",
      "Desktop مجاني وعلى Windows فقط؛ المشاركة تحتاج حساب عمل وترخيصًا عادة.",
      "Tableau وLooker Studio بدائل حقيقية بحدود مختلفة؛ اختر بالملاءمة.",
    ],
    takeawaysEn: [
      "BI is trusted answers to business questions; Power BI is Microsoft's platform for it.",
      "Desktop builds, Service publishes, Mobile displays, Gateway bridges internal sources.",
      "Our example is 6 rows totaling 300, always verifiable.",
      "Desktop is free and Windows-only; sharing needs a work account and usually a license.",
      "Tableau and Looker Studio are real alternatives with different limits; choose by fit.",
    ],
    glossary: [
      {
        term: "Business Intelligence",
        definition: {
          ar: "ذكاء الأعمال: تحويل البيانات إلى قرارات.",
          en: "Turning data into decisions.",
        },
      },
      {
        term: "Power BI Desktop",
        definition: {
          ar: "تطبيق Windows لبناء النموذج والتقارير.",
          en: "Windows app for building model and reports.",
        },
      },
      {
        term: "Power BI Service",
        definition: {
          ar: "الخدمة السحابية للنشر والمشاركة والتحديث.",
          en: "Cloud service for publishing, sharing, refresh.",
        },
      },
      {
        term: "Data Gateway",
        definition: {
          ar: "جسر آمن بين السحابة ومصادر الشبكة الداخلية.",
          en: "Secure bridge between cloud and internal sources.",
        },
      },
      {
        term: "Measure",
        definition: {
          ar: "مقياس DAX يُحسب بحسب سياق الفلترة.",
          en: "DAX calculation evaluated in filter context.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: example data totals (verify by hand)\n-- Revenue rows: 100, 60, 20, 50, 40, 30\nTotal Revenue = 300\nNorth Revenue = 210\nSouth Revenue = 90",
    quiz: [
      {
        questionAr:
          "مدير يريد لوحة مبيعات يومية يراها الفريق كله محدثة. أين تُبنى وأين تُنشر؟",
        questionEn:
          "A manager wants a daily sales dashboard the whole team sees refreshed. Where is it built and published?",
        optionsAr: [
          "تُبنى في Desktop وتُنشر في Service",
          "تُبنى في Mobile وتُنشر في Desktop",
          "تُبنى في Gateway فقط",
          "لا تحتاج نشرًا؛ ملف ‎.pbix‎ يكفي الفريق",
        ],
        optionsEn: [
          "Built in Desktop, published to Service",
          "Built in Mobile, published to Desktop",
          "Built in the Gateway only",
          "No publishing needed; a .pbix file suffices for the team",
        ],
        answer: 0,
        explanationAr: "Desktop للبناء وService للمشاركة والتحديث المجدول.",
        explanationEn: "Desktop builds; Service shares with scheduled refresh.",
      },
      {
        questionAr:
          "محللة على Mac بلا Windows تريد البدء اليوم مجانًا بتقرير تسويق Google. الأنسب؟",
        questionEn:
          "An analyst on Mac without Windows wants to start today free with a Google marketing report. Best fit?",
        optionsAr: [
          "Power BI Desktop مباشرة على Mac",
          "Looker Studio بحساب Google",
          "Tableau Public ببيانات العملاء",
          "Gateway وحده",
        ],
        optionsEn: [
          "Power BI Desktop directly on Mac",
          "Looker Studio with a Google account",
          "Tableau Public with customer data",
          "The Gateway alone",
        ],
        answer: 1,
        explanationAr:
          "Desktop لا يعمل أصلًا على Mac، وLooker Studio مجاني وموصلاته Google جاهزة.",
        explanationEn:
          "Desktop does not run natively on Mac; Looker Studio is free with Google connectors ready.",
      },
      {
        questionAr: "من جدول المثال، إيراد South يساوي؟",
        questionEn: "From the example table, South revenue equals?",
        optionsAr: ["210", "110", "90 (60+30)", "300"],
        optionsEn: ["210", "110", "90 (60+30)", "300"],
        answer: 2,
        explanationAr: "صفا South هما 2 و6: ‏60+30=90.",
        explanationEn: "South rows are 2 and 6: 60+30=90.",
      },
      {
        questionAr:
          "فريق بنى تقارير ممتازة محليًا ثم فوجئ أنه لا يستطيع مشاركتها. السبب الأرجح؟",
        questionEn:
          "A team built great reports locally then was surprised it cannot share them. Most likely cause?",
        optionsAr: [
          "ملف ‎.pbix‎ تالف حتمًا",
          "Desktop لا يحفظ ملفات",
          "البيانات 6 صفوف فقط",
          "المشاركة تحتاج حساب عمل وتراخيص مدفوعة عادة",
        ],
        optionsEn: [
          "The .pbix file is certainly corrupt",
          "Desktop cannot save files",
          "The data is only 6 rows",
          "Sharing needs a work account and usually paid licenses",
        ],
        answer: 3,
        explanationAr:
          "البناء المحلي مجاني؛ النشر والمشاركة المؤسسية مرخّصة عادة.",
        explanationEn:
          "Local building is free; organizational publishing and sharing are usually licensed.",
      },
    ],
  },
  {
    slug: "power-bi-desktop-install-tour-first-report",
    titleAr:
      "تثبيت Power BI Desktop وجولته وأول تقرير (Install, Tour, and First Report): بطاقة إجمالي 300",
    titleEn:
      "Installing Power BI Desktop, its tour, and your first report: a 300 total card",
    summaryAr:
      "خطوات التثبيت الحقيقية على Windows من Microsoft Store أو التنزيل المباشر، جولة في الواجهة (Report وData وModel views وRibbon وPanes)، إدخال بيانات المثال يدويًا وبناء أول بطاقة ورسم أعمدة يظهران 300 و210 مقابل 90.",
    summaryEn:
      "Real installation steps on Windows from Microsoft Store or direct download, a tour of the interface (Report, Data, and Model views, Ribbon, Panes), entering the example data manually, and building a first card and bar chart showing 300 and 210 versus 90.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-get-the-desktop",
    objectivesAr: [
      "تثبيت Desktop بالطريقة الصحيحة والتحقق من إصداره.",
      "تمييز طرق العرض الثلاث Report وData وModel ومتى تستخدم كلًا.",
      "إدخال جدول المثال يدويًا بـEnter Data بأنواع صحيحة.",
      "بناء بطاقة (Card) ورسم أعمدة (Bar Chart) وقراءة قيمهما حرفيًا.",
      "حفظ العمل ‎.pbix‎ وفهم ما يحويه الملف.",
    ],
    objectivesEn: [
      "Install Desktop the right way and verify its version.",
      "Distinguish Report, Data, and Model views and when to use each.",
      "Enter the example table manually with Enter Data and correct types.",
      "Build a card and bar chart and read their values literally.",
      "Save the work as .pbix and understand what the file contains.",
    ],
    explanationAr: [
      "طريقتا التثبيت: Microsoft Store (تحديث تلقائي شهري، الموصى به) أو تنزيل مباشر من موقع Power BI (تحديث يدوي). Desktop يُحدّث شهريًا عادة بميزات جديدة؛ إصدارك يظهر في File ← About. يحتاج Windows حديثًا وذاكرة مريحة (8GB حد أدنى عملي لنماذج صغيرة، وأكثر للكبيرة) ومساحة للنماذج المستوردة.",
      "الواجهة: شريط Ribbon بالأوامر، وثلاث طرق عرض يسارًا: Report view لتصميم الصفحات والرسوم، وData view لرؤية الجداول والصفوف، وModel view لرسم العلاقات. يمينًا أجزاء (Panes): Filters وVisualizations وData (Fields). معظم وقتك يتنقل بين الثلاثة: شكل في Report، تحقق في Data، اربط في Model.",
      "ملف ‎.pbix‎ يحوي النموذج والبيانات المستوردة والتقارير معًا؛ هو ملف عملك وقابل للمشاركة كملف، لكنه ليس بديل النشر المؤسسي: لا تحديث مجدول ولا صلاحيات صفوف عند إرساله بالبريد. احفظ نسخًا بإصدارات (v1, v2) أو في Git دون بيانات حساسة.",
    ],
    explanationEn: [
      "Two install routes: Microsoft Store (automatic monthly updates, recommended) or direct download from the Power BI site (manual updates). Desktop updates monthly with new features; your version shows under File → About. It needs modern Windows and comfortable memory (8GB practical minimum for small models, more for large) and disk for imported models.",
      "Interface: the Ribbon with commands, and three views on the left—Report view to design pages and visuals, Data view to see tables and rows, Model view to draw relationships. On the right, panes: Filters, Visualizations, and Data (Fields). Most of your time moves among the three: shape in Report, verify in Data, relate in Model.",
      "The .pbix file holds model, imported data, and reports together; it is your working file and shareable as a file, but not a substitute for organizational publishing: no scheduled refresh or row security when emailed. Keep versioned copies (v1, v2) or in Git without sensitive data.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أول بطاقة في خمس خطوات",
          en: "Start here: easy example first—your first card in five steps",
        },
        paragraphs: {
          ar: [
            "الخطوات حرفيًا: (1) افتح Desktop واختر Enter Data من الشريط. (2) الصق جدول المثال الستة بأعمدته الثمانية وسمِّ الجدول Sales ثم Load. (3) في Report view انقر أيقونة Card في Visualizations. (4) اسحب عمودًا رقميًا؟ لا — الإيراد ليس عمودًا بعد؛ أنشئ عمودًا محسوبًا سريعًا من Data view: ‏Revenue = Sales[Qty] * Sales[UnitPrice]‎. (5) اسحب Revenue إلى البطاقة.",
            "النتيجة الحرفية على البطاقة: 300. إن ظهر 36 فأنت جمعت Qty×UnitPrice خطأً؟ 36 مجموع الكميات والأسعار منفصلة لا حاصل ضربهما صفًا صفًا. وإن ظهر 10 فهذا مجموع Qty. الرقم الصحيح الوحيد 300 لأننا حسبناه بيدنا في الدرس الأول.",
          ],
          en: [
            "Steps literally: (1) Open Desktop and choose Enter Data on the ribbon. (2) Paste the six-row example with its eight columns, name the table Sales, then Load. (3) In Report view click the Card icon in Visualizations. (4) Revenue is not a column yet; create a quick calculated column in Data view: Revenue = Sales[Qty] * Sales[UnitPrice]. (5) Drag Revenue onto the card.",
            "The literal result on the card: 300. If 36 appears you summed quantities and prices separately, not their row products. If 10 appears that is total Qty. The only correct number is 300 because we computed it by hand in lesson one.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Revenue = Sales[Qty] * Sales[UnitPrice]\n-- Card shows SUM of Revenue = 100+60+20+50+40+30 = 300",
          explanation: {
            ar: "عمود محسوب يضرب كل صف، والبطاقة تجمعه إلى 300.",
            en: "A calculated column multiplies each row; the card sums it to 300.",
          },
          expectedOutput: "Card: 300",
        },
      },
      {
        title: {
          ar: "رسم أعمدة بالمنطقة وقراءة التفاعل",
          en: "Bar chart by region and reading the interaction",
        },
        paragraphs: {
          ar: [
            "أضف Bar Chart: ضع Region على المحور وRevenue قيمةً. يظهر عمودان: North بقيمة 210 وSouth بقيمة 90. انقر عمود North: البطاقة تتحول إلى 210 لأن الرسوم تتفاعل (Cross-filtering) افتراضيًا؛ انقر مساحة فارغة تعود 300. هذه أول تجربة لسياق الفلترة الذي سيحكم DAX كله.",
            "رتّب الأعمدة تنازليًا وفعّل Data Labels ليرى القارئ الرقم دون تخمين المحور. عنوان الرسم يجب أن يقول النتيجة: «الإيراد بالمنطقة: الشمال 210 مقابل الجنوب 90» لا «رسم 1».",
          ],
          en: [
            "Add a bar chart: Region on the axis, Revenue as value. Two bars appear: North 210 and South 90. Click the North bar: the card becomes 210 because visuals cross-filter by default; click empty space and it returns to 300. This is your first taste of filter context, which will govern all of DAX.",
            "Sort bars descending and enable data labels so readers see numbers without guessing the axis. The chart title should state the result: 'Revenue by region: North 210 vs South 90', not 'Chart 1'.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي طريقة عرض الآن؟",
            en: "Decision: which view now?",
          },
          headers: {
            ar: ["المهمة", "طريقة العرض", "لماذا"],
            en: ["Task", "View", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تصميم صفحة ورسوم",
                "Report view",
                "لوحة التصميم والأجزاء",
              ],
              cellsEn: [
                "Design a page and visuals",
                "Report view",
                "Design canvas and panes",
              ],
            },
            {
              cellsAr: [
                "فحص صفوف وأنواع وأخطاء",
                "Data view",
                "الجدول كما هو مخزن",
              ],
              cellsEn: [
                "Inspect rows, types, errors",
                "Data view",
                "The table as stored",
              ],
            },
            {
              cellsAr: ["رسم علاقات بين جداول", "Model view", "مخطط العلاقات"],
              cellsEn: [
                "Draw relationships between tables",
                "Model view",
                "Relationship diagram",
              ],
            },
            {
              cellsAr: [
                "تنظيف وتحويل قبل التحميل",
                "Power Query Editor",
                "خطوات تشكيل قابلة لإعادة التشغيل",
              ],
              cellsEn: [
                "Clean and transform before load",
                "Power Query Editor",
                "Re-runnable shaping steps",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعدادات أول يوم تحميك لاحقًا",
          en: "First-day settings that protect you later",
        },
        paragraphs: {
          ar: [
            "من File ← Options: عطّل «Auto date/time» عندما تبني جدول تواريخك بنفسك (درس لاحق) حتى لا تتكاثر جداول مخفية، وفعّل الحفظ التلقائي إن توفر، واختر لغة واجهة تفهمها مع بقاء أسماء الدوال إنجليزية في DAX. سمِّ الجداول والأعمدة بأسماء عمل واضحة بلا مسافات زائدة؛ الاسم الجيد وثائق مجانية.",
            "احفظ ‎sanad-store-v1.pbix‎ الآن. من اليوم الأول: ملف لكل مشروع، ونسخة قبل تغيير كبير، ولا بيانات عملاء حقيقية في ملفات التدريب.",
          ],
          en: [
            "Under File → Options: disable Auto date/time once you build your own date table (later lesson) so hidden tables do not multiply, enable autosave if available, and pick a UI language you understand while DAX function names stay English. Name tables and columns with clear business names; a good name is free documentation.",
            "Save sanad-store-v1.pbix now. From day one: one file per project, a copy before big changes, and no real customer data in training files.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: Store أم تنزيل مباشر؟",
            en: "Tip: Store or direct download?",
          },
          body: {
            ar: "نسخة Microsoft Store تحدّث نفسها شهريًا؛ التنزيل المباشر يناسب بيئات مقيدة تتحكم بالإصدارات. لا تثبّت الاثنتين معًا على جهاز واحد فتختلط الإصدارات.",
            en: "The Microsoft Store version updates itself monthly; direct download suits restricted environments controlling versions. Do not install both on one machine or versions will clash.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إدخال الأرقام كنص",
          en: "Mistake: entering numbers as text",
        },
        body: {
          ar: "إن لُصقت الأسعار كنص فلن تُجمع؛ افحص النوع في Data view وحوّله لرقم عشري/صحيح قبل أي حساب.",
          en: "If prices paste as text they will not sum; check the type in Data view and convert to decimal/whole number before any calculation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بطاقة تعرض متوسطًا بدل مجموع",
          en: "Mistake: card showing average instead of sum",
        },
        body: {
          ar: "تجميع افتراضي قد يكون Average لبعض الأعمدة؛ انقر سهم الحقل واختر Sum، وتأكد أن البطاقة 300 لا 50.",
          en: "Default aggregation may be Average for some columns; click the field dropdown, choose Sum, and confirm the card reads 300, not 50.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إرسال ‎.pbix‎ كأنه نشر مؤسسي",
          en: "Mistake: emailing a .pbix as organizational publishing",
        },
        body: {
          ar: "الملف يحمل البيانات كلها لمن يصله بلا صلاحيات صفوف ولا تحديث؛ للمشاركة المؤسسية انشر في Service.",
          en: "The file carries all data to whoever receives it, with no row security or refresh; for organizational sharing publish to the Service.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رسم بالمنتج",
          en: "Exercise: chart by product",
        },
        prompt: {
          ar: "ابنِ رسم أعمدة للإيراد بالمنتج وتحقق من القيمتين وترتيبهما.",
          en: "Build a bar chart of revenue by product and verify both values and their order.",
        },
        requirements: {
          ar: ["عناوين بيانات مفعلة.", "عنوان يقول النتيجة."],
          en: ["Data labels on.", "Title stating the result."],
        },
        hint: {
          ar: "Keyboard صفوفه 1 و4 و5.",
          en: "Keyboard rows are 1, 4, 5.",
        },
        solution: {
          language: "text",
          code: "Keyboard = 100+50+40 = 190\nMouse = 60+20+30 = 110\nOrder: Keyboard first (190 > 110)",
          explanation: {
            ar: "منتجان بمجموع 300 والترتيب تنازلي.",
            en: "Two products summing to 300, sorted descending.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بطاقة متوسط قيمة الطلب",
          en: "Exercise: average order value card",
        },
        prompt: {
          ar: "أضف بطاقة ثانية تعرض متوسط Revenue وتأكد من قيمتها، واشرح لماذا هي 50.",
          en: "Add a second card showing average Revenue, confirm its value, and explain why it is 50.",
        },
        requirements: {
          ar: ["غيّر التجميع إلى Average."],
          en: ["Change aggregation to Average."],
        },
        hint: {
          ar: "300 مقسومة على 6 طلبات.",
          en: "300 divided by 6 orders.",
        },
        solution: {
          language: "text",
          code: "Average Revenue = 300 / 6 = 50 per order",
          explanation: {
            ar: "متوسط قيمة الطلب 50؛ رقم ستعيد بناءه بمقياس DAX لاحقًا.",
            en: "Average order value is 50; a number you will rebuild as a DAX measure later.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Store للتحديث التلقائي، وتنزيل مباشر للبيئات المقيدة.",
      "Report للتصميم وData للفحص وModel للعلاقات.",
      "أول بطاقة صحيحة تعرض 300 وأعمدة المنطقة 210 و90.",
      "النقر على رسم يفلتر بقية الرسوم: أول سياق فلترة.",
      "‎.pbix‎ ملف عمل لا نشر مؤسسي مؤمّن.",
    ],
    takeawaysEn: [
      "Store for auto-updates; direct download for restricted environments.",
      "Report designs, Data inspects, Model relates.",
      "A correct first card shows 300; region bars 210 and 90.",
      "Clicking a visual filters the rest: your first filter context.",
      "A .pbix is a working file, not secured organizational publishing.",
    ],
    glossary: [
      {
        term: "Report view",
        definition: {
          ar: "طريقة عرض تصميم الصفحات والرسوم.",
          en: "View for designing pages and visuals.",
        },
      },
      {
        term: "Data view",
        definition: {
          ar: "طريقة عرض الجداول والصفوف المخزنة.",
          en: "View of stored tables and rows.",
        },
      },
      {
        term: "Model view",
        definition: {
          ar: "طريقة عرض مخطط العلاقات.",
          en: "View of the relationship diagram.",
        },
      },
      {
        term: "Card",
        definition: {
          ar: "بطاقة تعرض رقمًا واحدًا كبيرًا.",
          en: "Visual showing one big number.",
        },
      },
      {
        term: "Cross-filtering",
        definition: {
          ar: "فلترة الرسوم لبعضها عند النقر.",
          en: "Visuals filtering each other on click.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: first report\nRevenue = Sales[Qty] * Sales[UnitPrice]\n-- Card (Sum) = 300 | North bar = 210 | South bar = 90",
    quiz: [
      {
        questionAr: "بطاقتك تعرض 50 بدل 300. السبب الأرجح؟",
        questionEn: "Your card shows 50 instead of 300. Most likely cause?",
        optionsAr: [
          "البيانات ناقصة صفًا",
          "التجميع Average بدل Sum",
          "Desktop يحتاج تحديثًا",
          "المنطقة مفلترة على South",
        ],
        optionsEn: [
          "Data is missing a row",
          "Aggregation is Average instead of Sum",
          "Desktop needs an update",
          "Region is filtered to South",
        ],
        answer: 1,
        explanationAr: "300÷6=50 متوسط قيمة الطلب؛ غيّر التجميع إلى Sum.",
        explanationEn:
          "300/6=50 is average order value; switch aggregation to Sum.",
      },
      {
        questionAr: "تريد رسم علاقة بين Sales وCustomers. أين؟",
        questionEn:
          "You want to draw a relationship between Sales and Customers. Where?",
        optionsAr: [
          "Report view",
          "Data view",
          "Model view",
          "Microsoft Store",
        ],
        optionsEn: [
          "Report view",
          "Data view",
          "Model view",
          "Microsoft Store",
        ],
        answer: 2,
        explanationAr: "مخطط العلاقات في Model view.",
        explanationEn: "The relationship diagram lives in Model view.",
      },
      {
        questionAr: "نقرت عمود North فصارت البطاقة 210. ماذا حدث؟",
        questionEn:
          "You clicked the North bar and the card became 210. What happened?",
        optionsAr: [
          "حُذفت صفوف South من النموذج",
          "تغيّر ملف المصدر",
          "خطأ في Desktop",
          "فلترة متقاطعة: سياق فلترة Region=North",
        ],
        optionsEn: [
          "South rows were deleted from the model",
          "The source file changed",
          "A Desktop bug",
          "Cross-filtering: filter context Region=North",
        ],
        answer: 3,
        explanationAr: "النقر يفلتر بقية الرسوم دون حذف بيانات.",
        explanationEn: "Clicking filters other visuals without deleting data.",
      },
      {
        questionAr: "لماذا تفضّل نسخة Microsoft Store غالبًا؟",
        questionEn: "Why is the Microsoft Store version usually preferred?",
        optionsAr: [
          "تحديث شهري تلقائي",
          "تعمل على Mac",
          "لا تحتاج Windows",
          "تلغي التراخيص",
        ],
        optionsEn: [
          "Automatic monthly updates",
          "It runs on Mac",
          "It needs no Windows",
          "It removes licensing",
        ],
        answer: 0,
        explanationAr:
          "Store يحدّث تلقائيًا؛ ما تزال Windows فقط والتراخيص كما هي.",
        explanationEn:
          "Store auto-updates; still Windows-only and licensing unchanged.",
      },
    ],
  },
  {
    slug: "connect-data-sources-import-directquery",
    titleAr:
      "الاتصال بمصادر البيانات (Connecting to Data Sources): استيراد (Import) وDirectQuery وحي (Live)",
    titleEn: "Connecting to data sources: Import, DirectQuery, and Live",
    summaryAr:
      "Get Data من Excel وCSV وSQL Server وPostgreSQL والويب، والقرار الأهم: استيراد نسخة مضغوطة سريعة أم DirectQuery يسأل المصدر كل مرة أم اتصال حي بنموذج موجود، بحدود كل خيار وكلفة تحديثه.",
    summaryEn:
      "Get Data from Excel, CSV, SQL Server, PostgreSQL, and the web, and the key decision: import a fast compressed copy, DirectQuery asking the source every time, or a live connection to an existing model—with each option's limits and refresh cost.",
    duration: "80 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources",
    objectivesAr: [
      "الاتصال بـExcel وCSV وقاعدة بيانات عبر Get Data خطوة بخطوة.",
      "شرح Import وDirectQuery وLive connection ومتى يصلح كل منها.",
      "اختيار جداول وأعمدة فقط ما تحتاجه بدل سحب كل شيء.",
      "فهم أين تذهب بيانات الاعتماد وكيف تُحفظ بأمان.",
      "تقدير حجم النموذج وكلفة التحديث قبل الاختيار.",
    ],
    objectivesEn: [
      "Connect to Excel, CSV, and a database via Get Data step by step.",
      "Explain Import, DirectQuery, and Live connection and when each fits.",
      "Select only needed tables and columns instead of pulling everything.",
      "Understand where credentials go and how they are stored safely.",
      "Estimate model size and refresh cost before choosing.",
    ],
    explanationAr: [
      "Get Data بوابة مئات الموصلات (Connectors): ملفات Excel وCSV وJSON، قواعد SQL Server وPostgreSQL وMySQL، خدمات سحابية، وويب. كل موصل يسأل عن العنوان وبيانات الاعتماد ثم يعرض Navigator لاختيار الجداول؛ زر Transform Data يفتح Power Query قبل التحميل، وLoad يحمّل مباشرة — اختر Transform دائمًا تقريبًا لتنظف أولًا.",
      "Import ينسخ البيانات مضغوطة داخل النموذج (محرك VertiPaq العمودي): أسرع تفاعل وDAX كامل، لكنه لقطة تتقادم حتى التحديث التالي ويستهلك ذاكرة. DirectQuery يبقي البيانات في المصدر ويرسل استعلامًا عند كل تفاعل: حديث دائمًا لكنه أبطأ ومقيد بقدرات المصدر وبعض دوال DAX. Live connection يتصل بنموذج منشور أو Analysis Services فتشارك نموذجًا واحدًا موثوقًا دون نسخ.",
      "بيانات الاعتماد لا تُحفظ في ‎.pbix‎ المشارك عادة بل في إعدادات المستخدم/الخدمة مشفرة؛ عند النشر تُضبط في Service مع Gateway للمصادر الداخلية. لا تضع كلمة مرور قاعدة إنتاج في استعلام أو ملف يتداول بالبريد.",
    ],
    explanationEn: [
      "Get Data is the gate to hundreds of connectors: Excel, CSV, JSON files; SQL Server, PostgreSQL, MySQL databases; cloud services; the web. Each connector asks for address and credentials, then shows a Navigator to pick tables; Transform Data opens Power Query before loading, Load loads directly—almost always choose Transform to clean first.",
      "Import copies data compressed into the model (the VertiPaq columnar engine): fastest interaction and full DAX, but a snapshot aging until next refresh and consuming memory. DirectQuery keeps data in the source and queries on every interaction: always current but slower and limited by source capabilities and some DAX. Live connection attaches to a published model or Analysis Services so you share one trusted model without copying.",
      "Credentials are not stored in a shared .pbix but encrypted in user/service settings; on publish they are set in the Service with a Gateway for internal sources. Never put a production database password in a query or an emailed file.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — من CSV إلى بطاقة 300",
          en: "Start here: easy example first—from CSV to the 300 card",
        },
        paragraphs: {
          ar: [
            "احفظ جدول المثال ملف sales.csv ثم: Home ← Get Data ← Text/CSV ← اختر الملف. تظهر معاينة: تأكد أن الفاصلة فاصل وأن الصف الأول عناوين. انقر Transform Data لا Load: في Power Query تأكد أن Qty وUnitPrice وUnitCost أرقام وDate تاريخ، ثم Close & Apply. أعد بناء عمود Revenue وبطاقة المجموع: يجب أن تعود 300 حرفيًا.",
            "إن ظهرت الأرقام كنصوص يسارية المحاذاة فالنوع خاطئ؛ صححه من أيقونة النوع بجانب اسم العمود. هذه الدقيقة توفر ساعات تشخيص لاحقًا.",
          ],
          en: [
            "Save the example table as sales.csv, then Home → Get Data → Text/CSV → pick the file. A preview appears: confirm comma delimiter and first row as headers. Click Transform Data, not Load: in Power Query confirm Qty, UnitPrice, UnitCost are numbers and Date is a date, then Close & Apply. Rebuild the Revenue column and sum card: it must return exactly 300.",
            "If numbers appear as left-aligned text the type is wrong; fix it from the type icon beside the column name. This minute saves hours of diagnosis later.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Get Data > Text/CSV > sales.csv > Transform Data\nCheck types: Qty=Whole, UnitPrice=Decimal, Date=Date\nClose & Apply > Revenue column > Card Sum = 300",
          explanation: {
            ar: "مسار الاتصال والتحقق من الأنواع قبل التحميل.",
            en: "Connection path and type check before loading.",
          },
          expectedOutput: "Card: 300",
        },
      },
      {
        title: {
          ar: "الاتصال بقاعدة بيانات واختيار ما تحتاجه فقط",
          en: "Connecting to a database and selecting only what you need",
        },
        paragraphs: {
          ar: [
            "Get Data ← SQL Server (أو PostgreSQL): أدخل الخادم والقاعدة، واختر Import أو DirectQuery، وسجّل الدخول بحساب قراءة فقط (Read-only) مخصص للتقارير لا حساب مسؤول. في Navigator اختر جداول الحقائق والأبعاد التي تحتاجها فقط؛ كل عمود زائد حجم وتحديث أبطأ وبيانات حساسة بلا داعٍ.",
            "استعلام SQL مخصص (Native Query) ممكن في خيارات متقدمة لبعض الموصلات، لكنه قد يكسر طيّ الاستعلام (Query Folding) ويصعّب الصيانة؛ فضّل اختيار جداول وفلترة في Power Query حيث تُطوى الخطوات إلى SQL مولّد.",
          ],
          en: [
            "Get Data → SQL Server (or PostgreSQL): enter server and database, choose Import or DirectQuery, and sign in with a read-only reporting account, not an admin account. In the Navigator pick only the fact and dimension tables you need; every extra column is size, slower refresh, and needless sensitive data.",
            "A custom native SQL query is possible in advanced options for some connectors, but it can break query folding and complicate maintenance; prefer picking tables and filtering in Power Query where steps fold into generated SQL.",
          ],
        },
        table: {
          title: {
            ar: "قرار: Import أم DirectQuery أم Live؟",
            en: "Decision: Import, DirectQuery, or Live?",
          },
          headers: {
            ar: ["السيناريو", "الاختيار", "المقايضة"],
            en: ["Scenario", "Choice", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "لوحة تنفيذية سريعة تحديثها يومي",
                "Import",
                "لقطة حتى التحديث التالي",
              ],
              cellsEn: [
                "Fast executive dashboard, daily refresh",
                "Import",
                "Snapshot until next refresh",
              ],
            },
            {
              cellsAr: [
                "بيانات ضخمة لا تُنسخ وحداثة لحظية",
                "DirectQuery",
                "بطء وقيود DAX والمصدر",
              ],
              cellsEn: [
                "Huge data, real-time freshness",
                "DirectQuery",
                "Slowness, DAX/source limits",
              ],
            },
            {
              cellsAr: [
                "نموذج مؤسسي واحد موثوق للجميع",
                "Live connection",
                "اعتماد على مالك النموذج",
              ],
              cellsEn: [
                "One trusted enterprise model for all",
                "Live connection",
                "Dependence on model owner",
              ],
            },
            {
              cellsAr: [
                "ملفات Excel فريق صغير",
                "Import",
                "انضباط تحديث يدوي/مجدول",
              ],
              cellsEn: [
                "Small-team Excel files",
                "Import",
                "Manual/scheduled refresh discipline",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حدود صريحة وكلفة خفية",
          en: "Explicit limits and hidden costs",
        },
        paragraphs: {
          ar: [
            "Import له حدود حجم نموذج بحسب الترخيص/السعة، وDirectQuery له حد صفوف افتراضي لكل استعلام بصري ويضغط مصدرك مع كل نقرة مستخدم. الموصلات المخصصة والويب قد تنكسر بتغير الصفحات. اسأل قبل البناء: كم صفًا؟ كم مرة تحديث؟ كم مستخدمًا متزامنًا؟",
            "وضع مختلط (Composite Model) يجمع Import لأبعاد صغيرة وDirectQuery لحقائق ضخمة، لكنه تعقيد إضافي لا تبدأ به؛ ابدأ Import وانتقل بدليل قياس لا بتخمين.",
          ],
          en: [
            "Import has model-size limits by license/capacity, and DirectQuery has a default row limit per visual query and hammers your source with every user click. Custom and web connectors can break when pages change. Ask before building: how many rows, how often refreshed, how many concurrent users?",
            "Composite models mix Import for small dimensions and DirectQuery for huge facts, but that is extra complexity not to start with; start Import and move on measurement evidence, not guessing.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: حساب قراءة فقط",
            en: "Security: read-only account",
          },
          body: {
            ar: "حساب التقارير يقرأ فقط الجداول/الطرق اللازمة؛ لا صلاحيات كتابة ولا حذف، وكلمة مروره في مخزن الخدمة لا في الملفات.",
            en: "The reporting account reads only needed tables/views; no write or delete rights, and its password lives in the service store, not files.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Load مباشرة بلا Transform",
          en: "Mistake: Load directly without Transform",
        },
        body: {
          ar: "تحمّل أخطاء الأنواع والأعمدة الزائدة إلى النموذج؛ Transform أولًا دائمًا تقريبًا.",
          en: "You load type errors and extra columns into the model; Transform first, almost always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DirectQuery لأنه «أحدث» دائمًا",
          en: "Mistake: DirectQuery because it is 'always fresher'",
        },
        body: {
          ar: "حداثة بلا حاجة تكلف بطئًا وقيودًا وضغطًا على المصدر؛ التحديث اليومي يكفي أغلب اللوحات.",
          en: "Unneeded freshness costs slowness, limits, and source load; daily refresh suffices for most dashboards.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: الاتصال بحساب مسؤول قاعدة البيانات",
          en: "Mistake: connecting as database admin",
        },
        body: {
          ar: "تسرب الملف أو الحساب يمنح كل شيء؛ حساب قراءة محدود هو الحد الأدنى.",
          en: "A leaked file or account grants everything; a limited read-only account is the minimum.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قرار وضع الاتصال",
          en: "Exercise: connection-mode decision",
        },
        prompt: {
          ar: "(أ) مبيعات 2 مليون صف تحديث ليلي. (ب) مخزون لحظي 200 مليون صف في مستودع قوي. (ج) نموذج مالية منشور موثوق. اختر وضعًا لكل وعلل.",
          en: "(a) 2M-row sales, nightly refresh. (b) Real-time inventory, 200M rows in a strong warehouse. (c) A trusted published finance model. Choose a mode for each and justify.",
        },
        requirements: {
          ar: ["اذكر مقايضة كل اختيار."],
          en: ["State each trade-off."],
        },
        hint: {
          ar: "حجم وحداثة وثقة.",
          en: "Size, freshness, trust.",
        },
        solution: {
          language: "text",
          code: "(a) Import: fast, nightly snapshot fine\n(b) DirectQuery: too large/fresh to copy\n(c) Live connection: reuse trusted model",
          explanation: {
            ar: "الوضع يتبع الحجم والحداثة والحوكمة لا الموضة.",
            en: "Mode follows size, freshness, and governance, not fashion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقليص المصدر",
          en: "Exercise: trim the source",
        },
        prompt: {
          ar: "جدول عملاء فيه 40 عمودًا منها هاتف وبريد وعنوان، ولوحتك تحتاج الاسم والمنطقة فقط. ماذا تفعل ولماذا؟",
          en: "A customer table has 40 columns including phone, email, address; your dashboard needs only name and region. What do you do and why?",
        },
        requirements: {
          ar: ["اذكر أثر الحجم والخصوصية."],
          en: ["Mention size and privacy effects."],
        },
        hint: {
          ar: "أقل بيانات = أسرع وأأمن.",
          en: "Less data = faster and safer.",
        },
        solution: {
          language: "text",
          code: "Remove unneeded columns in Power Query (or source view)\nKeep: CustomerID, Customer, Region\nResult: smaller model, no PII exposure",
          explanation: {
            ar: "تقليص الأعمدة أداء وخصوصية معًا.",
            en: "Column trimming is performance and privacy together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Transform قبل Load عادة لا تُكسر.",
      "Import سرعة ولقطة، DirectQuery حداثة وقيود، Live نموذج مشترك.",
      "اختر الجداول والأعمدة اللازمة فقط.",
      "حساب قراءة فقط وأسرار في مخزن الخدمة.",
      "اسأل عن الحجم والحداثة والتزامن قبل الاختيار.",
    ],
    takeawaysEn: [
      "Transform before Load is an unbroken habit.",
      "Import is speed and snapshot; DirectQuery freshness and limits; Live a shared model.",
      "Pick only needed tables and columns.",
      "Read-only account; secrets in the service store.",
      "Ask size, freshness, and concurrency before choosing.",
    ],
    glossary: [
      {
        term: "Connector",
        definition: {
          ar: "موصل يربط Power BI بمصدر بيانات.",
          en: "Adapter linking Power BI to a data source.",
        },
      },
      {
        term: "Import",
        definition: {
          ar: "نسخ البيانات مضغوطة داخل النموذج.",
          en: "Copying data compressed into the model.",
        },
      },
      {
        term: "DirectQuery",
        definition: {
          ar: "استعلام المصدر عند كل تفاعل بلا نسخ.",
          en: "Querying the source on each interaction, no copy.",
        },
      },
      {
        term: "Live connection",
        definition: {
          ar: "اتصال حي بنموذج منشور موجود.",
          en: "Live link to an existing published model.",
        },
      },
      {
        term: "Navigator",
        definition: {
          ar: "نافذة اختيار الجداول عند الاتصال.",
          en: "Window for choosing tables when connecting.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: connect\n-- Get Data > Text/CSV > Transform Data > check types > Close & Apply\n-- Default choice for this course: Import (fast, full DAX)",
    quiz: [
      {
        questionAr:
          "لوحة تنفيذية تُحدّث كل صباح ويجب أن تكون سريعة النقر. الوضع الأنسب؟",
        questionEn:
          "An executive dashboard refreshed each morning must be click-fast. Best mode?",
        optionsAr: ["DirectQuery", "Live إلى ملف Excel", "Import", "بلا اتصال"],
        optionsEn: [
          "DirectQuery",
          "Live to an Excel file",
          "Import",
          "No connection",
        ],
        answer: 2,
        explanationAr: "Import الأسرع تفاعلًا ولقطته اليومية كافية.",
        explanationEn:
          "Import is fastest interactively; a daily snapshot suffices.",
      },
      {
        questionAr: "لماذا Transform Data قبل Load؟",
        questionEn: "Why Transform Data before Load?",
        optionsAr: [
          "لأنه أسرع دائمًا",
          "لإلغاء الترخيص",
          "لحذف المصدر",
          "تنظيف الأنواع والأعمدة قبل دخول النموذج",
        ],
        optionsEn: [
          "Because it is always faster",
          "To remove licensing",
          "To delete the source",
          "Clean types and columns before entering the model",
        ],
        answer: 3,
        explanationAr: "التنظيف المبكر يمنع تلوث النموذج.",
        explanationEn: "Early cleaning prevents model pollution.",
      },
      {
        questionAr: "حساب اتصال التقارير بقاعدة الإنتاج يجب أن يكون؟",
        questionEn: "The reporting connection account to production should be?",
        optionsAr: [
          "قراءة فقط ومحدود الجداول",
          "مسؤولًا كاملًا",
          "حسابك الشخصي",
          "بلا كلمة مرور",
        ],
        optionsEn: [
          "Read-only and table-limited",
          "Full admin",
          "Your personal account",
          "Passwordless",
        ],
        answer: 0,
        explanationAr: "أقل امتياز ممكن لحساب التقارير.",
        explanationEn: "Least privilege for the reporting account.",
      },
      {
        questionAr: "عيب DirectQuery الأبرز عمليًا؟",
        questionEn: "DirectQuery's most practical drawback?",
        optionsAr: [
          "لا يعرض أرقامًا",
          "بطء وقيود وضغط على المصدر مع كل نقرة",
          "يحتاج Mac",
          "يحذف البيانات",
        ],
        optionsEn: [
          "It shows no numbers",
          "Slowness, limits, and source load on every click",
          "It needs a Mac",
          "It deletes data",
        ],
        answer: 1,
        explanationAr: "كل تفاعل استعلام جديد على المصدر.",
        explanationEn: "Every interaction is a new source query.",
      },
    ],
  },
  {
    slug: "power-query-cleaning-transforms",
    titleAr:
      "Power Query والتنظيف والتحويل (Power Query Cleaning and Transforms): خطوات قابلة لإعادة التشغيل",
    titleEn: "Power Query cleaning and transforms: re-runnable steps",
    summaryAr:
      "محرر Power Query ولغة M خلف الأزرار: أنواع، إزالة أعمدة وصفوف فارغة، استبدال قيم، تقسيم ودمج نصوص، فلترة، وخطوات مسجلة (Applied Steps) تُعاد تلقائيًا عند كل تحديث على بيانات قذرة مقصودة ثم تعود البطاقة 300.",
    summaryEn:
      "The Power Query editor and the M language behind the buttons: types, removing columns and blank rows, replacing values, splitting and merging text, filtering, and recorded Applied Steps that rerun automatically at every refresh—on deliberately dirty data, ending back at the 300 card.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query",
    objectivesAr: [
      "قراءة واجهة Power Query وخطوات Applied Steps وتعديلها.",
      "إصلاح الأنواع والقيم الفارغة والأخطاء دون حذف بيانات صالحة.",
      "استبدال قيم وتوحيد نصوص وتقسيم أعمدة ودمجها.",
      "فلترة صفوف وإزالة تكرار بمعيار مفتاح واضح.",
      "إثبات أن التنظيف يعيد الإجمالي إلى 300 حرفيًا.",
    ],
    objectivesEn: [
      "Read the Power Query interface and Applied Steps and edit them.",
      "Fix types, blanks, and errors without deleting valid data.",
      "Replace values, standardize text, split and merge columns.",
      "Filter rows and remove duplicates by a clear key criterion.",
      "Prove cleaning returns the total to exactly 300.",
    ],
    explanationAr: [
      "Power Query أداة تشكيل (ETL خفيف) داخل Desktop وExcel: كل نقرة زر تولّد خطوة بلغة M وتُسجل في Applied Steps بالترتيب. عند التحديث تُعاد الخطوات على البيانات الجديدة تلقائيًا؛ لذلك نظّف هنا لا يدويًا في Excel كل مرة. انقر أي خطوة لترى الجدول عندها، واحذف أو عدّل خطوة فيتغير ما بعدها.",
      "ترتيب تنظيف آمن: (1) ترقية الصف الأول عناوين إن لزم، (2) أنواع صحيحة، (3) إزالة أعمدة وصفوف فارغة، (4) توحيد نصوص (Trim/Clean/Capitalize) واستبدال قيم شاذة، (5) معالجة فارغ/أخطاء بقرار موثق، (6) فلترة وتكرار بمفتاح. لا تحذف صف خطأ قبل أن تعرف سببه؛ خطأ نوع قد يخفي مبيعات حقيقية.",
      "الفراغ (null) ليس صفرًا: عميل بلا منطقة يختفي من رسم المنطقة لكن إيراده في الإجمالي؛ استبدله بـ«Unknown» بوعي أو أبقه فارغًا ووثّق. الصفر سعرًا قد يكون هدية أو خطأ إدخال؛ القرار عملٌ لا أداة.",
    ],
    explanationEn: [
      "Power Query is the shaping tool (light ETL) inside Desktop and Excel: every button click generates an M-language step recorded in Applied Steps in order. On refresh the steps rerun on new data automatically; so clean here, not manually in Excel each time. Click any step to see the table then; delete or edit a step and what follows changes.",
      "Safe cleaning order: (1) promote first row to headers if needed, (2) correct types, (3) remove blank columns/rows, (4) standardize text (Trim/Clean/Capitalize) and replace odd values, (5) handle blanks/errors with a documented decision, (6) filter and deduplicate by key. Never delete an error row before knowing its cause; a type error may hide real sales.",
      "Blank (null) is not zero: a customer with no region vanishes from the region chart but its revenue stays in the total; replace with 'Unknown' deliberately or keep blank and document. A zero price may be a gift or entry error; the decision is business, not tool.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — بيانات قذرة تعود 300",
          en: "Start here: easy example first—dirty data returns to 300",
        },
        paragraphs: {
          ar: [
            "تخيل ملفًا فيه صف فارغ، و« north » بمسافات وحروف صغيرة، وسعر «50» كنص، وصف مكرر للطلب 1. خطواتك: Remove Blank Rows، وTrim ثم Capitalize Each Word لعمود Region فتصير North، وتحويل UnitPrice لرقم عشري، وRemove Duplicates على OrderID. بعد Close & Apply بطاقة الإيراد 300 لا 400 (التكرار) ولا أقل.",
            "كل خطوة ظهرت في Applied Steps باسم واضح؛ أعد تسمية الخطوات المهمة (Renamed step) ليفهمها زميلك بعد شهر. التنظيف الجيد قابل للقراءة كقصة.",
          ],
          en: [
            "Imagine a file with a blank row, ' north ' with spaces and lowercase, price '50' as text, and a duplicated row for order 1. Your steps: Remove Blank Rows; Trim then Capitalize Each Word on Region so it becomes North; convert UnitPrice to decimal; Remove Duplicates on OrderID. After Close & Apply the revenue card is 300, not 400 (the duplicate) and not less.",
            "Each step appeared in Applied Steps with a clear name; rename important steps so a colleague understands them in a month. Good cleaning reads like a story.",
          ],
        },
        code: {
          language: "powerquery",
          snippet:
            'let\n    Source = Csv.Document(File.Contents("sales.csv"),[Delimiter=",", Encoding=65001]),\n    Headers = Table.PromoteHeaders(Source),\n    Typed = Table.TransformColumnTypes(Headers,{{"Qty", Int64.Type},{"UnitPrice", type number}}),\n    Cleaned = Table.Distinct(Typed, {"OrderID"})\nin\n    Cleaned\n// Card after load: 300',
          explanation: {
            ar: "خطوات M: مصدر وعناوين وأنواع وإزالة تكرار بالمفتاح.",
            en: "M steps: source, headers, types, deduplicate by key.",
          },
          expectedOutput: "Card: 300",
        },
      },
      {
        title: {
          ar: "نصوص وتواريخ وأعمدة مشتقة",
          en: "Text, dates, and derived columns",
        },
        paragraphs: {
          ar: [
            "تقسيم عمود (Split Column) بالفاصلة يفصل «Sara, North» إلى عمودين، ودمج أعمدة (Merge Columns) يصنع تسمية عرض. عمود مخصص (Custom Column) بلغة M: ‏[Qty] * [UnitPrice]‎ يصنع Revenue في مرحلة التشكيل بدل DAX؛ اختر موضع الحساب بوعي: ما هو ثابت لكل صف ويمكن حسابه مبكرًا يخفف النموذج، وما يعتمد على فلترة المستخدم مكانه DAX.",
            "التواريخ: حوّل لنوع Date لا DateTime إن لم تحتج وقتًا، وانتبه لصيغ يوم/شهر ملتبسة (03/04) بحسب Locale المصدر؛ حدد Locale عند التحويل بدل تخمين الأداة.",
          ],
          en: [
            "Split Column by delimiter separates 'Sara, North' into two columns; Merge Columns makes a display label. A Custom Column in M, [Qty] * [UnitPrice], creates Revenue at shaping time instead of DAX; choose calculation placement deliberately: what is fixed per row and computable early lightens the model; what depends on user filtering belongs in DAX.",
            "Dates: convert to Date, not DateTime, if you do not need time, and watch ambiguous day/month formats (03/04) by source locale; specify the locale on conversion instead of letting the tool guess.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أين أنظّف أو أحسب؟",
            en: "Decision: where do I clean or calculate?",
          },
          headers: {
            ar: ["الحاجة", "الموضع", "لماذا"],
            en: ["Need", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إصلاح نوع وتوحيد اسم",
                "Power Query",
                "قبل دخول النموذج ويُعاد بالتحديث",
              ],
              cellsEn: [
                "Fix type, standardize name",
                "Power Query",
                "Before the model; reruns on refresh",
              ],
            },
            {
              cellsAr: [
                "إيراد صف ثابت Qty×Price",
                "Power Query أو عمود DAX",
                "ثابت لكل صف؛ المبكر أخف",
              ],
              cellsEn: [
                "Fixed row revenue Qty×Price",
                "Power Query or DAX column",
                "Fixed per row; earlier is lighter",
              ],
            },
            {
              cellsAr: [
                "نسبة من إجمالي مفلتر بالمستخدم",
                "DAX Measure",
                "تعتمد على سياق الفلترة",
              ],
              cellsEn: [
                "Share of user-filtered total",
                "DAX measure",
                "Depends on filter context",
              ],
            },
            {
              cellsAr: [
                "إصلاح مصدره الأصلي الخاطئ",
                "عند المصدر إن أمكن",
                "لا ترقّع كل تقرير على حدة",
              ],
              cellsEn: [
                "Fix the wrong original source",
                "At the source if possible",
                "Do not patch every report separately",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أخطاء وفارغ وتكرار: قرارات موثقة",
          en: "Errors, blanks, duplicates: documented decisions",
        },
        paragraphs: {
          ar: [
            "Keep Errors يعزل الصفوف الخاطئة لفحصها، وReplace Errors يستبدلها بقيمة قرار. إزالة تكرار بلا مفتاح قد تحذف طلبين شرعيين متطابقين؛ المفتاح OrderID هو المعيار. وثّق في وصف الاستعلام: ماذا حذفت ولماذا وكم صفًا.",
            "عدّ الصفوف قبل التنظيف وبعده عادة مهنية: 8 صفوف خام ← 6 نظيفة (فارغ ومكرر). إن لم تستطع تفسير الفرق فلا تنشر.",
          ],
          en: [
            "Keep Errors isolates bad rows for inspection; Replace Errors substitutes a decision value. Deduplicating without a key may delete two legitimate identical orders; OrderID is the criterion. Document in the query description: what you removed, why, and how many rows.",
            "Counting rows before and after cleaning is a professional habit: 8 raw rows → 6 clean (blank and duplicate). If you cannot explain the difference, do not publish.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: حذف أخطاء بصمت يخفي مبيعات",
            en: "Warning: silently deleting errors hides sales",
          },
          body: {
            ar: "صف بسعر «خمسون» نصًا عربيًا خطأ نوع لا طلب وهمي؛ إصلاحه يضيف إيرادًا حقيقيًا، وحذفه يقلل الإجمالي بصمت.",
            en: "A row priced with the word 'fifty' is a type error, not a fake order; fixing it adds real revenue, deleting it silently shrinks the total.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيف يدوي في Excel كل تحديث",
          en: "Mistake: manual Excel cleaning every refresh",
        },
        body: {
          ar: "عمل لا يُعاد ولا يُوثق؛ خطوات Power Query تُعاد تلقائيًا وتُقرأ.",
          en: "Work that neither reruns nor documents itself; Power Query steps rerun and are readable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Remove Duplicates بكل الأعمدة",
          en: "Mistake: Remove Duplicates on all columns",
        },
        body: {
          ar: "طلبان شرعيان متطابقان يُحذف أحدهما؛ حدد مفتاحًا كـOrderID.",
          en: "Two legitimate identical orders lose one; specify a key like OrderID.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استبدال كل فارغ بصفر",
          en: "Mistake: replacing every blank with zero",
        },
        body: {
          ar: "الفارغ معلومة مفقودة والصفر قيمة حقيقية؛ الخلط يشوه متوسطات ونسبًا.",
          en: "Blank is missing information; zero is a real value; mixing distorts averages and ratios.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: توحيد مناطق قذرة",
          en: "Exercise: standardize dirty regions",
        },
        prompt: {
          ar: "قيم Region: ‏«North» و« north » و«NORTH» و«South». اكتب خطوات التوحيد والنتيجة وعدد المناطق بعدها.",
          en: "Region values: 'North', ' north ', 'NORTH', 'South'. Write standardization steps, result, and region count after.",
        },
        requirements: {
          ar: ["اذكر ترتيب Trim وCase."],
          en: ["State Trim and case order."],
        },
        hint: {
          ar: "مسافات أولًا ثم حالة أحرف.",
          en: "Spaces first, then letter case.",
        },
        solution: {
          language: "powerquery",
          code: "// Transform > Format > Trim, then Capitalize Each Word\n// Result values: North, North, North, South\n// Distinct regions after cleaning: 2",
          explanation: {
            ar: "ثلاث صور لـNorth تصير قيمة واحدة؛ بلا توحيد يتفتت الرسم.",
            en: "Three spellings of North become one value; without it the chart fragments.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّ قبل وبعد",
          en: "Exercise: count before and after",
        },
        prompt: {
          ar: "ملف خام 10 صفوف: صف فارغ، ومكرر OrderID، وصف سعر نصي أصلحته. كم صفًا نظيفًا؟ وما أثر الإصلاح على الإجمالي؟",
          en: "Raw file 10 rows: one blank, one duplicate OrderID, one text-price row you fixed. How many clean rows? What is the fix's effect on the total?",
        },
        requirements: {
          ar: ["فسّر كل نقص."],
          en: ["Explain each reduction."],
        },
        hint: {
          ar: "الإصلاح لا ينقص صفًا.",
          en: "Fixing does not remove a row.",
        },
        solution: {
          language: "text",
          code: "Clean rows = 10 - 1 blank - 1 duplicate = 8\nFixed text-price row stays and adds its real revenue",
          explanation: {
            ar: "النقص مفسّر بالكامل والإصلاح يحفظ إيرادًا حقيقيًا.",
            en: "The reduction is fully explained; the fix preserves real revenue.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل نقرة خطوة M مسجلة تُعاد عند التحديث.",
      "أنواع ثم فراغ ثم نص ثم تكرار بمفتاح: ترتيب آمن.",
      "الفارغ ليس صفرًا والقرار موثق.",
      "حساب ثابت مبكرًا في Power Query، وسياقي في DAX.",
      "عدّ الصفوف قبل وبعد وفسّر الفرق أو لا تنشر.",
    ],
    takeawaysEn: [
      "Every click is a recorded M step rerun on refresh.",
      "Types, blanks, text, keyed duplicates: a safe order.",
      "Blank is not zero; the decision is documented.",
      "Fixed calculations early in Power Query; contextual ones in DAX.",
      "Count rows before/after and explain the difference, or do not publish.",
    ],
    glossary: [
      {
        term: "Power Query",
        definition: {
          ar: "أداة تشكيل البيانات بخطوات مسجلة.",
          en: "Data shaping tool with recorded steps.",
        },
      },
      {
        term: "Applied Steps",
        definition: {
          ar: "قائمة خطوات التحويل بالترتيب.",
          en: "Ordered list of transformation steps.",
        },
      },
      {
        term: "M language",
        definition: {
          ar: "لغة Power Query خلف الأزرار.",
          en: "Power Query language behind the buttons.",
        },
      },
      {
        term: "null",
        definition: {
          ar: "قيمة فارغة: معلومة مفقودة لا صفر.",
          en: "Blank value: missing information, not zero.",
        },
      },
      {
        term: "Custom Column",
        definition: {
          ar: "عمود مشتق بصيغة M لكل صف.",
          en: "Derived column from an M formula per row.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: Power Query cleaning\n-- Remove Blank Rows > Trim/Capitalize Region > fix types\n-- Remove Duplicates on OrderID > Close & Apply > Card = 300",
    quiz: [
      {
        questionAr: "بعد كل تحديث تعود المناطق القذرة. أين الإصلاح الدائم؟",
        questionEn:
          "After every refresh dirty regions return. Where is the permanent fix?",
        optionsAr: [
          "تعديل الرسم يدويًا",
          "حذف التقرير",
          "تغيير عنوان البطاقة",
          "خطوات Power Query تُعاد تلقائيًا",
        ],
        optionsEn: [
          "Manually editing the chart",
          "Deleting the report",
          "Renaming the card title",
          "Power Query steps that rerun automatically",
        ],
        answer: 3,
        explanationAr: "التشكيل المسجل يُعاد على البيانات الجديدة.",
        explanationEn: "Recorded shaping reruns on new data.",
      },
      {
        questionAr:
          "طلبان شرعيان بنفس العميل والمنتج والسعر لكن OrderID مختلف. Remove Duplicates الصحيح؟",
        questionEn:
          "Two legitimate orders, same customer/product/price, different OrderID. Correct deduplication?",
        optionsAr: [
          "بمفتاح OrderID فقط فيبقى الاثنان",
          "بكل الأعمدة فيُحذف واحد",
          "حذف الاثنين",
          "دمجهما بسعر مضاعف",
        ],
        optionsEn: [
          "By OrderID key only, so both stay",
          "By all columns, deleting one",
          "Delete both",
          "Merge them at double price",
        ],
        answer: 0,
        explanationAr: "المفتاح يميز الشرعي من المكرر.",
        explanationEn: "The key distinguishes legitimate from duplicate.",
      },
      {
        questionAr:
          "عميل بلا منطقة وإيراده 50. استبدال فارغه بصفر في عمود المنطقة؟",
        questionEn:
          "A customer with no region and revenue 50. Replacing its blank region with zero?",
        optionsAr: [
          "صحيح دائمًا",
          "خطأ؛ «Unknown» موثقة أو إبقاء فارغ بوعي",
          "يحذف إيراده من الإجمالي تلقائيًا",
          "يحوّله إلى North",
        ],
        optionsEn: [
          "Always correct",
          "Wrong; documented 'Unknown' or consciously keep blank",
          "Automatically removes its revenue from total",
          "Turns it into North",
        ],
        answer: 1,
        explanationAr: "الفارغ مفقود لا قيمة صفرية.",
        explanationEn: "Blank is missing, not a zero value.",
      },
      {
        questionAr: "بطاقة بعد التنظيف 400 بدل 300. أرجح سبب؟",
        questionEn:
          "Card after cleaning is 400 instead of 300. Most likely cause?",
        optionsAr: [
          "المنطقة موحدة",
          "النوع رقم عشري",
          "صف الطلب الأول المكرر (100) لم يُزل",
          "العنوان واضح",
        ],
        optionsEn: [
          "Region was standardized",
          "Type is decimal",
          "Duplicated order-1 row (100) was not removed",
          "Title is clear",
        ],
        answer: 2,
        explanationAr: "400-300=100 قيمة الصف المكرر تمامًا.",
        explanationEn: "400-300=100, exactly the duplicate row's value.",
      },
    ],
  },
];
