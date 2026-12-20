// Caça aos ovos da Páscoa: lógica pura (sorteio, progresso, esconderijos).
// O componente pascoa/Ovos.astro liga isso ao DOM e ao sessionStorage.
export type TipoPagina = 'inicio' | 'timeline' | 'certificados' | 'acompanhar' | 'sobre' | 'secao' | 'nota' | 'assunto' | 'tag';
export type Canto = 'se' | 'sd' | 'ie' | 'id'; // superior/inferior + esquerdo/direito
export type Esconderijo = { id: string; pagina: TipoPagina | 'todas'; seletores: string[]; canto: Canto };
export type Caca = { ovos: string[]; achados: string[] };

export const TOTAL_OVOS = 5;

// Seletores em ordem de preferência: se o primeiro não existe na página (faixa
// sem dados, nota sem tags), o ovo vai para o próximo, nunca some.
export const ESCONDERIJOS: Esconderijo[] = [
  { id: 'titulo', pagina: 'inicio', seletores: ['.hero .manchete'], canto: 'sd' },
  { id: 'foto', pagina: 'inicio', seletores: ['[data-eu-foto]'], canto: 'ie' },
  { id: 'faixa', pagina: 'inicio', seletores: ['.faixa', '.hero'], canto: 'id' },
  { id: 'bento', pagina: 'inicio', seletores: ['.bento .assuntos', '.bento'], canto: 'sd' },
  { id: 'rodape', pagina: 'todas', seletores: ['.rodape .rodape-linha'], canto: 'id' },
  { id: 'timeline', pagina: 'timeline', seletores: ['.pagina .cabeca'], canto: 'sd' },
  { id: 'certificados', pagina: 'certificados', seletores: ['.pagina .cabeca'], canto: 'ie' },
  { id: 'acompanhar', pagina: 'acompanhar', seletores: ['.feed', '.pagina .cabeca'], canto: 'sd' },
  { id: 'prompt', pagina: 'inicio', seletores: ['.hero .prompt'], canto: 'se' },
  { id: 'sobre', pagina: 'sobre', seletores: ['.pagina .cabeca'], canto: 'id' },
  { id: 'secao', pagina: 'secao', seletores: ['.pagina .cabeca'], canto: 'se' },
  { id: 'nota', pagina: 'nota', seletores: ['.pe', '.corpo'], canto: 'id' },
  { id: 'assunto', pagina: 'assunto', seletores: ['.pagina .cabeca'], canto: 'sd' },
  { id: 'tag', pagina: 'tag', seletores: ['.pagina .cabeca'], canto: 'ie' },
];

const TODOS = ESCONDERIJOS.map((e) => e.id);

// Esconderijos que existem neste build: páginas de nota e de tag só existem
// com notas publicadas (e com tags nelas).
export function disponiveis(site: { notas: boolean; tags: boolean }): string[] {
  return TODOS.filter((id) => (id !== 'nota' || site.notas) && (id !== 'tag' || site.tags));
}

export function tipoDePagina(caminho: string): TipoPagina | null {
  const c = caminho.replace(/^\/(en|es|fr|de|it|zh)(?=\/)/, '');
  if (c === '/' || c === '') return 'inicio';
  const m = c.match(/^\/(timeline|certificados|acompanhar|sobre|notas|assuntos|tags)\/(?:([^/]+)\/)?$/);
  if (!m) return null;
  const [, sec, sub] = m;
  if (sec === 'notas') return sub ? 'nota' : null;
  if (sec === 'assuntos') return sub ? 'assunto' : null;
  if (sec === 'tags') return sub ? 'tag' : null;
  if (sec === 'sobre') return sub ? 'secao' : 'sobre';
  return sub ? null : (sec as TipoPagina);
}

export function sortear(aleatorio: () => number, possiveis: string[] = TODOS): Caca {
  const ids = [...possiveis];
  for (let i = 0; i < TOTAL_OVOS; i++) {
    const j = i + Math.min(ids.length - i - 1, Math.floor(aleatorio() * (ids.length - i)));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return { ovos: ids.slice(0, TOTAL_OVOS), achados: [] };
}

export function lerCaca(json: string | null, aleatorio: () => number, possiveis: string[] = TODOS): Caca {
  try {
    const c = JSON.parse(json ?? '');
    const ovos = c?.ovos, achados = c?.achados;
    if (
      Array.isArray(ovos) && Array.isArray(achados) &&
      ovos.length === TOTAL_OVOS && new Set(ovos).size === TOTAL_OVOS && ovos.every((id) => possiveis.includes(id)) &&
      new Set(achados).size === achados.length && achados.every((id) => ovos.includes(id))
    )
      return { ovos: [...ovos], achados: [...achados] };
  } catch {}
  return sortear(aleatorio, possiveis);
}

export function achar(c: Caca, id: string): Caca {
  if (!c.ovos.includes(id) || c.achados.includes(id)) return c;
  return { ovos: c.ovos, achados: [...c.achados, id] };
}

export function completa(c: Caca): boolean {
  return c.ovos.every((id) => c.achados.includes(id));
}

export function daPagina(c: Caca, tipo: TipoPagina | null): Esconderijo[] {
  if (!tipo) return [];
  return ESCONDERIJOS.filter(
    (e) => c.ovos.includes(e.id) && !c.achados.includes(e.id) && (e.pagina === tipo || e.pagina === 'todas'),
  );
}

export function esconderijoNaPagina(e: Esconderijo, existe: (seletor: string) => boolean): string | null {
  return e.seletores.find(existe) ?? null;
}

// Ovo em pixel art (7×9): c contorno, b base, p bolinhas, l listra.
export const OVO_LINHAS = [
  '..ccc..',
  '.cbbbc.',
  'cbpbpbc',
  'cbbbbbc',
  'clllllc',
  'cbbbbbc',
  'cbpbpbc',
  '.cbbbc.',
  '..ccc..',
];

export const PALETAS_OVO: Record<string, string>[] = [
  { c: '#5a2d4a', b: '#f4a6c8', p: '#fff4fa', l: '#8e4bd1' },
  { c: '#24476b', b: '#8fd0ff', p: '#ffffff', l: '#f6d743' },
  { c: '#2f5a2a', b: '#a6e39a', p: '#fffbe0', l: '#f08a5d' },
  { c: '#6b4a12', b: '#ffd36b', p: '#fff7dc', l: '#e0507a' },
  { c: '#43306b', b: '#c9b3ff', p: '#ffffff', l: '#55c2a8' },
];
