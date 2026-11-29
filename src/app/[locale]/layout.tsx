import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { routing } from "@/i18n/routing";
import { HeaderToneProvider } from "@/components/layout/HeaderToneContext";
import { SiteFooterLoader } from "@/components/layout/SiteFooterLoader";
import { SiteHeaderLoader } from "@/components/layout/SiteHeaderLoader";
import type { AppLocale } from "@/i18n/routing";
import "../globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-full flex-col overflow-x-clip bg-surface font-sans text-ink"
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages}>
          <HeaderToneProvider>
            <Suspense
              fallback={
                <div
                  className="fixed inset-x-0 top-0 z-40 h-28 bg-surface shadow-card-sm xl:h-32"
                  aria-hidden
                />
              }
            >
              <SiteHeaderLoader
                locale={locale as AppLocale}
                overlayTone={false}
              />
            </Suspense>
            <div className="min-h-full flex-1">{children}</div>
            <Suspense
              fallback={<div className="h-40 bg-black" aria-hidden />}
            >
              <SiteFooterLoader locale={locale as AppLocale} />
            </Suspense>
          </HeaderToneProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}