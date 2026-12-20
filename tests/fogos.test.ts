import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CORES_FOGOS, avancar, explodir } from '../src/lib/fogos.ts';

test('explodir: n faíscas na cor pedida, saindo do ponto', () => {
  const fs = explodir(100, 50, '#5aa8ff', () => 0.5, 32);
  assert.equal(fs.length, 32);
  assert.ok(fs.every((f) => f.x === 100 && f.y === 50 && f.cor === '#5aa8ff' && f.vida === 1));
  const v = fs.map((f) => Math.hypot(f.vx, f.vy));
  assert.ok(v.every((s) => s >= 1.2 && s <= 3.4));
});

test('explodir: velocidades nos extremos do gerador ficam entre 1,2 e 3,4', () => {
  for (const r of [0, 0.999]) {
    const v = explodir(0, 0, '#fff', () => r).map((f) => Math.hypot(f.vx, f.vy));
    assert.ok(v.every((s) => s >= 1.2 - 1e-9 && s <= 3.4 + 1e-9), String(r));
  }
});

test('explodir: faíscas se espalham em todas as direções (anel)', () => {
  const fs = explodir(0, 0, '#fff', () => 0.5, 48);
  assert.ok(fs.some((f) => f.vx > 1) && fs.some((f) => f.vx < -1) && fs.some((f) => f.vy > 1) && fs.some((f) => f.vy < -1));
});

test('avancar: gravidade puxa para baixo e faíscas apagadas saem', () => {
  const [f] = avancar([{ x: 0, y: 0, vx: 0, vy: 0, vida: 1, cor: '#fff' }]);
  assert.ok(f.vy > 0 && f.vida < 1);
  assert.equal(avancar([{ x: 0, y: 0, vx: 0, vy: 0, vida: 0.005, cor: '#fff' }]).length, 0);
});

test('determinístico com o mesmo gerador', () => {
  const r = () => 0.25;
  assert.deepEqual(explodir(0, 0, '#fff', r), explodir(0, 0, '#fff', r));
});

test('cores dos fogos são as das lâmpadas', () => {
  assert.deepEqual(CORES_FOGOS, ['#ff5a4e', '#ffb648', '#5fcf86', '#5aa8ff', '#ffb648', '#ff5a4e', '#c58cff']);
});
