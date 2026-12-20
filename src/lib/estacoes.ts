// Decorações sazonais. O site é estático, então a época é decidida no navegador,
// pela data de quem visita. A função vai inteira (via toString) para o script
// inline do <head>: nada de imports nem variáveis de fora dela.
export type Estacao = 'natal';

export function estacaoDe(d: Date, forcar?: string | null): Estacao | null {
  if (forcar === 'nenhuma') return null;
  if (forcar === 'natal') return 'natal';
  const mes = d.getMonth() + 1;
  const dia = d.getDate();
  // Natal: 1º de dezembro até 6 de janeiro (Dia de Reis).
  if (mes === 12 || (mes === 1 && dia <= 6)) return 'natal';
  return null;
}
