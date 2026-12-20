import { test } from 'node:test';
import assert from 'node:assert/strict';
import { juntar, lerOuvindo, urlOuvindo, urlUltima } from '../src/lib/listenbrainz.ts';

const escuta = (extra: Record<string, unknown> = {}, meta: Record<string, unknown> = {}) => ({
  track_metadata: {
    artist_name: 'Artista Teste',
    track_name: 'Música Teste',
    release_name: 'Álbum Teste',
    additional_info: { origin_url: 'https://open.spotify.com/track/abc', spotify_id: 'https://open.spotify.com/track/abc' },
    mbid_mapping: { caa_release_mbid: '1111-2222', caa_id: 3333 },
    ...meta,
  },
  ...extra,
});
const resposta = (listens: unknown[], extra: Record<string, unknown> = {}) => ({ payload: { count: listens.length, listens, ...extra } });

test('tocando agora (playing-now): música, artista, link e tocando=true', () => {
  const r = lerOuvindo(resposta([escuta({ playing_now: true }, { mbid_mapping: undefined })], { playing_now: true }));
  assert.deepEqual(r, { musica: 'Música Teste', artista: 'Artista Teste', capa: null, url: 'https://open.spotify.com/track/abc', tocando: true });
});

test('última ouvida (listens): capa do Cover Art Archive e tocando=false', () => {
  const r = lerOuvindo(resposta([escuta({ listened_at: 1766200000 })]));
  assert.equal(r?.tocando, false);
  assert.equal(r?.capa, 'https://coverartarchive.org/release/1111-2222/3333-250.jpg');
});

test('link: origin_url https; senão spotify_id; senão nada', () => {
  assert.equal(lerOuvindo(resposta([escuta({}, { additional_info: { origin_url: 'javascript:alert(1)' } })]))?.url, null);
  assert.equal(lerOuvindo(resposta([escuta({}, { additional_info: { spotify_id: 'https://open.spotify.com/track/x' } })]))?.url, 'https://open.spotify.com/track/x');
});

test('ids da capa estranhos não montam url', () => {
  assert.equal(lerOuvindo(resposta([escuta({}, { mbid_mapping: { caa_release_mbid: '../x', caa_id: 3 } })]))?.capa, null);
  assert.equal(lerOuvindo(resposta([escuta({}, { mbid_mapping: { caa_release_mbid: 'ab-12', caa_id: 'x' } })]))?.capa, null);
});

test('vazio ou formato inesperado vira null', () => {
  for (const x of [null, {}, { code: 404, error: 'Cannot find user' }, resposta([]), resposta([{ track_metadata: { track_name: 'x' } }]), resposta([{}])])
    assert.equal(lerOuvindo(x), null, JSON.stringify(x));
});

test('urls da API com o usuário codificado', () => {
  assert.equal(urlOuvindo('meu usuario'), 'https://api.listenbrainz.org/1/user/meu%20usuario/playing-now');
  assert.equal(urlUltima('kyoto'), 'https://api.listenbrainz.org/1/user/kyoto/listens?count=1');
});

test('juntar: tocando agora sem capa pega capa e link da última escuta igual', () => {
  const agora = { musica: 'National Anthem', artista: 'Lana Del Rey', capa: null, url: null, tocando: true };
  const ultima = { musica: 'national anthem', artista: 'Lana Del Rey', capa: 'https://c/x.jpg', url: 'https://open.spotify.com/track/1', tocando: false };
  assert.deepEqual(juntar(agora, ultima), { ...agora, capa: 'https://c/x.jpg', url: 'https://open.spotify.com/track/1' });
});

test('juntar: música diferente não herda capa nem link', () => {
  const agora = { musica: 'A', artista: 'X', capa: null, url: null, tocando: true };
  const ultima = { musica: 'B', artista: 'X', capa: 'https://c/x.jpg', url: 'https://u', tocando: false };
  assert.deepEqual(juntar(agora, ultima), agora);
});

test('juntar: sem tocando agora usa a última; sem nada devolve null', () => {
  const ultima = { musica: 'B', artista: 'X', capa: null, url: null, tocando: false };
  assert.deepEqual(juntar(null, ultima), ultima);
  assert.equal(juntar(null, null), null);
});
