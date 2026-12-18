import { test } from 'node:test';
import assert from 'node:assert/strict';
import { idiomaDoCaminho, semIdioma, url, idiomaDoNavegador, caminhosDeIdioma } from '../src/i18n/idiomas.ts';

test('idioma do caminho', () => {
  assert.equal(idiomaDoCaminho('/'), 'pt');
  assert.equal(idiomaDoCaminho('/sobre/'), 'pt');
  assert.equal(idiomaDoCaminho('/en/'), 'en');
  assert.equal(idiomaDoCaminho('/en'), 'en');
  assert.equal(idiomaDoCaminho('/zh/notas/x/'), 'zh');
  // "/entrada/" não é inglês
  assert.equal(idiomaDoCaminho('/entrada/'), 'pt');
});

test('trocar de idioma preserva a página', () => {
  assert.equal(semIdioma('/en/sobre/conquistas/'), '/sobre/conquistas/');
  assert.equal(semIdioma('/de'), '/');
  assert.equal(url('en', '/sobre/'), '/en/sobre/');
  assert.equal(url('pt', '/en/sobre/'), '/sobre/');
  assert.equal(url('fr', '/'), '/fr/');
  assert.equal(url('it', '/es/timeline/'), '/it/timeline/');
});

test('idioma do navegador: primeiro suportado da lista, inglês se nenhum', () => {
  assert.equal(idiomaDoNavegador(['pt-BR', 'en']), 'pt');
  assert.equal(idiomaDoNavegador(['de-AT', 'en']), 'de');
  assert.equal(idiomaDoNavegador(['ja-JP', 'zh-TW']), 'zh');
  assert.equal(idiomaDoNavegador(['ja-JP', 'ko']), 'en');
  assert.equal(idiomaDoNavegador([]), 'en');
});

test('getStaticPaths: português sem prefixo, 7 idiomas', () => {
  const c = caminhosDeIdioma();
  assert.equal(c.length, 7);
  assert.equal(c[0].params.lang, undefined);
  assert.equal(c[0].props.lang, 'pt');
});
