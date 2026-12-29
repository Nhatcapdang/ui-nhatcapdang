import { defineI18n } from 'fumadocs-core/i18n';

export const i18n = defineI18n({
  defaultLanguage: 'en',
  languages: ['en', 'cn'],
  hideLocale: 'default-locale',
});

export function localePath(pathname: string, locale: string) {
  if (locale === i18n.defaultLanguage) return pathname;
  if (pathname === '/') return `/${locale}`;
  return `/${locale}${pathname}`;
}

export function localeFromPathname(pathname: string) {
  const segment = pathname.split('/')[1];
  if (
    segment &&
    segment !== i18n.defaultLanguage &&
    (i18n.languages as readonly string[]).includes(segment)
  ) {
    return segment;
  }
  return i18n.defaultLanguage;
}
