import { defaultLang, languages, type Lang, type UIKey, ui } from './ui';

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

/** Translation helper bound to a language. */
export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key];
}

/**
 * Returns the same page in another language, e.g. `/it/` -> `/en/`
 * or `/it/projects/x/` -> `/en/projects/x/`. Paths without a language
 * prefix are treated as the default language.
 */
export function switchLangPath(pathname: string, target: Lang): string {
  const parts = pathname.split('/');
  if (isLang(parts[1])) {
    parts[1] = target;
  } else {
    parts.splice(1, 0, target);
  }
  const result = parts.join('/');
  return result === '' || result === '/' ? `/${defaultLang}/` : result;
}
