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
    const p = (x as { eu?: Record<string, string> }).eu;
    for (const k of chaves) assert.ok((p?.[k] ?? '').trim().length > 3, `${lang}: eu.${k}`);
    if (lang !== 'pt') assert.notEqual(p?.tocando, pt.eu.tocando, `${lang}: tocando sem traduzir`);
  }
});

test('textos do Natal existem nos 7 idiomas, traduzidos', () => {
  for (const [lang, x] of Object.entries(TODOS)) {
    const n = (x as { natal?: Record<string, string> }).natal;
    for (const k of ['felizNatal', 'enfeites']) assert.ok((n?.[k] ?? '').trim().length >= 2, `${lang}: natal.${k}`);
    if (lang !== 'pt') assert.notEqual(n?.felizNatal, (pt as { natal?: Record<string, string> }).natal?.felizNatal, `${lang}: felizNatal sem traduzir`);
  }
});

test('textos do Ano-Novo existem nos 7 idiomas, traduzidos', () => {
  const ptA = (pt as { anonovo?: Record<string, string> }).anonovo;
  for (const [lang, x] of Object.entries(TODOS)) {
    const a = (x as { anonovo?: Record<string, string> }).anonovo;
    assert.ok((a?.feliz ?? '').includes('{ano}'), `${lang}: anonovo.feliz com {ano}`);
    assert.ok((a?.enfeites ?? '').trim().length >= 2, `${lang}: anonovo.enfeites`);
    if (['en', 'fr', 'de', 'it', 'zh'].includes(lang)) assert.notEqual(a?.feliz, ptA?.feliz, `${lang}: feliz sem traduzir`);
    if (lang !== 'pt') assert.notEqual(a?.enfeites, ptA?.enfeites, `${lang}: enfeites sem traduzir`);
  }
});

test('textos da Páscoa existem nos 7 idiomas, traduzidos', () => {
  const ptP = (pt as { pascoa?: Record<string, string> }).pascoa;
  for (const [lang, x] of Object.entries(TODOS)) {
    const p = (x as { pascoa?: Record<string, string> }).pascoa;
    for (const k of ['enfeites', 'ovo', 'contador', 'ok', 'dica', 'fechar']) {
      assert.ok((p?.[k] ?? '').trim().length >= 2, `${lang}: pascoa.${k}`);
      if (lang !== 'pt') assert.notEqual(p?.[k], ptP?.[k], `${lang}: pascoa.${k} sem traduzir`);
    }
    assert.ok(p?.contador?.includes('{n}') && p.contador.includes('{total}'), `${lang}: contador com {n} e {total}`);
  }
});

test('nome do tema chocolate nos 7 idiomas', () => {
  const esperado = { pt: 'chocolate', en: 'chocolate', es: 'chocolate', fr: 'chocolat', de: 'Schokolade', it: 'cioccolato', zh: '巧克力' };
  for (const [lang, x] of Object.entries(TODOS))
    assert.equal((x as { nav: { temas: Record<string, string> } }).nav.temas.chocolate, esperado[lang as keyof typeof esperado], lang);
});

test('textos da página secreta /easter-egg nos 7 idiomas', () => {
  const ptS = (pt as { segredo?: Record<string, string> }).segredo;
  assert.equal(
    ptS?.mensagem,
    'olá, hacker! Você provavelmente acessou essa página pois descobriu ela indexada no domínio não é mesmo? Nesse caso, aqui está sua recompensa que tanto deseja, clique nesse botão e desbloqueie ela',
  );
  assert.equal(ptS?.botao, 'desbloquear');
  assert.equal(ptS?.ehPascoa, 'agora é Páscoa — ache os 5 ovos escondidos pelo site');
  for (const [lang, x] of Object.entries(TODOS)) {
    const s = (x as { segredo?: Record<string, string> }).segredo;
    for (const k of ['titulo', 'descricao', 'mensagem', 'botao', 'jaTem', 'ehPascoa', 'inicio']) {
      assert.ok((s?.[k] ?? '').trim().length >= 2, `${lang}: segredo.${k}`);
      // 'desbloquear' é igual em espanhol.
      if (lang !== 'pt' && k !== 'titulo' && !(lang === 'es' && k === 'botao')) assert.notEqual(s?.[k], ptS?.[k], `${lang}: segredo.${k} sem traduzir`);
    }
  }
});
