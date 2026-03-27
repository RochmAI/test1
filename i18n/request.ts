import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

export const locales = ['en', 'pl'];

export default getRequestConfig(async ({ locale }) => {
  // FALLBACK: If locale is missing (common in some Turbopack/Next 16 edge cases), default to 'en'
  const finalLocale = locale && locales.includes(locale as any) ? locale : 'en';

  if (!locale) {
    console.warn(`[REQUEST] Locale was undefined, falling back to: "${finalLocale}"`);
  }

  const messages = (await import(`../messages/${finalLocale}.json`)).default;
  console.log(`[REQUEST DEBUG] Loaded messages for "${finalLocale}" - keys:`, Object.keys(messages));

  return {
    locale: finalLocale as string,
    messages
  };
});
