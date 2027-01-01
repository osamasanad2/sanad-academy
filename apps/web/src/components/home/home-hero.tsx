import { Link } from "@/i18n/navigation";
import {
  CourseSearch,
  type CourseSearchItem,
} from "@/components/layout/course-search";

// Approved homepage hero (Dam's reference): deep navy glow, cyan accents,
// code window, topic chips and a five-item feature strip. Copy is kept
// honest: completion certificates, not accredited ones; a smart assistant
// that replies, not 24/7 human support. Strings live here (ar/en) so this
// redesign does not touch the shared message files other branches edit.

const CHIPS = [
  { label: "Python", href: "/courses/python" },
  { label: "JavaScript", href: "/courses/javascript" },
  { label: "Cybersecurity", href: "/courses/cybersecurity-foundations" },
  { label: "Data Science", href: "/courses/data-science" },
  { label: "AI", href: "/courses/ai-fundamentals" },
] as const;

function Icon({ d, className = "size-7" }: { d: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d={d}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

const FEATURE_ICONS = [
  "M4 20V10m6 10V4m6 16v-8m4 8H2m18-16 2-2m0 0-2-2m2 2h-4", // growth chart
  "M4 5h16v11H4zM2 20h20m-10-9 4 2.5-4 2.5v-5Z", // laptop play
  "M8 12c-2.5 0-4-1.8-4-4s1.5-4 4-4c3.5 0 4.5 8 8 8 2.5 0 4-1.8 4-4s-1.5-4-4-4c-3.5 0-4.5 8-8 8Z", // infinity
  "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Zm-3 9 2 2 4-4", // shield check
  "M4 13a8 8 0 0 1 16 0M4 13v4a2 2 0 0 0 2 2h1v-7H6a2 2 0 0 0-2 1Zm16 0v4a2 2 0 0 1-2 2h-1v-7h1a2 2 0 0 1 2 1Zm-3 6h-4", // headset
] as const;

export function HomeHero({
  ar,
  searchItems,
}: {
  ar: boolean;
  searchItems: CourseSearchItem[];
}) {
  const features = ar
    ? [
        ["خطط تعلم مخصصة", "لكل المستويات"],
        ["محتوى عالي الجودة", "ومحدّث باستمرار"],
        ["تعلم مدى الحياة", "بشكل مجاني"],
        ["شهادات إتمام", "تدعم مستقبلك"],
        ["مساعد ذكي ودعم", "يرد عليك"],
      ]
    : [
        ["Personal learning plans", "for every level"],
        ["High-quality content", "kept up to date"],
        ["Lifetime learning", "completely free"],
        ["Completion certificates", "that support your future"],
        ["Smart assistant & support", "that replies to you"],
      ];

  return (
    <section className="relative overflow-hidden bg-[#020b24] text-white">
      {/* glow field */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(14,116,233,.55),transparent_42%),radial-gradient(circle_at_10%_80%,rgba(0,180,255,.35),transparent_40%),linear-gradient(180deg,#03133a_0%,#020b24_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(56,189,248,.5)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(circle_at_8%_18%,black,transparent_28%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[80rem] items-center gap-12 px-4 pb-10 pt-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pt-16">
        {/* copy */}
        <div className="relative">
          <svg
            aria-hidden="true"
            className="absolute -top-14 end-2 hidden w-20 text-[#0b3b8f] drop-shadow-[0_10px_24px_rgba(14,116,233,.65)] sm:block lg:-end-4"
            fill="currentColor"
            viewBox="0 0 100 70"
          >
            <path d="M50 8 98 30 50 52 2 30 50 8Z" fill="#123f9e" />
            <path d="M24 40v14c0 7 52 7 52 0V40L50 52 24 40Z" fill="#0a2a6e" />
            <path d="M92 34v20" stroke="#f5b921" strokeWidth="3" />
            <circle cx="92" cy="58" r="4" fill="#f5b921" />
          </svg>

          <h1 className="max-w-2xl text-4xl font-black leading-[1.35] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.3]">
            {ar ? (
              <>
                من الصفر إلى{" "}
                <span className="text-sky-400">الاحتراف</span>، بخطة واضحة
                وشهادات تثبت{" "}
                <span className="relative inline-block text-sky-400">
                  إنجازك
                  <svg
                    aria-hidden="true"
                    className="absolute -bottom-2 start-0 w-full text-sky-500"
                    fill="none"
                    viewBox="0 0 120 12"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 9C35 3 85 3 117 8"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="4"
                    />
                  </svg>
                </span>
              </>
            ) : (
              <>
                From zero to{" "}
                <span className="text-sky-400">professional</span>, with a
                clear plan and certificates that prove your{" "}
                <span className="relative inline-block text-sky-400">
                  achievement
                  <svg
                    aria-hidden="true"
                    className="absolute -bottom-2 start-0 w-full text-sky-500"
                    fill="none"
                    viewBox="0 0 120 12"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 9C35 3 85 3 117 8"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="4"
                    />
                  </svg>
                </span>
              </>
            )}
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-9 text-slate-200">
            {ar
              ? "كورسات منظمة وعصرية في البرمجة والذكاء الاصطناعي والأمن السيبراني وتحليل البيانات وتطوير الويب وغيرها الكثير، ومشاريع حقيقية — كل ذلك مجانًا وبجودة عالية."
              : "Organized, modern courses in programming, AI, cybersecurity, data analysis, web development and much more, with real projects — all free and high quality."}
          </p>

          <div className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-stretch">
            <div className="min-w-0 flex-1 [&_input]:text-white [&_input]:placeholder:text-slate-300">
              <CourseSearch items={searchItems} variant="hero" />
            </div>
            <Link
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-l from-sky-500 to-blue-600 px-6 py-3 text-base font-black text-white shadow-[0_10px_30px_rgba(14,116,233,.55)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              href="/courses"
            >
              <Icon
                className="size-5 -scale-x-100 rtl:scale-x-100"
                d="M12 2c3 2 5 6 5 10l-5 5-5-5c0-4 2-8 5-10Zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM7 13l-3 1 2 3m11-4 3 1-2 3m-8 2c0 2 1 3 2 3s2-1 2-3"
              />
              {ar ? "ابدأ التعلم الآن" : "Start learning now"}
            </Link>
          </div>

          <ul className="mt-5 flex max-w-full flex-wrap gap-2" dir="ltr">
            {CHIPS.map((chip) => (
              <li key={chip.label}>
                <Link
                  className="inline-block rounded-full border border-sky-400/40 bg-white/5 px-4 py-1.5 text-sm font-semibold text-slate-100 transition hover:border-sky-300 hover:bg-sky-500/20 focus-visible:outline-2 focus-visible:outline-sky-300"
                  href={chip.href}
                >
                  {chip.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-white/5 px-4 py-1.5 text-sm font-semibold text-slate-100 transition hover:border-sky-300 hover:bg-sky-500/20 focus-visible:outline-2 focus-visible:outline-sky-300"
                href="/courses"
              >
                <span aria-hidden="true" className="text-sky-400">+</span>
                {ar ? "والمزيد ..." : "and more ..."}
              </Link>
            </li>
          </ul>
        </div>

        {/* code window */}
        <div className="relative mx-auto w-full max-w-xl" dir="ltr">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2rem] bg-sky-500/25 blur-3xl"
          />
          {/* books + plant touches (pure CSS, no image weight) */}
          <div aria-hidden="true" className="absolute -bottom-4 -left-8 hidden sm:block">
            <div className="h-3 w-28 rounded-sm bg-[#7c4a2d] shadow-lg" />
            <div className="mt-1 h-3 w-24 rounded-sm bg-[#274b8f] shadow-lg" />
            <div className="mt-1 h-3 w-28 rounded-sm bg-[#3b2d5c] shadow-lg" />
          </div>
          <svg
            aria-hidden="true"
            className="absolute -left-10 -top-6 hidden w-16 text-emerald-500/80 sm:block"
            fill="currentColor"
            viewBox="0 0 60 80"
          >
            <path d="M30 78V38M30 44C18 44 8 34 8 20c14 0 22 8 22 24Zm0-8c0-14 8-24 22-26 0 16-8 26-22 26Z" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>

          <div className="relative rounded-3xl border-2 border-sky-400/80 bg-[#04122e]/95 shadow-[0_0_45px_rgba(14,165,233,.55)]">
            <div className="flex items-center gap-2 px-5 pt-4">
              <span className="size-3.5 rounded-full bg-[#ff5f57]" />
              <span className="size-3.5 rounded-full bg-[#febc2e]" />
              <span className="size-3.5 rounded-full bg-[#28c840]" />
            </div>
            <div className="mx-5 mt-3 inline-flex items-center gap-2 rounded-t-lg bg-white/10 px-3 py-1.5 font-mono text-sm text-slate-100">
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
                <path d="M12 2c-2.8 0-4 1.2-4 4v3h8v1H6.5C4 10 2 11.8 2 15s2 5 4.5 5H8v-3.5C8 14 9.6 12.5 12 12.5h3.5c1.9 0 3.5-1.6 3.5-3.5V6c0-2.8-1.2-4-4-4h-3Z" fill="#3776ab" />
                <path d="M12 22c2.8 0 4-1.2 4-4v-3H8v-1h9.5c2.5 0 4.5-1.8 4.5-5s-2-5-4.5-5H16v3.5c0 2.5-1.6 4-4 4H8.5C6.6 11.5 5 13.1 5 15v3c0 2.8 1.2 4 4 4h3Z" fill="#ffd343" opacity=".9" />
              </svg>
              main.py
            </div>
            <div className="grid grid-cols-[2.2rem_1fr] gap-3 px-5 py-4 font-mono text-[0.95rem] leading-8 sm:text-base">
              <div aria-hidden="true" className="border-r border-white/10 pr-3 text-right text-slate-500">
                1<br />2<br />3<br />4<br />5
              </div>
              <pre className="overflow-x-auto text-slate-100">
                <code>
                  <span className="text-sky-400">def</span>{" "}
                  <span className="text-slate-50">greet</span>(name):{"\n"}
                  {"    "}
                  <span className="text-fuchsia-400">return</span>{" "}
                  <span className="text-amber-300">f&quot;Hello, {"{name}"}!&quot;</span>
                  {"\n\n"}
                  <span className="text-sky-300">print</span>(greet(
                  <span className="text-amber-300">&quot;Sanad&quot;</span>))
                  {"\n"}
                  <span className="text-emerald-400"># Learn. Build. Grow.</span>
                </code>
              </pre>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
              <p className="font-mono text-sm font-semibold text-emerald-400 sm:text-base">
                <span aria-hidden="true" className="me-2 inline-block size-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,.9)]" />
                Output: Hello, Sanad!
              </p>
              <Link
                aria-label={ar ? "افتح كورس Python" : "Open the Python course"}
                className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-[0_0_25px_rgba(14,165,233,.8)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                href="/courses/python"
              >
                <svg aria-hidden="true" className="size-5 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 4.5v15l13-7.5-13-7.5Z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* feature strip */}
      <div className="relative mx-auto w-full max-w-[80rem] px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-3xl border border-sky-400/30 bg-[#04163d]/80 px-6 py-6 shadow-[inset_0_0_40px_rgba(14,116,233,.15)] backdrop-blur md:grid-cols-3 xl:grid-cols-5">
          {features.map(([title, sub], index) => (
            <li
              className="flex items-center gap-3 xl:border-e xl:border-sky-400/20 xl:pe-4 xl:last:border-e-0"
              key={title}
            >
              <span className="shrink-0 text-sky-400">
                <Icon d={FEATURE_ICONS[index]} />
              </span>
              <span className="text-sm font-bold leading-6">
                {title}
                <span className="block font-semibold text-slate-300">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="flex flex-col items-center py-4 text-sky-300/80">
          <span className="grid h-9 w-6 place-items-start justify-center rounded-full border-2 border-current pt-1.5">
            <span className="size-1.5 rounded-full bg-current" />
          </span>
          <span className="-mt-1 text-lg leading-none">⌄</span>
        </div>
      </div>

      {/* blue wave */}
      <svg
        aria-hidden="true"
        className="relative block h-14 w-full sm:h-20"
        preserveAspectRatio="none"
        viewBox="0 0 1440 120"
      >
        <path d="M0 70 C240 10 480 120 760 70 C1040 20 1240 90 1440 40 L1440 120 L0 120 Z" fill="#0a4fd6" opacity=".55" />
        <path d="M0 95 C260 40 520 125 820 85 C1100 48 1280 105 1440 70 L1440 120 L0 120 Z" fill="#0ea5e9" opacity=".8" />
      </svg>
    </section>
  );
}
