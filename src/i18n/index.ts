export const locales = ['el', 'en', 'zh'] as const;
export type Lang = (typeof locales)[number];

export const langMeta: Record<Lang, { htmlLang: string; label: string; name: string; prefix: string }> = {
  el: { htmlLang: 'el', label: 'ΕΛ', name: 'Ελληνικά', prefix: '' },
  en: { htmlLang: 'en', label: 'EN', name: 'English', prefix: '/en' },
  zh: { htmlLang: 'zh-Hans', label: '中文', name: '简体中文', prefix: '/zh' },
};

// Non-default locales, for getStaticPaths in src/pages/[lang]/.
export const prefixedLocales = locales.filter((l) => l !== 'el');

/** Turn a site path ('/', '/president', '/#faq') into the URL for a language. */
export function localize(lang: Lang, path: string): string {
  const prefix = langMeta[lang].prefix;
  if (!prefix) return path;
  if (path === '/') return prefix;
  if (path.startsWith('/#')) return prefix + path.slice(1);
  return prefix + path;
}

/** Remove the language prefix from a URL path, giving the site path. */
export function stripLocale(pathname: string): string {
  const path = pathname.replace(/\.html$/, '').replace(/(.)\/$/, '$1');
  for (const lang of prefixedLocales) {
    const prefix = langMeta[lang].prefix;
    if (path === prefix) return '/';
    if (path.startsWith(prefix + '/')) return path.slice(prefix.length);
  }
  return path || '/';
}
