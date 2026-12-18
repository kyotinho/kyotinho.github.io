// Indicadores do Banco Central do Brasil (SGS), buscados na hora do build.
// API pública e sem chave: https://dadosabertos.bcb.gov.br/
// Se a API falhar, a página usa as manchetes do próprio blog no lugar.

export interface Serie {
  codigo: number;
  rotulo: string;
  tipo: 'taxa' | 'cambio';
  sufixo: string;
  /** Unidade, para traduzir: "aa" = % ao ano, "pct" = %, "" = sem unidade (câmbio). */
  unidade: 'aa' | 'pct' | '';
  casas: number;
}

export interface Indicador {
  rotulo: string;
  valor: number;
  texto: string;
  data: Date;
  direcao: 'sobe' | 'desce' | 'igual';
  /** Variação contra a observação anterior: "%" para câmbio, "p.p." para taxas. Null se não houver. */
  textoVariacao: string | null;
  /** Valor absoluto da variação (já arredondado) e dados para formatar em outros idiomas. */
  variacao: number | null;
  tipo: Serie['tipo'];
  unidade: Serie['unidade'];
  casas: number;
}

export interface Indicadores {
  itens: Indicador[];
  data: Date;
  dataTexto: string;
}

export const SERIES: Serie[] = [
  { codigo: 432, rotulo: 'SELIC', tipo: 'taxa', sufixo: '% a.a.', unidade: 'aa', casas: 2 },
  { codigo: 4389, rotulo: 'CDI', tipo: 'taxa', sufixo: '% a.a.', unidade: 'aa', casas: 2 },
  { codigo: 13522, rotulo: 'IPCA 12M', tipo: 'taxa', sufixo: '%', unidade: 'pct', casas: 2 },
  { codigo: 1, rotulo: 'USD/BRL', tipo: 'cambio', sufixo: '', unidade: '', casas: 4 },
  { codigo: 21619, rotulo: 'EUR/BRL', tipo: 'cambio', sufixo: '', unidade: '', casas: 4 },
];

const numero = (v: number, casas: number) =>
  v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

function lerData(s: unknown): Date | null {
  if (typeof s !== 'string') return null;
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);
  if (!m) return null;
  return new Date(Date.UTC(Number(m[3]), Number(m[2]) - 1, Number(m[1])));
}

function lerObs(o: unknown): { data: Date; valor: number } | null {
  if (!o || typeof o !== 'object') return null;
  const { data, valor } = o as { data?: unknown; valor?: unknown };
  const d = lerData(data);
  const v = typeof valor === 'string' && valor.trim() !== '' ? Number(valor) : NaN;
  return d && Number.isFinite(v) ? { data: d, valor: v } : null;
}

/**
 * Converte a resposta da API (lista de {data, valor}) num indicador. Null se o formato for inesperado.
 * Ignora datas depois de `hoje`: a meta Selic (série 432), por exemplo, vem publicada até o próximo Copom.
 */
export function parseSerie(json: unknown, serie: Serie, hoje: Date = new Date()): Indicador | null {
  if (!Array.isArray(json) || json.length === 0) return null;
  const obs = json.map(lerObs);
  if (obs.some((o) => o === null)) return null;
  const limite = Date.UTC(hoje.getUTCFullYear(), hoje.getUTCMonth(), hoje.getUTCDate());
  const lista = (obs as { data: Date; valor: number }[])
    .filter((o) => o.data.valueOf() <= limite)
    .sort((a, b) => a.data.valueOf() - b.data.valueOf());
  if (lista.length === 0) return null;
  const atual = lista[lista.length - 1];
  const anterior = lista.length > 1 ? lista[lista.length - 2] : null;

  let direcao: Indicador['direcao'] = 'igual';
  let textoVariacao: string | null = null;
  let variacao: number | null = null;
  if (anterior) {
    const delta =
      serie.tipo === 'cambio' ? ((atual.valor - anterior.valor) / anterior.valor) * 100 : atual.valor - anterior.valor;
    const arredondado = Number(delta.toFixed(2));
    if (arredondado !== 0) {
      direcao = arredondado > 0 ? 'sobe' : 'desce';
      variacao = Math.abs(arredondado);
      textoVariacao = numero(Math.abs(arredondado), 2) + (serie.tipo === 'cambio' ? '%' : ' p.p.');
    }
  }

  return {
    rotulo: serie.rotulo,
    valor: atual.valor,
    texto: numero(atual.valor, serie.casas) + serie.sufixo,
    data: atual.data,
    direcao,
    textoVariacao,
    variacao,
    tipo: serie.tipo,
    unidade: serie.unidade,
    casas: serie.casas,
  };
}

/** "dd/mm/aaaa" no fuso de Brasília. */
function dataBr(d: Date): string {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo' }).format(d);
}

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function buscar(serie: Serie, f: typeof fetch, agora: Date, esperaMs: number): Promise<Indicador | null> {
  // Janela de 120 dias terminando hoje (cobre séries diárias e mensais).
  const inicio = new Date(agora.valueOf() - 120 * 86_400_000);
  // BCB_API permite apontar para um servidor local em testes.
  const base = process.env.BCB_API || 'https://api.bcb.gov.br';
  const url =
    `${base}/dados/serie/bcdata.sgs.${serie.codigo}/dados?formato=json` +
    `&dataInicial=${dataBr(inicio)}&dataFinal=${dataBr(agora)}`;
  const hoje = new Date(dataBr(agora).split('/').reverse().join('-') + 'T00:00:00Z');

  // A API às vezes recusa ou demora; tenta de novo uma vez antes de desistir.
  let motivo = '';
  for (let tentativa = 1; tentativa <= 2; tentativa++) {
    try {
      const r = await f(url, { signal: AbortSignal.timeout(10_000), headers: { accept: 'application/json' } });
      if (r.ok) {
        const ind = parseSerie(await r.json(), serie, hoje);
        if (ind) return ind;
        motivo = 'resposta em formato inesperado';
      } else {
        motivo = `HTTP ${r.status}`;
      }
    } catch (e) {
      motivo = e instanceof Error ? e.message : String(e);
    }
    if (tentativa === 1) await espera(esperaMs);
  }
  console.warn(`[bcb] série ${serie.codigo} (${serie.rotulo}) ficou de fora: ${motivo}`);
  return null;
}

/** Busca todas as séries. Devolve null se nenhuma responder. */
export async function getIndicadores(
  f: typeof fetch = fetch,
  agora: Date = new Date(),
  { esperaMs = 1500 }: { esperaMs?: number } = {},
): Promise<Indicadores | null> {
  // Uma série por vez, para não sobrecarregar a API.
  const itens: Indicador[] = [];
  for (const serie of SERIES) {
    const ind = await buscar(serie, f, agora, esperaMs);
    if (ind) itens.push(ind);
  }
  if (itens.length === 0) return null;
  const data = new Date(Math.max(...itens.map((i) => i.data.valueOf())));
  const dataTexto = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(data);
  return { itens, data, dataTexto };
}

let emCache: Promise<Indicadores | null> | null = null;
/** Uma consulta por build, compartilhada entre as páginas de todos os idiomas. */
export function getIndicadoresDoBuild(): Promise<Indicadores | null> {
  emCache ??= getIndicadores();
  return emCache;
}
