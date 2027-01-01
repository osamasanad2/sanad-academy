import { RichText } from "@/components/course/rich-text";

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
  // Plain-text contexts (metadata, aria labels): drop backtick markers.
  const plain = (value: string) => value.replace(/`/g, "");
  if (locale !== "ar") return plain(titleEn);
  if (!shouldShowEnglish(titleAr, titleEn)) return plain(titleAr);
  return `${plain(titleAr)} (${plain(titleEn)})`;
}

/** Same as formatBilingualTitle but keeps `code` markers for <RichText>. */
export function formatBilingualTitleForRichText(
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
    return <RichText text={locale === "ar" ? titleAr : titleEn} />;
  }

  if (layout === "stacked") {
    return (
      <>
        <span className="block">
          <RichText text={titleAr} />
        </span>
        <span
          className="mt-1.5 block text-[0.52em] font-semibold leading-snug text-muted"
          dir="ltr"
          lang="en"
        >
          <RichText text={titleEn} />
        </span>
      </>
    );
  }

  return (
    <>
      <RichText text={titleAr} />{" "}
      <span className={secondaryClassName} dir="ltr" lang="en">
        (<RichText text={titleEn} />)
      </span>
    </>
  );
}
