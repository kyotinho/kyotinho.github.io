import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emTemporada, anoDaTemporada, natalLigado, valorSalvo, faltaParaNatal, formatarTempo } from '../src/lib/natal.ts';

// Datas em hora local (mês começa em 0: 11 = dezembro, 0 = janeiro).
const d = (a: number, m: number, dia: number, h = 0, min = 0, s = 0) => new Date(a, m, dia, h, min, s);

test('temporada: 1/dez 00:00 a 6/jan 23:59, hora local', () => {
  assert.equal(emTemporada(d(2026, 10, 30, 23, 59)), false);
  assert.equal(emTemporada(d(2026, 11, 1)), true);
  assert.equal(emTemporada(d(2026, 11, 25, 12)), true);
  assert.equal(emTemporada(d(2027, 0, 6, 23, 59, 59)), true);
  assert.equal(emTemporada(d(2027, 0, 7)), false);
  assert.equal(emTemporada(d(2027, 6, 15)), false);
});

test('ano da temporada é o do dezembro', () => {
  assert.equal(anoDaTemporada(d(2026, 11, 19)), 2026);
  assert.equal(anoDaTemporada(d(2027, 0, 3)), 2026);
});

test('escolha salva vale só para a temporada em que foi feita', () => {
  assert.equal(natalLigado(d(2026, 11, 19), null), true);
  assert.equal(natalLigado(d(2026, 11, 19), '2026:off'), false);
  assert.equal(natalLigado(d(2027, 0, 5), '2026:off'), false);
  assert.equal(natalLigado(d(2027, 11, 2), '2026:off'), true);
  assert.equal(natalLigado(d(2026, 11, 19), '2026:on'), true);
  assert.equal(natalLigado(d(2027, 6, 1), '2026:on'), false);
  assert.equal(natalLigado(d(2026, 11, 19), 'lixo'), true);
  assert.equal(valorSalvo(d(2027, 0, 2), false), '2026:off');
  assert.equal(valorSalvo(d(2026, 11, 2), true), '2026:on');
});

test('quanto falta para o Natal (25/dez 00:00 local)', () => {
  assert.deepEqual(faltaParaNatal(d(2026, 11, 19, 20)), { dias: 5, horas: 4, minutos: 0, segundos: 0 });
  assert.deepEqual(faltaParaNatal(d(2026, 11, 24, 23, 59, 59)), { dias: 0, horas: 0, minutos: 0, segundos: 1 });
  assert.equal(faltaParaNatal(d(2026, 11, 25)), null);
  assert.equal(faltaParaNatal(d(2027, 0, 3)), null);
});

test('formato do terminal', () => {
  // Dias com 2 dígitos: o texto tem sempre o mesmo tamanho (sem a linha mudar de largura).
  assert.equal(formatarTempo({ dias: 5, horas: 4, minutos: 2, segundos: 7 }, 'd'), '05d 04:02:07');
  assert.equal(formatarTempo({ dias: 0, horas: 23, minutos: 59, segundos: 59 }, '天'), '00天 23:59:59');
  assert.equal(formatarTempo({ dias: 24, horas: 0, minutos: 0, segundos: 0 }, 'd'), '24d 00:00:00');
});

test('textos do modo Natal em todos os idiomas', async () => {
  for (const l of ['pt', 'en', 'es', 'fr', 'de', 'it', 'zh']) {
    const mod = await import(`../src/i18n/textos/${l}.ts`);
    const n = mod[l].natal;
    assert.ok(n && n.botao && n.comando && n.feliz && n.dia, l);
    assert.ok(n.contagem.includes('{tempo}'), `${l}: contagem sem {tempo}`);
  }
});

test('redação natural da contagem em es, it e de', async () => {
  const { es } = await import('../src/i18n/textos/es.ts');
  const { it: itx } = await import('../src/i18n/textos/it.ts');
  const { de } = await import('../src/i18n/textos/de.ts');
  assert.match(es.natal.contagem, /^faltan \{tempo\} para Navidad$/);
  assert.match(itx.natal.contagem, /^mancano \{tempo\} a Natale$/);
  assert.equal(de.natal.dia, 'd');
});
