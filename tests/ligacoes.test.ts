import { test } from 'node:test';
import assert from 'node:assert/strict';
import { citadaEm, linksDeNotas, linksQuebrados } from '../src/lib/ligacoes.ts';

const nota = (id: string, body = '', data: { antes?: string[]; depois?: string[] } = {}) => ({
  id,
  body,
  data: { antes: [], depois: [], ...data },
});

test('acha os links para outras notas no texto, sem repetir', () => {
  const texto = [
    'Veja [o que é uma ação](/notas/o-que-e-acao/) e [de novo](/notas/o-que-e-acao/#preco).',
    '<a href="/notas/prospecto">prospecto</a> e [em inglês](/en/notas/valor/?x=1).',
    '[endereço inteiro](https://kyotinho.github.io/notas/juros/) e [fora](https://exemplo.com/notas/outra/).',
  ].join('\n');
  assert.deepEqual(linksDeNotas(texto), ['o-que-e-acao', 'prospecto', 'valor', 'juros']);
});

test('acha link com título e link de referência', () => {
  assert.deepEqual(linksDeNotas('[a](/notas/um/ "título") e [b][ref]\n\n[ref]: /notas/dois/'), ['um', 'dois']);
});

test('link dentro de código é exemplo, não ligação', () => {
  const texto = 'Use `[a](/notas/exemplo/)`.\n\n```mdx\n[b](/notas/outro/)\n```\n\n[c](/notas/vale/)';
  assert.deepEqual(linksDeNotas(texto), ['vale']);
});

test('nota sem texto não tem links', () => {
  assert.deepEqual(linksDeNotas(undefined), []);
});

test('citada em: junta quem liga no texto, no antes e no depois', () => {
  const notas = [
    nota('alvo', '[eu mesma](/notas/alvo/)'),
    nota('texto', '[x](/notas/alvo/)'),
    nota('campo', '', { depois: ['alvo'] }),
    nota('previa', '', { antes: ['alvo'] }),
    nota('nada', '[y](/notas/texto/)'),
  ];
  assert.deepEqual(citadaEm(notas, 'alvo').map((n) => n.id), ['texto', 'campo', 'previa']);
});

test('link quebrado: aponta para nota que não está entre as publicadas', () => {
  const notas = [
    nota('a', '[b](/notas/b/) [sumiu](/notas/sumiu/)', { antes: ['b'], depois: ['rascunho'] }),
    nota('b', '[sumiu](/notas/sumiu/)'),
  ];
  assert.deepEqual(linksQuebrados(notas), [
    { de: 'a', para: 'rascunho' },
    { de: 'a', para: 'sumiu' },
    { de: 'b', para: 'sumiu' },
  ]);
});

test('sem link quebrado, lista vazia', () => {
  assert.deepEqual(linksQuebrados([nota('a', '[b](/notas/b/)'), nota('b')]), []);
});

test('citada em: não repete quem já aparece no antes ou no depois da nota', () => {
  const notas = [
    nota('alvo', '', { antes: ['a'], depois: ['b'] }),
    nota('a', '[x](/notas/alvo/)'),
    nota('b', '', { antes: ['alvo'] }),
    nota('c', '[x](/notas/alvo/)'),
  ];
  assert.deepEqual(citadaEm(notas, 'alvo').map((n) => n.id), ['c']);
});
