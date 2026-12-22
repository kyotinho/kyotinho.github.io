import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as natal from '../src/lib/cenas/natal.ts';
import * as anonovo from '../src/lib/cenas/anonovo.ts';
import * as pascoa from '../src/lib/cenas/pascoa.ts';
import * as abril from '../src/lib/cenas/abril.ts';
import { TRENO_A, TRENO_B } from '../src/lib/noel.ts';
import { pintar } from '../src/lib/cenas/base.ts';

const CENAS = { natal, anonovo, pascoa, abril };

// Canvas de mentira: anota os retângulos e recusa números inválidos.
const canvas = () => {
  const rects: number[][] = [];
  const g = {
    fillStyle: '', globalAlpha: 1, rects,
    fillRect(...r: number[]) {
      assert.ok(r.every(Number.isFinite), `retângulo inválido ${r}`);
      assert.ok(Number.isFinite(g.globalAlpha), 'alfa inválido');
      rects.push(r);
    },
    createRadialGradient: (...r: number[]) => (assert.ok(r.every(Number.isFinite)), { addColorStop() {} }),
  };
  return g;
};

test('desenhos das cenas são grades retangulares', () => {
  const grades = Object.entries({ ...natal, ...anonovo, ...pascoa, ...abril, TRENO_A, TRENO_B }).filter(([, v]) => Array.isArray(v)) as [string, string[]][];
  assert.ok(grades.length >= 15);
  for (const [nome, g] of grades) for (const l of g) assert.equal(l.length, g[0].length, `${nome}: "${l}"`);
});

test('pintar junta quadradinhos iguais e espelha', () => {
  const g = canvas();
  pintar(g as never, ['aa.b'], { a: '#1', b: '#2' }, 10, 5);
  pintar(g as never, ['aa.b'], { a: '#1', b: '#2' }, 10, 5, true, 2);
  assert.deepEqual(g.rects, [[10, 5, 2, 1], [13, 5, 1, 1], [14, 5, 4, 2], [10, 5, 2, 2]]);
});

for (const [nome, m] of Object.entries(CENAS))
  test(`cena ${nome}: 2 minutos sem número inválido, nos dois temas e em telas de vários tamanhos`, () => {
    for (const claro of [true, false])
      for (const [w, h] of [[640, 430], [190, 420], [1, 1]]) {
        const cena = m.criar();
        const g = canvas();
        for (let i = 0; i < (w > 1 ? 2000 : 50); i++) {
          g.rects.length = 0;
          const mouse = i % 400 < 200 ? { x: (i * 3) % w, y: h / 2 } : null;
          cena.fundo(g as never, { w, h, claro, parado: false, livre: 0, mouse }, 0.06, i * 0.06);
          assert.ok(g.rects.length < 9000, `${nome}: ${g.rects.length} retângulos num quadro`);
          g.rects.length = 0;
          cena.chao(g as never, { w: w * 0.7, h: 32, claro, parado: false, livre: Math.min(77, w * 0.5), mouse: null }, 0.06, i * 0.06);
          assert.ok(g.rects.length > 0 && g.rects.length < 9000, `${nome}: chão com ${g.rects.length}`);
        }
      }
  });

test('com movimento reduzido a cena é sempre a mesma imagem', () => {
  for (const [nome, m] of Object.entries(CENAS)) {
    const cena = m.criar();
    const foto = (t: number) => {
      const g = canvas();
      cena.fundo(g as never, { w: 640, h: 430, claro: false, parado: true, livre: 77, mouse: { x: 9, y: 9 } }, 0, t);
      cena.chao(g as never, { w: 420, h: 32, claro: false, parado: true, livre: 77, mouse: null }, 0, t);
      return JSON.stringify(g.rects);
    };
    const primeira = foto(0);
    assert.equal(foto(50), primeira, nome);
  }
});

test('logo do 1º de abril nunca sai da tela e avisa quando bate', () => {
  const l = { x: 50, y: 40, vx: 34, vy: 25 };
  let batidas = 0;
  for (let i = 0; i < 5000; i++) {
    if (abril.quicar(l, 640, 430, 90, 26, 0.05).bateu) batidas++;
    assert.ok(l.x >= 0 && l.x <= 550 && l.y >= 0 && l.y <= 404);
  }
  assert.ok(batidas > 10);
});
