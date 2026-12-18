import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SERIES, parseSerie, getIndicadores, type Serie } from '../src/lib/bcb.ts';

const dolar = SERIES.find((s) => s.codigo === 1) as Serie;
const selic = SERIES.find((s) => s.codigo === 432) as Serie;

test('câmbio: valor com 4 casas, variação percentual e direção', () => {
  const r = parseSerie(
    [
      { data: '17/12/2026', valor: '5.4100' },
      { data: '18/12/2026', valor: '5.4327' },
    ],
    dolar,
  );
  assert.ok(r);
  assert.equal(r.texto, '5,4327');
  assert.equal(r.direcao, 'sobe');
  assert.equal(r.textoVariacao, '0,42%');
  assert.equal(r.data.toISOString().slice(0, 10), '2026-12-18');
});

test('taxa sem mudança: direção "igual" e sem texto de variação', () => {
  const r = parseSerie(
    [
      { data: '17/12/2026', valor: '15.00' },
      { data: '18/12/2026', valor: '15.00' },
    ],
    selic,
  );
  assert.ok(r);
  assert.equal(r.texto, '15,00% a.a.');
  assert.equal(r.direcao, 'igual');
  assert.equal(r.textoVariacao, null);
});

test('taxa que cai mostra variação em pontos percentuais', () => {
  const r = parseSerie(
    [
      { data: '10/12/2026', valor: '15.00' },
      { data: '11/12/2026', valor: '14.75' },
    ],
    selic,
  );
  assert.ok(r);
  assert.equal(r.direcao, 'desce');
  assert.equal(r.textoVariacao, '0,25 p.p.');
});

test('uma observação só: sem variação', () => {
  const r = parseSerie([{ data: '18/12/2026', valor: '5.4327' }], dolar);
  assert.ok(r);
  assert.equal(r.direcao, 'igual');
  assert.equal(r.textoVariacao, null);
});

test('respostas inválidas viram null', () => {
  assert.equal(parseSerie({ erro: 'x' }, dolar), null);
  assert.equal(parseSerie([], dolar), null);
  assert.equal(parseSerie([{ data: '18/12/2026', valor: 'abc' }], dolar), null);
  assert.equal(parseSerie([{ data: '2026-12-18', valor: '5.1' }], dolar), null);
});

test('getIndicadores: API toda fora do ar → null', async () => {
  const falha = async () => {
    throw new Error('rede');
  };
  assert.equal(await getIndicadores(falha as typeof fetch, new Date(), { esperaMs: 0 }), null);
});

test('getIndicadores: só uma série responde → mostra só ela, com a data mais recente', async () => {
  const parcial = async (url: string | URL | Request) => {
    if (String(url).includes('bcdata.sgs.1/')) {
      return new Response(JSON.stringify([{ data: '18/12/2026', valor: '5.4327' }]));
    }
    return new Response('erro', { status: 500 });
  };
  const r = await getIndicadores(parcial as typeof fetch, new Date(), { esperaMs: 0 });
  assert.ok(r);
  assert.equal(r.itens.length, 1);
  assert.equal(r.itens[0].rotulo, 'USD/BRL');
  assert.equal(r.dataTexto, '18/12/2026');
});

test('observações com data futura (ex.: meta Selic publicada até o próximo Copom) são ignoradas', () => {
  const hoje = new Date(Date.UTC(2026, 11, 18));
  const r = parseSerie(
    [
      { data: '17/12/2026', valor: '15.00' },
      { data: '18/12/2026', valor: '15.00' },
      { data: '27/01/2027', valor: '15.00' },
    ],
    selic,
    hoje,
  );
  assert.ok(r);
  assert.equal(r.data.toISOString().slice(0, 10), '2026-12-18');
});

test('só observações futuras → null', () => {
  const hoje = new Date(Date.UTC(2026, 11, 18));
  assert.equal(parseSerie([{ data: '27/01/2027', valor: '15.00' }], selic, hoje), null);
});

test('a busca pede uma janela que termina hoje', async () => {
  const urls: string[] = [];
  const espiao = async (url: string | URL | Request) => {
    urls.push(String(url));
    return new Response('[]');
  };
  await getIndicadores(espiao as typeof fetch, new Date(Date.UTC(2026, 11, 18, 15)), { esperaMs: 0 });
  assert.equal(urls.length, 10); // 5 séries, 2 tentativas cada (resposta vazia)
  assert.ok(urls.every((u) => u.includes('dataFinal=18/12/2026')), urls[0]);
});

test('falha na primeira tentativa e acerta na segunda → série entra', async () => {
  let chamadas = 0;
  const instavel = async (url: string | URL | Request) => {
    if (!String(url).includes('bcdata.sgs.432/')) return new Response('erro', { status: 500 });
    chamadas++;
    if (chamadas === 1) return new Response('ocupado', { status: 429 });
    return new Response(JSON.stringify([{ data: '18/12/2026', valor: '13.75' }]));
  };
  const r = await getIndicadores(instavel as typeof fetch, new Date(Date.UTC(2026, 11, 18, 15)), { esperaMs: 0 });
  assert.ok(r);
  assert.equal(r.itens[0].rotulo, 'SELIC');
  assert.equal(r.itens[0].texto, '13,75% a.a.');
});
