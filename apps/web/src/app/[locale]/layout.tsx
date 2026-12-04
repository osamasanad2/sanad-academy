import type { Metadata } from "next";
import localFont from "next/font/local";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { routing } from "@/i18n/routing";
import "../globals.css";

const notoKufiArabic = localFont({
  src: "../fonts/noto-kufi-arabic/NotoKufiArabic-Variable.ttf",
  variable: "--font-noto-kufi-arabic",
  weight: "100 900",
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

  return (
    <html
      className={`${notoKufiArabic.variable} ${inter.variable} min-h-full antialiased`}
      dir={locale === "ar" ? "rtl" : "ltr"}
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
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
