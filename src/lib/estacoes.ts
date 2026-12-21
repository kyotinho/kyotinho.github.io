// Decorações sazonais. O site é estático, então a época é decidida no navegador,
// pela data de quem visita. A função vai inteira (via toString) para o script
// inline do <head>: nada de imports nem variáveis de fora dela.
export type Estacao = 'natal' | 'anonovo' | 'pascoa' | 'abril' | 'halloween';

export function estacaoDe(d: Date, forcar?: string | null): Estacao | null {
  if (forcar === 'nenhuma') return null;
  if (forcar === 'natal' || forcar === 'anonovo' || forcar === 'pascoa' || forcar === 'abril' || forcar === 'halloween') return forcar;
  const mes = d.getMonth() + 1;
  const dia = d.getDate();
  // Natal: dezembro inteiro. Ano-Novo: 1º a 6 de janeiro (até o Dia de Reis).
  if (mes === 12) return 'natal';
  if (mes === 1 && dia <= 6) return 'anonovo';
  // 1º de abril: só no dia (vence a Páscoa quando cai dentro da janela dela, ex.: 2029).
  if (mes === 4 && dia === 1) return 'abril';
  // Halloween: outubro inteiro.
  if (mes === 10) return 'halloween';
  // Páscoa (gregoriana, algoritmo de Meeus/Jones/Butcher): do Domingo de Ramos
  // (Páscoa − 7) até a segunda-feira depois (Páscoa + 1).
  const ano = d.getFullYear();
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mesP = Math.floor((h + l - 7 * m + 114) / 31);
  const diaP = ((h + l - 7 * m + 114) % 31) + 1;
  const dias = (Date.UTC(ano, mes - 1, dia) - Date.UTC(ano, mesP - 1, diaP)) / 864e5;
  if (dias >= -7 && dias <= 1) return 'pascoa';
  return null;
}
