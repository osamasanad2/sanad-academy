import type { CourseLesson } from "@/data/course-types";

export const webPerformanceUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "why-web-performance-business-cost",
    titleAr:
      "لماذا أداء الويب؟ (Why Web Performance): كلفة البطء على العمل والمستخدم من الصفر",
    titleEn:
      "Why web performance: the business and user cost of slowness, from zero",
    summaryAr:
      "مدخل كورس أداء الويب وتحسينه في عائلة تطوير الويب، بعد HTML وCSS وJavaScript وأساسيات HTTP. البطء ليس إزعاجًا جماليًا: كل ثانية انتظار إضافية ترفع احتمال مغادرة الزائر قبل رؤية المحتوى أو إتمام الشراء أو التسجيل، وتستهلك بيانات وبطارية على أجهزة ضعيفة وشبكات بطيئة، وتضعف ظهور الموقع في نتائج البحث. نبني هنا النموذج الذهني الكامل: ما الذي ينتظره المستخدم فعلًا، وكيف نحوّل «الموقع بطيء» من شكوى غامضة إلى أرقام قابلة للقياس والتحسين، بأول قياس عملي بيدك في هذا الدرس.",
    summaryEn:
      "Entry to Web Performance and Optimization in the web development family, after HTML, CSS, JavaScript, and HTTP basics. Slowness is not a cosmetic annoyance: every extra second of waiting raises the chance a visitor leaves before seeing content or completing a purchase or signup, burns data and battery on weak devices and slow networks, and weakens search visibility. Here we build the full mental model: what the user actually waits for, and how to turn 'the site is slow' from a vague complaint into numbers you can measure and improve, with your first hands-on measurement in this lesson.",
    duration: "95 دقيقة",
    source: "https://web.dev/learn/performance/why-speed-matters",
    prerequisitesAr: [
      "موضع الكورس: عائلة تطوير الويب بعد HTML وCSS وJavaScript؛ يفيدك أساسيات HTTP وشبكات، وكل مصطلح أداء جديد يُشرح عند أول ظهوره.",
      "من الصفر في الأداء: لا نفترض أنك قست موقعًا من قبل؛ أدواتنا متصفح حديث ومحرر مثل VS Code وطرفية.",
    ],
    prerequisitesEn: [
      "Course placement: web development family after HTML, CSS, and JavaScript; HTTP and networking basics help, and every new performance term is explained at first use.",
      "From zero in performance: we do not assume you have measured a site before; our tools are a modern browser, an editor such as VS Code, and a terminal.",
    ],
    objectivesAr: [
      "شرح كلفة البطء على العمل: مغادرة، تحويل، بحث، وكلفة بيانات وبطارية على المستخدم.",
      "التمييز بين ما يقيسه الخادم وما يشعر به المستخدم: أول محتوى، أكبر محتوى، استجابة نقرة، ثبات تخطيط.",
      "قياس زمن تحميل صفحة بسيطة بيدك بأدوات المتصفح وقراءة الرقم بصدق مع سياقه.",
      "تفكيك رحلة تحميل صفحة إلى مراحل: شبكة، خادم، تنزيل أصول، تحليل، رسم، تفاعل.",
      "صياغة هدف أداء قابل للقياس بدل «اجعله أسرع»: مقياس وحد وسياق جهاز وشبكة.",
    ],
    objectivesEn: [
      "Explain the business cost of slowness: abandonment, conversion, search, and data/battery cost to the user.",
      "Distinguish what the server measures from what the user feels: first content, largest content, click response, layout stability.",
      "Measure a simple page's load time yourself with browser tools and read the number honestly with its context.",
      "Break a page load journey into stages: network, server, asset download, parsing, rendering, interaction.",
      "Formulate a measurable performance goal instead of 'make it faster': metric, threshold, device and network context.",
    ],
    explanationAr: [
      "أداء الويب (Web Performance) هو سرعة وصول المحتوى المفيد إلى عين المستخدم واستجابة الصفحة لنقراته وثباتها أثناء التحميل. المستخدم لا ينتظر «اكتمال كل شيء»؛ ينتظر أن يرى العنوان والصورة والزر، ثم أن يستجيب الزر حين ينقره، وألا يقفز النص من تحت إصبعه. لهذا قد تكون صفحة «محمّلة تقنيًا» في ثانية لكنها تبدو بطيئة لأن أكبر صورة تأخرت، أو تبدو سريعة ثم تخذل النقرة الأولى.",
      "كلفة البطء على العمل حقيقية وقابلة للملاحظة في بيانات كل موقع نفسه: زائر يغادر قبل رؤية العرض لا يشتري ولا يسجل ولا يقرأ، وكل تأخير إضافي يزيد هذا التسرب خصوصًا على الجوال والشبكات الضعيفة حيث جمهور كثير من المواقع العربية. محركات البحث كذلك تأخذ تجربة الصفحة — ومنها مقاييس الأداء الأساسية — عاملًا في الترتيب، فالبطء يقلل الوصول نفسه لا التحويل فقط. تنبيه صدق مهم: لا توجد نسبة سحرية عالمية مثل «كل ثانية = كذا بالمئة مبيعات» تصلح لكل موقع؛ الأرقام المنشورة من شركات كبرى تصف مواقعها وجمهورها، وموقعك يحتاج قياسه هو قبل وبعد، وهو ما يعلّمك إياه هذا الكورس.",
      "رحلة التحميل سلسلة مراحل، وبطء أي مرحلة يظهر للمستخدم بطئًا واحدًا: بحث DNS واتصال وتشفير TLS، انتظار أول بايت من الخادم (TTFB)، تنزيل HTML ثم اكتشاف CSS وJavaScript والصور والخطوط وتنزيلها، تحليل الكود وتنفيذه، حساب التخطيط والرسم، ثم جاهزية التفاعل. مهارة مهندس الأداء الأولى ليست حفظ حيل التحسين، بل تحديد أي مرحلة تسرق الوقت في هذه الصفحة وهذا السياق، لأن تحسين مرحلة سريعة أصلًا إهدار، وتحسين المرحلة الخاطئة قد يبطئ غيرها.",
    ],
    explanationEn: [
      "Web performance is how fast useful content reaches the user's eye, how quickly the page responds to taps, and how stable it stays while loading. The user does not wait for 'everything to finish'; they wait to see the heading, image, and button, then for the button to respond when tapped, and for text not to jump from under their finger. That is why a page can be 'technically loaded' in a second yet feel slow because the largest image arrived late, or look fast then fail the first tap.",
      "The business cost of slowness is real and observable in each site's own data: a visitor who leaves before seeing the offer does not buy, sign up, or read, and each extra delay increases that leakage, especially on mobile and weak networks where much of the Arabic-speaking audience is. Search engines also use page experience — including core performance metrics — as a ranking factor, so slowness reduces reach itself, not only conversion. An honesty warning: there is no universal magic ratio like 'each second equals X percent of sales' valid for every site; published figures from large companies describe their sites and audiences, and your site needs its own before/after measurement, which is what this course teaches.",
      "A load is a chain of stages, and slowness in any stage appears to the user as one slowness: DNS lookup, connection and TLS encryption, waiting for the server's first byte (TTFB), downloading HTML then discovering and downloading CSS, JavaScript, images, and fonts, parsing and executing code, computing layout and painting, then interaction readiness. The performance engineer's first skill is not memorizing optimization tricks but identifying which stage steals the time on this page in this context, because optimizing an already-fast stage is waste, and optimizing the wrong stage can slow another.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قِس صفحة بيدك خطوة بخطوة",
          en: "Start here: an easy example first — measure a page yourself, step by step",
        },
        paragraphs: {
          ar: [
            "(1) أنشئ ملفًا اسمه slow.html فيه عنوان وفقرة وصورة من أي رابط صورة تملكه أو ملف محلي. (2) افتحه في المتصفح ثم افتح أدوات المطور (DevTools) بمفتاح F12 واختر تبويب Network (الشبكة). (3) حدّث الصفحة ولاحظ قائمة الطلبات: كل سطر مورد طلبه المتصفح، وعمود Time زمنه، وSize حجمه المنقول. (4) أسفل القائمة يظهر مجموع الطلبات والحجم وزمن التحميل الكلي على جهازك وشبكتك أنت. (5) حدّث مرة ثانية دون تعطيل الكاش ولاحظ أن موارد كثيرة صارت أسرع أو بحجم منقول صفر تقريبًا لأنها جاءت من ذاكرة المتصفح (Cache) — أول درس عملي: الزيارة الأولى والمتكررة تجربتان مختلفتان.",
            "المثال الحسابي التالي موسوم كمثال توضيحي لا قياس فعلي: لو نقلت صفحة 1.5 ميغابايت على اتصال فعّال سرعته 1.6 ميغابت/ثانية (تقريب شبكة جوال بطيئة)، فزمن النقل وحده ≈ 1.5×8÷1.6 = 7.5 ثانية قبل زمن الخادم والتحليل والرسم. الحساب يعلّمك أن الحجم على شبكة بطيئة يتحول ثوانيَ انتظار حقيقية، وأن تقليص الحجم نصفًا يختصر نحو نصف زمن النقل في هذا المثال. أرقامك الفعلية تختلف بجهازك وشبكتك وخادمك؛ لهذا نقيس ولا نخمّن.",
          ],
          en: [
            "(1) Create slow.html with a heading, a paragraph, and an image you own or a local file. (2) Open it in the browser, open DevTools with F12, and choose the Network tab. (3) Reload and watch the request list: each row is a resource the browser requested, Time is its duration, Size its transferred bytes. (4) The footer shows total requests, size, and load time on your device and network. (5) Reload again without disabling cache and notice many resources became faster or near-zero transferred size because they came from the browser cache — first practical lesson: first visit and repeat visit are different experiences.",
            "The following arithmetic is labeled an illustrative example, not an actual measurement: if a page transfers 1.5 MB over an effective 1.6 Mbps connection (roughly slow mobile), transfer time alone ≈ 1.5×8÷1.6 = 7.5 seconds before server, parsing, and rendering time. The math teaches that size on a slow network becomes real waiting seconds, and halving size roughly halves transfer time in this example. Your actual numbers differ by device, network, and server; that is why we measure, not guess.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<!doctype html>\n<html lang="ar" dir="rtl">\n<head><meta charset="utf-8"><title>قياس أول</title></head>\n<body>\n  <h1>متجر سند</h1>\n  <p>صفحة صغيرة لقياسها في تبويب Network.</p>\n  <img src="hero.jpg" alt="صورة رئيسية" width="800" height="450">\n</body>\n</html>',
          explanation: {
            ar: "صفحة كاملة صغيرة: عنوان وفقرة وصورة بأبعاد معلنة. افتح Network وحدّث مرتين: مرة بكاش معطّل ومرة بدونه، وقارن الحجم المنقول والزمن.",
            en: "A complete small page: heading, paragraph, and an image with declared dimensions. Open Network and reload twice, once with cache disabled and once without, and compare transferred size and time.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: طلبات قليلة (المستند والصورة)، وفي التحديث الثاني حجم منقول أصغر بفضل الكاش. الأزمنة الفعلية تختلف بجهازك وشبكتك.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: رقمك أنت هو نقطة البداية لا رقم غيرك",
            en: "Note: your number is the starting point, not someone else's",
          },
          body: {
            ar: "قياس على جهازك المكتبي السريع وشبكتك المنزلية يصف تجربتك أنت؛ جمهورك قد يكون على جوال متوسط وشبكة أبطأ. كل قياس في هذا الكورس يُذكر مع سياقه: جهاز وشبكة وكاش بارد أو دافئ.",
            en: "A measurement on your fast desktop and home network describes your experience; your audience may be on a mid-range phone and slower network. Every measurement in this course is stated with its context: device, network, cold or warm cache.",
          },
        },
      },
      {
        title: {
          ar: "ما الذي يشعر به المستخدم فعلًا: أربع لحظات لا لحظة واحدة",
          en: "What the user actually feels: four moments, not one",
        },
        paragraphs: {
          ar: [
            "لحظة الظهور الأول: متى رأى المستخدم أي محتوى بدل صفحة بيضاء؟ لحظة المحتوى الرئيسي: متى ظهر أكبر عنصر يهمه (صورة البطل أو العنوان الكبير)؟ لحظة الاستجابة: حين نقر الزر، كم انتظر حتى رأى رد فعل؟ لحظة الثبات: هل قفزت العناصر أثناء التحميل فأخطأ النقر أو فقد موضع القراءة؟ هذه اللحظات الأربع هي روح مقاييس Core Web Vitals التي ندرسها بعمق في الدرس الثالث (LCP للرئيسي، INP للاستجابة، CLS للثبات).",
            "هدف أداء جيد يُصاغ هكذا: «أكبر محتوى (LCP) عند 2.5 ثانية أو أقل لثلاثة أرباع الزيارات الحقيقية على الجوال». لاحظ العناصر: مقياس محدد، وحد رقمي، ونسبة زيارات لا متوسطًا يخفي الذيل البطيء، وسياق جهاز. «الموقع سريع» ليست هدفًا؛ جملة كهذه هدف يمكن التحقق منه والاحتفال به أو إصلاحه.",
          ],
          en: [
            "First appearance: when did the user see any content instead of a blank page? Main content: when did the largest element that matters (hero image or big heading) appear? Responsiveness: when they tapped the button, how long until visible feedback? Stability: did elements jump during load, causing a missed tap or lost reading position? These four moments are the spirit of Core Web Vitals, studied deeply in lesson three (LCP for main content, INP for responsiveness, CLS for stability).",
            "A good performance goal reads like: 'Largest content (LCP) at 2.5 seconds or less for three quarters of real mobile visits.' Notice the elements: a named metric, a numeric threshold, a share of visits rather than an average hiding the slow tail, and a device context. 'The site is fast' is not a goal; a sentence like this is a goal you can verify, celebrate, or fix.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: شكوى المستخدم وأي لحظة تقيسها أولًا",
            en: "Decision table: the user's complaint and which moment to measure first",
          },
          headers: {
            ar: ["الشكوى", "اللحظة المرجحة", "أول قياس"],
            en: ["Complaint", "Likely moment", "First measurement"],
          },
          rows: [
            {
              cellsAr: [
                "صفحة بيضاء طويلًا",
                "الظهور الأول وTTFB",
                "Network: زمن المستند وأول بايت",
              ],
              cellsEn: [
                "Long blank page",
                "First appearance and TTFB",
                "Network: document time and first byte",
              ],
            },
            {
              cellsAr: [
                "النص ظهر والصورة الكبيرة تأخرت",
                "المحتوى الرئيسي LCP",
                "Lighthouse: عنصر LCP وسببه",
              ],
              cellsEn: [
                "Text appeared, big image late",
                "Main content LCP",
                "Lighthouse: LCP element and its cause",
              ],
            },
            {
              cellsAr: [
                "الزر لا يستجيب للنقر",
                "الاستجابة INP ومهام طويلة",
                "Performance: مهام الخيط الرئيسي",
              ],
              cellsEn: [
                "Button ignores taps",
                "Responsiveness INP, long tasks",
                "Performance: main-thread tasks",
              ],
            },
            {
              cellsAr: [
                "الصفحة تقفز أثناء القراءة",
                "الثبات CLS",
                "أبعاد صور وخطوط وإعلانات بلا حجز مساحة",
              ],
              cellsEn: [
                "Page jumps while reading",
                "Stability CLS",
                "Image/font/ad sizes without reserved space",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "كلفة خفية: بيانات وبطارية وأجهزة ضعيفة وعدالة وصول",
          en: "Hidden costs: data, battery, weak devices, and fair access",
        },
        paragraphs: {
          ar: [
            "كل ميغابايت زائدة يدفعها المستخدم من باقته، وكل سكربت ثقيل يستهلك معالجًا وبطارية على جوال متوسط قد يكون أضعف بكثير من جهاز التطوير. الأداء بهذا المعنى مسألة عدالة وصول: موقع لا يعمل إلا على أحدث هاتف وشبكة سريعة يستبعد جزءًا من جمهوره الحقيقي، خصوصًا في أسواق عربية واسعة تعتمد الجوال أولًا. التصميم للأداء يعني افتراض جهاز متوسط وشبكة متقلبة كحالة طبيعية لا استثناء.",
            "في المقابل، الأداء ليس سباقًا نحو الصفر: حذف كل صورة وخط وميزة يدمر المنتج. الحرفة هي موازنة: قيمة كل بايت وكل سكربت مقابل كلفته على اللحظات الأربع، وميزانية أداء (Performance Budget) تحسم النقاش برقم متفق عليه بدل ذوق كل طرف، وسنبنيها في وحدة الإنتاج.",
          ],
          en: [
            "Every extra megabyte is paid from the user's data plan, and every heavy script burns CPU and battery on a mid-range phone possibly far weaker than the dev machine. Performance in this sense is fair access: a site that only works on the newest phone and fast network excludes part of its real audience, especially in large Arabic markets that are mobile-first. Designing for performance means assuming a mid-range device and variable network as the normal case, not the exception.",
            "Conversely, performance is not a race to zero: deleting every image, font, and feature destroys the product. The craft is balance: the value of each byte and script against its cost to the four moments, with a performance budget settling arguments by an agreed number instead of each side's taste; we build one in the production unit.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحكم من جهاز التطوير السريع",
          en: "Mistake: judging from the fast dev machine",
        },
        body: {
          ar: "جهازك وشبكتك أسرع من جمهورك غالبًا؛ قِس بمحاكاة جوال متوسط وشبكة مقيدة، وصدّق بيانات الزيارات الحقيقية عند توفرها.",
          en: "Your device and network are usually faster than your audience's; measure with mid-range mobile and throttled network emulation, and trust real-visit data when available.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط يخفي الذيل البطيء",
          en: "Mistake: an average hiding the slow tail",
        },
        body: {
          ar: "متوسط تحميل جيد قد يخفي ربع زيارات بطيئة جدًا؛ انظر إلى النسب المئوية مثل p75 لا المتوسط وحده.",
          en: "A good average load can hide a quarter of very slow visits; look at percentiles such as p75, not the average alone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين بلا قياس قبل وبعد",
          en: "Mistake: optimizing without before/after measurement",
        },
        body: {
          ar: "تغيير بلا قياس قبله وبعده بنفس السياق رأي لا تحسين؛ قد يبطئ ما ظننته تسريعًا.",
          en: "A change without measurement before and after in the same context is an opinion, not an improvement; it may slow what you thought you sped up.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة لحظات لصفحة منتج",
          en: "Exercise: a moments map for a product page",
        },
        prompt: {
          ar: "اختر صفحة منتج في متجر تتخيله: حدد عنصر المحتوى الرئيسي، وأهم نقرة، وأخطر مصدر قفز تخطيط، واكتب هدف أداء واحدًا بصيغة مقياس وحد ونسبة وسياق.",
          en: "Pick a product page in an imagined store: name the main-content element, the most important tap, and the riskiest layout-shift source, and write one performance goal as metric, threshold, share, and context.",
        },
        requirements: {
          ar: [
            "العناصر الثلاثة مسماة تحديدًا لا عمومًا.",
            "الهدف فيه مقياس وحد رقمي ونسبة زيارات وجهاز.",
          ],
          en: [
            "The three elements named specifically, not generally.",
            "The goal contains a metric, numeric threshold, visit share, and device.",
          ],
        },
        hint: {
          ar: "المحتوى الرئيسي غالبًا صورة المنتج الكبيرة؛ أهم نقرة زر الشراء؛ القفز من صورة بلا أبعاد أو شريط خصم يظهر متأخرًا.",
          en: "Main content is usually the large product image; the key tap is buy; shifting comes from a dimensionless image or a late discount banner.",
        },
        solution: {
          language: "text",
          code: "Main content: product hero image (LCP candidate)\nKey tap: Add to cart button (INP)\nShift risk: discount banner injected above price (CLS)\nGoal: LCP <= 2.5s at p75 of real mobile visits",
          explanation: {
            ar: "خريطة من أربعة أسطر تحوّل «الصفحة بطيئة» إلى ثلاثة مواضع قياس وهدف واحد قابل للتحقق.",
            en: "A four-line map turns 'the page is slow' into three measurement points and one verifiable goal.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حساب نقل توضيحي",
          en: "Exercise: illustrative transfer math",
        },
        prompt: {
          ar: "صفحة تنقل 900 كيلوبايت مضغوطة على اتصال فعّال 3 ميغابت/ثانية. احسب زمن النقل التقريبي وحده، واذكر ما لا يشمله الحساب. وسّم نتيجتك كمثال حسابي.",
          en: "A page transfers 900 KB compressed over an effective 3 Mbps connection. Compute approximate transfer time alone and state what the math excludes. Label your result an arithmetic example.",
        },
        requirements: {
          ar: [
            "تحويل البايت إلى بت قبل القسمة.",
            "ذكر مرحلتين على الأقل خارج الحساب.",
          ],
          en: [
            "Convert bytes to bits before dividing.",
            "Name at least two stages outside the calculation.",
          ],
        },
        hint: {
          ar: "900 كيلوبايت × 8 = 7.2 ميغابت؛ اقسم على 3.",
          en: "900 KB × 8 = 7.2 Mb; divide by 3.",
        },
        solution: {
          language: "python",
          code: 'size_kb = 900\nspeed_mbps = 3\ntransfer_s = size_kb * 8 / 1000 / speed_mbps\nprint(f"illustrative transfer time: {transfer_s:.1f}s")\n# excludes: DNS/TLS, server TTFB, parsing, rendering, interaction',
          explanation: {
            ar: "نحو 2.4 ثانية نقلًا وحده في هذا المثال الحسابي؛ الزمن المحسوس أكبر بمراحل الشبكة والخادم والتحليل والرسم.",
            en: "About 2.4 seconds of transfer alone in this arithmetic example; felt time is larger with network, server, parsing, and rendering stages.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البطء يكلف مغادرة وتحويلًا وبحثًا وبيانات وبطارية، بلا نسبة سحرية واحدة لكل المواقع.",
      "المستخدم يشعر بأربع لحظات: ظهور، محتوى رئيسي، استجابة، ثبات.",
      "التحميل سلسلة مراحل؛ حدد المرحلة السارقة للوقت قبل أي تحسين.",
      "الزيارة الأولى والمتكررة تجربتان مختلفتان بفضل الكاش.",
      "هدف الأداء مقياس وحد ونسبة زيارات وسياق، لا «اجعله أسرع».",
    ],
    takeawaysEn: [
      "Slowness costs abandonment, conversion, search, data, and battery, with no single magic ratio for all sites.",
      "The user feels four moments: appearance, main content, responsiveness, stability.",
      "Loading is a chain of stages; find the stage stealing time before optimizing.",
      "First and repeat visits are different experiences thanks to cache.",
      "A performance goal is metric, threshold, visit share, and context, not 'make it faster'.",
    ],
    glossary: [
      {
        term: "أداء الويب (Web performance)",
        definition: {
          ar: "سرعة ظهور المحتوى المفيد واستجابة الصفحة وثباتها.",
          en: "How fast useful content appears, the page responds, and layout stays stable.",
        },
      },
      {
        term: "زمن أول بايت (TTFB)",
        definition: {
          ar: "من بدء الطلب حتى وصول أول بايت من الرد.",
          en: "From request start until the first response byte arrives.",
        },
      },
      {
        term: "الكاش (Cache)",
        definition: {
          ar: "ذاكرة تحفظ موارد ليعاد استخدامها دون تنزيل جديد.",
          en: "Storage keeping resources for reuse without re-downloading.",
        },
      },
      {
        term: "النسبة المئوية p75",
        definition: {
          ar: "القيمة التي تقع 75% من الزيارات عندها أو أسرع منها.",
          en: "The value at or below which 75% of visits fall.",
        },
      },
      {
        term: "ميزانية الأداء (Performance budget)",
        definition: {
          ar: "حدود متفق عليها لحجم الصفحة ومقاييسها لا تُتجاوز.",
          en: "Agreed limits on page size and metrics that must not be exceeded.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مثال حسابي توضيحي: زمن نقل تقريبي لا قياس فعلي\nsize_mb = 1.5\nspeed_mbps = 1.6\nprint(f"transfer ~= {size_mb * 8 / speed_mbps:.1f}s (illustrative)")',
    quiz: [
      {
        questionAr:
          "متجر يقول «موقعنا سريع، يفتح عندي فورًا» على جهاز مكتبي بشبكة مكتب سريعة، وجمهوره جوال بشبكات متقلبة. الحكم المهني؟",
        questionEn:
          "A store says 'our site is fast, it opens instantly for me' on a desktop with fast office network, while its audience is mobile on variable networks. Professional verdict?",
        optionsAr: [
          "قياس غير ممثل للجمهور؛ قِس بمحاكاة جوال متوسط وبيانات زيارات حقيقية",
          "الموقع سريع قطعًا ما دام يفتح عند المدير",
          "الجمهور مخطئ في شكواه",
          "الحل حذف كل الصور فورًا",
        ],
        optionsEn: [
          "An unrepresentative measurement; measure with mid-range mobile emulation and real-visit data",
          "The site is definitely fast if it opens for the manager",
          "The audience is wrong to complain",
          "The fix is deleting all images immediately",
        ],
        answer: 0,
        explanationAr:
          "الأداء يُقاس في سياق الجمهور الحقيقي لا سياق فريق التطوير.",
        explanationEn:
          "Performance is measured in the real audience's context, not the dev team's.",
      },
      {
        questionAr:
          "صفحة ظهر نصها بسرعة لكن صورة البطل الكبيرة وصلت بعد ثوانٍ، فبدت الصفحة «فارغة المهم». أي لحظة تأخرت؟",
        questionEn:
          "A page's text appeared fast but the large hero image arrived seconds later, so the page felt 'empty of what matters'. Which moment lagged?",
        optionsAr: [
          "ثبات التخطيط CLS فقط",
          "المحتوى الرئيسي LCP",
          "استجابة النقرة INP",
          "زمن أول بايت وحده حتمًا",
        ],
        optionsEn: [
          "Layout stability, CLS only",
          "Main content, LCP",
          "Tap responsiveness, INP",
          "First-byte time alone, necessarily",
        ],
        answer: 1,
        explanationAr:
          "أكبر عنصر مرئي متأخر هو مشكلة LCP كلاسيكية حتى لو ظهر النص مبكرًا.",
        explanationEn:
          "A late largest visible element is a classic LCP problem even if text appeared early.",
      },
      {
        questionAr:
          "لماذا لا نأخذ نسبة منشورة من شركة كبرى «كل ثانية تأخير تخفض المبيعات كذا» كقانون لموقعنا؟",
        questionEn:
          "Why not take a large company's published 'each second of delay cuts sales by X' as a law for our site?",
        optionsAr: [
          "لأن الأداء لا يؤثر في المبيعات أصلًا",
          "لأن النسب المنشورة دائمًا مزيفة",
          "لأنها تصف موقعهم وجمهورهم؛ موقعنا يحتاج قياسه قبل وبعد بنفسه",
          "لأن المبيعات لا تُقاس",
        ],
        optionsEn: [
          "Because performance never affects sales",
          "Because published ratios are always fabricated",
          "Because it describes their site and audience; ours needs its own before/after measurement",
          "Because sales cannot be measured",
        ],
        answer: 2,
        explanationAr:
          "الاتجاه عام، لكن الرقم خاص بسياقه؛ الصدق يقتضي قياس موقعك أنت.",
        explanationEn:
          "The direction is general, the number is context-specific; honesty requires measuring your own site.",
      },
      {
        questionAr: "أي صياغة هدف أداء قابلة للتحقق؟",
        questionEn: "Which performance goal formulation is verifiable?",
        optionsAr: [
          "الموقع أسرع من المنافسين",
          "تحسين الأداء قدر الإمكان",
          "درجة Lighthouse كاملة دائمًا",
          "LCP عند 2.5 ثانية أو أقل في p75 من زيارات الجوال الحقيقية",
        ],
        optionsEn: [
          "Faster than competitors",
          "Improve performance as much as possible",
          "A perfect Lighthouse score always",
          "LCP at 2.5s or less at p75 of real mobile visits",
        ],
        answer: 3,
        explanationAr: "مقياس وحد ونسبة وسياق يجعل الهدف قابلًا للقياس والحكم.",
        explanationEn:
          "Metric, threshold, share, and context make a goal measurable and judgeable.",
      },
    ],
  },
  {
    slug: "rendering-pipeline-critical-rendering-path",
    titleAr:
      "خط أنابيب العرض والمسار الحرج (Rendering Pipeline & Critical Rendering Path): من HTML إلى بكسلات",
    titleEn:
      "Rendering pipeline and critical rendering path: from HTML to pixels",
    summaryAr:
      "كيف يحوّل المتصفح ملفاتك إلى صورة مرئية؟ HTML يصبح شجرة DOM، وCSS يصبح CSSOM، ويندمجان في شجرة عرض، ثم تخطيط يحسب الأحجام والمواضع، ورسم يملأ البكسلات، وتركيب يدمج الطبقات. المسار الحرج (Critical Rendering Path) هو سلسلة الموارد والخطوات التي لا يظهر أول محتوى قبل اكتمالها، وفهمه يفسر لماذا يحجب CSS الرسم ولماذا قد يحجب JavaScript التحليل، وأين تختصر الوقت بأمان.",
    summaryEn:
      "How does the browser turn your files into a visible picture? HTML becomes a DOM tree, CSS becomes CSSOM, they merge into a render tree, layout computes sizes and positions, paint fills pixels, and compositing merges layers. The critical rendering path is the chain of resources and steps that must complete before first content appears, and understanding it explains why CSS blocks rendering, why JavaScript can block parsing, and where you can safely cut time.",
    duration: "100 دقيقة",
    source: "https://web.dev/articles/critical-rendering-path",
    prerequisitesAr: [
      "الدرس السابق: لحظات الأداء الأربع ومراحل التحميل.",
      "أساسيات HTML وCSS وJavaScript من كورساتها.",
    ],
    prerequisitesEn: [
      "Previous lesson: the four performance moments and load stages.",
      "HTML, CSS, and JavaScript basics from their courses.",
    ],
    objectivesAr: [
      "تتبع خطوات العرض: DOM وCSSOM وشجرة عرض وتخطيط ورسم وتركيب.",
      "شرح لماذا CSS حاجب للرسم وJavaScript التقليدي حاجب للتحليل.",
      "تمييز الموارد الحرجة لأول ظهور من موارد يمكن تأجيلها.",
      "تقصير المسار الحرج: CSS حرج مضمّن، تأجيل سكربتات، وتقليل سلاسل الاكتشاف.",
      "تشخيص صفحة بيضاء طويلة بفرضية مسار حرج وقياس يؤكدها أو ينفيها.",
    ],
    objectivesEn: [
      "Trace rendering steps: DOM, CSSOM, render tree, layout, paint, compositing.",
      "Explain why CSS blocks rendering and classic JavaScript blocks parsing.",
      "Distinguish critical resources for first appearance from deferrable ones.",
      "Shorten the critical path: inlined critical CSS, deferred scripts, fewer discovery chains.",
      "Diagnose a long blank page with a critical-path hypothesis and a measurement that confirms or refutes it.",
    ],
    explanationAr: [
      "يقرأ المتصفح HTML تدريجيًا ويبني شجرة DOM (نموذج كائنات المستند: عناصر الصفحة كعقد متداخلة). بالتوازي يقرأ CSS ويبني CSSOM (قواعد الأنماط المحسوبة لكل عنصر). يندمج الاثنان في شجرة العرض (Render Tree) التي تضم ما سيُعرض فعلًا بأنماطه، ثم التخطيط (Layout) يحسب حجم كل عنصر وموضعه، والرسم (Paint) يملأ النصوص والألوان والحدود في طبقات، والتركيب (Compositing) يدمج الطبقات على الشاشة ويدير حركتها. تغيير لاحق قد يعيد بعض الخطوات: تغيير عرض عنصر يعيد التخطيط والرسم، بينما تحريك عنصر بـtransform قد يكتفي بالتركيب الأرخص.",
      "المسار الحرج هو ما يجب أن يكتمل قبل أول رسم مفيد: تنزيل HTML، واكتشاف وتنزيل وتحليل CSS الحاجب، وتنفيذ أي JavaScript حاجب للتحليل في الطريق، ثم بناء الشجرة والتخطيط والرسم. CSS حاجب للرسم لأن المتصفح لا يرسم صفحة بأنماط ناقصة ثم يعيد رسمها بشكل مختلف؛ وJavaScript التقليدي دون defer أو async حاجب للتحليل لأن السكربت قد يعدّل المستند أثناء بنائه، فيتوقف محلل HTML حتى يُنزَّل السكربت ويُنفَّذ. كل مورد حرج إضافي وسلسلة اكتشاف أطول (HTML يكتشف CSS يكتشف خطًا) يطيل الصفحة البيضاء.",
      "تقصير المسار الحرج ثلاث حركات: تقليل عدد الموارد الحرجة وحجمها (CSS أصغر، سكربتات مؤجلة)، وتقليل سلاسل الاكتشاف (إعلان الموارد المهمة مبكرًا في HTML بدل اكتشافها متأخرًا من ملف آخر)، وتقديم محتوى أول الشاشة قبل بقية الصفحة (CSS الحرج لأعلى الصفحة مضمّنًا في HTML وبقية الأنماط لاحقًا). الحذر واجب: تضمين CSS ضخم في كل صفحة يلغي فائدة الكاش، وتأجيل سكربت يعتمد عليه محتوى ظاهر قد يكسر التجربة؛ القياس قبل وبعد يحسم.",
    ],
    explanationEn: [
      "The browser parses HTML incrementally into a DOM tree (document object model: page elements as nested nodes). In parallel it parses CSS into CSSOM (computed style rules per element). They merge into a render tree of what will actually display with its styles, then layout computes each element's size and position, paint fills text, colors, and borders into layers, and compositing merges layers on screen and animates them. Later changes redo some steps: changing an element's width redoes layout and paint, while moving it with transform may only need cheaper compositing.",
      "The critical path is what must complete before first useful paint: downloading HTML, discovering, downloading, and parsing blocking CSS, executing any parser-blocking JavaScript in the way, then tree building, layout, and paint. CSS blocks rendering because the browser will not paint a page with incomplete styles then repaint it differently; classic JavaScript without defer or async blocks parsing because the script may modify the document mid-build, so the HTML parser pauses until the script downloads and runs. Each extra critical resource and longer discovery chain (HTML discovers CSS discovers a font) lengthens the blank page.",
      "Shortening the critical path has three moves: fewer and smaller critical resources (smaller CSS, deferred scripts), shorter discovery chains (declaring important resources early in HTML instead of discovering them late from another file), and delivering above-the-fold content before the rest (critical CSS for the top of the page inlined in HTML, remaining styles later). Caution is required: inlining huge CSS in every page cancels cache benefits, and deferring a script that visible content depends on can break the experience; before/after measurement decides.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — صفحة صغيرة ومسارها الحرج خطوة بخطوة",
          en: "Start here: an easy example first — a small page and its critical path, step by step",
        },
        paragraphs: {
          ar: [
            "(1) المتصفح ينزّل HTML التالي ويبدأ تحليله. (2) يقابل رابط CSS في الرأس فينزّله؛ الرسم ينتظر اكتمال CSS لأنه حاجب. (3) يقابل سكربتًا تقليديًا في الرأس فيتوقف التحليل حتى ينزّل وينفّذ — لاحظ أن السكربت صغير لكنه في أسوأ موضع. (4) يكمل بناء DOM، يدمج CSSOM، يحسب التخطيط، يرسم العنوان. (5) جرّب بنفسك: انقل السكربت لآخر الجسم أو أضف defer، وأعد القياس في Network وPerformance؛ النتيجة المتوقعة وصفًا ظهور أبكر للمحتوى لأن التحليل لم يعد محجوبًا، وحجم الفرق يختلف بسياقك.",
            "القاعدة العملية من المثال: ما في رأس المستند يقرر سرعة أول ظهور. كل ملف تضيفه هناك اسأل: هل يحتاجه أول محتوى مرئي فعلًا؟ إن لا، فمكانه مؤجل أو أسفل.",
          ],
          en: [
            "(1) The browser downloads the HTML below and starts parsing. (2) It meets the CSS link in the head and downloads it; rendering waits for CSS because it blocks. (3) It meets a classic script in the head and parsing pauses until it downloads and runs — note the script is small but in the worst position. (4) It finishes the DOM, merges CSSOM, computes layout, paints the heading. (5) Try it yourself: move the script to the end of body or add defer, and re-measure in Network and Performance; the expected result, described, is earlier content appearance because parsing is no longer blocked, and the size of the difference varies with your context.",
            "The practical rule from the example: what sits in the document head decides first-appearance speed. For every file you add there ask: does the first visible content truly need it? If not, it belongs deferred or below.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<!doctype html>\n<html lang="ar" dir="rtl">\n<head>\n  <meta charset="utf-8">\n  <link rel="stylesheet" href="style.css">\n  <script src="app.js"></script> <!-- حاجب للتحليل: موضع سيئ -->\n</head>\n<body><h1>متجر سند</h1><p>أول محتوى ينتظر CSS والسكربت.</p></body>\n</html>',
          explanation: {
            ar: "CSS في الرأس حاجب للرسم بطبيعته، والسكربت التقليدي بعده حاجب للتحليل. إصلاح السكربت: defer أو آخر الجسم.",
            en: "CSS in the head blocks rendering by nature, and the classic script after it blocks parsing. Fix the script with defer or end of body.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: أول رسم بعد اكتمال CSS وتنفيذ السكربت؛ ومع defer يظهر المحتوى قبل تنفيذ السكربت عادة.",
        },
      },
      {
        title: {
          ar: "defer وasync ووحدات: كيف تخرج السكربتات من المسار الحرج",
          en: "defer, async, and modules: getting scripts off the critical path",
        },
        paragraphs: {
          ar: [
            "السكربت التقليدي يحجب التحليل. async ينزّل بالتوازي وينفّذ فور اكتماله قاطعًا التحليل لحظتها، بترتيب غير مضمون بين السكربتات — مناسب لسكربت مستقل كتحليلات. defer ينزّل بالتوازي وينفّذ بعد اكتمال تحليل HTML وبترتيب ظهوره — مناسب لسكربتات التطبيق المعتمدة على DOM وعلى بعضها. سكربتات الوحدات type=module مؤجلة افتراضيًا كـdefer. اختيار الخاطئ يكسر: async لسكربت يعتمد على مكتبة قبله قد ينفّذ قبلها.",
            "كذلك CSS: ملف أنماط واحد مضغوط أصغر مسارًا من ملفات كثيرة متسلسلة، وأنظمة البناء الحديثة تجمّع وتقسّم بوعي. وCSS الحرج المضمّن (أنماط أعلى الشاشة داخل HTML) يلغي انتظار ملف لأول رسم، لكنه يضخّم كل مستند ولا يُكاش منفصلًا؛ ينفع حين يكون صغيرًا ومستقرًا، ويضر حين يكبر أو يتغير كل نشر.",
          ],
          en: [
            "A classic script blocks parsing. async downloads in parallel and executes the moment it completes, interrupting parsing then, with no guaranteed order between scripts — suited to an independent script like analytics. defer downloads in parallel and executes after HTML parsing completes, in document order — suited to app scripts depending on the DOM and each other. Module scripts (type=module) are deferred by default like defer. The wrong choice breaks things: async on a script depending on a prior library may run before it.",
            "CSS likewise: one compressed stylesheet is a shorter path than many serial files, and modern build systems bundle and split deliberately. Inlined critical CSS (above-the-fold styles inside HTML) removes a file wait for first paint, but inflates every document and is not cached separately; it helps when small and stable, and hurts when large or changing every deploy.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أين يذهب كل مورد بالنسبة لأول رسم؟",
            en: "Decision table: where does each resource belong relative to first paint?",
          },
          headers: {
            ar: ["المورد", "الموضع", "السبب"],
            en: ["Resource", "Placement", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "CSS أعلى الشاشة",
                "مضمّن صغير أو ملف مبكر",
                "يحتاجه أول رسم فعلًا",
              ],
              cellsEn: [
                "Above-the-fold CSS",
                "Small inline or early file",
                "First paint truly needs it",
              ],
            },
            {
              cellsAr: [
                "سكربت تطبيق يعتمد DOM",
                "defer",
                "تنزيل متوازٍ وتنفيذ بعد التحليل بترتيب",
              ],
              cellsEn: [
                "App script needing DOM",
                "defer",
                "Parallel download, ordered run after parsing",
              ],
            },
            {
              cellsAr: [
                "سكربت تحليلات مستقل",
                "async أو مؤجل أكثر",
                "لا يعتمد ولا يُعتمد عليه لأول محتوى",
              ],
              cellsEn: [
                "Independent analytics",
                "async or later",
                "Nothing for first content depends on it",
              ],
            },
            {
              cellsAr: [
                "CSS أسفل الصفحة",
                "تحميل لاحق غير حاجب",
                "لا يحتاجه أول رسم",
              ],
              cellsEn: [
                "Below-the-fold CSS",
                "Later non-blocking load",
                "First paint does not need it",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعادة التخطيط والرسم: كلفة ما بعد أول ظهور",
          en: "Re-layout and repaint: the cost after first appearance",
        },
        paragraphs: {
          ar: [
            "بعد أول رسم، كل تغيير في الصفحة قد يعيد خطوات: تغيير عرض أو موضع يعيد التخطيط لكل ما يتأثر ثم الرسم، وتغيير لون يعيد الرسم، وتحويل transform أو شفافية opacity غالبًا تركيب فقط. قراءة قياس تخطيط (مثل offsetHeight) بعد كتابة نمط في نفس الإطار تجبر المتصفح على تخطيط متزامن قسري (Forced Synchronous Layout)، وتكرارها في حلقة «تخطيط متعثر» (Layout Thrashing) يجمّد التفاعل. القاعدة: اجمع القراءات ثم الكتابات، وحرّك بـtransform لا بـtop وleft.",
          ],
          en: [
            "After first paint, each page change may redo steps: changing width or position redoes layout for everything affected then paint, changing color redoes paint, and transform or opacity usually needs compositing only. Reading a layout measurement (like offsetHeight) after writing a style in the same frame forces synchronous layout, and repeating it in a loop (layout thrashing) freezes interaction. The rule: batch reads then writes, and animate with transform, not top and left.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سكربتات تقليدية في الرأس",
          en: "Mistake: classic scripts in the head",
        },
        body: {
          ar: "كل سكربت حاجب في الرأس يطيل الصفحة البيضاء؛ defer هو الافتراضي الآمن لسكربتات التطبيق.",
          en: "Every blocking head script lengthens the blank page; defer is the safe default for app scripts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تضمين CSS ضخم في كل صفحة",
          en: "Mistake: inlining huge CSS into every page",
        },
        body: {
          ar: "CSS حرج صغير يسرّع أول رسم؛ CSS كامل مضمّن يضخّم كل مستند ويلغي الكاش فيبطئ الزيارات المتكررة.",
          en: "Small critical CSS speeds first paint; full inlined CSS inflates every document and cancels cache, slowing repeat visits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلاسل اكتشاف طويلة",
          en: "Mistake: long discovery chains",
        },
        body: {
          ar: "HTML يكتشف CSS يكتشف خطًا يكتشف صورة خلفية: كل حلقة رحلة شبكة قبل أول رسم؛ أعلن الحرج مبكرًا.",
          en: "HTML discovers CSS discovers a font discovers a background image: each link is a network trip before first paint; declare critical resources early.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إخراج سكربتات من المسار الحرج",
          en: "Exercise: move scripts off the critical path",
        },
        prompt: {
          ar: "رأس صفحة فيه مكتبة يعتمد عليها سكربت تطبيق، وسكربت تحليلات مستقل، وكلها تقليدية. أعد كتابة الوسوم بالمواضع والخصائص الصحيحة وبرر كل اختيار.",
          en: "A page head has a library an app script depends on and an independent analytics script, all classic. Rewrite the tags with correct placement and attributes and justify each choice.",
        },
        requirements: {
          ar: [
            "ترتيب تنفيذ المكتبة قبل التطبيق مضمون.",
            "التحليلات لا تحجب أول محتوى.",
          ],
          en: [
            "Library-before-app execution order guaranteed.",
            "Analytics does not block first content.",
          ],
        },
        hint: {
          ar: "defer يحفظ الترتيب؛ async للمستقل.",
          en: "defer preserves order; async is for the independent one.",
        },
        solution: {
          language: "html",
          code: '<script defer src="lib.js"></script>\n<script defer src="app.js"></script>\n<script async src="analytics.js"></script>',
          explanation: {
            ar: "defer ينزّل بالتوازي وينفّذ بعد التحليل بترتيب المستند فيضمن المكتبة قبل التطبيق؛ async للتحليلات المستقلة.",
            en: "defer downloads in parallel and runs after parsing in document order, guaranteeing library before app; async suits independent analytics.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص صفحة بيضاء",
          en: "Exercise: diagnose a blank page",
        },
        prompt: {
          ar: "صفحة بيضاء ثانيتين ثم يظهر كل شيء دفعة واحدة، والمستند نفسه وصل سريعًا. اكتب فرضيتين من المسار الحرج وقياسًا يميز بينهما.",
          en: "A page is blank for two seconds then everything appears at once, and the document itself arrived fast. Write two critical-path hypotheses and a measurement distinguishing them.",
        },
        requirements: {
          ar: [
            "فرضيتان مختلفتان: CSS حاجب وسكربت حاجب مثلًا.",
            "قياس محدد: شلال Network أو أثر Performance.",
          ],
          en: [
            "Two distinct hypotheses, e.g. blocking CSS and blocking script.",
            "A specific measurement: Network waterfall or Performance trace.",
          ],
        },
        hint: {
          ar: "في الشلال ابحث عن ملف ينتهي عنده الانتظار ويبدأ الرسم بعده مباشرة.",
          en: "In the waterfall, find the file whose finish immediately precedes first paint.",
        },
        solution: {
          language: "text",
          code: "H1: large blocking CSS delays first paint.\nH2: classic head script blocks parsing.\nTest: Network waterfall + Performance trace;\nwhichever resource ends right before first paint is the blocker.\nFix, re-measure same context, compare first paint.",
          explanation: {
            ar: "فرضية وقياس يميز وإصلاح وإعادة قياس بنفس السياق: منهج تشخيص لا تخمين.",
            en: "Hypothesis, distinguishing measurement, fix, and same-context re-measurement: diagnosis, not guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العرض خطوات: DOM وCSSOM وشجرة عرض وتخطيط ورسم وتركيب.",
      "CSS يحجب الرسم والسكربت التقليدي يحجب التحليل؛ كلاهما في المسار الحرج.",
      "defer لسكربتات التطبيق بترتيب، async للمستقل، والوحدات مؤجلة افتراضيًا.",
      "قصّر المسار: موارد حرجة أقل وأصغر وسلاسل اكتشاف أقصر.",
      "حرّك بـtransform واجمع قراءات التخطيط قبل كتاباته تجنبًا للتخطيط القسري.",
    ],
    takeawaysEn: [
      "Rendering is steps: DOM, CSSOM, render tree, layout, paint, compositing.",
      "CSS blocks rendering and classic scripts block parsing; both sit on the critical path.",
      "defer for ordered app scripts, async for independent ones, modules deferred by default.",
      "Shorten the path: fewer, smaller critical resources and shorter discovery chains.",
      "Animate with transform and batch layout reads before writes to avoid forced layout.",
    ],
    glossary: [
      {
        term: "شجرة DOM",
        definition: {
          ar: "تمثيل عناصر HTML كعقد متداخلة يبنيه المحلل.",
          en: "HTML elements as nested nodes built by the parser.",
        },
      },
      {
        term: "CSSOM",
        definition: {
          ar: "قواعد الأنماط المحسوبة من ملفات CSS.",
          en: "Computed style rules from CSS files.",
        },
      },
      {
        term: "المسار الحرج (Critical rendering path)",
        definition: {
          ar: "الموارد والخطوات الواجبة قبل أول رسم مفيد.",
          en: "Resources and steps required before first useful paint.",
        },
      },
      {
        term: "التخطيط (Layout)",
        definition: {
          ar: "حساب حجم كل عنصر وموضعه.",
          en: "Computing each element's size and position.",
        },
      },
      {
        term: "التركيب (Compositing)",
        definition: {
          ar: "دمج طبقات الرسم على الشاشة وإدارتها.",
          en: "Merging painted layers onto the screen.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '<!-- مسار حرج أقصر: CSS مبكر، سكربتات مؤجلة بترتيب -->\n<link rel="stylesheet" href="critical.css">\n<script defer src="lib.js"></script>\n<script defer src="app.js"></script>',
    quiz: [
      {
        questionAr: "لماذا يحجب CSS الرسم الأول؟",
        questionEn: "Why does CSS block first rendering?",
        optionsAr: [
          "لأن CSS أكبر من HTML دائمًا",
          "المتصفح لا يرسم بأنماط ناقصة ثم يعيد رسم صفحة مختلفة الشكل",
          "لأن الخادم يفرض ذلك",
          "لا يحجب أبدًا",
        ],
        optionsEn: [
          "Because CSS is always larger than HTML",
          "The browser will not paint with incomplete styles then repaint a differently shaped page",
          "Because the server mandates it",
          "It never blocks",
        ],
        answer: 1,
        explanationAr:
          "رسم بلا أنماط ثم قفزة شكلية تجربة أسوأ من انتظار قصير محسوب.",
        explanationEn:
          "Painting unstyled then jumping shape is a worse experience than a short calculated wait.",
      },
      {
        questionAr:
          "سكربت تطبيق يعتمد على مكتبة قبله وعلى DOM جاهز. الاختيار الصحيح؟",
        questionEn:
          "An app script depends on a prior library and a ready DOM. Correct choice?",
        optionsAr: [
          "async للاثنين",
          "تقليدي في الرأس",
          "defer للاثنين بترتيب المستند",
          "حذف المكتبة",
        ],
        optionsEn: [
          "async on both",
          "Classic in the head",
          "defer on both, in document order",
          "Delete the library",
        ],
        answer: 2,
        explanationAr: "defer ينزّل متوازيًا وينفّذ بعد التحليل وبترتيب الظهور.",
        explanationEn:
          "defer downloads in parallel and executes after parsing in document order.",
      },
      {
        questionAr: "تحريك بطاقة بـtransform بدل تغيير top أرخص غالبًا لأنه…",
        questionEn:
          "Moving a card with transform instead of changing top is usually cheaper because…",
        optionsAr: [
          "يوقف JavaScript",
          "يصغّر حجم الصفحة",
          "يلغي الحاجة إلى CSS",
          "يكتفي بالتركيب دون إعادة تخطيط ورسم",
        ],
        optionsEn: [
          "It stops JavaScript",
          "It shrinks page size",
          "It removes the need for CSS",
          "It needs compositing only, without re-layout and repaint",
        ],
        answer: 3,
        explanationAr: "خطوات أقل معادة تعني إطارات أرخص وحركة أنعم.",
        explanationEn:
          "Fewer redone steps mean cheaper frames and smoother motion.",
      },
      {
        questionAr: "تضمين CSS الكامل الضخم في كل مستند HTML مشكلته الأساسية؟",
        questionEn:
          "The core problem with inlining the full huge CSS into every HTML document?",
        optionsAr: [
          "يضخّم كل مستند ويلغي كاش ملف منفصل فيضر الزيارات المتكررة",
          "يمنع المتصفح من الرسم",
          "يكسر JavaScript",
          "لا مشكلة إطلاقًا",
        ],
        optionsEn: [
          "It inflates every document and cancels separate-file caching, hurting repeat visits",
          "It prevents the browser from painting",
          "It breaks JavaScript",
          "No problem at all",
        ],
        answer: 0,
        explanationAr:
          "الحرج الصغير المستقر فقط يستحق التضمين؛ الباقي ملف قابل للكاش.",
        explanationEn:
          "Only small stable critical CSS earns inlining; the rest belongs in a cacheable file.",
      },
    ],
  },
  {
    slug: "core-web-vitals-lcp-inp-cls",
    titleAr:
      "مقاييس الويب الأساسية (Core Web Vitals): LCP وINP وCLS بحدودها وأسبابها",
    titleEn:
      "Core Web Vitals: LCP, INP, and CLS with their thresholds and causes",
    summaryAr:
      "ثلاثة مقاييس تلخص تجربة المستخدم الحقيقية: أكبر محتوى مرئي LCP لسرعة التحميل المحسوسة، والتفاعل التالي INP لاستجابة النقرات والكتابة، وإزاحة التخطيط التراكمية CLS للثبات البصري. حدود «الجيد» الرسمية عند النسبة المئوية 75 من الزيارات: LCP حتى 2.5 ثانية، INP حتى 200 مللي ثانية، CLS حتى 0.1. ندرس تعريف كل مقياس بدقة، وأسبابه الشائعة، وأول إصلاح لكل سبب.",
    summaryEn:
      "Three metrics summarize real user experience: Largest Contentful Paint (LCP) for perceived loading speed, Interaction to Next Paint (INP) for tap and typing responsiveness, and Cumulative Layout Shift (CLS) for visual stability. Official 'good' thresholds at the 75th percentile of visits: LCP up to 2.5 seconds, INP up to 200 milliseconds, CLS up to 0.1. We study each metric's precise definition, common causes, and first fix per cause.",
    duration: "105 دقائق",
    source: "https://web.dev/articles/vitals",
    prerequisitesAr: [
      "الدرسان السابقان: لحظات الأداء والمسار الحرج.",
      "فكرة النسبة المئوية p75 من الدرس الأول.",
    ],
    prerequisitesEn: [
      "Previous two lessons: performance moments and the critical path.",
      "The p75 percentile idea from lesson one.",
    ],
    objectivesAr: [
      "تعريف LCP وINP وCLS بدقة وحدود الجيد عند p75.",
      "تفكيك LCP إلى مراحله: TTFB وتأخير تحميل المورد وزمنه وتأخير الرسم.",
      "تفكيك INP إلى تأخير إدخال ومعالجة وعرض الإطار التالي.",
      "حساب CLS كمفهوم: كسر أثر × كسر مسافة، ومصادر القفز الشائعة.",
      "ربط كل مقياس متعثر بأول إصلاح عملي وقياس تحقق.",
    ],
    objectivesEn: [
      "Define LCP, INP, and CLS precisely with good thresholds at p75.",
      "Break LCP into phases: TTFB, resource load delay, load time, and render delay.",
      "Break INP into input delay, processing, and next-frame presentation.",
      "Understand CLS as impact fraction × distance fraction, and common shift sources.",
      "Map each failing metric to a first practical fix and a verification measurement.",
    ],
    explanationAr: [
      "LCP (Largest Contentful Paint، رسم أكبر محتوى) زمن ظهور أكبر عنصر مرئي في إطار العرض: صورة بطل أو عنوان كبير أو كتلة نص. حد الجيد 2.5 ثانية أو أقل عند p75. يتفكك إلى أربع مراحل: زمن أول بايت TTFB (الخادم والشبكة قبل المستند)، تأخير تحميل مورد LCP (من وصول المستند حتى بدء تنزيل الصورة مثلًا — اكتشاف متأخر أو أولوية منخفضة)، زمن تحميل المورد نفسه (حجم وشبكة)، وتأخير الرسم (المورد وصل لكن الرسم انتظر CSS أو JavaScript أو خطًا). التفكيك يمنع إصلاحًا أعمى: صورة مضغوطة لا تعالج TTFB بطيئًا، وخادم سريع لا يعالج صورة مكتشفة متأخرًا.",
      "INP (Interaction to Next Paint، التفاعل حتى الرسم التالي) يقيس استجابة الصفحة لتفاعلات المستخدم — نقر ولمس وضغط مفتاح — من لحظة التفاعل حتى رسم الإطار التالي الذي يظهر رد الفعل، ويأخذ أسوأ تفاعلات الزيارة تقريبًا قيمة للصفحة. حد الجيد 200 مللي ثانية أو أقل عند p75. يتفكك إلى تأخير إدخال (الخيط الرئيسي مشغول بمهمة أخرى حين نقرت)، وزمن معالجة (معالجات الحدث نفسها بطيئة)، وتأخير عرض (تحديث DOM وتخطيط ورسم الإطار). عدوه الأول مهام JavaScript طويلة على الخيط الرئيسي، ودرسه المخصص لاحق في الوحدة الثانية.",
      "CLS (Cumulative Layout Shift، إزاحة التخطيط التراكمية) مجموع قفزات العناصر غير المتوقعة أثناء عمر الصفحة؛ كل قفزة درجتها كسر الأثر (نسبة إطار العرض المتأثرة) × كسر المسافة (نسبة الحركة)، وحد الجيد 0.1 أو أقل عند p75. مصادره الكلاسيكية: صور وفيديو بلا أبعاد محجوزة، إعلانات ومضمّنات تظهر متأخرة بلا مساحة، خطوط ويب تستبدل خطًا احتياطيًا بمقاسات مختلفة، ومحتوى يُحقن فوق المحتوى الحالي. القاعدة الذهبية: احجز المساحة قبل وصول المحتوى، ولا تُدخل شيئًا فوق ما يقرأه المستخدم إلا باستجابة لتفاعله.",
    ],
    explanationEn: [
      "LCP (Largest Contentful Paint) is when the largest visible element in the viewport appears: a hero image, big heading, or text block. Good is 2.5 seconds or less at p75. It decomposes into four phases: TTFB (server and network before the document), LCP resource load delay (document arrival to the image download starting — late discovery or low priority), resource load time itself (size and network), and render delay (resource arrived but paint waited on CSS, JavaScript, or a font). Decomposition prevents blind fixes: a compressed image does not cure slow TTFB, and a fast server does not cure a late-discovered image.",
      "INP (Interaction to Next Paint) measures page responsiveness to user interactions — click, tap, key press — from the interaction until the next frame painting the feedback, taking roughly the worst interactions of the visit as the page value. Good is 200 milliseconds or less at p75. It decomposes into input delay (main thread busy with another task when you tapped), processing time (the event handlers themselves are slow), and presentation delay (DOM update, layout, and frame paint). Its first enemy is long JavaScript tasks on the main thread, with a dedicated lesson later in unit two.",
      "CLS (Cumulative Layout Shift) sums unexpected element shifts over the page's life; each shift scores impact fraction (share of viewport affected) × distance fraction (share moved), and good is 0.1 or less at p75. Classic sources: images and video without reserved dimensions, ads and embeds arriving late without space, web fonts swapping in with different metrics, and content injected above existing content. The golden rule: reserve space before content arrives, and never insert anything above what the user is reading except in response to their interaction.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ثلاث لحظات في صفحة متجر واحدة خطوة بخطوة",
          en: "Start here: an easy example first — three moments on one store page, step by step",
        },
        paragraphs: {
          ar: [
            "تخيل صفحة منتج تفتح على جوال: (1) يصل المستند ويظهر هيكل الصفحة. (2) صورة المنتج الكبيرة — أكبر عنصر — تكتمل وتُرسم؛ تلك اللحظة هي LCP هذه الزيارة. (3) تنقر «أضف إلى السلة» فيتأخر تغير الزر لأن الخيط الرئيسي مشغول بسكربت تحليلات؛ زمن نقرتك حتى رسم رد الفعل مساهمة في INP. (4) شريط خصم يظهر فجأة فوق السعر فيدفع المحتوى لأسفل؛ تلك قفزة تضاف إلى CLS. ثلاث شكاوى مختلفة تمامًا من زيارة واحدة، ولكل منها مقياس وسبب وإصلاح مختلف — لهذا لا يكفي رقم «زمن التحميل» وحده.",
            "مثال حسابي موسوم كمثال: قفزة أثرت في نصف إطار العرض (كسر أثر 0.5) وحرّكت العناصر ربع ارتفاع الشاشة (كسر مسافة 0.25) درجتها 0.5×0.25=0.125، وحدها تتجاوز حد الجيد 0.1. الحساب يريك أن قفزة واحدة كبيرة قد تفسد CLS الصفحة كلها، وأن حجز مساحة الشريط مسبقًا يجعل درجتها صفرًا.",
          ],
          en: [
            "Imagine a product page opening on a phone: (1) the document arrives and the page skeleton appears. (2) The large product image — the biggest element — completes and paints; that moment is this visit's LCP. (3) You tap 'Add to cart' and the button change lags because the main thread is busy with an analytics script; your tap-to-feedback time contributes to INP. (4) A discount banner suddenly appears above the price pushing content down; that shift adds to CLS. Three completely different complaints from one visit, each with its own metric, cause, and fix — which is why a single 'load time' number is not enough.",
            "An arithmetic example, labeled as such: a shift affecting half the viewport (impact fraction 0.5) moving elements a quarter of screen height (distance fraction 0.25) scores 0.5×0.25=0.125, alone exceeding the 0.1 good threshold. The math shows one big shift can ruin a page's CLS, and reserving the banner's space in advance makes its score zero.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<!-- صورة LCP: أبعاد محجوزة وأولوية عالية واكتشاف مبكر -->\n<img src="product-hero.webp" alt="المنتج"\n     width="1200" height="800" fetchpriority="high">\n<!-- شريط خصم بمساحة محجوزة حتى لا يقفز المحتوى -->\n<div class="banner-slot" style="min-height:48px"></div>',
          explanation: {
            ar: "أبعاد الصورة تحجز مساحتها ضد CLS، وfetchpriority=high يرفع أولوية مورد LCP، ومساحة الشريط المحجوزة تمنع قفزته.",
            en: "Image dimensions reserve space against CLS, fetchpriority=high raises the LCP resource's priority, and the reserved banner slot prevents its shift.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: صورة رئيسية تُطلب مبكرًا بأولوية، ولا قفزة عند ظهور الشريط. القيم الفعلية تُقاس في زياراتك.",
        },
      },
      {
        title: {
          ar: "تفكيك LCP: أربع مراحل وأربعة إصلاحات مختلفة",
          en: "Decomposing LCP: four phases, four different fixes",
        },
        paragraphs: {
          ar: [
            "إذا ابتلع TTFB معظم LCP فالمشكلة خادم أو شبكة أو كاش مستند: قلّل عمل الخادم، وخزّن المستند على حافة CDN، وقرّب الخادم من الجمهور. إذا ابتلع تأخير التحميل فالمورد مكتشف متأخرًا أو منخفض الأولوية: أعلنه في HTML مبكرًا، وارفعه بـpreload أو fetchpriority، ولا تخفه خلف CSS أو JavaScript. إذا ابتلع زمن التحميل فالمورد كبير أو الشبكة بطيئة: صغّر الصورة ونسّقها حديثًا واجعله متجاوبًا. إذا ابتلع تأخير الرسم فالمورد وصل والرسم محجوب: قلّل CSS وJavaScript الحاجبين في المسار الحرج.",
            "نفس منطق التفكيك لـINP: تأخير إدخال كبير يعني خيطًا رئيسيًا مشغولًا بمهام أخرى (قسّم المهام وأجّل غير العاجل)، ومعالجة كبيرة تعني معالج حدث ثقيلًا (خففه أو انقله لعامل ويب)، وعرض كبير يعني تحديث DOM ضخمًا أو تخطيطًا مكلفًا بعد النقرة (قلّل ما يتغير واعرض رد فعل فوريًا أولًا).",
          ],
          en: [
            "If TTFB swallows most of LCP, the problem is server, network, or document cache: reduce server work, cache the document at a CDN edge, move the server closer to the audience. If load delay swallows it, the resource is discovered late or low priority: declare it early in HTML, raise it with preload or fetchpriority, do not hide it behind CSS or JavaScript. If load time swallows it, the resource is large or the network slow: shrink the image, use a modern format, make it responsive. If render delay swallows it, the resource arrived but paint is blocked: reduce blocking CSS and JavaScript on the critical path.",
            "The same decomposition logic applies to INP: large input delay means a main thread busy with other tasks (split tasks, defer the non-urgent), large processing means a heavy event handler (lighten it or move it to a web worker), and large presentation means a huge DOM update or costly layout after the tap (change less, and show immediate feedback first).",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: المقياس المتعثر ومرحلته وأول إصلاح",
            en: "Decision table: failing metric, its phase, and first fix",
          },
          headers: {
            ar: ["المقياس والمرحلة", "السبب المرجح", "أول إصلاح"],
            en: ["Metric and phase", "Likely cause", "First fix"],
          },
          rows: [
            {
              cellsAr: [
                "LCP: TTFB كبير",
                "خادم بطيء أو بعيد أو مستند غير مخزّن",
                "كاش حافة CDN وتقليل عمل الخادم",
              ],
              cellsEn: [
                "LCP: large TTFB",
                "Slow or distant server, uncached document",
                "CDN edge cache, less server work",
              ],
            },
            {
              cellsAr: [
                "LCP: تأخير تحميل كبير",
                "صورة مكتشفة متأخرًا أو أولوية منخفضة",
                "إعلان مبكر وfetchpriority=high",
              ],
              cellsEn: [
                "LCP: large load delay",
                "Late-discovered or low-priority image",
                "Early declaration, fetchpriority=high",
              ],
            },
            {
              cellsAr: [
                "INP: تأخير إدخال كبير",
                "مهام JavaScript طويلة على الخيط الرئيسي",
                "تقسيم المهام وتأجيل غير العاجل",
              ],
              cellsEn: [
                "INP: large input delay",
                "Long JavaScript tasks on main thread",
                "Split tasks, defer non-urgent work",
              ],
            },
            {
              cellsAr: [
                "CLS: قفزات عند التحميل",
                "صور وإعلانات وخطوط بلا مساحة محجوزة",
                "أبعاد ونسب وحجز مساحات مسبقًا",
              ],
              cellsEn: [
                "CLS: shifts during load",
                "Images, ads, fonts without reserved space",
                "Dimensions, aspect ratios, reserved slots",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين صورة LCP بينما TTFB هو الغالب",
          en: "Mistake: optimizing the LCP image while TTFB dominates",
        },
        body: {
          ar: "تفكيك المراحل أولًا؛ إصلاح مرحلة صغيرة لا يحرك المقياس مهما أتقنته.",
          en: "Decompose phases first; fixing a small phase does not move the metric however well you do it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: lazy loading لصورة LCP",
          en: "Mistake: lazy-loading the LCP image",
        },
        body: {
          ar: "التحميل الكسول لأكبر صورة فوق الشاشة يؤخر اكتشافها ويرفع LCP؛ الكسل لما أسفل الشاشة فقط.",
          en: "Lazy-loading the largest above-the-fold image delays its discovery and raises LCP; laziness is for below the fold only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حكم من زيارة واحدة أو متوسط",
          en: "Mistake: judging from one visit or an average",
        },
        body: {
          ar: "الحدود عند p75 من زيارات حقيقية؛ زيارة مخبرية واحدة إشارة لا حكم.",
          en: "Thresholds apply at p75 of real visits; one lab visit is a signal, not a verdict.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تفكيك LCP من أرقام معطاة",
          en: "Exercise: decompose LCP from given numbers",
        },
        prompt: {
          ar: "مثال معطى للتمرين لا قياس موقعك: LCP عند 4.0 ثانية، TTFB ‏0.4، تأخير تحميل 1.8، زمن تحميل 1.2، تأخير رسم 0.6. حدد المرحلة الغالبة وأول إصلاحين.",
          en: "Given exercise example, not your site's measurement: LCP 4.0s, TTFB 0.4, load delay 1.8, load time 1.2, render delay 0.6. Name the dominant phase and first two fixes.",
        },
        requirements: {
          ar: [
            "حساب نسبة كل مرحلة من LCP.",
            "إصلاحان موجهان للمرحلة الغالبة تحديدًا.",
          ],
          en: [
            "Compute each phase's share of LCP.",
            "Two fixes aimed specifically at the dominant phase.",
          ],
        },
        hint: {
          ar: "1.8 من 4.0 هي 45%؛ اسأل لماذا بدأ تنزيل الصورة متأخرًا.",
          en: "1.8 of 4.0 is 45%; ask why the image download started late.",
        },
        solution: {
          language: "python",
          code: 'phases = {"ttfb":0.4,"load_delay":1.8,"load_time":1.2,"render_delay":0.6}\ntotal = sum(phases.values())\nfor k,v in phases.items():\n    print(k, f"{v/total:.0%}")\n# dominant: load_delay -> declare image early in HTML, fetchpriority=high,\n# remove lazy loading from the LCP image',
          explanation: {
            ar: "تأخير التحميل 45% هو الغالب: الصورة مكتشفة متأخرًا؛ إعلان مبكر وأولوية عالية وإلغاء كسلها أول إصلاحين.",
            en: "Load delay at 45% dominates: the image is discovered late; early declaration, high priority, and removing its lazy loading are the first fixes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصلاح CLS شريط وصورة",
          en: "Exercise: fix banner and image CLS",
        },
        prompt: {
          ar: "صفحة تقفز بسبب صورة بلا أبعاد وشريط إعلان يظهر بعد ثانية فوق المحتوى. اكتب HTML/CSS يصلح الاثنين دون حذف أي منهما.",
          en: "A page shifts due to a dimensionless image and an ad banner appearing after a second above content. Write HTML/CSS fixing both without deleting either.",
        },
        requirements: {
          ar: ["أبعاد أو نسبة أبعاد للصورة.", "مساحة محجوزة للشريط قبل وصوله."],
          en: [
            "Dimensions or aspect ratio for the image.",
            "Reserved space for the banner before it arrives.",
          ],
        },
        hint: {
          ar: "width وheight على الصورة؛ min-height على حاوية الشريط.",
          en: "width and height on the image; min-height on the banner container.",
        },
        solution: {
          language: "html",
          code: '<img src="hero.webp" alt="" width="1200" height="675">\n<div class="ad-slot" style="min-height:90px"><!-- ad loads here --></div>',
          explanation: {
            ar: "المساحة محجوزة قبل وصول المحتوى في الحالتين، فلا قفزة عند اكتمالهما.",
            en: "Space is reserved before content arrives in both cases, so no shift when they complete.",
          },
        },
      },
    ],
    takeawaysAr: [
      "LCP حتى 2.5 ثانية وINP حتى 200 مللي ثانية وCLS حتى 0.1 عند p75 هي حدود الجيد.",
      "فكّك LCP وINP إلى مراحلهما قبل اختيار الإصلاح.",
      "صورة LCP تُكتشف مبكرًا وبأولوية عالية ولا تُحمّل كسولًا.",
      "احجز مساحة كل محتوى متأخر قبل وصوله ضد CLS.",
      "مهام الخيط الرئيسي الطويلة عدو INP الأول.",
    ],
    takeawaysEn: [
      "LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75 are the good thresholds.",
      "Decompose LCP and INP into phases before choosing a fix.",
      "The LCP image is discovered early, high priority, never lazy-loaded.",
      "Reserve space for every late-arriving content against CLS.",
      "Long main-thread tasks are INP's first enemy.",
    ],
    glossary: [
      {
        term: "LCP",
        definition: {
          ar: "زمن رسم أكبر عنصر مرئي في إطار العرض.",
          en: "When the largest visible element in the viewport paints.",
        },
      },
      {
        term: "INP",
        definition: {
          ar: "زمن التفاعل حتى رسم رد الفعل التالي، لأسوأ تفاعلات الزيارة تقريبًا.",
          en: "Interaction to next feedback paint, roughly the visit's worst interactions.",
        },
      },
      {
        term: "CLS",
        definition: {
          ar: "مجموع درجات قفزات التخطيط غير المتوقعة.",
          en: "Sum of unexpected layout-shift scores.",
        },
      },
      {
        term: "fetchpriority",
        definition: {
          ar: "تلميح أولوية تنزيل مورد مثل صورة LCP.",
          en: "A download-priority hint for a resource such as the LCP image.",
        },
      },
      {
        term: "الخيط الرئيسي (Main thread)",
        definition: {
          ar: "خيط المتصفح الذي ينفذ JavaScript والتخطيط والرسم.",
          en: "The browser thread running JavaScript, layout, and paint.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '<!-- حدود الجيد عند p75: LCP<=2.5s, INP<=200ms, CLS<=0.1 -->\n<img src="hero.webp" width="1200" height="800"\n     fetchpriority="high" alt="صورة رئيسية">',
    quiz: [
      {
        questionAr: "حدود «الجيد» الرسمية لمقاييس الويب الأساسية عند p75؟",
        questionEn: "Official 'good' Core Web Vitals thresholds at p75?",
        optionsAr: [
          "LCP ‏5 ثوانٍ وINP ثانية وCLS ‏1",
          "كلها صفر",
          "LCP ‏2.5 ثانية وINP ‏200 مللي ثانية وCLS ‏0.1",
          "درجة Lighthouse ‏100",
        ],
        optionsEn: [
          "LCP 5s, INP 1s, CLS 1",
          "All zero",
          "LCP 2.5s, INP 200ms, CLS 0.1",
          "Lighthouse score 100",
        ],
        answer: 2,
        explanationAr:
          "هذه حدود web.dev الرسمية عند النسبة المئوية 75 من الزيارات.",
        explanationEn:
          "These are the official web.dev thresholds at the 75th percentile of visits.",
      },
      {
        questionAr: "LCP بطيء وأغلبه تأخير تحميل مورد. أول إصلاح؟",
        questionEn: "Slow LCP mostly from resource load delay. First fix?",
        optionsAr: [
          "ضغط الصورة أكثر فقط",
          "تسريع قاعدة البيانات",
          "حذف CSS كله",
          "إعلان الصورة مبكرًا في HTML ورفع أولويتها وإلغاء كسلها",
        ],
        optionsEn: [
          "Only compress the image more",
          "Speed up the database",
          "Delete all CSS",
          "Declare the image early in HTML, raise priority, remove lazy loading",
        ],
        answer: 3,
        explanationAr: "تأخير التحميل مشكلة اكتشاف وأولوية لا حجم ولا خادم.",
        explanationEn:
          "Load delay is a discovery and priority problem, not size or server.",
      },
      {
        questionAr:
          "نقرة زر تتأخر لأن الخيط الرئيسي ينفذ مهمة JavaScript طويلة. أي مرحلة INP؟",
        questionEn:
          "A button tap lags because the main thread runs a long JavaScript task. Which INP phase?",
        optionsAr: ["تأخير الإدخال", "زمن التحميل", "TTFB", "كسر الأثر"],
        optionsEn: ["Input delay", "Load time", "TTFB", "Impact fraction"],
        answer: 0,
        explanationAr: "التفاعل ينتظر خيطًا مشغولًا قبل أن تبدأ معالجته أصلًا.",
        explanationEn:
          "The interaction waits for a busy thread before its handling even starts.",
      },
      {
        questionAr: "أي تغيير يمنع قفزة صورة متأخرة الوصول؟",
        questionEn:
          "Which change prevents a late-arriving image from shifting layout?",
        optionsAr: [
          "تحميلها كسولًا",
          "أبعاد width وheight أو نسبة أبعاد تحجز مساحتها",
          "تصغير حجم ملفها فقط",
          "نقلها لأسفل الصفحة",
        ],
        optionsEn: [
          "Lazy-loading it",
          "width/height dimensions or aspect ratio reserving its space",
          "Only shrinking its file size",
          "Moving it to the page bottom",
        ],
        answer: 1,
        explanationAr: "حجز المساحة قبل الوصول يجعل اكتمال الصورة بلا قفزة.",
        explanationEn:
          "Reserving space before arrival makes the image's completion shift-free.",
      },
    ],
  },
  {
    slug: "field-vs-lab-measurement-percentiles",
    titleAr:
      "القياس الميداني والمخبري (Field vs Lab): بيانات حقيقية ومحاكاة ونسب مئوية",
    titleEn: "Field vs lab measurement: real data, simulation, and percentiles",
    summaryAr:
      "قياسان يكملان بعضهما ولا يغني أحدهما عن الآخر: الميداني (Field/RUM) من زيارات مستخدمين حقيقيين بأجهزتهم وشبكاتهم، والمخبري (Lab) محاكاة مضبوطة قابلة للتكرار للتشخيص قبل النشر. ندرس مصادر كل منهما — تقرير تجربة Chrome ‏(CrUX) وقياسك الخاص بمكتبة web-vitals، وLighthouse وWebPageTest مخبريًا — ولماذا تُقرأ النتائج عند p75 لا المتوسط، وكيف تختلف الزيارة الأولى عن المتكررة.",
    summaryEn:
      "Two measurements complement each other and neither replaces the other: field (RUM) from real users' visits on their devices and networks, and lab, a controlled repeatable simulation for diagnosis before release. We study each source — the Chrome User Experience Report (CrUX) and your own measurement with the web-vitals library, Lighthouse and WebPageTest in the lab — why results are read at p75 not the average, and how first visits differ from repeat visits.",
    duration: "95 دقيقة",
    source: "https://web.dev/articles/vitals-measurement-getting-started",
    prerequisitesAr: [
      "درس Core Web Vitals وحدود p75.",
      "أساسيات JavaScript لإضافة مكتبة قياس صغيرة.",
    ],
    prerequisitesEn: [
      "The Core Web Vitals lesson and p75 thresholds.",
      "JavaScript basics to add a small measurement library.",
    ],
    objectivesAr: [
      "التمييز بين القياس الميداني والمخبري وسؤال كل منهما.",
      "قراءة p75 وتفسيره مقابل المتوسط والوسيط والذيل البطيء.",
      "استخدام CrUX وPageSpeed Insights لبيانات ميدانية مجمعة.",
      "قياس موقعك بمكتبة web-vitals وإرسال المقاييس لتحليلاتك بخصوصية.",
      "تصميم مقارنة قبل/بعد عادلة: نفس السياق وعينة كافية وفترة مقارنة.",
    ],
    objectivesEn: [
      "Distinguish field and lab measurement and the question each answers.",
      "Read p75 and interpret it against mean, median, and the slow tail.",
      "Use CrUX and PageSpeed Insights for aggregated field data.",
      "Measure your site with the web-vitals library and send metrics to your analytics privately.",
      "Design a fair before/after comparison: same context, sufficient sample, comparison window.",
    ],
    explanationAr: [
      "الميداني يجيب: ماذا عاش مستخدمونا فعلًا؟ بياناته من متصفحات حقيقية عبر واجهات Performance في الصفحة نفسها، مجمعة في CrUX لمواقع ذات زيارات كافية من مستخدمي Chrome الموافقين، أو مقاسة بنفسك بمكتبة web-vitals ترسل كل مقياس إلى تحليلاتك. قوته الصدق عن الجمهور الحقيقي، وضعفه البطء والتجميع: يحتاج زيارات ووقتًا، ولا يريك سببًا مفصلًا لكل زيارة. وحدود Core Web Vitals الرسمية تُحكم ميدانيًا عند p75، فهذا هو الحكم النهائي على تجربة جمهورك.",
      "المخبري يجيب: ماذا يحدث في ظروف مضبوطة قابلة للتكرار، ولماذا؟ Lighthouse وWebPageTest يحمّلان الصفحة بمحاكاة جهاز وشبكة محددة ويعطيان أثرًا مفصلًا وفرص إصلاح. قوته التشخيص والمقارنة قبل النشر وبعده فورًا، وضعفه أنه محاكاة واحدة لا جمهورك: جهاز وشبكة وموقع جغرافي وكاش بارد غالبًا. اختلاف المخبري عن الميداني طبيعي ولا يعني خطأ أحدهما؛ يعني أنهما يجيبان سؤالين مختلفين، والمهندس يستخدم المخبري للتشخيص والميداني للحكم.",
      "النسب المئوية تحميك من كذب المتوسط: p75 قيمة تقع 75% من الزيارات عندها أو أسرع، فيبقى الربع الأبطأ ظاهرًا في الحكم دون أن تسيطر زيارة شاذة واحدة. قارن دائمًا بنفس السياق: جوال مقابل جوال، كاش بارد مقابل بارد، وفترة زمنية كافية العينة، وانتبه لموسمية الحملات وتغير مزيج الجمهور. وفرّق الزيارة الأولى (كاش بارد، كل شيء يُنزَّل) عن المتكررة (أصول مخزنة) فلكل منهما تجربة وإصلاحات مختلفة الأولوية.",
    ],
    explanationEn: [
      "Field data answers: what did our users actually live? It comes from real browsers via in-page Performance APIs, aggregated in CrUX for sites with enough visits from opted-in Chrome users, or measured yourself with the web-vitals library sending each metric to your analytics. Its strength is honesty about the real audience; its weakness is slowness and aggregation: it needs visits and time, and does not show a detailed cause per visit. Official Core Web Vitals thresholds are judged in the field at p75, so this is the final verdict on your audience's experience.",
      "Lab data answers: what happens under controlled repeatable conditions, and why? Lighthouse and WebPageTest load the page with emulated device and network and give a detailed trace and fix opportunities. Its strength is diagnosis and immediate before/after comparison around a release; its weakness is being one simulation, not your audience: one device, network, geography, usually cold cache. Lab differing from field is normal and means neither is wrong; they answer different questions, and the engineer uses lab to diagnose and field to judge.",
      "Percentiles protect you from the average's lie: p75 is the value at or below which 75% of visits fall, keeping the slowest quarter visible in the verdict without one outlier dominating. Always compare in the same context: mobile vs mobile, cold cache vs cold, a window with enough sample, and watch campaign seasonality and audience-mix changes. Separate first visits (cold cache, everything downloads) from repeat visits (cached assets); each has a different experience and fix priorities.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قياس مقاييسك بمكتبة web-vitals خطوة بخطوة",
          en: "Start here: an easy example first — measure your vitals with the web-vitals library, step by step",
        },
        paragraphs: {
          ar: [
            "(1) ثبّت مكتبة web-vitals الرسمية الصغيرة أو حمّلها من CDN موثوق. (2) استورد دوال onLCP وonINP وonCLS وسجّل رد نداء لكل منها. (3) في رد النداء أرسل اسم المقياس وقيمته وتصنيفه إلى نقطة تحليلاتك بـsendBeacon حتى لا يعيق إغلاق الصفحة. (4) لا ترسل أي بيانات شخصية؛ المقياس ورابط الصفحة ونوع الجهاز يكفي للتجميع. (5) اجمع أسبوعًا على الأقل أو عينة كافية ثم احسب p75 لكل مقياس وصفحة وقارنه بالحدود. النتيجة المتوقعة وصفًا: قيم حقيقية من جمهورك تصل تحليلاتك، وقيمتها في التجميع لا في زيارة واحدة.",
            "لاحظ أن INP وCLS لا يكتملان إلا بنهاية الزيارة أو إخفاء الصفحة، فالمكتبة ترسلهما عندها؛ قياس لحظي مبكر لهما ناقص بطبيعته.",
          ],
          en: [
            "(1) Install the small official web-vitals library or load it from a trusted CDN. (2) Import onLCP, onINP, onCLS and register a callback for each. (3) In the callback send metric name, value, and rating to your analytics endpoint with sendBeacon so it never blocks page close. (4) Send no personal data; metric, page path, and device type suffice for aggregation. (5) Collect at least a week or a sufficient sample, then compute p75 per metric and page against thresholds. Expected result, described: real values from your audience reach your analytics, valuable in aggregate, not in one visit.",
            "Note INP and CLS only finalize at visit end or page hide, so the library reports them then; an early instant reading of them is inherently incomplete.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'import { onLCP, onINP, onCLS } from "web-vitals";\n\nfunction report(metric) {\n  const body = JSON.stringify({\n    name: metric.name, value: metric.value,\n    rating: metric.rating, path: location.pathname,\n  });\n  navigator.sendBeacon("/analytics/vitals", body);\n}\nonLCP(report); onINP(report); onCLS(report);',
          explanation: {
            ar: "كل مقياس يُرسل باسمه وقيمته وتصنيفه ومسار الصفحة فقط، دون بيانات شخصية، وبأسلوب لا يعيق إغلاق الصفحة.",
            en: "Each metric is sent with name, value, rating, and page path only, no personal data, in a way that never blocks page close.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: طلبات صغيرة إلى نقطة التحليلات عند اكتمال كل مقياس، تُجمّع لاحقًا عند p75.",
        },
      },
      {
        title: {
          ar: "قراءة p75 بمثال حسابي ومقارنة عادلة",
          en: "Reading p75 with an arithmetic example and a fair comparison",
        },
        paragraphs: {
          ar: [
            "مثال حسابي موسوم كمثال: عشر زيارات LCP بالثواني مرتبة: 1.2، 1.5، 1.8، 2.0، 2.2، 2.4، 2.6، 3.0، 3.8، 6.0. المتوسط نحو 2.65 يبدو قريبًا من الحد، والوسيط بين 2.2 و2.4 يبدو ناجحًا، لكن p75 حول 3.0 تقريبًا (حسب طريقة الحساب) فوق حد 2.5 فيفشل الحكم — لأن ربع الزيارات أبطأ من ذلك فعلًا. هذا هو مقصد p75: لا يخفي الذيل ولا يعاقب على شاذ واحد كالحد الأقصى 6.0.",
            "مقارنة قبل/بعد عادلة تثبّت كل شيء إلا تغييرك: نفس نوع الجهاز والشبكة في المخبري، ونفس أيام الأسبوع وفترة كافية في الميداني، وتوثيق أي تغيير آخر تزامن (حملة إعلانية جلبت جمهورًا أبطأ شبكة قد تفسد المقارنة). سجّل السياق مع الرقم دائمًا؛ رقم بلا سياق لا يُقارن.",
          ],
          en: [
            "An arithmetic example, labeled as such: ten LCP visits in seconds, sorted: 1.2, 1.5, 1.8, 2.0, 2.2, 2.4, 2.6, 3.0, 3.8, 6.0. The mean near 2.65 looks close to the threshold and the median between 2.2 and 2.4 looks passing, but p75 around 3.0 (depending on calculation method) exceeds the 2.5 threshold and fails the verdict — because a quarter of visits really are slower. That is p75's purpose: it neither hides the tail nor punishes for one outlier like the 6.0 maximum.",
            "A fair before/after comparison fixes everything except your change: same device and network type in the lab, same weekdays and a sufficient window in the field, and documenting any concurrent change (an ad campaign bringing slower-network audience can spoil the comparison). Always record context with the number; a number without context cannot be compared.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي قياس لأي سؤال؟",
            en: "Decision table: which measurement for which question?",
          },
          headers: {
            ar: ["السؤال", "القياس", "الأداة"],
            en: ["Question", "Measurement", "Tool"],
          },
          rows: [
            {
              cellsAr: [
                "هل جمهورنا يعيش تجربة جيدة؟",
                "ميداني p75",
                "CrUX أو web-vitals في تحليلاتك",
              ],
              cellsEn: [
                "Is our audience living a good experience?",
                "Field p75",
                "CrUX or web-vitals in your analytics",
              ],
            },
            {
              cellsAr: [
                "لماذا هذه الصفحة بطيئة؟",
                "مخبري بأثر مفصل",
                "Lighthouse وDevTools وWebPageTest",
              ],
              cellsEn: [
                "Why is this page slow?",
                "Lab with detailed trace",
                "Lighthouse, DevTools, WebPageTest",
              ],
            },
            {
              cellsAr: [
                "هل أصلح النشر ما قصدناه؟",
                "مخبري قبل/بعد ثم ميداني تأكيدًا",
                "نفس سياق المحاكاة ثم p75 أسبوع",
              ],
              cellsEn: [
                "Did the release fix what we intended?",
                "Lab before/after, then field confirmation",
                "Same emulation context, then a week of p75",
              ],
            },
            {
              cellsAr: [
                "أي صفحة أولى بالإصلاح؟",
                "ميداني حسب حركة الصفحات",
                "CrUX ومسارات تحليلاتك مرتبة بالزيارات",
              ],
              cellsEn: [
                "Which page first to fix?",
                "Field by page traffic",
                "CrUX and your paths ranked by visits",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاحتفال بدرجة مخبرية والميداني فاشل",
          en: "Mistake: celebrating a lab score while field fails",
        },
        body: {
          ar: "الحكم على تجربة الجمهور ميداني؛ المخبري للتشخيص لا للشهادة.",
          en: "The verdict on audience experience is field; lab is for diagnosis, not certification.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط بدل p75",
          en: "Mistake: mean instead of p75",
        },
        body: {
          ar: "المتوسط يخفي الربع الأبطأ؛ الحدود الرسمية عند p75 فاحسبه.",
          en: "The mean hides the slowest quarter; official thresholds are at p75, so compute it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة سياقين مختلفين",
          en: "Mistake: comparing two different contexts",
        },
        body: {
          ar: "قبل على جوال مقيد وبعد على مكتبي سريع مقارنة باطلة مهما بدا التحسن.",
          en: "Before on throttled mobile and after on fast desktop is a void comparison however good the improvement looks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حساب p75 من عينة",
          en: "Exercise: compute p75 from a sample",
        },
        prompt: {
          ar: "قيم INP بالمللي ثانية لعشر زيارات: 80، 95، 110، 120، 135، 150، 170، 210، 260، 400. احسب المتوسط وp75 تقريبًا واحكم على حد 200.",
          en: "INP values in ms for ten visits: 80, 95, 110, 120, 135, 150, 170, 210, 260, 400. Compute the mean and approximate p75 and judge against the 200 threshold.",
        },
        requirements: {
          ar: [
            "إظهار الحساب لا النتيجة فقط.",
            "حكم صريح ناجح أو فاشل عند p75.",
          ],
          en: [
            "Show the calculation, not only the result.",
            "An explicit pass/fail verdict at p75.",
          ],
        },
        hint: {
          ar: "رتّب القيم؛ p75 حول القيمة الثامنة تقريبًا في عينة عشر.",
          en: "Sort values; p75 is around the eighth value in a sample of ten.",
        },
        solution: {
          language: "python",
          code: 'vals = sorted([80,95,110,120,135,150,170,210,260,400])\nmean = sum(vals)/len(vals)\np75 = vals[int(0.75*len(vals))]  # تقريب تعليمي\nprint(f"mean={mean:.0f}ms p75~{p75}ms threshold=200ms")\nprint("verdict:", "pass" if p75 <= 200 else "fail")',
          explanation: {
            ar: "المتوسط 173 يبدو ناجحًا لكن p75 نحو 210 فوق الحد فيفشل الحكم؛ الذيل البطيء حقيقي.",
            en: "The mean 173 looks passing but p75 near 210 exceeds the threshold and fails; the slow tail is real.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة قياس لمتجر صغير بلا CrUX",
          en: "Exercise: measurement plan for a small store without CrUX",
        },
        prompt: {
          ar: "متجر زياراته قليلة فلا بيانات CrUX له. اكتب خطة قياس أسبوعين: ميداني خاص ومخبري، ومتى تحكم على إصلاح.",
          en: "A store with few visits has no CrUX data. Write a two-week measurement plan: own field data and lab, and when you judge a fix.",
        },
        requirements: {
          ar: [
            "أداة ميدانية خاصة وخصوصية بيانات.",
            "سياق مخبري ثابت وموعد حكم.",
          ],
          en: [
            "Own field tooling and data privacy.",
            "Fixed lab context and a judgment date.",
          ],
        },
        hint: {
          ar: "web-vitals إلى تحليلاتك؛ Lighthouse بسياق جوال ثابت قبل وبعد.",
          en: "web-vitals to your analytics; Lighthouse in fixed mobile context before and after.",
        },
        solution: {
          language: "text",
          code: "Week 0: add web-vitals reporting (no personal data).\nBaseline: Lighthouse mobile x3 runs, median, record context.\nShip fix. Lab: same context, compare medians.\nField: collect 2 weeks, compare p75 per template.\nJudge only with enough sample; note campaigns/seasonality.",
          explanation: {
            ar: "خطة تجمع تشخيصًا مخبريًا فوريًا وحكمًا ميدانيًا صبورًا بعينة كافية.",
            en: "A plan combining immediate lab diagnosis with patient field judgment on a sufficient sample.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الميداني للحكم على تجربة الجمهور، والمخبري للتشخيص والمقارنة المضبوطة.",
      "الحدود عند p75؛ المتوسط يخفي الذيل البطيء.",
      "CrUX للمواقع ذات الزيارات، وweb-vitals لقياسك الخاص بلا بيانات شخصية.",
      "قارن بنفس السياق وعينة كافية ووثّق التغيرات المتزامنة.",
      "الزيارة الأولى والمتكررة تجربتان مختلفتان تُقاسان منفصلتين عند الحاجة.",
    ],
    takeawaysEn: [
      "Field judges audience experience; lab diagnoses and compares under control.",
      "Thresholds are at p75; the mean hides the slow tail.",
      "CrUX for visited sites, web-vitals for your own measurement without personal data.",
      "Compare in the same context with sufficient sample and document concurrent changes.",
      "First and repeat visits are different experiences, measured separately when needed.",
    ],
    glossary: [
      {
        term: "القياس الميداني (Field / RUM)",
        definition: {
          ar: "بيانات من زيارات مستخدمين حقيقيين بأجهزتهم وشبكاتهم.",
          en: "Data from real users' visits on their devices and networks.",
        },
      },
      {
        term: "القياس المخبري (Lab)",
        definition: {
          ar: "محاكاة مضبوطة قابلة للتكرار لتشخيص الأداء.",
          en: "Controlled repeatable simulation for performance diagnosis.",
        },
      },
      {
        term: "CrUX",
        definition: {
          ar: "تقرير تجربة Chrome: بيانات ميدانية مجمعة من مستخدمين موافقين.",
          en: "Chrome User Experience Report: aggregated field data from opted-in users.",
        },
      },
      {
        term: "p75",
        definition: {
          ar: "قيمة تقع 75% من الزيارات عندها أو أسرع منها.",
          en: "Value at or below which 75% of visits fall.",
        },
      },
      {
        term: "sendBeacon",
        definition: {
          ar: "إرسال بيانات صغيرة لا يعيق إغلاق الصفحة.",
          en: "Sending small data without blocking page close.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import { onLCP, onINP, onCLS } from "web-vitals";\nconst report = (m) => navigator.sendBeacon("/analytics/vitals",\n  JSON.stringify({ name: m.name, value: m.value, path: location.pathname }));\nonLCP(report); onINP(report); onCLS(report);',
    quiz: [
      {
        questionAr:
          "درجة Lighthouse ممتازة لكن p75 الميداني لـLCP فوق الحد. الحكم على تجربة الجمهور؟",
        questionEn:
          "Excellent Lighthouse score but field p75 LCP above threshold. Verdict on audience experience?",
        optionsAr: [
          "ناجحة لأن Lighthouse أعلى سلطة",
          "البيانات الميدانية خاطئة حتمًا",
          "نأخذ متوسط القياسين",
          "فاشلة ميدانيًا؛ المخبري شخّص سياقًا واحدًا لا الجمهور",
        ],
        optionsEn: [
          "Passing because Lighthouse outranks field",
          "Field data must be wrong",
          "Average the two measurements",
          "Failing in the field; lab diagnosed one context, not the audience",
        ],
        answer: 3,
        explanationAr: "الحدود الرسمية ميدانية عند p75؛ المخبري أداة تشخيص.",
        explanationEn:
          "Official thresholds are field p75; lab is a diagnostic tool.",
      },
      {
        questionAr: "لماذا p75 لا المتوسط؟",
        questionEn: "Why p75 rather than the mean?",
        optionsAr: [
          "يبقي الربع الأبطأ ظاهرًا دون سيطرة شاذ واحد",
          "لأنه أصغر دائمًا",
          "لأنه أسهل حسابًا",
          "لأنه يخفي البطء",
        ],
        optionsEn: [
          "It keeps the slowest quarter visible without one outlier dominating",
          "Because it is always smaller",
          "Because it is easier to compute",
          "Because it hides slowness",
        ],
        answer: 0,
        explanationAr: "توازن بين صدق الذيل وثبات الحكم.",
        explanationEn: "A balance between tail honesty and verdict stability.",
      },
      {
        questionAr: "موقع صغير بلا بيانات CrUX. أول خطوة قياس ميداني؟",
        questionEn:
          "A small site with no CrUX data. First field-measurement step?",
        optionsAr: [
          "انتظار سنة دون قياس",
          "مكتبة web-vitals ترسل المقاييس لتحليلاته بلا بيانات شخصية",
          "الاكتفاء بدرجة مخبرية واحدة",
          "سؤال الأصدقاء عن السرعة",
        ],
        optionsEn: [
          "Wait a year without measuring",
          "The web-vitals library sending metrics to its analytics without personal data",
          "Settle for one lab score",
          "Ask friends about speed",
        ],
        answer: 1,
        explanationAr:
          "قياسك الخاص يبني بيانات ميدانية مهما صغر الجمهور، بعينة ووقت كافيين.",
        explanationEn:
          "Your own measurement builds field data however small the audience, with enough sample and time.",
      },
      {
        questionAr: "مقارنة قبل/بعد عادلة مخبريًا تتطلب…",
        questionEn: "A fair lab before/after comparison requires…",
        optionsAr: [
          "أسرع تشغيل واحد بعد الإصلاح",
          "جهاز مختلف كل مرة",
          "نفس جهاز وشبكة المحاكاة وكاش، وتكرار وأخذ وسيط",
          "حذف التشغيلات البطيئة",
        ],
        optionsEn: [
          "The single fastest run after the fix",
          "A different device each time",
          "Same emulated device, network, and cache, repeated runs with median",
          "Deleting slow runs",
        ],
        answer: 2,
        explanationAr:
          "تثبيت السياق وتكرار القياس يفصل أثر تغييرك عن ضجيج المحاكاة.",
        explanationEn:
          "Fixing context and repeating runs separates your change's effect from simulation noise.",
      },
    ],
  },
];
