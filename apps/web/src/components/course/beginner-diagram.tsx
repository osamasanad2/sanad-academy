import {
  getBeginnerDiagrams,
  type BeginnerDiagramId,
} from "@/data/beginner-visuals";

/**
 * Hand-drawn lightweight SVG diagrams for the seven visual beginner
 * concepts. No dependencies, no images: shapes use the site's CSS color
 * variables, so light/dark themes follow automatically, labels switch
 * with the locale, and directional flows mirror in RTL. The SVG scales
 * to the container width, so phones never scroll horizontally.
 */

const C = {
  primary: "var(--primary)",
  primarySoft: "var(--primary-soft)",
  accent: "var(--accent)",
  accentSoft: "var(--accent-soft)",
  success: "var(--success)",
  successSoft: "var(--success-soft)",
  surface: "var(--surface)",
  surfaceSoft: "var(--surface-soft)",
  border: "var(--border)",
  text: "var(--foreground)",
  muted: "var(--muted)",
};

type L = { ar: string; en: string };

const TITLES: Record<BeginnerDiagramId, L> = {
  variables: {
    ar: "المتغير صندوق مسمّى يحمل قيمة",
    en: "A variable is a named box holding a value",
  },
  loops: {
    ar: "الحلقة تكرر الخطوات حتى يتحقق الشرط",
    en: "A loop repeats steps until the condition ends it",
  },
  "dom-tree": {
    ar: "شجرة DOM: الصفحة عناصر داخل عناصر",
    en: "The DOM tree: a page is elements inside elements",
  },
  "box-model": {
    ar: "نموذج الصندوق: أربع طبقات حول المحتوى",
    en: "The box model: four layers around the content",
  },
  "tables-keys": {
    ar: "الجداول والمفاتيح: ربط بلا تكرار",
    en: "Tables and keys: linking without duplication",
  },
  "browser-server": {
    ar: "رحلة الطلب بين المتصفح والخادم",
    en: "The request journey between browser and server",
  },
  "git-snapshots": {
    ar: "Git يحفظ لقطات كاملة لا فروقًا فقط",
    en: "Git stores full snapshots, not just diffs",
  },
};

const CAPTIONS: Record<BeginnerDiagramId, L> = {
  variables: {
    ar: "الاسم على الصندوق ثابت، والقيمة داخله تتغير متى أعدت الإسناد.",
    en: "The name on the box stays; the value inside changes when you reassign it.",
  },
  loops: {
    ar: "في كل دورة: تحقق من الشرط، نفّذ الجسم، ثم عد للتحقق من جديد.",
    en: "Each round: check the condition, run the body, then check again.",
  },
  "dom-tree": {
    ar: "كل عنصر عقدة في الشجرة، وما بداخله أبناؤه، وما يحتويه أبوه.",
    en: "Every element is a node; what is inside it are its children, what contains it is its parent.",
  },
  "box-model": {
    ar: "من الداخل للخارج: المحتوى، ثم الحشوة، ثم الحد، ثم الهامش الفاصل عن الجيران.",
    en: "Inside out: content, then padding, then border, then the margin separating neighbors.",
  },
  "tables-keys": {
    ar: "المفتاح الأساسي يعرّف كل صف، والمفتاح الخارجي يشير لصف في جدول آخر بدل تكرار بياناته.",
    en: "A primary key identifies each row; a foreign key points to a row in another table instead of duplicating its data.",
  },
  "browser-server": {
    ar: "المتصفح يطلب، والخادم يرد بالملفات، والمتصفح يرسم الصفحة على شاشتك.",
    en: "The browser requests, the server responds with files, and the browser draws the page on your screen.",
  },
  "git-snapshots": {
    ar: "كل التزام (commit) لقطة كاملة لمشروعك في لحظتها، تستطيع العودة لأي منها.",
    en: "Each commit is a full snapshot of your project at that moment; you can return to any of them.",
  },
};

function T({
  x,
  y,
  children,
  size = 15,
  fill = C.text,
  weight = 600,
  mono = false,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: string;
  size?: number;
  fill?: string;
  weight?: number;
  mono?: boolean;
  anchor?: "middle" | "start" | "end";
}) {
  return (
    <text
      direction={mono ? "ltr" : undefined}
      fill={fill}
      fontFamily={mono ? "var(--font-mono)" : "inherit"}
      fontSize={size}
      fontWeight={weight}
      textAnchor={anchor}
      x={x}
      y={y}
    >
      {children}
    </text>
  );
}

function Box({
  x,
  y,
  w,
  h,
  fill = C.surface,
  stroke = C.primary,
  rx = 10,
  dash,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  stroke?: string;
  rx?: number;
  dash?: string;
}) {
  return (
    <rect
      fill={fill}
      height={h}
      rx={rx}
      stroke={stroke}
      strokeDasharray={dash}
      strokeWidth={2}
      width={w}
      x={x}
      y={y}
    />
  );
}

/** Arrow from (x1,y1) to (x2,y2); caller mirrors x for RTL. */
function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = C.primary,
  dash,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  dash?: string;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 9;
  const p = (a: number) =>
    `${x2 - head * Math.cos(angle + a)},${y2 - head * Math.sin(angle + a)}`;
  return (
    <g stroke={color} strokeLinecap="round" strokeWidth={2.5}>
      <line strokeDasharray={dash} x1={x1} x2={x2} y1={y1} y2={y2} />
      <polyline fill="none" points={`${p(0.45)} ${x2},${y2} ${p(-0.45)}`} />
    </g>
  );
}

function Variables({ ar }: { ar: boolean }) {
  const boxes = [
    { name: "name", value: '"Sara"', type: ar ? "نص" : "text" },
    { name: "age", value: "21", type: ar ? "عدد" : "number" },
    { name: "score", value: "95.5", type: ar ? "عشري" : "decimal" },
  ];
  return (
    <g>
      {boxes.map((b, i) => {
        const x = 55 + i * 195;
        return (
          <g key={b.name}>
            <Box fill={C.primarySoft} h={110} w={160} x={x} y={70} />
            <rect
              fill={C.primary}
              height={34}
              rx={10}
              width={160}
              x={x}
              y={70}
            />
            <rect fill={C.primary} height={12} width={160} x={x} y={92} />
            <T fill="#ffffff" mono size={17} weight={700} x={x + 80} y={94}>
              {b.name}
            </T>
            <T mono size={24} weight={700} x={x + 80} y={142}>
              {b.value}
            </T>
            <T fill={C.muted} size={13} x={x + 80} y={166}>
              {b.type}
            </T>
          </g>
        );
      })}
      <T fill={C.muted} size={14} x={320} y={40}>
        {ar
          ? "الاسم على الغطاء — والقيمة داخل الصندوق"
          : "The name is on the lid — the value is inside the box"}
      </T>
      <T mono size={16} x={320} y={222}>
        {"age = 21   →   age = 22"}
      </T>
      <T fill={C.muted} size={14} x={320} y={248}>
        {ar
          ? "إعادة الإسناد تبدّل القيمة ولا تبدّل الاسم"
          : "Reassigning swaps the value, not the name"}
      </T>
    </g>
  );
}

function Loops({ ar }: { ar: boolean }) {
  const fx = (x: number) => (ar ? 640 - x : x);
  return (
    <g>
      <Box
        fill={C.accentSoft}
        h={64}
        stroke={C.accent}
        w={190}
        x={fx(225) - 95}
        y={28}
      />
      <T size={16} weight={700} x={fx(225)} y={56}>
        {ar ? "الشرط صحيح؟" : "Condition true?"}
      </T>
      <T fill={C.muted} mono size={14} x={fx(225)} y={80}>
        {"i < 5"}
      </T>
      <Box fill={C.primarySoft} h={64} w={190} x={fx(225) - 95} y={150} />
      <T size={16} weight={700} x={fx(225)} y={178}>
        {ar ? "نفّذ جسم الحلقة" : "Run the loop body"}
      </T>
      <T fill={C.muted} mono size={14} x={fx(225)} y={202}>
        {"print(i);  i += 1"}
      </T>
      <Arrow x1={fx(225)} x2={fx(225)} y1={92} y2={148} />
      <T
        fill={C.success}
        size={14}
        weight={700}
        x={fx(225) + (ar ? -34 : 34)}
        y={126}
      >
        {ar ? "نعم" : "yes"}
      </T>
      {/* return path */}
      <path
        d={`M ${fx(130)} 182 L ${fx(70)} 182 L ${fx(70)} 60 L ${fx(128)} 60`}
        fill="none"
        stroke={C.primary}
        strokeLinecap="round"
        strokeWidth={2.5}
      />
      <Arrow x1={fx(96)} x2={fx(128)} y1={60} y2={60} />
      <T fill={C.muted} size={14} x={fx(70) + (ar ? -34 : 34)} y={132}>
        {ar ? "كرر" : "repeat"}
      </T>
      {/* exit */}
      <Arrow color={C.success} x1={fx(320)} x2={fx(452)} y1={60} y2={60} />
      <T fill={C.success} size={14} weight={700} x={fx(386)} y={46}>
        {ar ? "لا" : "no"}
      </T>
      <Box
        fill={C.successSoft}
        h={64}
        stroke={C.success}
        w={150}
        x={fx(530) - 75}
        y={28}
      />
      <T size={16} weight={700} x={fx(530)} y={56}>
        {ar ? "تابع بعد الحلقة" : "Continue after"}
      </T>
      <T fill={C.muted} size={13} x={fx(530)} y={80}>
        {ar ? "انتهى التكرار" : "loop finished"}
      </T>
      <T fill={C.muted} size={14} x={320} y={252}>
        {ar
          ? "انتبه: إن لم يتغير الشرط أبدًا، لا تنتهي الحلقة"
          : "Careful: if the condition never changes, the loop never ends"}
      </T>
    </g>
  );
}

function DomTree({ ar }: { ar: boolean }) {
  const node = (x: number, y: number, label: string, fill: string) => (
    <g key={label + x}>
      <Box fill={fill} h={40} w={110} x={x - 55} y={y - 20} />
      <T mono size={15} weight={700} x={x} y={y + 5}>
        {label}
      </T>
    </g>
  );
  const edge = (x1: number, y1: number, x2: number, y2: number) => (
    <line
      key={`${x1}-${x2}-${y2}`}
      stroke={C.muted}
      strokeWidth={2}
      x1={x1}
      x2={x2}
      y1={y1}
      y2={y2}
    />
  );
  return (
    <g>
      {edge(320, 52, 170, 92)}
      {edge(320, 52, 470, 92)}
      {edge(470, 132, 290, 172)}
      {edge(470, 132, 440, 172)}
      {edge(470, 132, 575, 172)}
      {edge(290, 212, 290, 242)}
      {node(320, 32, "<html>", C.primarySoft)}
      {node(170, 112, "<head>", C.surfaceSoft)}
      {node(470, 112, "<body>", C.surfaceSoft)}
      {node(290, 192, "<h1>", C.accentSoft)}
      {node(440, 192, "<p>", C.accentSoft)}
      {node(575, 192, "<a>", C.accentSoft)}
      <T fill={C.muted} size={14} x={290} y={262}>
        {ar ? "«مرحبًا» نص داخل h1" : "“Hello” is text inside h1"}
      </T>
      <T fill={C.muted} size={13} x={170} y={152}>
        {ar ? "إعدادات الصفحة" : "page settings"}
      </T>
    </g>
  );
}

function BoxModel({ ar }: { ar: boolean }) {
  return (
    <g>
      <Box
        fill={C.accentSoft}
        h={230}
        stroke={C.accent}
        w={470}
        x={85}
        y={20}
        dash="7 6"
      />
      <T fill={C.muted} size={14} weight={700} x={320} y={44}>
        {ar ? "الهامش margin" : "margin"}
      </T>
      <Box fill={C.surface} h={168} stroke={C.primary} w={380} x={130} y={56} />
      <T fill={C.primary} size={14} weight={700} x={320} y={80}>
        {ar ? "الحد border" : "border"}
      </T>
      <Box
        fill={C.primarySoft}
        h={104}
        stroke={C.primary}
        w={300}
        x={170}
        y={92}
        dash="4 4"
      />
      <T fill={C.muted} size={14} weight={700} x={320} y={116}>
        {ar ? "الحشوة padding" : "padding"}
      </T>
      <Box
        fill={C.successSoft}
        h={48}
        stroke={C.success}
        w={200}
        x={220}
        y={128}
      />
      <T size={16} weight={700} x={320} y={158}>
        {ar ? "المحتوى content" : "content"}
      </T>
      <T fill={C.muted} size={14} x={320} y={272}>
        {ar
          ? "الحشوة داخل الحد وتدفع المحتوى، والهامش خارج الحد ويدفع الجيران"
          : "Padding is inside the border and pushes content; margin is outside and pushes neighbors"}
      </T>
    </g>
  );
}

function TablesKeys({ ar }: { ar: boolean }) {
  const table = (
    x: number,
    title: string,
    cols: string[],
    rows: string[][],
    highlightCol: number,
  ) => (
    <g key={title}>
      <Box fill={C.surface} h={168} w={250} x={x} y={60} />
      <rect fill={C.primary} height={36} rx={10} width={250} x={x} y={60} />
      <rect fill={C.primary} height={12} width={250} x={x} y={84} />
      <T fill="#ffffff" mono size={16} weight={700} x={x + 125} y={84}>
        {title}
      </T>
      {cols.map((col, i) => (
        <T
          fill={i === highlightCol ? C.accent : C.muted}
          key={col}
          mono
          size={13}
          weight={700}
          x={x + 45 + i * 82}
          y={122}
        >
          {col}
        </T>
      ))}
      {rows.map((row, r) =>
        row.map((cell, i) => (
          <T
            fill={i === highlightCol ? C.text : C.muted}
            key={`${r}-${i}`}
            mono={!/[\u0600-\u06FF]/.test(cell)}
            size={14}
            weight={i === highlightCol ? 700 : 500}
            x={x + 45 + i * 82}
            y={152 + r * 30}
          >
            {cell}
          </T>
        )),
      )}
    </g>
  );
  return (
    <g>
      {table(
        40,
        "authors",
        ["id 🔑", "name"],
        [
          ["1", ar ? "سارة" : "Sara"],
          ["2", ar ? "عمر" : "Omar"],
        ],
        0,
      )}
      {table(
        350,
        "books",
        ["id 🔑", "title", "author_id"],
        [
          ["10", ar ? "البرمجة" : "Coding", "1"],
          ["11", ar ? "الويب" : "Web", "1"],
          ["12", ar ? "البيانات" : "Data", "2"],
        ],
        2,
      )}
      <Arrow color={C.accent} x1={470} x2={128} y1={246} y2={246} />
      <T fill={C.muted} size={14} x={290} y={262}>
        {ar
          ? "author_id في الكتب يشير إلى id المؤلف — الاسم مكتوب مرة واحدة فقط"
          : "author_id in books points to the author's id — the name is written only once"}
      </T>
      <T fill={C.muted} size={13} x={165} y={40}>
        {ar ? "🔑 مفتاح أساسي: لا يتكرر" : "🔑 primary key: never repeats"}
      </T>
      <T fill={C.muted} size={13} x={475} y={40}>
        {ar
          ? "مفتاح خارجي: إشارة لجدول آخر"
          : "foreign key: a pointer to another table"}
      </T>
    </g>
  );
}

function BrowserServer({ ar }: { ar: boolean }) {
  const fx = (x: number) => (ar ? 640 - x : x);
  return (
    <g>
      {/* browser */}
      <Box fill={C.surface} h={150} w={190} x={fx(140) - 95} y={60} />
      <rect
        fill={C.primarySoft}
        height={30}
        rx={10}
        width={190}
        x={fx(140) - 95}
        y={60}
      />
      <circle cx={fx(140) - 72} cy={75} fill={C.accent} r={6} />
      <circle cx={fx(140) - 50} cy={75} fill={C.success} r={6} />
      <T mono size={13} x={fx(140) + 18} y={80}>
        {"example.com"}
      </T>
      <T size={17} weight={700} x={fx(140)} y={132}>
        {ar ? "المتصفح" : "Browser"}
      </T>
      <T fill={C.muted} size={13} x={fx(140)} y={158}>
        {ar ? "على جهازك: يطلب ويرسم" : "on your device: asks & draws"}
      </T>
      <T fill={C.muted} size={13} x={fx(140)} y={184}>
        {ar ? "HTML + CSS + JS" : "HTML + CSS + JS"}
      </T>
      {/* server */}
      <Box fill={C.surfaceSoft} h={150} w={190} x={fx(500) - 95} y={60} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box
            fill={C.surface}
            h={34}
            stroke={C.muted}
            w={140}
            x={fx(500) - 70}
            y={82 + i * 44}
          />
          <circle cx={fx(500) - 48} cy={99 + i * 44} fill={C.success} r={5} />
          <line
            stroke={C.border}
            strokeWidth={5}
            x1={fx(500) - 30}
            x2={fx(500) + 46}
            y1={99 + i * 44}
            y2={99 + i * 44}
          />
        </g>
      ))}
      <T size={17} weight={700} x={fx(500)} y={240}>
        {ar ? "الخادم" : "Server"}
      </T>
      {/* request / response */}
      <Arrow x1={fx(242)} x2={fx(398)} y1={105} y2={105} />
      <T fill={C.primary} size={15} weight={700} x={fx(320)} y={90}>
        {ar ? "① الطلب" : "1. Request"}
      </T>
      <Arrow color={C.success} x1={fx(398)} x2={fx(242)} y1={165} y2={165} />
      <T fill={C.success} size={15} weight={700} x={fx(320)} y={196}>
        {ar ? "② الرد بالملفات" : "2. Response"}
      </T>
      <T fill={C.muted} size={14} x={320} y={272}>
        {ar
          ? "③ المتصفح يقرأ الملفات ويرسم الصفحة أمامك"
          : "3. The browser reads the files and draws the page for you"}
      </T>
    </g>
  );
}

function GitSnapshots({ ar }: { ar: boolean }) {
  const fx = (x: number) => (ar ? 640 - x : x);
  const snaps = [
    {
      label: ar ? "لقطة 1" : "Snapshot 1",
      msg: ar ? "الصفحة الأولى" : "first page",
      files: ["index.html"],
    },
    {
      label: ar ? "لقطة 2" : "Snapshot 2",
      msg: ar ? "أضفت التنسيق" : "added styling",
      files: ["index.html", "style.css"],
    },
    {
      label: ar ? "لقطة 3" : "Snapshot 3",
      msg: ar ? "أصلحت الرابط" : "fixed the link",
      files: ["index.html", "style.css"],
    },
  ];
  return (
    <g>
      <line
        stroke={C.border}
        strokeWidth={4}
        x1={fx(80)}
        x2={fx(560)}
        y1={70}
        y2={70}
      />
      {snaps.map((s, i) => {
        const cx = fx(120 + i * 200);
        return (
          <g key={s.label}>
            <circle cx={cx} cy={70} fill={C.primary} r={17} />
            <T fill="#ffffff" size={15} weight={700} x={cx} y={76}>
              {String(i + 1)}
            </T>
            <Box
              fill={i === 2 ? C.primarySoft : C.surface}
              h={118}
              w={172}
              x={cx - 86}
              y={104}
            />
            <T size={15} weight={700} x={cx} y={132}>
              {s.label}
            </T>
            <T fill={C.muted} size={13} x={cx} y={156}>
              {s.msg}
            </T>
            {s.files.map((f, j) => (
              <T fill={C.muted} key={f} mono size={13} x={cx} y={184 + j * 22}>
                {f}
              </T>
            ))}
          </g>
        );
      })}
      <Arrow x1={fx(150)} x2={fx(490)} y1={70} y2={70} />
      <T fill={C.muted} size={14} x={290} y={262}>
        {ar
          ? "كل لقطة نسخة كاملة من المشروع وقتها — الرجوع لأي لقطة لا يمحو ما بعدها"
          : "Each snapshot is the whole project then — revisiting one erases nothing"}
      </T>
    </g>
  );
}

const RENDERERS: Record<
  BeginnerDiagramId,
  (p: { ar: boolean }) => React.ReactNode
> = {
  variables: Variables,
  loops: Loops,
  "dom-tree": DomTree,
  "box-model": BoxModel,
  "tables-keys": TablesKeys,
  "browser-server": BrowserServer,
  "git-snapshots": GitSnapshots,
};

export function BeginnerDiagram({
  id,
  locale,
}: {
  id: BeginnerDiagramId;
  locale: string;
}) {
  const ar = locale === "ar";
  const Renderer = RENDERERS[id];
  const title = ar ? TITLES[id].ar : TITLES[id].en;
  return (
    <figure className="mt-8 overflow-hidden rounded-md border border-border bg-surface p-4 sm:p-6">
      <figcaption className="mb-3 text-base font-black text-foreground">
        {title}
      </figcaption>
      <svg
        aria-label={title}
        className="h-auto w-full"
        role="img"
        viewBox="0 0 640 290"
      >
        <Renderer ar={ar} />
      </svg>
      <p className="mt-3 text-sm leading-7 text-muted">
        {ar ? CAPTIONS[id].ar : CAPTIONS[id].en}
      </p>
    </figure>
  );
}

/** Diagrams anchored to this lesson, if any (registry in beginner-visuals). */
export function BeginnerDiagramsForLesson({
  courseSlug,
  lessonSlug,
  locale,
}: {
  courseSlug: string;
  lessonSlug: string;
  locale: string;
}) {
  const ids = getBeginnerDiagrams(courseSlug, lessonSlug);
  if (ids.length === 0) return null;
  return (
    <>
      {ids.map((id) => (
        <BeginnerDiagram id={id} key={id} locale={locale} />
      ))}
    </>
  );
}
