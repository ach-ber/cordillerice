import { ui, defaultLang, languages, type Lang, type UIKey } from './ui';

export { languages, defaultLang, type Lang };

export const useTranslations = (lang: Lang) => (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];

/** Ajoute le chemin de base (ex. /cordillerice) à un chemin interne. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

/** Lien interne dans la langue donnée : FR à la racine, autres langues sous /<code>/. */
export function localizedPath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\//, '');
  return withBase(lang === defaultLang ? clean : `${lang}/${clean}`);
}

/** Paramètres de route pour les pages [...lang] : une version par langue. */
export function langPaths() {
  return (Object.keys(languages) as Lang[]).map((lang) => ({
    params: { lang: lang === defaultLang ? undefined : lang },
    props: { lang },
  }));
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
