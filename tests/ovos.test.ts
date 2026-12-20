import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  ESCONDERIJOS, TOTAL_OVOS, disponiveis, OVO_LINHAS, PALETAS_OVO,
  achar, completa, daPagina, esconderijoNaPagina, lerCaca, sortear, tipoDePagina,
} from '../src/lib/ovos.ts';

const seq = (...v: number[]) => { let i = 0; return () => v[i++ % v.length]; };

test('14 esconderijos com ids únicos; 12 sempre existem (nota e tag dependem de haver notas)', () => {
  assert.equal(ESCONDERIJOS.length, 14);
  assert.equal(new Set(ESCONDERIJOS.map((e) => e.id)).size, 14);
  assert.equal(disponiveis({ notas: false, tags: false }).length, 12);
  assert.deepEqual(disponiveis({ notas: true, tags: true }).length, 14);
  assert.ok(!disponiveis({ notas: false, tags: false }).includes('nota'));
  assert.ok(!disponiveis({ notas: false, tags: false }).includes('tag'));
  assert.deepEqual(disponiveis({ notas: true, tags: false }).filter((id) => id === 'tag'), []);
  assert.equal(TOTAL_OVOS, 5);
});

test('sortear e lerCaca respeitam os disponíveis', () => {
  const ids = disponiveis({ notas: false, tags: false });
  for (let k = 0; k < 200; k++) assert.ok(sortear(Math.random, ids).ovos.every((id) => ids.includes(id)));
  const comNota = JSON.stringify({ ovos: ['nota', 'titulo', 'foto', 'faixa', 'bento'], achados: [] });
  assert.ok(!lerCaca(comNota, Math.random, ids).ovos.includes('nota'));
  assert.ok(lerCaca(comNota, Math.random).ovos.includes('nota'));
});

test('tipoDePagina', () => {
  assert.equal(tipoDePagina('/'), 'inicio');
  assert.equal(tipoDePagina('/en/'), 'inicio');
  assert.equal(tipoDePagina('/zh/notas/abc/'), 'nota');
  assert.equal(tipoDePagina('/sobre/'), 'sobre');
  assert.equal(tipoDePagina('/sobre/carreira/'), 'secao');
  assert.equal(tipoDePagina('/de/tags/x/'), 'tag');
  assert.equal(tipoDePagina('/assuntos/y/'), 'assunto');
  assert.equal(tipoDePagina('/fr/timeline/'), 'timeline');
  assert.equal(tipoDePagina('/certificados/'), 'certificados');
  assert.equal(tipoDePagina('/it/acompanhar/'), 'acompanhar');
  assert.equal(tipoDePagina('/easter-egg/'), null);
  assert.equal(tipoDePagina('/404/'), null);
});

test('sortear dá 5 distintos e conhecidos', () => {
  for (let k = 0; k < 50; k++) {
    const c = sortear(Math.random);
    assert.equal(new Set(c.ovos).size, 5);
    assert.ok(c.ovos.every((id) => ESCONDERIJOS.some((e) => e.id === id)));
    assert.deepEqual(c.achados, []);
  }
  assert.equal(sortear(() => 0.999999).ovos.length, 5);
});

test('lerCaca: inválido ou ids desconhecidos sorteiam de novo', () => {
  for (const j of [null, '', '{', 'null', '[]', '{"ovos":["x","y","z","w","v"],"achados":[]}', '{"ovos":[]}',
    '{"ovos":["titulo","titulo","foto","faixa","bento"],"achados":[]}',
    '{"ovos":["titulo","foto","faixa","bento","rodape"],"achados":["nota"]}'])
    assert.equal(new Set(lerCaca(j, Math.random).ovos).size, 5, String(j));
  const ok = achar(sortear(Math.random), 'x');
  const c = achar(ok, ok.ovos[2]);
  assert.deepEqual(lerCaca(JSON.stringify(c), Math.random), c);
});

test('achar é idempotente e ignora id fora do sorteio', () => {
  let c = sortear(seq(0.1, 0.3, 0.5, 0.7, 0.9));
  c = achar(achar(c, c.ovos[0]), c.ovos[0]);
  assert.equal(c.achados.length, 1);
  assert.equal(achar(c, 'nao-existe').achados.length, 1);
  assert.ok(!completa(c));
  for (const id of c.ovos) c = achar(c, id);
  assert.ok(completa(c));
  assert.equal(c.achados.length, 5);
});

test('daPagina inclui "todas", tira achados e ignora página desconhecida', () => {
  const c = achar({ ovos: ['rodape', 'titulo', 'nota', 'tag', 'sobre'], achados: [] }, 'titulo');
  assert.deepEqual(daPagina(c, 'inicio').map((e) => e.id), ['rodape']);
  assert.deepEqual(daPagina(c, 'nota').map((e) => e.id).sort(), ['nota', 'rodape']);
  assert.deepEqual(daPagina(c, null), []);
});

test('esconderijoNaPagina cai no seletor alternativo', () => {
  const faixa = ESCONDERIJOS.find((e) => e.id === 'faixa')!;
  assert.equal(esconderijoNaPagina(faixa, (s) => s === '.hero'), '.hero');
  assert.equal(esconderijoNaPagina(faixa, () => true), '.faixa');
  assert.equal(esconderijoNaPagina(faixa, () => false), null);
});

test('arte do ovo: todas as letras têm cor em todas as paletas', () => {
  assert.equal(PALETAS_OVO.length, 5);
  const letras = new Set(OVO_LINHAS.join('').replace(/\./g, ''));
  for (const p of PALETAS_OVO) for (const l of letras) assert.ok(p[l], `letra ${l}`);
});
