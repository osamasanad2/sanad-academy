import type { CourseLesson } from "@/data/course-types";

export const optimizationMathUnit2Part3Lessons: CourseLesson[] = [
  {
    slug: "newton-quasi-newton-bfgs",
    titleAr:
      "نيوتن وشبه نيوتن BFGS (Newton and Quasi-Newton BFGS): استخدام الانحناء",
    titleEn: "Newton and Quasi-Newton BFGS: Using Curvature",
    summaryAr:
      "طريقة نيوتن (Newton's Method) تستخدم الهيسيان لتقفز نحو القاع بخطوة مصححة بالانحناء، فتتقارب بسرعة مذهلة قرب الحل لكن بكلفة مصفوفة ضخمة. شبه نيوتن BFGS يبني تقريب الانحناء من التدرجات فقط. تنفذ نيوتن وBFGS مبسطين وتقارنهما بنزول تدرجي على وادٍ ضيق.",
    summaryEn:
      "Newton's method uses the Hessian to jump toward the valley with a curvature-corrected step, converging astonishingly fast near the solution at huge matrix cost. Quasi-Newton BFGS builds curvature approximation from gradients alone. You implement miniature Newton and BFGS, comparing with gradient descent on a narrow valley.",
    duration: "85 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: [
      "التدرج والهيسيان ورقم الشرط والزخم وآدم من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "Gradient, Hessian, condition number, momentum, and Adam from previous lessons.",
    ],
    objectivesAr: [
      "كتابة خطوة نيوتن (Newton Step) وتفسير دور معكوس الهيسيان فيها.",
      "شرح التقارب التربيعي قرب الحل وكلفة الهيسيان في أبعاد كبيرة.",
      "تنفيذ نيوتن على وادٍ ضيق ومقارنة خطواته بنزول تدرجي.",
      "شرح فكرة BFGS: تقريب انحناء من فروق التدرجات دون هيسيان صريح.",
      "اختيار بين نيوتن وBFGS وطرق أولى بحسب الحجم والدقة المطلوبة.",
    ],
    objectivesEn: [
      "Write the Newton step and explain inverse Hessian's role.",
      "Explain quadratic convergence near solution and Hessian cost in large dimensions.",
      "Implement Newton on a narrow valley comparing steps with gradient descent.",
      "Explain BFGS: curvature approximation from gradient differences without explicit Hessian.",
      "Choose among Newton, BFGS, and first-order methods by size and required accuracy.",
    ],
    explanationAr: [
      "النزول التدرجي أعمى عن الانحناء: خطوة واحدة للاتجاه الحاد واللطيف معًا فتتذبذب أو تزحف. طريقة نيوتن (Newton's Method) تبصر الانحناء: خطوتها w ← w - H⁻¹∇f(w) حيث H الهيسيان ومعكوسه يصغّر خطوات الاتجاهات الحادة ويكبّر اللطيفة تلقائيًا، كأنه يعيد تشكيل الوادي الضيق إلى دائرة مستديرة يسهل نزولها. في دالة تربيعية نقية تصل نيوتن إلى القاع في خطوة واحدة من أي بداية، وقرب حل عام يتضاعف عدد الخانات الصحيحة كل خطوة تقريبًا، وهو تقارب تربيعي (Quadratic Convergence) مذهل السرعة.",
      "الثمن فادح في أبعاد كبيرة: هيسيان مليون معامل مصفوفة بمليون في مليون لا تُخزن ولا تُعكس، وحتى تقريباته مكلفة. لذلك نيوتن الكامل لمسائل صغيرة ومتوسطة دقيقة، لا لشبكات عميقة عملاقة. وحذار انحناء سالب: عند سرج أو قرب قمة قد تقفز خطوة نيوتن نحو قمة بدل قاع، فتحتاج تعديلات تخميد (Damping) تضيف قطرًا للهيسيان أو بحث خط (Line Search) يتحقق أن الخسارة نقصت فعلًا قبل قبول الخطوة. القوة بلا حراسة خطر في كل طريقة من الرتبة الثانية.",
      "شبه نيوتن (Quasi-Newton) وخاصة BFGS — بأسماء مبتكريه Broyden وFletcher وGoldfarb وShanno — يبني تقريبًا لمعكوس الهيسيان يتحدث كل خطوة من فرق المواضع وفروق التدرجات، دون حساب هيسيان صريح أبدًا. ذاكرته مصفوفة كاملة أيضًا فتصلح أبعادًا متوسطة، ونسخته محدودة الذاكرة L-BFGS تحفظ أزواجًا أخيرة قليلة فقط فتتوسع لأبعاد أكبر وتُستخدم في مسائل علمية وهندسية كثيرة. عندما تكون الدالة ناعمة والأبعاد متوسطة والدقة العالية مطلوبة، BFGS غالبًا أسرع طريق إلى حل دقيق، وعندما تنفجر الأبعاد والضجيج تعود الطرق الأولى ملكة.",
    ],
    explanationEn: [
      "Gradient descent is blind to curvature: one step for sharp and gentle directions together, so it oscillates or crawls. Newton's method sees curvature: its step w ← w - H⁻¹∇f(w), where H is the Hessian and its inverse shrinks sharp-direction steps and enlarges gentle ones automatically, reshaping the narrow valley into a round circle easy to descend. On a pure quadratic Newton reaches the valley in one step from any start, and near a general solution correct digits roughly double each step: astonishing quadratic convergence.",
      "The price is brutal in large dimensions: a million-parameter Hessian is a million-by-million matrix neither stored nor inverted, and even approximations cost. Full Newton suits small and medium precise problems, not giant deep networks. Beware negative curvature: at a saddle or near a peak a Newton step may jump toward a peak instead of valley, needing damping modifications adding diagonal to the Hessian or a line search verifying loss actually decreased before accepting the step. Power without guarding is danger in every second-order method.",
      "Quasi-Newton, especially BFGS — named for Broyden, Fletcher, Goldfarb, and Shanno — builds an inverse-Hessian approximation updated each step from position and gradient differences, never computing an explicit Hessian. Its memory is also a full matrix fitting medium dimensions; limited-memory L-BFGS keeps only recent pairs, scaling larger and serving many scientific and engineering problems. When the function is smooth, dimensions medium, and high accuracy required, BFGS is often the fastest road to a precise solution; when dimensions and noise explode, first-order methods reign again.",
    ],
    sections: [
      {
        title: {
          ar: "نيوتن يقفز والبسيط يزحف (Newton Jumps, Plain Crawls)",
          en: "Newton Jumps, Plain Crawls",
        },
        paragraphs: {
          ar: [
            "على الوادي الضيق f(x,y)=x^2+25y^2 الهيسيان قطري [[2,0],[0,50]] ومعكوسه [[0.5,0],[0,0.02]]. خطوة نيوتن من أي نقطة: x ناقص نصف تدرجه 2x يعطي صفرًا، وy ناقص 0.02 في تدرجه 50y يعطي صفرًا: قاع في خطوة واحدة. قارن بنزول بسيط يحتاج عشرات الخطوات ويتذبذب. هذه ليست حيلة تربيعية فقط؛ قرب حل أي دالة ناعمة يشبه شكلها تربيعيًا محليًا فتعمل قفزة نيوتن بكفاءة مشابهة، وهو سر تقاربها التربيعي.",
            "لكن اسأل عن الكلفة: هنا معاملان فالهيسيان تافه، أما مليون معامل فمستحيل. وأسأل عن الحراسة: دالة غير محدبة بهيسيان غير موجب قد تقفز خطوتها صعودًا. نيوتن المحروس عمليًا يخمّد الهيسيان بإضافة λ على القطر — فكرة قريبة من تنظيم ومن طريقة ليفنبرغ ماركوارت (Levenberg-Marquardt) — ويتحقق ببحث خط أن الخسارة نقصت، وإلا صغّر الخطوة. القوة والحراسة معًا تصنعان طريقة إنتاجية.",
          ],
          en: [
            "On narrow valley f(x,y)=x^2+25y^2 the Hessian is diagonal [[2,0],[0,50]], inverse [[0.5,0],[0,0.02]]. Newton step from any point: x minus half its gradient 2x gives zero, y minus 0.02 times gradient 50y gives zero: valley in one step. Compare plain descent needing dozens of oscillating steps. Not merely a quadratic trick; near any smooth function's solution its shape is locally quadratic, so Newton jumps similarly efficiently, the secret of quadratic convergence.",
            "But ask cost: two parameters make Hessian trivial; a million make it impossible. Ask guarding: a non-convex function with non-positive Hessian may jump uphill. Guarded practical Newton damps the Hessian adding λ on the diagonal — an idea near regularization and Levenberg-Marquardt — and line-searches verifying loss decreased, else shrinking the step. Power plus guarding together make a production method.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نيوتن مقابل نزول بسيط على وادٍ ضيق تربيعي\ndef f(x, y):\n    return x * x + 25 * y * y\n\ndef grad(x, y):\n    return (2 * x, 50 * y)\n\n# خطوة نيوتن واحدة: معكوس الهيسيان القطري (0.5, 0.02)\nx, y = 4.0, 1.0\ngx, gy = grad(x, y)\nx_new, y_new = x - 0.5 * gx, y - 0.02 * gy\nprint(f"newton 1 step: x={x_new:.3f} y={y_new:.3f} loss={f(x_new, y_new):.5f}")\n\n# نزول بسيط ستين خطوة بمعدل آمن للاتجاه الحاد\nx, y = 4.0, 1.0\nfor _ in range(60):\n    gx, gy = grad(x, y)\n    x, y = x - 0.03 * gx, y - 0.03 * gy\nprint(f"plain 60 steps: x={x:+.3f} y={y:+.3f} loss={f(x, y):.5f}")',
          explanation: {
            ar: "خطوة نيوتن واحدة بمعكوس الهيسيان القطري تصل القاع تمامًا لأن الدالة تربيعية، بينما ستون خطوة نزول بسيط بمعدل آمن ما زالت بعيدة في الاتجاه اللطيف. قارن الخسارتين وعدد الخطوات لتدرك قوة الانحناء وكلفته معًا.",
            en: "One Newton step with diagonal inverse Hessian reaches the valley exactly because the function is quadratic, while sixty plain steps at a safe rate remain far in the gentle direction. Compare losses and step counts to grasp curvature's power and cost together.",
          },
          expectedOutput:
            "newton 1 step: x=0.000 y=0.000 loss=0.00000\nplain 60 steps: x=+0.098 y=+0.000 loss=0.00954",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "نيوتن بلا حراسة قد يصعد (Unguarded Newton Can Climb)",
            en: "Unguarded Newton Can Climb",
          },
          body: {
            ar: "انحناء سالب عند سرج أو قمة يجعل خطوة نيوتن تتجه نحو نقطة حرجة أيًا كان نوعها. خمّد الهيسيان وابحث خطيًا متحققًا من نقص الخسارة قبل قبول أي خطوة.",
            en: "Negative curvature at a saddle or peak makes Newton head toward a critical point of any type. Damp the Hessian and line-search verifying loss decrease before accepting any step.",
          },
        },
      },
      {
        title: {
          ar: "BFGS: انحناء مستنتج من التدرجات (BFGS: Curvature Inferred from Gradients)",
          en: "BFGS: Curvature Inferred from Gradients",
        },
        paragraphs: {
          ar: [
            "فكرة BFGS أنيقة: كل خطوة تعطيك زوجًا — كم تحركت وكم تغير التدرج — ومن أزواج متراكمة تستنتج شكل الانحناء كما يستنتج مسّاح شكل أرض من قياسات ميل متفرقة. تحديث مصفوفة تقريب معكوس الهيسيان بصيغة BFGS يحافظ على إيجابيتها مع بحث خط مناسب فيضمن اتجاه نزول. في الكود مبسطًا لبعدين ترى BFGS يقترب بسرعة تقارب نيوتن دون هيسيان صريح، بمصفوفة تقريب تبدأ هوية وتتعلم الانحناء خطوة خطوة.",
            "اختر BFGS أو L-BFGS عندما دالتك ناعمة حتمية بلا ضجيج عينات، وأبعادك من عشرات إلى آلاف أو أكثر مع L-BFGS، ودقتك المطلوبة عالية. اختر طرقًا أولى عندما البيانات ضخمة صاخبة والأبعاد ملايين والهدف تعميم لا دقة حل رياضية. مهندس التحسين المحترف يحمل صندوق أدوات كاملًا ويختار بحسب حجم وضجيج ودقة، لا يتعصب لطريقة واحدة مهما لمع اسمها.",
          ],
          en: [
            "BFGS's idea is elegant: each step gives a pair — how much you moved and how gradient changed — and from accumulated pairs you infer curvature shape as a surveyor infers land from scattered slope measurements. Updating the inverse-Hessian approximation by the BFGS formula preserves its positivity under suitable line search, guaranteeing descent direction. In miniature 2D code BFGS approaches at near-Newton speed without explicit Hessian, approximation matrix starting as identity and learning curvature step by step.",
            "Choose BFGS or L-BFGS when your function is smooth and deterministic without sampling noise, dimensions tens to thousands or more with L-BFGS, and required accuracy high. Choose first-order methods when data is huge and noisy, dimensions millions, and the goal generalization not mathematical solution precision. A professional optimization engineer carries a full toolbox choosing by size, noise, and accuracy, never fanatically loyal to one method however shiny its name.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# BFGS مبسط في بعدين دون هيسيان صريح\ndef f(p):\n    return p[0] ** 2 + 25 * p[1] ** 2\n\ndef grad(p):\n    return [2 * p[0], 50 * p[1]]\n\np = [4.0, 1.0]\nH = [[1.0, 0.0], [0.0, 1.0]]  # تقريب معكوس الهيسيان يبدأ هوية\ng = grad(p)\nfor step in range(12):\n    d = [-(H[0][0] * g[0] + H[0][1] * g[1]),\n         -(H[1][0] * g[0] + H[1][1] * g[1])]  # اتجاه = -H * التدرج\n    # بحث خط بسيط: صغّر الخطوة حتى تنقص الخسارة\n    alpha = 1.0\n    while f([p[0] + alpha * d[0], p[1] + alpha * d[1]]) > f(p) and alpha > 1e-6:\n        alpha *= 0.5\n    s = [alpha * d[0], alpha * d[1]]\n    p_new = [p[0] + s[0], p[1] + s[1]]\n    g_new = grad(p_new)\n    yv = [g_new[0] - g[0], g_new[1] - g[1]]  # فرق التدرجات\n    ys = yv[0] * s[0] + yv[1] * s[1]\n    if ys > 1e-10:  # تحديث BFGS لتقريب معكوس الهيسيان\n        Hy = [H[0][0] * yv[0] + H[0][1] * yv[1],\n              H[1][0] * yv[0] + H[1][1] * yv[1]]\n        yHy = yv[0] * Hy[0] + yv[1] * Hy[1]\n        for i in range(2):\n            for j in range(2):\n                H[i][j] += ((ys + yHy) * s[i] * s[j] / (ys * ys)\n                            - (Hy[i] * s[j] + s[i] * Hy[j]) / ys)\n    p, g = p_new, g_new\n    print(f"step={step + 1:<3} x={p[0]:+.4f} y={p[1]:+.4f} loss={f(p):.6f}")',
          explanation: {
            ar: "نبدأ تقريب معكوس الهيسيان هوية، وكل خطوة اتجاهها سالب التقريب في التدرج مع بحث خط ينصّف الخطوة حتى تنقص الخسارة، ثم تحديث BFGS من فرقي الموضع والتدرج. راقب الخسارة تهبط بسرعة تقارب نيوتن دون أي هيسيان صريح.",
            en: "We start inverse-Hessian approximation as identity; each step direction is negative approximation times gradient with line search halving until loss falls, then BFGS update from position and gradient differences. Watch loss plunge at near-Newton speed with no explicit Hessian.",
          },
          expectedOutput:
            "step=1   x=+3.7500 y=-0.5625 loss=21.972656\nstep=2   x=-4.0244 y=+0.0258 loss=16.212618\nstep=3   x=+0.0507 y=+0.0268 loss=0.020549\nstep=4   x=+0.0000 y=-0.0026 loss=0.000166\nstep=5   x=-0.0000 y=+0.0000 loss=0.000000\nstep=6   x=+0.0000 y=+0.0000 loss=0.000000\nstep=7   x=-0.0000 y=-0.0000 loss=0.000000\nstep=8   x=+0.0000 y=+0.0000 loss=0.000000\nstep=9   x=-0.0000 y=-0.0000 loss=0.000000\nstep=10  x=+0.0000 y=+0.0000 loss=0.000000\nstep=11  x=-0.0000 y=-0.0000 loss=0.000000\nstep=12  x=+0.0000 y=+0.0000 loss=0.000000",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "اختيار رتبة الطريقة (Choosing Method Order)",
          en: "Choosing Method Order",
        },
        headers: {
          ar: ["الطريقة", "تستخدم", "تتألق عندما"],
          en: ["Method", "Uses", "Shines when"],
        },
        rows: [
          {
            cellsAr: [
              "رتبة أولى SGD/Adam",
              "تدرج فقط",
              "أبعاد ملايين وضجيج عينات",
            ],
            cellsEn: [
              "First-order SGD/Adam",
              "Gradient only",
              "Million dimensions, sampling noise",
            ],
          },
          {
            cellsAr: [
              "BFGS / L-BFGS",
              "تقريب انحناء من تدرجات",
              "ناعمة حتمية ودقة عالية متوسطة الحجم",
            ],
            cellsEn: [
              "BFGS / L-BFGS",
              "Curvature approx from gradients",
              "Smooth deterministic, high accuracy, medium size",
            ],
          },
          {
            cellsAr: [
              "نيوتن كامل",
              "هيسيان ومعكوسه صريحان",
              "أبعاد صغيرة ودقة قصوى سريعة",
            ],
            cellsEn: [
              "Full Newton",
              "Explicit Hessian and inverse",
              "Small dimensions, fastest extreme accuracy",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "هيسيان عملاق مستحيل (Giant Hessian Is Impossible)",
          en: "Giant Hessian Is Impossible",
        },
        body: {
          ar: "مليون معامل يعني مصفوفة تريليون عنصر. نيوتن الكامل لأبعاد صغيرة ومتوسطة، وللكبيرة تقريبات أو طرق أولى.",
          en: "A million parameters means a trillion-entry matrix. Full Newton is for small and medium dimensions; large ones need approximations or first-order methods.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطوة نيوتن نحو قمة (Newton Step Toward a Peak)",
          en: "Newton Step Toward a Peak",
        },
        body: {
          ar: "انحناء سالب يجعل نيوتن يستهدف أي نقطة حرجة. تخميد وبحث خط حارسان إلزاميان خارج التحدب المضمون.",
          en: "Negative curvature makes Newton target any critical point. Damping and line search are mandatory guards outside guaranteed convexity.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "BFGS يكره الضجيج (BFGS Hates Noise)",
          en: "BFGS Hates Noise",
        },
        body: {
          ar: "فروق تدرجات صاخبة تفسد استنتاج الانحناء. BFGS لدوال حتمية ناعمة، وSGD صاخب لبيانات ضخمة متدفقة.",
          en: "Noisy gradient differences corrupt curvature inference. BFGS suits smooth deterministic functions; noisy SGD suits huge streaming data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نيوتن في بعد واحد (Newton in One Dimension)",
          en: "Newton in One Dimension",
        },
        prompt: {
          ar: "طبّق نيوتن على f(x)=(x-3)^2+2 من x=0 خطوة واحدة بصيغة x - f'/f'' واطبع النتيجة، ثم على f(x)=x^4-4x من x=2 ثلاث خطوات.",
          en: "Apply Newton to f(x)=(x-3)^2+2 from x=0 one step via x - f'/f'', print result, then to f(x)=x^4-4x from x=2 three steps.",
        },
        hint: {
          ar: "صيغة نيوتن أحادية: x ناقص مشتقة أولى على ثانية.",
          en: "1D Newton: x minus first derivative over second.",
        },
        solution: {
          language: "python",
          code: '# تربيعية: خطوة واحدة للقاع تمامًا\nx = 0.0\nx = x - (2 * (x - 3)) / 2\nprint("quadratic newton x:", x)\n\n# غير تربيعية: تقارب سريع قرب الحل\nx = 2.0\nfor step in range(3):\n    x = x - (4 * x ** 3 - 4) / (12 * x * x)\n    print(f"step={step + 1} x={x:.6f} f={x ** 4 - 4 * x:.6f}")',
          explanation: {
            ar: "التربيعية تصل قاعها بخطوة، وغير التربيعية تتقارب خاناتها بسرعة متزايدة قرب الحل وهو التقارب التربيعي عمليًا.",
            en: "The quadratic reaches its valley in one step; the non-quadratic's digits converge acceleratingly near the solution, quadratic convergence in practice.",
          },
        },
      },
      {
        title: {
          ar: "تخميد هيسيان (Hessian Damping)",
          en: "Hessian Damping",
        },
        prompt: {
          ar: "على وادٍ ضيق قارن خطوة نيوتن كاملة بخطوة مخمدة تضيف λ=10 لقطر الهيسيان، من البداية نفسها، واطبع الموضعين والخسارتين.",
          en: "On the narrow valley compare a full Newton step against a damped step adding λ=10 to the Hessian diagonal, same start, printing both positions and losses.",
        },
        hint: {
          ar: "التخميد يضيف λ لكل عنصر قطري قبل العكس.",
          en: "Damping adds λ to each diagonal entry before inverting.",
        },
        solution: {
          language: "python",
          code: 'def f(x, y):\n    return x * x + 25 * y * y\n\nx, y = 4.0, 1.0\ngx, gy = 2 * x, 50 * y\n# كاملة: قسمة على الانحناءين 2 و50\nxf, yf = x - gx / 2, y - gy / 50\n# مخمدة: قسمة على 2+10 و50+10 فخطوة أقصر أحذر\nxd, yd = x - gx / 12, y - gy / 60\nprint(f"full:   x={xf:.3f} y={yf:.3f} loss={f(xf, yf):.4f}")\nprint(f"damped: x={xd:.3f} y={yd:.3f} loss={f(xd, yd):.4f}")',
          explanation: {
            ar: "الكاملة تقفز للقاع في تربيعية نقية، والمخمدة تخطو بحذر أقصر تحمي من انحناء سالب أو نموذج محلي مضلل في مسائل حقيقية.",
            en: "Full jumps to the valley in a pure quadratic; damped steps shorter and cautious, protecting against negative curvature or misleading local models in real problems.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نيوتن خطوة بمعكوس الهيسيان تصحح الانحناء فتتقارب تربيعيًا قرب الحل.",
      "كلفة الهيسيان تحصر نيوتن الكامل في أبعاد صغيرة ومتوسطة دقيقة.",
      "BFGS يستنتج الانحناء من فروق التدرجات دون هيسيان صريح.",
      "حراسة تخميد وبحث خط إلزامية خارج التحدب المضمون.",
    ],
    takeawaysEn: [
      "Newton steps with inverse Hessian correcting curvature, converging quadratically near solutions.",
      "Hessian cost confines full Newton to small and medium precise dimensions.",
      "BFGS infers curvature from gradient differences without explicit Hessian.",
      "Damping and line-search guards are mandatory outside guaranteed convexity.",
    ],
    glossary: [
      {
        term: "Newton's Method",
        termAr: "طريقة نيوتن",
        definition: {
          ar: "خطوات بمعكوس الهيسيان تصحح الانحناء وتتقارب تربيعيًا قرب الحل.",
          en: "Steps with inverse Hessian correcting curvature, converging quadratically near solutions.",
        },
      },
      {
        term: "Quadratic Convergence",
        termAr: "التقارب التربيعي",
        definition: {
          ar: "تضاعف الخانات الصحيحة تقريبًا كل خطوة قرب الحل.",
          en: "Correct digits roughly doubling each step near the solution.",
        },
      },
      {
        term: "Quasi-Newton",
        termAr: "شبه نيوتن",
        definition: {
          ar: "طرق تقرّب الانحناء من فروق التدرجات دون هيسيان صريح.",
          en: "Methods approximating curvature from gradient differences without explicit Hessian.",
        },
      },
      {
        term: "BFGS",
        termAr: "بي إف جي إس",
        definition: {
          ar: "أشهر شبه نيوتن، يحدّث تقريب معكوس الهيسيان كل خطوة.",
          en: "Most famous quasi-Newton, updating inverse-Hessian approximation each step.",
        },
      },
      {
        term: "Line Search",
        termAr: "بحث الخط",
        definition: {
          ar: "اختيار طول خطوة على اتجاه معطى يضمن نقص الخسارة فعلًا.",
          en: "Choosing step length along a direction guaranteeing actual loss decrease.",
        },
      },
    ],
    code: '# نيوتن مبسطًا: قفزة واحدة بتصحيح انحناء\ndef f(x, y):\n    return x * x + 25 * y * y\n\nx, y = 4.0, 1.0\nprint(f"start x={x} y={y} loss={f(x, y)}")\ngx, gy = 2 * x, 50 * y\nx, y = x - gx / 2, y - gy / 50  # قسمة على انحناء كل اتجاه\nprint(f"after 1 newton step x={x} y={y} loss={f(x, y)}")',
    quiz: [
      {
        questionAr: "خطوة نيوتن تصحح اتجاه التدرج باستخدام:",
        questionEn: "The Newton step corrects gradient direction using:",
        optionsAr: [
          "معكوس الهيسيان مقياسًا للانحناء",
          "عينة عشوائية من البيانات بصورة مطلقة لا تقبل أي تقييد",
          "جدول معدل تعلم جيبي",
          "حجم دفعة أكبر دائمًا",
        ],
        optionsEn: [
          "Inverse Hessian scaling by curvature",
          "A random data sample in an absolute way allowing no qualification",
          "A cosine learning rate schedule",
          "Always a larger batch size",
        ],
        answer: 0,
        explanationAr:
          "معكوس الهيسيان يصغّر خطوات الحاد ويكبّر اللطيف فيعيد تشكيل الوادي دائريًا.",
        explanationEn:
          "Inverse Hessian shrinks sharp steps and enlarges gentle ones, reshaping the valley round.",
      },
      {
        questionAr: "نيوتن الكامل لا يصلح شبكات عملاقة لأن:",
        questionEn: "Full Newton cannot serve giant networks because:",
        optionsAr: [
          "تدرجاتها غير قابلة للحساب أبدًا في جميع الحالات الممكنة دائمًا",
          "هيسيان ملايين المعاملات مصفوفة مستحيلة التخزين والعكس",
          "خسارتها دائمًا صفر من البداية",
          "بياناتها بلا أي ضجيج إطلاقًا",
        ],
        optionsEn: [
          "Their gradients are never computable in all possible cases always",
          "Million-parameter Hessian is impossible to store and invert",
          "Their loss is always zero from the start",
          "Their data has absolutely no noise",
        ],
        answer: 1,
        explanationAr:
          "مصفوفة مليون في مليون تريليون عنصر، فالكلفة تحصر نيوتن في أبعاد أصغر.",
        explanationEn:
          "A million-by-million matrix is a trillion entries; cost confines Newton to smaller dimensions.",
      },
      {
        questionAr: "BFGS يستنتج الانحناء من:",
        questionEn: "BFGS infers curvature from:",
        optionsAr: [
          "هيسيان صريح محسوب كل خطوة",
          "أسماء طبقات النموذج وترتيبها دون أي استثناء يذكر أبدًا",
          "فروق المواضع وفروق التدرجات المتراكمة",
          "بيانات تحقق منفصلة تمامًا",
        ],
        optionsEn: [
          "Explicit Hessian computed each step",
          "Model layer names and their order without any exception ever",
          "Accumulated position and gradient differences",
          "Completely separate validation data",
        ],
        answer: 2,
        explanationAr:
          "أزواج الحركة وتغير التدرج تكشف شكل الأرض دون قياس هيسيان مباشر.",
        explanationEn:
          "Movement and gradient-change pairs reveal land shape without direct Hessian measurement.",
      },
      {
        questionAr: "خطوة نيوتن عند سرج بلا حراسة قد:",
        questionEn: "An unguarded Newton step at a saddle may:",
        optionsAr: [
          "تصغر الخسارة حتمًا كل مرة مهما كانت طبيعة المسألة المدروسة",
          "تضمن الحل العالمي دائمًا",
          "تلغي الحاجة لأي تدرج",
          "تتجه نحو نقطة حرجة غير القاع",
        ],
        optionsEn: [
          "Necessarily shrink loss every time whatever the studied problem's nature",
          "Always guarantee the global optimum",
          "Remove the need for any gradient",
          "Head toward a non-valley critical point",
        ],
        answer: 3,
        explanationAr:
          "انحناء سالب يجعل نيوتن يستهدف أي نقطة حرجة، فالتخميد وبحث الخط حارسان.",
        explanationEn:
          "Negative curvature makes Newton target any critical point, so damping and line search guard it.",
      },
    ],
  },
  {
    slug: "nonconvex-landscapes-saddles-initialization",
    titleAr:
      "الأسطح غير المحدبة والسروج والتهيئة (Non-Convex Landscapes, Saddles, Initialization)",
    titleEn: "Non-Convex Landscapes, Saddles, and Initialization",
    summaryAr:
      "أرض الشبكات العميقة غير محدبة: سروج كثيرة وقيعان متفاوتة ومناطق مسطحة. تتعلم لماذا السروج أخطر من القيعان المحلية، وكيف تهرب منها بالضجيج والزخم، ولماذا التهيئة (Initialization) الصحيحة كزافييه وهي (Xavier, He) تقرر مصير التدريب قبل أول خطوة.",
    summaryEn:
      "Deep network land is non-convex: many saddles, varied valleys, flat regions. You learn why saddles are more dangerous than local minima, how noise and momentum escape them, and why correct initialization like Xavier and He decides training fate before the first step.",
    duration: "80 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: [
      "التحدب والنقاط الحرجة وSGD والزخم وآدم من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "Convexity, critical points, SGD, momentum, and Adam from previous lessons.",
    ],
    objectivesAr: [
      "وصف سطح غير محدب: قيعان محلية وسروج ومناطق مسطحة ووديان حادة وواسعة.",
      "شرح لماذا السروج أخطر عمليًا من قيعان محلية رديئة في شبكات عميقة.",
      "تنفيذ هروب من سرج بضجيج وزخم ومقارنته بنزول حتمي عالق.",
      "شرح تهيئة زافييه وهي (Xavier, He) وحفظ تباين الإشارة عبر الطبقات.",
      "تشخيص تدريب عالق: سرج أم معدل أم تهيئة أم بيانات.",
    ],
    objectivesEn: [
      "Describe non-convex surfaces: local valleys, saddles, flat regions, sharp and wide valleys.",
      "Explain why saddles are practically more dangerous than poor local minima in deep networks.",
      "Implement saddle escape with noise and momentum versus stuck deterministic descent.",
      "Explain Xavier and He initialization preserving signal variance across layers.",
      "Diagnose stuck training: saddle, rate, initialization, or data.",
    ],
    explanationAr: [
      "أرض شبكة عميقة ليست واديًا واحدًا بل سلسلة جبال بملايين الأبعاد: قيعان محلية كثيرة، وممرات سرجية لا تحصى، وهضاب مسطحة تدرجها ضئيل، ووديان حادة ضيقة تعمّم رديئًا وواسعة لطيفة تعمّم جيدًا. مفاجأة الأبحاث الحديثة أن القيعان المحلية في شبكات واسعة غالبًا متقاربة الجودة وقريبة من العالمية أداءً، بينما النقاط الحرجة أغلبها سروج: تدرج صفر يخدع خوارزمية حتمية فتتوقف أو تزحف ببطء شديد قرب ممر مسطح. العدو الحقيقي إذن بطء الهروب من السروج والهضاب، لا قاع محلي رديء نادر.",
      "الهروب يحتاج كسر التماثل: ضجيج SGD يهز المسار فيجد اتجاه النزول السالب الانحناء، والزخم يحمل السرعة عبر هضبة مسطحة بدل التوقف فيها، وآدم بتكييفه يكبّر خطوات الاتجاهات ضئيلة التدرج. نزول حتمي بدفعة كاملة من نقطة سرج تمامًا يبقى عالقًا نظريًا لأن تدرجه صفر، وعمليًا يزحف ببطء مؤلم. لهذا طرق صاخبة بزخم ليست حلًا وسطًا رخيصًا بل أداة هروب مصممة بطبيعتها لأرض غير محدبة، وهي حجة أخرى لهيمنتها على تدريب الشبكات.",
      "التهيئة (Initialization) تقرر نقطة بدء الرحلة ومقياس إشاراتها: أوزان صفرية تجعل كل الخلايا متماثلة تتعلم الشيء نفسه فلا تنكسر التماثلات أبدًا، وأوزان ضخمة تنفجر الإشارات عبر الطبقات، وضئيلة تتلاشى حتى يموت التدرج. تهيئة زافييه (Xavier Initialization) تضبط تباين الأوزان بحسب عدد مداخل الطبقة ومخارجها فتحفظ تباين الإشارة لدوال تنشيط متماثلة كظل الزاوية، وتهيئة هي (He Initialization) تعدلها لدالة ريلو (ReLU) التي تصفّر نصف الإشارة. تهيئة صحيحة تعني إشارات وتدرجات بمقياس معقول في كل طبقة منذ الخطوة الأولى، فيبدأ التدريب حيًا بدل ميت أو منفجر.",
    ],
    explanationEn: [
      "Deep network land is no single valley but a mountain range in millions of dimensions: many local valleys, countless saddle passes, flat plateaus with tiny gradient, sharp narrow valleys generalizing poorly and wide gentle ones generalizing well. Modern research's surprise: local minima in wide networks are usually similar quality, near-global in performance, while most critical points are saddles: zero gradient fooling deterministic algorithms into stopping or crawling painfully near flat passes. The real enemy is slow escape from saddles and plateaus, not a rare poor local valley.",
      "Escape needs symmetry breaking: SGD noise shakes the path finding negative-curvature descent direction, momentum carries velocity across flat plateaus instead of stopping, and Adam adaptation enlarges tiny-gradient direction steps. Deterministic full-batch descent from an exact saddle stays stuck theoretically since gradient is zero, practically crawling painfully. Noisy momentum methods are thus not a cheap compromise but escape tools designed by nature for non-convex land, another argument for their dominance in network training.",
      "Initialization decides the journey's start point and signal scale: zero weights make all neurons symmetric learning the same thing, symmetries never breaking; huge weights explode signals across layers; tiny ones vanish until gradient dies. Xavier initialization sets weight variance by layer input and output counts preserving signal variance for symmetric activations like tanh; He initialization adjusts it for ReLU zeroing half the signal. Correct initialization means reasonable-scale signals and gradients in every layer from step one, training starting alive instead of dead or exploded.",
    ],
    sections: [
      {
        title: {
          ar: "عالق عند سرج وهروب بالضجيج (Stuck at a Saddle, Escaping with Noise)",
          en: "Stuck at a Saddle, Escaping with Noise",
        },
        paragraphs: {
          ar: [
            "دالة سرج g(x,y)=x^2-y^2 أصلها نقطة حرجة: نزول حتمي يبدأ قربها على محور x يزحف نحو الأصل ويتباطأ، وبداية على الأصل تمامًا لا تتحرك أبدًا لأن التدرج صفر. أضف ضجيجًا صغيرًا عشوائيًا كل خطوة فيهتز المسار ويكتشف اتجاه y النازل فيهرب بسرعة متزايدة. قارن مسارين من البداية نفسها ببذرة ثابتة واطبع المواضع والخسارة، لترى أن الضجيج هنا ليس عيبًا يتحمل بل آلية هروب مقصودة.",
            "الزخم يهرب بطريقة أخرى: سرعة متراكمة قبل الهضبة تحمل النموذج عبرها حتى يشتد الميل مجددًا. وآدم يكبّر خطوات اتجاهات تدرجها ضئيل فيعبر مناطق مسطحة أسرع من نزول بسيط. صندوق هروبك إذن: ضجيج دفعات، وزخم، وتكييف، وتهيئة تكسر التماثل من البداية. تدريب عالق عند خسارة ثابتة طويلًا يستدعي فحص هذه الأربعة قبل اتهام البنية أو البيانات.",
          ],
          en: [
            "Saddle function g(x,y)=x^2-y^2 has a critical origin: deterministic descent starting near it on the x-axis crawls toward origin slowing, and starting exactly at origin never moves since gradient is zero. Add small random noise each step and the path shakes, discovers descending y direction, escaping acceleratingly. Compare two paths from the same start with fixed seed printing positions and loss, seeing noise here not a tolerated flaw but a deliberate escape mechanism.",
            "Momentum escapes differently: velocity accumulated before a plateau carries the model across until slope steepens again. Adam enlarges tiny-gradient direction steps crossing flat regions faster than plain descent. Your escape toolbox: batch noise, momentum, adaptation, and symmetry-breaking initialization. Training stuck at constant loss long calls for checking these four before blaming architecture or data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سرج: نزول حتمي عالق مقابل هروب بالضجيج\nimport random\n\ndef f(x, y):\n    return x * x - y * y  # سرج عند الأصل\n\ndef run(noise, steps=40, eta=0.1):\n    random.seed(3)\n    x, y = 0.5, 0.0  # بداية على محور x: لا مركبة y للهروب\n    for _ in range(steps):\n        gx, gy = 2 * x, -2 * y\n        x -= eta * gx + random.uniform(-noise, noise)\n        y -= eta * gy + random.uniform(-noise, noise)\n    return x, y, f(x, y)\n\nfor name, noise in [("deterministic", 0.0), ("with noise", 0.01)]:\n    x, y, value = run(noise)\n    print(f"{name:<14} x={x:+.3f} y={y:+.3f} f={value:+.3f}")',
          explanation: {
            ar: "بداية على محور x بلا مركبة y: الحتمي يزحف نحو السرج ويبقى قربه، والصاخب يهتز فيولد مركبة y تنمو هاربة نحو قيم سالبة كبيرة. قارن الموضعين والقيمتين لتدرك الضجيج آلية هروب لا عيبًا.",
            en: "Start on the x-axis with no y component: deterministic crawls toward the saddle staying near it; noisy shakes generating a y component growing away toward large negative values. Compare positions and values to grasp noise as escape mechanism, not flaw.",
          },
          expectedOutput:
            "deterministic  x=+0.000 y=+0.000 f=+0.000\nwith noise     x=-0.010 y=+3.116 f=-9.712",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خسارة ثابتة طويلًا؟ افحص الهروب (Long Flat Loss? Check Escape)",
            en: "Long Flat Loss? Check Escape",
          },
          body: {
            ar: "قبل تغيير البنية افحص: ضجيج دفعات كافٍ؟ زخم موجود؟ تهيئة كاسرة للتماثل؟ معدل غير ضئيل؟ أغلب علوق التدريب سرج أو هضبة لا عطل بيانات.",
            en: "Before changing architecture check: enough batch noise? Momentum present? Symmetry-breaking initialization? Rate not tiny? Most training stuckness is saddle or plateau, not data fault.",
          },
        },
      },
      {
        title: {
          ar: "التهيئة تحفظ الإشارة (Initialization Preserves Signal)",
          en: "Initialization Preserves Signal",
        },
        paragraphs: {
          ar: [
            "مرّر إشارة عبر طبقات كثيرة بأوزان عشوائية: تباينها يضرب كل طبقة في عامل يعتمد على عدد المداخل وتباين الأوزان. عامل أكبر من واحد انفجار أسي، وأصغر تلاشٍ أسي، ومساوٍ لواحد حفظ إشارة. زافييه يختار تباين وزن يساوي 2 مقسومًا على مجموع المداخل والمخارج تقريبًا، وهي يختار 2 مقسومًا على المداخل لتعويض تصفير ريلو نصف الإشارة. في الكود محاكاة انتشار تباين عبر عشرين طبقة بثلاث تهيئات: ضخمة تنفجر وضئيلة تتلاشى وهي تحفظ.",
            "أوزان صفرية حالة خاصة قاتلة: كل خلايا الطبقة متماثلة تستقبل التدرج نفسه وتتحدث معًا فتبقى نسخًا مكررة لا تتعلم تنوعًا أبدًا. العشوائية في التهيئة ليست كسلًا بل كسر تماثل مقصود، ومقياسها المضبوط بزافييه أو هي هو الفرق بين شبكة تتعلم وشبكة ميتة أو منفجرة من أول خطوة. وثّق تهيئتك في كل وصفة تدريب كما توثق المعدل والجدول.",
          ],
          en: [
            "Pass a signal through many layers with random weights: its variance multiplies each layer by a factor depending on input count and weight variance. Factor above one is exponential explosion, below one vanishing, equal one preservation. Xavier chooses weight variance about 2 over inputs plus outputs; He chooses 2 over inputs compensating ReLU zeroing half the signal. Code simulates variance propagation across twenty layers with three initializations: huge explodes, tiny vanishes, He preserves.",
            "Zero weights are a deadly special case: all layer neurons symmetric receiving identical gradients updating together, remaining duplicates never learning diversity. Randomness in initialization is not laziness but deliberate symmetry breaking, and its Xavier or He tuned scale is the difference between a learning network and a dead or exploded one from step one. Document initialization in every training recipe as you document rate and schedule.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# انتشار تباين الإشارة عبر طبقات بتهيئات مختلفة\nimport random, math\nrandom.seed(9)\n\ndef propagate(weight_scale, layers=20, width=100):\n    signal = [random.gauss(0, 1) for _ in range(width)]\n    for _ in range(layers):\n        new_signal = []\n        for _ in range(width):\n            total = sum(random.gauss(0, weight_scale) * value\n                        for value in signal)\n            new_signal.append(max(0.0, total))  # ريلو تصفّر السالب\n        signal = new_signal\n    mean = sum(signal) / len(signal)\n    variance = sum((v - mean) ** 2 for v in signal) / len(signal)\n    return math.sqrt(variance)\n\nprint("huge init std:  ", round(propagate(0.5), 3))\nprint("tiny init std:  ", round(propagate(0.01), 6))\nprint("he init std:    ", round(propagate(math.sqrt(2 / 100)), 3))',
          explanation: {
            ar: "نمرر إشارة عبر عشرين طبقة ريلو عرضها مئة بثلاثة مقاييس وزن: ضخم ينفجر انحرافه، وضئيل يتلاشى، وهي بجذر 2 على المداخل يحفظ مقياسًا معقولًا. قارن الانحرافات المعيارية الثلاثة حرفيًا.",
            en: "We pass a signal through twenty ReLU layers of width a hundred at three weight scales: huge explodes its deviation, tiny vanishes, He at square root of 2 over inputs preserves reasonable scale. Compare the three standard deviations literally.",
          },
          expectedOutput:
            "huge init std:   36365693294.015\ntiny init std:   0.0\nhe init std:     0.867",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "تشخيص تدريب عالق (Diagnosing Stuck Training)",
          en: "Diagnosing Stuck Training",
        },
        headers: {
          ar: ["العرض", "سبب محتمل", "فحص أول"],
          en: ["Symptom", "Likely cause", "First check"],
        },
        rows: [
          {
            cellsAr: [
              "خسارة ثابتة من البداية",
              "تهيئة ميتة أو معدل ضئيل",
              "مقياس إشارات وتدرجات أول طبقات",
            ],
            cellsEn: [
              "Loss flat from start",
              "Dead initialization or tiny rate",
              "Signal and gradient scale in early layers",
            ],
          },
          {
            cellsAr: [
              "هضبة طويلة ثم هبوط مفاجئ",
              "هروب سرج بعد زحف",
              "ضجيج وزخم كافيان للهروب",
            ],
            cellsEn: [
              "Long plateau then sudden fall",
              "Saddle escape after crawling",
              "Enough noise and momentum to escape",
            ],
          },
          {
            cellsAr: [
              "انفجار NaN مبكر",
              "تهيئة ضخمة أو معدل كبير",
              "مقياس أوزان ومعدل قمة وإحماء",
            ],
            cellsEn: [
              "Early NaN explosion",
              "Huge initialization or large rate",
              "Weight scale, peak rate, warmup",
            ],
          },
          {
            cellsAr: [
              "تحسن تدريب بلا تحقق",
              "قاع حاد فرط تخصيص",
              "تنظيم ودفعات أصغر وإيقاف مبكر",
            ],
            cellsEn: [
              "Training improves, validation not",
              "Sharp valley overfitting",
              "Regularization, smaller batches, early stopping",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "أوزان صفرية تقتل التنوع (Zero Weights Kill Diversity)",
          en: "Zero Weights Kill Diversity",
        },
        body: {
          ar: "خلايا متماثلة تتحدث معًا وتبقى نسخًا مكررة. عشوائية مضبوطة المقياس كسر تماثل إلزامي لا اختيار تجميلي.",
          en: "Symmetric neurons update together remaining duplicates. Scale-tuned randomness is mandatory symmetry breaking, not cosmetic choice.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "دفعة كاملة حتمية تعلق عند سرج (Deterministic Full Batch Sticks at Saddles)",
          en: "Deterministic Full Batch Sticks at Saddles",
        },
        body: {
          ar: "تدرج صفر عند سرج يوقف نزولًا حتميًا أو يزحفه. ضجيج دفعات وزخم أداتا هروب لا حلان وسط رخيصان.",
          en: "Zero gradient at a saddle stops or crawls deterministic descent. Batch noise and momentum are escape tools, not cheap compromises.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "قاع محلي ليس المتهم الأول (Local Valley Is Not Prime Suspect)",
          en: "Local Valley Is Not Prime Suspect",
        },
        body: {
          ar: "في شبكات واسعة قيعان كثيرة جيدة الأداء؛ العلوق غالبًا سرج أو هضبة أو تهيئة. شخّص بالترتيب قبل إعادة تصميم البنية.",
          en: "In wide networks many valleys perform well; stuckness is usually saddle, plateau, or initialization. Diagnose in order before redesigning architecture.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "هروب بزخم (Escape with Momentum)",
          en: "Escape with Momentum",
        },
        prompt: {
          ar: "على دالة السرج من بداية (0.5, 0.01) قارن نزولًا بسيطًا بزخم 0.9 أربعين خطوة واطبع الموضع والقيمة لكل منهما.",
          en: "On the saddle function from start (0.5, 0.01) compare plain descent against momentum 0.9 for forty steps, printing position and value for each.",
        },
        hint: {
          ar: "سرعتان منفصلتان لكل محور بمعامل الزخم نفسه.",
          en: "Separate velocities per axis with the same momentum coefficient.",
        },
        solution: {
          language: "python",
          code: 'def f(x, y):\n    return x * x - y * y\n\ndef run(mu, steps=40, eta=0.05):\n    x, y, vx, vy = 0.5, 0.01, 0.0, 0.0\n    for _ in range(steps):\n        vx, vy = mu * vx - eta * 2 * x, mu * vy - eta * (-2 * y)\n        x, y = x + vx, y + vy\n    return x, y, f(x, y)\n\nfor name, mu in [("plain", 0.0), ("momentum", 0.9)]:\n    x, y, value = run(mu)\n    print(f"{name:<10} x={x:+.3f} y={y:+.3f} f={value:+.3f}")',
          explanation: {
            ar: "مركبة y صغيرة تنمو هاربة، والزخم يسرّع نموها بتراكم سرعة اتجاه النزول فيعبر منطقة السرج أسرع من البسيط.",
            en: "A small y component grows escaping, and momentum accelerates its growth accumulating descent velocity, crossing the saddle region faster than plain.",
          },
        },
      },
      {
        title: {
          ar: "مقياس زافييه وهي (Xavier and He Scales)",
          en: "Xavier and He Scales",
        },
        prompt: {
          ar: "طبقة مداخلها 256 ومخارجها 128: احسب انحراف وزن زافييه وهي واطبعهما وقارن أيهما أكبر ولماذا.",
          en: "A layer with 256 inputs and 128 outputs: compute Xavier and He weight standard deviations, print both, compare which is larger and why.",
        },
        hint: {
          ar: "زافييه جذر 2 على مجموع الطرفين، وهي جذر 2 على المداخل.",
          en: "Xavier is root of 2 over sum; He is root of 2 over inputs.",
        },
        solution: {
          language: "python",
          code: 'import math\n\nfan_in, fan_out = 256, 128\nxavier = math.sqrt(2 / (fan_in + fan_out))\nhe = math.sqrt(2 / fan_in)\nprint(f"xavier std={xavier:.4f}")\nprint(f"he std={he:.4f}")',
          explanation: {
            ar: "هي أكبر لأنها تعوض تصفير ريلو نصف الإشارة فترفع تباين الوزن، بينما زافييه يوازن مداخل ومخارج لتنشيط متماثل.",
            en: "He is larger compensating ReLU zeroing half the signal by raising weight variance, while Xavier balances inputs and outputs for symmetric activation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أرض عميقة غير محدبة: سروج وهضاب أخطر عمليًا من قيعان محلية رديئة.",
      "ضجيج وزخم وتكييف أدوات هروب من سروج لا حلول وسط رخيصة.",
      "تهيئة زافييه وهي تحفظان مقياس الإشارة والتدرج عبر الطبقات.",
      "أوزان صفرية تقتل تنوع الخلايا؛ عشوائية مضبوطة كسر تماثل إلزامي.",
    ],
    takeawaysEn: [
      "Deep land is non-convex: saddles and plateaus practically worse than poor local valleys.",
      "Noise, momentum, and adaptation are saddle-escape tools, not cheap compromises.",
      "Xavier and He initialization preserve signal and gradient scale across layers.",
      "Zero weights kill neuron diversity; tuned randomness is mandatory symmetry breaking.",
    ],
    glossary: [
      {
        term: "Non-Convex Landscape",
        termAr: "السطح غير المحدب",
        definition: {
          ar: "أرض قيعان وسروج وهضاب متعددة بلا ضمان حل عالمي.",
          en: "Land of many valleys, saddles, and plateaus without global guarantee.",
        },
      },
      {
        term: "Plateau",
        termAr: "الهضبة",
        definition: {
          ar: "منطقة مسطحة تدرجها ضئيل يبطئ النزول بشدة.",
          en: "Flat region with tiny gradient severely slowing descent.",
        },
      },
      {
        term: "Initialization",
        termAr: "التهيئة",
        definition: {
          ar: "اختيار أوزان البداية ومقياسها قبل أول خطوة تدريب.",
          en: "Choosing starting weights and their scale before the first training step.",
        },
      },
      {
        term: "Xavier Initialization",
        termAr: "تهيئة زافييه",
        definition: {
          ar: "ضبط تباين الوزن بمداخل ومخارج الطبقة لحفظ إشارة تنشيط متماثل.",
          en: "Setting weight variance by layer inputs and outputs preserving symmetric-activation signal.",
        },
      },
      {
        term: "He Initialization",
        termAr: "تهيئة هي",
        definition: {
          ar: "ضبط تباين الوزن بمداخل الطبقة تعويضًا لتصفير ريلو نصف الإشارة.",
          en: "Setting weight variance by layer inputs compensating ReLU zeroing half the signal.",
        },
      },
    ],
    code: '# سرج وهروب بالضجيج مبسطًا\nimport random\nrandom.seed(3)\n\ndef f(x, y):\n    return x * x - y * y\n\nx, y = 0.5, 0.0\nfor step in range(41):\n    if step % 10 == 0:\n        print(f"step={step:<3} x={x:+.3f} y={y:+.3f} f={f(x, y):+.3f}")\n    x -= 0.1 * 2 * x + random.uniform(-0.01, 0.01)\n    y -= 0.1 * (-2 * y) + random.uniform(-0.01, 0.01)',
    quiz: [
      {
        questionAr: "في شبكات واسعة، العدو العملي الأكبر غالبًا:",
        questionEn: "In wide networks, the biggest practical enemy is usually:",
        optionsAr: [
          "سروج وهضاب تبطئ الهروب",
          "قيعان محلية رديئة في كل مكان في كل مسألة وكل بيانات متاحة",
          "بيانات تدريب كثيرة جدًا",
          "معاملات قليلة أكثر من اللازم",
        ],
        optionsEn: [
          "Saddles and plateaus slowing escape",
          "Poor local valleys everywhere in every problem and all available data",
          "Far too much training data",
          "Far too few parameters",
        ],
        answer: 0,
        explanationAr:
          "قيعان كثيرة جيدة الأداء، بينما نقاط حرجة أغلبها سروج تخدع النزول الحتمي.",
        explanationEn:
          "Many valleys perform well, while most critical points are saddles fooling deterministic descent.",
      },
      {
        questionAr: "ضجيج SGD يساعد عند سرج لأنه:",
        questionEn: "SGD noise helps at a saddle because it:",
        optionsAr: [
          "يلغي دالة الخسارة مؤقتًا",
          "يكسر التماثل فيجد اتجاه نزول سالب الانحناء",
          "يجعل التدرج صفرًا دائمًا",
          "يوقف تحديث الأوزان نهائيًا بصورة مطلقة لا تقبل أي تقييد",
        ],
        optionsEn: [
          "Temporarily cancels the loss function",
          "Breaks symmetry finding negative-curvature descent",
          "Makes gradient always zero",
          "Stops weight updates permanently in an absolute way allowing no qualification",
        ],
        answer: 1,
        explanationAr:
          "هز عشوائي يولد مركبة في اتجاه الهروب فتنمو مبتعدة عن الممر المسطح.",
        explanationEn:
          "Random shaking generates an escape-direction component growing away from the flat pass.",
      },
      {
        questionAr: "تهيئة هي تعوض في دالة ريلو:",
        questionEn: "He initialization compensates in ReLU for:",
        optionsAr: [
          "مضاعفة الإشارة كل طبقة",
          "حذف بيانات التدريب كلها",
          "تصفير نصف الإشارة السالبة",
          "زيادة عدد الطبقات تلقائيًا",
        ],
        optionsEn: [
          "Doubling signal every layer",
          "Deleting all training data",
          "Zeroing the negative half of signal",
          "Automatically increasing layer count",
        ],
        answer: 2,
        explanationAr:
          "ريلو تقتل النصف السالب فترفع هي تباين الوزن لحفظ مقياس الإشارة المارة.",
        explanationEn:
          "ReLU kills the negative half, so He raises weight variance preserving passing signal scale.",
      },
      {
        questionAr: "أوزان بداية صفرية خطرة لأن الخلايا:",
        questionEn: "Zero starting weights are dangerous because neurons:",
        optionsAr: [
          "تتعلم بسرعة مفرطة خطرة",
          "تنفجر أرقامها فورًا دائمًا دون أي استثناء يذكر أبدًا",
          "تستهلك ذاكرة أكبر بكثير",
          "تبقى متماثلة نسخًا مكررة بلا تنوع",
        ],
        optionsEn: [
          "Learn at dangerously excessive speed",
          "Always explode numerically immediately without any exception ever",
          "Consume far more memory",
          "Stay symmetric duplicates without diversity",
        ],
        answer: 3,
        explanationAr:
          "تماثل كامل يعني تدرجات وتحديثات متماثلة فلا يتعلم أي تنوع أبدًا.",
        explanationEn:
          "Perfect symmetry means identical gradients and updates, so no diversity is ever learned.",
      },
    ],
  },
];
