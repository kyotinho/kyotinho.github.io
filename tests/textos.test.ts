import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pt } from '../src/i18n/textos/pt.ts';
import { en } from '../src/i18n/textos/en.ts';
import { es } from '../src/i18n/textos/es.ts';
import { fr } from '../src/i18n/textos/fr.ts';
import { de } from '../src/i18n/textos/de.ts';
import { it as itTextos } from '../src/i18n/textos/it.ts';
import { zh } from '../src/i18n/textos/zh.ts';

const TODOS = { pt, en, es, fr, de, it: itTextos, zh } as const;

test('textos do perfil (foto e música) existem nos 7 idiomas, traduzidos', () => {
  const chaves = ['fotoAlt', 'ouvindo', 'tocando', 'ultima', 'perfilSpotify'] as const;
  for (const [lang, x] of Object.entries(TODOS)) {
    const p = (x as { perfil?: Record<string, string> }).perfil;
    for (const k of chaves) assert.ok((p?.[k] ?? '').trim().length > 3, `${lang}: perfil.${k}`);
    if (lang !== 'pt') assert.notEqual(p?.tocando, pt.perfil.tocando, `${lang}: tocando sem traduzir`);
  }
});
