// Decorações sazonais. O site é estático, então a época é decidida no navegador,
// pela data de quem visita. A função vai inteira (via toString) para o script
// inline do <head>: nada de imports nem variáveis de fora dela.
export type Estacao = 'natal' | 'anonovo';

export function estacaoDe(d: Date, forcar?: string | null): Estacao | null {
  if (forcar === 'nenhuma') return null;
  if (forcar === 'natal' || forcar === 'anonovo') return forcar;
  const mes = d.getMonth() + 1;
  const dia = d.getDate();
  // Natal: dezembro inteiro. Ano-Novo: 1º a 6 de janeiro (até o Dia de Reis).
  if (mes === 12) return 'natal';
  if (mes === 1 && dia <= 6) return 'anonovo';
  return null;
}
