import en from './en.json';
import vi from './vi.json';

export type Messages = typeof en;

export const LOCALES = ['en', 'vi'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const messages: Record<Locale, Messages> = { en, vi };

export function isLocale(value: unknown): value is Locale {
  return LOCALES.includes(value as Locale);
}
