import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Container } from "@/components/ui/container";
import { courseCatalogMap } from "@/data/course-catalog-map";

export async function Footer() {
  const locale = await getLocale();
  const ar = locale === "ar";
  const t = await getTranslations("Footer");
  const tNav = await getTranslations("Navigation");

  const academyLinks = [
    { href: "/courses", label: tNav("courses") },
    { href: "/#paths", label: tNav("paths") },
    { href: "/#certificates", label: tNav("certificates") },
    { href: "/#mini-courses", label: tNav("intensive") },
    { href: "/dashboard", label: tNav("dashboard") },
    { href: "/verify", label: tNav("verifyCertificate") },
  ];

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1.6fr]">
        <div>
          <BrandLogo brand={tNav("brand")} />
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
            {t("tagline")}
          </p>
        </div>
        <nav aria-label={t("academyTitle")}>
          <h2 className="text-sm font-black text-foreground">
            {t("academyTitle")}
          </h2>
          <ul className="mt-4 grid gap-2.5 text-sm font-semibold text-foreground-subtle">
            {academyLinks.map((link) => (
              <li key={link.href}>
                <Link
                  className="hover:text-primary hover:underline"
                  href={link.href}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t("exploreTitle")}>
          <h2 className="text-sm font-black text-foreground">
            {t("exploreTitle")}
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-semibold text-foreground-subtle">
            {courseCatalogMap.map((domain) => (
              <li key={domain.slug}>
                <Link
                  className="hover:text-primary hover:underline"
                  href={`/courses#${domain.slug}`}
                >
                  {ar ? domain.titleAr : domain.titleEn}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="border-t border-border py-5">
        <Container>
          <p className="text-center text-xs font-semibold text-muted">
            {t("rights")}
          </p>
          {/* Analytics is active (public GoatCounter site code in
              goatcounter-analytics.tsx), so always show the note. */}
          <p className="mt-2 text-center text-xs text-muted">
            {t("privacyNote")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
