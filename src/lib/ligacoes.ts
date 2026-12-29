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

/** Da mais antiga para a mais nova. No mesmo dia, segue o antes e o depois; sem ligação, o nome. */
export function ordemDeLeitura<T extends NotaLigada & { data: { date: Date } }>(notas: T[]): T[] {
  const dia = (n: T) => n.data.date.valueOf();
  const vemAntes = (a: T, b: T) => b.data.antes.includes(a.id) || a.data.depois.includes(b.id);
  const ordem: T[] = [];
  let faltam = [...notas].sort((a, b) => dia(a) - dia(b) || a.id.localeCompare(b.id));
  while (faltam.length > 0) {
    const doDia = faltam.filter((n) => dia(n) === dia(faltam[0]));
    // Se as notas se apontam em círculo, nenhuma está livre e vale o nome.
    const livre = doDia.find((n) => !doDia.some((m) => m !== n && vemAntes(m, n))) ?? doDia[0];
    ordem.push(livre);
    faltam = faltam.filter((n) => n !== livre);
  }
  return ordem;
}
