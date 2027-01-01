import type { Metadata } from "next";
import localFont from "next/font/local";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { GoatCounterAnalytics } from "@/components/layout/goatcounter-analytics";
import { AiAssistant } from "@/components/assistant/ai-assistant";
import { routing } from "@/i18n/routing";
import { ACTIVE_LOCALES, localeDir, showsEnglishContent } from "@/i18n/locales";
import "../globals.css";

const plexSansArabic = localFont({
  src: [
    {
      path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-plex-sans-arabic",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/inter/Inter-Variable.ttf",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      languages: Object.fromEntries(
        ACTIVE_LOCALES.map((item) => [
          item.code,
          `https://osamasanad2.github.io/sanad-academy/${item.code}/`,
        ]),
      ),
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      locale,
      alternateLocale: ACTIVE_LOCALES.map((item) => item.code).filter(
        (code) => code !== locale,
      ),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();
  const tNav = await getTranslations({ locale, namespace: "Navigation" });
  const tNotice = await getTranslations({
    locale,
    namespace: "ContentNotice",
  });

  return (
    <html
      className={`${plexSansArabic.variable} ${inter.variable} min-h-full antialiased`}
      dir={localeDir(locale)}
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';try{var savedTheme=localStorage.getItem('sanad-theme');if(savedTheme==='light'||savedTheme==='dark'){theme=savedTheme}}catch(error){console.error('Unable to read the saved theme preference.',error)}document.documentElement.dataset.theme=theme})();",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground">
        <NextIntlClientProvider messages={messages}>
          <a
            className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-white"
            href="#main-content"
          >
            {tNav("skipToContent")}
          </a>
          <Navbar />
          {showsEnglishContent(locale) ? (
            <p className="border-b border-border bg-primary-soft px-4 py-2 text-center text-sm font-semibold text-primary">
              {tNotice("text")}
            </p>
          ) : null}
          <main className="flex-1" id="main-content">
            {children}
          </main>
          <Footer />
          <AiAssistant />
          <GoatCounterAnalytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
