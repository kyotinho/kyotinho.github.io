import { getCollection, type CollectionEntry } from 'astro:content';
import { ASSUNTOS } from '../config';

export type Nota = CollectionEntry<'notas'>;

// Com SHOW_DRAFTS=1 os rascunhos entram (útil para testar o post-modelo).
const mostrarRascunhos = process.env.SHOW_DRAFTS === '1';

/** Notas publicadas, da mais nova para a mais antiga. */
export async function getNotas(): Promise<Nota[]> {
  const todas = await getCollection('notas', ({ data }) => mostrarRascunhos || !data.draft);
  return todas.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Notas em destaque na página inicial: as marcadas com `destaque: true` primeiro, depois as mais novas. */
export function ordenarDestaque(notas: Nota[]): Nota[] {
  return [...notas.filter((n) => n.data.destaque), ...notas.filter((n) => !n.data.destaque)];
}

export function slugAssunto(nome: string): string {
  return ASSUNTOS.find((a) => a.nome === nome)?.slug ?? slugify(nome);
}

export function slugify(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Minutos de leitura a partir do texto-fonte (200 palavras/min). */
export function minutosLeitura(corpo: string | undefined): number {
  const palavras = (corpo ?? '').replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palavras / 200));
}
