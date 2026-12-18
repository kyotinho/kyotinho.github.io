// Indicadores do Banco Central do Brasil (SGS), buscados na hora do build.
// API pública e sem chave: https://dadosabertos.bcb.gov.br/
// Se a API falhar, a página usa as manchetes do próprio blog no lugar.

export interface Serie {
  codigo: number;
  rotulo: string;
  tipo: 'taxa' | 'cambio';
  sufixo: string;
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
}

export interface Indicadores {
  itens: Indicador[];
  data: Date;
  dataTexto: string;
}

export const SERIES: Serie[] = [
  { codigo: 432, rotulo: 'SELIC', tipo: 'taxa', sufixo: '% a.a.', casas: 2 },
  { codigo: 4389, rotulo: 'CDI', tipo: 'taxa', sufixo: '% a.a.', casas: 2 },
  { codigo: 13522, rotulo: 'IPCA 12M', tipo: 'taxa', sufixo: '%', casas: 2 },
  { codigo: 1, rotulo: 'USD/BRL', tipo: 'cambio', sufixo: '', casas: 4 },
  { codigo: 21619, rotulo: 'EUR/BRL', tipo: 'cambio', sufixo: '', casas: 4 },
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

/** Converte a resposta da API (lista de {data, valor}) num indicador. Null se o formato for inesperado. */
export function parseSerie(json: unknown, serie: Serie): Indicador | null {
  if (!Array.isArray(json) || json.length === 0) return null;
  const obs = json.map(lerObs);
  if (obs.some((o) => o === null)) return null;
  const lista = (obs as { data: Date; valor: number }[]).sort((a, b) => a.data.valueOf() - b.data.valueOf());
  const atual = lista[lista.length - 1];
  const anterior = lista.length > 1 ? lista[lista.length - 2] : null;

  let direcao: Indicador['direcao'] = 'igual';
  let textoVariacao: string | null = null;
  if (anterior) {
    const delta =
      serie.tipo === 'cambio' ? ((atual.valor - anterior.valor) / anterior.valor) * 100 : atual.valor - anterior.valor;
    const arredondado = Number(delta.toFixed(2));
    if (arredondado !== 0) {
      direcao = arredondado > 0 ? 'sobe' : 'desce';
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
  };
}

async function buscar(serie: Serie, f: typeof fetch): Promise<Indicador | null> {
  // BCB_API permite apontar para um servidor local em testes.
  const base = process.env.BCB_API || 'https://api.bcb.gov.br';
  const url = `${base}/dados/serie/bcdata.sgs.${serie.codigo}/dados/ultimos/2?formato=json`;
  try {
    const r = await f(url, { signal: AbortSignal.timeout(8000), headers: { accept: 'application/json' } });
    if (!r.ok) return null;
    return parseSerie(await r.json(), serie);
  } catch {
    return null;
  }
}

/** Busca todas as séries. Devolve null se nenhuma responder. */
export async function getIndicadores(f: typeof fetch = fetch): Promise<Indicadores | null> {
  const resultados = await Promise.all(SERIES.map((s) => buscar(s, f)));
  const itens = resultados.filter((r): r is Indicador => r !== null);
  if (itens.length === 0) return null;
  const data = new Date(Math.max(...itens.map((i) => i.data.valueOf())));
  const dataTexto = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(data);
  return { itens, data, dataTexto };
}
