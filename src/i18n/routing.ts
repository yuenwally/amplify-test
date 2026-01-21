import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: [
    'en',
    'nl',
    'zh',
    'de',
    'fr',
  ],

  defaultLocale: 'en',
});

export type Locale = typeof routing.locales[number];

export function isValidLocale(value?: string): value is Locale {
  return routing.locales.some((locale) => locale === value);
}
