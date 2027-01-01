import { dayZeroInteractives } from "@/data/courses/day-zero/interactives";
import type { LocalizedText } from "@/data/course-types";
import { appsSecInteractives } from "@/data/lesson-interactives-apps-sec";
import { cyberWebReviewInteractives } from "@/data/lesson-interactives-cyber-web-review";
import { backendInteractives } from "@/data/lesson-interactives-backend";
import { webFrameworkInteractives } from "@/data/lesson-interactives-web2";
import {
  boxModel,
  domTree,
  eventLoop,
  flexGrid,
  promises,
  tsNarrowing,
  tsTypes,
} from "@/data/lesson-interactives-web1";
import { firstLessonInteractives } from "@/data/lesson-interactives-first-lessons";
import { legacyLessonInteractives } from "@/data/lesson-interactives-legacy";
import { cloudSecurityInteractives } from "@/data/lesson-interactives-cloud-security";
import { networkSecurityInteractives } from "@/data/courses/network-security/interactives";
import { androidKotlinInteractives } from "@/data/lesson-interactives-android-kotlin";
import { iosSwiftInteractives } from "@/data/lesson-interactives-ios-swift";
import { uiUxInteractives } from "@/data/lesson-interactives-ui-ux";
import { tailwindInteractives } from "@/data/lesson-interactives-tailwind";
import { socLessonInteractives } from "@/data/courses/soc-incident-response/interactives";
import { windowsSecurityInteractives } from "@/data/courses/windows-security/interactives";
import { networkingFundamentalsInteractives } from "@/data/courses/networking-fundamentals/interactives";
import { aiFundamentalsInteractives } from "@/data/courses/ai-fundamentals/interactives";
import { ethicalSecurityLabsInteractives } from "@/data/lesson-interactives-ethical";
import { langLessonInteractives } from "@/data/lesson-interactives-lang";
import { databaseFundamentalsInteractives } from "@/data/courses/database-fundamentals/interactives";
import { postgresqlLessonInteractives } from "@/data/courses/postgresql/interactives";
import { computationalThinkingInteractives } from "@/data/courses/computational-thinking/interactives";
import { computerScienceFoundationsInteractives } from "@/data/courses/computer-science-foundations/interactives";
import { algorithmsLessonInteractives } from "@/data/courses/algorithms/interactives";
import { dataStructuresLessonInteractives } from "@/data/courses/data-structures/interactives";
import { mathFoundationsInteractives } from "@/data/courses/math-foundations/interactives";
import { discreteMathInteractives } from "@/data/courses/discrete-math/interactives";
import { linearAlgebraInteractives } from "@/data/courses/linear-algebra/interactives";
import { operatingSystemsInteractives } from "@/data/lesson-interactives-os";
import { cryptographyLessonInteractives } from "@/data/courses/cryptography/interactives";
import { mongodbLessonInteractives } from "@/data/courses/mongodb/interactives";
import { dataAnalysisInteractives } from "@/data/lesson-interactives-data-analysis";
import { excelDataAnalysisInteractives } from "@/data/courses/excel-data-analysis/interactives";
import { dataVisualizationLessonInteractives } from "@/data/courses/data-visualization/interactives";
import { powerBiLessonInteractives } from "@/data/courses/power-bi/interactives";
import { tableauLessonInteractives } from "@/data/courses/tableau/interactives";
import { machineLearningInteractives } from "@/data/lesson-interactives-ml";
import { deepLearningInteractives } from "@/data/courses/deep-learning/interactives";
import { generativeAiInteractives } from "@/data/courses/generative-ai/interactives";
import { nlpLessonInteractives } from "@/data/courses/natural-language-processing/interactives";
import { computerVisionInteractives } from "@/data/lesson-interactives-computer-vision";
import { mlopsLessonInteractives } from "@/data/courses/mlops/interactives";
import { cloudLessonInteractives } from "@/data/lesson-interactives-cloud";
import { awsLessonInteractives } from "@/data/lesson-interactives-aws";
import { azureLessonInteractives } from "@/data/lesson-interactives-azure";
import { dockerLessonInteractives } from "@/data/courses/docker/interactives";
import { cicdLessonInteractives } from "@/data/courses/ci-cd/interactives";
import { kubernetesLessonInteractives } from "@/data/courses/kubernetes/interactives";
import { terraformLessonInteractives } from "@/data/courses/terraform/interactives";
import { observabilityLessonInteractives } from "@/data/courses/observability/interactives";
import { ansibleLessonInteractives } from "@/data/courses/ansible/interactives";
import { agileInteractives } from "@/data/lesson-interactives-agile";
import { softwareTestingInteractives } from "@/data/courses/software-testing/interactives";
import { testAutomationLessonInteractives } from "@/data/courses/test-automation/interactives";
import { compilersInteractives } from "@/data/lesson-interactives-compilers";
import { softwareEngineeringInteractives } from "@/data/lesson-interactives-software-engineering";
import { linuxLessonInteractives } from "@/data/courses/linux/interactives";
import { ccnpLessonInteractives } from "@/data/courses/ccnp/interactives";
import { computerArchitectureInteractives } from "@/data/courses/computer-architecture/interactives";
import { assemblyLessonInteractives } from "@/data/courses/assembly-fundamentals/interactives";
import { logicInteractives } from "@/data/courses/logic/interactives";
import { probabilityLessonInteractives } from "@/data/courses/probability-statistics/interactives";
import { calculusLessonInteractives } from "@/data/courses/calculus/interactives";
import { dataScienceLessonInteractives } from "@/data/courses/data-science/interactives";
import { businessIntelligenceLessonInteractives } from "@/data/courses/business-intelligence/interactives";
import { dataEngineeringInteractives } from "@/data/courses/data-engineering/interactives";
import { googleCloudInteractives } from "@/data/courses/google-cloud/interactives";
import { sreLessonInteractives } from "@/data/courses/site-reliability-engineering/interactives";
import { oopLessonInteractives } from "@/data/courses/object-oriented-programming/interactives";
import { designPatternsInteractives } from "@/data/courses/design-patterns/interactives";
import { softwareArchitectureInteractives } from "@/data/courses/software-architecture/interactives";
import { systemDesignLessonInteractives } from "@/data/courses/system-design/interactives";
import { iamLessonInteractives } from "@/data/courses/identity-access-management/interactives";
import { graphqlLessonInteractives } from "@/data/courses/graphql/interactives";
import { webPerformanceInteractives } from "@/data/courses/web-performance/interactives";
import { nestjsLessonInteractives } from "@/data/courses/nestjs/interactives";
import { ragSystemsLessonInteractives } from "@/data/courses/rag-systems/interactives";
import { reinforcementLearningLessonInteractives } from "@/data/courses/reinforcement-learning/interactives";
import { aiAgentsLessonInteractives } from "@/data/courses/ai-agents/interactives";
import { malwareAnalysisLessonInteractives } from "@/data/courses/malware-analysis/interactives";
import { aiResearchLessonInteractives } from "@/data/courses/ai-research/interactives";
import { devsecopsLessonInteractives } from "@/data/courses/devsecops/interactives";
import { digitalForensicsLessonInteractives } from "@/data/courses/digital-forensics/interactives";
import { optimizationMathLessonInteractives } from "@/data/courses/optimization-math/interactives";
import { kafkaStreamingLessonInteractives } from "@/data/courses/kafka-streaming/interactives";
import { modernDataStackLessonInteractives } from "@/data/courses/modern-data-stack/interactives";
import { blueTeamDetectionLessonInteractives } from "@/data/courses/blue-team-detection/interactives";
import { transformersLlmsLessonInteractives } from "@/data/courses/transformers-llms/interactives";
import { bigDataSparkLessonInteractives } from "@/data/courses/big-data-spark/interactives";
import { grcLessonInteractives } from "@/data/courses/grc/interactives";
import { dataGovernanceLessonInteractives } from "@/data/courses/data-governance/interactives";
import { dataWarehousingLessonInteractives } from "@/data/courses/data-warehousing/interactives";
import { platformEngineeringLessonInteractives } from "@/data/courses/platform-engineering/interactives";
import { aiSafetyEthicsLessonInteractives } from "@/data/courses/ai-safety-ethics/interactives";
import { redTeamLessonInteractives } from "@/data/courses/red-team/interactives";
import { englishForAiLessonInteractives } from "@/data/courses/english-for-ai/interactives";
import { wave2Interactives } from "@/data/lesson-interactives-wave2";

/**
 * Interactive lesson visuals registry.
 * Key: `${courseSlug}/${lessonSlug}`.
 * Add an entry here to give any lesson an animated, clickable explainer —
 * no schema change in the course data itself is required.
 */

export type InteractiveNode = {
  id: string;
  /** Short label shown on the node, Arabic first with the English term. */
  label: LocalizedText;
  /** One-line role shown under the label. */
  role: LocalizedText;
  /** Full explanation shown when the node is selected. */
  detail: LocalizedText;
  /** Example chips (protocols, paths, commands...). */
  examples: string[];
  /** Accent hue used for the node gradient. */
  hue: number;
  /** Device pictogram for topology layouts. */
  icon?: "pc" | "switch" | "router" | "cloud" | "server";
  /** Lane for branch layouts: 0 = main line, 1 = feature branch. */
  lane?: number;
  /** Table rows for join layouts (header first, then data rows). */
  rows?: string[];
};

export type InteractiveStep = {
  title: LocalizedText;
  body: LocalizedText;
  /** Index of the node highlighted during this step, or -1 for none. */
  nodeIndex: number;
  /** Payload label travelling through the diagram during this step. */
  payload?: string;
};

export type LessonInteractive = {
  title: LocalizedText;
  intro: LocalizedText;
  /**
   * "stack" = layered model, "flow" = left-to-right journey,
   * "tree" = hierarchy, "topology" = network map,
   * "branch" = version-control graph, "join" = table join.
   */
  layout: "stack" | "flow" | "tree" | "topology" | "branch" | "join";
  nodes: InteractiveNode[];
  steps: InteractiveStep[];
};

const osi: LessonInteractive = {
  title: {
    ar: "استكشف الطبقات تفاعليًا (Interactive Layers Explorer)",
    en: "Explore the layers interactively",
  },
  intro: {
    ar: "انقر أي طبقة لترى عملها، ثم شغّل رحلة البيانات لترى التغليف (Encapsulation) خطوة بخطوة من التطبيق حتى السلك ثم فك التغليف (Decapsulation) عند المستقبِل.",
    en: "Click any layer to see its job, then play the data journey to watch encapsulation step by step from the app to the wire and decapsulation at the receiver.",
  },
  layout: "stack",
  nodes: [
    {
      id: "application",
      label: { ar: "7 · التطبيق (Application)", en: "7 · Application" },
      role: {
        ar: "واجهة البرامج مع الشبكة",
        en: "Programs talk to the network",
      },
      detail: {
        ar: "هنا تعيش البروتوكولات التي يستخدمها المتصفح والبريد مباشرة. الطبقة لا تعرض واجهة المستخدم نفسها، بل الخدمات الشبكية التي يطلبها البرنامج مثل جلب صفحة أو إرسال رسالة.",
        en: "The protocols your browser and mail client use live here. This layer is not the user interface itself, but the network services programs request, such as fetching a page or sending a message.",
      },
      examples: ["HTTP/HTTPS", "DNS", "SMTP", "FTP", "SSH"],
      hue: 265,
    },
    {
      id: "presentation",
      label: { ar: "6 · العرض (Presentation)", en: "6 · Presentation" },
      role: {
        ar: "الترجمة والتشفير والضغط",
        en: "Translation, encryption, compression",
      },
      detail: {
        ar: "تحوّل البيانات إلى صيغة يفهمها الطرف الآخر: ترميز النصوص، تشفير TLS، وضغط المحتوى. في نموذج TCP/IP تُدمج هذه الطبقة مع طبقة التطبيق.",
        en: "Converts data into a format the other side understands: text encoding, TLS encryption, and compression. In TCP/IP this layer merges into Application.",
      },
      examples: ["TLS", "UTF-8", "JPEG", "gzip"],
      hue: 240,
    },
    {
      id: "session",
      label: { ar: "5 · الجلسة (Session)", en: "5 · Session" },
      role: {
        ar: "فتح الحوار وإدارته وإغلاقه",
        en: "Opens, manages, closes the dialogue",
      },
      detail: {
        ar: "تنظّم الحوار بين الطرفين: من يتكلم ومتى، ونقاط الحفظ للاستئناف بعد انقطاع. في TCP/IP تُدمج أيضًا مع طبقة التطبيق.",
        en: "Organises the dialogue between both sides: who speaks when, and checkpoints to resume after a drop. In TCP/IP it also merges into Application.",
      },
      examples: ["RPC", "NetBIOS", "SIP"],
      hue: 215,
    },
    {
      id: "transport",
      label: { ar: "4 · النقل (Transport)", en: "4 · Transport" },
      role: {
        ar: "التسليم من برنامج إلى برنامج",
        en: "Program-to-program delivery",
      },
      detail: {
        ar: "تقسّم البيانات إلى مقاطع (Segments)، وترقّمها، وتستخدم المنافذ (Ports) لتصل إلى البرنامج الصحيح. TCP يضمن الوصول والترتيب، وUDP يفضّل السرعة دون ضمانات.",
        en: "Splits data into segments, numbers them, and uses ports so data reaches the right program. TCP guarantees delivery and order; UDP favours speed without guarantees.",
      },
      examples: ["TCP", "UDP", "Ports 80/443/53"],
      hue: 190,
    },
    {
      id: "network",
      label: { ar: "3 · الشبكة (Network)", en: "3 · Network" },
      role: {
        ar: "العنونة والتوجيه بين الشبكات",
        en: "Addressing and routing between networks",
      },
      detail: {
        ar: "تغلّف المقاطع في حزم (Packets) تحمل عنوان IP للمصدر والوجهة، وتختار الموجّهات (Routers) أفضل مسار عبر الشبكات حتى تصل الحزمة إلى شبكة المستقبِل.",
        en: "Wraps segments into packets carrying source and destination IP addresses, and routers pick the best path across networks until the packet reaches the receiver's network.",
      },
      examples: ["IPv4 / IPv6", "ICMP", "Routers"],
      hue: 160,
    },
    {
      id: "datalink",
      label: { ar: "2 · ربط البيانات (Data Link)", en: "2 · Data Link" },
      role: {
        ar: "التسليم داخل الشبكة المحلية",
        en: "Delivery inside the local network",
      },
      detail: {
        ar: "تغلّف الحزم في إطارات (Frames) تحمل عنوان MAC، وتدير الوصول إلى الوسط المحلي واكتشاف الأخطاء. المحوّل (Switch) يعمل في هذه الطبقة.",
        en: "Wraps packets into frames carrying MAC addresses, manages access to the local medium, and detects errors. The switch works at this layer.",
      },
      examples: ["Ethernet", "Wi-Fi 802.11", "MAC", "Switch"],
      hue: 130,
    },
    {
      id: "physical",
      label: { ar: "1 · الفيزيائية (Physical)", en: "1 · Physical" },
      role: {
        ar: "البِتّات على السلك أو الهواء",
        en: "Bits on the wire or the air",
      },
      detail: {
        ar: "تحوّل الإطارات إلى إشارات كهربائية أو ضوئية أو لاسلكية: بِتّات (Bits) تسافر فعليًا عبر الكابل أو الألياف أو الهواء حتى الطرف الآخر.",
        en: "Turns frames into electrical, optical, or radio signals: bits that physically travel over cable, fibre, or air to the other side.",
      },
      examples: ["Cables", "Fibre", "Radio waves"],
      hue: 95,
    },
  ],
  steps: [
    {
      title: {
        ar: "1 · الطلب يولد في التطبيق",
        en: "1 · The request is born in the app",
      },
      body: {
        ar: "تكتب عنوان موقع في المتصفح، فيُنشئ طلب HTTP. البيانات الآن مجرد رسالة مفهومة للبرنامج.",
        en: "You type a site address and the browser creates an HTTP request. Right now the data is just a message the program understands.",
      },
      nodeIndex: 0,
      payload: "HTTP request",
    },
    {
      title: { ar: "2 · التشفير والجلسة", en: "2 · Encryption and session" },
      body: {
        ar: "يُشفَّر الطلب بـTLS ويُدار الحوار مع الخادم، فلا يستطيع أي وسيط قراءة محتواه.",
        en: "TLS encrypts the request and the dialogue with the server is managed, so no intermediary can read its content.",
      },
      nodeIndex: 1,
      payload: "TLS record",
    },
    {
      title: {
        ar: "3 · التقطيع والترقيم",
        en: "3 · Segmentation and numbering",
      },
      body: {
        ar: "يقسّم TCP البيانات إلى مقاطع مرقّمة ويضيف منفذ الوجهة 443 ليعرف الخادم أي برنامج يستقبلها.",
        en: "TCP splits the data into numbered segments and adds destination port 443 so the server knows which program receives it.",
      },
      nodeIndex: 3,
      payload: "TCP segment",
    },
    {
      title: { ar: "4 · العنونة والتوجيه", en: "4 · Addressing and routing" },
      body: {
        ar: "يُغلَّف المقطع في حزمة IP تحمل عنوانك وعنوان الخادم، وتبدأ الموجّهات بتمريرها شبكةً بعد شبكة.",
        en: "The segment is wrapped in an IP packet with your address and the server's, and routers start forwarding it network by network.",
      },
      nodeIndex: 4,
      payload: "IP packet",
    },
    {
      title: { ar: "5 · الإطار المحلي", en: "5 · The local frame" },
      body: {
        ar: "داخل شبكتك المحلية تُغلَّف الحزمة في إطار Ethernet يحمل عنوان MAC لبوابتك الافتراضية.",
        en: "Inside your local network the packet is wrapped in an Ethernet frame carrying your default gateway's MAC address.",
      },
      nodeIndex: 5,
      payload: "Ethernet frame",
    },
    {
      title: { ar: "6 · بِتّات على السلك", en: "6 · Bits on the wire" },
      body: {
        ar: "يتحول الإطار إلى إشارات تسافر عبر الكابل أو الهواء. اكتمل التغليف (Encapsulation).",
        en: "The frame becomes signals travelling over cable or air. Encapsulation is complete.",
      },
      nodeIndex: 6,
      payload: "10110100…",
    },
    {
      title: {
        ar: "7 · فك التغليف عند الخادم",
        en: "7 · Decapsulation at the server",
      },
      body: {
        ar: "يصعد الخادم بالبيانات طبقةً طبقة: يزيل كل غلاف ويتحقق منه حتى يصل طلب HTTP الأصلي إلى برنامج الويب.",
        en: "The server climbs layer by layer, removing and checking each wrapper until the original HTTP request reaches the web program.",
      },
      nodeIndex: 0,
      payload: "HTTP request ✓",
    },
  ],
};

const packetJourney: LessonInteractive = {
  title: {
    ar: "رحلة البيانات عبر الشبكة (Data Journey Simulation)",
    en: "The data journey across the network",
  },
  intro: {
    ar: "شغّل المحاكاة وتتبّع حزمة واحدة من جهازك حتى الخادم: كل محطة تضيف غلافها أو تقرأه، وهذا هو جوهر عمل الشبكات.",
    en: "Play the simulation and follow one packet from your device to the server: each station adds or reads its wrapper — the heart of how networks work.",
  },
  layout: "topology",
  nodes: [
    {
      id: "device",
      icon: "pc",
      label: { ar: "جهازك (Your Device)", en: "Your Device" },
      role: { ar: "حيث تولد البيانات", en: "Where data is born" },
      detail: {
        ar: "يُنشئ التطبيق البيانات ويغلّفها نظام التشغيل بعناوين المنافذ وIP وMAC قبل خروجها من بطاقة الشبكة.",
        en: "The app creates the data and the OS wraps it with port, IP, and MAC addresses before it leaves the network card.",
      },
      examples: ["192.168.1.10", "MAC AA:BB:CC"],
      hue: 265,
    },
    {
      id: "switch",
      icon: "switch",
      label: { ar: "المحوّل (Switch)", en: "Switch" },
      role: {
        ar: "يوزّع داخل الشبكة المحلية",
        en: "Distributes inside the LAN",
      },
      detail: {
        ar: "يقرأ عنوان MAC في الإطار ويرسله إلى المنفذ الصحيح فقط، فلا تصل بياناتك إلى كل الأجهزة.",
        en: "Reads the MAC address in the frame and sends it only to the right port, so your data does not reach every device.",
      },
      examples: ["Layer 2", "MAC table"],
      hue: 215,
    },
    {
      id: "router",
      icon: "router",
      label: { ar: "الموجّه (Router)", en: "Router" },
      role: { ar: "بوابتك إلى الإنترنت", en: "Your gateway to the internet" },
      detail: {
        ar: "يقرأ عنوان IP للوجهة، ويترجم عنوانك الخاص إلى عنوان عام (NAT)، ثم يمرّر الحزمة إلى شبكة مزوّد الخدمة.",
        en: "Reads the destination IP, translates your private address to a public one (NAT), then forwards the packet to the ISP network.",
      },
      examples: ["NAT", "192.168.1.1"],
      hue: 175,
    },
    {
      id: "isp",
      icon: "cloud",
      label: { ar: "مزود الخدمة (ISP)", en: "ISP" },
      role: { ar: "شبكات وسيطة متسلسلة", en: "A chain of transit networks" },
      detail: {
        ar: "تتنقل الحزمة عبر موجّهات كثيرة، وكل موجّه يختار الخطوة التالية الأقرب إلى الوجهة دون أن يعرف الرحلة كاملة.",
        en: "The packet hops across many routers; each picks the next step closer to the destination without knowing the whole journey.",
      },
      examples: ["BGP", "Hops"],
      hue: 140,
    },
    {
      id: "server",
      icon: "server",
      label: { ar: "الخادم (Server)", en: "Server" },
      role: { ar: "يفك الأغلفة ويرد", en: "Unwraps and replies" },
      detail: {
        ar: "يفك الخادم الأغلفة طبقةً طبقة، يعالج الطلب، ثم يرسل الرد في رحلة عكسية تحمل عنوانك وجهةً لها.",
        en: "The server unwraps layer by layer, processes the request, then sends the reply on the reverse journey addressed back to you.",
      },
      examples: ["HTTPS 443", "Response"],
      hue: 100,
    },
  ],
  steps: [
    {
      title: { ar: "1 · الانطلاق من جهازك", en: "1 · Leaving your device" },
      body: {
        ar: "تخرج الحزمة من بطاقة الشبكة داخل إطار موجّه إلى الموجّه، لأن الخادم خارج شبكتك المحلية.",
        en: "The packet leaves the network card inside a frame addressed to the router, because the server is outside your LAN.",
      },
      nodeIndex: 0,
      payload: "Packet →",
    },
    {
      title: {
        ar: "2 · المحوّل يسلّم محليًا",
        en: "2 · The switch delivers locally",
      },
      body: {
        ar: "يعرف المحوّل من جدول MAC أي منفذ يقود إلى الموجّه، فيرسل الإطار إليه وحده.",
        en: "The switch knows from its MAC table which port leads to the router and sends the frame only there.",
      },
      nodeIndex: 1,
      payload: "Frame →",
    },
    {
      title: {
        ar: "3 · الموجّه يترجم ويمرّر",
        en: "3 · The router translates and forwards",
      },
      body: {
        ar: "يستبدل NAT عنوانك الخاص بعنوان عام، وتصبح الحزمة جاهزة للسفر في الإنترنت.",
        en: "NAT swaps your private address for a public one, and the packet is ready to travel the internet.",
      },
      nodeIndex: 2,
      payload: "NAT ✓",
    },
    {
      title: { ar: "4 · قفزات عبر الشبكات", en: "4 · Hopping across networks" },
      body: {
        ar: "كل موجّه وسيط يقرأ عنوان الوجهة ويمرّر الحزمة خطوة أقرب، حتى تصل إلى شبكة الخادم.",
        en: "Each transit router reads the destination and forwards the packet one step closer, until it reaches the server's network.",
      },
      nodeIndex: 3,
      payload: "Hop · Hop · Hop",
    },
    {
      title: { ar: "5 · الوصول والرد", en: "5 · Arrival and reply" },
      body: {
        ar: "يعالج الخادم طلبك ويرسل الرد، فيعود عبر الطريق نفسه تقريبًا حتى يظهر في متصفحك خلال أجزاء من الثانية.",
        en: "The server processes your request and replies; the response travels back and appears in your browser within fractions of a second.",
      },
      nodeIndex: 4,
      payload: "200 OK ✓",
    },
  ],
};

const fhs: LessonInteractive = {
  title: {
    ar: "استكشف شجرة الملفات تفاعليًا (Filesystem Tree Explorer)",
    en: "Explore the filesystem tree interactively",
  },
  intro: {
    ar: "انقر أي مجلد لتعرف ما يعيش فيه ولماذا، ثم تتبّع رحلة تشغيل أمر واحد عبر الشجرة من الجذر حتى التنفيذ.",
    en: "Click any directory to learn what lives there and why, then trace one command's journey through the tree from root to execution.",
  },
  layout: "tree",
  nodes: [
    {
      id: "root",
      label: { ar: "/ الجذر (Root)", en: "/ Root" },
      role: { ar: "بداية كل المسارات", en: "Start of every path" },
      detail: {
        ar: "كل شيء في لينكس شجرة واحدة تبدأ من /. لا توجد أحرف أقراص؛ حتى الأقراص الخارجية تُركّب (Mount) داخل هذه الشجرة.",
        en: "Everything in Linux is one tree starting at /. There are no drive letters; even external disks mount inside this tree.",
      },
      examples: ["/", "ls /"],
      hue: 265,
    },
    {
      id: "etc",
      label: { ar: "/etc الإعدادات (Configuration)", en: "/etc Configuration" },
      role: { ar: "ملفات إعداد النظام", en: "System configuration files" },
      detail: {
        ar: "إعدادات النظام والخدمات كنصوص قابلة للتحرير: الشبكة والمستخدمون والخدمات. تعديلها يحتاج غالبًا صلاحيات الجذر.",
        en: "System and service settings as editable text: networking, users, services. Editing usually needs root privileges.",
      },
      examples: ["/etc/passwd", "/etc/hosts"],
      hue: 230,
    },
    {
      id: "home",
      label: { ar: "/home المستخدمون (Home)", en: "/home Users" },
      role: { ar: "ملفات كل مستخدم الشخصية", en: "Each user's personal files" },
      detail: {
        ar: "لكل مستخدم مجلد شخصي يملكه ويتحكم فيه: مستنداته وإعداداته الخاصة، دون الحاجة لصلاحيات إدارية.",
        en: "Each user owns a personal directory: documents and personal settings, no admin rights needed.",
      },
      examples: ["/home/you", "~"],
      hue: 200,
    },
    {
      id: "usr",
      label: { ar: "/usr البرامج (Programs)", en: "/usr Programs" },
      role: {
        ar: "البرامج والمكتبات المثبتة",
        en: "Installed programs and libraries",
      },
      detail: {
        ar: "معظم البرامج المثبتة من مدير الحزم تعيش هنا: التنفيذيات في /usr/bin والمكتبات في /usr/lib والبيانات المشتركة في /usr/share.",
        en: "Most package-installed programs live here: executables in /usr/bin, libraries in /usr/lib, shared data in /usr/share.",
      },
      examples: ["/usr/bin", "/usr/lib"],
      hue: 170,
    },
    {
      id: "var",
      label: {
        ar: "/var البيانات المتغيرة (Variable)",
        en: "/var Variable data",
      },
      role: { ar: "السجلات وقواعد البيانات", en: "Logs and databases" },
      detail: {
        ar: "بيانات تنمو وتتغير أثناء التشغيل: سجلات النظام في /var/log، وبيانات الخدمات وقواعد البيانات، وذاكرة الحزم المؤقتة.",
        en: "Data that grows and changes while running: system logs in /var/log, service and database data, and package caches.",
      },
      examples: ["/var/log", "/var/lib"],
      hue: 140,
    },
    {
      id: "proc",
      label: { ar: "/proc النواة الحية (Kernel)", en: "/proc Live kernel" },
      role: { ar: "نافذة على حالة النظام", en: "A window into system state" },
      detail: {
        ar: "نظام ملفات افتراضي تولّده النواة لحظيًا: كل عملية لها مجلد برقمها، وملفات تعرض الذاكرة والمعالج. لا يستهلك مساحة على القرص.",
        en: "A virtual filesystem generated live by the kernel: every process has a numbered directory, and files expose memory and CPU. It uses no disk space.",
      },
      examples: ["/proc/cpuinfo", "/proc/meminfo"],
      hue: 110,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تكتب الأمر", en: "1 · You type the command" },
      body: {
        ar: "تكتب ls في الطرفية وأنت داخل مجلدك الشخصي /home. الصدفة (Shell) تبحث عن البرنامج في مسارات PATH.",
        en: "You type ls in the terminal from your /home directory. The shell searches for the program in the PATH directories.",
      },
      nodeIndex: 2,
      payload: "$ ls",
    },
    {
      title: { ar: "2 · العثور على البرنامج", en: "2 · Finding the program" },
      body: {
        ar: "يُوجد الملف التنفيذي في /usr/bin/ls، فتقرأ النواة تعليماته وتبدأ عملية جديدة.",
        en: "The executable is found at /usr/bin/ls; the kernel reads its instructions and starts a new process.",
      },
      nodeIndex: 3,
      payload: "/usr/bin/ls",
    },
    {
      title: { ar: "3 · قراءة الإعدادات", en: "3 · Reading configuration" },
      body: {
        ar: "قد يقرأ البرنامج إعدادات من /etc أو من مجلدك الشخصي لتحديد الألوان والسلوك.",
        en: "The program may read settings from /etc or your home directory to decide colours and behaviour.",
      },
      nodeIndex: 1,
      payload: "config",
    },
    {
      title: {
        ar: "4 · العملية تعيش في /proc",
        en: "4 · The process lives in /proc",
      },
      body: {
        ar: "أثناء التشغيل يظهر للعملية مجلد برقمها في /proc يعرض حالتها وملفاتها المفتوحة لحظة بلحظة.",
        en: "While running, the process gets a numbered directory in /proc showing its state and open files in real time.",
      },
      nodeIndex: 5,
      payload: "/proc/1234",
    },
    {
      title: { ar: "5 · النتيجة والسجل", en: "5 · Output and logging" },
      body: {
        ar: "تظهر النتيجة في الطرفية، وقد تُكتب أحداث مهمة في سجلات /var/log للرجوع إليها لاحقًا.",
        en: "The result appears in the terminal, and important events may be written to /var/log for later review.",
      },
      nodeIndex: 4,
      payload: "output ✓",
    },
  ],
};

const pipes: LessonInteractive = {
  title: {
    ar: "محاكاة الأنابيب الحية (Live Pipeline Simulation)",
    en: "Live pipeline simulation",
  },
  intro: {
    ar: "تتبّع البيانات وهي تتدفق عبر الأنابيب (Pipes): كل أمر صغير يفعل شيئًا واحدًا بإتقان ويمرّر نتيجته إلى الأمر التالي.",
    en: "Watch data flow through pipes: each small command does one thing well and passes its output to the next.",
  },
  layout: "flow",
  nodes: [
    {
      id: "cat",
      label: { ar: "cat القراءة (Read)", en: "cat Read" },
      role: { ar: "يقرأ الملف كاملًا", en: "Reads the whole file" },
      detail: {
        ar: "يبدأ خط الأنابيب بقراءة ملف السجل كاملًا وتمرير كل سطر إلى الأمر التالي عبر الأنبوب |.",
        en: "The pipeline starts by reading the whole log file and passing every line through the pipe | to the next command.",
      },
      examples: ["cat access.log"],
      hue: 265,
    },
    {
      id: "grep",
      label: { ar: "grep التصفية (Filter)", en: "grep Filter" },
      role: { ar: "يبقي الأسطر المطابقة فقط", en: "Keeps only matching lines" },
      detail: {
        ar: "يمرّر grep الأسطر التي تحتوي كلمة ERROR فقط ويحذف الباقي، فتتقلص البيانات من آلاف الأسطر إلى عشرات.",
        en: "grep passes only lines containing ERROR and drops the rest, shrinking thousands of lines down to dozens.",
      },
      examples: ["grep ERROR"],
      hue: 220,
    },
    {
      id: "awk",
      label: { ar: "awk الاستخراج (Extract)", en: "awk Extract" },
      role: { ar: "يقتطع العمود المطلوب", en: "Cuts the needed column" },
      detail: {
        ar: "يستخرج awk عمود عنوان IP من كل سطر خطأ، فيتحول النص الحر إلى قائمة عناوين نظيفة.",
        en: "awk extracts the IP address column from each error line, turning free text into a clean list of addresses.",
      },
      examples: ["awk '{print $1}'"],
      hue: 180,
    },
    {
      id: "sort",
      label: { ar: "sort الترتيب (Sort)", en: "sort Sort" },
      role: { ar: "يجمع المتشابهات معًا", en: "Groups identical lines" },
      detail: {
        ar: "يرتّب sort العناوين أبجديًا فتتجاور النسخ المتكررة، تمهيدًا لعدّها في الخطوة التالية.",
        en: "sort orders the addresses so duplicates sit side by side, ready to be counted next.",
      },
      examples: ["sort"],
      hue: 145,
    },
    {
      id: "uniq",
      label: { ar: "uniq -c العدّ (Count)", en: "uniq -c Count" },
      role: { ar: "يعدّ كل عنوان", en: "Counts each address" },
      detail: {
        ar: "يعدّ uniq -c تكرار كل عنوان، فتعرف فورًا أي عنوان يسبب أكثر الأخطاء. سطر واحد حلّ مشكلة كاملة.",
        en: "uniq -c counts each address, instantly showing which one causes the most errors. One line solved a whole problem.",
      },
      examples: ["uniq -c | sort -nr"],
      hue: 105,
    },
  ],
  steps: [
    {
      title: { ar: "1 · آلاف الأسطر تدخل", en: "1 · Thousands of lines enter" },
      body: {
        ar: "يقرأ cat ملف السجل: 50,000 سطر من الطلبات الناجحة والفاشلة معًا.",
        en: "cat reads the log file: 50,000 lines of successful and failed requests mixed together.",
      },
      nodeIndex: 0,
      payload: "50,000 lines",
    },
    {
      title: { ar: "2 · التصفية على الأخطاء", en: "2 · Filtering to errors" },
      body: {
        ar: "يبقي grep 320 سطر خطأ فقط، ويختفي الباقي من التدفق.",
        en: "grep keeps only 320 error lines; the rest vanishes from the stream.",
      },
      nodeIndex: 1,
      payload: "320 lines",
    },
    {
      title: { ar: "3 · استخراج العناوين", en: "3 · Extracting addresses" },
      body: {
        ar: "يقتطع awk عنوان IP من كل سطر، فتصبح البيانات قائمة عناوين فقط.",
        en: "awk cuts the IP from each line, leaving a pure list of addresses.",
      },
      nodeIndex: 2,
      payload: "320 IPs",
    },
    {
      title: { ar: "4 · التجميع بالترتيب", en: "4 · Grouping by sorting" },
      body: {
        ar: "تتجاور العناوين المتكررة بعد الترتيب، جاهزة للعدّ.",
        en: "Duplicates now sit together after sorting, ready to count.",
      },
      nodeIndex: 3,
      payload: "sorted",
    },
    {
      title: { ar: "5 · الإجابة النهائية", en: "5 · The final answer" },
      body: {
        ar: "يعدّ uniq -c كل عنوان: العنوان الأعلى تسبب في 140 خطأ. وجدت المشكلة بسطر واحد.",
        en: "uniq -c counts each address: the top one caused 140 errors. You found the problem in one line.",
      },
      nodeIndex: 4,
      payload: "140 × 203.0.113.7 ✓",
    },
  ],
};

// CCNA Packet Tracer-style process simulations: one per lesson.

const ccnaCcnaRoadmapComponentsTopologies: LessonInteractive = {
  title: {
    ar: "محاكاة طوبولوجيا شركة (Company Topology Simulation)",
    en: "Company topology simulation",
  },
  intro: {
    ar: "انقر كل جهاز ثم شغّل رحلة طلب من حاسوب مبيعات إلى خادم وإنترنت عبر أجهزة الشركة.",
    en: "Click each device, then play a request journey from a sales PC to server and internet.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "حاسوب مبيعات (PC-Sales)", en: "PC-Sales" },
      role: { ar: "مصدر الطلب", en: "Request source" },
      detail: {
        ar: "يبدأ الطلب بعنوان IP وماك ويعرف بوابته فقط للخارج.",
        en: "Starts request with IP/MAC, knows only its gateway outward.",
      },
      examples: ["192.168.10.50", "GW .1"],
      hue: 210,
    },
    {
      id: "n1",
      label: { ar: "محوّل وصول (Access Switch)", en: "Access switch" },
      role: { ar: "تمرير MAC داخل VLAN", en: "MAC forwarding in VLAN" },
      detail: {
        ar: "يمرر الإطار بجدول MAC إلى منفذ التوزيع.",
        en: "Forwards frame by MAC table to distribution port.",
      },
      examples: ["show mac address-table"],
      hue: 245,
    },
    {
      id: "n2",
      label: { ar: "محوّل توزيع L3 (Distribution)", en: "Distribution L3" },
      role: { ar: "توجيه بين VLANs", en: "Inter-VLAN routing" },
      detail: {
        ar: "SVI بوابات أقسام وسياسات بينها.",
        en: "Department SVI gateways and inter-policy.",
      },
      examples: ["SVI Vlan10 .1"],
      hue: 280,
    },
    {
      id: "n3",
      label: { ar: "موجّه حدودي (Edge Router)", en: "Edge router" },
      role: { ar: "NAT وافتراضي مزوّد", en: "NAT and provider default" },
      detail: {
        ar: "يترجم خاصًا لعام ويخرج افتراضيًا للمزوّد.",
        en: "Translates private to public, defaults to provider.",
      },
      examples: ["PAT overload"],
      hue: 315,
    },
    {
      id: "n4",
      label: { ar: "إنترنت/خادم (Internet/Server)", en: "Internet/Server" },
      role: { ar: "وجهة نهائية", en: "Final destination" },
      detail: {
        ar: "يرد على عنوان عام مترجم فيعود الجدول للخاص.",
        en: "Replies to translated public address, table maps back private.",
      },
      examples: ["203.0.113.2"],
      hue: 350,
    },
  ],
  steps: [
    {
      title: { ar: "1 · طلب يولد", en: "1 · Request born" },
      body: {
        ar: "حاسوب يغلّف طلب HTTPS لبوابته.",
        en: "PC encapsulates HTTPS request to gateway.",
      },
      nodeIndex: 0,
      payload: "HTTPS request",
    },
    {
      title: { ar: "2 · تبديل محلي", en: "2 · Local switching" },
      body: {
        ar: "محوّل وصول يمرر بMAC داخل VLAN مبيعات.",
        en: "Access switch forwards by MAC in sales VLAN.",
      },
      nodeIndex: 1,
      payload: "Frame",
    },
    {
      title: { ar: "3 · توجيه وسياسة", en: "3 · Routing and policy" },
      body: {
        ar: "توزيع يوجّه ويطبق ACL أقسام.",
        en: "Distribution routes and applies department ACL.",
      },
      nodeIndex: 2,
      payload: "Packet",
    },
    {
      title: { ar: "4 · ترجمة وخروج", en: "4 · Translate and exit" },
      body: {
        ar: "حدودي PAT ثم مزوّد لخادم ورد عكسي.",
        en: "Edge PAT then provider to server, reverse reply.",
      },
      nodeIndex: 3,
      payload: "PAT session",
    },
  ],
};

const ccnaOsiTcpipEncapsulationTransport: LessonInteractive = {
  title: {
    ar: "محاكاة تغليف (Encapsulation Simulation)",
    en: "Encapsulation simulation",
  },
  intro: {
    ar: "تتبع بيانات تنزل طبقات مقطعًا وحزمة وإطارًا وبتات ثم تصعد عند مستقبِل.",
    en: "Trace data descending segment/packet/frame/bits then ascending at receiver.",
  },
  layout: "stack",
  nodes: [
    {
      id: "n0",
      label: { ar: "تطبيق (Application)", en: "Application" },
      role: { ar: "طلب HTTPS", en: "HTTPS request" },
      detail: {
        ar: "بيانات برنامج بلا عناوين شبكة بعد.",
        en: "Program data, no network addresses yet.",
      },
      examples: ["HTTPS 443"],
      hue: 160,
    },
    {
      id: "n1",
      label: { ar: "نقل TCP (Transport)", en: "Transport TCP" },
      role: { ar: "مقطع ومنافذ وموثوقية", en: "Segment, ports, reliability" },
      detail: {
        ar: "منفذ مصدر ديناميكي ووجهة 443 وأرقام تسلسل.",
        en: "Dynamic source port, destination 443, sequence numbers.",
      },
      examples: ["SYN", "ACK"],
      hue: 195,
    },
    {
      id: "n2",
      label: { ar: "شبكة IP (Network)", en: "Network IP" },
      role: { ar: "حزمة مصدر ووجهة", en: "Packet source/destination" },
      detail: {
        ar: "IP ثابت طرف لطرف غالبًا عبر قفزات.",
        en: "IP mostly end-to-end across hops.",
      },
      examples: ["192.168.10.50 -> server"],
      hue: 230,
    },
    {
      id: "n3",
      label: { ar: "ربط بيانات (Data Link)", en: "Data Link" },
      role: { ar: "إطار MAC بوابة", en: "Frame gateway MAC" },
      detail: {
        ar: "MAC وجهة بوابة محلية يتغير كل قفزة.",
        en: "Destination MAC local gateway changes per hop.",
      },
      examples: ["dst MAC = gateway"],
      hue: 265,
    },
    {
      id: "n4",
      label: { ar: "فيزيائية (Physical)", en: "Physical" },
      role: { ar: "بتات سلك/هواء", en: "Bits wire/air" },
      detail: {
        ar: "إشارات تسافر فعليًا وسطًا فيزيائيًا.",
        en: "Signals physically travel the medium.",
      },
      examples: ["Bits"],
      hue: 300,
    },
  ],
  steps: [
    {
      title: { ar: "1 · بيانات تطبيق", en: "1 · App data" },
      body: {
        ar: "طلب HTTPS يولد متصفحًا.",
        en: "HTTPS request born in browser.",
      },
      nodeIndex: 0,
      payload: "HTTP data",
    },
    {
      title: { ar: "2 · مقطع TCP", en: "2 · TCP segment" },
      body: {
        ar: "منافذ وتسلسل وموثوقية تضاف.",
        en: "Ports, sequence, reliability added.",
      },
      nodeIndex: 1,
      payload: "Segment :51024->443",
    },
    {
      title: { ar: "3 · حزمة IP", en: "3 · IP packet" },
      body: {
        ar: "عناوين مصدر ووجهة توجه قفزات.",
        en: "Source/destination addresses route hops.",
      },
      nodeIndex: 2,
      payload: "Packet",
    },
    {
      title: { ar: "4 · إطار وبتات", en: "4 · Frame and bits" },
      body: {
        ar: "MAC بوابة ثم إشارات سلك ومستقبِل يفك عكسًا.",
        en: "Gateway MAC then wire signals; receiver decapsulates reverse.",
      },
      nodeIndex: 3,
      payload: "Frame -> Bits",
    },
  ],
};

const ccnaCablingInterfacesPhysical: LessonInteractive = {
  title: {
    ar: "محاكاة رابط فيزيائي (Physical Link Simulation)",
    en: "Physical link simulation",
  },
  intro: {
    ar: "اختر وسطًا وتفاوض سرعة وازدواجًا واقرأ أخطاء واجهة وPoE.",
    en: "Choose media, negotiate speed/duplex, read interface errors and PoE.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "حاسوب/نقطة وصول (Endpoint)", en: "Endpoint" },
      role: { ar: "جهاز طرفي PoE محتمل", en: "Endpoint possible PoE" },
      detail: {
        ar: "نقطة سقف تحتاج بيانات وطاقة كابلًا واحدًا.",
        en: "Ceiling AP needs data and power one cable.",
      },
      examples: ["802.3at 30W"],
      hue: 265,
    },
    {
      id: "n1",
      label: { ar: "كابل Cat6a (Copper)", en: "Cat6a copper" },
      role: { ar: "حتى 100م 10G", en: "To 100m 10G" },
      detail: {
        ar: "تجاوز حد يعني أخطاء واهتزاز رابط.",
        en: "Exceeding limit means errors and link flap.",
      },
      examples: ["<=100m"],
      hue: 300,
    },
    {
      id: "n2",
      label: { ar: "تفاوض تلقائي (Autonegotiation)", en: "Autonegotiation" },
      role: { ar: "سرعة وازدواج طرفان", en: "Speed/duplex both ends" },
      detail: {
        ar: "خلط يدوي/تلقائي يوقع نصف ازدواج وتصادمات متأخرة.",
        en: "Manual/auto mix falls half-duplex, late collisions.",
      },
      examples: ["Full duplex"],
      hue: 335,
    },
    {
      id: "n3",
      label: { ar: "منفذ محوّل (Switch Port)", en: "Switch port" },
      role: { ar: "حالة وأخطاء وPoE", en: "State, errors, PoE" },
      detail: {
        ar: "show interfaces وpower inline يكشفان صحة رابط.",
        en: "show interfaces and power inline reveal link health.",
      },
      examples: ["show power inline"],
      hue: 10,
    },
  ],
  steps: [
    {
      title: { ar: "1 · وسط يختار", en: "1 · Media chosen" },
      body: {
        ar: "مسافة وسرعة وطاقة تقرر نحاسًا أو أليافًا.",
        en: "Distance/speed/power decide copper or fiber.",
      },
      nodeIndex: 1,
      payload: "Cat6a 40m",
    },
    {
      title: { ar: "2 · تفاوض يبدأ", en: "2 · Negotiation starts" },
      body: {
        ar: "طرفان يتفقان سرعة وازدواجًا كاملًا.",
        en: "Both ends agree speed and full duplex.",
      },
      nodeIndex: 2,
      payload: "1G Full",
    },
    {
      title: { ar: "3 · رابط يصعد", en: "3 · Link up" },
      body: {
        ar: "منفذ up/up وPoE يغذي نقطة وصول.",
        en: "Port up/up, PoE feeds access point.",
      },
      nodeIndex: 3,
      payload: "up/up 15.4W",
    },
    {
      title: { ar: "4 · أخطاء تراقب", en: "4 · Errors watched" },
      body: {
        ar: "CRC وتصادمات متأخرة صفر يعني رابطًا سليمًا.",
        en: "Zero CRC/late collisions means healthy link.",
      },
      nodeIndex: 3,
      payload: "0 errors",
    },
  ],
};

const ccnaIosCliInitialConfiguration: LessonInteractive = {
  title: {
    ar: "محاكاة أوضاع IOS (IOS Modes Simulation)",
    en: "IOS modes simulation",
  },
  intro: {
    ar: "اصعد سلّم أوضاع من مستخدم لتهيئة واجهة ثم تحقق واحفظ.",
    en: "Climb mode ladder user to interface config, then verify and save.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "مستخدم > (User EXEC)", en: "User EXEC >" },
      role: { ar: "عرض محدود", en: "Limited viewing" },
      detail: {
        ar: "بداية جلسة وحدة تحكم/SSH.",
        en: "Console/SSH session start.",
      },
      examples: ["enable"],
      hue: 25,
    },
    {
      id: "n1",
      label: { ar: "مميز # (Privileged)", en: "Privileged #" },
      role: { ar: "عرض كامل إدارة", en: "Full viewing/management" },
      detail: {
        ar: "show وحفظ وإعادة تشغيل بحذر.",
        en: "Show, save, careful reload.",
      },
      examples: ["show ip interface brief"],
      hue: 60,
    },
    {
      id: "n2",
      label: { ar: "تهيئة عامة (Global Config)", en: "Global config" },
      role: { ar: "تغيير جهاز كله", en: "Device-wide change" },
      detail: {
        ar: "اسم وسر ولافتة ومستخدمون.",
        en: "Hostname, secret, banner, users.",
      },
      examples: ["hostname HQ-R1"],
      hue: 95,
    },
    {
      id: "n3",
      label: { ar: "واجهة (Interface Config)", en: "Interface config" },
      role: { ar: "عنوان ووصف وفتح", en: "Address, description, open" },
      detail: {
        ar: "IP وno shutdown ووصف وجهة.",
        en: "IP, no shutdown, destination description.",
      },
      examples: ["no shutdown"],
      hue: 130,
    },
    {
      id: "n4",
      label: { ar: "حفظ NVRAM (Save)", en: "Save NVRAM" },
      role: { ar: "running إلى startup", en: "Running to startup" },
      detail: {
        ar: "بلا حفظ تهيئة RAM تضيع انقطاعًا.",
        en: "Unsaved RAM config lost on power cut.",
      },
      examples: ["copy run start"],
      hue: 165,
    },
  ],
  steps: [
    {
      title: { ar: "1 · دخول مستخدم", en: "1 · User entry" },
      body: { ar: "موجه > صلاحية محدودة.", en: "Prompt > limited privilege." },
      nodeIndex: 0,
      payload: "Router>",
    },
    {
      title: { ar: "2 · تفعيل مميز", en: "2 · Enable privileged" },
      body: {
        ar: "enable secret يفتح # إدارة.",
        en: "enable secret opens # management.",
      },
      nodeIndex: 1,
      payload: "Router#",
    },
    {
      title: { ar: "3 · تهيئة اسم وواجهة", en: "3 · Configure name/interface" },
      body: {
        ar: "global ثم interface عنوان وفتح.",
        en: "Global then interface address and open.",
      },
      nodeIndex: 3,
      payload: "192.168.10.1",
    },
    {
      title: { ar: "4 · تحقق وحفظ", en: "4 · Verify and save" },
      body: {
        ar: "show brief ثم copy startup بقاء إقلاع.",
        en: "show brief then copy startup survives boot.",
      },
      nodeIndex: 4,
      payload: "Saved",
    },
  ],
};

const ccnaIpv4AddressingSubnetting: LessonInteractive = {
  title: {
    ar: "محاكاة تقسيم فرعي (Subnetting Simulation)",
    en: "Subnetting simulation",
  },
  intro: {
    ar: "طبّق طريقة كتلة على عنوان وحدد شبكة وبثًا ومضيفين وبوابة.",
    en: "Apply block-size method to an address: network, broadcast, hosts, gateway.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "عنوان وبادئة (Address/Prefix)", en: "Address/prefix" },
      role: { ar: "172.16.40.77/26 مثال", en: "Example 172.16.40.77/26" },
      detail: {
        ar: "قناع 255.255.255.192 ثمانية مثيرة أخيرة.",
        en: "Mask 255.255.255.192, last octet interesting.",
      },
      examples: ["/26"],
      hue: 190,
    },
    {
      id: "n1",
      label: { ar: "حجم كتلة (Block Size)", en: "Block size" },
      role: { ar: "256-192=64", en: "256-192=64" },
      detail: {
        ar: "شبكات مضاعفات 64: 0 و64 و128 و192.",
        en: "Networks multiples of 64: 0, 64, 128, 192.",
      },
      examples: ["Block 64"],
      hue: 225,
    },
    {
      id: "n2",
      label: { ar: "شبكة (Network)", en: "Network" },
      role: { ar: "172.16.40.64", en: "172.16.40.64" },
      detail: {
        ar: "أكبر مضاعف لا يتجاوز 77.",
        en: "Largest multiple not exceeding 77.",
      },
      examples: [".64"],
      hue: 260,
    },
    {
      id: "n3",
      label: { ar: "بث ومضيفون (Broadcast/Hosts)", en: "Broadcast/hosts" },
      role: {
        ar: "بث .127 مضيفون .65-.126",
        en: "Broadcast .127 hosts .65-.126",
      },
      detail: {
        ar: "62 مضيفًا بوابة أول صالح .65.",
        en: "62 hosts, gateway first usable .65.",
      },
      examples: ["62 hosts"],
      hue: 295,
    },
  ],
  steps: [
    {
      title: { ar: "1 · قناع وكتلة", en: "1 · Mask and block" },
      body: { ar: "/26 قناع .192 كتلة 64.", en: "/26 mask .192 block 64." },
      nodeIndex: 1,
      payload: "Block 64",
    },
    {
      title: { ar: "2 · شبكة تقع", en: "2 · Locate network" },
      body: {
        ar: "77 بين 64 و127 شبكة .64.",
        en: "77 between 64 and 127, network .64.",
      },
      nodeIndex: 2,
      payload: "172.16.40.64/26",
    },
    {
      title: { ar: "3 · بث يحدد", en: "3 · Broadcast bounds" },
      body: {
        ar: "شبكة تالية .128 ناقص واحد بث .127.",
        en: "Next network .128 minus one broadcast .127.",
      },
      nodeIndex: 3,
      payload: "Broadcast .127",
    },
    {
      title: { ar: "4 · مضيفون وبوابة", en: "4 · Hosts and gateway" },
      body: {
        ar: ".65-.126 صالحون بوابة .65 عنوان .77 داخل.",
        en: ".65-.126 usable, gateway .65, .77 inside.",
      },
      nodeIndex: 3,
      payload: "Hosts .65-.126",
    },
  ],
};

const ccnaVlsmAddressPlanning: LessonInteractive = {
  title: { ar: "محاكاة VLSM (VLSM Simulation)", en: "VLSM simulation" },
  intro: {
    ar: "قسّم /24 احتياجات تنازلية كتلًا محاذاة بلا تداخل واحتياطي موثق.",
    en: "Carve a /24 descending needs aligned blocks, no overlap, documented reserve.",
  },
  layout: "tree",
  nodes: [
    {
      id: "n0",
      label: { ar: "شبكة أم /24 (Parent /24)", en: "Parent /24" },
      role: { ar: "192.168.50.0/24", en: "192.168.50.0/24" },
      detail: {
        ar: "256 عنوانًا أقسام مختلفة أحجام.",
        en: "256 addresses, differently sized departments.",
      },
      examples: ["256 addresses"],
      hue: 330,
    },
    {
      id: "n1",
      label: { ar: "أكبر 60 /26 (Largest /26)", en: "Largest 60 /26" },
      role: { ar: ".0-.63 بوابة .1", en: ".0-.63 gateway .1" },
      detail: {
        ar: "62 مضيفًا أول كتلة محاذاة.",
        en: "62 hosts first aligned block.",
      },
      examples: ["62 hosts"],
      hue: 5,
    },
    {
      id: "n2",
      label: { ar: "28 /27 ثم 12 /28", en: "28 /27 then 12 /28" },
      role: { ar: ".64-.95 ثم .96-.111", en: ".64-.95 then .96-.111" },
      detail: {
        ar: "تنازلي يحفظ محاذاة كتل تالية.",
        en: "Descending preserves next-block alignment.",
      },
      examples: ["30 + 14 hosts"],
      hue: 40,
    },
    {
      id: "n3",
      label: { ar: "رابط /30 واحتياطي", en: "Link /30 and reserve" },
      role: { ar: ".112-.115 احتياطي .116+", en: ".112-.115 reserve .116+" },
      detail: {
        ar: "موجّهان عنوانان وباقٍ نمو موثق.",
        en: "Two routers two addresses, rest documented growth.",
      },
      examples: ["Reserve"],
      hue: 75,
    },
  ],
  steps: [
    {
      title: { ar: "1 · رتب تنازليًا", en: "1 · Sort descending" },
      body: { ar: "60 ثم 28 ثم 12 ثم رابط 2.", en: "60, 28, 12, then link 2." },
      nodeIndex: 0,
      payload: "60>28>12>2",
    },
    {
      title: { ar: "2 · أكبر كتلة أولًا", en: "2 · Largest block first" },
      body: { ar: "/26 عند .0 محاذاة كاملة.", en: "/26 at .0 fully aligned." },
      nodeIndex: 1,
      payload: ".0/26",
    },
    {
      title: { ar: "3 · كتل أصغر تتبع", en: "3 · Smaller blocks follow" },
      body: {
        ar: "/27 .64 و/28 .96 بلا تداخل.",
        en: "/27 .64 and /28 .96 no overlap.",
      },
      nodeIndex: 2,
      payload: ".64/27 .96/28",
    },
    {
      title: { ar: "4 · رابط واحتياطي", en: "4 · Link and reserve" },
      body: {
        ar: "/30 .112 وباقٍ احتياطي موثق نموًا.",
        en: "/30 .112, remainder documented growth reserve.",
      },
      nodeIndex: 3,
      payload: "Reserve .116+",
    },
  ],
};

const ccnaIpv6AddressingSlaac: LessonInteractive = {
  title: {
    ar: "محاكاة SLAAC وNDP (SLAAC/NDP Simulation)",
    en: "SLAAC/NDP simulation",
  },
  intro: {
    ar: "جهاز يبني رابطًا محليًا ويستلم إعلان موجّه ويركّب عالميًا ويتحقق تكرارًا.",
    en: "Host builds link-local, receives router advertisement, forms global, checks duplication.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "جهاز جديد (New Host)", en: "New host" },
      role: { ar: "رابط محلي fe80 تلقائي", en: "Automatic fe80 link-local" },
      detail: {
        ar: "EUI-64 أو عشوائي معرف واجهة وDAD.",
        en: "EUI-64 or random interface ID plus DAD.",
      },
      examples: ["fe80::/10"],
      hue: 210,
    },
    {
      id: "n1",
      label: {
        ar: "طلب موجّه (Router Solicitation)",
        en: "Router solicitation",
      },
      role: { ar: "يسأل بوابة وبادئة", en: "Asks gateway/prefix" },
      detail: {
        ar: "ICMPv6 متعدد بث موجّهات محلية.",
        en: "ICMPv6 multicast to local routers.",
      },
      examples: ["RS"],
      hue: 245,
    },
    {
      id: "n2",
      label: {
        ar: "إعلان موجّه (Router Advertisement)",
        en: "Router advertisement",
      },
      role: {
        ar: "بادئة /64 بوابة رابط محلي",
        en: "/64 prefix link-local gateway",
      },
      detail: {
        ar: "أعلام تقرر SLAAC/DHCPv6 معلومات/حالة.",
        en: "Flags decide SLAAC/DHCPv6 info/stateful.",
      },
      examples: ["RA M/O flags"],
      hue: 280,
    },
    {
      id: "n3",
      label: { ar: "عنوان عالمي (Global Address)", en: "Global address" },
      role: { ar: "بادئة + معرف واجهة", en: "Prefix + interface ID" },
      detail: {
        ar: "DAD قبل استعمال ثم اتصال عالمي بلا NAT.",
        en: "DAD before use, then global connectivity no NAT.",
      },
      examples: ["2001:db8::/64"],
      hue: 315,
    },
  ],
  steps: [
    {
      title: { ar: "1 · رابط محلي يولد", en: "1 · Link-local born" },
      body: {
        ar: "fe80 معرف واجهة وتحقق تكرار.",
        en: "fe80 interface ID and duplicate check.",
      },
      nodeIndex: 0,
      payload: "fe80::1",
    },
    {
      title: { ar: "2 · موجّه يسأل", en: "2 · Router solicited" },
      body: {
        ar: "RS يطلب إعلانًا فوريًا.",
        en: "RS requests immediate advertisement.",
      },
      nodeIndex: 1,
      payload: "RS",
    },
    {
      title: { ar: "3 · إعلان يصل", en: "3 · Advertisement arrives" },
      body: {
        ar: "بادئة وبوابة وأعلام تهيئة.",
        en: "Prefix, gateway, configuration flags.",
      },
      nodeIndex: 2,
      payload: "RA /64",
    },
    {
      title: { ar: "4 · عالمي يركّب", en: "4 · Global formed" },
      body: {
        ar: "بادئة + معرف DAD ثم اتصال.",
        en: "Prefix + ID, DAD, then connectivity.",
      },
      nodeIndex: 3,
      payload: "Global IPv6",
    },
  ],
};

const ccnaVlansSegmentation: LessonInteractive = {
  title: { ar: "محاكاة VLAN (VLAN Simulation)", en: "VLAN simulation" },
  intro: {
    ar: "إطار بث مبيعات يغمر VLANه فقط ويعزل هندسة حتى توجيه بينهما.",
    en: "Sales broadcast floods only its VLAN, isolating engineering until inter-VLAN routing.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "حاسوب مبيعات VLAN10", en: "Sales PC VLAN10" },
      role: { ar: "بث ARP بوابة", en: "Gateway ARP broadcast" },
      detail: {
        ar: "يبحث MAC بوابة .1 داخل VLAN10.",
        en: "Seeks gateway .1 MAC inside VLAN10.",
      },
      examples: ["VLAN 10"],
      hue: 160,
    },
    {
      id: "n1",
      label: { ar: "محوّل وصول (Access Switch)", en: "Access switch" },
      role: { ar: "إغمار VLAN10 فقط", en: "Flood VLAN10 only" },
      detail: {
        ar: "منافذ مبيعات تسمع وهندسة لا تسمع.",
        en: "Sales ports hear, engineering does not.",
      },
      examples: ["Broadcast domain"],
      hue: 195,
    },
    {
      id: "n2",
      label: { ar: "هندسة VLAN20 معزولة", en: "Engineering VLAN20 isolated" },
      role: { ar: "لا بث مبيعات يصل", en: "No sales broadcast arrives" },
      detail: {
        ar: "عزل منطقي محوّل نفسه فيزيائيًا.",
        en: "Logical isolation on same physical switch.",
      },
      examples: ["VLAN 20"],
      hue: 230,
    },
    {
      id: "n3",
      label: { ar: "بوابة SVI (SVI Gateway)", en: "SVI gateway" },
      role: { ar: "رد ARP وتوجيه لاحق", en: "ARP reply, later routing" },
      detail: {
        ar: "بين VLANs توجيه إلزامي اتصالًا.",
        en: "Inter-VLAN communication requires routing.",
      },
      examples: ["192.168.10.1"],
      hue: 265,
    },
  ],
  steps: [
    {
      title: { ar: "1 · بث يبدأ", en: "1 · Broadcast starts" },
      body: {
        ar: "ARP بوابة من حاسوب مبيعات.",
        en: "Gateway ARP from sales PC.",
      },
      nodeIndex: 0,
      payload: "ARP who-has .1",
    },
    {
      title: { ar: "2 · إغمار مقيد", en: "2 · Scoped flood" },
      body: {
        ar: "محوّل يغمر منافذ VLAN10 فقط.",
        en: "Switch floods VLAN10 ports only.",
      },
      nodeIndex: 1,
      payload: "VLAN10 flood",
    },
    {
      title: { ar: "3 · عزل يثبت", en: "3 · Isolation proven" },
      body: {
        ar: "هندسة VLAN20 لا ترى بثًا.",
        en: "Engineering VLAN20 sees no broadcast.",
      },
      nodeIndex: 2,
      payload: "Isolated",
    },
    {
      title: { ar: "4 · بوابة ترد", en: "4 · Gateway replies" },
      body: {
        ar: "SVI يرد MAC وتوجيه بين أقسام لاحقًا.",
        en: "SVI replies MAC; inter-department routing later.",
      },
      nodeIndex: 3,
      payload: "Gateway MAC",
    },
  ],
};

const ccnaTrunking8021q: LessonInteractive = {
  title: {
    ar: "محاكاة جذع 802.1Q (802.1Q Trunk Simulation)",
    en: "802.1Q trunk simulation",
  },
  intro: {
    ar: "إطارات VLANs موسومة تعبر رابطًا واحدًا وأصلية بلا وسم وقائمة مسموحة تحرس.",
    en: "Tagged VLAN frames cross one link, native untagged, allowed list guards.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "محوّل وصول (Access Switch)", en: "Access switch" },
      role: { ar: "إطارات أقسام متعددة", en: "Multiple department frames" },
      detail: {
        ar: "VLAN10 و20 و50 تحتاج عبور توزيع.",
        en: "VLAN10/20/50 need distribution crossing.",
      },
      examples: ["VLAN 10/20/50"],
      hue: 265,
    },
    {
      id: "n1",
      label: { ar: "وسم 802.1Q (Tag)", en: "802.1Q tag" },
      role: { ar: "4 بايت معرف VLAN", en: "4-byte VLAN ID" },
      detail: {
        ar: "أولوية QoS ومعرف 12 بتًا إطارًا.",
        en: "QoS priority and 12-bit ID per frame.",
      },
      examples: ["Tag 10"],
      hue: 300,
    },
    {
      id: "n2",
      label: { ar: "جذع (Trunk Link)", en: "Trunk link" },
      role: { ar: "قائمة مسموحة أصلية 999", en: "Allowed list native 999" },
      detail: {
        ar: "غير مسموحة لا تعبر وأصلية بلا وسم متطابقة.",
        en: "Unallowed never crosses; native untagged matched.",
      },
      examples: ["Allowed 10,20,50"],
      hue: 335,
    },
    {
      id: "n3",
      label: { ar: "محوّل توزيع (Distribution)", en: "Distribution switch" },
      role: { ar: "فك وسم تمرير VLAN", en: "Untag forward VLAN" },
      detail: {
        ar: "يقرأ وسمًا ويمرر منافذ VLAN مقصودة فقط.",
        en: "Reads tag forwards intended VLAN ports only.",
      },
      examples: ["SVI gateways"],
      hue: 10,
    },
  ],
  steps: [
    {
      title: { ar: "1 · إطار قسم", en: "1 · Department frame" },
      body: {
        ar: "مبيعات VLAN10 نحو بوابة توزيع.",
        en: "Sales VLAN10 toward distribution gateway.",
      },
      nodeIndex: 0,
      payload: "VLAN10 frame",
    },
    {
      title: { ar: "2 · وسم يضاف", en: "2 · Tag added" },
      body: { ar: "802.1Q معرف 10 على جذع.", en: "802.1Q ID 10 on trunk." },
      nodeIndex: 1,
      payload: "Tag=10",
    },
    {
      title: { ar: "3 · قائمة تحرس", en: "3 · List guards" },
      body: {
        ar: "مسموحة تعبر وغيرها يسقط صامتًا.",
        en: "Allowed crosses, others silently dropped.",
      },
      nodeIndex: 2,
      payload: "Allowed list",
    },
    {
      title: { ar: "4 · فك وتمرير", en: "4 · Untag and forward" },
      body: {
        ar: "توزيع يوجه SVI قسم صحيح.",
        en: "Distribution routes correct department SVI.",
      },
      nodeIndex: 3,
      payload: "Delivered",
    },
  ],
};

const ccnaInterVlanRouting: LessonInteractive = {
  title: {
    ar: "محاكاة توجيه بين VLANs (Inter-VLAN Simulation)",
    en: "Inter-VLAN simulation",
  },
  intro: {
    ar: "حزمة مبيعات لهندسة تصعد بوابة SVI وتوجّه وتنزل VLAN وجهة.",
    en: "Sales-to-engineering packet rises to SVI gateway, routes, descends destination VLAN.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "مبيعات VLAN10", en: "Sales VLAN10" },
      role: { ar: "مصدر .50 بوابة .1", en: "Source .50 gateway .1" },
      detail: {
        ar: "وجهة هندسة خارج شبكة فيرسل بوابة MAC.",
        en: "Engineering destination off-subnet sends gateway MAC.",
      },
      examples: ["192.168.10.50"],
      hue: 25,
    },
    {
      id: "n1",
      label: { ar: "SVI مبيعات (Sales SVI)", en: "Sales SVI" },
      role: { ar: "بوابة .1 تستلم إطارًا", en: "Gateway .1 receives frame" },
      detail: {
        ar: "يفك إطارًا يقرأ IP وجهة هندسة.",
        en: "Strips frame reads engineering destination IP.",
      },
      examples: ["Vlan10 .1"],
      hue: 60,
    },
    {
      id: "n2",
      label: { ar: "توجيه L3 (L3 Routing)", en: "L3 routing" },
      role: { ar: "جدول شبكة هندسة متصلة", en: "Table engineering connected" },
      detail: {
        ar: "قرار أطول بادئة واجهة VLAN20 خارجة.",
        en: "Longest-prefix decision exit VLAN20 interface.",
      },
      examples: [".64/26 connected"],
      hue: 95,
    },
    {
      id: "n3",
      label: { ar: "هندسة VLAN20", en: "Engineering VLAN20" },
      role: { ar: "وجهة .70 تستلم", en: "Destination .70 receives" },
      detail: {
        ar: "إطار جديد MAC وجهة داخل VLAN20.",
        en: "New frame destination MAC inside VLAN20.",
      },
      examples: ["192.168.10.70"],
      hue: 130,
    },
  ],
  steps: [
    {
      title: { ar: "1 · لبوابة محلية", en: "1 · To local gateway" },
      body: {
        ar: "إطار MAC بوابة IP وجهة هندسة.",
        en: "Frame gateway MAC, IP engineering destination.",
      },
      nodeIndex: 0,
      payload: "To GW MAC",
    },
    {
      title: { ar: "2 · SVI يستلم", en: "2 · SVI receives" },
      body: { ar: "فك إطار قراءة حزمة IP.", en: "Strip frame read IP packet." },
      nodeIndex: 1,
      payload: "Packet .70",
    },
    {
      title: { ar: "3 · جدول يقرر", en: "3 · Table decides" },
      body: {
        ar: "شبكة .64/26 متصلة VLAN20.",
        en: "Network .64/26 connected VLAN20.",
      },
      nodeIndex: 2,
      payload: "Route lookup",
    },
    {
      title: { ar: "4 · نزول وجهة", en: "4 · Descend destination" },
      body: {
        ar: "إطار جديد هندسة جهاز .70.",
        en: "New engineering frame host .70.",
      },
      nodeIndex: 3,
      payload: "Delivered",
    },
  ],
};

const ccnaEtherchannelLacp: LessonInteractive = {
  title: {
    ar: "محاكاة EtherChannel (EtherChannel Simulation)",
    en: "EtherChannel simulation",
  },
  intro: {
    ar: "رابطان LACP يتفاوضان قناة منطقية وتدفقات تتوزع تجزئة وعضو يسقط فتبقى.",
    en: "Two LACP links negotiate logical channel, flows hash-spread, member falls channel survives.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "محوّل توزيع 1 (DSW1)", en: "DSW1" },
      role: { ar: "LACP active عضوان", en: "LACP active two members" },
      detail: {
        ar: "قناة Po1 جذع VLANs شركة.",
        en: "Po1 trunk company VLANs.",
      },
      examples: ["Po1"],
      hue: 190,
    },
    {
      id: "n1",
      label: { ar: "عضو رابط 1 (Member 1)", en: "Member 1" },
      role: { ar: "تدفقات تجزئة أ", en: "Hash flows A" },
      detail: {
        ar: "تدفق واحد يلزم عضوًا واحدًا دائمًا.",
        en: "One flow always rides one member.",
      },
      examples: ["10G"],
      hue: 225,
    },
    {
      id: "n2",
      label: { ar: "عضو رابط 2 (Member 2)", en: "Member 2" },
      role: { ar: "تدفقات تجزئة ب", en: "Hash flows B" },
      detail: {
        ar: "تدفقات كثيرة تتوزع سعة مجمعة.",
        en: "Many flows spread aggregate capacity.",
      },
      examples: ["10G"],
      hue: 260,
    },
    {
      id: "n3",
      label: { ar: "محوّل توزيع 2 (DSW2)", en: "DSW2" },
      role: { ar: "قناة منطقية واحدة STP", en: "One logical channel to STP" },
      detail: {
        ar: "STP يرى Po1 رابطًا لا حلقة عضوين.",
        en: "STP sees Po1 one link not two-member loop.",
      },
      examples: ["SU bundled"],
      hue: 295,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تفاوض LACP", en: "1 · LACP negotiation" },
      body: {
        ar: "active طرفان أعضاء متطابقة تجمع.",
        en: "Active both ends matched members bundle.",
      },
      nodeIndex: 0,
      payload: "LACP active",
    },
    {
      title: { ar: "2 · تدفقات تتوزع", en: "2 · Flows spread" },
      body: {
        ar: "تجزئة IP توزع جلسات كثيرة عضوين.",
        en: "IP hash spreads many sessions two members.",
      },
      nodeIndex: 1,
      payload: "Hash flows",
    },
    {
      title: { ar: "3 · عضو يسقط", en: "3 · Member falls" },
      body: {
        ar: "قناة تبقى سعة أقل بلا انقطاع كامل.",
        en: "Channel survives reduced capacity no full outage.",
      },
      nodeIndex: 2,
      payload: "Member down",
    },
    {
      title: { ar: "4 · STP مستقر", en: "4 · STP stable" },
      body: {
        ar: "رابط منطقي واحد لا حجب حلقة.",
        en: "One logical link no loop blocking.",
      },
      nodeIndex: 3,
      payload: "Po1 SU",
    },
  ],
};

const ccnaStpRstp: LessonInteractive = {
  title: {
    ar: "محاكاة انتخاب جذر STP (STP Root Election)",
    en: "STP root election simulation",
  },
  intro: {
    ar: "محوّلات تنتخب جذرًا أولوية وMAC وأدوار منافذ تحجب زائدًا احتياطًا.",
    en: "Switches elect root by priority/MAC, port roles block redundant standby.",
  },
  layout: "tree",
  nodes: [
    {
      id: "n0",
      label: { ar: "جذر DSW1 أولوية 4096", en: "Root DSW1 priority 4096" },
      role: { ar: "مرجع شجرة مقصود", en: "Deliberate tree reference" },
      detail: {
        ar: "أقل معرف جسر يفوز توزيع قلب.",
        en: "Lowest bridge ID wins distribution core.",
      },
      examples: ["Root ID"],
      hue: 330,
    },
    {
      id: "n1",
      label: { ar: "نائب DSW2 أولوية 8192", en: "Secondary DSW2 8192" },
      role: { ar: "جذر احتياطي معلوم", en: "Known backup root" },
      detail: {
        ar: "يستلم عند سقوط جذر تقارب RSTP.",
        en: "Takes over root fall RSTP convergence.",
      },
      examples: ["8192"],
      hue: 5,
    },
    {
      id: "n2",
      label: { ar: "محوّل وصول ASW1", en: "Access ASW1" },
      role: { ar: "منفذ جذر أفضل تكلفة", en: "Root port lowest cost" },
      detail: {
        ar: "رابط زائد بديل محجوب احتياط.",
        en: "Redundant link alternate blocked standby.",
      },
      examples: ["Root/Alternate"],
      hue: 40,
    },
    {
      id: "n3",
      label: { ar: "منفذ طرفي PortFast", en: "PortFast edge" },
      role: {
        ar: "حاسوب تمرير فوري BPDU Guard",
        en: "PC immediate forwarding BPDU guard",
      },
      detail: {
        ar: "محوّل غريب يغلق منفذًا حماية حلقة.",
        en: "Rogue switch shuts port loop protection.",
      },
      examples: ["BPDU Guard"],
      hue: 75,
    },
  ],
  steps: [
    {
      title: { ar: "1 · BPDU تعلن", en: "1 · BPDUs announce" },
      body: {
        ar: "معرفات جسر أولوية وMAC تقارن.",
        en: "Bridge IDs priority/MAC compared.",
      },
      nodeIndex: 0,
      payload: "BPDU",
    },
    {
      title: { ar: "2 · جذر ينتخب", en: "2 · Root elected" },
      body: {
        ar: "4096 توزيع يفوز صدفة MAC لا تحكم.",
        en: "4096 distribution wins, MAC chance never rules.",
      },
      nodeIndex: 0,
      payload: "Root DSW1",
    },
    {
      title: { ar: "3 · أدوار تحسب", en: "3 · Roles computed" },
      body: {
        ar: "جذر ومعين تمرير بديل حجب.",
        en: "Root/designated forwarding alternate blocking.",
      },
      nodeIndex: 2,
      payload: "Roles",
    },
    {
      title: { ar: "4 · رابط يسقط", en: "4 · Link falls" },
      body: {
        ar: "بديل RSTP يفتح ثوانٍ بلا حلقة.",
        en: "Alternate RSTP opens seconds no loop.",
      },
      nodeIndex: 2,
      payload: "Converged",
    },
  ],
};

const ccnaWirelessArchitecturesWlan: LessonInteractive = {
  title: {
    ar: "محاكاة WLAN وتجوال (WLAN Roaming Simulation)",
    en: "WLAN roaming simulation",
  },
  intro: {
    ar: "عميل ينضم SSID عبر نقطة خفيفة CAPWAP وحدة تحكم ويتجول خلية تالية.",
    en: "Client joins SSID via lightweight AP CAPWAP controller and roams next cell.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "عميل لابتوب (Laptop Client)", en: "Laptop client" },
      role: { ar: "SSID موظفين 802.1X", en: "Staff SSID 802.1X" },
      detail: {
        ar: "مصادقة هوية وشهادة RADIUS.",
        en: "Identity/certificate RADIUS authentication.",
      },
      examples: ["WPA3-Ent"],
      hue: 210,
    },
    {
      id: "n1",
      label: { ar: "نقطة وصول خفيفة AP-1", en: "Lightweight AP-1" },
      role: { ar: "راديو خلية قناة مخططة", en: "Radio cell planned channel" },
      detail: {
        ar: "PoE وCAPWAP وحدة تحكم تهيئة.",
        en: "PoE and CAPWAP controller configuration.",
      },
      examples: ["5GHz ch36"],
      hue: 245,
    },
    {
      id: "n2",
      label: { ar: "وحدة تحكم WLC", en: "WLC controller" },
      role: {
        ar: "سياسة VLAN وتجوال وقنوات",
        en: "VLAN/roaming/channel policy",
      },
      detail: {
        ar: "SSID يربط VLAN60 وRRM قدرة قناة.",
        en: "SSID binds VLAN60, RRM power/channel.",
      },
      examples: ["CAPWAP"],
      hue: 280,
    },
    {
      id: "n3",
      label: { ar: "نقطة AP-2 تجوال", en: "AP-2 roaming" },
      role: { ar: "خلية متداخلة SSID واحد", en: "Overlapping cell one SSID" },
      detail: {
        ar: "عميل ينتقل إشارة أفضل بلا انقطاع محسوس.",
        en: "Client moves better signal no felt interruption.",
      },
      examples: ["802.11r"],
      hue: 315,
    },
  ],
  steps: [
    {
      title: { ar: "1 · انضمام ومصادقة", en: "1 · Join and authenticate" },
      body: {
        ar: "SSID موظفين شهادة RADIUS قبول.",
        en: "Staff SSID certificate RADIUS accept.",
      },
      nodeIndex: 0,
      payload: "802.1X",
    },
    {
      title: { ar: "2 · CAPWAP نفق", en: "2 · CAPWAP tunnel" },
      body: {
        ar: "نقطة خفيفة سياسة وحدة تحكم VLAN60.",
        en: "Lightweight AP controller policy VLAN60.",
      },
      nodeIndex: 2,
      payload: "CAPWAP",
    },
    {
      title: { ar: "3 · حركة تعمل", en: "3 · Traffic works" },
      body: {
        ar: "عميل عنوان قسم وخدمات شركة.",
        en: "Client department address/company services.",
      },
      nodeIndex: 1,
      payload: "Connected",
    },
    {
      title: { ar: "4 · تجوال خلية", en: "4 · Cell roam" },
      body: {
        ar: "مشي لAP-2 SSID واحد انتقال سريع.",
        en: "Walk to AP-2 one SSID fast transition.",
      },
      nodeIndex: 3,
      payload: "Roamed",
    },
  ],
};

const ccnaRoutingTableForwarding: LessonInteractive = {
  title: {
    ar: "محاكاة قرار توجيه (Routing Decision Simulation)",
    en: "Routing decision simulation",
  },
  intro: {
    ar: "حزمة تصل موجّهًا وجدول يطابق أطول بادئة ومسافة إدارية تحسم تعادل مصادر.",
    en: "Packet reaches router, table longest-prefix matches, administrative distance breaks source ties.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "حزمة واردة (Incoming Packet)", en: "Incoming packet" },
      role: { ar: "وجهة 192.168.10.70", en: "Destination 192.168.10.70" },
      detail: {
        ar: "IP وجهة مفتاح بحث جدول.",
        en: "Destination IP table lookup key.",
      },
      examples: ["Dst .70"],
      hue: 160,
    },
    {
      id: "n1",
      label: { ar: "مرشحات جدول (Table Candidates)", en: "Table candidates" },
      role: {
        ar: "افتراضي /0 وملخص /22 وقسم /26",
        en: "Default /0 summary /22 dept /26",
      },
      detail: {
        ar: "كلها تطابق وجهة واحدة نظريًا.",
        en: "All theoretically match one destination.",
      },
      examples: ["/0 /22 /26"],
      hue: 195,
    },
    {
      id: "n2",
      label: { ar: "أطول بادئة (Longest Prefix)", en: "Longest prefix" },
      role: { ar: "/26 يفوز دائمًا أولًا", en: "/26 always wins first" },
      detail: {
        ar: "مسافة إدارية ومقياس بعد طول فقط.",
        en: "Distance/metric only after length.",
      },
      examples: ["Longest match"],
      hue: 230,
    },
    {
      id: "n3",
      label: { ar: "قفزة تالية وخروج (Next Hop/Exit)", en: "Next hop/exit" },
      role: { ar: "واجهة VLAN20 إطار جديد", en: "VLAN20 interface new frame" },
      detail: {
        ar: "TTL ينقص MAC إطار جديد.",
        en: "TTL decrements new frame MAC.",
      },
      examples: ["TTL-1"],
      hue: 265,
    },
  ],
  steps: [
    {
      title: { ar: "1 · حزمة تصل", en: "1 · Packet arrives" },
      body: {
        ar: "وجهة .70 بحث جدول يبدأ.",
        en: "Destination .70 table lookup starts.",
      },
      nodeIndex: 0,
      payload: "Dst .70",
    },
    {
      title: { ar: "2 · مرشحات تطابق", en: "2 · Candidates match" },
      body: {
        ar: "/0 و/22 و/26 كلها تحتوي وجهة.",
        en: "/0, /22, /26 all contain destination.",
      },
      nodeIndex: 1,
      payload: "3 matches",
    },
    {
      title: { ar: "3 · أطول يفوز", en: "3 · Longest wins" },
      body: {
        ar: "/26 قسم هندسة قرار نهائي.",
        en: "/26 engineering final decision.",
      },
      nodeIndex: 2,
      payload: "/26 wins",
    },
    {
      title: { ar: "4 · خروج قفزة", en: "4 · Exit hop" },
      body: {
        ar: "TTL ناقص إطار VLAN20 جديد.",
        en: "TTL minus new VLAN20 frame.",
      },
      nodeIndex: 3,
      payload: "Forwarded",
    },
  ],
};

const ccnaStaticRouting: LessonInteractive = {
  title: {
    ar: "محاكاة ثابت وعائم (Static/Floating Simulation)",
    en: "Static/floating simulation",
  },
  intro: {
    ar: "مسار أساسي يعمل واحتياطي مسافة أعلى صامت حتى سقوط أساسي فيثبت.",
    en: "Primary route works, higher-distance backup silent until primary falls then installs.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "فرع BR-R1 (Branch)", en: "Branch BR-R1" },
      role: { ar: "افتراضي أساسي مزوّد أ", en: "Primary default provider A" },
      detail: {
        ar: "0.0.0.0/0 مسافة 1 قفزة مزوّد.",
        en: "0.0.0.0/0 distance 1 provider hop.",
      },
      examples: ["AD 1"],
      hue: 265,
    },
    {
      id: "n1",
      label: { ar: "رابط أساسي (Primary Link)", en: "Primary link" },
      role: { ar: "حركة إنترنت ومقر", en: "Internet/HQ traffic" },
      detail: {
        ar: "تتبع IP SLA صحة مزوّد أبعد واجهة.",
        en: "IP SLA tracks provider health beyond interface.",
      },
      examples: ["Track"],
      hue: 300,
    },
    {
      id: "n2",
      label: { ar: "احتياطي عائم (Floating Backup)", en: "Floating backup" },
      role: { ar: "افتراضي مسافة 50 LTE", en: "Default distance 50 LTE" },
      detail: {
        ar: "جدول لا يعرضه ما أساسي حي.",
        en: "Table hides it while primary alive.",
      },
      examples: ["AD 50"],
      hue: 335,
    },
    {
      id: "n3",
      label: { ar: "سقوط واسترداد (Failover/Return)", en: "Failover/return" },
      role: {
        ar: "عائم يثبت ثم ينسحب",
        en: "Floating installs then withdraws",
      },
      detail: {
        ar: "عودة أساسي تسترد حركة تلقائيًا.",
        en: "Primary return reclaims traffic automatically.",
      },
      examples: ["Failover"],
      hue: 10,
    },
  ],
  steps: [
    {
      title: { ar: "1 · أساسي يثبت", en: "1 · Primary installs" },
      body: {
        ar: "افتراضي AD1 جدول وحركة مزوّد أ.",
        en: "Default AD1 table traffic provider A.",
      },
      nodeIndex: 0,
      payload: "AD1 default",
    },
    {
      title: { ar: "2 · عائم ينتظر", en: "2 · Floating waits" },
      body: {
        ar: "AD50 تهيئة فقط لا جدول.",
        en: "AD50 config only not table.",
      },
      nodeIndex: 2,
      payload: "AD50 standby",
    },
    {
      title: { ar: "3 · أساسي يسقط", en: "3 · Primary falls" },
      body: {
        ar: "تتبع يعلن موتًا عائم يثبت LTE.",
        en: "Track declares death floating installs LTE.",
      },
      nodeIndex: 3,
      payload: "Failover LTE",
    },
    {
      title: { ar: "4 · أساسي يعود", en: "4 · Primary returns" },
      body: {
        ar: "AD1 يزيح عائمًا حركة تعود.",
        en: "AD1 displaces floating traffic returns.",
      },
      nodeIndex: 0,
      payload: "Restored",
    },
  ],
};

const ccnaOspfSingleArea: LessonInteractive = {
  title: {
    ar: "محاكاة OSPF منطقة واحدة (Single-Area OSPF)",
    en: "Single-area OSPF simulation",
  },
  intro: {
    ar: "جيران يتبادلون LSAs قاعدة موحدة وSPF يحسب أقصر شجرة مسارات.",
    en: "Neighbors exchange LSAs unified database, SPF computes shortest-path tree.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "موجّه HQ-R1", en: "HQ-R1 router" },
      role: { ar: "معرف 1.1.1.1 منطقة 0", en: "ID 1.1.1.1 area 0" },
      detail: {
        ar: "واجهات نشطة وسلبية LAN أمانًا.",
        en: "Active interfaces passive LAN safety.",
      },
      examples: ["Router ID"],
      hue: 25,
    },
    {
      id: "n1",
      label: { ar: "جوار Hello (Hello Adjacency)", en: "Hello adjacency" },
      role: {
        ar: "اكتشاف جيران منطقة مطابقة",
        en: "Discover neighbors matched area",
      },
      detail: {
        ar: "مؤقتات وشبكة فرعية ومنطقة تتفق.",
        en: "Timers/subnet/area agree.",
      },
      examples: ["Hello"],
      hue: 60,
    },
    {
      id: "n2",
      label: { ar: "قاعدة LSDB (LSDB)", en: "LSDB" },
      role: {
        ar: "LSA كل موجّه خريطة موحدة",
        en: "Every router LSA unified map",
      },
      detail: {
        ar: "تغيير رابط فيض LSA منطقة.",
        en: "Link change floods area LSA.",
      },
      examples: ["LSA flood"],
      hue: 95,
    },
    {
      id: "n3",
      label: { ar: "SPF وجدول (SPF/Table)", en: "SPF/table" },
      role: { ar: "أقصر تكلفة مسارات تثبت", en: "Lowest-cost paths install" },
      detail: {
        ar: "تكلفة مرجعية نطاق سرعات حديثة.",
        en: "Reference bandwidth modern speeds.",
      },
      examples: ["Cost"],
      hue: 130,
    },
  ],
  steps: [
    {
      title: { ar: "1 · Hello اكتشاف", en: "1 · Hello discovery" },
      body: {
        ar: "جيران منطقة 0 مؤقتات متطابقة.",
        en: "Area 0 neighbors matched timers.",
      },
      nodeIndex: 1,
      payload: "Hello",
    },
    {
      title: { ar: "2 · LSA تبادل", en: "2 · LSA exchange" },
      body: {
        ar: "قواعد تتزامن خريطة واحدة.",
        en: "Databases synchronize one map.",
      },
      nodeIndex: 2,
      payload: "LSDB sync",
    },
    {
      title: { ar: "3 · SPF يحسب", en: "3 · SPF computes" },
      body: {
        ar: "ديكسترا أقصر تكلفة كل وجهة.",
        en: "Dijkstra lowest cost every destination.",
      },
      nodeIndex: 3,
      payload: "SPF run",
    },
    {
      title: { ar: "4 · جدول يثبت", en: "4 · Table installs" },
      body: {
        ar: "مسارات O قفزات تالية واجهات.",
        en: "O routes next hops interfaces.",
      },
      nodeIndex: 3,
      payload: "O routes",
    },
  ],
};

const ccnaOspfAdjacencyTroubleshooting: LessonInteractive = {
  title: {
    ar: "محاكاة حالات جوار OSPF (OSPF Adjacency States)",
    en: "OSPF adjacency states simulation",
  },
  intro: {
    ar: "جوار يصعد حالات حتى FULL أو يعلق EXSTART لسبب MTU تشخيصيًا.",
    en: "Adjacency climbs states to FULL or sticks EXSTART from MTU diagnostically.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "Down/Init (Down/Init)", en: "Down/Init" },
      role: { ar: "Hello يسمع جارًا", en: "Hello hears neighbor" },
      detail: {
        ar: "رؤية أحادية ثم ثنائية 2-Way.",
        en: "One-way sight then bidirectional 2-Way.",
      },
      examples: ["2-Way"],
      hue: 190,
    },
    {
      id: "n1",
      label: { ar: "ExStart/Exchange", en: "ExStart/Exchange" },
      role: {
        ar: "تفاوض سيد ملخصات DBD",
        en: "Master negotiation DBD summaries",
      },
      detail: {
        ar: "MTU مختلف يعلق هنا كلاسيكيًا.",
        en: "Mismatched MTU classically sticks here.",
      },
      examples: ["DBD"],
      hue: 225,
    },
    {
      id: "n2",
      label: { ar: "Loading (Loading)", en: "Loading" },
      role: { ar: "طلب LSA ناقصة LSR/LSU", en: "Request missing LSA LSR/LSU" },
      detail: {
        ar: "فجوات قاعدة تطلب وتستلم.",
        en: "Database gaps requested and received.",
      },
      examples: ["LSR/LSU"],
      hue: 260,
    },
    {
      id: "n3",
      label: { ar: "Full (Full)", en: "Full" },
      role: { ar: "قاعدة متزامنة SPF", en: "Synchronized database SPF" },
      detail: {
        ar: "DR/BDR شبكة بث تقليل جوارات.",
        en: "DR/BDR broadcast network reduces adjacencies.",
      },
      examples: ["FULL/DR"],
      hue: 295,
    },
  ],
  steps: [
    {
      title: { ar: "1 · Hello ثنائي", en: "1 · Bidirectional Hello" },
      body: {
        ar: "كل طرف يرى نفسه قائمة جار 2-Way.",
        en: "Each sees itself neighbor list 2-Way.",
      },
      nodeIndex: 0,
      payload: "2-Way",
    },
    {
      title: { ar: "2 · DBD تفاوض", en: "2 · DBD negotiation" },
      body: {
        ar: "سيد وملخصات MTU متطابق عبور.",
        en: "Master/summaries matched MTU passes.",
      },
      nodeIndex: 1,
      payload: "Exchange",
    },
    {
      title: { ar: "3 · ناقص يطلب", en: "3 · Missing requested" },
      body: {
        ar: "LSR فجوات LSU تملأ قاعدة.",
        en: "LSR gaps LSU fills database.",
      },
      nodeIndex: 2,
      payload: "Loading",
    },
    {
      title: { ar: "4 · Full تزامن", en: "4 · Full sync" },
      body: {
        ar: "قاعدة موحدة SPF مسارات تثبت.",
        en: "Unified database SPF routes install.",
      },
      nodeIndex: 3,
      payload: "FULL",
    },
  ],
};

const ccnaFhrpHsrpGatewayRedundancy: LessonInteractive = {
  title: {
    ar: "محاكاة تجاوز HSRP (HSRP Failover Simulation)",
    en: "HSRP failover simulation",
  },
  intro: {
    ar: "بوابة افتراضية واحدة نشطة تنهار فيستلم احتياطي IP وMAC نفسيهما.",
    en: "One active virtual gateway fails, standby assumes same IP and MAC.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "حاسوب بوابة .1", en: "PC gateway .1" },
      role: { ar: "IP افتراضي لا فيزيائي", en: "Virtual not physical IP" },
      detail: {
        ar: "تهيئة حاسوب لا تتغير تجاوزًا.",
        en: "PC config never changes on failover.",
      },
      examples: ["GW .1"],
      hue: 330,
    },
    {
      id: "n1",
      label: { ar: "DSW1 نشط أولوية 110", en: "DSW1 active priority 110" },
      role: { ar: "يملك افتراضيًا ويرد ARP", en: "Owns virtual answers ARP" },
      detail: {
        ar: "Hello دوري احتياطي يراقب.",
        en: "Periodic hello standby watches.",
      },
      examples: ["Active"],
      hue: 5,
    },
    {
      id: "n2",
      label: { ar: "DSW2 احتياطي 100", en: "DSW2 standby 100" },
      role: { ar: "صامت جاهز استلام", en: "Silent ready takeover" },
      detail: {
        ar: "تتبع صاعد ينقص أولوية تدهورًا.",
        en: "Uplink track decrements priority degradation.",
      },
      examples: ["Standby"],
      hue: 40,
    },
    {
      id: "n3",
      label: { ar: "تجاوز (Failover)", en: "Failover" },
      role: {
        ar: "احتياطي نشط IP/MAC نفسيهما",
        en: "Standby active same IP/MAC",
      },
      detail: {
        ar: "حاسوب لا يعيد ARP ولا تهيئة.",
        en: "PC no re-ARP no reconfiguration.",
      },
      examples: ["Same .1"],
      hue: 75,
    },
  ],
  steps: [
    {
      title: { ar: "1 · نشط يخدم", en: "1 · Active serves" },
      body: {
        ar: "DSW1 افتراضي .1 حركة أقسام.",
        en: "DSW1 virtual .1 department traffic.",
      },
      nodeIndex: 1,
      payload: "Active .1",
    },
    {
      title: { ar: "2 · Hello يراقب", en: "2 · Hello watches" },
      body: {
        ar: "احتياطي يسمع نشطًا حيًا صامت.",
        en: "Standby hears active alive silent.",
      },
      nodeIndex: 2,
      payload: "Hello",
    },
    {
      title: { ar: "3 · نشط يسقط", en: "3 · Active falls" },
      body: {
        ar: "Hello ينقطع مهلة احتياطي يعلن نفسه.",
        en: "Hello stops hold expires standby declares itself.",
      },
      nodeIndex: 3,
      payload: "Failover",
    },
    {
      title: { ar: "4 · خدمة تستمر", en: "4 · Service continues" },
      body: {
        ar: "IP/MAC افتراضيان حركة بلا تغيير حاسوب.",
        en: "Virtual IP/MAC traffic unchanged PC.",
      },
      nodeIndex: 0,
      payload: "Same gateway",
    },
  ],
};

const ccnaIpv6RoutingOspfv3: LessonInteractive = {
  title: { ar: "محاكاة OSPFv3 (OSPFv3 Simulation)", en: "OSPFv3 simulation" },
  intro: {
    ar: "جوار IPv6 رابط محلي وLSA بادئات ومسارات قفزة رابط محلي واجهة.",
    en: "IPv6 adjacency link-local, prefix LSAs, routes link-local next hop plus interface.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "واجهة IPv6 (IPv6 Interface)", en: "IPv6 interface" },
      role: { ar: "عالمي + رابط محلي fe80", en: "Global + fe80 link-local" },
      detail: {
        ar: "توجيه unicast يفعّل أولًا.",
        en: "Unicast routing enabled first.",
      },
      examples: ["ipv6 unicast-routing"],
      hue: 210,
    },
    {
      id: "n1",
      label: {
        ar: "جوار رابط محلي (Link-Local Adjacency)",
        en: "Link-local adjacency",
      },
      role: { ar: "Hello مصدر fe80 متعدد", en: "Hello fe80 multicast source" },
      detail: {
        ar: "OSPFv3 عملية واجهة لا شبكة.",
        en: "OSPFv3 process per interface not network.",
      },
      examples: ["FF02::5"],
      hue: 245,
    },
    {
      id: "n2",
      label: { ar: "LSA بادئات (Prefix LSAs)", en: "Prefix LSAs" },
      role: {
        ar: "بادئات منفصلة LSA رابط/داخل منطقة",
        en: "Prefixes separate link/intra-area LSA",
      },
      detail: { ar: "SPF IPv6 خريطة منطقة.", en: "IPv6 SPF area map." },
      examples: ["Intra-Area-Prefix"],
      hue: 280,
    },
    {
      id: "n3",
      label: { ar: "مسار قفزة fe80 (fe80 Next Hop)", en: "fe80 next hop" },
      role: {
        ar: "قفزة رابط محلي + واجهة خروج",
        en: "Link-local hop + exit interface",
      },
      detail: {
        ar: "fe80 وحده غامض بلا واجهة.",
        en: "fe80 alone ambiguous without interface.",
      },
      examples: ["via fe80, Gi0/1"],
      hue: 315,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تفعيل توجيه", en: "1 · Enable routing" },
      body: {
        ar: "unicast-routing وواجهات عناوين.",
        en: "unicast-routing and interface addresses.",
      },
      nodeIndex: 0,
      payload: "IPv6 routing",
    },
    {
      title: { ar: "2 · جوار fe80", en: "2 · fe80 adjacency" },
      body: {
        ar: "Hello رابط محلي منطقة متطابقة.",
        en: "Link-local Hello matched area.",
      },
      nodeIndex: 1,
      payload: "Adjacency",
    },
    {
      title: { ar: "3 · بادئات تنتشر", en: "3 · Prefixes spread" },
      body: {
        ar: "LSA بادئات قاعدة IPv6 موحدة.",
        en: "Prefix LSAs unified IPv6 database.",
      },
      nodeIndex: 2,
      payload: "LSDB",
    },
    {
      title: { ar: "4 · مسار يثبت", en: "4 · Route installs" },
      body: {
        ar: "قفزة fe80 واجهة خروج صريحة.",
        en: "fe80 hop explicit exit interface.",
      },
      nodeIndex: 3,
      payload: "O route",
    },
  ],
};

const ccnaNatPatTranslation: LessonInteractive = {
  title: {
    ar: "محاكاة NAT/PAT (NAT/PAT Simulation)",
    en: "NAT/PAT simulation",
  },
  intro: {
    ar: "جلسات داخلية كثيرة تشارك عامًا واحدًا منافذ فريدة ورد يعود جدولًا.",
    en: "Many inside sessions share one public address unique ports, reply returns via table.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "حاسوبان داخليان (Two Inside PCs)", en: "Two inside PCs" },
      role: {
        ar: ".50 و.51 منفذ 51024 نفسه",
        en: ".50 and .51 same port 51024",
      },
      detail: {
        ar: "خاص لا يوجّه إنترنت عامًا.",
        en: "Private not routed public internet.",
      },
      examples: ["Inside local"],
      hue: 160,
    },
    {
      id: "n1",
      label: { ar: "موجّه حدودي PAT", en: "Edge PAT router" },
      role: {
        ar: "جدول ترجمة منفذ فريد لكل جلسة",
        en: "Translation table unique port per session",
      },
      detail: {
        ar: "عام واحد 203.0.113.2 منافذ مميزة.",
        en: "One public 203.0.113.2 distinct ports.",
      },
      examples: ["Overload"],
      hue: 195,
    },
    {
      id: "n2",
      label: { ar: "خادم إنترنت (Internet Server)", en: "Internet server" },
      role: {
        ar: "يرى عامًا ومنفذًا مترجمين",
        en: "Sees translated public/port",
      },
      detail: {
        ar: "يرد عنوانًا عامًا منفذ جلسة.",
        en: "Replies public address session port.",
      },
      examples: ["203.0.113.2:40001"],
      hue: 230,
    },
    {
      id: "n3",
      label: { ar: "عودة جدول (Table Return)", en: "Table return" },
      role: { ar: "منفذ يحدد حاسوبًا أصليًا", en: "Port identifies original PC" },
      detail: {
        ar: "فك ترجمة خاص وجهة داخلية.",
        en: "Reverse translate private inside destination.",
      },
      examples: ["Inside global"],
      hue: 265,
    },
  ],
  steps: [
    {
      title: { ar: "1 · جلستان تخرجان", en: "1 · Two sessions exit" },
      body: {
        ar: "خاصان منفذ مصدر متطابق صدفة.",
        en: "Two private same source port coincidence.",
      },
      nodeIndex: 0,
      payload: "2 sessions",
    },
    {
      title: { ar: "2 · PAT يميز", en: "2 · PAT distinguishes" },
      body: {
        ar: "منافذ عامة فريدة جدول ترجمة.",
        en: "Unique public ports translation table.",
      },
      nodeIndex: 1,
      payload: "PAT table",
    },
    {
      title: { ar: "3 · خادم يرد", en: "3 · Server replies" },
      body: {
        ar: "عام ومنفذ مترجم وجهة رد.",
        en: "Public/translated port reply destination.",
      },
      nodeIndex: 2,
      payload: "Reply",
    },
    {
      title: { ar: "4 · فك عكسي", en: "4 · Reverse translate" },
      body: {
        ar: "جدول يعيد كل رد حاسوبه.",
        en: "Table returns each reply its PC.",
      },
      nodeIndex: 3,
      payload: "Delivered",
    },
  ],
};

const ccnaDhcpDnsNtpServices: LessonInteractive = {
  title: {
    ar: "محاكاة DORA وDNS وNTP (DORA/DNS/NTP)",
    en: "DORA/DNS/NTP simulation",
  },
  intro: {
    ar: "عميل بلا عنوان يستأجر DORA عبر مرحّل ثم يحل اسمًا ويزامن وقتًا.",
    en: "Addressless client leases DORA via relay, resolves a name, synchronizes time.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "عميل بلا IP (No-IP Client)", en: "No-IP client" },
      role: { ar: "Discover بث 0.0.0.0", en: "Discover broadcast 0.0.0.0" },
      detail: {
        ar: "يطلب عنوانًا بوابة DNS مدة.",
        en: "Requests address gateway DNS lease.",
      },
      examples: ["Discover"],
      hue: 265,
    },
    {
      id: "n1",
      label: { ar: "مرحّل SVI (SVI Relay)", en: "SVI relay" },
      role: { ar: "ip helper خادم مركزي", en: "ip helper central server" },
      detail: {
        ar: "بث يتحول أحاديًا شبكة خوادم.",
        en: "Broadcast becomes unicast server network.",
      },
      examples: ["Helper-address"],
      hue: 300,
    },
    {
      id: "n2",
      label: { ar: "خادم DHCP/DNS (DHCP/DNS Server)", en: "DHCP/DNS server" },
      role: {
        ar: "Offer عنوان خيارات وحل أسماء",
        en: "Offer address options name resolution",
      },
      detail: {
        ar: "حجز خوادم واستبعاد بوابات.",
        en: "Server reservations gateway exclusions.",
      },
      examples: ["Offer/Ack"],
      hue: 335,
    },
    {
      id: "n3",
      label: { ar: "NTP موثوق (Trusted NTP)", en: "Trusted NTP" },
      role: {
        ar: "وقت موحد سجلات وشهادات",
        en: "Unified time logs/certificates",
      },
      detail: {
        ar: "طبقة أقل مصدر أوثق تحقق.",
        en: "Lower stratum more trusted verify.",
      },
      examples: ["Stratum"],
      hue: 10,
    },
  ],
  steps: [
    {
      title: { ar: "1 · Discover بث", en: "1 · Discover broadcast" },
      body: {
        ar: "عميل صفر عنوان يصرخ شبكة.",
        en: "Zero-address client shouts network.",
      },
      nodeIndex: 0,
      payload: "Discover",
    },
    {
      title: { ar: "2 · مرحّل يعبر", en: "2 · Relay crosses" },
      body: {
        ar: "helper أحادي خادم مركزي قسم.",
        en: "Helper unicast central server department.",
      },
      nodeIndex: 1,
      payload: "Relayed",
    },
    {
      title: { ar: "3 · Offer وAck", en: "3 · Offer and Ack" },
      body: {
        ar: "عنوان بوابة DNS مدة إيجار تثبت.",
        en: "Address gateway DNS lease install.",
      },
      nodeIndex: 2,
      payload: "Lease",
    },
    {
      title: { ar: "4 · DNS وNTP", en: "4 · DNS and NTP" },
      body: {
        ar: "اسم يحل وقت يزامن تشغيلًا.",
        en: "Name resolves time synchronizes operations.",
      },
      nodeIndex: 3,
      payload: "Resolved/synced",
    },
  ],
};

const ccnaSnmpSyslogFtpTftp: LessonInteractive = {
  title: {
    ar: "محاكاة مراقبة وسجلات (Monitoring/Logging Simulation)",
    en: "Monitoring/logging simulation",
  },
  intro: {
    ar: "جهاز يرسل trap وسجلًا مركزيًا ومدير يستعلم SNMP وملف ينقل آمنًا.",
    en: "Device sends trap and central log, manager polls SNMP, file transfers securely.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "موجّه مراقب (Monitored Router)", en: "Monitored router" },
      role: { ar: "واجهة تسقط حدثًا", en: "Interface falls event" },
      detail: {
        ar: "trap فوري وسجل خطورة 3.",
        en: "Immediate trap severity-3 log.",
      },
      examples: ["Trap"],
      hue: 25,
    },
    {
      id: "n1",
      label: { ar: "SNMPv3 مدير (SNMPv3 Manager)", en: "SNMPv3 manager" },
      role: {
        ar: "استعلام مصادق مشفر MIB",
        en: "Authenticated encrypted MIB poll",
      },
      detail: {
        ar: "authPriv لا community نصي.",
        en: "authPriv no plaintext community.",
      },
      examples: ["authPriv"],
      hue: 60,
    },
    {
      id: "n2",
      label: { ar: "خادم Syslog مركزي", en: "Central Syslog server" },
      role: { ar: "خطورة ووقت NTP بحث", en: "Severity/NTP time search" },
      detail: {
        ar: "حادثة أجهزة متعددة خط زمني واحد.",
        en: "Multi-device incident one timeline.",
      },
      examples: ["Severity 0-7"],
      hue: 95,
    },
    {
      id: "n3",
      label: { ar: "نقل SCP آمن (Secure SCP)", en: "Secure SCP" },
      role: { ar: "تهيئة/صورة مشفرة SSH", en: "Config/image encrypted SSH" },
      detail: {
        ar: "TFTP مختبر فقط بلا أمان.",
        en: "TFTP lab only no security.",
      },
      examples: ["SCP"],
      hue: 130,
    },
  ],
  steps: [
    {
      title: { ar: "1 · حدث يقع", en: "1 · Event occurs" },
      body: {
        ar: "رابط يسقط trap وسجل خطورة.",
        en: "Link falls trap and severity log.",
      },
      nodeIndex: 0,
      payload: "Link down",
    },
    {
      title: { ar: "2 · تنبيه فوري", en: "2 · Instant alert" },
      body: {
        ar: "trap مدير بلا انتظار استعلام.",
        en: "Trap manager no poll wait.",
      },
      nodeIndex: 1,
      payload: "Trap",
    },
    {
      title: { ar: "3 · سجل مركزي", en: "3 · Central log" },
      body: {
        ar: "وقت NTP خطورة بحث حادثة.",
        en: "NTP time severity incident search.",
      },
      nodeIndex: 2,
      payload: "Syslog",
    },
    {
      title: { ar: "4 · ملف آمن", en: "4 · Secure file" },
      body: {
        ar: "SCP تهيئة مشفرة نسخة موثقة.",
        en: "SCP encrypted config verified copy.",
      },
      nodeIndex: 3,
      payload: "SCP copy",
    },
  ],
};

const ccnaQosConcepts: LessonInteractive = {
  title: {
    ar: "محاكاة طوابير QoS (QoS Queuing Simulation)",
    en: "QoS queuing simulation",
  },
  intro: {
    ar: "رابط مزدحم صوت موسوم أولوية وبيانات ضمان ونسخ احتياطي ينتظر تشكيلًا.",
    en: "Congested link voice marked priority, data assured, backup waits shaping.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "صوت EF موسوم (EF Voice)", en: "EF voice" },
      role: { ar: "حساسية تأخير اهتزاز", en: "Delay/jitter sensitive" },
      detail: {
        ar: "طابور أولوية صارمة سقف معدل.",
        en: "Strict priority queue rate cap.",
      },
      examples: ["DSCP EF 46"],
      hue: 190,
    },
    {
      id: "n1",
      label: { ar: "بيانات أعمال AF (Business AF)", en: "Business AF" },
      role: { ar: "ضمان نطاق حد أدنى", en: "Minimum bandwidth assurance" },
      detail: {
        ar: "CBWFQ حصة عادلة ازدحامًا.",
        en: "CBWFQ fair share congestion.",
      },
      examples: ["AF41"],
      hue: 225,
    },
    {
      id: "n2",
      label: { ar: "نسخ احتياطي BE (Backup BE)", en: "Backup best-effort" },
      role: { ar: "ضخم صبور تأخيرًا", en: "Bulky delay-tolerant" },
      detail: {
        ar: "تشكيل ينعم انفجارات مزوّدًا.",
        en: "Shaping smooths bursts provider.",
      },
      examples: ["Shaping"],
      hue: 260,
    },
    {
      id: "n3",
      label: {
        ar: "رابط مزدحم خروج (Congested Egress)",
        en: "Congested egress",
      },
      role: {
        ar: "جدولة سياسة لا وصول أول",
        en: "Policy scheduling not first-arrival",
      },
      detail: {
        ar: "شرطة مدخل تسقط/تعيد وسم فائض.",
        en: "Ingress policing drops/remarks excess.",
      },
      examples: ["LLQ"],
      hue: 295,
    },
  ],
  steps: [
    {
      title: { ar: "1 · ازدحام يبدأ", en: "1 · Congestion starts" },
      body: {
        ar: "طلب يتجاوز سعة رابط خروج.",
        en: "Demand exceeds egress link capacity.",
      },
      nodeIndex: 3,
      payload: "Congested",
    },
    {
      title: { ar: "2 · صوت يقفز", en: "2 · Voice jumps" },
      body: {
        ar: "EF أولوية صارمة تأخير أدنى.",
        en: "EF strict priority lowest delay.",
      },
      nodeIndex: 0,
      payload: "Voice first",
    },
    {
      title: { ar: "3 · أعمال تضمن", en: "3 · Business assured" },
      body: {
        ar: "AF حصة نطاق مضمونة ازدحامًا.",
        en: "AF guaranteed bandwidth share congestion.",
      },
      nodeIndex: 1,
      payload: "AF share",
    },
    {
      title: { ar: "4 · نسخ يتشكل", en: "4 · Backup shaped" },
      body: {
        ar: "BE ينتظر طابورًا انفجار ينعم.",
        en: "BE waits queue burst smoothed.",
      },
      nodeIndex: 2,
      payload: "Shaped",
    },
  ],
};

const ccnaSshSecureRemoteManagement: LessonInteractive = {
  title: {
    ar: "محاكاة جلسة SSH (SSH Session Simulation)",
    en: "SSH session simulation",
  },
  intro: {
    ar: "مدير من شبكة إدارة يصادق مفتاحًا وACL مصدر يحرس VTY وTelnet مغلق.",
    en: "Manager from management network key-authenticates, source ACL guards VTY, Telnet closed.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: {
        ar: "محطة إدارة (Management Station)",
        en: "Management station",
      },
      role: { ar: "شبكة إدارة VLAN99", en: "Management VLAN99" },
      detail: { ar: "مصدر وحيد مسموح ACL.", en: "Only ACL-allowed source." },
      examples: ["192.168.99.10"],
      hue: 330,
    },
    {
      id: "n1",
      label: { ar: "ACL مصدر VTY (VTY Source ACL)", en: "VTY source ACL" },
      role: {
        ar: "يسمح إدارة يرفض بقية",
        en: "Permits management denies rest",
      },
      detail: {
        ar: "فحص قبل مطالبة كلمة مرور.",
        en: "Checked before password prompt.",
      },
      examples: ["access-class"],
      hue: 5,
    },
    {
      id: "n2",
      label: { ar: "SSH مشفر (Encrypted SSH)", en: "Encrypted SSH" },
      role: {
        ar: "مفتاح RSA/Ed25519 مصادقة مستخدم",
        en: "RSA/Ed25519 key user authentication",
      },
      detail: {
        ar: "transport ssh فقط Telnet مرفوض.",
        en: "transport ssh only Telnet refused.",
      },
      examples: ["SSH v2"],
      hue: 40,
    },
    {
      id: "n3",
      label: { ar: "جهاز مدار (Managed Device)", en: "Managed device" },
      role: { ar: "جلسة مميز مدققة AAA", en: "Privileged AAA-audited session" },
      detail: {
        ar: "أوامر تسجل محاسبة مركزية.",
        en: "Commands logged central accounting.",
      },
      examples: ["AAA accounting"],
      hue: 75,
    },
  ],
  steps: [
    {
      title: { ar: "1 · مصدر يفحص", en: "1 · Source checked" },
      body: {
        ar: "ACL إدارة يسمح محطة معروفة.",
        en: "Management ACL permits known station.",
      },
      nodeIndex: 1,
      payload: "Source permit",
    },
    {
      title: { ar: "2 · مفتاح يتحقق", en: "2 · Key verified" },
      body: {
        ar: "بصمة جهاز SSH معروفة مسبقًا.",
        en: "SSH device fingerprint known beforehand.",
      },
      nodeIndex: 2,
      payload: "Host key",
    },
    {
      title: { ar: "3 · مستخدم يصادق", en: "3 · User authenticates" },
      body: {
        ar: "مفتاح/AAA صلاحية مميز محدودة.",
        en: "Key/AAA limited privileged authorization.",
      },
      nodeIndex: 3,
      payload: "Authenticated",
    },
    {
      title: { ar: "4 · جلسة مدققة", en: "4 · Audited session" },
      body: {
        ar: "أوامر محاسبة Telnet مغلق نهائيًا.",
        en: "Command accounting Telnet permanently closed.",
      },
      nodeIndex: 3,
      payload: "Audited",
    },
  ],
};

const ccnaSecurityThreatsMitigation: LessonInteractive = {
  title: {
    ar: "محاكاة هجوم ودفاع طبقي (Attack/Defense Simulation)",
    en: "Attack/defense simulation",
  },
  intro: {
    ar: "تصيد يسرق بيانات وMFA وتجزئة ونسخ احتياطي يوقف انتشار فدية.",
    en: "Phishing steals credentials; MFA, segmentation, backups stop ransomware spread.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "مهاجم تصيد (Phishing Attacker)", en: "Phishing attacker" },
      role: {
        ar: "رسالة مقنعة بيانات اعتماد",
        en: "Convincing message credentials",
      },
      detail: {
        ar: "هندسة اجتماعية مدخل أرخص.",
        en: "Social engineering cheapest entry.",
      },
      examples: ["Phishing"],
      hue: 210,
    },
    {
      id: "n1",
      label: { ar: "مستخدم وMFA (User/MFA)", en: "User/MFA" },
      role: { ar: "كلمة مسروقة لا تكفي", en: "Stolen password insufficient" },
      detail: {
        ar: "عامل ثانٍ يوقف دخولًا غريبًا.",
        en: "Second factor stops foreign login.",
      },
      examples: ["MFA"],
      hue: 245,
    },
    {
      id: "n2",
      label: { ar: "تجزئة شبكة (Segmentation)", en: "Segmentation" },
      role: { ar: "ضيف/IoT معزول خوادم", en: "Guest/IoT isolated servers" },
      detail: {
        ar: "اختراق قسم لا ينتشر كله.",
        en: "One segment breach not whole spread.",
      },
      examples: ["Zero Trust"],
      hue: 280,
    },
    {
      id: "n3",
      label: { ar: "نسخ واستجابة (Backup/Response)", en: "Backup/response" },
      role: {
        ar: "نسخ معزولة استعادة مجربة",
        en: "Isolated tested-restore backups",
      },
      detail: {
        ar: "فدية بلا فدية استعادة موثقة.",
        en: "Ransomware no ransom documented restore.",
      },
      examples: ["3-2-1"],
      hue: 315,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تصيد يصل", en: "1 · Phishing arrives" },
      body: {
        ar: "بيانات اعتماد تدخل صفحة مزيفة.",
        en: "Credentials entered fake page.",
      },
      nodeIndex: 0,
      payload: "Phishing",
    },
    {
      title: { ar: "2 · MFA يوقف", en: "2 · MFA stops" },
      body: {
        ar: "دخول غريب عامل ثانٍ مفقود رفض.",
        en: "Foreign login missing second factor denied.",
      },
      nodeIndex: 1,
      payload: "MFA block",
    },
    {
      title: { ar: "3 · تجزئة تحتوي", en: "3 · Segmentation contains" },
      body: {
        ar: "جهاز مصاب قسم معزول خوادم محمية.",
        en: "Infected device isolated segment servers protected.",
      },
      nodeIndex: 2,
      payload: "Contained",
    },
    {
      title: { ar: "4 · استعادة نظيفة", en: "4 · Clean restore" },
      body: {
        ar: "نسخ معزولة مجربة عودة خدمة.",
        en: "Isolated tested backups service returns.",
      },
      nodeIndex: 3,
      payload: "Restored",
    },
  ],
};

const ccnaDeviceHardeningAaa: LessonInteractive = {
  title: { ar: "محاكاة AAA (AAA Simulation)", en: "AAA simulation" },
  intro: {
    ar: "مدير يصادق TACACS+ ويخوّل أوامر محدودة وتسجل محاسبة كل أمر.",
    en: "Admin authenticates TACACS+, authorized limited commands, accounting records every command.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "مدير شبكة (Network Admin)", en: "Network admin" },
      role: {
        ar: "هوية فردية لا مشتركة",
        en: "Individual not shared identity",
      },
      detail: {
        ar: "مساءلة شخصية كل جلسة.",
        en: "Personal accountability every session.",
      },
      examples: ["Named user"],
      hue: 160,
    },
    {
      id: "n1",
      label: {
        ar: "مصادقة TACACS+ (Authentication)",
        en: "TACACS+ authentication",
      },
      role: { ar: "من أنت خادم مركزي", en: "Who are you central server" },
      detail: {
        ar: "تشفير حمولة كاملة إدارة أجهزة.",
        en: "Full payload encryption device admin.",
      },
      examples: ["TACACS+"],
      hue: 195,
    },
    {
      id: "n2",
      label: {
        ar: "تخويل أوامر (Command Authorization)",
        en: "Command authorization",
      },
      role: { ar: "ماذا يسمح دورك", en: "What role permits" },
      detail: {
        ar: "مبتدئ عرض فقط كبير تغيير.",
        en: "Junior view only senior change.",
      },
      examples: ["Privilege"],
      hue: 230,
    },
    {
      id: "n3",
      label: { ar: "محاسبة (Accounting)", en: "Accounting" },
      role: { ar: "من فعل ماذا متى", en: "Who did what when" },
      detail: {
        ar: "سجل تدقيق حادثة وتغيير.",
        en: "Incident/change audit trail.",
      },
      examples: ["Audit log"],
      hue: 265,
    },
  ],
  steps: [
    {
      title: { ar: "1 · هوية تقدم", en: "1 · Identity presented" },
      body: {
        ar: "مستخدم فردي SSH إدارة.",
        en: "Individual user management SSH.",
      },
      nodeIndex: 0,
      payload: "Login",
    },
    {
      title: { ar: "2 · مصادقة مركزية", en: "2 · Central authentication" },
      body: {
        ar: "TACACS+ يتحقق هوية وكلمة.",
        en: "TACACS+ verifies identity/password.",
      },
      nodeIndex: 1,
      payload: "Authenticated",
    },
    {
      title: { ar: "3 · تخويل دور", en: "3 · Role authorization" },
      body: {
        ar: "أوامر مسموحة حسب دور فقط.",
        en: "Commands allowed by role only.",
      },
      nodeIndex: 2,
      payload: "Authorized",
    },
    {
      title: { ar: "4 · محاسبة تسجل", en: "4 · Accounting records" },
      body: {
        ar: "كل أمر وقت ونتيجة تدقيقًا.",
        en: "Every command time/result audited.",
      },
      nodeIndex: 3,
      payload: "Logged",
    },
  ],
};

const ccnaAclsTrafficFiltering: LessonInteractive = {
  title: {
    ar: "محاكاة أول تطابق ACL (ACL First-Match Simulation)",
    en: "ACL first-match simulation",
  },
  intro: {
    ar: "حزم تعبر قائمة مرتبة أول تطابق يقرر وضيّق قبل واسع وضمني أخير.",
    en: "Packets traverse ordered list first match decides, narrow before broad, implicit final.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "حزمة ضيف (Guest Packet)", en: "Guest packet" },
      role: { ar: "ضيف نحو خادم داخلي", en: "Guest toward internal server" },
      detail: {
        ar: "وجهة حساسة يجب حجبها.",
        en: "Sensitive destination must block.",
      },
      examples: ["Guest -> Server"],
      hue: 265,
    },
    {
      id: "n1",
      label: {
        ar: "قاعدة 10 حجب ضيق (Rule 10 Deny)",
        en: "Rule 10 narrow deny",
      },
      role: { ar: "ضيف خوادم رفض صريح", en: "Guest servers explicit deny" },
      detail: {
        ar: "ضيّق قبل أي سماح واسع.",
        en: "Narrow before any broad permit.",
      },
      examples: ["Deny guest"],
      hue: 300,
    },
    {
      id: "n2",
      label: {
        ar: "قاعدة 20 سماح إنترنت (Rule 20 Permit)",
        en: "Rule 20 internet permit",
      },
      role: { ar: "ضيف إنترنت فقط مسموح", en: "Guest internet only permitted" },
      detail: {
        ar: "حزمة إنترنت تتجاوز حجب خوادم لسماح.",
        en: "Internet packet passes server deny to permit.",
      },
      examples: ["Permit internet"],
      hue: 335,
    },
    {
      id: "n3",
      label: { ar: "رفض ضمني أخير (Implicit Deny)", en: "Implicit deny" },
      role: { ar: "غير مذكور يسقط صامتًا", en: "Unlisted silently dropped" },
      detail: {
        ar: "عدادات hits تثبت قاعدة عاملة.",
        en: "Hit counters prove working rule.",
      },
      examples: ["Implicit deny"],
      hue: 10,
    },
  ],
  steps: [
    {
      title: { ar: "1 · ضيف لخادم", en: "1 · Guest to server" },
      body: {
        ar: "قاعدة 10 تطابق رفض فوري.",
        en: "Rule 10 matches immediate deny.",
      },
      nodeIndex: 1,
      payload: "Denied",
    },
    {
      title: { ar: "2 · ضيف لإنترنت", en: "2 · Guest to internet" },
      body: {
        ar: "قاعدة 10 لا تطابق 20 تسمح.",
        en: "Rule 10 no match 20 permits.",
      },
      nodeIndex: 2,
      payload: "Permitted",
    },
    {
      title: { ar: "3 · مجهول آخر", en: "3 · Other unknown" },
      body: {
        ar: "لا قاعدة رفض ضمني أخير.",
        en: "No rule implicit final deny.",
      },
      nodeIndex: 3,
      payload: "Dropped",
    },
    {
      title: { ar: "4 · عدادات تتحقق", en: "4 · Counters verify" },
      body: {
        ar: "hits كل قاعدة دليل تطبيق.",
        en: "Each rule hits application evidence.",
      },
      nodeIndex: 3,
      payload: "Hit counts",
    },
  ],
};

const ccnaLayer2SecurityPortSecurity: LessonInteractive = {
  title: {
    ar: "محاكاة أمن طبقة ثانية (Layer-2 Security Simulation)",
    en: "Layer-2 security simulation",
  },
  intro: {
    ar: "محوّل غريب وDHCP مزيف وARP مسمم تواجه Port Security وSnooping وDAI.",
    en: "Rogue switch, fake DHCP, poisoned ARP face port security, snooping, DAI.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: {
        ar: "منفذ وصول محمي (Protected Access)",
        en: "Protected access port",
      },
      role: { ar: "MAC واحد مسموح لاصق", en: "One sticky MAC allowed" },
      detail: {
        ar: "محوّل غريب MAC ثانٍ إغلاق.",
        en: "Rogue switch second MAC shutdown.",
      },
      examples: ["Sticky MAC"],
      hue: 25,
    },
    {
      id: "n1",
      label: { ar: "DHCP Snooping", en: "DHCP snooping" },
      role: {
        ar: "ثقة صاعدة فقط خادم شرعي",
        en: "Trust uplink only legitimate server",
      },
      detail: {
        ar: "Offer مزيف منفذ غير موثوق يسقط.",
        en: "Fake offer untrusted port dropped.",
      },
      examples: ["Binding table"],
      hue: 60,
    },
    {
      id: "n2",
      label: { ar: "DAI فحص ARP", en: "DAI ARP inspection" },
      role: { ar: "ARP يطابق ربط DHCP", en: "ARP matches DHCP binding" },
      detail: {
        ar: "تسميم بوابة MAC مزيف يسقط.",
        en: "Gateway poisoning fake MAC dropped.",
      },
      examples: ["DAI"],
      hue: 95,
    },
    {
      id: "n3",
      label: { ar: "BPDU Guard", en: "BPDU guard" },
      role: {
        ar: "BPDU منفذ طرفي إغلاق err-disabled",
        en: "Edge BPDU err-disabled shutdown",
      },
      detail: {
        ar: "حلقة غريبة تمنع قبل انتشار.",
        en: "Rogue loop prevented before spread.",
      },
      examples: ["Err-disabled"],
      hue: 130,
    },
  ],
  steps: [
    {
      title: { ar: "1 · MAC غريب", en: "1 · Rogue MAC" },
      body: {
        ar: "ثانٍ منفذ وصول إغلاق تنبيه.",
        en: "Second access-port MAC shutdown alert.",
      },
      nodeIndex: 0,
      payload: "Violation",
    },
    {
      title: { ar: "2 · DHCP مزيف", en: "2 · Fake DHCP" },
      body: {
        ar: "Offer غير موثوق Snooping يسقطه.",
        en: "Untrusted offer snooping drops it.",
      },
      nodeIndex: 1,
      payload: "Dropped offer",
    },
    {
      title: { ar: "3 · ARP مسمم", en: "3 · Poisoned ARP" },
      body: { ar: "DAI ربط لا يطابق إسقاط.", en: "DAI binding mismatch drop." },
      nodeIndex: 2,
      payload: "ARP dropped",
    },
    {
      title: { ar: "4 · BPDU غريب", en: "4 · Rogue BPDU" },
      body: {
        ar: "Guard إغلاق err-disabled تحقيق يدوي.",
        en: "Guard err-disabled manual investigation.",
      },
      nodeIndex: 3,
      payload: "Port shut",
    },
  ],
};

const ccnaWirelessSecurityVpn: LessonInteractive = {
  title: {
    ar: "محاكاة WPA3 وVPN (WPA3/VPN Simulation)",
    en: "WPA3/VPN simulation",
  },
  intro: {
    ar: "عميل مؤسسي يصادق شهادة لاسلكيًا وفرع نفق IPsec مشفر مقرًا.",
    en: "Enterprise client certificate-authenticates wirelessly, branch IPsec encrypted tunnel to HQ.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "عميل موظف (Staff Client)", en: "Staff client" },
      role: { ar: "شهادة جهاز هوية", en: "Device certificate identity" },
      detail: {
        ar: "WPA3-Enterprise 802.1X RADIUS.",
        en: "WPA3-Enterprise 802.1X RADIUS.",
      },
      examples: ["WPA3-Ent"],
      hue: 190,
    },
    {
      id: "n1",
      label: { ar: "نقطة وصول/WLC (AP/WLC)", en: "AP/WLC" },
      role: {
        ar: "تشفير هواء مفاتيح فردية",
        en: "Air encryption individual keys",
      },
      detail: {
        ar: "ضيف معزول إنترنت فقط.",
        en: "Guest isolated internet only.",
      },
      examples: ["PMF"],
      hue: 225,
    },
    {
      id: "n2",
      label: { ar: "فرع VPN (Branch VPN)", en: "Branch VPN" },
      role: { ar: "IPsec IKEv2 نفق مشفر", en: "IPsec IKEv2 encrypted tunnel" },
      detail: {
        ar: "حركة فرع مقر سرية سلامة.",
        en: "Branch-HQ confidentiality integrity.",
      },
      examples: ["IKEv2"],
      hue: 260,
    },
    {
      id: "n3",
      label: { ar: "مقر HQ (Headquarters)", en: "Headquarters" },
      role: { ar: "فك نفق سياسة ACL", en: "Decapsulate ACL policy" },
      detail: {
        ar: "مصادقة طرفين شهادات قوية.",
        en: "Both-end strong certificate authentication.",
      },
      examples: ["HQ gateway"],
      hue: 295,
    },
  ],
  steps: [
    {
      title: { ar: "1 · شهادة تصادق", en: "1 · Certificate authenticates" },
      body: {
        ar: "RADIUS يقبل جهاز موظف معروفًا.",
        en: "RADIUS accepts known staff device.",
      },
      nodeIndex: 0,
      payload: "802.1X",
    },
    {
      title: { ar: "2 · هواء يشفر", en: "2 · Air encrypted" },
      body: {
        ar: "مفاتيح فردية ضيف معزول.",
        en: "Individual keys guest isolated.",
      },
      nodeIndex: 1,
      payload: "WPA3",
    },
    {
      title: { ar: "3 · نفق يبنى", en: "3 · Tunnel builds" },
      body: {
        ar: "IKEv2 شهادات IPsec فرع مقر.",
        en: "IKEv2 certificates IPsec branch-HQ.",
      },
      nodeIndex: 2,
      payload: "IPsec up",
    },
    {
      title: { ar: "4 · سياسة تطبق", en: "4 · Policy applies" },
      body: {
        ar: "فك نفق ACL أقسام مسموحة.",
        en: "Decapsulate department ACL allowed.",
      },
      nodeIndex: 3,
      payload: "Delivered",
    },
  ],
};

const ccnaSecurityOperationsLab: LessonInteractive = {
  title: {
    ar: "محاكاة حادثة أمنية (Security Incident Simulation)",
    en: "Security incident simulation",
  },
  intro: {
    ar: "تنبيه SIEM يقود احتواء جهاز وتحقيق سجلات واستئصال واستعادة موثقة.",
    en: "SIEM alert drives device containment, log investigation, eradication, documented recovery.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "تنبيه SIEM (SIEM Alert)", en: "SIEM alert" },
      role: { ar: "مسح منافذ جهاز ضيف", en: "Guest device port scan" },
      detail: {
        ar: "وقت NTP موحد ربط أدلة.",
        en: "Unified NTP evidence correlation.",
      },
      examples: ["Alert"],
      hue: 330,
    },
    {
      id: "n1",
      label: { ar: "احتواء (Containment)", en: "Containment" },
      role: { ar: "عزل منفذ/VLAN حجر", en: "Port/VLAN quarantine isolation" },
      detail: {
        ar: "انتشار يقف خدمة أعمال تستمر.",
        en: "Spread stops business continues.",
      },
      examples: ["Quarantine"],
      hue: 5,
    },
    {
      id: "n2",
      label: {
        ar: "تحقيق واستئصال (Investigate/Eradicate)",
        en: "Investigate/eradicate",
      },
      role: {
        ar: "سجلات ACL/DHCP/AAA سبب جذري",
        en: "ACL/DHCP/AAA logs root cause",
      },
      detail: {
        ar: "حساب مخترق يعطل ثغرة تغلق.",
        en: "Compromised account disabled hole closed.",
      },
      examples: ["Root cause"],
      hue: 40,
    },
    {
      id: "n3",
      label: { ar: "استعادة ودروس (Recover/Lessons)", en: "Recover/lessons" },
      role: {
        ar: "خدمة نظيفة قاعدة كشف جديدة",
        en: "Clean service new detection rule",
      },
      detail: {
        ar: "تقرير زمني قرارات تحسين دائم.",
        en: "Timeline report decisions permanent improvement.",
      },
      examples: ["Post-incident"],
      hue: 75,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تنبيه يصل", en: "1 · Alert arrives" },
      body: {
        ar: "SIEM مسح ضيف خطورة عالية.",
        en: "SIEM guest scan high severity.",
      },
      nodeIndex: 0,
      payload: "Alert",
    },
    {
      title: { ar: "2 · احتواء فوري", en: "2 · Immediate containment" },
      body: {
        ar: "عزل جهاز أعمال تستمر.",
        en: "Device isolated business continues.",
      },
      nodeIndex: 1,
      payload: "Contained",
    },
    {
      title: { ar: "3 · سبب يستأصل", en: "3 · Cause eradicated" },
      body: { ar: "سجلات حساب وثغرة إغلاق.", en: "Logs account/hole closed." },
      nodeIndex: 2,
      payload: "Eradicated",
    },
    {
      title: { ar: "4 · درس يثبت", en: "4 · Lesson installed" },
      body: {
        ar: "قاعدة كشف وسياسة محدثة دائمًا.",
        en: "Detection rule/policy permanently updated.",
      },
      nodeIndex: 3,
      payload: "Improved",
    },
  ],
};

const ccnaAutomationSdnControllers: LessonInteractive = {
  title: { ar: "محاكاة SDN (SDN Simulation)", en: "SDN simulation" },
  intro: {
    ar: "نية سياسة وحدة تحكم تترجم قواعد أجهزة وقياس عن بعد يغلق حلقة تحقق.",
    en: "Policy intent controller translates device rules, telemetry closes verification loop.",
  },
  layout: "tree",
  nodes: [
    {
      id: "n0",
      label: { ar: "نية أعمال (Business Intent)", en: "Business intent" },
      role: { ar: "ضيف إنترنت لا خوادم", en: "Guest internet no servers" },
      detail: {
        ar: "سياسة بلغة قصد لا CLI جهاز.",
        en: "Intent language not device CLI.",
      },
      examples: ["Intent"],
      hue: 210,
    },
    {
      id: "n1",
      label: { ar: "وحدة تحكم SDN (SDN Controller)", en: "SDN controller" },
      role: {
        ar: "خريطة شبكة ترجمة سياسة",
        en: "Network map policy translation",
      },
      detail: {
        ar: "واجهة شمالية تطبيقات جنوبية أجهزة.",
        en: "Northbound apps southbound devices.",
      },
      examples: ["Controller"],
      hue: 245,
    },
    {
      id: "n2",
      label: { ar: "أجهزة شبكة (Network Devices)", en: "Network devices" },
      role: { ar: "قواعد تمرير منفذة", en: "Forwarding rules enforced" },
      detail: {
        ar: "مستوى بيانات يمرر بسرعة عتاد.",
        en: "Data plane hardware-speed forwarding.",
      },
      examples: ["Data plane"],
      hue: 280,
    },
    {
      id: "n3",
      label: { ar: "قياس عن بعد (Telemetry)", en: "Telemetry" },
      role: {
        ar: "حالة أداء تحقق انحراف",
        en: "State/performance drift verification",
      },
      detail: {
        ar: "حلقة مغلقة إصلاح ذاتي مراقب.",
        en: "Closed loop monitored self-repair.",
      },
      examples: ["Telemetry"],
      hue: 315,
    },
  ],
  steps: [
    {
      title: { ar: "1 · نية تعلن", en: "1 · Intent declared" },
      body: {
        ar: "ضيف إنترنت فقط قصد أعمال.",
        en: "Guest internet only business intent.",
      },
      nodeIndex: 0,
      payload: "Intent",
    },
    {
      title: { ar: "2 · تحكم يترجم", en: "2 · Controller translates" },
      body: {
        ar: "سياسة قواعد كل جهاز متأثر.",
        en: "Policy rules every affected device.",
      },
      nodeIndex: 1,
      payload: "Translated",
    },
    {
      title: { ar: "3 · أجهزة تنفذ", en: "3 · Devices enforce" },
      body: {
        ar: "تمرير عتادي قواعد جديدة.",
        en: "Hardware forwarding new rules.",
      },
      nodeIndex: 2,
      payload: "Enforced",
    },
    {
      title: { ar: "4 · قياس يتحقق", en: "4 · Telemetry verifies" },
      body: {
        ar: "انحراف يكشف ويصلح حلقة مغلقة.",
        en: "Drift detected repaired closed loop.",
      },
      nodeIndex: 3,
      payload: "Verified",
    },
  ],
};

const ccnaRestApisNetwork: LessonInteractive = {
  title: {
    ar: "محاكاة REST CRUD (REST CRUD Simulation)",
    en: "REST CRUD simulation",
  },
  intro: {
    ar: "عميل يقرأ واجهات GET وينشئ POST ويعدل PATCH ويحذف DELETE رموز حالة.",
    en: "Client reads interfaces GET, creates POST, modifies PATCH, deletes DELETE status codes.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "عميل API (API Client)", en: "API client" },
      role: { ar: "رمز مصادقة HTTPS", en: "HTTPS authentication token" },
      detail: {
        ar: "أسرار بيئة آمنة لا كود.",
        en: "Secrets secure environment not code.",
      },
      examples: ["Bearer token"],
      hue: 160,
    },
    {
      id: "n1",
      label: { ar: "GET قراءة (GET Read)", en: "GET read" },
      role: { ar: "واجهات حالة 200 JSON", en: "Interfaces 200 JSON" },
      detail: {
        ar: "آمن متكرر بلا تغيير حالة.",
        en: "Safe repeatable no state change.",
      },
      examples: ["200 OK"],
      hue: 195,
    },
    {
      id: "n2",
      label: { ar: "POST/PATCH تغيير (POST/PATCH)", en: "POST/PATCH change" },
      role: {
        ar: "إنشاء 201 تعديل جزئي 200",
        en: "Create 201 partial modify 200",
      },
      detail: {
        ar: "تحقق مخطط قبل تطبيق إنتاج.",
        en: "Schema validate before production apply.",
      },
      examples: ["201/200"],
      hue: 230,
    },
    {
      id: "n3",
      label: { ar: "DELETE وأخطاء (DELETE/Errors)", en: "DELETE/errors" },
      role: {
        ar: "حذف 204 خطأ 4xx عميل 5xx خادم",
        en: "Delete 204 4xx client 5xx server",
      },
      detail: {
        ar: "مهلة وإعادة محاولة أسية حذرة.",
        en: "Timeout careful exponential retry.",
      },
      examples: ["204/404/500"],
      hue: 265,
    },
  ],
  steps: [
    {
      title: { ar: "1 · قراءة GET", en: "1 · GET read" },
      body: { ar: "واجهات JSON حالة 200.", en: "Interfaces JSON 200." },
      nodeIndex: 1,
      payload: "GET 200",
    },
    {
      title: { ar: "2 · إنشاء POST", en: "2 · POST create" },
      body: {
        ar: "مورد جديد 201 موقع مورد.",
        en: "New resource 201 location.",
      },
      nodeIndex: 2,
      payload: "POST 201",
    },
    {
      title: { ar: "3 · تعديل PATCH", en: "3 · PATCH modify" },
      body: {
        ar: "حقل واحد يتغير بقية تبقى.",
        en: "One field changes rest remains.",
      },
      nodeIndex: 2,
      payload: "PATCH 200",
    },
    {
      title: { ar: "4 · حذف DELETE", en: "4 · DELETE remove" },
      body: { ar: "204 نجاح بلا جسم رد.", en: "204 success no response body." },
      nodeIndex: 3,
      payload: "DELETE 204",
    },
  ],
};

const ccnaJsonYamlDataFormats: LessonInteractive = {
  title: {
    ar: "محاكاة تحويل بيانات (Data Format Simulation)",
    en: "Data format simulation",
  },
  intro: {
    ar: "نية YAML تتحقق مخططًا وتتحول JSON API وXML جهاز دون فقد معنى.",
    en: "YAML intent schema-validates, converts API JSON and device XML without meaning loss.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "نية YAML (YAML Intent)", en: "YAML intent" },
      role: {
        ar: "أقسام VLANs بوابات مقروءة",
        en: "Readable departments VLANs gateways",
      },
      detail: {
        ar: "مسافات بنية أخطاء إزاحة خطيرة.",
        en: "Indentation structure dangerous offset errors.",
      },
      examples: ["YAML"],
      hue: 265,
    },
    {
      id: "n1",
      label: { ar: "تحقق مخطط (Schema Validation)", en: "Schema validation" },
      role: {
        ar: "أنواع نطاقات مطلوبة فريدة",
        en: "Types ranges required unique",
      },
      detail: {
        ar: "VLAN 5000 يرفض قبل جهاز.",
        en: "VLAN 5000 rejected before device.",
      },
      examples: ["Schema"],
      hue: 300,
    },
    {
      id: "n2",
      label: { ar: "JSON API (JSON API)", en: "JSON API" },
      role: {
        ar: "كائنات قوائم أنواع صريحة",
        en: "Objects lists explicit types",
      },
      detail: {
        ar: "واجهة REST جسم طلب دقيق.",
        en: "REST precise request body.",
      },
      examples: ["JSON"],
      hue: 335,
    },
    {
      id: "n3",
      label: { ar: "XML/NETCONF جهاز (Device XML)", en: "Device XML/NETCONF" },
      role: {
        ar: "وسوم مساحات أسماء نموذج YANG",
        en: "Tags namespaces YANG model",
      },
      detail: {
        ar: "معنى واحد تمثيلات متعددة.",
        en: "One meaning multiple representations.",
      },
      examples: ["XML"],
      hue: 10,
    },
  ],
  steps: [
    {
      title: { ar: "1 · نية تكتب", en: "1 · Intent written" },
      body: {
        ar: "YAML أقسام بوابات مقروءة بشرًا.",
        en: "YAML human-readable departments gateways.",
      },
      nodeIndex: 0,
      payload: "YAML",
    },
    {
      title: { ar: "2 · مخطط يتحقق", en: "2 · Schema validates" },
      body: {
        ar: "نطاقات وتفرد أخطاء مبكرة.",
        en: "Ranges/uniqueness early errors.",
      },
      nodeIndex: 1,
      payload: "Valid",
    },
    {
      title: { ar: "3 · JSON يرسل", en: "3 · JSON sent" },
      body: { ar: "API كائن أنواع صريحة.", en: "API explicit-type object." },
      nodeIndex: 2,
      payload: "JSON",
    },
    {
      title: { ar: "4 · جهاز يمثل", en: "4 · Device represents" },
      body: {
        ar: "XML/YANG معنى محفوظ كاملًا.",
        en: "XML/YANG meaning fully preserved.",
      },
      nodeIndex: 3,
      payload: "XML",
    },
  ],
};

const ccnaConfigurationManagementAnsible: LessonInteractive = {
  title: {
    ar: "محاكاة Ansible (Ansible Simulation)",
    en: "Ansible simulation",
  },
  intro: {
    ar: "مخزون ومتغيرات وقالب Jinja2 ودفتر تشغيل حالة مرغوبة عديمة أثر مكرر.",
    en: "Inventory variables Jinja2 template playbook desired state idempotent.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "مخزون أجهزة (Inventory)", en: "Device inventory" },
      role: {
        ar: "مجموعات موجّهات محوّلات فرع",
        en: "Router/switch/branch groups",
      },
      detail: {
        ar: "متغيرات مجموعة وجهاز تتغلب.",
        en: "Group/host variables override.",
      },
      examples: ["Inventory"],
      hue: 25,
    },
    {
      id: "n1",
      label: { ar: "قالب Jinja2 (Jinja2 Template)", en: "Jinja2 template" },
      role: {
        ar: "VLANs حلقة متغيرات قسم",
        en: "VLAN loop department variables",
      },
      detail: {
        ar: "تهيئة مولدة مراجعة قبل دفع.",
        en: "Generated config reviewed before push.",
      },
      examples: ["Template"],
      hue: 60,
    },
    {
      id: "n2",
      label: { ar: "دفتر تشغيل (Playbook)", en: "Playbook" },
      role: {
        ar: "مهام حالة مرغوبة معالجات",
        en: "Desired-state tasks handlers",
      },
      detail: {
        ar: "وضع فحص فرق قبل إنتاج.",
        en: "Check mode diff before production.",
      },
      examples: ["--check --diff"],
      hue: 95,
    },
    {
      id: "n3",
      label: { ar: "عديم أثر مكرر (Idempotent)", en: "Idempotent" },
      role: { ar: "تشغيل ثانٍ تغيير صفر", en: "Second run zero change" },
      detail: {
        ar: "انحراف يدوي يصحح تشغيل تالٍ.",
        en: "Manual drift corrected next run.",
      },
      examples: ["changed=0"],
      hue: 130,
    },
  ],
  steps: [
    {
      title: { ar: "1 · مخزون يختار", en: "1 · Inventory selects" },
      body: {
        ar: "محوّلات وصول مجموعة مستهدفة.",
        en: "Access switches target group.",
      },
      nodeIndex: 0,
      payload: "Hosts",
    },
    {
      title: { ar: "2 · قالب يولد", en: "2 · Template generates" },
      body: {
        ar: "متغيرات VLAN تهيئة كل جهاز.",
        en: "VLAN variables each device config.",
      },
      nodeIndex: 1,
      payload: "Rendered",
    },
    {
      title: { ar: "3 · فحص فرق", en: "3 · Check diff" },
      body: {
        ar: "تغييرات متوقعة مراجعة آمنة.",
        en: "Expected changes safe review.",
      },
      nodeIndex: 2,
      payload: "Diff",
    },
    {
      title: { ar: "4 · تطبيق وتكرار", en: "4 · Apply and repeat" },
      body: {
        ar: "أول يغير ثانٍ صفر عديم أثر.",
        en: "First changes second zero idempotent.",
      },
      nodeIndex: 3,
      payload: "changed=0",
    },
  ],
};

const ccnaPythonNetworkAutomation: LessonInteractive = {
  title: {
    ar: "محاكاة أتمتة Python (Python Automation Simulation)",
    en: "Python automation simulation",
  },
  intro: {
    ar: "سكربت يقرأ مخزونًا ويتصل SSH/API ويتحقق مخرجات ويسجل تقريرًا آمنًا.",
    en: "Script reads inventory, connects SSH/API, validates output, logs safe report.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: { ar: "مخزون CSV/JSON (Inventory)", en: "CSV/JSON inventory" },
      role: { ar: "أجهزة أدوار بيئات", en: "Devices roles environments" },
      detail: {
        ar: "أسرار بيئة خزنة لا ملف.",
        en: "Secrets environment vault not file.",
      },
      examples: ["Inventory"],
      hue: 190,
    },
    {
      id: "n1",
      label: { ar: "اتصال Netmiko/API (Connect)", en: "Netmiko/API connect" },
      role: { ar: "SSH CLI أو REST منظم", en: "SSH CLI or structured REST" },
      detail: {
        ar: "مهلات استثناءات جهاز فاشل لا يوقف كله.",
        en: "Timeouts exceptions failed device not stop all.",
      },
      examples: ["Netmiko"],
      hue: 225,
    },
    {
      id: "n2",
      label: { ar: "تحقق مخرجات (Validate Output)", en: "Validate output" },
      role: {
        ar: "تحليل حالة مقارنة متوقع",
        en: "Parse state compare expected",
      },
      detail: {
        ar: "تغيير بعد تحقق قبل/بعد موثق.",
        en: "Change after before/after documented validation.",
      },
      examples: ["Assertions"],
      hue: 260,
    },
    {
      id: "n3",
      label: { ar: "تقرير وسجل (Report/Log)", en: "Report/log" },
      role: { ar: "نجاح فشل فرق زمن", en: "Success failure diff time" },
      detail: {
        ar: "تشغيل مجدول تدقيق قابل إعادة.",
        en: "Scheduled auditable repeatable run.",
      },
      examples: ["Report"],
      hue: 295,
    },
  ],
  steps: [
    {
      title: { ar: "1 · مخزون يقرأ", en: "1 · Inventory read" },
      body: {
        ar: "أجهزة أدوار أسرار خزنة.",
        en: "Devices roles vault secrets.",
      },
      nodeIndex: 0,
      payload: "Hosts loaded",
    },
    {
      title: { ar: "2 · اتصال آمن", en: "2 · Secure connect" },
      body: {
        ar: "SSH/API مهلة معالجة فشل.",
        en: "SSH/API timeout failure handling.",
      },
      nodeIndex: 1,
      payload: "Connected",
    },
    {
      title: { ar: "3 · حالة تتحقق", en: "3 · State validated" },
      body: {
        ar: "مخرجات متوقع فروق واضحة.",
        en: "Output expected clear diffs.",
      },
      nodeIndex: 2,
      payload: "Validated",
    },
    {
      title: { ar: "4 · تقرير يصدر", en: "4 · Report issued" },
      body: {
        ar: "نجاح فشل زمن تدقيق كامل.",
        en: "Success failure time full audit.",
      },
      nodeIndex: 3,
      payload: "Report",
    },
  ],
};

const ccnaCapstoneExamReadiness: LessonInteractive = {
  title: {
    ar: "محاكاة مشروع ختامي (Capstone Simulation)",
    en: "Capstone simulation",
  },
  intro: {
    ar: "تصميم شركة يبنى طبقات ويختبر أعطالًا مقصودة ويوثق دليل تشغيل.",
    en: "Company design built in layers, deliberately fault-tested, operations guide documented.",
  },
  layout: "flow",
  nodes: [
    {
      id: "n0",
      label: {
        ar: "تصميم وعنونة (Design/Addressing)",
        en: "Design/addressing",
      },
      role: { ar: "طوبولوجيا VLSM IPv6 خطة", en: "Topology VLSM IPv6 plan" },
      detail: {
        ar: "قرارات موثقة أسباب بدائل.",
        en: "Documented decisions reasons alternatives.",
      },
      examples: ["Design doc"],
      hue: 330,
    },
    {
      id: "n1",
      label: { ar: "وصول وتوجيه (Access/Routing)", en: "Access/routing" },
      role: {
        ar: "VLAN STP EtherChannel OSPF HSRP",
        en: "VLAN STP EtherChannel OSPF HSRP",
      },
      detail: {
        ar: "تكرار مقصود لا حلقات صدفة.",
        en: "Deliberate redundancy no accidental loops.",
      },
      examples: ["OSPF/HSRP"],
      hue: 5,
    },
    {
      id: "n2",
      label: { ar: "خدمات وأمن (Services/Security)", en: "Services/security" },
      role: {
        ar: "NAT DHCP DNS ACL SSH WLAN",
        en: "NAT DHCP DNS ACL SSH WLAN",
      },
      detail: {
        ar: "أقل صلاحية تجزئة دفاع طبقي.",
        en: "Least privilege segmentation layered defense.",
      },
      examples: ["ACL/SSH"],
      hue: 40,
    },
    {
      id: "n3",
      label: {
        ar: "اختبار أعطال وتوثيق (Fault Test/Docs)",
        en: "Fault test/docs",
      },
      role: {
        ar: "رابط وجهاز يسقطان استرداد يقاس",
        en: "Link/device fall recovery measured",
      },
      detail: {
        ar: "دليل تشغيل نسخ استعادة مجربة.",
        en: "Operations guide tested restore backups.",
      },
      examples: ["Runbook"],
      hue: 75,
    },
  ],
  steps: [
    {
      title: { ar: "1 · صمم ووثق", en: "1 · Design/document" },
      body: {
        ar: "طوبولوجيا عنونة أسباب قرارات.",
        en: "Topology addressing decision reasons.",
      },
      nodeIndex: 0,
      payload: "Design",
    },
    {
      title: { ar: "2 · ابنِ طبقات", en: "2 · Build layers" },
      body: {
        ar: "وصول توجيه خدمات أمن ترتيبًا.",
        en: "Access routing services security order.",
      },
      nodeIndex: 1,
      payload: "Built",
    },
    {
      title: { ar: "3 · اكسر عمدًا", en: "3 · Break deliberately" },
      body: {
        ar: "رابط وجهاز سقوط استرداد مقاس.",
        en: "Link/device fall measured recovery.",
      },
      nodeIndex: 3,
      payload: "Fault test",
    },
    {
      title: { ar: "4 · سلّم دليلًا", en: "4 · Hand over guide" },
      body: {
        ar: "تشغيل نسخ استعادة دروس موثقة.",
        en: "Operations backups restore lessons documented.",
      },
      nodeIndex: 3,
      payload: "Runbook",
    },
  ],
};

const ccnpCampus: LessonInteractive = {
  title: {
    ar: "محاكاة معمارية حرم مؤسسي (Enterprise Campus Simulation)",
    en: "Enterprise campus architecture simulation",
  },
  intro: {
    ar: "تتبّع حزمة من مستخدم مبيعات إلى خادم مركز بيانات عبر طبقات الوصول (Access) والتوزيع (Distribution) والنواة (Core)، ثم شاهد استمرار الاتصال عند سقوط رابط بفضل التكرار (Redundancy) كما ستبنيه في مختبر Packet Tracer.",
    en: "Follow a packet from a sales user to a data-center server through access, distribution, and core layers, then watch connectivity survive a link failure through redundancy, as you will build in the Packet Tracer lab.",
  },
  layout: "topology",
  nodes: [
    {
      id: "user",
      icon: "pc",
      label: { ar: "مستخدم مبيعات (Sales User)", en: "Sales User" },
      role: { ar: "جهاز طرفي في VLAN 10", en: "Endpoint in VLAN 10" },
      detail: {
        ar: "يرسل المستخدم طلبًا إلى خادم خارج قسمه، فيوجهه إلى بوابته الافتراضية عند طبقة التوزيع لأن الوجهة خارج شبكته المحلية.",
        en: "The user sends a request to a server outside the department, forwarding it to the default gateway at distribution because the destination is outside the local network.",
      },
      examples: ["VLAN 10", "10.10.10.50"],
      hue: 265,
    },
    {
      id: "access",
      icon: "switch",
      label: { ar: "مبدّل وصول (Access Switch)", en: "Access Switch" },
      role: {
        ar: "منافذ مستخدمين وأمن منافذ وPoE",
        en: "User ports, port security, PoE",
      },
      detail: {
        ar: "يستقبل الإطار من منفذ وصول، يتحقق من هوية وأمن المنفذ، ثم يرسله موسومًا عبر جذع (Trunk) مقيد إلى مبدّلي التوزيع برابطين مكررين.",
        en: "Receives the frame on an access port, checks identity and port security, then sends it tagged over a restricted trunk to both distribution switches on redundant links.",
      },
      examples: ["802.1Q Trunk", "Port Security"],
      hue: 215,
    },
    {
      id: "distribution",
      icon: "switch",
      label: { ar: "مبدّلا توزيع (Distribution Pair)", en: "Distribution Pair" },
      role: {
        ar: "بوابات وسياسات وتلخيص مسارات",
        en: "Gateways, policy, summarization",
      },
      detail: {
        ar: "عقل الحرم: بوابة افتراضية متكررة FHRP، وسياسات ACL وQoS بين الأقسام، وجذر STP محاذى للبوابة النشطة، وتلخيص عناوين المبنى نحو النواة.",
        en: "The campus brain: redundant FHRP gateway, ACL and QoS policy between departments, STP root aligned with the active gateway, and building address summarization toward the core.",
      },
      examples: ["FHRP", "ACL / QoS", "Summarization"],
      hue: 175,
    },
    {
      id: "core",
      icon: "router",
      label: { ar: "نواة الحرم (Campus Core)", en: "Campus Core" },
      role: {
        ar: "نقل سريع بلا سياسات معقدة",
        en: "Fast transport, no complex policy",
      },
      detail: {
        ar: "تنقل النواة الحزمة بأقصى سرعة بين مباني الحرم ومركز البيانات، دون تصفية معقدة تبطئها؛ السياسات عند التوزيع والحواف.",
        en: "The core transports the packet at maximum speed between campus buildings and the data center, without complex filtering slowing it; policy lives at distribution and edges.",
      },
      examples: ["ECMP", "10/40/100G"],
      hue: 140,
    },
    {
      id: "server",
      icon: "server",
      label: {
        ar: "خادم مركز بيانات (Data-Center Server)",
        en: "Data-Center Server",
      },
      role: { ar: "يعالج الطلب ويرد", en: "Processes and replies" },
      detail: {
        ar: "يستلم الخادم الطلب عبر ورقة مركز بيانات، يعالجه، ويعيد الرد بمسار مكرر قد يختلف عن مسار الذهاب دون أن يشعر المستخدم.",
        en: "The server receives the request via a data-center leaf, processes it, and returns the reply over a redundant path that may differ from the forward path without the user noticing.",
      },
      examples: ["Leaf-Spine", "Response"],
      hue: 100,
    },
  ],
  steps: [
    {
      title: {
        ar: "1 · طلب يغادر قسم المبيعات",
        en: "1 · Request leaves Sales",
      },
      body: {
        ar: "وجهة خارج VLAN 10 تعني إرسال الإطار إلى البوابة الافتراضية عند التوزيع.",
        en: "A destination outside VLAN 10 means framing toward the distribution default gateway.",
      },
      nodeIndex: 0,
      payload: "Request →",
    },
    {
      title: { ar: "2 · وصول يتحقق ويوسم", en: "2 · Access checks and tags" },
      body: {
        ar: "أمن منفذ وهوية، ثم جذع مقيد يحمل VLAN 10 موسومة نحو التوزيع.",
        en: "Port security and identity, then a restricted trunk carries tagged VLAN 10 toward distribution.",
      },
      nodeIndex: 1,
      payload: "802.1Q VLAN 10",
    },
    {
      title: {
        ar: "3 · توزيع يطبق سياسة ويوجه",
        en: "3 · Distribution applies policy and routes",
      },
      body: {
        ar: "بوابة FHRP نشطة وسياسة ACL تسمح بمرور مبيعات إلى خادم، وتلخيص يخفي تفاصيل مبنى عن نواة.",
        en: "Active FHRP gateway and ACL policy allow Sales to the server; summarization hides building details from the core.",
      },
      nodeIndex: 2,
      payload: "Policy ✓ Route →",
    },
    {
      title: { ar: "4 · نواة تنقل بسرعة", en: "4 · Core transports fast" },
      body: {
        ar: "مسارات متساوية ECMP نحو مركز بيانات بلا سياسات معقدة في قلب نقل.",
        en: "Equal ECMP paths toward the data center with no complex policy in the transport heart.",
      },
      nodeIndex: 3,
      payload: "ECMP →",
    },
    {
      title: { ar: "5 · خادم يرد", en: "5 · Server replies" },
      body: {
        ar: "رد يعبر نواة وتوزيعًا ووصولًا إلى مستخدم، بمسار مكرر مستقل.",
        en: "The reply crosses core, distribution, and access back to the user over an independent redundant path.",
      },
      nodeIndex: 4,
      payload: "Response ✓",
    },
    {
      title: {
        ar: "6 · سقوط رابط وبقاء خدمة",
        en: "6 · Link failure, service survives",
      },
      body: {
        ar: "عطّل رابط وصول-توزيع واحدًا في مختبر Packet Tracer: STP وFHRP وحزم روابط تنقل حركة لبديل بلا إغلاق قسم.",
        en: "Disable one access-distribution link in the Packet Tracer lab: STP, FHRP, and bundles move traffic to the alternative without closing the department.",
      },
      nodeIndex: 2,
      payload: "Failover ✓",
    },
  ],
};
export const lessonInteractives: Record<string, LessonInteractive> = {
  ...dayZeroInteractives,
  ...backendInteractives,
  "networking-fundamentals/osi-tcp-ip-layers": osi,
  "networking-fundamentals/networking-mental-model": packetJourney,
  ...networkingFundamentalsInteractives,
  "linux/filesystem-hierarchy": fhs,
  "linux/text-processing-pipes": pipes,
  ...cloudSecurityInteractives,
  ...networkSecurityInteractives,
  ...androidKotlinInteractives,
  ...iosSwiftInteractives,
  ...uiUxInteractives,
  ...tailwindInteractives,
  ...socLessonInteractives,
  ...windowsSecurityInteractives,
  ...appsSecInteractives,
  ...cyberWebReviewInteractives,
  ...webFrameworkInteractives,
  "html/basic-html-syntax": domTree,
  "javascript/dom-architecture-traversal": domTree,
  "css/box-model": boxModel,
  "css/flexbox-grid": flexGrid,
  "javascript/event-loop-microtasks": eventLoop,
  "javascript/promises-internals": promises,
  "javascript/async-await-concurrency": promises,
  "typescript/typescript-primitives-inference": tsTypes,
  "typescript/typescript-unions-narrowing": tsNarrowing,
  "ccna/ccna-roadmap-components-topologies":
    ccnaCcnaRoadmapComponentsTopologies,
  "ccna/osi-tcpip-encapsulation-transport": ccnaOsiTcpipEncapsulationTransport,
  "ccna/cabling-interfaces-physical": ccnaCablingInterfacesPhysical,
  "ccna/ios-cli-initial-configuration": ccnaIosCliInitialConfiguration,
  "ccna/ipv4-addressing-subnetting": ccnaIpv4AddressingSubnetting,
  "ccna/vlsm-address-planning": ccnaVlsmAddressPlanning,
  "ccna/ipv6-addressing-slaac": ccnaIpv6AddressingSlaac,
  "ccna/vlans-segmentation": ccnaVlansSegmentation,
  "ccna/trunking-8021q": ccnaTrunking8021q,
  "ccna/inter-vlan-routing": ccnaInterVlanRouting,
  "ccna/etherchannel-lacp": ccnaEtherchannelLacp,
  "ccna/stp-rstp": ccnaStpRstp,
  "ccna/wireless-architectures-wlan": ccnaWirelessArchitecturesWlan,
  "ccna/routing-table-forwarding": ccnaRoutingTableForwarding,
  "ccna/static-routing": ccnaStaticRouting,
  "ccna/ospf-single-area": ccnaOspfSingleArea,
  "ccna/ospf-adjacency-troubleshooting": ccnaOspfAdjacencyTroubleshooting,
  "ccna/fhrp-hsrp-gateway-redundancy": ccnaFhrpHsrpGatewayRedundancy,
  "ccna/ipv6-routing-ospfv3": ccnaIpv6RoutingOspfv3,
  "ccna/nat-pat-translation": ccnaNatPatTranslation,
  "ccna/dhcp-dns-ntp-services": ccnaDhcpDnsNtpServices,
  "ccna/snmp-syslog-ftp-tftp": ccnaSnmpSyslogFtpTftp,
  "ccna/qos-concepts": ccnaQosConcepts,
  "ccna/ssh-secure-remote-management": ccnaSshSecureRemoteManagement,
  "ccna/security-threats-mitigation": ccnaSecurityThreatsMitigation,
  "ccna/device-hardening-aaa": ccnaDeviceHardeningAaa,
  "ccna/acls-traffic-filtering": ccnaAclsTrafficFiltering,
  "ccna/layer2-security-port-security": ccnaLayer2SecurityPortSecurity,
  "ccna/wireless-security-vpn": ccnaWirelessSecurityVpn,
  "ccna/security-operations-lab": ccnaSecurityOperationsLab,
  "ccna/automation-sdn-controllers": ccnaAutomationSdnControllers,
  "ccna/rest-apis-network": ccnaRestApisNetwork,
  "ccna/json-yaml-data-formats": ccnaJsonYamlDataFormats,
  "ccna/configuration-management-ansible": ccnaConfigurationManagementAnsible,
  "ccna/python-network-automation": ccnaPythonNetworkAutomation,
  "ccna/capstone-exam-readiness": ccnaCapstoneExamReadiness,
  "ccnp/ccnp-enterprise-architecture": ccnpCampus,
  ...databaseFundamentalsInteractives,
  ...operatingSystemsInteractives,
  ...machineLearningInteractives,
  ...generativeAiInteractives,
  ...terraformLessonInteractives,
  ...observabilityLessonInteractives,
  ...ansibleLessonInteractives,
  ...softwareTestingInteractives,
  ...compilersInteractives,
  ...softwareEngineeringInteractives,
  ...computerArchitectureInteractives,
  ...assemblyLessonInteractives,
  ...logicInteractives,
  ...graphqlLessonInteractives,
  ...webPerformanceInteractives,
  ...englishForAiLessonInteractives,
  ...redTeamLessonInteractives,
  ...dataWarehousingLessonInteractives,
  ...platformEngineeringLessonInteractives,
  ...aiSafetyEthicsLessonInteractives,
  ...bigDataSparkLessonInteractives,
  ...grcLessonInteractives,
  ...dataGovernanceLessonInteractives,
  ...blueTeamDetectionLessonInteractives,
  ...transformersLlmsLessonInteractives,
  ...optimizationMathLessonInteractives,
  ...kafkaStreamingLessonInteractives,
  ...modernDataStackLessonInteractives,
  ...digitalForensicsLessonInteractives,
  ...devsecopsLessonInteractives,
  ...malwareAnalysisLessonInteractives,
  ...aiResearchLessonInteractives,
  ...aiAgentsLessonInteractives,
  ...reinforcementLearningLessonInteractives,
  ...ragSystemsLessonInteractives,
};

export function getLessonInteractive(
  courseSlug: string,
  lessonSlug: string,
): LessonInteractive | undefined {
  const key = `${courseSlug}/${lessonSlug}`;
  return (
    lessonInteractives[key] ??
    dayZeroInteractives[key] ??
    appsSecInteractives[key] ??
    backendInteractives[key] ??
    webFrameworkInteractives[key] ??
    firstLessonInteractives[key] ??
    cloudSecurityInteractives[key] ??
    networkSecurityInteractives[key] ??
    androidKotlinInteractives[key] ??
    iosSwiftInteractives[key] ??
    uiUxInteractives[key] ??
    tailwindInteractives[key] ??
    socLessonInteractives[key] ??
    windowsSecurityInteractives[key] ??
    networkingFundamentalsInteractives[key] ??
    ethicalSecurityLabsInteractives[key] ??
    langLessonInteractives[key] ??
    databaseFundamentalsInteractives[key] ??
    postgresqlLessonInteractives[key] ??
    computationalThinkingInteractives[key] ??
    computerScienceFoundationsInteractives[key] ??
    algorithmsLessonInteractives[key] ??
    dataStructuresLessonInteractives[key] ??
    mathFoundationsInteractives[key] ??
    discreteMathInteractives[key] ??
    linearAlgebraInteractives[key] ??
    operatingSystemsInteractives[key] ??
    cryptographyLessonInteractives[key] ??
    mongodbLessonInteractives[key] ??
    excelDataAnalysisInteractives[key] ??
    dataAnalysisInteractives[key] ??
    dataVisualizationLessonInteractives[key] ??
    aiFundamentalsInteractives[key] ??
    powerBiLessonInteractives[key] ??
    tableauLessonInteractives[key] ??
    machineLearningInteractives[key] ??
    deepLearningInteractives[key] ??
    generativeAiInteractives[key] ??
    nlpLessonInteractives[key] ??
    computerVisionInteractives[key] ??
    mlopsLessonInteractives[key] ??
    cloudLessonInteractives[key] ??
    awsLessonInteractives[key] ??
    azureLessonInteractives[key] ??
    dockerLessonInteractives[key] ??
    cicdLessonInteractives[key] ??
    kubernetesLessonInteractives[key] ??
    terraformLessonInteractives[key] ??
    observabilityLessonInteractives[key] ??
    agileInteractives[key] ??
    softwareTestingInteractives[key] ??
    testAutomationLessonInteractives[key] ??
    compilersInteractives[key] ??
    softwareEngineeringInteractives[key] ??
    linuxLessonInteractives[key] ??
    ccnpLessonInteractives[key] ??
    computerArchitectureInteractives[key] ??
    assemblyLessonInteractives[key] ??
    logicInteractives[key] ??
    probabilityLessonInteractives[key] ??
    calculusLessonInteractives[key] ??
    dataScienceLessonInteractives[key] ??
    businessIntelligenceLessonInteractives[key] ??
    dataEngineeringInteractives[key] ??
    googleCloudInteractives[key] ??
    sreLessonInteractives[key] ??
    oopLessonInteractives[key] ??
    designPatternsInteractives[key] ??
    softwareArchitectureInteractives[key] ??
    systemDesignLessonInteractives[key] ??
    iamLessonInteractives[key] ??
    webPerformanceInteractives[key] ??
    nestjsLessonInteractives[key] ??
    wave2Interactives[key] ??
    legacyLessonInteractives[key]
  );
}
