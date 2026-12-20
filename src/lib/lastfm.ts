// Última música do Last.fm (user.getRecentTracks). A chave de leitura do Last.fm é pública por natureza:
// só lê o que o perfil já mostra a qualquer um.

export interface Recente {
  musica: string;
  artista: string;
  capa: string | null;
  url: string | null;
  tocando: boolean;
}

export function urlRecentes(usuario: string, chave: string): string {
  const u = new URL('https://ws.audioscrobbler.com/2.0/');
  u.search = new URLSearchParams({ method: 'user.getrecenttracks', user: usuario, api_key: chave, format: 'json', limit: '1' }).toString();
  return u.toString();
}

const https = (v: unknown): string | null => {
  if (typeof v !== 'string' || v === '') return null;
  try {
    return new URL(v).protocol === 'https:' ? v : null;
  } catch {
    return null;
  }
};

/** Lê a resposta da API; null se o formato for inesperado (erro da API, lista vazia, campos faltando). */
export function lerRecente(json: unknown): Recente | null {
  const rt = (json as { recenttracks?: { track?: unknown } } | null)?.recenttracks;
  const lista = Array.isArray(rt?.track) ? rt.track : rt?.track ? [rt.track] : [];
  const f = lista[0] as Record<string, unknown> | undefined;
  if (!f || typeof f !== 'object') return null;
  const musica = typeof f.name === 'string' ? f.name.trim() : '';
  const artistaCru = f.artist as { '#text'?: unknown } | undefined;
  const artista = typeof artistaCru?.['#text'] === 'string' ? artistaCru['#text'].trim() : '';
  if (!musica || !artista) return null;
  const imagens = Array.isArray(f.image) ? (f.image as { size?: string; '#text'?: unknown }[]) : [];
  const capa = https((imagens.find((i) => i.size === 'large') ?? imagens.at(-1))?.['#text']);
  const tocando = (f['@attr'] as { nowplaying?: string } | undefined)?.nowplaying === 'true';
  return { musica, artista, capa, url: https(f.url), tocando };
}
