import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ATIVOS } from '../src/lib/mercado.ts';
import { pt } from '../src/i18n/textos/pt.ts';
import { en } from '../src/i18n/textos/en.ts';
import { es } from '../src/i18n/textos/es.ts';
import { fr } from '../src/i18n/textos/fr.ts';
import { de } from '../src/i18n/textos/de.ts';
import { it as itTextos } from '../src/i18n/textos/it.ts';
import { zh } from '../src/i18n/textos/zh.ts';

const TODOS = { pt, en, es, fr, de, it: itTextos, zh } as const;

test('textos do perfil (foto e música) existem nos 7 idiomas, traduzidos', () => {
  const chaves = ['fotoAlt', 'ouvindo', 'tocando', 'ultima', 'perfilSpotify'] as const;
  for (const [lang, x] of Object.entries(TODOS)) {
    const p = (x as { eu?: Record<string, string> }).eu;
    for (const k of chaves) assert.ok((p?.[k] ?? '').trim().length > 3, `${lang}: eu.${k}`);
    if (lang !== 'pt') assert.notEqual(p?.tocando, pt.eu.tocando, `${lang}: tocando sem traduzir`);
  }
});

test('textos do Natal existem nos 7 idiomas, traduzidos', () => {
  for (const [lang, x] of Object.entries(TODOS)) {
    const n = (x as { natal?: Record<string, string> }).natal;
    for (const k of ['felizNatal', 'enfeites']) assert.ok((n?.[k] ?? '').trim().length >= 2, `${lang}: natal.${k}`);
    if (lang !== 'pt') assert.notEqual(n?.felizNatal, (pt as { natal?: Record<string, string> }).natal?.felizNatal, `${lang}: felizNatal sem traduzir`);
  }
});

test('textos do Ano-Novo existem nos 7 idiomas, traduzidos', () => {
  const ptA = (pt as { anonovo?: Record<string, string> }).anonovo;
  for (const [lang, x] of Object.entries(TODOS)) {
    const a = (x as { anonovo?: Record<string, string> }).anonovo;
    assert.ok((a?.feliz ?? '').includes('{ano}'), `${lang}: anonovo.feliz com {ano}`);
    assert.ok((a?.enfeites ?? '').trim().length >= 2, `${lang}: anonovo.enfeites`);
    if (['en', 'fr', 'de', 'it', 'zh'].includes(lang)) assert.notEqual(a?.feliz, ptA?.feliz, `${lang}: feliz sem traduzir`);
    if (lang !== 'pt') assert.notEqual(a?.enfeites, ptA?.enfeites, `${lang}: enfeites sem traduzir`);
  }
});

test('textos da Páscoa existem nos 7 idiomas, traduzidos', () => {
  const ptP = (pt as { pascoa?: Record<string, string> }).pascoa;
  for (const [lang, x] of Object.entries(TODOS)) {
    const p = (x as { pascoa?: Record<string, string> }).pascoa;
    for (const k of ['feliz', 'enfeites', 'ovo', 'contador', 'ok', 'dica', 'fechar']) {
      assert.ok((p?.[k] ?? '').trim().length >= 2, `${lang}: pascoa.${k}`);
      if (lang !== 'pt') assert.notEqual(p?.[k], ptP?.[k], `${lang}: pascoa.${k} sem traduzir`);
    }
    assert.ok(p?.contador?.includes('{n}') && p.contador.includes('{total}'), `${lang}: contador com {n} e {total}`);
  }
});

test('nome do tema chocolate nos 7 idiomas', () => {
  const esperado = { pt: 'chocolate', en: 'chocolate', es: 'chocolate', fr: 'chocolat', de: 'Schokolade', it: 'cioccolato', zh: '巧克力' };
  for (const [lang, x] of Object.entries(TODOS))
    assert.equal((x as { nav: { temas: Record<string, string> } }).nav.temas.chocolate, esperado[lang as keyof typeof esperado], lang);
});

test('textos da página secreta /easter-egg nos 7 idiomas', () => {
  const ptS = (pt as { segredo?: Record<string, string> }).segredo;
  assert.equal(
    ptS?.mensagem,
    'olá, hacker! Você provavelmente acessou essa página pois descobriu ela indexada no domínio não é mesmo? Nesse caso, aqui está sua recompensa que tanto deseja, clique nesse botão e desbloqueie ela',
  );
  assert.equal(ptS?.botao, 'desbloquear');
  assert.equal(ptS?.ehPascoa, 'agora é Páscoa — ache os 5 ovos escondidos pelo site');
  for (const [lang, x] of Object.entries(TODOS)) {
    const s = (x as { segredo?: Record<string, string> }).segredo;
    for (const k of ['titulo', 'descricao', 'mensagem', 'botao', 'jaTem', 'ehPascoa', 'inicio']) {
      assert.ok((s?.[k] ?? '').trim().length >= 2, `${lang}: segredo.${k}`);
      // 'desbloquear' é igual em espanhol.
      if (lang !== 'pt' && k !== 'titulo' && !(lang === 'es' && k === 'botao')) assert.notEqual(s?.[k], ptS?.[k], `${lang}: segredo.${k} sem traduzir`);
    }
  }
});

test('textos de 1º de abril nos 7 idiomas, zoados', () => {
  type Ab = {
    enfeites: string; echo: string; titulo: string; marca: string;
    menu: Record<'timeline' | 'certificados' | 'mercado' | 'acompanhar', string>;
    usuario: string; frases: string[]; rodape: Record<'acompanhar' | 'rss' | 'readme', string>;
    legenda: string; subtitulo: { t: string; a?: string }[]; destaque: string;
    opsec: string; opsecComentario: string; sobreTitulo: string;
    sobreBlocos: { rotulo: string; texto: string }[]; lerMenos: string;
  };
  const ptA = (pt as unknown as { abril?: Ab }).abril;
  for (const [lang, x] of Object.entries(TODOS)) {
    const t = x as unknown as typeof pt & { abril?: Ab };
    const a = t.abril;
    assert.ok(a, `${lang}: bloco abril`);
    for (const k of ['enfeites', 'echo', 'titulo', 'marca', 'usuario', 'legenda', 'destaque', 'opsec', 'opsecComentario', 'sobreTitulo', 'lerMenos'] as const)
      assert.ok((a[k] ?? '').trim().length >= 2, `${lang}: abril.${k}`);
    assert.notEqual(a.titulo, t.hero.titulo, `${lang}: titulo`);
    assert.notEqual(a.marca, 'kyotinho', `${lang}: marca`);
    for (const k of ['timeline', 'certificados', 'mercado', 'acompanhar'] as const) assert.notEqual(a.menu[k], t.nav[k], `${lang}: menu.${k}`);
    assert.notEqual(a.rodape.acompanhar, t.nav.acompanhar, `${lang}: rodape.acompanhar`);
    assert.notEqual(a.rodape.rss, 'rss', `${lang}: rodape.rss`);
    assert.notEqual(a.rodape.readme, 'readme', `${lang}: rodape.readme`);
    assert.notEqual(a.usuario, 'sudo@kyotinho', `${lang}: usuario`);
    assert.notEqual(a.legenda, 'cat ~/asa-mitaka.png', `${lang}: legenda`);
    assert.notEqual(a.destaque, t.bento.destaque, `${lang}: destaque`);
    assert.notEqual(a.sobreTitulo, t.bento.sobreTitulo, `${lang}: sobreTitulo`);
    assert.notEqual(a.lerMenos, t.bento.lerMais, `${lang}: lerMenos`);
    assert.ok(!a.opsec.includes('opsec') && !a.opsec.includes('{n}'), `${lang}: opsec virou "coisas que escrevi"`);
    assert.deepEqual(a.subtitulo.filter((p) => p.a).map((p) => p.a), t.hero.subtitulo.filter((p) => p.a).map((p) => p.a), `${lang}: slugs do subtítulo`);
    assert.notEqual(a.subtitulo.map((p) => p.t).join(''), t.hero.subtitulo.map((p) => p.t).join(''), `${lang}: subtítulo zoado`);
    assert.ok(a.frases.length >= 3, `${lang}: frases`);
    assert.equal(a.sobreBlocos.length, 3, `${lang}: sobreBlocos`);
    if (lang !== 'pt') {
      assert.notEqual(a.echo, ptA?.echo, `${lang}: echo sem traduzir`);
      assert.notEqual(a.enfeites, ptA?.enfeites, `${lang}: enfeites sem traduzir`);
    }
  }
  assert.equal(ptA?.titulo, 'Blog do Kioto');
  assert.equal(ptA?.marca, 'kyotinhu');
  assert.deepEqual(ptA?.menu, { timeline: 'timilaine', certificados: 'sertificados', mercado: 'mercadu', acompanhar: 'acompanha' });
  assert.equal(ptA?.usuario, 'sduo@kyotinho');
  assert.deepEqual(ptA?.frases.slice(0, 3), ['testanu i estudanu estrategias', 'procurandu edji', 'compranu no topu']);
  assert.deepEqual(ptA?.rodape, { acompanhar: 'acompanha', rss: 'rsss', readme: 'reidmi' });
  assert.equal(ptA?.legenda, 'cat ~/asa-mitka.pgn');
  assert.equal(ptA?.subtitulo.map((p) => p.t).join(''), 'Por Wiliam, estudanti de Ecomonia e Siência da Computassão (trancou 3 vezes). Estudos e anotassões de quant (perdi dinheiro), finansas (perdi mais) e matemátca (errei a conta), e um pouco dos meus robis (dormir).');
  assert.equal(ptA?.destaque, 'Nota');
  assert.equal(ptA?.opsec, 'coisas que escrevi');
  assert.equal(ptA?.opsecComentario, '# não publico nada pra ninguém copiar minhas estratégia');
  assert.equal(ptA?.sobreTitulo, 'sobre_final_v2_AGORAVAI.txt');
  assert.deepEqual(ptA?.sobreBlocos.map((b) => b.rotulo), ['o que eu finjo que faço', 'interessis', 'projetos (abandonados)']);
  assert.equal(ptA?.lerMenos, 'Ler menos');
  assert.equal(ptA?.echo, 'echo "1º de abril!"');
});

test('textos de halloween nos 7 idiomas', () => {
  const ptH = (pt as unknown as { halloween?: Record<string, string> }).halloween;
  for (const [lang, x] of Object.entries(TODOS)) {
    const h = (x as unknown as { halloween?: Record<string, string> }).halloween;
    for (const k of ['enfeites', 'feliz']) assert.ok((h?.[k] ?? '').trim().length >= 2, `${lang}: halloween.${k}`);
    if (lang !== 'pt') assert.notEqual(h?.enfeites, ptH?.enfeites, `${lang}: halloween.enfeites sem traduzir`);
  }
  assert.equal(ptH?.enfeites, 'enfeites de halloween');
  assert.equal(ptH?.feliz, 'feliz halloween');
});

test('textos do mercado nos 7 idiomas, com nome para cada ativo', () => {
  for (const [lang, x] of Object.entries(TODOS)) {
    const m = (x as typeof pt).mercado;
    assert.deepEqual(Object.keys(m).sort(), Object.keys(pt.mercado).sort(), `${lang}: chaves`);
    for (const a of ATIVOS) assert.ok((m.nomes as Record<string, string>)[a.id]?.trim(), `${lang}: nome de ${a.id}`);
    for (const k of ['ibov', 'ifix', 'sp500', 'nasdaq'] as const) assert.ok(m.bolsas.nomes[k]?.trim(), `${lang}: bolsas.${k}`);
    if (lang !== 'pt') assert.notEqual(m.bolsas.nota, pt.mercado.bolsas.nota, `${lang}: bolsas.nota sem traduzir`);
    if (lang !== 'pt') for (const k of ['descricao', 'intro', 'ultimos30', 'vazio', 'aviso', 'detalhes'] as const) assert.notEqual(m[k], pt.mercado[k], `${lang}: mercado.${k} sem traduzir`);
  }
});

test('textos das ligações entre notas existem nos 7 idiomas, traduzidos', () => {
  type Nota = { antes?: string; depois?: string; citadaEm?: string };
  const ptN = (pt as unknown as { nota: Nota }).nota;
  for (const [lang, x] of Object.entries(TODOS)) {
    const n = (x as unknown as { nota: Nota }).nota;
    for (const k of ['antes', 'depois', 'citadaEm'] as const) {
      assert.ok((n[k] ?? '').trim().length >= 2, `${lang}: nota.${k}`);
      if (['en', 'fr', 'de', 'it', 'zh'].includes(lang)) assert.notEqual(n[k], ptN[k], `${lang}: nota.${k} sem traduzir`);
    }
  }
});

test('textos das notas do autor existem nos 7 idiomas, traduzidos', () => {
  type Nota = { autor?: string; usoDeIa?: string };
  const ptN = (pt as unknown as { nota: Nota }).nota;
  for (const [lang, x] of Object.entries(TODOS)) {
    const n = (x as unknown as { nota: Nota }).nota;
    for (const k of ['autor', 'usoDeIa'] as const) {
      assert.ok((n[k] ?? '').trim().length >= 2, `${lang}: nota.${k}`);
      if (['en', 'fr', 'de', 'it', 'zh'].includes(lang)) assert.notEqual(n[k], ptN[k], `${lang}: nota.${k} sem traduzir`);
    }
  }
});
