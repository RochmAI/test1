import { ReactNode } from 'react';
import { Sora, Raleway, JetBrains_Mono } from 'next/font/google';
import { SmoothScroll } from '@/components/motion/smooth-scroll';
import '../globals.css';
import { routing } from '@/i18n/routing';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Metadata } from 'next';

const sora = Sora({
  variable: '--font-sora-var',
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
});

const raleway = Raleway({
  variable: '--font-raleway-var',
  subsets: ['latin'],
  weight: ['400', '600'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono-var',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Naitez | Deterministic Tech Hiring',
  description: 'Killing the resume black hole with algorithmic skills matching.',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const p = await params;
  const locale = p.locale;
  console.log(`[LAYOUT DEBUG] Raw params:`, p);
  console.log(`[LAYOUT DEBUG] Resolved locale:`, locale);

  setRequestLocale(locale || 'en');
  
  let messages = {};
  try {
    messages = await getMessages({ locale });
    console.log(`[LAYOUT DEBUG] Messages loaded for "${locale}" keys:`, Object.keys(messages));
  } catch (error) {
    console.error(`[LAYOUT DEBUG] Failed to load messages:`, error);
  }

  return (
    <html lang={locale || 'en'} suppressHydrationWarning className={`${sora.variable} ${raleway.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning className="antialiased selection:bg-cyan/30 selection:text-white">
        <NextIntlClientProvider messages={messages} locale={locale || 'en'}>
          <SmoothScroll>
            <div className="relative flex min-h-screen flex-col overflow-x-hidden">
              {children}
            </div>
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
