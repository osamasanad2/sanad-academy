type BilingualTitleProps = {
  titleAr: string;
  titleEn: string;
  locale: string;
  secondaryClassName?: string;
  layout?: "inline" | "stacked";
};

function normalizeTitle(value: string) {
  return value
    .replace(/[`*_]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleLowerCase();
}

function shouldShowEnglish(titleAr: string, titleEn: string) {
  const arabic = normalizeTitle(titleAr);
  const english = normalizeTitle(titleEn);

  return Boolean(
    english && arabic !== english && !arabic.includes(`(${english})`),
  );
}

export function formatBilingualTitle(
  titleAr: string,
  titleEn: string,
  locale: string,
) {
  if (locale !== "ar") return titleEn;
  if (!shouldShowEnglish(titleAr, titleEn)) return titleAr;
  return `${titleAr} (${titleEn})`;
}

export function BilingualTitle({
  titleAr,
  titleEn,
  locale,
  secondaryClassName = "text-[0.82em] font-bold text-muted",
  layout = "inline",
}: BilingualTitleProps) {
  if (locale !== "ar" || !shouldShowEnglish(titleAr, titleEn)) {
    return <>{locale === "ar" ? titleAr : titleEn}</>;
  }

  if (layout === "stacked") {
    return (
      <>
        <span className="block">{titleAr}</span>
        <span
          className="mt-1.5 block text-[0.52em] font-semibold leading-snug text-muted"
          dir="ltr"
          lang="en"
        >
          {titleEn}
        </span>
      </>
    );
  }

  return (
    <>
      {titleAr}{" "}
      <span className={secondaryClassName} dir="ltr" lang="en">
        ({titleEn})
      </span>
    </>
  );
}
