// Modo Natal: regras de data. Tudo em hora local de quem visita.
// Temporada: 1º de dezembro 00:00 até 6 de janeiro 23:59:59.

export type Falta = { dias: number; horas: number; minutos: number; segundos: number };

export function emTemporada(d: Date): boolean {
  const m = d.getMonth();
  return m === 11 || (m === 0 && d.getDate() <= 6);
}

/** Ano do dezembro da temporada: 3/jan/2027 pertence à temporada 2026. */
export function anoDaTemporada(d: Date): number {
  return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear();
}

/** Liga sozinho na temporada; uma escolha salva ("2026:off") vale só para aquela temporada. */
export function natalLigado(d: Date, salvo: string | null): boolean {
  if (!emTemporada(d)) return false;
  const m = /^(\d{4}):(on|off)$/.exec(salvo ?? '');
  if (m && Number(m[1]) === anoDaTemporada(d)) return m[2] === 'on';
  return true;
}

export function valorSalvo(d: Date, ligado: boolean): string {
  return `${anoDaTemporada(d)}:${ligado ? 'on' : 'off'}`;
}

/** Tempo até 25/dez 00:00 local; null do dia 25 em diante. */
export function faltaParaNatal(d: Date): Falta | null {
  if (d.getMonth() !== 11 || d.getDate() >= 25) return null;
  const alvo = new Date(d.getFullYear(), 11, 25);
  let s = Math.floor((alvo.getTime() - d.getTime()) / 1000);
  const dias = Math.floor(s / 86400);
  s -= dias * 86400;
  const horas = Math.floor(s / 3600);
  s -= horas * 3600;
  const minutos = Math.floor(s / 60);
  return { dias, horas, minutos, segundos: s - minutos * 60 };
}

const dois = (n: number) => String(n).padStart(2, '0');

export function formatarTempo(f: Falta, dia: string): string {
  return `${dois(f.dias)}${dia} ${dois(f.horas)}:${dois(f.minutos)}:${dois(f.segundos)}`;
}
