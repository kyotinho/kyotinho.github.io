import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  ESCONDERIJOS, TOTAL_OVOS, disponiveis, OVO_LINHAS, PALETAS_OVO,
  achar, completa, daPagina, esconderijoNaPagina, lerCaca, sortear, tipoDePagina,
} from '../src/lib/ovos.ts';

const seq = (...v: number[]) => { let i = 0; return () => v[i++ % v.length]; };

test('os 5 ovos ficam sempre na inicial, nos mesmos 5 esconderijos', () => {
  assert.equal(TOTAL_OVOS, 5);
  assert.deepEqual(ESCONDERIJOS.map((e) => e.id), ['prompt', 'titulo', 'foto', 'musica', 'destaque']);
  assert.ok(ESCONDERIJOS.every((e) => e.pagina === 'inicio'));
  assert.deepEqual(disponiveis({ notas: false, tags: false }).sort(), ['destaque', 'foto', 'musica', 'prompt', 'titulo']);
  for (let k = 0; k < 50; k++) assert.deepEqual(sortear(Math.random).ovos.slice().sort(), ['destaque', 'foto', 'musica', 'prompt', 'titulo']);
});

test('nenhuma outra página tem ovo', () => {
  const c = sortear(Math.random);
  assert.equal(daPagina(c, 'inicio').length, 5);
  for (const t of ['timeline', 'certificados', 'acompanhar', 'sobre', 'secao', 'nota', 'assunto', 'tag'] as const)
    assert.deepEqual(daPagina(c, t), [], t);
});

test('caça antiga com esconderijos que não existem mais recomeça', () => {
  const antiga = JSON.stringify({ ovos: ['titulo', 'foto', 'faixa', 'bento', 'rodape'], achados: ['faixa'] });
  const c = lerCaca(antiga, Math.random, disponiveis({ notas: true, tags: true }));
  assert.deepEqual(c.achados, []);
  assert.deepEqual(c.ovos.slice().sort(), ['destaque', 'foto', 'musica', 'prompt', 'titulo']);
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
    '{"ovos":["titulo","titulo","foto","musica","destaque"],"achados":[]}',
    '{"ovos":["titulo","foto","prompt","musica","destaque"],"achados":["faixa"]}'])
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

test('daPagina tira os achados e ignora página desconhecida', () => {
  const c = achar({ ovos: ['prompt', 'titulo', 'foto', 'musica', 'destaque'], achados: [] }, 'titulo');
  assert.deepEqual(daPagina(c, 'inicio').map((e) => e.id), ['prompt', 'foto', 'musica', 'destaque']);
  assert.deepEqual(daPagina(c, null), []);
});

test('esconderijoNaPagina cai no seletor alternativo', () => {
  const musica = ESCONDERIJOS.find((e) => e.id === 'musica')!;
  assert.equal(esconderijoNaPagina(musica, (s) => s === '[data-eu-foto]'), '[data-eu-foto]');
  assert.equal(esconderijoNaPagina(musica, () => true), musica.seletores[0]);
  assert.equal(esconderijoNaPagina(musica, () => false), null);
});

test('arte do ovo: todas as letras têm cor em todas as paletas', () => {
  assert.equal(PALETAS_OVO.length, 5);
  const letras = new Set(OVO_LINHAS.join('').replace(/\./g, ''));
  for (const p of PALETAS_OVO) for (const l of letras) assert.ok(p[l], `letra ${l}`);
});

test('no computador só o ovo do título fica à mostra; o da música aparece ao passar pelo cartão', () => {
  assert.deepEqual(ESCONDERIJOS.filter((e) => e.aMostra).map((e) => e.id), ['titulo']);
  const musica = ESCONDERIJOS.find((e) => e.id === 'musica')!;
  assert.equal(musica.gatilho, '[data-musica]');
  assert.ok(ESCONDERIJOS.filter((e) => e.id !== 'musica').every((e) => !e.gatilho));
});
