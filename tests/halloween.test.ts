import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as H from '../src/lib/halloween.ts';

test('desenhos de halloween são grades retangulares com cores conhecidas', () => {
  const grades = { TEIA: H.TEIA, ARANHA: H.ARANHA, TUMULO: H.TUMULO, ABOBORA: H.ABOBORA, FANTASMA_A: H.FANTASMA_A, FANTASMA_B: H.FANTASMA_B };
  for (const [nome, g] of Object.entries(grades)) {
    assert.ok(g.length >= 3, `${nome}: tem linhas`);
    for (const l of g) {
      assert.equal(l.length, g[0].length, `${nome}: linha "${l}" com largura diferente`);
      for (const ch of l) if (ch !== '.') assert.ok(ch in H.PALETA_HALLOWEEN, `${nome}: cor "${ch}" sem paleta`);
    }
  }
  assert.equal(H.FANTASMA_A.length, H.FANTASMA_B.length);
  assert.equal(H.FANTASMA_A[0].length, H.FANTASMA_B[0].length);
  assert.ok(H.TUMULO.some((l) => l.includes('t')), 'TUMULO com letras RIP (cor t)');
});

test('devePassar: fantasmas sozinhos na 1ª vez da inicial e de novo ao religar', () => {
  const base = { inicial: true, jaPassou: false, ligado: true, grande: true, semMovimento: false, clique: false };
  assert.equal(H.devePassar(base), true);
  assert.equal(H.devePassar({ ...base, jaPassou: true }), false);
  assert.equal(H.devePassar({ ...base, jaPassou: true, clique: true }), true);
  assert.equal(H.devePassar({ ...base, ligado: false }), false);
  assert.equal(H.devePassar({ ...base, inicial: false }), false);
  assert.equal(H.devePassar({ ...base, grande: false }), false);
  assert.equal(H.devePassar({ ...base, semMovimento: true, clique: true }), false);
});

test('posLanterna: porcentagem dentro da foto, null fora', () => {
  const caixa = { left: 100, top: 50, width: 200, height: 200 };
  assert.deepEqual(H.posLanterna(200, 150, caixa), { px: 50, py: 50 });
  assert.deepEqual(H.posLanterna(100, 50, caixa), { px: 0, py: 0 });
  assert.deepEqual(H.posLanterna(300, 250, caixa), { px: 100, py: 100 });
  assert.equal(H.posLanterna(99, 150, caixa), null);
  assert.equal(H.posLanterna(200, 251, caixa), null);
});
