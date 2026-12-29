import type { CourseLesson } from "@/data/course-types";

export const calculusUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "antiderivatives-indefinite-integrals",
    titleAr:
      "المشتقات العكسية والتكامل غير المحدد (Antiderivatives and Indefinite Integrals): عكس الاشتقاق وثابت التكامل",
    titleEn:
      "Antiderivatives and indefinite integrals: reversing differentiation and the constant",
    summaryAr:
      "مشتقة عكسية وعائلة منحنيات بثابت C، قواعد تكامل قوة ومجموع وأسية ومثلثية و1/x، شرط ابتدائي يحدد منحنى، وتطبيقات موضع من سرعة.",
    summaryEn:
      "Antiderivative and curve family with constant C, integration rules for power, sum, exponential, trigonometric, and 1/x, initial condition selecting a curve, and position-from-velocity applications.",
    duration: "90 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: تطبيقات مشتقة وتحسين (Derivative Applications and Optimization): تزايد وقيم قصوى ومعدلات مرتبطة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Derivative applications and optimization: monotonicity, extrema, and related rates.",
    ],
    objectivesAr: [
      "تعريف مشتقة عكسية وعلاقتها بعائلة ثابت C.",
      "تكامل قوة ومجموع ومضاعف بعكس قواعد اشتقاق.",
      "تكامل e^x وsin وcos و1/x بعناية إشارة ومجال.",
      "تحديد ثابت بشرط ابتدائي لنقطة أو قيمة أولى.",
      "استنتاج موضع من سرعة وتسارع بثوابت فيزيائية.",
    ],
    objectivesEn: [
      "Define antiderivative and its constant-C family relation.",
      "Integrate power, sum, multiple by reversing derivative rules.",
      "Integrate e^x, sin, cos, 1/x with sign and domain care.",
      "Determine constant by initial condition point or initial value.",
      "Infer position from velocity and acceleration with physical constants.",
    ],
    explanationAr: [
      "مشتقة عكسية (Antiderivative) F لدالة f إن F'=f. تكامل غير محدد (Indefinite Integral) ∫f(x)dx=F(x)+C عائلة منحنيات متوازية رأسيًا لأن ثابتًا مشتقته صفر. إهمال C يفقد حلولًا وشروطًا ابتدائية.",
      "قاعدة قوة تكامل: ∫x^n dx=x^(n+1)/(n+1)+C لn≠−1، عكس اشتقاق: أس يزيد واحدًا وقسمة عليه. مجموع ومضاعف حدًا حدًا. تحقق باشتقاق نتيجتك دائمًا؛ عكسية تمنح فحصًا مجانيًا.",
      "∫e^x dx=e^x+C، و∫sin x dx=−cos x+C إشارة سالبة، و∫cos x dx=sin x+C، و∫1/x dx=ln|x|+C لx≠0. تراكيب خطية تقسم على مشتقة داخلية: ∫e^(3x)dx=e^(3x)/3+C تمهيد تعويض.",
      "شرط ابتدائي (Initial Condition) نقطة على منحنى يحدد C: سرعة v=2t وموضع ابتدائي 5 يعطي s=t²+5. تسارع إلى سرعة إلى موضع ثوابتها سرعة وموضع ابتدائيان بمعنى فيزيائي.",
    ],
    explanationEn: [
      "Antiderivative F of f if F'=f. Indefinite integral ∫f(x)dx=F(x)+C is family of vertically parallel curves because constant derivative zero. Omitting C loses solutions and initial conditions.",
      "Power integration: ∫x^n dx=x^(n+1)/(n+1)+C for n≠−1, reversing differentiation: exponent rises one, divide by it. Sum and multiple termwise. Verify by differentiating result always; inversion gives free check.",
      "∫e^x dx=e^x+C; ∫sin x dx=−cos x+C negative sign; ∫cos x dx=sin x+C; ∫1/x dx=ln|x|+C for x≠0. Linear compositions divide by inner derivative: ∫e^(3x)dx=e^(3x)/3+C, preparing substitution.",
      "Initial condition point on curve determines C: velocity v=2t and initial position 5 gives s=t²+5. Acceleration to velocity to position constants are initial velocity and position with physical meaning.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "تكامل 3x² هو x³+C لأن مشتقة x³ هي 3x². إن مر منحنى بنقطة (1,5) ف1+C=5 وC=4 والمنحنى x³+4. البرنامج يتحقق باشتقاق عددي.",
            "شرح سطرًا سطرًا: (1) F منحنى بعائلة ثابت اخترنا 4 بشرط ابتدائي. (2) خارج قسمة فرق صغير يقرب مشتقته عند x=2. (3) نقارن 3x²=12. تطابق يثبت عكسية. غيّر C ولاحظ مشتقة لا تتغير.",
            "كامل 4x³ ذهنيًا: x⁴+C، وتحقق باشتقاقه قبل كود.",
          ],
          en: [
            "Integral of 3x² is x³+C because derivative of x³ is 3x². If curve passes (1,5), 1+C=5, C=4, curve x³+4. Program verifies by numeric differentiation.",
            "Line by line: (1) F curve with constant chosen 4 by initial condition. (2) small difference quotient approximates derivative at x=2. (3) compare 3x²=12. Agreement proves antiderivative. Change C and note derivative unchanged.",
            "Integrate 4x³ mentally: x⁴+C; verify by differentiating before code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def F(x):\n    return x**3 + 4\nh = 0.0001\nprint("F(1):", F(1))\nprint("numeric derivative at 2:", round((F(2+h)-F(2))/h, 3))\nprint("3x^2 at 2:", 3*2*2)',
          explanation: {
            ar: "مشتقة عكسية بشرط ابتدائي وتحقق.",
            en: "Antiderivative with initial condition and check.",
          },
          expectedOutput:
            "F(1): 5\nnumeric derivative at 2: 12.001\n3x^2 at 2: 12",
        },
      },
      {
        title: {
          ar: "سرعة إلى موضع بثوابت",
          en: "Velocity to position with constants",
        },
        paragraphs: {
          ar: [
            "تسارع ثابت a=2: سرعة v=2t+v0 وموضع s=t²+v0t+s0. شرطان ابتدائيان يحددان حركة كاملة؛ فيزياء نيوتن تكامل مرتين. إشارة واتجاه ووحدات ترافق كل ثابت.",
            "بيانات سرعة متقطعة تكاملها عددي تراكم مسافة؛ درس ريمان يصوغه.",
          ],
          en: [
            "Constant acceleration a=2: velocity v=2t+v0, position s=t²+v0t+s0. Two initial conditions determine full motion; Newtonian physics integrates twice. Sign, direction, units accompany each constant.",
            "Discrete velocity data numerically integrates to distance accumulation; Riemann lesson formalizes it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def s(t, v0=3, s0=5):\n    return t*t + v0*t + s0\nfor t in [0,1,2]:\n    print(t, s(t))",
          explanation: {
            ar: "موضع من تسارع وشرطين ابتدائيين.",
            en: "Position from acceleration and two initial conditions.",
          },
          expectedOutput: "0 5\n1 9\n2 15",
        },
      },
      {
        title: {
          ar: "تكاملات أساسية وإشارات",
          en: "Basic integrals and signs",
        },
        paragraphs: {
          ar: [
            "∫(e^x+cos x−1/x)dx=e^x+sin x−ln|x|+C على فترة لا تحوي صفرًا. ∫sin سالب cos أشهر إشارة منسية. جدول تكاملات أساسية عكس جدول مشتقات، يحفظ بتحقق اشتقاقي لا ترديد أعمى.",
            "∫a^x dx=a^x/ln a+C لقاعدة غير e، و∫sec²x dx=tan x+C.",
          ],
          en: [
            "∫(e^x+cos x−1/x)dx=e^x+sin x−ln|x|+C on interval excluding zero. ∫sin negative cos is most forgotten sign. Basic integral table reverses derivative table, learned by differentiation check not blind chanting.",
            "∫a^x dx=a^x/ln a+C for base not e; ∫sec²x dx=tan x+C.",
          ],
        },
      },
      {
        title: {
          ar: "عائلة منحنيات وحقول ميل تمهيدًا",
          en: "Curve family and slope fields preview",
        },
        paragraphs: {
          ar: [
            "معادلة y'=2x حلولها y=x²+C قطع مكافئة متوازية، وحقل ميل يرسم مماسات صغيرة عند نقاط فيري عائلة قبل حل. معادلات تفاضلية وحدة لاحقة تعمم: قانون معدل يولد عائلة وشرط يختار منحنى.",
            "ثابت C ليس زخرفة؛ هو درجة حرية فيزيائية أو اقتصادية.",
          ],
          en: [
            "Equation y'=2x solutions y=x²+C parallel parabolas; slope field draws small tangents at points showing family before solving. Later differential equations generalize: rate law generates family, condition selects curve.",
            "Constant C is not decoration; it is physical or economic degree of freedom.",
          ],
        },
        code: {
          language: "python",
          snippet: "for C in [-2,0,3]:\n    print(C, [x*x+C for x in [0,1,2]])",
          explanation: {
            ar: "عائلة قطع مكافئة بثوابت مختلفة.",
            en: "Parabola family with different constants.",
          },
          expectedOutput: "-2 [-2, -1, 2]\n0 [0, 1, 4]\n3 [3, 4, 7]",
        },
        table: {
          title: {
            ar: "قرار: تكامل أساسي بأي عكس؟",
            en: "Decision: basic integral by which reverse?",
          },
          headers: {
            ar: ["الدالة", "تكاملها", "تنبيه"],
            en: ["Function", "Integral", "Caution"],
          },
          rows: [
            {
              cellsAr: ["x^n لn≠−1", "x^(n+1)/(n+1)+C", "أس يزيد وقسمة عليه"],
              cellsEn: [
                "x^n, n≠−1",
                "x^(n+1)/(n+1)+C",
                "Exponent up, divide by it",
              ],
            },
            {
              cellsAr: ["1/x", "ln|x|+C", "استثناء n=−1 ومجال"],
              cellsEn: ["1/x", "ln|x|+C", "n=−1 exception and domain"],
            },
            {
              cellsAr: ["sin x", "−cos x+C", "إشارة سالبة"],
              cellsEn: ["sin x", "−cos x+C", "Negative sign"],
            },
            {
              cellsAr: ["e^(kx)", "e^(kx)/k+C", "قسمة مشتقة داخلية"],
              cellsEn: ["e^(kx)", "e^(kx)/k+C", "Divide inner derivative"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان +C",
          en: "Mistake: forgetting +C",
        },
        body: {
          ar: "عائلة حلول كاملة تختزل منحنى واحدًا وشرط ابتدائي يضيع.",
          en: "Full solution family collapses to one curve; initial condition lost.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكامل sin موجب cos",
          en: "Mistake: integral sin positive cos",
        },
        body: {
          ar: "مشتقة cos سالب sin، فتكامل sin سالب cos؛ تحقق باشتقاق.",
          en: "Cos derivative negative sin, so sin integral negative cos; verify differentiating.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة قوة عند n=−1",
          en: "Mistake: power rule at n=−1",
        },
        body: {
          ar: "قسمة صفر؛ 1/x تكاملها لوغاريتم قيمة مطلقة.",
          en: "Division by zero; 1/x integral is log absolute value.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تكامل كثير حدود وشرط",
          en: "Exercise: polynomial integral and condition",
        },
        prompt: {
          ar: "كامل 6x²−4x+3 وحدد C إن F(0)=2.",
          en: "Integrate 6x²−4x+3 and determine C if F(0)=2.",
        },
        requirements: {
          ar: ["حدًا حدًا.", "عوض صفرًا."],
          en: ["Term by term.", "Substitute zero."],
        },
        hint: {
          ar: "2x³−2x²+3x+C.",
          en: "2x³−2x²+3x+C.",
        },
        solution: {
          language: "python",
          code: "def F(x): return 2*x**3-2*x**2+3*x+2\nprint(F(0), F(1))",
          explanation: {
            ar: "C=2 ومنحنى محدد بشرط ابتدائي.",
            en: "C=2, curve fixed by initial condition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: موضع من سرعة",
          en: "Exercise: position from velocity",
        },
        prompt: {
          ar: "سرعة v(t)=3t²+2 وموضع ابتدائي 4. موضع عند t=2؟",
          en: "Velocity v(t)=3t²+2, initial position 4. Position at t=2?",
        },
        requirements: {
          ar: ["كامل سرعة.", "ثابت موضع ابتدائي."],
          en: ["Integrate velocity.", "Constant initial position."],
        },
        hint: {
          ar: "s=t³+2t+4.",
          en: "s=t³+2t+4.",
        },
        solution: {
          language: "python",
          code: "def s(t): return t**3+2*t+4\nprint(s(0), s(2))",
          explanation: {
            ar: "موضع عند ثانيتين 16.",
            en: "Position at two seconds 16.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشتقة عكسية عائلة +C.",
      "قوة تكامل أس يزيد وقسمة عليه.",
      "1/x لوغاريتم وsin سالب cos.",
      "شرط ابتدائي يحدد منحنى.",
      "تحقق باشتقاق نتيجة دائمًا.",
    ],
    takeawaysEn: [
      "Antiderivative is +C family.",
      "Power integral exponent up, divide by it.",
      "1/x logarithm; sin negative cos.",
      "Initial condition selects curve.",
      "Always verify by differentiating result.",
    ],
    glossary: [
      {
        term: "Antiderivative",
        termAr: "مشتقة عكسية",
        definition: {
          ar: "دالة مشتقتها هي الدالة المعطاة.",
          en: "Function whose derivative is given function.",
        },
      },
      {
        term: "Indefinite integral",
        termAr: "تكامل غير محدد",
        definition: {
          ar: "عائلة مشتقات عكسية بثابت C.",
          en: "Antiderivative family with constant C.",
        },
      },
      {
        term: "Initial condition",
        termAr: "شرط ابتدائي",
        definition: {
          ar: "قيمة عند نقطة تحدد ثابت تكامل.",
          en: "Value at point determining integration constant.",
        },
      },
      {
        term: "Constant of integration",
        termAr: "ثابت تكامل",
        definition: {
          ar: "درجة حرية عائلة منحنيات متوازية.",
          en: "Degree of freedom of parallel curve family.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Antiderivative demo: verify by derivative\ndef F(x): return x**4 - 2*x + 7\nh=0.0001\nprint(round((F(1+h)-F(1))/h,3), 4-2)",
    quiz: [
      {
        questionAr: "تكامل x³؟",
        questionEn: "Integral of x³?",
        optionsAr: ["3x²+C", "x⁴+C", "x²/2+C", "x⁴/4+C"],
        optionsEn: ["3x²+C", "x⁴+C", "x²/2+C", "x⁴/4+C"],
        answer: 3,
        explanationAr: "أس يزيد لأربعة وقسمة عليها.",
        explanationEn: "Exponent rises to four, divide by it.",
      },
      {
        questionAr: "تكامل sin x؟",
        questionEn: "Integral of sin x?",
        optionsAr: ["−cos x+C", "cos x+C", "sin x+C", "−sin x+C"],
        optionsEn: ["−cos x+C", "cos x+C", "sin x+C", "−sin x+C"],
        answer: 0,
        explanationAr: "اشتقاق −cos يعطي sin.",
        explanationEn: "Differentiating −cos gives sin.",
      },
      {
        questionAr: "F'=2x وF(0)=3. F(2)؟",
        questionEn: "F'=2x and F(0)=3. F(2)?",
        optionsAr: ["4", "7", "6", "3"],
        optionsEn: ["4", "7", "6", "3"],
        answer: 1,
        explanationAr: "F=x²+3 فعند 2 تساوي 7.",
        explanationEn: "F=x²+3, at 2 equals 7.",
      },
      {
        questionAr: "تكامل 1/x على موجب؟",
        questionEn: "Integral 1/x on positive?",
        optionsAr: ["−1/x²+C", "x ln x+C", "ln x+C", "0"],
        optionsEn: ["−1/x²+C", "x ln x+C", "ln x+C", "0"],
        answer: 2,
        explanationAr: "استثناء قوة لوغاريتمي.",
        explanationEn: "Logarithmic power exception.",
      },
    ],
  },
  {
    slug: "riemann-sums-definite-integral",
    titleAr:
      "مجاميع ريمان والتكامل المحدد (Riemann Sums and the Definite Integral): تراكم من شرائح",
    titleEn: "Riemann sums and the definite integral: accumulation from slices",
    summaryAr:
      "مساحة وتراكم بمستطيلات يسار ويمين ووسط، نهاية مجاميع ريمان وتكامل محدد، خصائص خطية وحدود ومساحة موقعة، وتقريب عددي لبيانات سرعة.",
    summaryEn:
      "Area and accumulation by left, right, and midpoint rectangles, Riemann sum limit and definite integral, linearity and bounds properties and signed area, and numeric approximation for velocity data.",
    duration: "95 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: المشتقات العكسية والتكامل غير المحدد (Antiderivatives and Indefinite Integrals): عكس الاشتقاق وثابت التكامل.",
    ],
    prerequisitesEn: [
      "Previous lesson: Antiderivatives and indefinite integrals: reversing differentiation and the constant.",
    ],
    objectivesAr: [
      "تقدير تراكم بمجاميع مستطيلات يسار ويمين ووسط.",
      "تعريف تكامل محدد كنهاية مجاميع ريمان.",
      "تمييز مساحة موقعة من مساحة هندسية كلية.",
      "استخدام خصائص حدود وخطية ومقارنة تكامل.",
      "تقريب تكامل بيانات متقطعة بقاعدة شبه منحرف.",
    ],
    objectivesEn: [
      "Estimate accumulation by left, right, midpoint rectangle sums.",
      "Define definite integral as Riemann sum limit.",
      "Distinguish signed area from total geometric area.",
      "Use bounds, linearity, comparison integral properties.",
      "Approximate discrete-data integral by trapezoid rule.",
    ],
    explanationAr: [
      "تراكم كمية بمعدل متغير يقرب بشرائح: قسم [a,b] إلى n فترات عرض Δx ومستطيل ارتفاعه قيمة دالة بنقطة عينة، مجموع ريمان (Riemann Sum) Σf(x_i*)Δx. يسار ويمين ووسط اختيارات عينة، وكلما صغرت شرائح تقاربت لنهاية واحدة لدالة مستمرة.",
      "تكامل محدد (Definite Integral) ∫_a^b f(x)dx نهاية مجاميع ريمان، عدد تراكم لا عائلة منحنيات. مساحة موقعة (Signed Area): فوق محور موجب وتحت سالب؛ مساحة هندسية كلية تكامل |f|. سرعة سالبة تنقص موضعًا ومسافة كلية تكامل قيمة مطلقة.",
      "خصائص: خطية جمع ومضاعف، عكس حدود يقلب إشارة، تقسيم فترة عند نقطة، ومقارنة: f≤g على فترة يعني تكاملها أصغر. حدود ثابتة تكامل صفر. هذه جبر تراكم قبل حسابه بمشتقة عكسية.",
      "بيانات متقطعة بلا صيغة تقرب بشبه منحرف (Trapezoid Rule) متوسط طرفين في عرض، أدق غالبًا من مستطيل. عدادات واستهلاك وسرعات عينات تتراكم عدديًا بخطأ يعلن بتقليص خطوة.",
    ],
    explanationEn: [
      "Accumulation at varying rate approximated by slices: divide [a,b] into n intervals width Δx, rectangle height function value at sample point, Riemann sum Σf(x_i*)Δx. Left, right, midpoint sample choices; as slices shrink they converge to one limit for continuous function.",
      "Definite integral ∫_a^b f(x)dx is Riemann sum limit, an accumulation number not curve family. Signed area: above axis positive, below negative; total geometric area integrates |f|. Negative velocity decreases position; total distance integrates absolute value.",
      "Properties: linearity sum and multiple, reversing bounds flips sign, splitting interval at point, comparison: f≤g on interval implies smaller integral. Equal bounds integral zero. This is accumulation algebra before antiderivative computation.",
      "Discrete data without formula approximated by trapezoid rule, endpoint average times width, usually more accurate than rectangle. Meters, consumption, sampled speeds accumulate numerically with error declared by step refinement.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مساحة تحت x² من 0 إلى 1 بمستطيلات يمين: n أكبر يقترب مجموع من 1/3. البرنامج يحسب n=10 و100 و1000 ويري تقاربًا.",
            "شرح سطرًا سطرًا: (1) دالة riemann تقسم فترة [0,1] عرض dx=1/n. (2) نقاط يمين i*dx من 1 إلى n وارتفاع مربعها. (3) مجموع ارتفاعات في عرض. (4) نطبع لقيم n؛ اقتراب 0.333 نهاية تكامل. مستطيلات يمين تبالغ لدالة متزايدة.",
            "جرّب نقاط يسار ذهنيًا: تقدير أصغر من 1/3، ووسط أقرب غالبًا. اتجاه خطأ يقرأ من تزايد دالة.",
          ],
          en: [
            "Area under x² from 0 to 1 by right rectangles: larger n sum approaches 1/3. Program computes n=10,100,1000 showing convergence.",
            "Line by line: (1) riemann divides [0,1] width dx=1/n. (2) right points i*dx from 1 to n, height square. (3) sum heights times width. (4) print for n values; approaching 0.333 integral limit. Right rectangles overestimate increasing function.",
            "Try left points mentally: estimate below 1/3; midpoint usually closer. Error direction reads from function monotonicity.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def riemann(n):\n    dx = 1 / n\n    return sum((i*dx)**2 * dx for i in range(1, n+1))\nfor n in [10, 100, 1000]:\n    print(n, round(riemann(n), 5))\nprint("exact 1/3 =", round(1/3, 5))',
          explanation: {
            ar: "مجاميع ريمان يمين تتقارب لتكامل.",
            en: "Right Riemann sums converging to integral.",
          },
          expectedOutput:
            "10 0.385\n100 0.33835\n1000 0.33383\nexact 1/3 = 0.33333",
        },
      },
      {
        title: {
          ar: "مساحة موقعة ومسافة كلية",
          en: "Signed area and total distance",
        },
        paragraphs: {
          ar: [
            "سرعة موجبة ثم سالبة: تكاملها إزاحة صافية قد صفرًا رغم حركة، وتكامل قيمتها المطلقة مسافة كلية. سؤال فيزيائي يحدد موقعة أو كلية؛ رياضيات بلا سياق قد تجيب سؤالًا لم يسأل.",
            "ربح وخسارة متراكمان صافيًا مقابل حجم تداول كلي مثال اقتصادي موازٍ.",
          ],
          en: [
            "Velocity positive then negative: integral net displacement may zero despite motion; integral absolute value total distance. Physical question determines signed or total; context-free math may answer unasked question.",
            "Accumulated profit/loss net versus total trading volume is parallel economic example.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'velocities = [10, 10, -5, -5]\nprint("displacement", sum(velocities))\nprint("distance", sum(abs(v) for v in velocities))',
          explanation: {
            ar: "إزاحة موقعة ومسافة كلية من سرعات.",
            en: "Signed displacement and total distance from velocities.",
          },
          expectedOutput: "displacement 10\ndistance 30",
        },
      },
      {
        title: {
          ar: "شبه منحرف لبيانات عداد",
          en: "Trapezoid for meter data",
        },
        paragraphs: {
          ar: [
            "استهلاك كهرباء معدلات ساعة: شبه منحرف يجمع متوسط معدلات متجاورة في زمن فيعطي طاقة. بيانات حساسات وسرعات GPS تتراكم هكذا. فجوات بيانات وانحياز عينة حدود تقريب تعلن.",
            "قاعدة سمبسون قطع مكافئ أدق لدوال ناعمة؛ اختيار عددي بحسب نعومة وخطوة.",
          ],
          en: [
            "Electricity consumption hourly rates: trapezoid sums adjacent rate averages times time giving energy. Sensor and GPS speed data accumulate this way. Data gaps and sampling bias are approximation limits to declare.",
            "Simpson's parabolic rule more accurate for smooth functions; numeric choice by smoothness and step.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rates = [2, 3, 5, 4, 2]\nenergy = sum((rates[i]+rates[i+1])/2 for i in range(len(rates)-1))\nprint("energy kWh approx:", energy)',
          explanation: {
            ar: "طاقة بشبه منحرف معدلات ساعة.",
            en: "Energy by trapezoid of hourly rates.",
          },
          expectedOutput: "energy kWh approx: 14.0",
        },
      },
      {
        title: {
          ar: "خصائص تكامل بلا حساب",
          en: "Integral properties without computation",
        },
        paragraphs: {
          ar: [
            "إن 2≤f(x)≤5 على [0,3] فتكاملها بين 6 و15 بمقارنة مستطيلات. تقدير حدود قبل حساب دقيق فحص سلامة. تقسيم فترة عند نقطة تحول سلوك يبسط مساحة موقعة وكلية.",
            "تكامل دالة فردية متماثلة حول صفر على فترة متماثلة صفر، وزوجية ضعف نصف. تماثل يوفر حسابًا.",
          ],
          en: [
            "If 2≤f(x)≤5 on [0,3], integral between 6 and 15 by rectangle comparison. Bound estimation before exact computation is sanity check. Splitting interval at behavior change simplifies signed and total area.",
            "Odd function integral over symmetric interval zero; even twice half. Symmetry saves computation.",
          ],
        },
        code: {
          language: "python",
          snippet: 'print("bounds:", 2*3, 5*3)',
          explanation: {
            ar: "حدود تكامل بمقارنة ثوابت.",
            en: "Integral bounds by constant comparison.",
          },
          expectedOutput: "bounds: 6 15",
        },
        table: {
          title: {
            ar: "قرار: تقريب تراكم بأي شرائح؟",
            en: "Decision: accumulation approximation by which slices?",
          },
          headers: {
            ar: ["البيانات", "الطريقة", "خطأ متوقع"],
            en: ["Data", "Method", "Expected error"],
          },
          rows: [
            {
              cellsAr: [
                "صيغة مستمرة ونهاية",
                "ريمان n كبير/تكامل دقيق",
                "يتناقص بشرائح",
              ],
              cellsEn: [
                "Continuous formula and limit",
                "Riemann large n/exact integral",
                "Shrinks with slices",
              ],
            },
            {
              cellsAr: [
                "قيم متقطعة منتظمة",
                "شبه منحرف",
                "أدق من مستطيل غالبًا",
              ],
              cellsEn: [
                "Regular discrete values",
                "Trapezoid",
                "Usually better than rectangle",
              ],
            },
            {
              cellsAr: [
                "دالة متزايدة يسار/يمين",
                "يسار أقل ويمين أكبر",
                "يحصران قيمة",
              ],
              cellsEn: [
                "Increasing function left/right",
                "Left under, right over",
                "Bracket value",
              ],
            },
            {
              cellsAr: [
                "سرعة بإشارات",
                "موقعة لإزاحة ومطلقة لمسافة",
                "سؤال يحدد",
              ],
              cellsEn: [
                "Signed velocity",
                "Signed displacement, absolute distance",
                "Question determines",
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
          ar: "خطأ: تكامل محدد عائلة +C",
          en: "Mistake: definite integral as +C family",
        },
        body: {
          ar: "محدد عدد تراكم بحدود؛ غير محدد عائلة منحنيات. خلطهما يفسد إجابة.",
          en: "Definite is accumulation number with bounds; indefinite curve family. Mixing ruins answer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مساحة سالبة هندسيًا",
          en: "Mistake: negative geometric area",
        },
        body: {
          ar: "تكامل موقّع قد سالب، مساحة كلية تكامل قيمة مطلقة موجبة.",
          en: "Signed integral may negative; total area integrates absolute value positive.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مستطيلات قليلة كقيمة دقيقة",
          en: "Mistake: few rectangles as exact value",
        },
        body: {
          ar: "تقريب يتحسن بشرائح؛ أعلن n واتجاه خطأ أو احسب نهاية.",
          en: "Approximation improves with slices; declare n and error direction or compute limit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ريمان وسط",
          en: "Exercise: midpoint Riemann",
        },
        prompt: {
          ar: "قدّر تكامل x² من 0 إلى 1 بوسط n=4 وقارنه 1/3 ويمين n=4.",
          en: "Estimate integral x² 0 to 1 by midpoint n=4, compare 1/3 and right n=4.",
        },
        requirements: {
          ar: ["نقاط وسط 0.125 إلخ.", "عرض 0.25."],
          en: ["Midpoints 0.125 etc.", "Width 0.25."],
        },
        hint: {
          ar: "مجموع مربعات وسط في عرض.",
          en: "Sum midpoint squares times width.",
        },
        solution: {
          language: "python",
          code: "dx=0.25\nmid=sum(((i+0.5)*dx)**2*dx for i in range(4))\nright=sum(((i+1)*dx)**2*dx for i in range(4))\nprint(round(mid,5), round(right,5), round(1/3,5))",
          explanation: {
            ar: "وسط أقرب من يمين لقيمة دقيقة.",
            en: "Midpoint closer than right to exact.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شبه منحرف سرعة",
          en: "Exercise: velocity trapezoid",
        },
        prompt: {
          ar: "سرعات كل ساعة [0,20,30,20,0] كم/ساعة. مسافة تقريبية بشبه منحرف؟",
          en: "Hourly speeds [0,20,30,20,0] km/h. Approximate distance by trapezoid?",
        },
        requirements: {
          ar: ["متوسطات متجاورة في ساعة.", "اجمع أربع فترات."],
          en: ["Adjacent averages times one hour.", "Sum four intervals."],
        },
        hint: {
          ar: "10+25+25+10.",
          en: "10+25+25+10.",
        },
        solution: {
          language: "python",
          code: "v=[0,20,30,20,0]\nprint(sum((v[i]+v[i+1])/2 for i in range(4)))",
          explanation: {
            ar: "مسافة تقريبية 70 كم.",
            en: "Approximate distance 70 km.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ريمان شرائح تراكم تقترب نهاية.",
      "محدد عدد موقّع بحدود.",
      "مساحة كلية قيمة مطلقة.",
      "خصائص خطية وتقسيم ومقارنة.",
      "شبه منحرف لبيانات متقطعة.",
    ],
    takeawaysEn: [
      "Riemann slices accumulation approaching limit.",
      "Definite is signed number with bounds.",
      "Total area uses absolute value.",
      "Linearity, splitting, comparison properties.",
      "Trapezoid for discrete data.",
    ],
    glossary: [
      {
        term: "Riemann sum",
        termAr: "مجموع ريمان",
        definition: {
          ar: "مجموع مستطيلات شرائح تقرب تراكمًا.",
          en: "Rectangle slice sum approximating accumulation.",
        },
      },
      {
        term: "Definite integral",
        termAr: "تكامل محدد",
        definition: {
          ar: "نهاية مجاميع ريمان وتراكم موقّع بحدود.",
          en: "Riemann limit and signed accumulation with bounds.",
        },
      },
      {
        term: "Signed area",
        termAr: "مساحة موقعة",
        definition: {
          ar: "فوق محور موجب وتحت سالب في تكامل.",
          en: "Above axis positive, below negative in integral.",
        },
      },
      {
        term: "Trapezoid rule",
        termAr: "قاعدة شبه منحرف",
        definition: {
          ar: "تقريب تكامل بمتوسطات طرفي فترات.",
          en: "Integral approximation by interval endpoint averages.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Riemann demo: left vs right\ndef sums(n):\n    dx=1/n\n    left=sum((i*dx)**2*dx for i in range(n))\n    right=sum(((i+1)*dx)**2*dx for i in range(n))\n    return round(left,4), round(right,4)\nprint(sums(10), sums(100))",
    quiz: [
      {
        questionAr: "تكامل محدد من a إلى a يساوي؟",
        questionEn: "Definite integral a to a equals?",
        optionsAr: ["0", "f(a)", "1", "C"],
        optionsEn: ["0", "f(a)", "1", "C"],
        answer: 0,
        explanationAr: "فترة عرض صفر تراكم صفر.",
        explanationEn: "Zero-width interval zero accumulation.",
      },
      {
        questionAr: "عكس حدود تكامل يفعل؟",
        questionEn: "Reversing integral bounds does?",
        optionsAr: ["يثبتها", "يقلب إشارة نتيجة", "يجعلها صفرًا", "يضاعفها"],
        optionsEn: [
          "Keeps it",
          "Flips result sign",
          "Makes zero",
          "Doubles it",
        ],
        answer: 1,
        explanationAr: "خاصية حدود أساسية.",
        explanationEn: "Basic bounds property.",
      },
      {
        questionAr: "دالة تحت محور على فترة. تكاملها؟",
        questionEn: "Function below axis on interval. Integral?",
        optionsAr: ["موجب دائمًا", "صفر", "سالب مساحة موقعة", "غير موجود"],
        optionsEn: [
          "Always positive",
          "Zero",
          "Negative signed area",
          "Does not exist",
        ],
        answer: 2,
        explanationAr: "تحت محور إسهام سالب.",
        explanationEn: "Below axis contributes negative.",
      },
      {
        questionAr: "مستطيلات يمين لدالة متزايدة تقديرها؟",
        questionEn: "Right rectangles for increasing function estimate?",
        optionsAr: ["أصغر", "مساوٍ دائمًا", "صفر", "أكبر من تكامل دقيق"],
        optionsEn: ["Below", "Always equal", "Zero", "Above exact integral"],
        answer: 3,
        explanationAr: "ارتفاع يمين أعلى قيمة فترة متزايدة.",
        explanationEn: "Right height is interval maximum for increasing.",
      },
    ],
  },
  {
    slug: "fundamental-theorem-calculus",
    titleAr:
      "النظرية الأساسية للتفاضل والتكامل (Fundamental Theorem of Calculus): مشتقة وتكامل عكسان",
    titleEn:
      "Fundamental theorem of calculus: derivative and integral as inverses",
    summaryAr:
      "جزء أول مشتقة دالة تراكم، وجزء ثانٍ حساب محدد بمشتقة عكسية عند حدود، تطبيقات إزاحة ومساحة ومتوسط قيمة، وبرهان حدسي بشرائح.",
    summaryEn:
      "Part one derivative of accumulation function, part two definite computation by antiderivative at bounds, displacement, area, and average value applications, and intuitive slice proof.",
    duration: "95 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: مجاميع ريمان والتكامل المحدد (Riemann Sums and the Definite Integral): تراكم من شرائح.",
    ],
    prerequisitesEn: [
      "Previous lesson: Riemann sums and the definite integral: accumulation from slices.",
    ],
    objectivesAr: [
      "شرح دالة تراكم A(x)=∫_a^x f ومشتقتها f(x).",
      "حساب تكامل محدد بمشتقة عكسية F(b)−F(a).",
      "تفسير إزاحة من سرعة ومساحة بين منحنى ومحور.",
      "حساب متوسط قيمة دالة على فترة.",
      "ربط ريمان ومشتقة عكسية بنظرية أساسية.",
    ],
    objectivesEn: [
      "Explain accumulation function A(x)=∫_a^x f and derivative f(x).",
      "Compute definite integral by antiderivative F(b)−F(a).",
      "Interpret displacement from velocity and area curve-axis.",
      "Compute average value of function on interval.",
      "Link Riemann and antiderivative by fundamental theorem.",
    ],
    explanationAr: [
      "دالة تراكم (Accumulation Function) A(x)=∫_a^x f(t)dt مساحة موقعة حتى x متغير. جزء أول نظرية أساسية: A'(x)=f(x) لدالة مستمرة؛ معدل نمو تراكم عند طرفه هو ارتفاع دالة هناك. شريحة صغيرة عرض dx مساحتها f(x)dx فمعدلها f(x).",
      "جزء ثانٍ: ∫_a^b f(x)dx=F(b)−F(a) لأي مشتقة عكسية F. ثابت C يلغى بالفرق. حساب تراكم صار جبر حدود بدل نهاية مجاميع، بشرط استمرارية أو قابلية تكامل ومشتقة عكسية صالحة على فترة.",
      "إزاحة من سرعة v تكاملها، ومساحة بين منحنى ومحور بفصل إشارة، ومتوسط قيمة (Average Value) تكامل على طول فترة: ارتفاع مستطيل مساوٍ مساحة. متوسط سرعة رحلة ومتوسط حرارة يوم تطبيقاته.",
      "نظرية أساسية جسر التفاضل والتكامل: اشتقاق يفك تراكمًا وتكامل يجمع معدلات. فيزياء واقتصاد واحتمال كثافة كلها تراكم معدل.",
    ],
    explanationEn: [
      "Accumulation function A(x)=∫_a^x f(t)dt signed area up to variable x. Fundamental theorem part one: A'(x)=f(x) for continuous function; accumulation growth rate at endpoint is function height there. Small slice width dx area f(x)dx so rate f(x).",
      "Part two: ∫_a^b f(x)dx=F(b)−F(a) for any antiderivative F. Constant C cancels in difference. Accumulation computation becomes bound algebra instead of sum limit, given continuity/integrability and valid antiderivative on interval.",
      "Displacement from velocity is its integral; area between curve and axis by sign splitting; average value is integral over interval length: equal-area rectangle height. Trip average speed and daily average temperature applications.",
      "Fundamental theorem bridges differentiation and integration: differentiation undoes accumulation, integration sums rates. Physics, economics, probability density all accumulate rates.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "تكامل 3x² من 1 إلى 2 بمشتقة عكسية x³: قيمة عند 2 ناقص عند 1 تساوي 8−1=7. تحقق ريمان عددي يقترب 7.",
            "شرح سطرًا سطرًا: (1) F مشتقة عكسية x³. (2) exact فرق حدود F(2)−F(1). (3) ريمان يمين n=10000 يقرب تراكمًا شرائح. (4) طباعة ومقارنة؛ تطابق نظرية أساسية عمليًا. ثابت C لو أضيف يلغى بالفرق.",
            "احسب تكامل 2x من 0 إلى 3 ذهنيًا بمشتقة عكسية x²: 9، ومساحة مثلث قاعدة 3 ارتفاع 6 تؤكد.",
          ],
          en: [
            "Integral 3x² from 1 to 2 by antiderivative x³: value at 2 minus at 1 equals 8−1=7. Numeric Riemann approaches 7.",
            "Line by line: (1) F antiderivative x³. (2) exact bound difference F(2)−F(1). (3) right Riemann n=10000 approximates slice accumulation. (4) print compare; agreement is fundamental theorem in action. Added C cancels in difference.",
            "Compute integral 2x 0 to 3 mentally by antiderivative x²: 9; triangle base 3 height 6 confirms.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def F(x):\n    return x**3\nexact = F(2) - F(1)\nn = 10000\ndx = 1/n\napprox = sum(3*(1+i*dx)**2*dx for i in range(1, n+1))\nprint("exact:", exact, "riemann:", round(approx, 4))',
          explanation: {
            ar: "نظرية أساسية: فرق مشتقة عكسية وريمان.",
            en: "Fundamental theorem: antiderivative difference and Riemann.",
          },
          expectedOutput: "exact: 7 riemann: 7.0005",
        },
      },
      {
        title: {
          ar: "دالة تراكم ومشتقتها",
          en: "Accumulation function and derivative",
        },
        paragraphs: {
          ar: [
            "A(x)=∫_0^x 2t dt=x² ومشتقتها 2x تعود دالة أصلية. إن f موجبة تراكم يتزايد، وسالبة يتناقص، وصفرها نقاط حرجة تراكم. رسم تراكم يقرأ من إشارة معدل.",
            "متغير تكامل صامت t يميز حدًا متغير x؛ خلطهما خطأ ترميز شائع.",
          ],
          en: [
            "A(x)=∫_0^x 2t dt=x² derivative 2x returns original. If f positive accumulation increases, negative decreases, zeros are accumulation critical points. Accumulation graph reads from rate sign.",
            "Dummy integration variable t distinguishes variable bound x; mixing them is common notation error.",
          ],
        },
        code: {
          language: "python",
          snippet: "for x in [0,1,2,3]:\n    print(x, x*x, 2*x)",
          explanation: {
            ar: "تراكم ومعدله عند نقاط.",
            en: "Accumulation and its rate at points.",
          },
          expectedOutput: "0 0 0\n1 1 2\n2 4 4\n3 9 6",
        },
      },
      {
        title: {
          ar: "متوسط قيمة ومساحة بين منحنيين تمهيدًا",
          en: "Average value and area between curves preview",
        },
        paragraphs: {
          ar: [
            "متوسط f=x² على [0,3] تكاملها 9 على طول 3 يساوي 3، ارتفاع مستطيل مساوٍ. مساحة بين منحنيين تكامل أعلى ناقص أسفل حيث ترتيب ثابت، وتقاطعات تقسم فترة. درس تطبيقات يعمق.",
            "متوسط قيمة ليس متوسط طرفين إلا لخطية؛ انحناء يغيره.",
          ],
          en: [
            "Average f=x² on [0,3] integral 9 over length 3 equals 3, equal rectangle height. Area between curves integrates top minus bottom where order fixed; intersections split interval. Applications lesson deepens.",
            "Average value is not endpoint average except linear; curvature changes it.",
          ],
        },
        code: {
          language: "python",
          snippet: 'print("integral", 3**3/3, "average", (3**3/3)/3)',
          explanation: {
            ar: "متوسط قيمة تربيعية على فترة.",
            en: "Average value of quadratic on interval.",
          },
          expectedOutput: "integral 9.0 average 3.0",
        },
      },
      {
        title: {
          ar: "حدود متغيرة وسلسلة",
          en: "Variable bounds and chain rule",
        },
        paragraphs: {
          ar: [
            "مشتقة ∫_a^(x²) f(t)dt هي f(x²)·2x بسلسلة: معدل تراكم عند حد متحرك في سرعة حد. حدود سفلى متغيرة إشارة سالبة. تطبيقات احتمال واحتمال تراكمي تعتمدها.",
            "تعريف دالة بتكامل ينشئ دوال جديدة كلوغاريتم وخطأ غاوسي بلا صيغة ابتدائية.",
          ],
          en: [
            "Derivative ∫_a^(x²) f(t)dt is f(x²)·2x by chain: accumulation rate at moving bound times bound speed. Variable lower bound negative sign. Probability cumulative applications depend on it.",
            "Defining functions by integrals creates new functions like logarithm and Gaussian error without elementary formula.",
          ],
        },
        table: {
          title: {
            ar: "قرار: حساب تراكم بأي طريق؟",
            en: "Decision: accumulation by which route?",
          },
          headers: {
            ar: ["الحالة", "الطريق", "شرط"],
            en: ["Situation", "Route", "Condition"],
          },
          rows: [
            {
              cellsAr: ["مشتقة عكسية معروفة", "F(b)−F(a)", "صالحة على فترة"],
              cellsEn: [
                "Known antiderivative",
                "F(b)−F(a)",
                "Valid on interval",
              ],
            },
            {
              cellsAr: ["بيانات متقطعة", "ريمان/شبه منحرف", "خطأ تقريب معلن"],
              cellsEn: [
                "Discrete data",
                "Riemann/trapezoid",
                "Declared approximation error",
              ],
            },
            {
              cellsAr: ["معدل نمو تراكم", "مشتقة دالة تراكم", "استمرارية f"],
              cellsEn: [
                "Accumulation growth rate",
                "Accumulation derivative",
                "F continuity",
              ],
            },
            {
              cellsAr: ["متوسط قيمة", "تكامل على طول فترة", "وحدات دالة"],
              cellsEn: [
                "Average value",
                "Integral over interval length",
                "Function units",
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
          ar: "خطأ: إبقاء +C في محدد",
          en: "Mistake: keeping +C in definite",
        },
        body: {
          ar: "ثابت يلغى بفرق حدود؛ محدد عدد لا عائلة.",
          en: "Constant cancels in bound difference; definite is number not family.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشتقة عكسية عبر انقطاع",
          en: "Mistake: antiderivative across discontinuity",
        },
        body: {
          ar: "1/x² عبر صفر تكامل غير حقيقي ينفجر رغم صيغة حدود تعطي سالبًا وهميًا؛ افحص فترة.",
          en: "1/x² across zero improper integral diverges despite bound formula giving illusory negative; inspect interval.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط قيمة متوسط طرفين",
          en: "Mistake: average value as endpoint average",
        },
        body: {
          ar: "انحناء يجعل تكاملًا على طول هو تعريف، لا طرفين إلا خطية.",
          en: "Curvature makes integral over length definition, not endpoints except linear.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تكامل محدد كثير حدود",
          en: "Exercise: definite polynomial integral",
        },
        prompt: {
          ar: "احسب ∫_0^2 (3x²−2x+1)dx بمشتقة عكسية.",
          en: "Compute ∫_0^2 (3x²−2x+1)dx by antiderivative.",
        },
        requirements: {
          ar: ["F=x³−x²+x.", "فرق حدود."],
          en: ["F=x³−x²+x.", "Bound difference."],
        },
        hint: {
          ar: "F(2)=8−4+2=6 وF(0)=0.",
          en: "F(2)=8−4+2=6, F(0)=0.",
        },
        solution: {
          language: "python",
          code: "def F(x): return x**3-x**2+x\nprint(F(2)-F(0))",
          explanation: {
            ar: "تكامل يساوي 6.",
            en: "Integral equals 6.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: متوسط قيمة خطية وتربيعية",
          en: "Exercise: average linear and quadratic",
        },
        prompt: {
          ar: "متوسط f(x)=2x على [0,4] وg(x)=x² على [0,3]؟",
          en: "Average f(x)=2x on [0,4] and g(x)=x² on [0,3]?",
        },
        requirements: {
          ar: ["تكامل على طول.", "خطية متوسط طرفين صدفة."],
          en: ["Integral over length.", "Linear endpoint average coincidence."],
        },
        hint: {
          ar: "تكاملا 16 و9 على طولين 4 و3.",
          en: "Integrals 16 and 9 over lengths 4 and 3.",
        },
        solution: {
          language: "python",
          code: "print(16/4, 9/3)",
          explanation: {
            ar: "متوسطان 4 و3.",
            en: "Averages 4 and 3.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تراكم مشتقته دالة أصلية.",
      "محدد فرق مشتقة عكسية عند حدود.",
      "ثابت يلغى في محدد.",
      "متوسط قيمة تكامل على طول.",
      "نظرية أساسية جسر معدل وتراكم.",
    ],
    takeawaysEn: [
      "Accumulation derivative is original function.",
      "Definite is antiderivative bound difference.",
      "Constant cancels in definite.",
      "Average value integral over length.",
      "Fundamental theorem bridges rate and accumulation.",
    ],
    glossary: [
      {
        term: "Accumulation function",
        termAr: "دالة تراكم",
        definition: {
          ar: "تكامل حتى حد متغير x.",
          en: "Integral up to variable bound x.",
        },
      },
      {
        term: "Fundamental theorem",
        termAr: "نظرية أساسية",
        definition: {
          ar: "مشتقة تراكم وتكامل بمشتقة عكسية عكسان.",
          en: "Accumulation derivative and antiderivative integral inverses.",
        },
      },
      {
        term: "Average value",
        termAr: "متوسط قيمة",
        definition: {
          ar: "تكامل دالة مقسومًا طول فترة.",
          en: "Function integral divided by interval length.",
        },
      },
      {
        term: "Displacement",
        termAr: "إزاحة",
        definition: {
          ar: "تكامل سرعة موقعة صافي تغير موضع.",
          en: "Signed velocity integral, net position change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — FTC demo: integral by antiderivative\ndef F(x): return x**3/3\nprint(F(3)-F(0))",
    quiz: [
      {
        questionAr: "∫_1^3 2x dx؟",
        questionEn: "∫_1^3 2x dx?",
        optionsAr: ["9", "8", "6", "4"],
        optionsEn: ["9", "8", "6", "4"],
        answer: 1,
        explanationAr: "مشتقة عكسية x² فرق 9−1.",
        explanationEn: "Antiderivative x² difference 9−1.",
      },
      {
        questionAr: "A(x)=∫_0^x cos t dt، قيمة A'(x)؟",
        questionEn: "A(x)=∫_0^x cos t dt, A'(x)?",
        optionsAr: ["sin x", "−sin x", "cos x", "0"],
        optionsEn: ["sin x", "−sin x", "cos x", "0"],
        answer: 2,
        explanationAr: "جزء أول نظرية أساسية.",
        explanationEn: "Fundamental theorem part one.",
      },
      {
        questionAr: "متوسط قيمة ثابت 7 على أي فترة؟",
        questionEn: "Average value constant 7 on any interval?",
        optionsAr: ["0", "طول فترة", "49", "7"],
        optionsEn: ["0", "Interval length", "49", "7"],
        answer: 3,
        explanationAr: "تكامل 7L على L يساوي 7.",
        explanationEn: "Integral 7L over L equals 7.",
      },
      {
        questionAr: "ثابت C في محدد؟",
        questionEn: "Constant C in definite integral?",
        optionsAr: [
          "يلغى بفرق حدود",
          "يبقى مجهولًا",
          "يضاعف نتيجة",
          "يجعلها صفرًا",
        ],
        optionsEn: [
          "Cancels in bound difference",
          "Stays unknown",
          "Doubles result",
          "Makes zero",
        ],
        answer: 0,
        explanationAr: "F(b)+C ناقص F(a)+C.",
        explanationEn: "F(b)+C minus F(a)+C.",
      },
    ],
  },
  {
    slug: "integration-substitution-parts",
    titleAr:
      "تكامل بالتعويض وبالتجزئة (Integration by Substitution and Parts): سلسلة وضرب معكوسان",
    titleEn:
      "Integration by substitution and parts: chain and product reversed",
    summaryAr:
      "تعويض u لمشتقة داخلية حاضرة، حدود تتحول مع تعويض محدد، تجزئة لضرب دوال واختيار u، وكسور جزئية تمهيدية واختيار تقنية.",
    summaryEn:
      "U-substitution for present inner derivative, bounds transforming in definite integrals, parts for function products and choosing u, introductory partial fractions, and technique choice.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: النظرية الأساسية للتفاضل والتكامل (Fundamental Theorem of Calculus): مشتقة وتكامل عكسان.",
    ],
    prerequisitesEn: [
      "Previous lesson: Fundamental theorem of calculus: derivative and integral as inverses.",
    ],
    objectivesAr: [
      "تمييز تركيب ومشتقة داخلية لتعويض u.",
      "تنفيذ تعويض غير محدد ومحدد بحدود محولة.",
      "تطبيق تجزئة واختيار u بمعيار تبسيط.",
      "تكامل x e^x وln x وx sin x بتجزئة.",
      "اختيار تقنية تكامل ببنية دالة وفحص باشتقاق.",
    ],
    objectivesEn: [
      "Recognize composition and inner derivative for u-substitution.",
      "Perform indefinite and definite substitution with transformed bounds.",
      "Apply parts and choose u by simplification criterion.",
      "Integrate x e^x, ln x, x sin x by parts.",
      "Choose integration technique by function structure and verify differentiating.",
    ],
    explanationAr: [
      "تعويض (Substitution) عكس سلسلة: ∫f(g(x))g'(x)dx بوضع u=g(x) وdu=g'(x)dx يصبح ∫f(u)du. مفتاحه مشتقة داخلية حاضرة أو ثابت مضاعف منها. ∫2x e^(x²)dx بu=x² يعطي e^(x²)+C. محدد: حوّل حدودًا لقيم u أو ارجع لx قبل حدود.",
      "تجزئة (Integration by Parts) عكس ضرب: ∫u dv=uv−∫v du. اختر u يبسط باشتقاق (لوغاريتم وكثير حدود) وdv سهل تكامل (أسية ومثلثية). ∫x e^x dx=x e^x−e^x+C، و∫ln x dx=x ln x−x+C بوضع u=ln x وdv=dx.",
      "كسور جزئية (Partial Fractions) كسرية تفكك لمقامات خطية بسيطة تكاملها لوغاريتمات، بعد قسمة إن درجة بسط أعلى. تقنيات لاحقة مثلثية وجذرية بتعويضات خاصة؛ بنية دالة تقترح طريقًا وتجربة وفحص اشتقاق يحسمان.",
      "لا كل دالة ابتدائية التكامل: e^(x²) لا صيغة ابتدائية وتعرّف دالة خطأ وتقرب عدديًا. معرفة حد تقنية جزء إتقان، وعددي ريمان بديل مشروع.",
    ],
    explanationEn: [
      "Substitution reverses chain: ∫f(g(x))g'(x)dx with u=g(x), du=g'(x)dx becomes ∫f(u)du. Key is inner derivative present or constant multiple. ∫2x e^(x²)dx with u=x² gives e^(x²)+C. Definite: transform bounds to u values or return to x before bounds.",
      "Parts reverses product: ∫u dv=uv−∫v du. Choose u simplifying by differentiation (log, polynomial), dv easy to integrate (exponential, trig). ∫x e^x dx=x e^x−e^x+C; ∫ln x dx=x ln x−x+C with u=ln x, dv=dx.",
      "Partial fractions decompose rational into simple linear denominators integrating to logarithms, after division if numerator degree higher. Later trig and root substitutions special; function structure suggests route, trial and differentiation check decide.",
      "Not every function has elementary integral: e^(x²) no elementary formula, defines error function, approximated numerically. Knowing technique limits is mastery; numeric Riemann is legitimate alternative.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "تكامل ∫2x(x²+1)³dx تعويض u=x²+1 وdu=2x dx فيصبح ∫u³du=u⁴/4+C أي (x²+1)⁴/4+C. تحقق باشتقاق سلسلة يعيد أصلية.",
            "شرح سطرًا سطرًا: (1) F نتيجة تعويض بصيغة x. (2) خارج قسمة فرق عند x=1 يقرب مشتقتها. (3) دالة أصلية عند 1 تساوي 2×8=16. تطابق يثبت تعويضًا. لاحظ مشتقة داخلية 2x حاضرة تمامًا.",
            "جرّب ∫x(x²+1)³: مشتقة داخلية نصف حاضرة، عامل ثابت يعوض. حدد u قبل حساب.",
          ],
          en: [
            "Integral ∫2x(x²+1)³dx substitution u=x²+1, du=2x dx becomes ∫u³du=u⁴/4+C, i.e. (x²+1)⁴/4+C. Chain differentiation verifies original.",
            "Line by line: (1) F substitution result in x formula. (2) difference quotient at x=1 approximates derivative. (3) original function at 1 equals 2×8=16. Agreement proves substitution. Note inner derivative 2x exactly present.",
            "Try ∫x(x²+1)³: half inner derivative present, constant factor compensates. Identify u before computing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def F(x):\n    return (x*x + 1)**4 / 4\nh = 0.0001\nprint(round((F(1+h)-F(1))/h, 3))\nprint("original at 1:", 2*1*(1+1)**3)',
          explanation: {
            ar: "تعويض قوة تركيب وتحقق اشتقاقي.",
            en: "Substitution composition power with derivative check.",
          },
          expectedOutput: "16.003\noriginal at 1: 16",
        },
      },
      {
        title: {
          ar: "تعويض محدد بحدود محولة",
          en: "Definite substitution with transformed bounds",
        },
        paragraphs: {
          ar: [
            "∫_0^1 2x e^(x²)dx بu=x² حدود u من 0 إلى1 وتكامل e^u يعطي e−1. تحويل حدود يغني رجوعًا لx. خطأ حدود قديمة مع متغير جديد شائع؛ اكتب تحويلًا صريحًا.",
            "تعويض مثلثي وجذري لاحقًا يغير هندسة حدود أيضًا.",
          ],
          en: [
            "∫_0^1 2x e^(x²)dx with u=x² bounds u 0 to1, integral e^u gives e−1. Transforming bounds avoids returning to x. Old bounds with new variable is common error; write transformation explicitly.",
            "Later trig/root substitutions also change bound geometry.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\nprint(round(math.e-1,4))",
          explanation: {
            ar: "تكامل محدد بتعويض وحدود محولة.",
            en: "Definite integral by substitution transformed bounds.",
          },
          expectedOutput: "1.7183",
        },
      },
      {
        title: {
          ar: "تجزئة واختيار u",
          en: "Parts and choosing u",
        },
        paragraphs: {
          ar: [
            "∫x sin x dx اختيار u=x وdv=sin x dx يعطي −x cos x+sin x+C. عكس اختيار يعقد قوة x. معيار LIATE إرشادي: لوغاريتم ثم معكوس مثلثي ثم جبري ثم مثلثي/أسي لu غالبًا، لا قانون مقدس.",
            "تجزئة متكررة لكثير حدود في أسية تنقص درجة كل مرة حتى ثابت.",
          ],
          en: [
            "∫x sin x dx choosing u=x, dv=sin x dx gives −x cos x+sin x+C. Reverse choice complicates x power. LIATE heuristic: log, inverse trig, algebraic, then trig/exponential for u usually, not sacred law.",
            "Repeated parts for polynomial times exponential lowers degree each time to constant.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\ndef F(x): return -x*math.cos(x)+math.sin(x)\nh=0.0001\nprint(round((F(1+h)-F(1))/h,4), round(math.sin(1),4))",
          explanation: {
            ar: "تجزئة x sin x وتحقق عددي.",
            en: "Parts x sin x numeric verification.",
          },
          expectedOutput: "0.8415 0.8415",
        },
      },
      {
        title: {
          ar: "كسور جزئية بسيطة",
          en: "Simple partial fractions",
        },
        paragraphs: {
          ar: [
            "1/(x²−1)= (1/2)[1/(x−1)−1/(x+1)] تكاملها (1/2)ln|(x−1)/(x+1)|+C على فترة لا تعبر تقاربًا. فكك مقامًا وحل معاملات بمقارنة أو تعويض جذور.",
            "درجة بسط أعلى من مقام: قسمة مطولة أولًا ثم كسور جزئية لباقي.",
          ],
          en: [
            "1/(x²−1)= (1/2)[1/(x−1)−1/(x+1)] integral (1/2)ln|(x−1)/(x+1)|+C on interval not crossing asymptote. Factor denominator, solve coefficients by comparison or root substitution.",
            "Numerator degree above denominator: long division first, then partial fractions remainder.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\nx=2\nprint(1/(x*x-1), 0.5*(1/(x-1)-1/(x+1)))",
          explanation: {
            ar: "تفكيك كسر جزئي وتحقق قيمة.",
            en: "Partial fraction decomposition value check.",
          },
          expectedOutput: "0.3333333333333333 0.33333333333333337",
        },
        table: {
          title: {
            ar: "قرار: تقنية تكامل بأي بنية؟",
            en: "Decision: integration technique by structure?",
          },
          headers: {
            ar: ["البنية", "التقنية", "مفتاح"],
            en: ["Structure", "Technique", "Key"],
          },
          rows: [
            {
              cellsAr: ["تركيب ومشتقة داخلية", "تعويض u", "du حاضرة"],
              cellsEn: [
                "Composition inner derivative",
                "U-substitution",
                "Du present",
              ],
            },
            {
              cellsAr: [
                "ضرب كثير حدود بأسية/مثلثية",
                "تجزئة",
                "u يبسط باشتقاق",
              ],
              cellsEn: [
                "Polynomial times exp/trig",
                "Parts",
                "U simplifies differentiating",
              ],
            },
            {
              cellsAr: ["لوغاريتم وحده", "تجزئة dv=dx", "مشتقة ln أبسط"],
              cellsEn: [
                "Logarithm alone",
                "Parts dv=dx",
                "Ln derivative simpler",
              ],
            },
            {
              cellsAr: [
                "كسرية مقام قابل تحليل",
                "كسور جزئية",
                "لوغاريتمات بسيطة",
              ],
              cellsEn: [
                "Rational factorable denominator",
                "Partial fractions",
                "Simple logarithms",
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
          ar: "خطأ: تعويض بلا مشتقة داخلية",
          en: "Mistake: substitution without inner derivative",
        },
        body: {
          ar: "u وحدها لا تكفي؛ du يجب أن تمثل عاملًا حاضرًا أو ثابتًا يعوض.",
          en: "U alone insufficient; du must represent present factor or constant compensation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حدود قديمة مع متغير جديد",
          en: "Mistake: old bounds with new variable",
        },
        body: {
          ar: "محدد تعويض حدوده تتحول لقيم u أو رجوع لx قبل حدود.",
          en: "Definite substitution bounds transform to u or return to x before bounds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار u يعقد تجزئة",
          en: "Mistake: u choice complicating parts",
        },
        body: {
          ar: "هدف تكامل جديد أبسط؛ عكس اختيار قد يرفع درجة كثير حدود.",
          en: "Goal simpler new integral; reverse choice may raise polynomial degree.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تعويض أسية تركيب",
          en: "Exercise: exponential composition substitution",
        },
        prompt: {
          ar: "كامل ∫6x²e^(x³)dx وحدد u وdu.",
          en: "Integrate ∫6x²e^(x³)dx, identify u and du.",
        },
        requirements: {
          ar: ["u=x³ وdu=3x²dx.", "عامل 2 ثابت."],
          en: ["u=x³, du=3x²dx.", "Constant factor 2."],
        },
        hint: {
          ar: "يصبح 2∫e^u du.",
          en: "Becomes 2∫e^u du.",
        },
        solution: {
          language: "python",
          code: "import math\ndef F(x): return 2*math.exp(x**3)\nh=0.0001\nprint(round((F(1+h)-F(1))/h,3), round(6*math.e,3))",
          explanation: {
            ar: "نتيجة 2e^(x³)+C وتحقق عند 1.",
            en: "Result 2e^(x³)+C verified at 1.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجزئة لوغاريتم",
          en: "Exercise: logarithm parts",
        },
        prompt: {
          ar: "كامل ∫ln x dx بتجزئة وتحقق باشتقاق نتيجة.",
          en: "Integrate ∫ln x dx by parts and verify differentiating result.",
        },
        requirements: {
          ar: ["u=ln x وdv=dx.", "نتيجة x ln x−x."],
          en: ["u=ln x, dv=dx.", "Result x ln x−x."],
        },
        hint: {
          ar: "مشتقة نتيجة ln x بإلغاء حدود.",
          en: "Result derivative ln x by cancellation.",
        },
        solution: {
          language: "python",
          code: "import math\ndef F(x): return x*math.log(x)-x\nh=0.0001\nprint(round((F(2+h)-F(2))/h,4), round(math.log(2),4))",
          explanation: {
            ar: "تحقق عددي عند 2.",
            en: "Numeric verification at 2.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعويض عكس سلسلة بمشتقة داخلية.",
      "حدود محدد تتحول مع u.",
      "تجزئة عكس ضرب وu يبسط.",
      "كسور جزئية لوغاريتمات بسيطة.",
      "تحقق باشتقاق نتيجة دائمًا.",
    ],
    takeawaysEn: [
      "Substitution reverses chain with inner derivative.",
      "Definite bounds transform with u.",
      "Parts reverses product; u simplifies.",
      "Partial fractions simple logarithms.",
      "Always verify differentiating result.",
    ],
    glossary: [
      {
        term: "U-substitution",
        termAr: "تعويض u",
        definition: {
          ar: "عكس سلسلة بمتغير داخلي ومشتقته.",
          en: "Chain reversal with inner variable and derivative.",
        },
      },
      {
        term: "Integration by parts",
        termAr: "تكامل بالتجزئة",
        definition: {
          ar: "عكس ضرب ∫u dv=uv−∫v du.",
          en: "Product reversal ∫u dv=uv−∫v du.",
        },
      },
      {
        term: "Partial fractions",
        termAr: "كسور جزئية",
        definition: {
          ar: "تفكيك كسرية لمقامات بسيطة لوغاريتمية.",
          en: "Decomposing rational into simple logarithmic denominators.",
        },
      },
      {
        term: "Elementary integral",
        termAr: "تكامل ابتدائي",
        definition: {
          ar: "صيغة بدوال مألوفة منتهية إن وجدت.",
          en: "Formula in finite familiar functions if exists.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Substitution demo: verify antiderivative\nimport math\ndef F(x): return math.exp(x*x)\nh=0.0001\nprint(round((F(1+h)-F(1))/h,3), round(2*math.e,3))",
    quiz: [
      {
        questionAr: "∫2x cos(x²)dx تعويضه ونتيجته؟",
        questionEn: "∫2x cos(x²)dx substitution and result?",
        optionsAr: [
          "u=2x ونتيجة cos²x",
          "تجزئة حتمًا",
          "u=x² ونتيجة sin(x²)+C",
          "−sin(x²)+C",
        ],
        optionsEn: [
          "u=2x, result cos²x",
          "Necessarily parts",
          "u=x², result sin(x²)+C",
          "−sin(x²)+C",
        ],
        answer: 2,
        explanationAr: "du=2x dx وتكامل cos u هو sin u.",
        explanationEn: "Du=2x dx, integral cos u is sin u.",
      },
      {
        questionAr: "∫x e^x dx؟",
        questionEn: "∫x e^x dx?",
        optionsAr: ["x e^x+C", "e^x/x+C", "x²e^x/2+C", "x e^x−e^x+C"],
        optionsEn: ["x e^x+C", "e^x/x+C", "x²e^x/2+C", "x e^x−e^x+C"],
        answer: 3,
        explanationAr: "تجزئة u=x وdv=e^x dx.",
        explanationEn: "Parts u=x, dv=e^x dx.",
      },
      {
        questionAr: "تعويض محدد حدوده؟",
        questionEn: "Definite substitution bounds?",
        optionsAr: [
          "تتحول لقيم u أو رجوع لx قبل حدود",
          "تبقى قديمة مع u دائمًا",
          "تلغى",
          "تضاعف",
        ],
        optionsEn: [
          "Transform to u values or return to x before bounds",
          "Always stay old with u",
          "Cancel",
          "Double",
        ],
        answer: 0,
        explanationAr: "متغير وحدود يجب أن يتطابقا.",
        explanationEn: "Variable and bounds must match.",
      },
      {
        questionAr: "∫ln x dx اختيار تجزئة؟",
        questionEn: "∫ln x dx parts choice?",
        optionsAr: [
          "u=1 وdv=ln x dx مجهول",
          "u=ln x وdv=dx",
          "تعويض قوة",
          "كسور جزئية",
        ],
        optionsEn: [
          "u=1, dv=ln x dx unknown",
          "u=ln x, dv=dx",
          "Power substitution",
          "Partial fractions",
        ],
        answer: 1,
        explanationAr: "مشتقة ln تبسط ل1/x.",
        explanationEn: "Ln derivative simplifies to 1/x.",
      },
    ],
  },
];
