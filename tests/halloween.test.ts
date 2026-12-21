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
