type BilingualTitleProps = {
  titleAr: string;
  titleEn: string;
  locale: string;
  secondaryClassName?: string;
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
}: BilingualTitleProps) {
  if (locale !== "ar" || !shouldShowEnglish(titleAr, titleEn)) {
    return <>{locale === "ar" ? titleAr : titleEn}</>;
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
