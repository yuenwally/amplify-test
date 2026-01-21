import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';
import { isValidLocale, routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const { defaultLocale } = routing;
  const value = await requestLocale;

  const locale = isValidLocale(value)
    ? value
    : defaultLocale;

  try {
    const message = await import(`../../messages/${locale}.json`);

    return {
      messages: message.default,
      locale,
    };
  } catch {
    console.error(`Missing messages for locale: ${locale}`);
  }

  notFound();
});
