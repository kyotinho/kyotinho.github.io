// Ligações entre notas: quem aponta para quem. Sem Astro aqui, para poder testar.

export interface NotaLigada {
  id: string;
  body?: string;
  data: { antes: string[]; depois: string[] };
}

const PARA_NOTA = /(?:\]\(|\]:\s*|href=["'])(?:https:\/\/kyotinho\.github\.io)?(?:\/[a-z]{2})?\/notas\/([^\s)"'/?#]+)/g;

/** Notas que o texto cita por link, na ordem e sem repetir. Link dentro de código não conta. */
export function linksDeNotas(corpo: string | undefined): string[] {
  const texto = (corpo ?? '').replace(/```[\s\S]*?```/g, ' ').replace(/`[^`\n]*`/g, ' ');
  return [...new Set([...texto.matchAll(PARA_NOTA)].map((m) => m[1]))];
}

/** Tudo o que a nota aponta: o antes, o depois e os links do texto. */
const aponta = (n: NotaLigada) => [...new Set([...n.data.antes, ...n.data.depois, ...linksDeNotas(n.body)])];

/** Notas que apontam para esta, menos as que ela já mostra no antes ou no depois. */
export function citadaEm<T extends NotaLigada>(notas: T[], id: string): T[] {
  const eu = notas.find((n) => n.id === id)?.data;
  const fora = [id, ...(eu?.antes ?? []), ...(eu?.depois ?? [])];
  return notas.filter((n) => !fora.includes(n.id) && aponta(n).includes(id));
}

/** Links para notas que não estão na lista: não existem ou ainda são rascunho. */
export function linksQuebrados(notas: NotaLigada[]): { de: string; para: string }[] {
  const existem = new Set(notas.map((n) => n.id));
  return notas.flatMap((n) => aponta(n).filter((para) => !existem.has(para)).map((para) => ({ de: n.id, para })));
}
