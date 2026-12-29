import type { CourseLesson } from "@/data/course-types";

export const awsUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "containers-ecs-eks-ecr",
    titleAr:
      "حاويات على AWS: ECS وEKS وFargate وسجل ECR (Containers: ECS, EKS, Fargate & ECR)",
    titleEn: "Containers on AWS: ECS, EKS, Fargate, and ECR",
    summaryAr:
      "تشغيل حاويات Docker بإنتاجية: سجل صور ECR بفحص ثغرات، وخدمة ECS بمهام وتعريفات مهمة (Task Definitions)، وFargate بلا خوادم تديرها مقابل EC2 بتحكم، وKubernetes مُدار EKS لفرق تحتاج منظومته، واكتشاف خدمة وموازنة وتوسع، وأمان دور مهمة وصور موقعة، حتى تختار منصة حاويات بوعي تعقيد وفريق.",
    summaryEn:
      "Running Docker containers in production: ECR image registry with vulnerability scanning, ECS services with task definitions, serverless Fargate vs controlled EC2 capacity, managed Kubernetes EKS for teams needing its ecosystem, service discovery, load balancing, scaling, and task-role/image security—choosing a container platform aware of complexity and team.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html",
    prerequisitesAr: [
      "أساسيات Docker وصور وحاويات.",
      "إتمام دروس EC2 وموازنة وتوسع.",
    ],
    prerequisitesEn: [
      "Docker, image, and container basics.",
      "Completed EC2 and load balancing/scaling lessons.",
    ],
    objectivesAr: [
      "التمييز بين ECS وEKS وFargate وEC2 كقدرة تشغيل.",
      "تعريف مهمة وخدمة ECS بموارد ودور وفحص صحة.",
      "نشر صورة آمنة عبر ECR بفحص ثغرات ووسوم ثابتة.",
      "توسع خدمة حاويات واكتشاف خدمة وموازنة حمل.",
      "تأمين دور مهمة وأسرار وصورة بأقل صلاحية.",
    ],
    objectivesEn: [
      "Distinguish ECS vs EKS vs Fargate vs EC2 capacity.",
      "Define ECS task/service with resources, role, health check.",
      "Publish a secure image via ECR with scanning and immutable tags.",
      "Scale a container service with discovery and load balancing.",
      "Secure task role, secrets, and image with least privilege.",
    ],
    explanationAr: [
      "حاوية (Container) حزمة تطبيق وتبعياته تعمل متماثلة من لابتوب لإنتاج. AWS تشغلها بمنصتين: ECS خدمة تنسيق أصلية بسيطة بمهام وخدمات، وEKS Kubernetes مُدار لمنظومة وأدوات ومهارات Kubernetes. اختيار منصة يتبع فريقك وحاجتك، لا موضة؛ ECS يكفي معظم تطبيقات AWS وEKS يبرر تعقيده بمنظومة أو قابلية نقل.",
      "قدرة تشغيل طبقة أخرى: Fargate بلا خوادم تديرها، تحدد معالجا وذاكرة مهمة وتدفع لاستخدامها وتتوسع بلا أسطول، مقابل EC2 خوادم تديرها بتحكم وكلفة أدق لأحمال ثابتة ومتطلبات خاصة. مهمة (Task) نسخة حاويات تعمل، وتعريف مهمة (Task Definition) وصفتها بصورة وموارد ودور وبيئة، وخدمة (Service) تحافظ على عدد مهام مرغوب خلف موازن وتستبدل العاطل.",
      "ECR سجل صور خاص بفحص ثغرات (Vulnerability Scanning) ووسوم ثابتة (Immutable Tags) تمنع استبدال صورة منشورة بصمت، وسياسات دورة حياة تنظف قديما. صورة إنتاج بوسم بصمة محتوى (Digest) لا latest المتحرك، فتعرف بالضبط ما يعمل وتعيد نشره بثقة.",
      "أمان حاوية طبقات: دور مهمة (Task Role) بأقل صلاحية لتطبيق، ودور تنفيذ (Execution Role) لسحب صورة وأسرار، وأسرار من Secrets Manager تحقن لا تخبز بصورة، وصورة أساسية صغيرة محدثة بمستخدم غير جذري، وشبكة خاصة خلف موازن. حاوية مخترقة بصلاحية ضيقة ضرر محدود لا حساب كامل.",
    ],
    explanationEn: [
      "A container packages an app and dependencies running identically from laptop to production. AWS runs them on two platforms: ECS, a simple native orchestrator with tasks/services, and EKS, managed Kubernetes for its ecosystem, tools, and skills. Platform choice follows team and need, not fashion; ECS suffices for most AWS apps, EKS justifies complexity via ecosystem or portability.",
      "Capacity is another layer: Fargate is serverless—you set task CPU/memory, pay for use, scale without a fleet—versus EC2 servers you manage with control and finer cost for steady loads and special needs. A task is a running container set; a task definition is its recipe of image, resources, role, environment; a service maintains desired task count behind a balancer, replacing failures.",
      "ECR is a private image registry with vulnerability scanning, immutable tags preventing silent replacement of a published image, and lifecycle policies cleaning old ones. Production images use content digest, not moving latest, so you know exactly what runs and can redeploy it confidently.",
      "Container security is layered: task role with least privilege for the app, execution role for pulling image/secrets, secrets injected from Secrets Manager not baked into image, small updated base image with non-root user, private networking behind a balancer. A compromised container with narrow rights is limited damage, not the whole account.",
    ],
    sections: [
      {
        title: {
          ar: "خدمة ECS على Fargate خلف موازن (ECS Fargate Service)",
          en: "ECS Fargate service behind a balancer",
        },
        paragraphs: {
          ar: [
            "وصفة: صورة ECR مفحوصة، تعريف مهمة بمعالج وذاكرة ودور ضيق وفحص صحة، خدمة بعدد مهام عبر منطقتين خلف ALB، وتوسع بمعالج وطلبات. لا خوادم تحدثها ولا أسطول توازنه، وفريق صغير يشغل إنتاجا بثقة.",
            "نشر تدريجي بمهام جديدة وفحص صحة قبل إيقاف قديمة يمنع توقف نشر.",
          ],
          en: [
            "Recipe: scanned ECR image, task definition with CPU/memory, narrow role, health check, service with tasks across two AZs behind ALB, scaling by CPU/requests. No servers to patch or fleet to balance; a small team runs production confidently.",
            "Rolling deployment with new tasks health-checked before old stop prevents deployment downtime.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws ecs describe-services --cluster sanad-prod --services web \\\n  --query "services[].{Name:serviceName,Desired:desiredCount,Running:runningCount,Status:status}"',
          explanation: {
            ar: "عرض خدمة ECS ومهامها المرغوبة والعاملة.",
            en: "Show ECS service desired/running tasks.",
          },
          expectedOutput: "web Desired 4 Running 4 ACTIVE",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: Fargate افتراضي لفرق صغيرة",
            en: "Tip: Fargate default for small teams",
          },
          body: {
            ar: "بلا خوادم تديرها تركز على تطبيق؛ EC2 حين تبرر كلفة أو متطلب خاص.",
            en: "No servers to manage focuses you on the app; EC2 when cost or special needs justify.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي منصة وقدرة حاويات؟ (Decision Guide)",
            en: "Decision: which container platform and capacity?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "ECS + Fargate",
                "تطبيق AWS وفريق صغير بلا خوادم",
                "تحكم عقد أقل وكلفة استخدام",
              ],
              cellsEn: [
                "ECS + Fargate",
                "AWS app, small team, no servers",
                "Less node control, usage cost",
              ],
            },
            {
              cellsAr: [
                "ECS + EC2",
                "حمل ثابت ومتطلبات عقد خاصة",
                "إدارة أسطول وتحديث عقد",
              ],
              cellsEn: [
                "ECS + EC2",
                "Steady load, special node needs",
                "Fleet and node patch management",
              ],
            },
            {
              cellsAr: [
                "EKS + Fargate",
                "منظومة Kubernetes بلا عقد تديرها",
                "تعقيد Kubernetes نفسه باق",
              ],
              cellsEn: [
                "EKS + Fargate",
                "Kubernetes ecosystem without managing nodes",
                "Kubernetes complexity itself remains",
              ],
            },
            {
              cellsAr: [
                "EKS + EC2 عقد",
                "تحكم كامل ومنظومة واسعة",
                "أعلى عبء تشغيلي وترقيات",
              ],
              cellsEn: [
                "EKS + EC2 nodes",
                "Full control, wide ecosystem",
                "Highest operational/upgrade burden",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "صورة آمنة من بناء لنشر (Secure Image Pipeline)",
          en: "Secure image from build to deploy",
        },
        paragraphs: {
          ar: [
            "خط بناء يبني صورة صغيرة بمستخدم غير جذري، يفحص ثغرات ويرفض حرجة، يوسم ببصمة ويدفع ECR بوسم ثابت، وينشر تعريف مهمة بتلك البصمة. سر داخل صورة يبقى في طبقاتها للأبد؛ أسرار تحقن عند تشغيل من مدير أسرار.",
            "حدث صورة أساسية دوريا؛ ثغرات مكتبات نظام لا تصلح نفسها بصمت.",
          ],
          en: [
            "A build pipeline builds a small non-root image, scans vulnerabilities rejecting critical ones, tags by digest, pushes to ECR with immutable tag, deploys a task definition with that digest. A secret inside an image stays in its layers forever; secrets inject at runtime from a secrets manager.",
            "Update the base image periodically; OS library vulnerabilities do not fix themselves silently.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws ecr describe-image-scan-findings --repository-name sanad-web \\\n  --image-id imageTag=v1.4.2 \\\n  --query "imageScanFindings.findingSeverityCounts"',
          explanation: {
            ar: "عرض نتائج فحص ثغرات صورة منشورة.",
            en: "Show vulnerability scan findings for a published image.",
          },
          expectedOutput: "CRITICAL 0 HIGH 1",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا أسرار مخبوزة بصورة",
            en: "Security: no secrets baked into images",
          },
          body: {
            ar: "طبقات صورة قابلة استخراج؛ سر فيها سر منشور لكل من يصل السجل.",
            en: "Image layers are extractable; a secret inside is published to anyone reaching the registry.",
          },
        },
      },
      {
        title: {
          ar: "متى EKS ومتى ECS؟ (ECS vs EKS Decision)",
          en: "When EKS, when ECS?",
        },
        paragraphs: {
          ar: [
            "فريق بلا خبرة Kubernetes وتطبيق AWS صرف: ECS أبسط وأرخص تشغيلا. فريق بمهارات وأدوات Kubernetes وخدمات كثيرة ومتطلبات نقل بين سحابات: EKS يبرر تعقيد عقد وعناصر تحكم وترقيات. القرار تنظيمي وتقني معا؛ منصة لا يفهمها فريقك عبء لا ميزة.",
            "ابدأ بسيطا وقس؛ هجرة لاحقة ممكنة، وتعقيد مبكر بلا حاجة دين تشغيلي.",
          ],
          en: [
            "A team without Kubernetes experience and a pure AWS app: ECS is simpler and cheaper to operate. A team with Kubernetes skills/tools, many services, and cross-cloud portability needs: EKS justifies node/control-plane/upgrade complexity. The decision is organizational and technical together; a platform your team does not understand is burden, not advantage.",
            "Start simple and measure; later migration is possible, early needless complexity is operational debt.",
          ],
        },
        code: {
          language: "bash",
          snippet: 'aws eks list-clusters --query "clusters"',
          explanation: {
            ar: "سرد عناقيد EKS إن وجدت في الحساب.",
            en: "List EKS clusters if any in the account.",
          },
          expectedOutput: "[]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Kubernetes ليس هدفا بذاته",
            en: "Note: Kubernetes is not a goal itself",
          },
          body: {
            ar: "الهدف تطبيق موثوق يفهمه فريقك؛ المنصة وسيلة لا إنجاز يعرض.",
            en: "The goal is a reliable app your team understands; platform is a means, not a trophy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Kubernetes لأنه رائج بلا حاجة فريق",
          en: "Mistake: Kubernetes because trendy, no team need",
        },
        body: {
          ar: "تعقيد تشغيلي يستهلك فريقا صغيرا؛ ECS بسيط يكفي معظم تطبيقات AWS.",
          en: "Operational complexity consumes a small team; simple ECS suffices for most AWS apps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صورة latest متحركة في إنتاج",
          en: "Mistake: moving latest image in production",
        },
        body: {
          ar: "لا تعرف ما يعمل ولا تعيد نشره بثقة؛ بصمة محتوى ووسم ثابت.",
          en: "You do not know what runs nor redeploy confidently; digest and immutable tag.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار مخبوزة داخل صورة",
          en: "Mistake: secrets baked into image",
        },
        body: {
          ar: "طبقات قابلة استخراج وسر يعيش للأبد؛ حقن عند تشغيل من مدير أسرار.",
          en: "Layers are extractable and the secret lives forever; inject at runtime from secrets manager.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر منصة لثلاثة فرق (Exercise: choose platforms)",
          en: "Exercise: choose platforms for three teams",
        },
        prompt: {
          ar: "فريق صغير تطبيق ويب، وشركة بمهارات Kubernetes وخدمات كثيرة، وحمل ثابت ضخم بمتطلبات عقد: اختر لكل منصة وقدرة وبرر.",
          en: "Small web team, company with Kubernetes skills and many services, huge steady load with node needs: choose platform/capacity for each and justify.",
        },
        requirements: {
          ar: ["قرار بفريق وحمل لا موضة.", "عبء تشغيلي مذكور لكل اختيار."],
          en: [
            "Decision by team/load, not fashion.",
            "Operational burden named per choice.",
          ],
        },
        hint: {
          ar: "المنصة التي يفهمها فريقك تتفوق على الأقوى نظريا.",
          en: "The platform your team understands beats the theoretically strongest.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nSmall web team -> ECS+Fargate (no servers, simple)\nK8s-skilled many services -> EKS (ecosystem/portability justify complexity)\nHuge steady + node needs -> ECS/EKS on EC2 capacity with reserved savings\nEOF",
          explanation: {
            ar: "اختيارات منصة مبررة بفريق وحمل.",
            en: "Platform choices justified by team and load.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خط صورة آمن (Exercise: secure image pipeline)",
          en: "Exercise: secure image pipeline",
        },
        prompt: {
          ar: "صمم خط بناء ونشر صورة: أساسية صغيرة، فحص، وسم ثابت، أسرار حقن، نشر تدريجي وتراجع.",
          en: "Design image build/deploy pipeline: small base, scan, immutable tag, secret injection, rolling deploy and rollback.",
        },
        requirements: {
          ar: ["رفض ثغرات حرجة قبل نشر.", "تراجع لبصمة سابقة معروف."],
          en: [
            "Reject critical vulnerabilities before deploy.",
            "Rollback to known previous digest.",
          ],
        },
        hint: {
          ar: "ما يعمل معروف بالبصمة وقابل تراجع فورا.",
          en: "What runs is known by digest and instantly rollback-able.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nBuild small non-root image -> scan, fail on CRITICAL -> push ECR immutable digest tag\nDeploy ECS task def with digest, rolling + health checks; secrets via Secrets Manager\nRollback: redeploy previous task definition revision\nEOF",
          explanation: {
            ar: "خط صورة آمن بفحص وبصمة وتراجع.",
            en: "Secure image pipeline with scan, digest, rollback.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ECS بساطة AWS وEKS منظومة Kubernetes بتعقيدها.",
      "Fargate بلا خوادم وEC2 تحكم وكلفة أدق لحمل ثابت.",
      "صورة إنتاج ببصمة وفحص ثغرات ووسم ثابت.",
      "دور مهمة ضيق وأسرار محقنة لا مخبوزة.",
      "منصة يفهمها فريقك تتفوق على رائجة لا يفهمها.",
    ],
    takeawaysEn: [
      "ECS is AWS simplicity; EKS is Kubernetes ecosystem with its complexity.",
      "Fargate is serverless; EC2 is control and finer cost for steady load.",
      "Production image by digest, scanned, immutable tag.",
      "Narrow task role; secrets injected, never baked.",
      "A platform your team understands beats a trendy one it does not.",
    ],
    glossary: [
      {
        term: "تعريف مهمة (Task Definition)",
        definition: {
          ar: "وصفة حاويات بصورة وموارد ودور وبيئة في ECS.",
          en: "Recipe of containers with image, resources, role, environment in ECS.",
        },
      },
      {
        term: "خدمة ECS (Service)",
        definition: {
          ar: "تحافظ على عدد مهام مرغوب وتستبدل عاطلا خلف موازن.",
          en: "Maintains desired task count, replacing failures behind a balancer.",
        },
      },
      {
        term: "Fargate",
        definition: {
          ar: "قدرة حاويات بلا خوادم تدفع لموارد مهمة مستخدمة.",
          en: "Serverless container capacity paying for used task resources.",
        },
      },
      {
        term: "سجل صور (ECR)",
        definition: {
          ar: "مستودع صور خاص بفحص ثغرات ووسوم ثابتة.",
          en: "Private image registry with scanning and immutable tags.",
        },
      },
      {
        term: "بصمة صورة (Digest)",
        definition: {
          ar: "معرف محتوى ثابت لصورة لا يتغير كوسم متحرك.",
          en: "Fixed content identifier for an image, unlike a moving tag.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: ECS service and ECR scan\naws ecs describe-services --cluster sanad-prod --services web\naws ecr describe-repositories --query "repositories[].repositoryName"',
    quiz: [
      {
        questionAr:
          "فريق صغير بلا خبرة Kubernetes ينشر تطبيق ويب على AWS. منصة بداية؟",
        questionEn:
          "Small team without Kubernetes experience deploying a web app on AWS. Starting platform?",
        optionsAr: [
          "EKS بعقد مدارة ذاتيا معقدة",
          "خوادم عارية يدوية",
          "حاويات على لابتوب مدير",
          "ECS على Fargate لبساطة وبلا خوادم تديرها",
        ],
        optionsEn: [
          "EKS with complex self-managed nodes",
          "Manual bare servers",
          "Containers on a manager's laptop",
          "ECS on Fargate for simplicity and no servers to manage",
        ],
        answer: 3,
        explanationAr: "بساطة منصة يفهمها فريق تتفوق على تعقيد رائج.",
        explanationEn: "Simplicity a team understands beats trendy complexity.",
      },
      {
        questionAr:
          "صورة إنتاج موسومة latest تغيرت بصمت فاختلف سلوك نشرين. إصلاح؟",
        questionEn:
          "Production image tagged latest silently changed, two deploys behaved differently. Fix?",
        optionsAr: [
          "وسم ثابت وبصمة محتوى محددة في تعريف مهمة",
          "إعادة تشغيل أكثر",
          "صورة أكبر",
          "حذف سجل صور",
        ],
        optionsEn: [
          "Immutable tag and specific content digest in task definition",
          "Restart more",
          "Bigger image",
          "Delete image registry",
        ],
        answer: 0,
        explanationAr: "بصمة ثابتة تجعل ما يعمل معروفا وقابل إعادة نشر.",
        explanationEn: "Fixed digest makes what runs known and redeployable.",
      },
      {
        questionAr: "سر قاعدة داخل طبقات صورة دفعها فريق لسجل. الحكم؟",
        questionEn:
          "Database secret inside image layers pushed to registry. Verdict?",
        optionsAr: [
          "آمن لأن صورة مضغوطة",
          "مكشوف لكل واصل سجل؛ دوّر السر واحقنه عند تشغيل من مدير أسرار",
          "آمن إن وسم latest",
          "يحذف تلقائيا عند تشغيل",
        ],
        optionsEn: [
          "Safe because image is compressed",
          "Exposed to every registry reader; rotate it and inject at runtime from secrets manager",
          "Safe if tagged latest",
          "Auto-deletes at runtime",
        ],
        answer: 1,
        explanationAr: "طبقات صورة قابلة استخراج؛ سر مخبوز سر منشور.",
        explanationEn:
          "Image layers are extractable; a baked secret is a published secret.",
      },
      {
        questionAr:
          "حمل حاويات ثابت ضخم بمتطلبات عقد خاصة وكلفة محسوبة بدقة. قدرة مرجحة؟",
        questionEn:
          "Huge steady container load with special node needs and precisely calculated cost. Likely capacity?",
        optionsAr: [
          "Lambda بلا حاويات",
          "Fargate دائما مهما كانت كلفة",
          "EC2 بقدرة محجوزة وتحكم عقد كامل",
          "لا تشغيل",
        ],
        optionsEn: [
          "Lambda without containers",
          "Fargate always regardless of cost",
          "EC2 with reserved capacity and full node control",
          "No running",
        ],
        answer: 2,
        explanationAr: "حمل ثابت ومتطلب خاص يبرران إدارة عقد EC2.",
        explanationEn:
          "Steady load and special needs justify managing EC2 nodes.",
      },
    ],
  },
  {
    slug: "infrastructure-as-code-cloudformation-cdk",
    titleAr:
      "البنية التحتية ككود: CloudFormation وCDK وSSM (Infrastructure as Code)",
    titleEn: "Infrastructure as code: CloudFormation, CDK, and Systems Manager",
    summaryAr:
      "بنية قابلة تكرار وتدقيق كشيفرة: قوالب CloudFormation بحالات (Stacks) ومجموعات تغيير (Change Sets) وانحراف (Drift)، وCDK بلغات برمجة تولد قوالب، وTerraform كبديل متعدد سحابات، وإدارة تهيئة وعمليات SSM بوصول آمن وتصحيح وجرد، حتى تبني بيئات متماثلة بمراجعة شيفرة لا نقرات ذاكرة.",
    summaryEn:
      "Repeatable auditable infrastructure as code: CloudFormation templates with stacks, change sets, and drift detection; CDK in programming languages generating templates; Terraform as multi-cloud alternative; and SSM configuration/operations with secure access, patching, and inventory—building identical environments by code review, not remembered clicks.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html",
    prerequisitesAr: [
      "إتمام دروس VPC وIAM وEC2.",
      "أساسيات Git ومراجعة شيفرة وYAML أو لغة برمجة.",
    ],
    prerequisitesEn: [
      "Completed VPC, IAM, EC2 lessons.",
      "Git, code review, and YAML or a programming language basics.",
    ],
    objectivesAr: [
      "شرح بنية ككود وفوائد تكرار وتدقيق ومراجعة.",
      "كتابة قالب CloudFormation بموارد ومعلمات ومخرجات.",
      "استخدام مجموعات تغيير وانحراف قبل تعديل إنتاج.",
      "التمييز بين CloudFormation وCDK وTerraform.",
      "إدارة خوادم وتهيئة بـSSM وصولا وتصحيحا وجردا.",
    ],
    objectivesEn: [
      "Explain IaC benefits: repeatability, audit, review.",
      "Write a CloudFormation template with resources, parameters, outputs.",
      "Use change sets and drift detection before production change.",
      "Distinguish CloudFormation vs CDK vs Terraform.",
      "Manage servers/config with SSM access, patching, inventory.",
    ],
    explanationAr: [
      "بنية ككود (Infrastructure as Code) تعريف موارد سحابية بملفات في Git تراجع وتختبر وتنشر بأتمتة، بدل نقرات وحدة تحكم لا تتكرر ولا تُدقق. بيئة تطوير وإنتاج من قالب واحد بمعلمات مختلفة، وكارثة تسترد بإعادة نشر قالب، وتغيير يراجع كشيفرة تطبيق بسجل من ولماذا.",
      "CloudFormation خدمة AWS الأصلية: قالب YAML/JSON بموارد ومعلمات ومخرجات، ينشر كحالة (Stack) وحدة إدارة تحدث وتحذف معا بترتيب تبعيات تلقائي وتراجع عند فشل. مجموعة تغيير (Change Set) تعاين ما سيتغير قبل تنفيذ، وكشف انحراف (Drift Detection) يفضح تعديلا يدويا خارج قالب كسر تماثل بيئات.",
      "CDK إطار يتيح تعريف بنية بلغات برمجة كـTypeScript وPython بمكونات عالية المستوى (Constructs) تولد قوالب CloudFormation عند تركيب (Synthesize). قوة لغة كاملة وحلقات وشروط واختبارات، مقابل تعقيد برمجي يحتاج انضباطا. Terraform أداة HashiCorp متعددة سحابات بحالة خارجية ومنظومة واسعة، تختارها فرق متعددة مزودين أو خبرة قائمة.",
      "Systems Manager (SSM) عمليات أسطول: وصول صدفة آمن Session Manager بلا منافذ، وإدارة تصحيحات (Patch Manager) بجدولة ونوافذ صيانة، وجرد برمجيات (Inventory)، وتشغيل أوامر (Run Command) على أسطول، ومخزن معلمات (Parameter Store) لتهيئة وأسرار خفيفة. عمليات موحدة مراقبة بدل دخول كل خادم يدويا.",
    ],
    explanationEn: [
      "Infrastructure as code defines cloud resources in Git files reviewed, tested, and deployed by automation, instead of console clicks that neither repeat nor audit. Dev and production from one template with different parameters, disaster recovered by redeploying a template, change reviewed like app code with who/why history.",
      "CloudFormation is AWS's native service: a YAML/JSON template of resources, parameters, outputs, deployed as a stack—a management unit updated/deleted together with automatic dependency order and rollback on failure. A change set previews what will change before execution; drift detection exposes manual out-of-template edits breaking environment parity.",
      "CDK lets you define infrastructure in programming languages like TypeScript/Python with high-level constructs synthesizing CloudFormation templates. Full language power, loops, conditions, tests, versus programming complexity needing discipline. Terraform is HashiCorp's multi-cloud tool with external state and a wide ecosystem, chosen by multi-provider teams or existing expertise.",
      "Systems Manager is fleet operations: Session Manager secure shell without ports, Patch Manager with schedules/maintenance windows, software inventory, Run Command across a fleet, and Parameter Store for config/light secrets. Unified monitored operations instead of manually entering every server.",
    ],
    sections: [
      {
        title: {
          ar: "قالب شبكة وتطبيق قابل تكرار (Repeatable Template)",
          en: "Repeatable network/app template",
        },
        paragraphs: {
          ar: [
            "قالب واحد يبني VPC وشبكات وموازنا وأسطولا بمعلمات بيئة وحجم، فينشأ تطوير وإنتاج متماثلين بنيويا مختلفين حجما فقط. مخرجات قالب تغذي خطوات لاحقة بعناوين موازن ومعرفات شبكة دون نسخ يدوي يخطئ.",
            "اختبر قالبا في حساب تجريب وافحصه بأدوات تحقق أمني قبل إنتاج؛ قالب خاطئ ينشر خطأه بسرعة أتمتة.",
          ],
          en: [
            "One template builds VPC, subnets, balancer, and fleet with environment/size parameters, creating structurally identical dev/production differing only in size. Template outputs feed later steps with balancer addresses and network IDs without error-prone manual copying.",
            "Test a template in a sandbox and scan it with security validators before production; a wrong template deploys its error at automation speed.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "AWSTemplateFormatVersion: '2010-09-09'\nParameters:\n  Env:\n    Type: String\n    AllowedValues: [dev, prod]\nResources:\n  Bucket:\n    Type: AWS::S3::Bucket\n    Properties:\n      BucketName: !Sub 'sanad-${Env}-reports-${AWS::AccountId}'\n      VersioningConfiguration:\n        Status: Enabled\n      PublicAccessBlockConfiguration:\n        BlockPublicAcls: true\n        BlockPublicPolicy: true\n        IgnorePublicAcls: true\n        RestrictPublicBuckets: true\nOutputs:\n  BucketName:\n    Value: !Ref Bucket",
          explanation: {
            ar: "قالب حاوية آمنة بمعلمة بيئة ومخرج اسم.",
            en: "Secure bucket template with environment parameter and name output.",
          },
          expectedOutput: "Stack CREATE_COMPLETE",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قالب واحد بيئات بمعلمات",
            en: "Tip: one template, environments by parameters",
          },
          body: {
            ar: "نسخ قوالب لكل بيئة يصنع انحرافا صامتا؛ معلمات تميز لا نسخ متفرعة.",
            en: "Copying templates per environment creates silent drift; parameters differentiate, not forked copies.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي أداة بنية ككود؟ (Decision Guide)",
            en: "Decision: which IaC tool?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "CloudFormation",
                "AWS صرف وحالة مُدارة بلا ملف خارجي",
                "لغة قالب مطولة أحيانا",
              ],
              cellsEn: [
                "CloudFormation",
                "Pure AWS, managed state, no external file",
                "Template language sometimes verbose",
              ],
            },
            {
              cellsAr: [
                "CDK",
                "فريق برمجي ومكونات قابلة إعادة استخدام",
                "تعقيد لغة واختبارات يحتاج انضباطا",
              ],
              cellsEn: [
                "CDK",
                "Programming team, reusable constructs",
                "Language/test complexity needs discipline",
              ],
            },
            {
              cellsAr: [
                "Terraform",
                "متعدد سحابات وخبرة ومنظومة قائمة",
                "إدارة حالة وقفل مسؤوليتك",
              ],
              cellsEn: [
                "Terraform",
                "Multi-cloud, existing expertise/ecosystem",
                "State/locking management is yours",
              ],
            },
            {
              cellsAr: [
                "نقرات Console",
                "استكشاف تعلم فقط",
                "لا تكرار ولا تدقيق ولا استرداد",
              ],
              cellsEn: [
                "Console clicks",
                "Learning exploration only",
                "No repeatability, audit, or recovery",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "معاينة تغيير وكشف انحراف (Change Sets & Drift)",
          en: "Change sets and drift detection",
        },
        paragraphs: {
          ar: [
            "قبل تعديل إنتاج أنشئ مجموعة تغيير ترى موارد تنشأ وتعدل وتستبدل، فاستبدال قاعدة بيانات يظهر قبل كارثة لا بعدها. كشف انحراف دوري يقارن حالة فعلية بقالب فيفضح نقرة يدوية فتحت منفذا أو غيرت حجما، فتعود لشيفرة أو توثق استثناء.",
            "تعديل يدوي طارئ يجب أن يعود لقالب فور انتهاء حادث وإلا انحرفت بيئات بصمت.",
          ],
          en: [
            "Before production change, create a change set seeing resources created, modified, replaced—database replacement appears before disaster, not after. Periodic drift detection compares actual state to template, exposing a manual click opening a port or resizing, so you return to code or document an exception.",
            "Emergency manual change must return to template immediately after the incident or environments drift silently.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws cloudformation create-change-set --stack-name sanad-prod \\\n  --change-set-name preview-2026-12-28 --template-body file://template.yaml\naws cloudformation detect-stack-drift --stack-name sanad-prod",
          explanation: {
            ar: "معاينة تغيير حالة وكشف انحرافها عن قالب.",
            en: "Preview stack change and detect drift from template.",
          },
          expectedOutput: "Change set created, drift detection started",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: استبدال مورد في مجموعة تغيير",
            en: "Warning: resource replacement in a change set",
          },
          body: {
            ar: "استبدال قاعدة أو شبكة قد يعني توقفا وفقدانا؛ اقرأ معاينة قبل تنفيذ دائما.",
            en: "Replacing a database or network may mean downtime/loss; always read the preview before executing.",
          },
        },
      },
      {
        title: {
          ar: "عمليات أسطول بـSSM (Fleet Operations with SSM)",
          en: "Fleet operations with SSM",
        },
        paragraphs: {
          ar: [
            "أسطول خوادم يصحح بنوافذ صيانة مجدولة ويفحص امتثاله وجرده مركزيا، وأوامر تشغل على مجموعات بوسوم لا دخول فردي، ووصول صدفة بهوية IAM مسجلة. عمليات قابلة تدقيق وتكرار بدل بطولات يدوية منسية.",
            "اختبر تصحيحات في بيئة تطوير أولا؛ تحديث نظام قد يكسر تطبيقا بلا اختبار.",
          ],
          en: [
            "A server fleet patches in scheduled maintenance windows, centrally checked for compliance and inventory; commands run on tag groups, not individual logins; shell access via logged IAM identity. Auditable repeatable operations instead of forgotten manual heroics.",
            "Test patches in dev first; an OS update can break an untested application.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws ssm describe-instance-information \\\n  --query "InstanceInformationList[].{Id:InstanceId,Ping:PingStatus,Platform:PlatformName}"',
          explanation: {
            ar: "عرض خوادم مدارة بـSSM وحالة اتصالها.",
            en: "Show SSM-managed instances and ping status.",
          },
          expectedOutput: "i-0abc Online Amazon Linux",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حالة Terraform مسؤولية فريق",
            en: "Note: Terraform state is a team responsibility",
          },
          body: {
            ar: "ملف حالة بعيد مقفل ومشفر شرط عمل جماعي آمن بـTerraform.",
            en: "Remote locked encrypted state is required for safe team Terraform work.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنتاج بنقرات ذاكرة بلا قالب",
          en: "Mistake: production by remembered clicks, no template",
        },
        body: {
          ar: "بيئة لا تتكرر ولا تسترد ولا تُدقق؛ قالب في Git هو ذاكرة نظام.",
          en: "Environment neither repeats, recovers, nor audits; a Git template is system memory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنفيذ تغيير إنتاج بلا مجموعة معاينة",
          en: "Mistake: executing production change without preview",
        },
        body: {
          ar: "استبدال قاعدة يفاجئك توقفا وفقدانا؛ عاين تغييرا قبل تنفيذ دائما.",
          en: "Database replacement surprises with downtime/loss; always preview change before executing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل يدوي لا يعود لقالب",
          en: "Mistake: manual change never returning to template",
        },
        body: {
          ar: "انحراف صامت يكسر تماثل بيئات ويضيع عند إعادة نشر؛ وثق في شيفرة فورا.",
          en: "Silent drift breaks parity and vanishes on redeploy; codify immediately.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قالب بيئة مصغرة آمنة (Exercise: mini secure environment template)",
          en: "Exercise: mini secure environment template",
        },
        prompt: {
          ar: "اكتب قالبا بحاوية خاصة وطابور وإنذار ومعلمة بيئة ومخرجات، واذكر معاينة تغيير قبل نشر إنتاج.",
          en: "Write a template with private bucket, queue, alarm, environment parameter, and outputs; name change preview before production deploy.",
        },
        requirements: {
          ar: ["موارد آمنة افتراضيا بالقالب.", "معلمات ومخرجات واضحة."],
          en: [
            "Secure-by-default resources in template.",
            "Clear parameters and outputs.",
          ],
        },
        hint: {
          ar: "أمن افتراضي داخل قالب لا خطوة لاحقة منسية.",
          en: "Secure defaults inside the template, not a forgotten later step.",
        },
        solution: {
          language: "yaml",
          code: "Parameters:\n  Env: {Type: String, AllowedValues: [dev, prod]}\nResources:\n  Reports:\n    Type: AWS::S3::Bucket\n    Properties:\n      VersioningConfiguration: {Status: Enabled}\n      PublicAccessBlockConfiguration:\n        {BlockPublicAcls: true, BlockPublicPolicy: true, IgnorePublicAcls: true, RestrictPublicBuckets: true}\n  Orders:\n    Type: AWS::SQS::Queue\n    Properties: {VisibilityTimeout: 120}\nOutputs:\n  Bucket: {Value: !Ref Reports}\n  QueueUrl: {Value: !Ref Orders}\n# Preview: create-change-set before execute on prod",
          explanation: {
            ar: "قالب مصغر آمن بمعاينة تغيير قبل إنتاج.",
            en: "Mini secure template with change preview before production.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عالج انحراف بيئة (Exercise: fix environment drift)",
          en: "Exercise: fix environment drift",
        },
        prompt: {
          ar: "كشف انحراف أظهر منفذ SSH مفتوحا يدويا وحجم خادم مختلفا: صمم معالجة فورية وتوثيقا في قالب ومنع تكرار.",
          en: "Drift detection shows manually opened SSH port and different server size: design immediate fix, template codification, and recurrence prevention.",
        },
        requirements: {
          ar: ["إغلاق خطر فوري أولا.", "منع تكرار بصلاحيات وكشف دوري."],
          en: [
            "Close immediate danger first.",
            "Prevent recurrence with permissions and periodic detection.",
          ],
        },
        hint: {
          ar: "أصلح واقعا ثم شيفرة ثم حوكمة تمنع عودة.",
          en: "Fix reality, then code, then governance preventing return.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nImmediate: close SSH rule, verify access logs for misuse\nCodify: desired size in template parameters, change set, deploy\nPrevent: deny manual network changes in prod via SCP/IAM, weekly drift detection alarm\nEOF",
          explanation: {
            ar: "معالجة انحراف بواقع وشيفرة وحوكمة.",
            en: "Drift handling across reality, code, governance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بنية ككود تكرار وتدقيق واسترداد بمراجعة شيفرة.",
      "حالة CloudFormation وحدة إدارة بتراجع عند فشل.",
      "مجموعة تغيير تعاين استبدالا قبل كارثة.",
      "CDK لغة برمجة وTerraform متعدد سحابات بحالة خارجية.",
      "SSM عمليات أسطول وصولا وتصحيحا وجردا مركزيا.",
    ],
    takeawaysEn: [
      "IaC is repeatability, audit, recovery via code review.",
      "A CloudFormation stack is a management unit with rollback on failure.",
      "A change set previews replacement before disaster.",
      "CDK is programming language; Terraform is multi-cloud with external state.",
      "SSM is fleet operations: access, patching, central inventory.",
    ],
    glossary: [
      {
        term: "حالة بنية (Stack)",
        definition: {
          ar: "مجموعة موارد قالب تنشر وتحدث وتحذف وحدة واحدة.",
          en: "Template resources deployed/updated/deleted as one unit.",
        },
      },
      {
        term: "مجموعة تغيير (Change Set)",
        definition: {
          ar: "معاينة ما سيتغير في حالة قبل تنفيذ تعديل.",
          en: "Preview of what will change in a stack before executing.",
        },
      },
      {
        term: "انحراف (Drift)",
        definition: {
          ar: "اختلاف واقع موارد عن قالبها بسبب تعديل خارجي.",
          en: "Actual resources differing from template due to outside change.",
        },
      },
      {
        term: "مكون CDK (Construct)",
        definition: {
          ar: "وحدة بنية عالية المستوى قابلة إعادة استخدام بلغة برمجة.",
          en: "Reusable high-level infrastructure unit in a programming language.",
        },
      },
      {
        term: "مخزن معلمات (Parameter Store)",
        definition: {
          ar: "تخزين تهيئة وأسرار خفيفة هرمية بـSSM.",
          en: "Hierarchical config/light-secret storage in SSM.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# AWS CLI: CloudFormation stack lifecycle\naws cloudformation create-change-set --stack-name sanad-prod --change-set-name preview --template-body file://template.yaml\naws cloudformation detect-stack-drift --stack-name sanad-prod",
    quiz: [
      {
        questionAr:
          "بيئة إنتاج بنيت بنقرات ولا أحد يعيد بناءها بعد كارثة. الحل الجذري؟",
        questionEn:
          "Production built by clicks; nobody can rebuild it after disaster. Root solution?",
        optionsAr: [
          "بنية ككود بقالب في Git يراجع وينشر بأتمتة",
          "لقطات شاشة للنقرات",
          "خادم أكبر",
          "ذاكرة موظف أقدم",
        ],
        optionsEn: [
          "Infrastructure as code with a Git template reviewed and automation-deployed",
          "Screenshots of clicks",
          "Bigger server",
          "Oldest employee's memory",
        ],
        answer: 0,
        explanationAr: "قالب قابل تكرار هو ذاكرة نظام واسترداده.",
        explanationEn: "A repeatable template is system memory and recovery.",
      },
      {
        questionAr: "تعديل قالب سيستبدل قاعدة بيانات إنتاج. خطوة قبل تنفيذ؟",
        questionEn:
          "A template change will replace a production database. Step before executing?",
        optionsAr: [
          "تنفيذ فوري ليلا",
          "مجموعة تغيير تعاين الاستبدال وأثره وتوافق عليه صراحة",
          "حذف حالة أولا",
          "إخفاء عن فريق",
        ],
        optionsEn: [
          "Execute immediately at night",
          "Change set previewing replacement/impact with explicit approval",
          "Delete stack first",
          "Hide from team",
        ],
        answer: 1,
        explanationAr: "معاينة تغيير تظهر كارثة قبل وقوعها.",
        explanationEn: "Change preview reveals disaster before it happens.",
      },
      {
        questionAr: "منفذ فتح يدويا في إنتاج خارج قالب. كشف ومعالجة؟",
        questionEn:
          "A port was manually opened in production outside template. Detection and handling?",
        optionsAr: [
          "تجاهله لأنه يعمل",
          "فتح منافذ أكثر",
          "كشف انحراف يفضحه، إغلاق فوري، وتوثيق مرغوب في شيفرة وحوكمة منع",
          "حذف قالب",
        ],
        optionsEn: [
          "Ignore because it works",
          "Open more ports",
          "Drift detection exposes it; close immediately, codify desired state, govern prevention",
          "Delete template",
        ],
        answer: 2,
        explanationAr: "انحراف يعالج واقعا وشيفرة وحوكمة معا.",
        explanationEn: "Drift is handled across reality, code, and governance.",
      },
      {
        questionAr: "فريق متعدد سحابات بخبرة Terraform قائمة. اعتبار حاسم؟",
        questionEn:
          "Multi-cloud team with existing Terraform expertise. Decisive consideration?",
        optionsAr: [
          "نقرات كل سحابة يدويا",
          "حالة على لابتوب فرد",
          "بلا مراجعة شيفرة",
          "Terraform بمنظومته مع حالة بعيدة مقفلة مشفرة مدارة بعناية",
        ],
        optionsEn: [
          "Manual clicks per cloud",
          "State on one laptop",
          "No code review",
          "Terraform with its ecosystem plus carefully managed remote locked encrypted state",
        ],
        answer: 3,
        explanationAr:
          "خبرة وتعدد سحابات يبرران Terraform وحالته مسؤولية فريق.",
        explanationEn:
          "Expertise and multi-cloud justify Terraform; its state is team responsibility.",
      },
    ],
  },
  {
    slug: "cicd-deployment-strategies",
    titleAr:
      "تكامل ونشر مستمران واستراتيجيات إصدار آمنة (CI/CD & Deployment Strategies)",
    titleEn: "CI/CD and safe deployment strategies",
    summaryAr:
      "من شيفرة لإنتاج بأتمتة آمنة: خطوط CI باختبارات وفحص أمني، ونشر مستمر CD ببوابات موافقة، واستراتيجيات إصدار أزرق/أخضر (Blue/Green) وكناري (Canary) ومتدحرج (Rolling)، وتراجع تلقائي بإنذارات، وأعلام ميزات (Feature Flags)، وأدوات CodePipeline وCodeBuild وCodeDeploy أو GitHub Actions باتحاد OIDC، حتى تنشر صغيرا ومتكررا بثقة.",
    summaryEn:
      "From code to production with safe automation: CI pipelines with tests and security scanning, CD with approval gates, blue/green, canary, and rolling deployment strategies, automatic rollback on alarms, feature flags, and CodePipeline/CodeBuild/CodeDeploy or GitHub Actions with OIDC federation—deploying small and often with confidence.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html",
    prerequisitesAr: [
      "Git وفروع وطلبات سحب واختبارات أساسية.",
      "إتمام دروس حاويات وبنية ككود وLambda.",
    ],
    prerequisitesEn: [
      "Git, branches, pull requests, basic tests.",
      "Completed containers, IaC, Lambda lessons.",
    ],
    objectivesAr: [
      "بناء خط CI باختبارات وفحص شيفرة وصور وأسرار.",
      "التمييز بين نشر أزرق/أخضر وكناري ومتدحرج.",
      "ربط تراجع تلقائي بإنذارات أخطاء وزمن استجابة.",
      "استخدام أعلام ميزات لفصل نشر عن إطلاق.",
      "تأمين خط نشر باتحاد OIDC وصلاحيات ضيقة وموافقات.",
    ],
    objectivesEn: [
      "Build a CI pipeline with tests and code/image/secret scanning.",
      "Distinguish blue/green, canary, and rolling deployments.",
      "Tie automatic rollback to error/latency alarms.",
      "Use feature flags separating deployment from release.",
      "Secure a pipeline with OIDC federation, narrow rights, approvals.",
    ],
    explanationAr: [
      "تكامل مستمر (CI) دمج شيفرة متكرر يطلق بناء واختبارات وفحوصا تلقائية عند كل طلب سحب: وحدات وتكامل وفحص ثغرات تبعيات وصور وأسرار مسربة وجودة شيفرة. خط أحمر يمنع دمج، فتكتشف كسرا صغيرا في دقائق لا انفجارا قبل إصدار شهري. اختبار سريع موثوق أساس سرعة نشر آمنة.",
      "نشر مستمر (CD) خطوات آلية من دمج لإنتاج بمراحل بيئات وبوابات موافقة بشرية أو آلية بإنذارات. CodePipeline ينسق مراحل، وCodeBuild يبني ويختبر، وCodeDeploy ينشر لخوادم وحاويات وLambda باستراتيجيات إصدار، أو GitHub Actions باتحاد OIDC بلا مفاتيح مخزنة. كل نشر أثر مدقق بمن ومتى وأي بصمة.",
      "استراتيجيات إصدار تقلل نطاق انفجار: متدحرج (Rolling) يستبدل نسخا تدريجيا بسعة جزئية أثناءه، وأزرق/أخضر (Blue/Green) بيئتان كاملتان يحوّل موازن بينهما فورا وتراجع بتحويل عكسي، وكناري (Canary) نسبة صغيرة حركة لنسخة جديدة تراقب أخطاءها ثم تتوسع أو تتراجع تلقائيا. اختيار بحسب كلفة ازدواج وحساسية خطر وسرعة تراجع مطلوبة.",
      "أعلام ميزات (Feature Flags) تفصل نشر شيفرة عن إطلاق ميزة لمستخدمين: شيفرة تصل إنتاج مطفأة، ثم تفتح لنسبة أو مجموعة وتراقب وتطفأ فورا عند مشكلة دون نشر جديد. تراجع تلقائي بإنذار أخطاء أو زمن استجابة يعيد نسخة سابقة قبل شكوى واسعة. نشر صغير متكرر آمن يتفوق على إصدار ضخم نادر مرعب.",
    ],
    explanationEn: [
      "Continuous integration merges code frequently, triggering automated build/tests/checks on every pull request: unit/integration tests, dependency/image vulnerability scans, leaked secrets, code quality. A red pipeline blocks merge, catching a small break in minutes, not an explosion before monthly release. Fast trustworthy tests are the foundation of safe deployment speed.",
      "Continuous delivery/deployment is automated steps from merge to production through environment stages and human or alarm-based approval gates. CodePipeline orchestrates stages, CodeBuild builds/tests, CodeDeploy deploys to servers/containers/Lambda with release strategies, or GitHub Actions with OIDC federation and no stored keys. Every deployment is an audited trace of who, when, which digest.",
      "Deployment strategies shrink blast radius: rolling replaces copies gradually with partial capacity during; blue/green runs two full environments, balancer shifting instantly and rollback by shifting back; canary sends a small traffic percentage to the new version, monitoring errors then expanding or auto-rolling back. Choose by duplication cost, risk sensitivity, and required rollback speed.",
      "Feature flags separate deploying code from releasing a feature to users: code reaches production off, then opens to a percentage/group, monitored, switched off instantly on trouble without new deployment. Automatic rollback on error/latency alarms restores the previous version before widespread complaints. Small frequent safe deployments beat a huge rare terrifying release.",
    ],
    sections: [
      {
        title: {
          ar: "خط CI يحرس دمج (CI Guards Merge)",
          en: "CI guards the merge",
        },
        paragraphs: {
          ar: [
            "طلب سحب يطلق اختبارات وفحص أسرار وثغرات وبناء صورة، ونتائج تظهر مراجعة قبل دمج. فرع رئيسي محمي بمراجعة وخط أخضر، فلا شيفرة مكسورة أو سر مسرب يعبر لبوابة إنتاج. سرعة خط مهمة؛ خط بطيء يعلم فريقا تجاوزه.",
            "اختبارات متقلبة (Flaky) تدمر ثقة خط؛ أصلحها أو اعزلها فورا لا تتجاهل أحمر معتادا.",
          ],
          en: [
            "A pull request triggers tests, secret/vulnerability scans, and image build, results shown in review before merge. Main branch is protected by review and green pipeline, so no broken code or leaked secret crosses toward production. Pipeline speed matters; a slow pipeline teaches the team to bypass it.",
            "Flaky tests destroy pipeline trust; fix or quarantine them immediately, never ignore habitual red.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "name: ci\non: [pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm test\n      - run: npm audit --audit-level=high",
          explanation: {
            ar: "خط CI يختبر ويفحص ثغرات تبعيات عند كل طلب سحب.",
            en: "CI pipeline testing and auditing dependencies on every pull request.",
          },
          expectedOutput: "All checks passed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط سريع خط محترم",
            en: "Tip: a fast pipeline is a respected pipeline",
          },
          body: {
            ar: "هدف دقائق لا ساعة؛ تواز وذاكرة مؤقتة تبعيات واختبارات مركزة أولا.",
            en: "Aim minutes not an hour; parallelism, dependency cache, focused tests first.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي استراتيجية إصدار؟ (Decision Guide)",
            en: "Decision: which deployment strategy?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "متدحرج Rolling",
                "نشر روتيني بسعة جزئية مقبولة",
                "نسختان تعايشان وتراجع أبطأ",
              ],
              cellsEn: [
                "Rolling",
                "Routine deploy, partial capacity acceptable",
                "Two versions coexist, slower rollback",
              ],
            },
            {
              cellsAr: [
                "أزرق/أخضر Blue/Green",
                "تراجع فوري وبيئة كاملة جاهزة",
                "كلفة ازدواج بيئة أثناء إصدار",
              ],
              cellsEn: [
                "Blue/Green",
                "Instant rollback, full ready environment",
                "Duplicated environment cost during release",
              ],
            },
            {
              cellsAr: [
                "كناري Canary",
                "خطر عال ومراقبة مقاييس قوية",
                "يحتاج إنذارات ومعايير تراجع رقمية",
              ],
              cellsEn: [
                "Canary",
                "High risk, strong metric monitoring",
                "Needs alarms and numeric rollback criteria",
              ],
            },
            {
              cellsAr: [
                "علم ميزة Flag",
                "فصل نشر عن إطلاق وتجربة نسبة",
                "أعلام قديمة دين يجب تنظيفه",
              ],
              cellsEn: [
                "Feature flag",
                "Separate deploy from release, percentage trial",
                "Old flags are debt to clean",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "كناري بتراجع تلقائي (Canary with Auto-Rollback)",
          en: "Canary with auto-rollback",
        },
        paragraphs: {
          ar: [
            "نسخة جديدة تستقبل 5% حركة وتراقب أخطاء وزمنا مقارنة بقديمة لدقائق، فإن سلمت توسعت تدريجيا وإن ساءت تراجعت تلقائيا قبل أن يشعر معظم مستخدمين. كناري بلا مقاييس وإنذارات مجرد نشر بطيء أعمى؛ مراقبة هي روح استراتيجية.",
            "عرف معيار تراجع رقميا قبل نشر: معدل خطأ أو زمن يتجاوز عتبة يعني عودة فورية بلا نقاش.",
          ],
          en: [
            "A new version receives 5% of traffic, monitored for errors/latency versus old for minutes; if healthy it expands gradually, if bad it auto-rolls back before most users feel it. Canary without metrics/alarms is just slow blind deployment; monitoring is the strategy's soul.",
            "Define numeric rollback criteria before deploying: error rate or latency crossing a threshold means instant return, no debate.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws deploy list-deployments --application-name sanad-web \\\n  --query "deployments"',
          explanation: {
            ar: "سرد عمليات نشر تطبيق ومتابعة حالتها.",
            en: "List application deployments and track status.",
          },
          expectedOutput: "[d-1234567890]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نشر بلا تراجع مجرب",
            en: "Warning: deployment without tested rollback",
          },
          body: {
            ar: "تراجع لم يُجرب يفشل يوم حادث؛ تمرن عودة نسخة سابقة دوريا.",
            en: "Untested rollback fails on incident day; drill returning to previous version periodically.",
          },
        },
      },
      {
        title: {
          ar: "خط نشر بلا مفاتيح مخزنة (Keyless Pipeline)",
          en: "Keyless deployment pipeline",
        },
        paragraphs: {
          ar: [
            "اتحاد OIDC بين GitHub ودور نشر AWS مقيد بمستودع وفرع وبيئة، بصلاحيات نشر ضيقة وموافقة إنتاج بشرية. لا مفتاح مخزن يسرب، وكل نشر بهوية مؤقتة وسياق موثق. أسرار خط في مدير أسرار بتدوير لا نصوص إعدادات مكشوفة.",
            "افصل أدوار نشر تطوير عن إنتاج؛ خط تجريبي لا يملك مفاتيح إنتاج أبدا.",
          ],
          en: [
            "OIDC federation between GitHub and an AWS deploy role scoped by repository, branch, and environment, with narrow deploy rights and human production approval. No stored key to leak; every deployment carries temporary identity and documented context. Pipeline secrets live in a secrets manager with rotation, not exposed config text.",
            "Separate dev and production deploy roles; a sandbox pipeline never holds production keys.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "permissions:\n  id-token: write\n  contents: read\nsteps:\n  - uses: aws-actions/configure-aws-credentials@v4\n    with:\n      role-to-assume: arn:aws:iam::111122223333:role/github-deploy-prod\n      aws-region: eu-west-1",
          explanation: {
            ar: "مصادقة خط نشر باتحاد OIDC دون مفاتيح مخزنة.",
            en: "Pipeline authentication via OIDC federation, no stored keys.",
          },
          expectedOutput: "Assumed role github-deploy-prod",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: قيّد ثقة OIDC بدقة",
            en: "Security: scope OIDC trust precisely",
          },
          body: {
            ar: "مستودع وفرع وبيئة محددة في شرط ثقة؛ نجمة تعني بابا للعالم.",
            en: "Specific repository, branch, environment in trust condition; a star means a door to the world.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصدار ضخم نادر بلا أتمتة",
          en: "Mistake: huge rare release without automation",
        },
        body: {
          ar: "كل تغييرات شهر تنفجر معا بلا عزل سبب؛ صغير متكرر آلي أأمن.",
          en: "A month of changes explodes together with no cause isolation; small frequent automated is safer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كناري بلا مقاييس وتراجع تلقائي",
          en: "Mistake: canary without metrics/auto-rollback",
        },
        body: {
          ar: "نشر بطيء أعمى لا يحمي أحدا؛ مراقبة ومعيار رقمي روح كناري.",
          en: "Slow blind deployment protects nobody; monitoring and numeric criteria are canary's soul.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفاتيح AWS مخزنة في خط نشر",
          en: "Mistake: stored AWS keys in pipeline",
        },
        body: {
          ar: "تسريب واحد يعني حسابا؛ اتحاد OIDC بهوية مؤقتة مقيدة سياق.",
          en: "One leak means the account; OIDC federation with context-scoped temporary identity.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم خط نشر آمن كامل (Exercise: safe pipeline design)",
          en: "Exercise: design a complete safe pipeline",
        },
        prompt: {
          ar: "من طلب سحب لإنتاج: اختبارات وفحوص وبيئات وموافقة وكناري وتراجع ومراقبة، بلا مفاتيح مخزنة.",
          en: "From pull request to production: tests, scans, environments, approval, canary, rollback, monitoring, no stored keys.",
        },
        requirements: {
          ar: ["بوابات جودة قبل دمج وإنتاج.", "تراجع تلقائي بمعيار رقمي."],
          en: [
            "Quality gates before merge and production.",
            "Automatic rollback with numeric criteria.",
          ],
        },
        hint: {
          ar: "كل مرحلة ترفض مبكرا ما لا يستحق مرحلة تالية.",
          en: "Each stage rejects early what does not deserve the next stage.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nPR: unit/integration tests, secret+dependency+image scans, protected main\nMerge: build immutable image digest, deploy staging, smoke tests\nProd: human approval, OIDC role, canary 5% 10min, alarms error/latency\nAuto-rollback on threshold; feature flag for risky feature\nEOF",
          explanation: {
            ar: "خط نشر كامل ببوابات وكناري وتراجع آلي.",
            en: "Complete pipeline with gates, canary, automatic rollback.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر إصدارا لثلاث حالات (Exercise: choose release strategies)",
          en: "Exercise: choose release strategies for three cases",
        },
        prompt: {
          ar: "إصلاح أمني عاجل، وميزة دفع خطرة، وتحديث روتيني صغير: اختر استراتيجية وعلم ميزة وتراجعا لكل حالة.",
          en: "Urgent security fix, risky payment feature, small routine update: choose strategy, flag, and rollback for each.",
        },
        requirements: {
          ar: ["خطر وسرعة مبرران لكل اختيار.", "معيار تراجع محدد."],
          en: [
            "Risk/speed justified per choice.",
            "Defined rollback criteria.",
          ],
        },
        hint: {
          ar: "عاجل لا يعني أعمى؛ كناري سريع بمراقبة مشددة.",
          en: "Urgent does not mean blind; fast canary with tight monitoring.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nSecurity fix: blue/green fast shift, pre-tested rollback shift back\nPayment feature: flag off deploy, canary 1%->5%->50%, error-rate auto-rollback\nRoutine: rolling deploy, standard alarms\nEOF",
          explanation: {
            ar: "استراتيجيات إصدار مبررة بخطر وسرعة.",
            en: "Release strategies justified by risk and speed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CI اختبارات وفحوص تمنع كسرا وسرا قبل دمج.",
      "CD مراحل وموافقات وأثر مدقق لكل نشر.",
      "كناري وأزرق/أخضر يقللان نطاق انفجار إصدار.",
      "علم ميزة يفصل نشر شيفرة عن إطلاق مستخدمين.",
      "اتحاد OIDC يلغي مفاتيح نشر مخزنة.",
    ],
    takeawaysEn: [
      "CI tests/scans block breakage and secrets before merge.",
      "CD is stages, approvals, audited trace per deployment.",
      "Canary and blue/green shrink deployment blast radius.",
      "Feature flags separate code deployment from user release.",
      "OIDC federation removes stored deployment keys.",
    ],
    glossary: [
      {
        term: "تكامل مستمر (CI)",
        definition: {
          ar: "دمج متكرر ببناء واختبارات وفحوص تلقائية عند كل تغيير.",
          en: "Frequent merging with automated build/tests/checks per change.",
        },
      },
      {
        term: "نشر كناري (Canary)",
        definition: {
          ar: "نسبة حركة صغيرة لنسخة جديدة مراقبة قبل توسع كامل.",
          en: "Small traffic percentage to new version monitored before full expansion.",
        },
      },
      {
        term: "أزرق/أخضر (Blue/Green)",
        definition: {
          ar: "بيئتان كاملتان يحوّل موازن بينهما وتراجع بتحويل عكسي.",
          en: "Two full environments; balancer shifts between, rollback shifts back.",
        },
      },
      {
        term: "علم ميزة (Feature Flag)",
        definition: {
          ar: "مفتاح تشغيل ميزة لمستخدمين دون نشر شيفرة جديد.",
          en: "Switch enabling a feature for users without new code deployment.",
        },
      },
      {
        term: "تراجع تلقائي (Auto-Rollback)",
        definition: {
          ar: "عودة آلية لنسخة سابقة عند تجاوز إنذار عتبة محددة.",
          en: "Automatic return to previous version when an alarm crosses threshold.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: deployment inspection\naws codepipeline list-pipelines --query "pipelines[].name"\naws deploy list-deployments --application-name sanad-web',
    quiz: [
      {
        questionAr:
          "ميزة دفع خطرة يجب أن تصل 1% مستخدمين أولا وتراقب أخطاءها. استراتيجية؟",
        questionEn:
          "A risky payment feature must reach 1% of users first with error monitoring. Strategy?",
        optionsAr: [
          "نشر كامل فوري للجميع",
          "كناري بعلم ميزة وتراجع تلقائي بمعيار خطأ رقمي",
          "إصدار شهري ضخم",
          "بلا مراقبة بعد نشر",
        ],
        optionsEn: [
          "Instant full deploy to everyone",
          "Canary with feature flag and automatic rollback on numeric error criteria",
          "Huge monthly release",
          "No monitoring after deploy",
        ],
        answer: 1,
        explanationAr: "نسبة صغيرة ومراقبة وتراجع آلي تقلل نطاق انفجار.",
        explanationEn:
          "Small percentage, monitoring, auto-rollback shrink blast radius.",
      },
      {
        questionAr: "سر AWS ظهر في إعدادات خط نشر مسرب. بديل دائم؟",
        questionEn:
          "An AWS secret appeared in leaked pipeline config. Permanent alternative?",
        optionsAr: [
          "مفتاح أطول مخزن",
          "مفتاح جذر في خط",
          "اتحاد OIDC بهوية مؤقتة مقيدة مستودع وفرع وبيئة",
          "إخفاء إعدادات فقط",
        ],
        optionsEn: [
          "Longer stored key",
          "Root key in pipeline",
          "OIDC federation with temporary identity scoped to repo, branch, environment",
          "Only hide config",
        ],
        answer: 2,
        explanationAr: "لا سر مخزن يعني لا سر يسرب.",
        explanationEn: "No stored secret means no secret to leak.",
      },
      {
        questionAr:
          "اختبارات متقلبة تجعل خط CI أحمر عشوائيا فيتجاهله فريق. أثر وإصلاح؟",
        questionEn:
          "Flaky tests make CI randomly red and the team ignores it. Impact and fix?",
        optionsAr: [
          "تجاهل أحمر دائما",
          "حذف كل اختبارات",
          "دمج بلا مراجعة",
          "ثقة خط تنهار؛ أصلح أو اعزل متقلبا فورا واستعد أحمر ذا معنى",
        ],
        optionsEn: [
          "Always ignore red",
          "Delete all tests",
          "Merge without review",
          "Pipeline trust collapses; fix/quarantine flaky tests immediately, restore meaningful red",
        ],
        answer: 3,
        explanationAr: "خط لا يوثق به لا يحرس شيئا.",
        explanationEn: "An untrusted pipeline guards nothing.",
      },
      {
        questionAr:
          "شيفرة ميزة وصلت إنتاج لكن إطلاقها يجب أن ينتظر تسويقا أسبوعا. آلية؟",
        questionEn:
          "Feature code reached production but launch must wait a week for marketing. Mechanism?",
        optionsAr: [
          "علم ميزة مطفأ يفتح عند إطلاق دون نشر جديد",
          "حذف شيفرة وإعادتها",
          "فرع إنتاج منفصل شهرا",
          "إيقاف موقع أسبوعا",
        ],
        optionsEn: [
          "Feature flag off, opened at launch without new deployment",
          "Delete code and restore it",
          "Separate production branch for a month",
          "Stop site for a week",
        ],
        answer: 0,
        explanationAr: "علم ميزة يفصل نشر عن إطلاق.",
        explanationEn: "Feature flag separates deployment from release.",
      },
    ],
  },
];
