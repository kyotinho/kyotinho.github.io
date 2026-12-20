// O que estou ouvindo, pelo ListenBrainz (gratuito, com integração oficial do Spotify).
// Os endpoints de leitura são públicos: não precisa de chave.

export interface Ouvindo {
  musica: string;
  artista: string;
  capa: string | null;
  url: string | null;
  tocando: boolean;
}

const API = 'https://api.listenbrainz.org/1/user/';
export const urlOuvindo = (usuario: string) => `${API}${encodeURIComponent(usuario)}/playing-now`;
export const urlUltima = (usuario: string) => `${API}${encodeURIComponent(usuario)}/listens?count=1`;

const https = (v: unknown): string | null => {
  if (typeof v !== 'string' || v === '') return null;
  try {
    return new URL(v).protocol === 'https:' ? v : null;
  } catch {
    return null;
  }
};

/** Lê a resposta de playing-now ou de listens; null se vier vazia ou num formato inesperado. */
export function lerOuvindo(json: unknown): Ouvindo | null {
  const payload = (json as { payload?: { listens?: unknown; playing_now?: unknown } } | null)?.payload;
  const e = Array.isArray(payload?.listens) ? (payload.listens[0] as Record<string, unknown> | undefined) : undefined;
  const m = e?.track_metadata as Record<string, unknown> | undefined;
  if (!m || typeof m !== 'object') return null;
  const musica = typeof m.track_name === 'string' ? m.track_name.trim() : '';
  const artista = typeof m.artist_name === 'string' ? m.artist_name.trim() : '';
  if (!musica || !artista) return null;

  const info = (m.additional_info ?? {}) as Record<string, unknown>;
  const url = https(info.origin_url) ?? https(info.spotify_id);

  const mapa = (m.mbid_mapping ?? {}) as Record<string, unknown>;
  const rel = mapa.caa_release_mbid;
  const id = mapa.caa_id;
  const capa =
    typeof rel === 'string' && /^[0-9a-f-]+$/i.test(rel) && (typeof id === 'number' || (typeof id === 'string' && /^\d+$/.test(id)))
      ? `https://coverartarchive.org/release/${rel}/${id}-250.jpg`
      : null;

  return { musica, artista, capa, url, tocando: e?.playing_now === true || payload?.playing_now === true };
}

const mesma = (a: Ouvindo, b: Ouvindo) =>
  a.musica.trim().toLowerCase() === b.musica.trim().toLowerCase() &&
  a.artista.trim().toLowerCase() === b.artista.trim().toLowerCase();

/**
 * O "tocando agora" que vem do importador do Last.fm não traz capa nem link;
 * a última escuta (do Spotify) traz. Se for a mesma música, completa uma com a outra.
 */
export function juntar(agora: Ouvindo | null, ultima: Ouvindo | null): Ouvindo | null {
  if (!agora) return ultima;
  if (!ultima || !mesma(agora, ultima)) return agora;
  return { ...agora, capa: agora.capa ?? ultima.capa, url: agora.url ?? ultima.url };
}
