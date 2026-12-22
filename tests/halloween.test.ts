import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as H from '../src/lib/halloween.ts';

test('desenhos de halloween são grades retangulares com cores conhecidas', () => {
  const grades = { TEIA: H.TEIA, ARANHA: H.ARANHA, TUMULO: H.TUMULO, ABOBORA: H.ABOBORA, FANTASMA_A: H.FANTASMA_A, FANTASMA_B: H.FANTASMA_B, ARVORE: H.ARVORE };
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

test('devePassar: o trio passa sempre que a inicial está aberta, sem limite por visita', () => {
  const base = { inicial: true, ligado: true, grande: true, semMovimento: false };
  assert.equal(H.devePassar(base), true);
  for (const troca of [{ ligado: false }, { inicial: false }, { grande: false }, { semMovimento: true }])
    assert.equal(H.devePassar({ ...base, ...troca }), false, JSON.stringify(troca));
});

test('sortearPasseio: fantasma entra por um lado e sai pelo outro, dentro da altura da tela', () => {
  for (let k = 0; k < 200; k++) {
    const f = H.sortearPasseio(Math.random, 1280, 800);
    assert.ok((f.de < -f.largura && f.ate > 1280) || (f.de > 1280 && f.ate < -f.largura), 'atravessa a tela inteira');
    assert.ok(f.y >= 0 && f.y + f.altura + 20 <= 800, 'cabe na altura');
    assert.ok(f.duracao >= 14000 && f.duracao <= 28000);
  }
});

test('lugarLivre: só devolve lugar que não encosta no conteúdo; null se não houver', () => {
  const texto = { left: 100, top: 100, right: 900, bottom: 500 };
  for (let k = 0; k < 200; k++) {
    const l = H.lugarLivre(Math.random, 1000, 800, { w: 40, h: 20 }, [texto]);
    if (!l) continue;
    assert.ok(l.x >= 0 && l.x + 40 <= 1000 && l.y >= 0 && l.y + 20 <= 800, 'dentro da tela');
    assert.ok(l.x + 40 <= 100 || l.x >= 900 || l.y + 20 <= 100 || l.y >= 500, 'fora do texto');
  }
  assert.equal(H.lugarLivre(Math.random, 1000, 800, { w: 40, h: 20 }, [{ left: 0, top: 0, right: 1000, bottom: 800 }]), null);
});

test('posLanterna: porcentagem dentro da foto, null fora', () => {
  const caixa = { left: 100, top: 50, width: 200, height: 200 };
  assert.deepEqual(H.posLanterna(200, 150, caixa), { px: 50, py: 50 });
  assert.deepEqual(H.posLanterna(100, 50, caixa), { px: 0, py: 0 });
  assert.deepEqual(H.posLanterna(300, 250, caixa), { px: 100, py: 100 });
  assert.equal(H.posLanterna(99, 150, caixa), null);
  assert.equal(H.posLanterna(200, 251, caixa), null);
});
