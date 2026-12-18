// Repositórios públicos do GitHub, buscados na hora do build para o bloco "projetos/" da página inicial.
// No GitHub Actions o build recebe GITHUB_TOKEN (limite maior da API); sem token também funciona.
// Se a API falhar, o bloco mostra só o link para a página de repositórios.

export interface Repo {
  nome: string;
  url: string;
  descricao: string | null;
  linguagem: string | null;
  estrelas: number;
  atualizado: Date;
}

export const USUARIO = 'kyotinho';
export const PAGINA_REPOS = `https://github.com/${USUARIO}?tab=repositories`;

function lerRepo(o: unknown): (Repo & { fork: boolean; arquivado: boolean }) | null {
  if (!o || typeof o !== 'object') return null;
  const r = o as Record<string, unknown>;
  if (typeof r.name !== 'string' || typeof r.html_url !== 'string' || typeof r.pushed_at !== 'string') return null;
  const atualizado = new Date(r.pushed_at);
  if (Number.isNaN(atualizado.valueOf())) return null;
  const descricao = typeof r.description === 'string' && r.description.trim() !== '' ? r.description.trim() : null;
  return {
    nome: r.name,
    url: r.html_url,
    descricao,
    linguagem: typeof r.language === 'string' ? r.language : null,
    estrelas: typeof r.stargazers_count === 'number' ? r.stargazers_count : 0,
    atualizado,
    fork: r.fork === true,
    arquivado: r.archived === true,
  };
}

/**
 * Converte a resposta de /users/:usuario/repos na lista do bloco: sem forks, sem arquivados
 * e sem o repositório do README de perfil; mais recentes primeiro. Null se o formato for inesperado.
 */
export function parseRepos(json: unknown, { usuario = USUARIO, limite = 5 } = {}): Repo[] | null {
  if (!Array.isArray(json)) return null;
  const lidos = json.map(lerRepo);
  if (lidos.some((r) => r === null)) return null;
  return (lidos as NonNullable<ReturnType<typeof lerRepo>>[])
    .filter((r) => !r.fork && !r.arquivado && r.nome.toLowerCase() !== usuario.toLowerCase())
    .sort((a, b) => b.atualizado.valueOf() - a.atualizado.valueOf())
    .slice(0, limite)
    .map(({ fork: _f, arquivado: _a, ...repo }) => repo);
}

/** Busca os repositórios. Devolve lista vazia se a API falhar. */
export async function getRepos(f: typeof fetch = fetch): Promise<Repo[]> {
  // GITHUB_API permite apontar para um servidor local em testes.
  const base = process.env.GITHUB_API || 'https://api.github.com';
  const headers: Record<string, string> = {
    accept: 'application/vnd.github+json',
    'user-agent': `${USUARIO}.github.io`,
  };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  let motivo = '';
  try {
    const r = await f(`${base}/users/${USUARIO}/repos?per_page=100&sort=pushed`, {
      signal: AbortSignal.timeout(10_000),
      headers,
    });
    if (r.ok) {
      const lista = parseRepos(await r.json());
      if (lista) return lista;
      motivo = 'resposta em formato inesperado';
    } else {
      motivo = `HTTP ${r.status}`;
    }
  } catch (e) {
    motivo = e instanceof Error ? e.message : String(e);
  }
  console.warn(`[github] repositórios ficaram de fora: ${motivo}`);
  return [];
}

let doBuild: Promise<Repo[]> | undefined;

/** Uma busca por build, compartilhada pelas páginas de todos os idiomas. */
export function getReposDoBuild(): Promise<Repo[]> {
  doBuild ??= getRepos();
  return doBuild;
}
