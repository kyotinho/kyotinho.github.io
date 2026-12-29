import { test } from 'node:test';
import assert from 'node:assert/strict';
import { citadaEm, linksDeNotas, linksQuebrados, ordemDeLeitura } from '../src/lib/ligacoes.ts';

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

const datada = (id: string, dia: string, data: { antes?: string[]; depois?: string[] } = {}) => ({
  id,
  data: { antes: [], depois: [], date: new Date(dia), ...data },
});
const ordem = (notas: ReturnType<typeof datada>[]) => ordemDeLeitura(notas).map((n) => n.id);

test('ordem de leitura: no mesmo dia, segue o antes e o depois; sem ligação, o nome', () => {
  const dia = '2026-12-28';
  const notas = [
    datada('acao', dia, { depois: ['vender', 'valor'] }),
    datada('formulas', dia, { antes: ['vender'] }),
    datada('padaria', dia, { antes: ['acao'], depois: ['prospecto', 'formulas'] }),
    datada('prospecto', dia, { antes: ['vender'], depois: ['formulas'] }),
    datada('valor', dia, { antes: ['acao'] }),
    datada('vender', dia, { antes: ['acao'], depois: ['padaria', 'prospecto', 'valor'] }),
  ];
  const esperada = ['acao', 'vender', 'padaria', 'prospecto', 'formulas', 'valor'];
  assert.deepEqual(ordem(notas), esperada);
  assert.deepEqual(ordem([...notas].reverse()), esperada);
});

test('ordem de leitura: entre dias diferentes, vale a data', () => {
  const notas = [
    datada('nova', '2026-12-30', { depois: ['velha'] }),
    datada('meio', '2026-12-29'),
    datada('velha', '2026-12-28', { antes: ['nova'] }),
  ];
  assert.deepEqual(ordem(notas), ['velha', 'meio', 'nova']);
});

test('ordem de leitura: notas que se apontam em círculo não travam nem somem', () => {
  const dia = '2026-12-28';
  const notas = [datada('b', dia, { antes: ['a'] }), datada('a', dia, { antes: ['b'] }), datada('c', dia, { antes: ['a'] })];
  assert.deepEqual(ordem(notas), ['a', 'b', 'c']);
  assert.equal(notas.length, 3);
});
