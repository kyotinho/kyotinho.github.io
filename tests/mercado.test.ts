import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ATIVOS, caminho, getMercado, lerFred, lerKlines, mudancas, recorte, type Ponto } from '../src/lib/mercado.ts';

const DIA = 86_400_000;
const ms = (s: string) => Date.parse(s + 'T00:00:00Z');

test('FRED: lê o CSV e pula dias sem valor (feriados)', () => {
  const csv = 'observation_date,DGS10\n2026-12-18,4.98\n2026-12-21,.\n2026-12-22,\n2026-12-23,5.02\n';
  assert.deepEqual(lerFred(csv), [['2026-12-18', 4.98], ['2026-12-23', 5.02]]);
});

test('FRED: página de erro em HTML vira null', () => {
  assert.equal(lerFred('<!DOCTYPE html><html><body>erro</body></html>'), null);
  assert.equal(lerFred('observation_date,X\n'), null);
});

test('Binance: usa a data de abertura (UTC) e o fechamento de cada vela', () => {
  const vela = (d: string, f: string) => [ms(d), '1', '2', '0.5', f, '9', ms(d) + DIA - 1];
  assert.deepEqual(lerKlines([vela('2026-12-24', '49212.94'), vela('2026-12-25', '50185.92')]), [
    ['2026-12-24', 49212.94],
    ['2026-12-25', 50185.92],
  ]);
  assert.equal(lerKlines({ code: -1121, msg: 'Invalid symbol.' }), null);
  assert.equal(lerKlines([]), null);
});

const serie: Ponto[] = [['2025-12-30', 100], ['2026-11-28', 160], ['2026-12-22', 190], ['2026-12-23', 200]];

test('variação no dia, no mês e no ano, em %', () => {
  assert.deepEqual(mudancas(serie, { variacao: 'pct', mensal: false }), { dia: 5.26, mes: 25, ano: 100 });
});

test('taxas variam em pontos percentuais', () => {
  const s: Ponto[] = [['2025-12-30', 4.5], ['2026-11-28', 4.9], ['2026-12-22', 5.02], ['2026-12-23', 4.98]];
  assert.deepEqual(mudancas(s, { variacao: 'pp', mensal: false }), { dia: -0.04, mes: 0.08, ano: 0.48 });
});

test('série mensal não tem variação do dia; sem histórico, null', () => {
  const s: Ponto[] = [['2026-10-01', 90], ['2026-11-01', 99]];
  assert.deepEqual(mudancas(s, { variacao: 'pct', mensal: true }), { dia: null, mes: 10, ano: null });
});

test('recorte: 30 dias para séries diárias, 12 meses para mensais', () => {
  const diaria: Ponto[] = [['2026-11-01', 1], ['2026-11-24', 2], ['2026-12-23', 3]];
  assert.deepEqual(recorte(diaria, 30).map((p) => p[0]), ['2026-11-24', '2026-12-23']);
  assert.equal(recorte(diaria, 365).length, 3);
});

test('caminho do gráfico: posiciona pela data e não quebra com valor constante', () => {
  assert.equal(caminho([['2026-12-01', 0], ['2026-12-02', 5], ['2026-12-05', 10]], 100, 50, 0), 'M0 50L25 25L100 0');
  assert.equal(caminho([['2026-12-01', 5], ['2026-12-02', 5]], 100, 50, 0), 'M0 25L100 25');
});

test('ids únicos e fonte citada em todos', () => {
  assert.equal(new Set(ATIVOS.map((a) => a.id)).size, ATIVOS.length);
  for (const a of ATIVOS) assert.ok(a.fonte && a.link.startsWith('https://'), a.id);
});

test('uma fonte fora do ar não derruba as outras', async () => {
  const f = (async (u: string | URL) => {
    const s = String(u);
    if (s.includes('BTCUSDT')) return new Response(JSON.stringify([[ms('2026-12-24'), '1', '1', '1', '10'], [ms('2026-12-25'), '1', '1', '1', '11']]));
    if (s.includes('DGS10')) return new Response('observation_date,DGS10\n2026-12-22,5.00\n2026-12-23,5.02\n');
    return new Response('fora', { status: 500 });
  }) as typeof fetch;
  const r = await getMercado(f, new Date('2026-12-25T12:00:00Z'), { esperaMs: 0 });
  assert.deepEqual(r.map((c) => c.id), ['btc', 'treasury']);
  assert.equal(r[0].valor, 11);
  assert.equal(r[0].data, '2026-12-25');
  assert.equal(r[0].dia, 10);
});
