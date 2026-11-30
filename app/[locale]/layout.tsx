import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { setRequestLocale } from 'next-intl/server';
import Nav from '@/components/Nav';
import { locales } from '@/i18n';
import type { Locale } from '@/i18n';
import Script from 'next/script';
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

const serif = Playfair_Display({
  subsets: ['latin'],
  style: ['italic'],
  weight: ['500', '600'],
  display: 'swap',
  variable: '--font-serif',
});

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// Spanish metadata lives in the root layout; English pages override it here
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== 'en') return {};
  return {
    title: 'Kairos — Systems for operating businesses',
    description:
      'We understand how your business operates, find the highest-impact opportunities with you and build the system so your business runs on data.',
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Enables static rendering — sets locale context without reading headers()
  setRequestLocale(locale as Locale);

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${display.variable} ${serif.variable}`} translate="no">
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body
        className={`${inter.className} antialiased`}
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Nav />
          {children}
        </NextIntlClientProvider>
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}

