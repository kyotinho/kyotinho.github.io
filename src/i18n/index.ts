import { type Idioma, idiomaDoCaminho, LOCALE } from './idiomas';
import { pt, type Textos } from './textos/pt';
import { en } from './textos/en';
import { es } from './textos/es';
import { fr } from './textos/fr';
import { de } from './textos/de';
import { it } from './textos/it';
import { zh } from './textos/zh';

export * from './idiomas';
export type { Textos } from './textos/pt';

const TEXTOS: Record<Idioma, Textos> = { pt, en, es, fr, de, it, zh };

export const textos = (lang: Idioma): Textos => TEXTOS[lang];

/** Idioma da página atual, a partir da URL. Use em qualquer componente: idiomaDe(Astro.url). */
export const idiomaDe = (u: URL): Idioma => idiomaDoCaminho(u.pathname);

/** Datas no idioma da página. */
export function formatarData(lang: Idioma, d: Date, estilo: 'longa' | 'curta' | 'diaMes' = 'longa'): string {
  const opcoes: Intl.DateTimeFormatOptions =
    estilo === 'longa'
      ? { day: 'numeric', month: 'long', year: 'numeric' }
      : estilo === 'curta'
        ? { day: '2-digit', month: '2-digit', year: 'numeric' }
        : { day: '2-digit', month: 'short' };
  return new Intl.DateTimeFormat(LOCALE[lang], { ...opcoes, timeZone: 'UTC' }).format(d);
}
