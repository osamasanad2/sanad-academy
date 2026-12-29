import type { CourseLesson } from "@/data/course-types";

export const cloudUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-cloud-computing",
    titleAr:
      "ما الحوسبة السحابية؟ (What Is Cloud Computing?): موارد عند الطلب بدل شراء خوادم",
    titleEn:
      "What is cloud computing? On-demand resources instead of buying servers",
    summaryAr:
      "مدخل الكورس: السحابة ليست «حاسوب شخص آخر» فقط، بل نموذج تشغيل: موارد حوسبة وتخزين وشبكات تُطلب ذاتيًا عبر الشبكة، وتتوسع وتنكمش مع الحمل، وتُدفع بقدر الاستخدام. نقارنها بالبنية المحلية (On-Premises) في التكلفة والسرعة والمسؤولية، ونفهم خصائصها الخمس الأساسية بتعريف NIST، ولماذا غيّرت طريقة بناء المنتجات من شراء عتاد مسبقًا إلى تجربة سريعة قابلة للقياس.",
    summaryEn:
      "Course entry: the cloud is not merely 'someone else's computer' but an operating model—compute, storage, and network resources requested self-service over the network, scaling up and down with load, paid by use. We compare it with on-premises in cost, speed, and responsibility, and learn the five essential characteristics in the NIST definition and why it changed product building from buying hardware upfront to fast, measurable experimentation.",
    duration: "55 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/145/final",
    prerequisitesAr: [
      "يفترض معرفة أساسية بما يفعله الخادم (Server) والموقع وتطبيق الويب.",
      "لا حاجة لحساب سحابي مدفوع؛ كل الأمثلة حسابات ومحاكاة آمنة بلا تكلفة.",
      "سنستخدم أسماء AWS وAzure وGoogle Cloud كأمثلة لمزودين، والمفاهيم تنطبق على الجميع.",
    ],
    prerequisitesEn: [
      "Assumes basic knowledge of what a server, website, and web app do.",
      "No paid cloud account needed; every example is a safe, zero-cost calculation or simulation.",
      "AWS, Azure, and Google Cloud appear as example providers; the concepts apply to all.",
    ],
    objectivesAr: [
      "تعريف الحوسبة السحابية بخصائص NIST الخمس وشرح كل خاصية بمثال.",
      "المقارنة بين البنية المحلية والسحابة في التكلفة والسرعة والتحكم والمخاطر.",
      "التمييز بين المرونة (Elasticity) وقابلية التوسع (Scalability) والتوفر العالي.",
      "تقدير متى تكون السحابة أرخص ومتى قد تكون أغلى من امتلاك العتاد.",
      "رسم رحلة طلب واحد من مستخدم إلى تطبيق مستضاف سحابيًا.",
    ],
    objectivesEn: [
      "Define cloud computing by the five NIST characteristics, explaining each with an example.",
      "Compare on-premises and cloud in cost, speed, control, and risk.",
      "Distinguish elasticity, scalability, and high availability.",
      "Estimate when cloud is cheaper and when it can cost more than owning hardware.",
      "Trace one request's journey from a user to a cloud-hosted app.",
    ],
    explanationAr: [
      "في النموذج التقليدي تشتري الشركة خوادم قبل أن تعرف حجم الطلب: تدفع مقدمًا (CapEx)، وتنتظر التوريد والتركيب، ثم تتحمل الكهرباء والتبريد والصيانة واستبدال الأعطال. إذا جاء طلب أقل من المتوقع بقي العتاد خاملًا، وإذا جاءت ذروة مفاجئة سقط الموقع لأن السعة ثابتة. السحابة تقلب المعادلة: تستأجر السعة من مراكز بيانات ضخمة لمزود (Cloud Provider) عبر واجهة ويب أو API، وتدفع تشغيليًا (OpEx) بقدر ما تستهلك فعلًا.",
      "يعرّف معهد NIST السحابة بخمس خصائص أساسية: خدمة ذاتية عند الطلب (On-Demand Self-Service) تطلق بها الموارد دون مكالمة بشرية؛ وصول واسع عبر الشبكة (Broad Network Access) من أي جهاز؛ تجميع الموارد (Resource Pooling) حيث يتشارك عملاء كثيرون البنية نفسها بعزل منطقي؛ مرونة سريعة (Rapid Elasticity) توسعًا وانكماشًا خلال دقائق؛ وخدمة مقاسة (Measured Service) تُحسب وتُفوتر بدقة. غياب خاصية منها يعني غالبًا استضافة تقليدية لا سحابة حقيقية.",
      "المرونة ليست مجرد «خادم كبير»: هي مطابقة السعة للطلب لحظة بلحظة. متجر إلكتروني قد يحتاج عشرة خوادم في تخفيضات الجمعة وواحدًا فجر الثلاثاء؛ في السحابة يدفع عن الذروة ساعات لا سنة كاملة. لكن المرونة لا تحدث سحرًا: يجب تصميم التطبيق عديم الحالة (Stateless) قدر الإمكان، وفصل البيانات عن خوادم التطبيق، وضبط التوسع التلقائي (Auto Scaling) بحدود وميزانية، وإلا توسع خطأ أو هجوم ليصنع فاتورة ضخمة.",
      "السحابة ليست أرخص دائمًا ولا أسرع دائمًا: أحمال ثابتة ضخمة تعمل 24/7 سنوات قد تكون أرخص على عتاد مملوك، وبيانات حساسة أو زمن استجابة محلي صارم قد يفرضان بقاءً محليًا أو هجينًا. قيمة السحابة الأكبر هي السرعة والخيارات: تجربة في ساعة بدل شراء في شهر، وخدمات مدارة لقواعد البيانات والذكاء الاصطناعي والأمن جاهزة فورًا. القرار الهندسي يقارن التكلفة الكلية والمخاطر وسرعة التعلم، لا سعر الخادم وحده.",
    ],
    explanationEn: [
      "Traditionally a company buys servers before knowing demand: it pays upfront (CapEx), waits for delivery and installation, then carries power, cooling, maintenance, and failure replacement. If demand is lower than expected the hardware idles; if a sudden peak arrives the site falls because capacity is fixed. The cloud flips this: you rent capacity from a provider's huge data centers via a web console or API and pay operationally (OpEx) for what you actually consume.",
      "NIST defines cloud by five essential characteristics: on-demand self-service to launch resources without a human phone call; broad network access from any device; resource pooling where many customers share the same infrastructure with logical isolation; rapid elasticity scaling out and in within minutes; and measured service that is metered and billed precisely. Missing one usually means traditional hosting, not true cloud.",
      "Elasticity is not just 'a big server': it matches capacity to demand moment by moment. An online store may need ten servers during Friday sales and one at dawn on Tuesday; in the cloud it pays for the peak for hours, not a full year. But elasticity is not magic: the app should be as stateless as possible, data separated from app servers, and auto scaling bounded by limits and budget—otherwise a bug or attack scales into a huge bill.",
      "Cloud is not always cheaper or faster: huge steady 24/7 workloads running for years can be cheaper on owned hardware, and sensitive data or strict local latency may require on-premises or hybrid. Cloud's biggest value is speed and options: experimenting in an hour instead of purchasing in a month, with managed database, AI, and security services ready instantly. The engineering decision compares total cost, risk, and learning speed—not server price alone.",
    ],
    sections: [
      {
        title: {
          ar: "الخصائص الخمس على مثال متجر صغير",
          en: "The five characteristics on a small store example",
        },
        paragraphs: {
          ar: [
            "متجر يطلق خادمًا افتراضيًا من لوحة التحكم في دقائق (خدمة ذاتية)، ويديره من هاتفه (وصول واسع)، على عتاد يتشاركه آلاف العملاء دون أن يرى بياناتهم (تجميع موارد مع عزل). في موسم التخفيضات يتوسع تلقائيًا من خادمين إلى ثمانية ثم يعود (مرونة)، وتظهر الفاتورة مفصلة بالساعة والجيجابايت والطلبات (خدمة مقاسة).",
            "لاحظ أن كل خاصية قرار تصميم عندك أيضًا: الخدمة الذاتية بلا ضوابط تعني موارد منسية تعمل وتُفوتر؛ والمرونة بلا حدود تعني فاتورة مفتوحة. لذلك يقترن كل إطلاق بوسوم (Tags) للمالك والبيئة، وتنبيه ميزانية، وتاريخ مراجعة أو حذف.",
          ],
          en: [
            "A store launches a virtual server from the console in minutes (self-service), manages it from a phone (broad access), on hardware shared by thousands of customers without seeing their data (pooling with isolation). During sales it auto-scales from two servers to eight and back (elasticity), and the bill itemizes hours, gigabytes, and requests (measured service).",
            "Note each characteristic is also your design decision: self-service without controls means forgotten resources running and billing; elasticity without limits means an open-ended bill. So every launch pairs with owner/environment tags, a budget alert, and a review or deletion date.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Elasticity simulation: capacity follows demand, cost follows capacity\ndemand = [1, 1, 2, 4, 8, 8, 3, 1]  # servers needed per hour\nprice_per_server_hour = 0.10\ncloud_cost = sum(demand) * price_per_server_hour\nfixed_cost = max(demand) * len(demand) * price_per_server_hour\nprint(f'cloud (elastic): ${cloud_cost:.2f}')\nprint(f'fixed peak capacity: ${fixed_cost:.2f}')",
          explanation: {
            ar: "المحاكاة تقارن دفع الذروة دائمًا بدفع الطلب الفعلي.",
            en: "The simulation compares always paying for peak vs paying for actual demand.",
          },
          expectedOutput: "cloud (elastic): $2.80\nfixed peak capacity: $6.40",
        },
        table: {
          title: {
            ar: "قرار: سحابة أم بنية محلية أم هجين؟",
            en: "Decision: cloud, on-premises, or hybrid?",
          },
          headers: {
            ar: ["العامل", "السحابة (Cloud)", "المحلي (On-Premises)"],
            en: ["Factor", "Cloud", "On-premises"],
          },
          rows: [
            {
              cellsAr: ["بدء التشغيل", "دقائق إلى ساعات", "أسابيع شراء وتركيب"],
              cellsEn: [
                "Time to start",
                "Minutes to hours",
                "Weeks of buying and installing",
              ],
            },
            {
              cellsAr: [
                "التكلفة",
                "تشغيلية بقدر الاستخدام",
                "رأسمالية مقدمة + تشغيل",
              ],
              cellsEn: [
                "Cost",
                "Operational, pay per use",
                "Upfront capital + operations",
              ],
            },
            {
              cellsAr: [
                "الذروات",
                "توسع وانكماش سريع",
                "سعة ثابتة تُشترى للذروة",
              ],
              cellsEn: [
                "Peaks",
                "Fast scale out and in",
                "Fixed capacity bought for peak",
              ],
            },
            {
              cellsAr: [
                "التحكم والامتثال",
                "مشترك مع المزود ومناطق محددة",
                "تحكم فيزيائي كامل",
              ],
              cellsEn: [
                "Control & compliance",
                "Shared with provider, chosen regions",
                "Full physical control",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: «السحابة» مراكز بيانات حقيقية",
            en: "Note: the 'cloud' is real data centers",
          },
          body: {
            ar: "خلف كل خدمة سحابية مبانٍ وكهرباء وتبريد وألياف ومهندسون؛ أنت تستأجر نتيجة عملهم لا تلغي الفيزياء، ولذلك تهم المنطقة والمسافة والطاقة.",
            en: "Behind every cloud service are buildings, power, cooling, fiber, and engineers; you rent the result of their work, not repeal physics—which is why region, distance, and energy matter.",
          },
        },
      },
      {
        title: {
          ar: "من شراء العتاد إلى استئجار النتيجة: CapEx وOpEx",
          en: "From buying hardware to renting outcomes: CapEx and OpEx",
        },
        paragraphs: {
          ar: [
            "المصروف الرأسمالي (CapEx) شراء أصل يستهلك عبر سنوات: خوادم وشبكات وتراخيص. المصروف التشغيلي (OpEx) دفع دوري مقابل خدمة: ساعات حوسبة وتخزين ونقل بيانات. التحول إلى OpEx يحرر سيولة البداية ويحول المخاطرة: المزود يتحمل عطل العتاد وتقادمه، وأنت تتحمل قرارات الحجم والاستخدام. شركة ناشئة تفضل غالبًا OpEx لتجرب بسرعة؛ مؤسسة بحمل ثابت ضخم قد تخلط النموذجين.",
            "الفاتورة السحابية مفصلة لدرجة خطرة ومفيدة معًا: كل ساعة وجيجابايت وطلب له سعر، فتستطيع ربط التكلفة بميزة أو عميل، لكن موردًا منسيًا واحدًا يعمل شهرًا بصمت. عادة المحترفين: تنبيه ميزانية من أول يوم، ومراجعة أسبوعية للموارد الخاملة، وحذف بيئات التجربة تلقائيًا.",
          ],
          en: [
            "Capital expenditure (CapEx) buys an asset consumed over years: servers, networks, licenses. Operational expenditure (OpEx) pays periodically for a service: compute hours, storage, data transfer. Moving to OpEx frees initial cash and shifts risk: the provider bears hardware failure and obsolescence, you bear sizing and usage decisions. A startup usually prefers OpEx to experiment fast; an enterprise with huge steady load may mix both.",
            "The cloud bill is detailed to a degree both dangerous and useful: every hour, gigabyte, and request has a price, so you can tie cost to a feature or customer—but one forgotten resource runs silently for a month. Professional habit: a budget alert from day one, weekly review of idle resources, and automatic deletion of experiment environments.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# CapEx vs OpEx over 12 months for a small workload\nserver_price = 2400          # buy once\npower_maint_monthly = 60     # electricity + maintenance\ncloud_monthly = 145          # pay per use\ncapex_year = server_price + power_maint_monthly * 12\nopex_year = cloud_monthly * 12\nprint('own year 1:', capex_year, '| cloud year 1:', opex_year)\nprint('break-even month:', round(server_price / (cloud_monthly - power_maint_monthly), 1))",
          explanation: {
            ar: "حساب بسيط يوضح أن الأرخص يعتمد على الأفق الزمني والاستخدام.",
            en: "A simple calculation shows the cheaper option depends on time horizon and usage.",
          },
          expectedOutput: "own year 1: 3120 | cloud year 1: 1740\nbreak-even month: 28.2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احسب التكلفة الكلية لا سعر الخادم",
            en: "Tip: compute total cost, not server price",
          },
          body: {
            ar: "أضف الكهرباء والتبريد والمساحة ووقت المهندسين والأعطال والتراخيص إلى المحلي، وأضف نقل البيانات والدعم والخدمات المدارة إلى السحابة، ثم قارن.",
            en: "Add power, cooling, space, engineer time, failures, and licenses to on-premises; add data transfer, support, and managed services to cloud; then compare.",
          },
        },
      },
      {
        title: {
          ar: "رحلة طلب واحد إلى تطبيق سحابي",
          en: "One request's journey to a cloud app",
        },
        paragraphs: {
          ar: [
            "يكتب المستخدم عنوان موقعك، فيترجم DNS الاسم إلى عنوان موزع أحمال (Load Balancer) في أقرب منطقة، فيمرر الطلب عبر جدار حماية سحابي إلى خادم تطبيق سليم من مجموعة متوسعة، يقرأ بياناته من قاعدة مدارة، ويعيد الرد خلال أجزاء من الثانية. كل محطة خدمة يمكن قياسها وتوسيعها واستبدالها مستقلًا، وهذا هو جوهر البناء السحابي: مكونات صغيرة مدارة تتصل بعقود واضحة.",
            "إذا سقط خادم تطبيق واحد، يكتشف فحص الصحة (Health Check) ذلك ويخرجه من التوزيع ويطلق بديلًا، فيستمر الموقع. التوفر العالي (High Availability) ليس خادمًا لا يسقط أبدًا، بل نظامًا يستمر رغم سقوط أجزائه. هذا التفكير — افتراض الفشل والتصميم حوله — أهم مهارة سحابية على الإطلاق.",
          ],
          en: [
            "The user types your site address; DNS translates the name to a load balancer in the nearest region, which passes the request through a cloud firewall to a healthy app server in a scaling group; it reads data from a managed database and returns the response in fractions of a second. Each station is a service that can be measured, scaled, and replaced independently—the essence of cloud building: small managed components connected by clear contracts.",
            "If one app server falls, the health check detects it, removes it from rotation, and launches a replacement, so the site stays up. High availability is not a server that never fails, but a system that continues despite part failures. This thinking—assume failure and design around it—is the most important cloud skill of all.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Trace the public path to a site you own (read-only diagnostics)\ndig +short example.com        # DNS answer\ncurl -sI https://example.com | head -5   # response headers + status\n# In your cloud console, map each hop: DNS -> load balancer -> app -> database",
          explanation: {
            ar: "تشخيص قراءة فقط يربط الاسم بالعنوان بالرد.",
            en: "Read-only diagnostics linking name to address to response.",
          },
          expectedOutput: "93.184.215.14",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خادم واحد في السحابة ليس توفرًا عاليًا",
            en: "Warning: one cloud server is not high availability",
          },
          body: {
            ar: "نقل خادم وحيد كما هو إلى السحابة (Lift and Shift) يعطيك فاتورة جديدة ونقطة فشل واحدة قديمة؛ التوفر يأتي من التكرار عبر مناطق توفر وفحوص صحة وبيانات مدارة.",
            en: "Lifting a single server as-is into the cloud gives you a new bill and the same single point of failure; availability comes from redundancy across availability zones, health checks, and managed data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: السحابة أرخص دائمًا",
          en: "Mistake: cloud is always cheaper",
        },
        body: {
          ar: "حمل ثابت ضخم يعمل سنوات بلا ذروات قد يكلف سحابيًا أكثر من عتاد مملوك؛ قارن بالأرقام لا بالشعارات.",
          en: "A huge steady load running for years without peaks can cost more in cloud than owned hardware; compare with numbers, not slogans.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: السحابة آمنة تلقائيًا",
          en: "Mistake: cloud is automatically secure",
        },
        body: {
          ar: "المزود يؤمّن البنية، وأنت تؤمّن حسابك وبياناتك وصلاحياتك؛ تخزين عام مفتوح خطؤك لا خطأ المزود.",
          en: "The provider secures the infrastructure; you secure your account, data, and permissions. Open public storage is your error, not the provider's.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: المرونة تحدث وحدها",
          en: "Mistake: elasticity happens by itself",
        },
        body: {
          ar: "تطبيق يحتفظ بالجلسات والملفات على خادم واحد لا يتوسع مهما فعلت المنصة؛ التصميم عديم الحالة شرط.",
          en: "An app keeping sessions and files on one server cannot scale whatever the platform does; stateless design is a prerequisite.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف الخصائص الخمس",
          en: "Exercise: classify the five characteristics",
        },
        prompt: {
          ar: "لخمسة مواقف: إطلاق خادم من لوحة تحكم، فاتورة بالساعة، توسع تلقائي في ذروة، إدارة من هاتف، عزل بيانات عملاء على عتاد مشترك — سمِّ خاصية NIST لكل موقف.",
          en: "For five situations—launching a server from a console, hourly billing, auto-scaling at peak, managing from a phone, isolating customer data on shared hardware—name the NIST characteristic for each.",
        },
        requirements: {
          ar: ["خمسة مواقف مصنفة صحيحة مع تعليل سطر لكل منها."],
          en: [
            "All five correctly classified with a one-line justification each.",
          ],
        },
        hint: {
          ar: "تذكّر ترتيب التعريف: ذاتية، وصول، تجميع، مرونة، قياس.",
          en: "Recall the definition order: self-service, access, pooling, elasticity, measured.",
        },
        solution: {
          language: "bash",
          code: "cat > nist.txt <<'EOF'\nconsole launch        -> on-demand self-service\nhourly bill           -> measured service\nauto-scale at peak    -> rapid elasticity\nmanage from phone     -> broad network access\nisolated shared HW    -> resource pooling\nEOF\ncat nist.txt",
          explanation: {
            ar: "التصنيف يربط التعريف النظري بمواقف تشغيلية يومية.",
            en: "Classification ties the theoretical definition to daily operational situations.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب كلفة ذروة أسبوعية",
          en: "Exercise: compute a weekly peak cost",
        },
        prompt: {
          ar: "موقع يحتاج خادمًا واحدًا 20 ساعة يوميًا و6 خوادم 4 ساعات ذروة، بسعر 0.12 دولار للخادم/ساعة. احسب كلفة الأسبوع مرنًا مقابل 6 خوادم دائمة.",
          en: "A site needs 1 server for 20 hours daily and 6 servers for 4 peak hours, at $0.12 per server-hour. Compute the weekly cost elastic vs 6 permanent servers.",
        },
        requirements: {
          ar: ["حساب صحيح للنموذجين ونسبة التوفير."],
          en: ["Correct calculation for both models and the saving ratio."],
        },
        hint: {
          ar: "اجمع ساعات-الخوادم أولًا ثم اضرب بالسعر.",
          en: "Sum server-hours first, then multiply by price.",
        },
        solution: {
          language: "python",
          code: "elastic_day = 1*20 + 6*4\nfixed_day = 6*24\nprice = 0.12\nprint('elastic/week $', round(elastic_day*7*price,2))\nprint('fixed/week   $', round(fixed_day*7*price,2))\nprint('saving %', round(100*(1-elastic_day/fixed_day),1))",
          explanation: {
            ar: "المرونة توفر هنا أكثر من ثلثي الكلفة لأن الذروة قصيرة.",
            en: "Elasticity saves over two-thirds here because the peak is short.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السحابة نموذج تشغيل: ذاتي، شبكي، مجمّع، مرن، مقاس.",
      "المرونة تطابق السعة مع الطلب فتدفع عن الذروة ساعات لا سنة.",
      "CapEx شراء مقدم وOpEx دفع بقدر الاستخدام؛ الأرخص يعتمد على الحمل والأفق.",
      "التوفر العالي نظام يستمر رغم سقوط أجزائه لا خادم لا يسقط.",
      "الأمن والتكلفة مسؤوليتك في التصميم والضبط مهما كان المزود.",
    ],
    takeawaysEn: [
      "Cloud is an operating model: self-service, networked, pooled, elastic, measured.",
      "Elasticity matches capacity to demand, so you pay for peaks for hours, not a year.",
      "CapEx is upfront buying, OpEx is pay-per-use; cheaper depends on load and horizon.",
      "High availability is a system continuing despite part failures, not a server that never falls.",
      "Security and cost are your design and configuration responsibility whoever the provider is.",
    ],
    glossary: [
      {
        term: "الحوسبة السحابية (Cloud Computing)",
        definition: {
          ar: "نموذج موارد عند الطلب عبر الشبكة بمرونة وقياس.",
          en: "On-demand networked resources with elasticity and metering.",
        },
      },
      {
        term: "المرونة (Elasticity)",
        definition: {
          ar: "توسع السعة وانكماشها مع الطلب تلقائيًا.",
          en: "Capacity scaling out and in automatically with demand.",
        },
      },
      {
        term: "تجميع الموارد (Resource Pooling)",
        definition: {
          ar: "مشاركة بنية واحدة بين عملاء بعزل منطقي.",
          en: "Many customers sharing one infrastructure with logical isolation.",
        },
      },
      {
        term: "المصروف التشغيلي (OpEx)",
        definition: {
          ar: "دفع دوري مقابل خدمة بقدر الاستخدام.",
          en: "Periodic payment for a service by usage.",
        },
      },
      {
        term: "التوفر العالي (High Availability)",
        definition: {
          ar: "استمرار الخدمة رغم فشل مكونات فردية.",
          en: "Service continuing despite individual component failures.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Elasticity vs fixed capacity cost\n\ndemand=[1,1,2,4,8,8,3,1]\nprice=0.10\nprint('elastic $',round(sum(demand)*price,2))\nprint('fixed   $',round(max(demand)*len(demand)*price,2))",
    quiz: [
      {
        questionAr:
          "متجر يدفع عن 8 خوادم 4 ساعات ذروة فقط ثم يعود لخادم. أي خاصية NIST؟",
        questionEn:
          "A store pays for 8 servers only during 4 peak hours, then returns to one. Which NIST characteristic?",
        optionsAr: [
          "المرونة السريعة (Rapid Elasticity)",
          "تجميع الموارد",
          "الوصول الواسع",
          "الخدمة الذاتية",
        ],
        optionsEn: [
          "Rapid elasticity",
          "Resource pooling",
          "Broad network access",
          "On-demand self-service",
        ],
        answer: 0,
        explanationAr: "توسع وانكماش مع الطلب هو تعريف المرونة.",
        explanationEn:
          "Scaling out and in with demand is the definition of elasticity.",
      },
      {
        questionAr: "أي حمل قد يكون أرخص على عتاد مملوك منه سحابيًا؟",
        questionEn:
          "Which load may be cheaper on owned hardware than in cloud?",
        optionsAr: [
          "موقع موسمي بذروات قصيرة",
          "حمل ثابت ضخم يعمل 24/7 سنوات بلا ذروات",
          "تجربة أسبوع واحد",
          "تطبيق يبدأ بصفر مستخدمين",
        ],
        optionsEn: [
          "A seasonal site with short peaks",
          "A huge steady 24/7 load running for years without peaks",
          "A one-week experiment",
          "An app starting with zero users",
        ],
        answer: 1,
        explanationAr: "بلا ذروات ولا تجريب تضعف مزايا المرونة وسرعة البدء.",
        explanationEn:
          "Without peaks or experimentation, elasticity and fast-start advantages weaken.",
      },
      {
        questionAr:
          "سقط خادم تطبيق وبقي الموقع يعمل لأن بديلًا أُطلق تلقائيًا. هذا مثال على؟",
        questionEn:
          "An app server fell yet the site stayed up because a replacement launched automatically. This is?",
        optionsAr: [
          "خادم لا يتعطل أبدًا",
          "نسخ احتياطي أسبوعي",
          "التوفر العالي بتصميم يفترض الفشل",
          "تشفير البيانات",
        ],
        optionsEn: [
          "A server that never fails",
          "Weekly backup",
          "High availability by design that assumes failure",
          "Data encryption",
        ],
        answer: 2,
        explanationAr: "الاستمرار رغم فشل جزء هو جوهر التوفر العالي.",
        explanationEn:
          "Continuing despite a part failing is the essence of high availability.",
      },
      {
        questionAr:
          "فاتورة سحابية انفجرت بسبب موارد تجربة منسية تعمل شهرًا. الدرس؟",
        questionEn:
          "A cloud bill exploded from forgotten experiment resources running a month. The lesson?",
        optionsAr: [
          "السحابة لا تصلح للتجريب",
          "إيقاف المراقبة",
          "شراء خوادم فورًا",
          "تنبيه ميزانية ووسوم وحذف تلقائي من أول يوم",
        ],
        optionsEn: [
          "Cloud is unfit for experimentation",
          "Stop monitoring",
          "Buy servers immediately",
          "Budget alerts, tags, and automatic deletion from day one",
        ],
        answer: 3,
        explanationAr: "الخدمة المقاسة تحتاج حوكمة: ميزانية ووسوم وتنظيف.",
        explanationEn:
          "Measured service needs governance: budgets, tags, and cleanup.",
      },
    ],
  },
  {
    slug: "service-models-iaas-paas-saas",
    titleAr: "نماذج الخدمة (IaaS وPaaS وSaaS): من يدير ماذا؟",
    titleEn: "Service models (IaaS, PaaS, SaaS): who manages what?",
    summaryAr:
      "ثلاثة نماذج رئيسية تحدد كم تدير أنت وكم يدير المزود: البنية كخدمة (IaaS) خوادم افتراضية تدير نظامها، والمنصة كخدمة (PaaS) تنشر كودك فقط، والبرمجيات كخدمة (SaaS) تطبيق جاهز تستخدمه. نضيف الحوسبة بلا خادم (Serverless) والوظائف كخدمة (FaaS)، ونبني جدول مسؤولية مشتركة يقرر النموذج المناسب لكل عبء عمل بموازنة التحكم والسرعة والتكلفة.",
    summaryEn:
      "Three main models decide how much you manage versus the provider: Infrastructure as a Service (IaaS) virtual servers whose OS you manage, Platform as a Service (PaaS) where you only deploy code, and Software as a Service (SaaS) a ready app you use. We add serverless and Functions as a Service (FaaS), and build a shared-responsibility table to choose the right model per workload balancing control, speed, and cost.",
    duration: "55 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/145/final",
    prerequisitesAr: [
      "الدرس السابق: خصائص السحابة الخمس والمرونة.",
      "أمثلة مألوفة: Gmail نموذج SaaS، وخادم افتراضي IaaS، ونشر تطبيق على منصة PaaS.",
      "لا حساب مدفوع مطلوب؛ المقارنات تصميمية وحسابية.",
    ],
    prerequisitesEn: [
      "Previous lesson: the five cloud characteristics and elasticity.",
      "Familiar examples: Gmail is SaaS, a virtual server is IaaS, deploying an app to a platform is PaaS.",
      "No paid account needed; comparisons are design and calculation based.",
    ],
    objectivesAr: [
      "شرح IaaS وPaaS وSaaS وFaaS بمثال واقعي لكل نموذج.",
      "تحديد مسؤولياتك ومسؤوليات المزود في كل نموذج بدقة.",
      "اختيار النموذج المناسب لعبء عمل بمعايير تحكم وسرعة وتكلفة وامتثال.",
      "فهم متى تكون الحوسبة بلا خادم أرخص ومتى تصبح أغلى أو مقيدة.",
      "تجنب فخ الارتباط بالمزود (Vendor Lock-in) بوعي لا بخوف.",
    ],
    objectivesEn: [
      "Explain IaaS, PaaS, SaaS, and FaaS with a real example of each.",
      "Pin down your responsibilities vs the provider's in each model.",
      "Choose the right model for a workload by control, speed, cost, and compliance.",
      "Understand when serverless is cheaper and when it becomes costlier or constraining.",
      "Avoid the vendor lock-in trap with awareness, not fear.",
    ],
    explanationAr: [
      "تخيل السكن: IaaS تستأجر أرضًا وبنية أساسية وتبني بيتك وتديره؛ PaaS تستأجر شقة مفروشة بالمرافق وتضع أثاثك؛ SaaS تقيم في فندق كل شيء جاهز. تقنيًا: في IaaS يعطيك المزود حوسبة وتخزينًا وشبكة افتراضية وأنت تدير نظام التشغيل والتحديثات والتطبيق. في PaaS يدير المزود نظام التشغيل وبيئة التشغيل والتوسع، وأنت تنشر الكود والبيانات. في SaaS يدير المزود كل شيء وأنت تستخدم التطبيق وتضبط إعداداته وبياناتك.",
      "الحوسبة بلا خادم (Serverless) امتداد لفكرة PaaS: تكتب وظائف صغيرة (Functions) تستجيب لأحداث — طلب HTTP، رفع ملف، رسالة قائمة — والمنصة تشغلها وتوسعها وتصفرها عند الخمول فتدفع عن زمن التنفيذ فقط. أمثلة: AWS Lambda وAzure Functions وGoogle Cloud Functions. قوتها في الأحمال المتقطعة والمتفجرة، وحدودها في زمن بدء بارد (Cold Start)، وحدود زمن تنفيذ، وصعوبة مهام طويلة أو حالة محلية.",
      "لا يوجد نموذج «أفضل» مطلقًا؛ توجد مقايضة تحكم مقابل سرعة. تحتاج نظام تشغيل خاصًا أو برمجية قديمة؟ IaaS. فريق صغير يريد نشر تطبيق ويب قياسي بسرعة؟ PaaS. بريد واجتماعات ومحاسبة جاهزة؟ SaaS. معالجة صور عند الرفع فقط؟ وظائف بلا خادم. كثير من الأنظمة الحقيقية خليط: SaaS للبريد، وPaaS للتطبيق، وIaaS لمكون خاص، ووظائف للأحداث.",
      "كلما صعدت في النماذج قلّ عملك التشغيلي وزاد ارتباطك بواجهات المزود (Vendor Lock-in). الارتباط ليس شرًا مطلقًا: خدمات مدارة مميزة تسرّعك سنوات، ونقلها لاحقًا ممكن بكلفة. الحكمة أن تختار بوعي: استخدم معايير مفتوحة حيث يسهل (حاويات، SQL قياسي، S3-compatible)، ووثّق قرارات الارتباط وكلفتها، ولا تبنِ تجريدات معقدة «لأجل قابلية النقل» قبل أن تحتاجها فعلًا.",
    ],
    explanationEn: [
      "Imagine housing: IaaS rents land and utilities—you build and manage the house; PaaS rents a serviced apartment—you add furniture; SaaS is a hotel—everything ready. Technically: in IaaS the provider gives virtual compute, storage, and network; you manage the OS, patching, and app. In PaaS the provider manages OS, runtime, and scaling; you deploy code and data. In SaaS the provider manages everything; you use the app and configure settings and your data.",
      "Serverless extends PaaS: you write small functions responding to events—an HTTP request, a file upload, a queue message—and the platform runs, scales, and zeroes them when idle, so you pay only for execution time. Examples: AWS Lambda, Azure Functions, Google Cloud Functions. Its strength is intermittent, bursty load; its limits are cold starts, execution-time caps, and difficulty with long tasks or local state.",
      "No model is absolutely 'best'; there is a control-versus-speed trade-off. Need a special OS or legacy software? IaaS. A small team shipping a standard web app fast? PaaS. Ready email, meetings, accounting? SaaS. Image processing only on upload? Serverless functions. Many real systems mix: SaaS for mail, PaaS for the app, IaaS for a special component, functions for events.",
      "The higher you climb the models, the less operational work you do and the more you bind to provider interfaces (vendor lock-in). Lock-in is not absolute evil: distinctive managed services accelerate you for years, and moving later is possible at a cost. Wisdom is choosing consciously: use open standards where easy (containers, standard SQL, S3-compatible storage), document lock-in decisions and their cost, and do not build complex abstractions 'for portability' before you truly need them.",
    ],
    sections: [
      {
        title: {
          ar: "جدول المسؤولية: من يدير ماذا؟",
          en: "Responsibility table: who manages what?",
        },
        paragraphs: {
          ar: [
            "اقرأ الجدول من الأسفل: المزود دائمًا يدير العتاد والافتراضية والشبكة الفيزيائية. في IaaS تصعد مسؤوليتك لنظام التشغيل فما فوق؛ في PaaS تبدأ من الكود والبيانات؛ في SaaS تبقى بياناتك وصلاحيات مستخدميك وإعداداتك مسؤوليتك دائمًا. أكثر حوادث السحابة ليست اختراق مزود، بل صلاحية مفتوحة أو تخزين عام ضبطه العميل خطأ.",
            "عند تقييم أي خدمة اسأل ثلاثة أسئلة: ما الذي يديره المزود عني فعلًا؟ ما الذي يبقى عليّ؟ وما الذي يحدث عند الفشل أو المغادرة؟ إجابات موثقة في اتفاقية مستوى الخدمة (SLA) ووثائق المسؤولية المشتركة، لا في صفحة التسويق.",
          ],
          en: [
            "Read the table bottom-up: the provider always manages hardware, virtualization, and physical network. In IaaS your responsibility starts at the OS upward; in PaaS at code and data; in SaaS your data, user permissions, and settings remain yours always. Most cloud incidents are not provider breaches but open permissions or public storage the customer misconfigured.",
            "When evaluating any service ask three questions: what does the provider truly manage for me, what remains mine, and what happens on failure or exit? Answers live in the SLA and shared-responsibility docs, not the marketing page.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Responsibility layers per model: 1 = you manage\nlayers = ['hardware','virtualization','OS','runtime','app code','data','users']\nmodels = {'IaaS':[0,0,1,1,1,1,1],'PaaS':[0,0,0,0,1,1,1],'SaaS':[0,0,0,0,0,1,1]}\nfor name,flags in models.items():\n    mine=[l for l,f in zip(layers,flags) if f]\n    print(name,'you manage:',', '.join(mine))",
          explanation: {
            ar: "الجدول البرمجي يلخص انتقال المسؤولية بين النماذج.",
            en: "The coded table summarizes responsibility shifting between models.",
          },
          expectedOutput: "IaaS you manage: OS, runtime, app code, data, users\nPaaS you manage: app code, data, users\nSaaS you manage: data, users",
        },
        table: {
          title: {
            ar: "قرار: أي نموذج لأي عبء؟",
            en: "Decision: which model for which workload?",
          },
          headers: {
            ar: ["العبء", "النموذج الأنسب", "السبب"],
            en: ["Workload", "Best-fit model", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بريد الشركة واجتماعاتها",
                "SaaS",
                "جاهز فورًا بلا تشغيل",
              ],
              cellsEn: [
                "Company email & meetings",
                "SaaS",
                "Ready instantly, no operations",
              ],
            },
            {
              cellsAr: ["تطبيق ويب لفريق صغير", "PaaS", "نشر كود وتوسع مداران"],
              cellsEn: [
                "Web app, small team",
                "PaaS",
                "Managed deploy and scaling",
              ],
            },
            {
              cellsAr: [
                "برمجية قديمة بنظام خاص",
                "IaaS",
                "تحكم كامل بنظام التشغيل",
              ],
              cellsEn: [
                "Legacy software, special OS",
                "IaaS",
                "Full OS control",
              ],
            },
            {
              cellsAr: [
                "تصغير صور عند الرفع",
                "FaaS بلا خادم",
                "حدثي ومتقطع، دفع بالتنفيذ",
              ],
              cellsEn: [
                "Image resize on upload",
                "Serverless FaaS",
                "Event-driven, pay per execution",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: SaaS لا يعني صفر مسؤولية",
            en: "Note: SaaS does not mean zero responsibility",
          },
          body: {
            ar: "بياناتك ومستخدموك وصلاحياتهم ونسخك الاحتياطية عند بعض المزودين مسؤوليتك؛ راجع ما يغطيه الاشتراك فعلًا وفعّل MFA والتدقيق.",
            en: "Your data, users, their permissions, and—with some providers—your backups remain yours; check what the subscription truly covers and enable MFA and audit logs.",
          },
        },
      },
      {
        title: {
          ar: "الحوسبة بلا خادم: قوة وحدود",
          en: "Serverless: strengths and limits",
        },
        paragraphs: {
          ar: [
            "وظيفة بلا خادم تستيقظ عند حدث، تنفذ في أجزاء ثانية إلى دقائق، ثم تختفي. لا خوادم خاملة تدفع عنها، وتوسع تلقائي لآلاف التنفيذات المتزامنة، ونشر سريع. لذلك تناسب واجهات API خفيفة، ومعالجة ملفات، وجدولة مهام، وروبوتات محادثة، ولصق خدمات ببعضها (Glue Code).",
            "الحدود حقيقية: بدء بارد يضيف زمنًا أول طلب، وحد أقصى لزمن التنفيذ والذاكرة، ولا حالة محلية دائمة، وتصحيح موزع أصعب، وتكلفة قد تتجاوز خادمًا عند حمل ثابت عالٍ مستمر. صمم الوظائف قصيرة عديمة حالة، وادفع الحالة لقاعدة بيانات أو تخزين كائنات، وقس التكلفة عند حجمك الحقيقي لا عند مثال تسويقي.",
          ],
          en: [
            "A serverless function wakes on an event, runs for fractions of a second to minutes, then vanishes. No idle servers to pay for, automatic scaling to thousands of concurrent executions, fast deployment. So it fits light APIs, file processing, scheduled jobs, chatbots, and glue code between services.",
            "Limits are real: cold starts add latency to the first request, caps on execution time and memory, no durable local state, harder distributed debugging, and cost that can exceed a server under high steady load. Design functions short and stateless, push state to a database or object storage, and measure cost at your real volume, not a marketing example.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Serverless vs always-on server cost by requests/day\ndef serverless(reqs): return reqs*30*0.0000002  # illustrative $/month\ndef server(): return 40.0  # small always-on server $/month\nfor r in [1_000, 100_000, 5_000_000]:\n    print(r, 'req/day -> serverless $', round(serverless(r),2), '| server $', server())",
          explanation: {
            ar: "أرقام توضيحية: بلا خادم يفوز عند التقطع ويخسر عند الثبات العالي.",
            en: "Illustrative numbers: serverless wins when intermittent, loses at high steady load.",
          },
          expectedOutput: "1000 req/day -> serverless $ 0.01 | server $ 40.0\n100000 req/day -> serverless $ 0.6 | server $ 40.0\n5000000 req/day -> serverless $ 30.0 | server $ 40.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بالأعلى تجريدًا الذي يكفيك",
            en: "Tip: start at the highest abstraction that suffices",
          },
          body: {
            ar: "كل طبقة تديرها بنفسك وقت لا يذهب لمنتجك؛ انزل إلى IaaS فقط عند حاجة تحكم مثبتة لا عادة قديمة.",
            en: "Every layer you manage yourself is time not spent on your product; drop to IaaS only for a proven control need, not old habit.",
          },
        },
      },
      {
        title: {
          ar: "الارتباط بالمزود بوعي",
          en: "Vendor lock-in with awareness",
        },
        paragraphs: {
          ar: [
            "الارتباط درجات: استخدام تخزين كائنات بواجهة قياسية ارتباط خفيف؛ بناء منطقك كله على وظائف وقواعد خاصة بمزود ارتباط عميق. الأول يسهل نقله بأدوات نسخ، والثاني يحتاج إعادة كتابة. لا يعني ذلك تجنب الثاني دائمًا: إذا منحك سرعة سوق حاسمة فهو قرار تجاري واعٍ، بشرط توثيقه وفصل منطق الأعمال عن واجهات المزود بطبقة رقيقة حيث يسهل.",
            "استراتيجية خروج بسيطة من اليوم الأول: بياناتك بصيغ قابلة للتصدير، ونسخ احتياطية خارج المزود للحرج منها، وبنية موصوفة ككود (IaC) قابلة لإعادة البناء، وقائمة خدمات خاصة وبدائلها. الخروج الذي لم يُختبر قط خطة نظرية؛ جرّب استعادة نسخة مرة على الأقل.",
          ],
          en: [
            "Lock-in has degrees: object storage via a standard interface is light; building all logic on provider-specific functions and databases is deep. The first moves with copy tools, the second needs rewriting. That does not mean always avoiding the second: if it grants decisive market speed it is a conscious business decision—provided you document it and separate business logic from provider interfaces with a thin layer where easy.",
            "A simple exit strategy from day one: data in exportable formats, off-provider backups for the critical parts, infrastructure described as code (IaC) that can be rebuilt, and a list of proprietary services with alternatives. An untested exit is a theoretical plan; test restoring a copy at least once.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Inventory proprietary vs portable services in your design (text audit)\ncat > services.txt <<'EOF'\nobject storage (S3 API)      portable\nPostgreSQL managed           portable\nproprietary queue + triggers deep lock-in -> document alternative\nEOF\ngrep -c portable services.txt",
          explanation: {
            ar: "جرد نصي بسيط يجعل الارتباط قرارًا مرئيًا لا مفاجأة.",
            en: "A simple text inventory makes lock-in a visible decision, not a surprise.",
          },
          expectedOutput: "2",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: «متعدد السحابات» ليس هدفًا بذاته",
            en: "Warning: 'multi-cloud' is not a goal in itself",
          },
          body: {
            ar: "تشغيل كل شيء على مزودين يضاعف التعقيد والتكلفة ومهارات الفريق؛ اختره لسبب امتثال أو تفاوض أو مرونة مثبت، لا خوفًا عامًا.",
            en: "Running everything on two providers doubles complexity, cost, and team skill needs; choose it for proven compliance, negotiation, or resilience reasons, not general fear.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: PaaS يعني لا أمن عليّ",
          en: "Mistake: PaaS means no security on me",
        },
        body: {
          ar: "كودك وبياناتك وصلاحياتك وأسرارك مسؤوليتك في كل نموذج.",
          en: "Your code, data, permissions, and secrets are yours in every model.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا خادم يعني بلا خوادم",
          en: "Mistake: serverless means no servers",
        },
        body: {
          ar: "خوادم موجودة يديرها المزود؛ أنت لا تديرها ولا تدفع خمولها.",
          en: "Servers exist, managed by the provider; you neither manage nor pay for their idle time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: IaaS أرخص دائمًا لأنه خام",
          en: "Mistake: IaaS is always cheaper because it is raw",
        },
        body: {
          ar: "أضف وقت التحديث والمراقبة والنسخ والأعطال؛ وقت المهندس أغلى من فرق السعر غالبًا.",
          en: "Add patching, monitoring, backup, and incident time; engineer time usually exceeds the price difference.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر نموذجًا لأربعة أعباء",
          en: "Exercise: pick a model for four workloads",
        },
        prompt: {
          ar: "محاسبة جاهزة، تطبيق حجوزات لفريق من شخصين، نظام قديم يعمل على Windows Server خاص، تنبيه بريدي عند رفع فاتورة. اختر نموذجًا لكل وعلل بسطر.",
          en: "Ready accounting, a booking app by a two-person team, a legacy system on a special Windows Server, an email alert on invoice upload. Pick a model for each and justify in a line.",
        },
        requirements: {
          ar: ["أربعة اختيارات معللة بتحكم أو سرعة أو تكلفة."],
          en: ["Four choices justified by control, speed, or cost."],
        },
        hint: {
          ar: "اسأل: هل أحتاج تحكم نظام تشغيل؟ هل هو حدثي متقطع؟",
          en: "Ask: do I need OS control? Is it event-driven and intermittent?",
        },
        solution: {
          language: "bash",
          code: "cat > models.txt <<'EOF'\naccounting        -> SaaS (ready, no ops)\nbooking app       -> PaaS (small team, managed scaling)\nlegacy Windows    -> IaaS (OS control)\ninvoice alert     -> FaaS (event on upload)\nEOF\ncat models.txt",
          explanation: {
            ar: "الاختيار الصحيح يطابق حاجة التحكم لا الموضة.",
            en: "The right choice matches control needs, not fashion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب نقطة تعادل بلا خادم",
          en: "Exercise: compute the serverless break-even",
        },
        prompt: {
          ar: "وظيفة تكلف 0.000002 دولار للتنفيذ، وخادم صغير 30 دولارًا شهريًا. كم تنفيذًا شهريًا يجعل بلا خادم أغلى؟",
          en: "A function costs $0.000002 per execution; a small server is $30/month. How many monthly executions make serverless costlier?",
        },
        requirements: {
          ar: ["رقم تعادل صحيح واستنتاج عن نمط الحمل."],
          en: ["Correct break-even number and a load-pattern conclusion."],
        },
        hint: {
          ar: "اقسم كلفة الخادم على كلفة التنفيذ الواحد.",
          en: "Divide server cost by per-execution cost.",
        },
        solution: {
          language: "python",
          code: "server=30; per_exec=0.000002\nprint('break-even executions/month:', int(server/per_exec))\nprint('per day:', int(server/per_exec/30))",
          explanation: {
            ar: "تحت هذا الحجم بلا خادم أرخص؛ فوقه الثبات يفضل خادمًا.",
            en: "Below this volume serverless is cheaper; above it steady load favors a server.",
          },
        },
      },
    ],
    takeawaysAr: [
      "IaaS تحكم نظام، PaaS نشر كود، SaaS استخدام جاهز، FaaS وظائف حدثية.",
      "بياناتك وصلاحياتك مسؤوليتك في كل النماذج بلا استثناء.",
      "بلا خادم يفوز عند التقطع والانفجار ويخسر عند الثبات العالي.",
      "ابدأ بأعلى تجريد يكفيك وانزل للتحكم عند حاجة مثبتة.",
      "الارتباط بالمزود قرار واعٍ موثق مع خطة خروج مختبرة.",
    ],
    takeawaysEn: [
      "IaaS is OS control, PaaS is code deployment, SaaS is ready use, FaaS is event functions.",
      "Your data and permissions are your responsibility in every model, no exception.",
      "Serverless wins on intermittent bursts and loses on high steady load.",
      "Start at the highest sufficient abstraction; drop for control only on proven need.",
      "Vendor lock-in is a conscious documented decision with a tested exit plan.",
    ],
    glossary: [
      {
        term: "البنية كخدمة (IaaS)",
        definition: {
          ar: "حوسبة وتخزين وشبكة افتراضية تدير نظامها بنفسك.",
          en: "Virtual compute, storage, network whose OS you manage.",
        },
      },
      {
        term: "المنصة كخدمة (PaaS)",
        definition: {
          ar: "بيئة تشغيل مدارة تنشر عليها كودك فقط.",
          en: "Managed runtime where you only deploy code.",
        },
      },
      {
        term: "البرمجيات كخدمة (SaaS)",
        definition: {
          ar: "تطبيق جاهز يستخدم عبر المتصفح باشتراك.",
          en: "Ready application used via browser by subscription.",
        },
      },
      {
        term: "الحوسبة بلا خادم (Serverless)",
        definition: {
          ar: "وظائف حدثية يدير المزود تشغيلها وتوسعها.",
          en: "Event functions whose running and scaling the provider manages.",
        },
      },
      {
        term: "الارتباط بالمزود (Vendor Lock-in)",
        definition: {
          ar: "كلفة وصعوبة الانتقال لمزود آخر.",
          en: "Cost and difficulty of moving to another provider.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Who manages what, per model\nmodels={'IaaS':['OS','runtime','code','data'],'PaaS':['code','data'],'SaaS':['data','users']}\nfor m,mine in models.items(): print(m,'you:',', '.join(mine))",
    quiz: [
      {
        questionAr:
          "فريق صغير ينشر تطبيق ويب قياسيًا ويريد توسعًا وتحديثات مدارة. الأنسب؟",
        questionEn:
          "A small team shipping a standard web app wants managed scaling and patching. Best fit?",
        optionsAr: ["IaaS بخادم يدوي", "PaaS", "SaaS محاسبة", "بنية محلية"],
        optionsEn: [
          "IaaS with a manual server",
          "PaaS",
          "Accounting SaaS",
          "On-premises",
        ],
        answer: 1,
        explanationAr: "PaaS يدير نظام التشغيل والتوسع ويترك لك الكود.",
        explanationEn: "PaaS manages OS and scaling, leaving you the code.",
      },
      {
        questionAr:
          "معالجة تحدث فقط عند رفع ملف، مرات قليلة يوميًا. الأنسب اقتصاديًا؟",
        questionEn:
          "Processing that runs only on file upload, a few times daily. Most economical?",
        optionsAr: [
          "خادم يعمل 24/7",
          "شراء عتاد",
          "وظائف بلا خادم (FaaS) تدفع بالتنفيذ",
          "اشتراك SaaS سنوي ضخم",
        ],
        optionsEn: [
          "A 24/7 server",
          "Buying hardware",
          "Serverless functions (FaaS) paid per execution",
          "A huge annual SaaS subscription",
        ],
        answer: 2,
        explanationAr: "الحمل الحدثي المتقطع مثالي للدفع بالتنفيذ.",
        explanationEn:
          "Intermittent event load is ideal for pay-per-execution.",
      },
      {
        questionAr: "في SaaS، أي مسؤولية تبقى عليك دائمًا؟",
        questionEn: "In SaaS, which responsibility always remains yours?",
        optionsAr: [
          "تحديث نظام تشغيل المزود",
          "تبريد مركز البيانات",
          "استبدال الأقراص التالفة",
          "بياناتك وصلاحيات مستخدميك وإعداداتك",
        ],
        optionsEn: [
          "Patching the provider's OS",
          "Data center cooling",
          "Replacing failed disks",
          "Your data, user permissions, and settings",
        ],
        answer: 3,
        explanationAr: "المسؤولية المشتركة لا تلغي ملكية البيانات والصلاحيات.",
        explanationEn:
          "Shared responsibility never removes data and permission ownership.",
      },
      {
        questionAr:
          "برمجية قديمة تتطلب نظام تشغيل وإعدادات شبكة خاصة. النموذج؟",
        questionEn:
          "Legacy software requiring a special OS and network setup. The model?",
        optionsAr: [
          "IaaS لتحكم كامل بنظام التشغيل",
          "SaaS",
          "FaaS",
          "PaaS قياسي بلا تخصيص",
        ],
        optionsEn: [
          "IaaS for full OS control",
          "SaaS",
          "FaaS",
          "Standard PaaS without customization",
        ],
        answer: 0,
        explanationAr: "حاجة تحكم النظام هي سبب النزول إلى IaaS.",
        explanationEn: "OS control need is the reason to drop to IaaS.",
      },
    ],
  },
  {
    slug: "deployment-models-regions-az",
    titleAr:
      "نماذج النشر والمناطق (Deployment Models, Regions & AZs): أين يعيش تطبيقك؟",
    titleEn:
      "Deployment models, regions, and availability zones: where does your app live?",
    summaryAr:
      "أين تُستضاف السحابة قرار قانوني وتقني: عامة (Public) عند مزود، خاصة (Private) لجهة واحدة، هجينة (Hybrid) تربط المحلي بالعام، ومتعددة (Multi-Cloud) عبر مزودين. نفهم المناطق (Regions) ومناطق التوفر (Availability Zones) ومواقع الحافة (Edge Locations)، وكيف تختار منطقة بمعايير زمن الاستجابة والامتثال والتكلفة والخدمات المتاحة، وتصمم لنجاة تطبيقك من سقوط مركز بيانات كامل.",
    summaryEn:
      "Where the cloud is hosted is a legal and technical decision: public at a provider, private for one organization, hybrid linking on-premises to public, and multi-cloud across providers. We learn regions, availability zones, and edge locations, how to choose a region by latency, compliance, cost, and available services, and how to design your app to survive losing an entire data center.",
    duration: "55 دقيقة",
    source: "https://aws.amazon.com/about-aws/global-infrastructure/",
    prerequisitesAr: [
      "الدرسان السابقان: خصائص السحابة ونماذج الخدمة.",
      "فكرة عامة أن المسافة تزيد زمن الاستجابة (Latency).",
      "لا حساب مطلوب؛ الاختيارات تصميمية على خريطة ذهنية.",
    ],
    prerequisitesEn: [
      "Previous lessons: cloud characteristics and service models.",
      "General idea that distance increases latency.",
      "No account needed; choices are design exercises on a mental map.",
    ],
    objectivesAr: [
      "التمييز بين النشر العام والخاص والهجين ومتعدد السحابات وحالات كل منها.",
      "شرح المنطقة ومنطقة التوفر وموقع الحافة وعلاقتها بالفشل.",
      "اختيار منطقة بمعايير زمن وامتثال وتكلفة وتوفر خدمات.",
      "تصميم تطبيق ينجو من سقوط منطقة توفر واحدة على الأقل.",
      "فهم سيادة البيانات (Data Residency) وقيود نقلها عبر الحدود.",
    ],
    objectivesEn: [
      "Distinguish public, private, hybrid, and multi-cloud deployment and their cases.",
      "Explain region, availability zone, and edge location and their relation to failure.",
      "Choose a region by latency, compliance, cost, and service availability.",
      "Design an app that survives losing at least one availability zone.",
      "Understand data residency and cross-border transfer constraints.",
    ],
    explanationAr: [
      "السحابة العامة (Public Cloud) بنية مزود يتشاركها عملاء كثيرون بعزل منطقي: أسرع بدءًا وأوسع خدمات وأقل كلفة تشغيل. السحابة الخاصة (Private Cloud) بنية مخصصة لجهة واحدة — في مركزها أو عند مزود مخصص — تحكم وامتثال أعلى بكلفة وتعقيد أكبر. الهجينة (Hybrid Cloud) تربط المحلي بالعام كبيئة واحدة: بيانات حساسة محليًا وواجهات وتوسع سحابيًا مثلًا. متعددة السحابات (Multi-Cloud) استخدام مزودين عامين معًا لأسباب تفاوض أو امتثال أو خدمات مميزة.",
      "جغرافيًا، يقسم المزود العالم إلى مناطق (Regions): تجمعات مراكز بيانات في مدينة أو إقليم، مثل منطقة في أيرلندا وأخرى في البحرين. داخل كل منطقة مناطق توفر (Availability Zones — AZs): مراكز بيانات منفصلة فيزيائيًا بكهرباء وتبريد وشبكة مستقلة لكنها قريبة لزمن استجابة منخفض بينها. سقوط AZ حدث نادر لكنه ممكن؛ التصميم المحترف يوزع التطبيق والبيانات على AZين على الأقل فيستمر عند سقوط واحد.",
      "مواقع الحافة (Edge Locations) نقاط حضور صغيرة كثيرة قرب المستخدمين لتقديم محتوى مخزن مؤقتًا (CDN) وإنهاء اتصالات DNS وTLS قريبًا، فتقل المسافة ويتحسن زمن التحميل عالميًا دون نقل تطبيقك كله. موقع ثابت يخدم من الحافة في قارات متعددة بينما أصله في منطقة واحدة؛ هذا أرخص توزيع عالمي لأغلب المواقع والمحتوى.",
      "اختيار المنطقة قرار بأربعة معايير: القرب من المستخدمين لزمن استجابة أقل؛ الامتثال وسيادة البيانات التي قد تفرض بقاء بيانات مواطنين داخل بلد أو إقليم؛ التكلفة التي تختلف بين المناطق للخدمة نفسها؛ وتوفر الخدمات لأن أحدث الخدمات تصل مناطق مختارة أولًا. منطقة خاطئة يصعب التراجع عنها بعد تراكم البيانات، فاختر بوعي ووثّق السبب، وخطط لنسخ احتياطية في منطقة ثانية للكوارث الكبرى.",
    ],
    explanationEn: [
      "Public cloud is provider infrastructure shared by many customers with logical isolation: fastest start, widest services, lowest operating cost. Private cloud is infrastructure dedicated to one organization—in its data center or at a dedicated provider—with higher control and compliance at greater cost and complexity. Hybrid cloud links on-premises and public as one environment: sensitive data locally, frontends and scaling in cloud, for example. Multi-cloud uses multiple public providers for negotiation, compliance, or distinctive services.",
      "Geographically, providers divide the world into regions: clusters of data centers in a city or territory, such as a region in Ireland and another in Bahrain. Inside each region are availability zones (AZs): physically separate data centers with independent power, cooling, and networking, yet close for low latency between them. Losing an AZ is rare but possible; professional design spreads app and data across at least two AZs so service continues when one falls.",
      "Edge locations are many small points of presence near users serving cached content (CDN) and terminating DNS and TLS connections nearby, cutting distance and improving load time globally without moving your whole app. A static site serves from the edge on multiple continents while its origin sits in one region—the cheapest global distribution for most sites and content.",
      "Region choice has four criteria: closeness to users for lower latency; compliance and data residency that may require citizens' data to stay in a country or territory; cost, which varies by region for the same service; and service availability, since newest services reach selected regions first. A wrong region is hard to undo once data accumulates, so choose consciously, document why, and plan backups in a second region for major disasters.",
    ],
    sections: [
      {
        title: {
          ar: "منطقة ومناطق توفر وحافة على مثال واحد",
          en: "Region, AZs, and edge in one example",
        },
        paragraphs: {
          ar: [
            "متجر عربي يختار منطقة قريبة من عملائه، ينشر خوادم تطبيقه في AZ-a وAZ-b خلف موزع أحمال، وقاعدة بياناته بنسخة أساسية في AZ-a ونسخة احتياطية متزامنة في AZ-b تتحول تلقائيًا عند الفشل. صور المنتجات تُقدم من حافة CDN عالميًا. سقوط مركز بيانات كامل يصبح حدثًا تشغيليًا لا كارثة إعلامية.",
            "لاحظ الفرق بين النسخ داخل المنطقة للتوفر اليومي، والنسخ الاحتياطي لمنطقة ثانية للكوارث النادرة: الأول تلقائي فوري، والثاني خطة استعادة بزمن وكلفة أعلى. خلطهما يتركك إما مفرط الإنفاق أو مكشوفًا عند الكارثة الكبرى.",
          ],
          en: [
            "An Arabic store picks a region near its customers, deploys app servers in AZ-a and AZ-b behind a load balancer, and its database with a primary in AZ-a and a synchronous standby in AZ-b that fails over automatically. Product images serve from a global CDN edge. Losing an entire data center becomes an operational event, not a public disaster.",
            "Note the difference between in-region replication for daily availability and backup to a second region for rare disasters: the first is automatic and instant, the second a recovery plan with higher time and cost. Confusing them leaves you either overspending or exposed in a major disaster.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Availability math: two independent AZs, each 99.9% up\naz = 0.999\nboth_down = (1-az)**2\nprint('single AZ downtime h/year:', round((1-az)*365*24,2))\nprint('two AZs both down h/year:', round(both_down*365*24,4))",
          explanation: {
            ar: "استقلال الفشل يجعل التكرار يضرب احتمالات السقوط لا يجمعها.",
            en: "Independent failure makes redundancy multiply down probabilities, not add them.",
          },
          expectedOutput: "single AZ downtime h/year: 8.76\ntwo AZs both down h/year: 0.0088",
        },
        table: {
          title: {
            ar: "قرار: أي نموذج نشر؟",
            en: "Decision: which deployment model?",
          },
          headers: {
            ar: ["الحالة", "النموذج", "التعليل"],
            en: ["Case", "Model", "Reasoning"],
          },
          rows: [
            {
              cellsAr: [
                "شركة ناشئة بلا قيود خاصة",
                "عامة Public",
                "سرعة وخدمات وكلفة بدء",
              ],
              cellsEn: [
                "Startup, no special constraints",
                "Public",
                "Speed, services, start cost",
              ],
            },
            {
              cellsAr: [
                "بنك ببيانات منظمة صارمة",
                "خاصة أو هجينة",
                "تحكم وامتثال مع توسع محسوب",
              ],
              cellsEn: [
                "Bank, strictly regulated data",
                "Private or hybrid",
                "Control and compliance, measured scaling",
              ],
            },
            {
              cellsAr: [
                "مصنع يحتاج زمنًا محليًا فوريًا",
                "هجينة بحافة محلية",
                "معالجة قرب الآلات وتحليل سحابي",
              ],
              cellsEn: [
                "Factory needing instant local latency",
                "Hybrid with local edge",
                "Processing near machines, cloud analytics",
              ],
            },
            {
              cellsAr: [
                "تفاوض وخدمات مميزة من مزودين",
                "متعددة Multi-Cloud",
                "قوة تفاوض مقابل تعقيد أعلى",
              ],
              cellsEn: [
                "Negotiation and distinctive services",
                "Multi-cloud",
                "Bargaining power vs higher complexity",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خاص لا يعني آمنًا تلقائيًا",
            en: "Note: private does not mean automatically secure",
          },
          body: {
            ar: "سحابة خاصة بلا تحديث ومراقبة وخبرة قد تكون أقل أمنًا من عامة يديرها مزود عالمي؛ الأمان ممارسة لا موقع.",
            en: "A private cloud without patching, monitoring, and expertise can be less secure than a public one run by a global provider; security is practice, not location.",
          },
        },
      },
      {
        title: {
          ar: "اختيار المنطقة بأربعة معايير",
          en: "Choosing a region by four criteria",
        },
        paragraphs: {
          ar: [
            "ابدأ بالامتثال لأنه قيد صلب: هل يجب بقاء البيانات في بلد معين؟ ثم القرب: أين أغلب المستخدمين وما زمن الاستجابة المقبول؟ ثم تحقق أن الخدمات التي تحتاجها متاحة في المنطقة، وأخيرًا قارن التكلفة بين المرشحات. ترتيب المعايير مهم: أرخص منطقة بعيدة محظورة قانونيًا ليست خيارًا أصلًا.",
            "جرّب عمليًا قبل الالتزام: قس زمن الاستجابة من مدن عملائك إلى مناطق مرشحة بأدوات قياس عامة، وراجع أسعار الخدمات الأساسية في كل منطقة، ووثّق القرار. نقل منطقة لاحقًا يعني نقل بيانات وتوقفًا مخططًا وتغيير عناوين، فهو مشروع لا زر.",
          ],
          en: [
            "Start with compliance because it is a hard constraint: must data stay in a specific country? Then closeness: where are most users and what latency is acceptable? Then verify needed services exist in the region, and finally compare cost among candidates. Order matters: the cheapest distant region that is legally prohibited is not an option at all.",
            "Test practically before committing: measure latency from your customers' cities to candidate regions with public tools, review core service prices per region, and document the decision. Moving regions later means data migration, planned downtime, and address changes—a project, not a button.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# Rough latency check from your machine to regional endpoints (read-only)\nfor host in ec2.eu-west-1.amazonaws.com ec2.me-south-1.amazonaws.com; do\n  echo "$host"; ping -c 3 -q "$host" | tail -1\ndone',
          explanation: {
            ar: "قياس تقريبي يوضح أثر المسافة قبل اختيار المنطقة.",
            en: "A rough measurement showing distance impact before region choice.",
          },
          expectedOutput: "rtt min/avg/max = 42.1/43.0/44.2 ms",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمم لسقوط AZ من اليوم الأول",
            en: "Tip: design for AZ loss from day one",
          },
          body: {
            ar: "توزيع على AZين منذ البداية أرخص بكثير من إعادة تصميم بعد أول سقوط، وخدمات مدارة كثيرة تفعله بخيار واحد.",
            en: "Spreading across two AZs from the start is far cheaper than redesigning after the first outage, and many managed services do it with one option.",
          },
        },
      },
      {
        title: {
          ar: "سيادة البيانات والامتثال الجغرافي",
          en: "Data residency and geographic compliance",
        },
        paragraphs: {
          ar: [
            "قوانين حماية بيانات كثيرة تشترط أو تفضل بقاء بيانات المواطنين داخل حدود أو نقلها بشروط وعقود. لذلك تسأل المؤسسات: أين تُخزن البيانات فيزيائيًا؟ من يستطيع الوصول إليها قانونيًا؟ هل النسخ الاحتياطية والسجلات تعبر الحدود أيضًا؟ الإجابة تشمل البيانات الوصفية والنسخ والدعم الفني، لا قاعدة البيانات الرئيسة فقط.",
            "عمليًا: اختر منطقة داخل النطاق المسموح، عطّل النسخ العابر للحدود افتراضيًا، وثّق تدفقات البيانات في سجل معالجة، وراجع شروط المزود وشهاداته. الامتثال ليس ختمًا تشتريه من المزود؛ هو إعداداتك وعملياتك فوق بنيته المعتمدة.",
          ],
          en: [
            "Many data-protection laws require or prefer citizens' data to stay within borders or move only under conditions and contracts. So organizations ask: where is data physically stored, who can legally access it, and do backups and logs cross borders too? The answer covers metadata, copies, and technical support—not just the main database.",
            "Practically: choose a region inside the allowed territory, disable cross-border replication by default, document data flows in a processing register, and review provider terms and certifications. Compliance is not a stamp you buy from the provider; it is your settings and processes on top of their certified infrastructure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Data-residency check sketch: allowed regions per data class\nallowed = {'personal': {'me-central-1','me-south-1'}, 'public': None}\ndef check(kind, region):\n    ok = allowed[kind] is None or region in allowed[kind]\n    print(kind, '->', region, 'OK' if ok else 'BLOCKED')\ncheck('personal','me-south-1'); check('personal','us-east-1')",
          explanation: {
            ar: "فحص برمجي بسيط يجسد سياسة إقامة البيانات قبل النشر.",
            en: "A simple coded check embodying residency policy before deployment.",
          },
          expectedOutput: "personal -> me-south-1 OK\npersonal -> us-east-1 BLOCKED",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: النسخ الاحتياطي يعبر الحدود بصمت",
            en: "Warning: backups cross borders silently",
          },
          body: {
            ar: "قاعدة في منطقة مسموحة ونسخها الاحتياطية تلقائيًا في قارة أخرى خرق امتثال صامت؛ راجع وجهة كل نسخة وسجل.",
            en: "A database in an allowed region with backups automatically in another continent is a silent compliance breach; review every copy and log destination.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطقة واحدة وAZ واحد يكفيان للإنتاج",
          en: "Mistake: one region and one AZ suffice for production",
        },
        body: {
          ar: "سقوط مركز بيانات واحد يسقط عملك كله؛ وزّع على AZين على الأقل.",
          en: "One data center failure drops your whole business; spread across at least two AZs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أقرب منطقة هي دائمًا الصحيحة",
          en: "Mistake: the nearest region is always right",
        },
        body: {
          ar: "الامتثال وتوفر الخدمات والتكلفة قد تتقدم على القرب.",
          en: "Compliance, service availability, and cost can outrank closeness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متعدد السحابات يعني توفرًا تلقائيًا",
          en: "Mistake: multi-cloud means automatic availability",
        },
        body: {
          ar: "بلا تصميم تكرار واختبار تحويل، مزودان يعنيان نقطتي تعقيد لا حماية.",
          en: "Without redundancy design and failover testing, two providers mean two complexity points, not protection.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر منطقة لمتجر عربي",
          en: "Exercise: choose a region for an Arabic store",
        },
        prompt: {
          ar: "متجر عملاؤه في الخليج ومصر، وبياناته الشخصية يجب بقاؤها في الشرق الأوسط، ويحتاج خدمة ذكاء اصطناعي غير متاحة إلا في مناطق محددة. رتب معاييرك واختر وعلل، واذكر بديلًا للخدمة غير المتاحة.",
          en: "A store with customers in the Gulf and Egypt, personal data that must stay in the Middle East, and an AI service available only in certain regions. Rank your criteria, choose and justify, and name an alternative for the unavailable service.",
        },
        requirements: {
          ar: ["اختيار معلل بالامتثال أولًا ثم القرب والخدمات والتكلفة."],
          en: [
            "Choice justified by compliance first, then closeness, services, cost.",
          ],
        },
        hint: {
          ar: "الامتثال قيد صلب يسبق السعر والقرب.",
          en: "Compliance is a hard constraint before price and closeness.",
        },
        solution: {
          language: "bash",
          code: "cat > region-decision.txt <<'EOF'\n1 compliance: personal data stays in Middle East region\n2 latency: nearest allowed region to Gulf+Egypt users\n3 services: AI feature via API call to allowed region or defer\n4 cost: compare allowed candidates only\nEOF\ncat region-decision.txt",
          explanation: {
            ar: "ترتيب المعايير يحول الاختيار من ذوق إلى قرار موثق.",
            en: "Ranking criteria turns choice from taste into a documented decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم نجاة من سقوط AZ",
          en: "Exercise: design AZ-loss survival",
        },
        prompt: {
          ar: "تطبيق بخادمين وقاعدة بيانات ومخزن صور في AZ واحد. أعد تصميمه لينجو من سقوط AZ كامل، واذكر ما يحدث للمستخدم لحظة السقوط.",
          en: "An app with two servers, a database, and image storage in one AZ. Redesign it to survive losing a whole AZ, and state what users experience at failure moment.",
        },
        requirements: {
          ar: ["توزيع تطبيق وبيانات على AZين وفحص صحة وتحويل تلقائي."],
          en: [
            "App and data across two AZs, health checks, automatic failover.",
          ],
        },
        hint: {
          ar: "موزع الأحمال يخرج الساقط، وقاعدة البيانات تتحول لنسختها.",
          en: "The load balancer ejects the fallen; the database fails over to its standby.",
        },
        solution: {
          language: "bash",
          code: "cat > az-design.txt <<'EOF'\nload balancer across AZ-a + AZ-b\napp servers: 2 per AZ, health-checked\nDB primary AZ-a, synchronous standby AZ-b, auto failover\nimages in object storage (multi-AZ by design)\nuser impact: brief reconnect, no data loss\nEOF\ncat az-design.txt",
          explanation: {
            ar: "النجاة تصميم مسبق لا رد فعل أثناء الحادث.",
            en: "Survival is prior design, not reaction during the incident.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عامة وخاصة وهجينة ومتعددة نماذج نشر تختلف تحكمًا وكلفة وتعقيدًا.",
      "المنطقة إقليم، وAZ مركز منفصل داخلها، والحافة قرب المستخدم.",
      "وزّع على AZين على الأقل لينجو التطبيق من سقوط مركز بيانات.",
      "اختيار المنطقة: امتثال ثم قرب ثم خدمات ثم تكلفة.",
      "سيادة البيانات تشمل النسخ والسجلات لا القاعدة الرئيسة فقط.",
    ],
    takeawaysEn: [
      "Public, private, hybrid, and multi-cloud differ in control, cost, and complexity.",
      "A region is a territory, an AZ a separate center inside it, edge near the user.",
      "Spread across at least two AZs so the app survives a data center loss.",
      "Region choice: compliance, then closeness, then services, then cost.",
      "Data residency covers copies and logs, not just the main database.",
    ],
    glossary: [
      {
        term: "السحابة الهجينة (Hybrid Cloud)",
        definition: {
          ar: "ربط بنية محلية بسحابة عامة كبيئة واحدة.",
          en: "Linking on-premises with public cloud as one environment.",
        },
      },
      {
        term: "المنطقة (Region)",
        definition: {
          ar: "تجمع مراكز بيانات في إقليم جغرافي.",
          en: "Cluster of data centers in a geographic territory.",
        },
      },
      {
        term: "منطقة التوفر (Availability Zone)",
        definition: {
          ar: "مركز بيانات منفصل فيزيائيًا داخل المنطقة.",
          en: "Physically separate data center inside a region.",
        },
      },
      {
        term: "موقع الحافة (Edge Location)",
        definition: {
          ar: "نقطة حضور قرب المستخدمين لمحتوى واتصال أسرع.",
          en: "Point of presence near users for faster content and connection.",
        },
      },
      {
        term: "سيادة البيانات (Data Residency)",
        definition: {
          ar: "اشتراط بقاء البيانات داخل نطاق جغرافي محدد.",
          en: "Requirement that data stay within a defined territory.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Two-AZ availability vs one AZ\naz=0.999\nprint('one AZ downtime h/yr', round((1-az)*8760,2))\nprint('two AZ downtime h/yr', round((1-az)**2*8760,4))",
    quiz: [
      {
        questionAr: "تطبيق موزع على AZين سقط أحدهما وبقي يعمل. السبب التصميمي؟",
        questionEn:
          "An app spread over two AZs lost one and stayed up. The design reason?",
        optionsAr: [
          "خادم أكبر حجمًا",
          "نسخ احتياطي أسبوعي",
          "تكرار مستقل الفشل مع فحص صحة وتحويل تلقائي",
          "منطقة أرخص",
        ],
        optionsEn: [
          "A bigger server",
          "Weekly backup",
          "Independent-failure redundancy with health checks and automatic failover",
          "A cheaper region",
        ],
        answer: 2,
        explanationAr:
          "الاستقلال الفيزيائي بين AZين يجعل سقوط واحد قابلًا للنجاة.",
        explanationEn:
          "Physical independence between AZs makes losing one survivable.",
      },
      {
        questionAr:
          "بيانات شخصية يجب بقاؤها داخل بلد العميل قانونيًا. أول معيار لاختيار المنطقة؟",
        questionEn:
          "Personal data must legally stay in the customer's country. First region criterion?",
        optionsAr: [
          "أرخص منطقة عالميًا",
          "أحدث الخدمات",
          "قرب مكتب المطور",
          "الامتثال وسيادة البيانات قبل القرب والسعر",
        ],
        optionsEn: [
          "Cheapest region globally",
          "Newest services",
          "Closeness to the developer's office",
          "Compliance and data residency before closeness and price",
        ],
        answer: 3,
        explanationAr: "القيد القانوني الصلب يسبق كل تحسين آخر.",
        explanationEn:
          "The hard legal constraint precedes every other optimization.",
      },
      {
        questionAr:
          "موقع ثابت عالمي بطيء في قارات بعيدة عن منطقته. أرخص تحسين؟",
        questionEn:
          "A global static site is slow on continents far from its region. Cheapest improvement?",
        optionsAr: [
          "تقديم المحتوى من حافة CDN قرب المستخدمين",
          "نقل قاعدة البيانات لقارة أخرى",
          "شراء خوادم محلية",
          "إلغاء الصور",
        ],
        optionsEn: [
          "Serving content from a CDN edge near users",
          "Moving the database to another continent",
          "Buying local servers",
          "Removing images",
        ],
        answer: 0,
        explanationAr: "الحافة تقرب المحتوى دون نقل التطبيق كله.",
        explanationEn:
          "The edge brings content closer without moving the whole app.",
      },
      {
        questionAr:
          "مصنع يحتاج تحكم آلات بزمن فوري وتحليلًا ضخمًا لاحقًا. النموذج؟",
        questionEn:
          "A factory needs instant machine control and huge later analytics. The model?",
        optionsAr: [
          "عام فقط رغم المسافة",
          "هجين: معالجة محلية فورية وتحليل سحابي",
          "خاص فقط بلا تحليل",
          "SaaS بريد",
        ],
        optionsEn: [
          "Public only despite distance",
          "Hybrid: instant local processing, cloud analytics",
          "Private only without analytics",
          "Email SaaS",
        ],
        answer: 1,
        explanationAr: "الهجين يجمع قرب المحلي وقدرة السحابة.",
        explanationEn: "Hybrid combines local closeness with cloud capacity.",
      },
    ],
  },
];
