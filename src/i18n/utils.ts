import { defaultLang, languages, type Lang, type UIKey, ui } from './ui';

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

/** Translation helper bound to a language. */
export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key];
}

/** Path of a page in a language. The default language has no prefix. */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

/** Language of a pathname; unprefixed paths belong to the default language. */
export function langFromPath(pathname: string): Lang {
  const first = pathname.split('/')[1];
  return isLang(first) ? first : defaultLang;
}

/**
 * Same page in another language, e.g. `/` -> `/en/`, `/en/` -> `/`,
 * `/en/projects/x/` -> `/projects/x/`.
 */
export function switchLangPath(pathname: string, target: Lang): string {
  const parts = pathname.split('/');
  const rest = isLang(parts[1]) ? parts.slice(2) : parts.slice(1);
  return localePath(target, `/${rest.join('/')}`);
}
