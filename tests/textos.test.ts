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

/** Estrutura de chaves de um objeto; arrays e funções contam como folhas. */
function forma(v: unknown): unknown {
  if (Array.isArray(v)) return 'array';
  if (typeof v === 'function') return 'funcao';
  if (v && typeof v === 'object') {
    return Object.fromEntries(
      Object.keys(v)
        .sort()
        .map((k) => [k, forma((v as Record<string, unknown>)[k])]),
    );
  }
  return typeof v;
}

test('as 7 traduções têm as mesmas chaves que pt', () => {
  const base = forma(pt);
  for (const [lang, x] of Object.entries(TODOS)) assert.deepEqual(forma(x), base, lang);
});

test('alt da imagem do hero existe em todos', () => {
  for (const [lang, x] of Object.entries(TODOS)) {
    const alt = (x.hero as { imagemAlt?: string }).imagemAlt ?? '';
    assert.ok(alt.trim().length > 20, `${lang}: alt ausente ou curto`);
  }
});

test('recado do console existe em todos', () => {
  for (const [lang, x] of Object.entries(TODOS)) {
    const c = (x as { console?: { ola?: string; codigo?: string } }).console;
    assert.ok((c?.ola ?? '').trim().length > 5, `${lang}: console.ola ausente`);
    assert.ok((c?.codigo ?? '').trim().length > 5, `${lang}: console.codigo ausente`);
  }
  assert.notEqual(en.console.ola, pt.console.ola);
});
