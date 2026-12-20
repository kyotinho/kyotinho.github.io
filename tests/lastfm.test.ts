import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lerRecente, urlRecentes } from '../src/lib/lastfm.ts';

const faixa = (extra: Record<string, unknown> = {}) => ({
  name: 'Música Teste',
  artist: { '#text': 'Artista Teste' },
  url: 'https://www.last.fm/music/Artista+Teste/_/M%C3%BAsica+Teste',
  image: [
    { size: 'small', '#text': 'https://lastfm.freetls.fastly.net/i/u/34s/a.jpg' },
    { size: 'large', '#text': 'https://lastfm.freetls.fastly.net/i/u/174s/a.jpg' },
    { size: 'extralarge', '#text': 'https://lastfm.freetls.fastly.net/i/u/300x300/a.jpg' },
  ],
  ...extra,
});
const resposta = (track: unknown) => ({ recenttracks: { track } });

test('tocando agora: lê música, artista, capa grande e link', () => {
  const r = lerRecente(resposta([faixa({ '@attr': { nowplaying: 'true' } }), faixa({ name: 'Anterior' })]));
  assert.deepEqual(r, {
    musica: 'Música Teste',
    artista: 'Artista Teste',
    capa: 'https://lastfm.freetls.fastly.net/i/u/174s/a.jpg',
    url: 'https://www.last.fm/music/Artista+Teste/_/M%C3%BAsica+Teste',
    tocando: true,
  });
});

test('sem nowplaying: última ouvida', () => {
  assert.equal(lerRecente(resposta([faixa()]))?.tocando, false);
});

test('a API às vezes manda uma faixa só, sem lista', () => {
  assert.equal(lerRecente(resposta(faixa()))?.musica, 'Música Teste');
});

test('capa vazia ou que não é https fica de fora; link estranho também', () => {
  const r = lerRecente(resposta([faixa({ image: [{ size: 'large', '#text': '' }], url: 'javascript:alert(1)' })]));
  assert.equal(r?.capa, null);
  assert.equal(r?.url, null);
  const r2 = lerRecente(resposta([faixa({ image: [{ size: 'large', '#text': 'http://x/a.jpg' }] })]));
  assert.equal(r2?.capa, null);
});

test('formatos inesperados viram null', () => {
  for (const x of [null, {}, { error: 10, message: 'Invalid API key' }, resposta([]), resposta([{ name: '' }]), resposta([{ name: 'x', artist: 3 }])])
    assert.equal(lerRecente(x), null, JSON.stringify(x));
});

test('url da API com usuário e chave codificados', () => {
  const u = new URL(urlRecentes('BUZUCA1337', 'abc 123'));
  assert.equal(u.origin, 'https://ws.audioscrobbler.com');
  assert.equal(u.searchParams.get('method'), 'user.getrecenttracks');
  assert.equal(u.searchParams.get('user'), 'BUZUCA1337');
  assert.equal(u.searchParams.get('api_key'), 'abc 123');
  assert.equal(u.searchParams.get('format'), 'json');
  assert.equal(u.searchParams.get('limit'), '1');
});
