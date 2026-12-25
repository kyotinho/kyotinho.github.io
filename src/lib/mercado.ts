// Mercados da faixa e da página /mercado/, buscados na hora do build, sem chave:
//   Banco Central (SGS), FRED (St. Louis Fed) e Binance (dados públicos).
// Só entram séries que as fontes deixam exibir citando a origem. S&P 500 e Nasdaq
// no FRED exigem autorização do dono do índice, por isso não estão aqui.
// Cada ativo é independente: se uma fonte falhar, ele some e o resto continua.
import { getIndicadores } from './bcb.ts';

/** ["aaaa-mm-dd", valor] */
export type Ponto = [string, number];

export interface Ativo {
  id: string;
  grupo: 'brasil' | 'mundo' | 'cripto';
  /** Rótulo curto da faixa (alguns são traduzidos em t.mercado.curtos). */
  rotulo: string;
  origem: 'bcb' | 'fred' | 'binance';
  /** Código na origem; no Banco Central, o rótulo da série em bcb.ts. */
  codigo: string;
  prefixo: string;
  unidade: 'aa' | 'pct' | '';
  casas: number;
  variacao: 'pct' | 'pp';
  mensal: boolean;
  fonte: string;
  link: string;
}

export interface Mudancas {
  dia: number | null;
  mes: number | null;
  ano: number | null;
}

export interface Cotacao extends Ativo, Mudancas {
  valor: number;
  data: string;
  serie: Ponto[];
}

const bcb = (id: string, rotulo: string, serie: number, extra: Partial<Ativo> = {}): Ativo => ({
  id, rotulo, grupo: 'brasil', origem: 'bcb', codigo: rotulo, prefixo: '', unidade: 'aa', casas: 2, variacao: 'pp', mensal: false,
  fonte: 'BCB', link: `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${serie}/dados/ultimos/10?formato=json`, ...extra,
});
const fred = (id: string, rotulo: string, codigo: string, fonte: string, extra: Partial<Ativo> = {}): Ativo => ({
  id, rotulo, grupo: 'mundo', origem: 'fred', codigo, prefixo: 'US$ ', unidade: '', casas: 2, variacao: 'pct', mensal: false,
  fonte: `${fonte} via FRED`, link: `https://fred.stlouisfed.org/series/${codigo}`, ...extra,
});
const binance = (id: string, rotulo: string, par: string, casas: number): Ativo => ({
  id, rotulo, grupo: 'cripto', origem: 'binance', codigo: par + 'USDT', prefixo: 'US$ ', unidade: '', casas, variacao: 'pct', mensal: false,
  fonte: 'Binance', link: `https://www.binance.com/en/trade/${par}_USDT`,
});

export const ATIVOS: Ativo[] = [
  binance('btc', 'BTC', 'BTC', 0),
  binance('eth', 'ETH', 'ETH', 2),
  // PAXG: token lastreado em 1 onça de ouro; acompanha o preço do metal e negocia 24 h.
  binance('ouro', 'OURO', 'PAXG', 2),
  fred('brent', 'BRENT', 'DCOILBRENTEU', 'EIA'),
  fred('minerio', 'MINÉRIO', 'PIORECRUSDM', 'IMF', { mensal: true }),
  fred('treasury', 'US 10Y', 'DGS10', 'Federal Reserve', { prefixo: '', unidade: 'aa', variacao: 'pp' }),
  fred('vix', 'VIX', 'VIXCLS', 'Cboe', { prefixo: '' }),
  bcb('selic', 'SELIC', 432),
  bcb('cdi', 'CDI', 4389),
  bcb('ipca', 'IPCA 12M', 13522, { unidade: 'pct', mensal: true }),
  bcb('dolar', 'USD/BRL', 1, { unidade: '', casas: 4, variacao: 'pct' }),
  bcb('euro', 'EUR/BRL', 21619, { unidade: '', casas: 4, variacao: 'pct' }),
];

export function lerFred(csv: string): Ponto[] | null {
  if (!csv.startsWith('observation_date,')) return null;
  const pontos: Ponto[] = [];
  for (const linha of csv.trim().split(/\r?\n/).slice(1)) {
    const [d, v] = linha.split(',');
    const n = v ? Number(v) : NaN;
    if (/^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(n)) pontos.push([d, n]);
  }
  return pontos.length ? pontos : null;
}

export function lerKlines(json: unknown): Ponto[] | null {
  if (!Array.isArray(json) || json.length === 0) return null;
  const pontos = json.map((v): Ponto => [new Date(Number(v?.[0]) || 0).toISOString().slice(0, 10), Number(v?.[4])]);
  return pontos.every((p) => p[0] > '2000' && Number.isFinite(p[1]) && p[1] > 0) ? pontos : null;
}

/** Contra a observação anterior, o fim do mês anterior e o fim do ano anterior. */
export function mudancas(serie: Ponto[], { variacao, mensal }: Pick<Ativo, 'variacao' | 'mensal'>): Mudancas {
  const [data, valor] = serie[serie.length - 1];
  const contra = (base: Ponto | undefined) => {
    if (!base || (variacao === 'pct' && base[1] === 0)) return null;
    const d = variacao === 'pct' ? (valor / base[1] - 1) * 100 : valor - base[1];
    return Number(d.toFixed(2)) || 0;
  };
  const antesDe = (limite: string) => serie.filter((p) => p[0] < limite).at(-1);
  return {
    dia: mensal ? null : contra(serie.at(-2)),
    mes: contra(antesDe(data.slice(0, 7) + '-01')),
    ano: contra(antesDe(data.slice(0, 4) + '-01-01')),
  };
}

const tempo = (d: string) => Date.parse(d + 'T00:00:00Z');

/** Os últimos `dias` da série, contados a partir da última observação. */
export function recorte(serie: Ponto[], dias: number): Ponto[] {
  const inicio = tempo(serie[serie.length - 1][0]) - dias * 86_400_000;
  return serie.filter((p) => tempo(p[0]) >= inicio);
}

/** Posição de cada ponto no desenho: x pela data, y pelo valor, com `folga` em cima e embaixo. */
export function posicoes(serie: Ponto[], largura: number, altura: number, folga = 4): [number, number][] {
  const t0 = tempo(serie[0][0]);
  const dt = tempo(serie[serie.length - 1][0]) - t0 || 1;
  const v = serie.map((p) => p[1]);
  const min = Math.min(...v);
  const dv = Math.max(...v) - min;
  const util = altura - 2 * folga;
  const c = (n: number) => Math.round(n * 10) / 10;
  return serie.map(([d, x]) => [c(((tempo(d) - t0) / dt) * largura), c(dv ? folga + util * (1 - (x - min) / dv) : altura / 2)]);
}

export const caminho = (serie: Ponto[], largura: number, altura: number, folga = 4): string =>
  'M' + posicoes(serie, largura, altura, folga).map((p) => p.join(' ')).join('L');

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function buscar(a: Ativo, f: typeof fetch, agora: Date, esperaMs: number): Promise<Ponto[] | null> {
  const inicio = new Date(agora.valueOf() - 400 * 86_400_000).toISOString().slice(0, 10);
  const url =
    a.origem === 'fred'
      ? `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${a.codigo}&cosd=${inicio}`
      : `https://data-api.binance.vision/api/v3/klines?symbol=${a.codigo}&interval=1d&limit=400`;
  let motivo = '';
  for (let tentativa = 1; tentativa <= 2; tentativa++) {
    try {
      const r = await f(url, { signal: AbortSignal.timeout(10_000) });
      if (r.ok) {
        const serie = a.origem === 'fred' ? lerFred(await r.text()) : lerKlines(await r.json());
        if (serie) return serie;
        motivo = 'resposta em formato inesperado';
      } else motivo = `HTTP ${r.status}`;
    } catch (e) {
      motivo = e instanceof Error ? e.message : String(e);
    }
    if (tentativa === 1) await espera(esperaMs);
  }
  console.warn(`[mercado] ${a.id} ficou de fora: ${motivo}`);
  return null;
}

export async function getMercado(
  f: typeof fetch = fetch,
  agora: Date = new Date(),
  { esperaMs = 1500 }: { esperaMs?: number } = {},
): Promise<Cotacao[]> {
  // As fontes em paralelo; dentro de cada uma, um pedido por vez.
  const series = new Map<string, Ponto[]>();
  const daFonte = async (origem: Ativo['origem']) => {
    for (const a of ATIVOS.filter((x) => x.origem === origem)) {
      const s = await buscar(a, f, agora, esperaMs);
      if (s) series.set(a.id, s);
    }
  };
  const doBcb = async () => {
    const itens = (await getIndicadores(f, agora, { esperaMs }))?.itens ?? [];
    for (const a of ATIVOS.filter((x) => x.origem === 'bcb')) {
      const i = itens.find((x) => x.rotulo === a.codigo);
      if (i) series.set(a.id, i.serie);
    }
  };
  await Promise.all([daFonte('fred'), daFonte('binance'), doBcb()]);
  return ATIVOS.flatMap((a) => {
    const serie = series.get(a.id);
    if (!serie) return [];
    const [data, valor] = serie[serie.length - 1];
    return [{ ...a, ...mudancas(serie, a), valor, data, serie }];
  });
}

let emCache: Promise<Cotacao[]> | null = null;
/** Uma consulta por build, compartilhada entre as páginas de todos os idiomas. */
export const getMercadoDoBuild = (): Promise<Cotacao[]> => (emCache ??= getMercado());
