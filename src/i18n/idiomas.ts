// Idiomas do site. Português fica na raiz (/), os outros em /en/, /es/ etc.

export const IDIOMAS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'zh'] as const;
export type Idioma = (typeof IDIOMAS)[number];
export const PADRAO: Idioma = 'pt';

export const NOME_IDIOMA: Record<Idioma, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  zh: '中文',
};

/** Valor para <html lang> e para formatar datas/números. */
export const LOCALE: Record<Idioma, string> = {
  pt: 'pt-BR',
  en: 'en',
  es: 'es',
  fr: 'fr',
  de: 'de',
  it: 'it',
  zh: 'zh-CN',
};

export const OG_LOCALE: Record<Idioma, string> = {
  pt: 'pt_BR',
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
  de: 'de_DE',
  it: 'it_IT',
  zh: 'zh_CN',
};

export const GISCUS_LANG: Record<Idioma, string> = {
  pt: 'pt',
  en: 'en',
  es: 'es',
  fr: 'fr',
  de: 'de',
  it: 'it',
  zh: 'zh-CN',
};

const PREFIXO = new RegExp(`^/(${IDIOMAS.filter((i) => i !== PADRAO).join('|')})(?=/|$)`);

export function ehIdioma(x: unknown): x is Idioma {
  return typeof x === 'string' && (IDIOMAS as readonly string[]).includes(x);
}

/** Idioma de um caminho: "/en/sobre/" → "en"; "/sobre/" → "pt". */
export function idiomaDoCaminho(caminho: string): Idioma {
  const m = PREFIXO.exec(caminho);
  return m && ehIdioma(m[1]) ? m[1] : PADRAO;
}

/** Caminho sem o prefixo de idioma: "/en/sobre/" → "/sobre/". */
export function semIdioma(caminho: string): string {
  return caminho.replace(PREFIXO, '') || '/';
}

/** Mesmo caminho em outro idioma: url("en", "/sobre/") → "/en/sobre/". */
export function url(lang: Idioma, caminho: string): string {
  const base = semIdioma(caminho.startsWith('/') ? caminho : `/${caminho}`);
  return lang === PADRAO ? base : `/${lang}${base}`;
}

/** Parâmetros para getStaticPaths das páginas em [...lang]. */
export function caminhosDeIdioma() {
  return IDIOMAS.map((lang) => ({ params: { lang: lang === PADRAO ? undefined : lang }, props: { lang } }));
}

/** Escolhe o idioma do site a partir da lista do navegador (ex.: ["de-AT", "en"]). Inglês se nenhum bater. */
export function idiomaDoNavegador(preferidos: readonly string[]): Idioma {
  for (const p of preferidos) {
    const base = p.toLowerCase().split('-')[0];
    if (ehIdioma(base)) return base;
  }
  return 'en';
}
