import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first Google Cloud lesson. */
export const googleCloudInteractives: Record<string, LessonInteractive> = {
  "google-cloud/google-cloud-first-project-billing": {
    title: {
      ar: "محاكاة: مشروع آمن ماليًا من أول يوم (Safe First Project)",
      en: "Simulation: a financially safe project from day one",
    },
    intro: {
      ar: "تتبّع إنشاء مشروع متجر سند: حساب فوترة وميزانية تنبيه قبل أي مورد، تحقق gcloud، تفعيل واجهات، وحذف تجريبي مؤكد بنهاية الدرس.",
      en: "Follow creating the Sanad Store project: billing account and budget alert before any resource, gcloud verification, API enablement, and confirmed trial cleanup at lesson end.",
    },
    layout: "flow",
    nodes: [
      {
        id: "account",
        label: {
          ar: "حساب Google والفوترة (Billing)",
          en: "Account & Billing",
        },
        role: {
          ar: "يدفع عن مشاريع مرتبطة",
          en: "Pays for linked projects",
        },
        detail: {
          ar: "حساب فوترة يرتبط بمشروع وتجربة مجانية وطبقة مجانية تغطيان تعلمًا منضبطًا. مورد منسي يعمل يكلف رغم مجانية البداية.",
          en: "A billing account links to the project; free trial and Free Tier cover disciplined learning. A forgotten running resource still costs despite a free start.",
        },
        examples: ["billing account", "free trial", "Free Tier"],
        hue: 210,
      },
      {
        id: "budget",
        label: { ar: "ميزانية تنبيه (Budget Alert)", en: "Budget Alert" },
        role: {
          ar: "إنذار قبل فاتورة مفاجأة",
          en: "Warning before a surprise bill",
        },
        detail: {
          ar: "ميزانية شهرية صغيرة بتنبيهات 50% و90% و100% قبل أول مورد مدفوع. تنبيه إنذار لا قاطع إنفاق؛ تصرفك بالحذف هو القاطع.",
          en: "A small monthly budget with 50%, 90%, 100% alerts before the first paid resource. An alert warns, not stops spending; your deletion action is the breaker.",
        },
        examples: ["50% / 90% / 100%", "email alert", "owner action"],
        hue: 180,
      },
      {
        id: "project",
        label: { ar: "المشروع (Project)", en: "Project" },
        role: {
          ar: "وحدة موارد وصلاحيات وفاتورة",
          en: "Unit of resources, permissions, billing",
        },
        detail: {
          ar: "معرف فريد عالميًا يضم موارد وIAM وواجهات مفعلة. مشروع تدريب منفصل عن إنتاج يعزل كلفة وصلاحيات وحوادث وحذفًا تجريبيًا.",
          en: "A globally unique ID holding resources, IAM, enabled APIs. A practice project separate from production isolates cost, permissions, incidents, and trial deletion.",
        },
        examples: ["sanad-store-demo", "project number", "ACTIVE"],
        hue: 150,
      },
      {
        id: "gcloud",
        label: { ar: "التحقق بـgcloud (Verify)", en: "Verify with gcloud" },
        role: {
          ar: "سياق وهوية قبل إنشاء",
          en: "Context and identity before creating",
        },
        detail: {
          ar: "Cloud Shell طرفية متصفح فيها gcloud جاهزًا. تعيين مشروع نشط ووصفه يثبتان أن كل أمر لاحق يعمل في مكان مقصود لا مشروع آخر.",
          en: "Cloud Shell is a browser terminal with gcloud ready. Setting and describing the active project proves later commands act in the intended place, not another project.",
        },
        examples: [
          "gcloud config set project",
          "projects describe",
          "Cloud Shell",
        ],
        hue: 120,
      },
      {
        id: "cleanup",
        label: { ar: "حذف تجريبي مؤكد (Cleanup)", en: "Confirmed Cleanup" },
        role: {
          ar: "قائمة فارغة بنهاية درس",
          en: "Empty list at lesson end",
        },
        detail: {
          ar: "قائمة موارد تعمل وحذف تجريبي وإعادة قائمة فارغة ومراجعة فوترة. عادة نهاية درس تمنع كلفة صامتة أسابيع.",
          en: "List running resources, delete trials, re-list empty, review billing. An end-of-lesson habit preventing weeks of silent cost.",
        },
        examples: ["instances list", "Listed 0 items", "billing review"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: { ar: "1 · حساب وفوترة", en: "1 · Account and billing" },
        body: {
          ar: "حساب Google وحساب فوترة يرتبطان بمشروع تعلم منفصل عن إنتاج.",
          en: "Google and billing accounts link to a learning project separate from production.",
        },
        nodeIndex: 0,
        payload: "billing linked",
      },
      {
        title: {
          ar: "2 · ميزانية قبل مورد",
          en: "2 · Budget before resources",
        },
        body: {
          ar: "تنبيهات إنفاق صغيرة تضبط قبل أي مورد مدفوع يعمل.",
          en: "Small spend alerts are set before any paid resource runs.",
        },
        nodeIndex: 1,
        payload: "alerts 50/90/100%",
      },
      {
        title: { ar: "3 · إنشاء مشروع", en: "3 · Create project" },
        body: {
          ar: "مشروع بمعرف فريد يضم موارد وصلاحيات وواجهات تعلم.",
          en: "A uniquely identified project holds learning resources, permissions, APIs.",
        },
        nodeIndex: 2,
        payload: "sanad-store-demo",
      },
      {
        title: { ar: "4 · تحقق gcloud", en: "4 · gcloud verification" },
        body: {
          ar: "مشروع نشط ووصف حالة يثبتان سياقًا صحيحًا قبل إنشاء.",
          en: "Active project and state description prove correct context before creating.",
        },
        nodeIndex: 3,
        payload: "ACTIVE ✓",
      },
      {
        title: { ar: "5 · تنظيف مؤكد", en: "5 · Confirmed cleanup" },
        body: {
          ar: "حذف تجريبي وقائمة فارغة ومراجعة فوترة تغلق درسًا آمنًا ماليًا.",
          en: "Trial deletion, empty list, and billing review close a financially safe lesson.",
        },
        nodeIndex: 4,
        payload: "0 items ✓",
      },
    ],
  },
};
