// Trenó do Papai Noel em pixel art: usado no topo da inicial (Neve.astro) e no céu (cenas/natal.ts).

// Trenó com o Papai Noel puxado por duas renas (a da frente com nariz vermelho).
// Cada peça é uma grade de caracteres; `juntar` alinha pela base e cola lado a lado.
const treno = [
  '.........RRRR.............',
  '........RRRRRW............',
  '.......WWWWWW.............',
  '..NN....SSSES.............',
  '.NNNN..WWSSSSW............',
  '.NNNN..WWWWWWW........Y...',
  '.NNNNG.RRWWWWRS......YY...',
  'RRRRRRRRRRRRRRRRRRRRRRY...',
  'RYYRRRRRRRRRRRRRRRRRRRR...',
  'RRRRRRRRRRRRRRRRRRRRRR....',
  '.RRRRRRRRRRRRRRRRRRRRR....',
  '..RRRRRRRRRRRRRRRRRRR.....',
  '...K.......K......K.......',
  '...K.......K......K....K..',
  '.KKKKKKKKKKKKKKKKKKKKKKK..',
];
const cabeca = (nariz: string) => [
  '...........A..A...',
  '...........AA.A...',
  '............AAA...',
  '............bBB...',
  '...........BBBEB..',
  `...........BBBBB${nariz}.`,
  '..........BBBB....',
  '.W.......BBBB.....',
  '.WBBBBBBBBBBB.....',
  '..BBBBBBBBBBB.....',
  '..RRYRRRRRYRB.....',
  '..BBBBBBBBBB......',
];
const pernasA = ['..BB.BB..BB.BB....', '..B..B....B..B....', '..K..K....K..K....'];
const pernasB = ['..BBB......BBB....', '.B...B....B...B...', 'K.....K..K.....K..'];

const juntar = (partes: string[][], vao: number, redeaLinha: number) => {
  const alt = Math.max(...partes.map((p) => p.length));
  const linhas = Array.from({ length: alt }, () => '');
  partes.forEach((p, i) => {
    const larg = Math.max(...p.map((l) => l.length));
    const topo = alt - p.length;
    for (let y = 0; y < alt; y++) {
      const l = (y >= topo ? p[y - topo] : '').padEnd(larg, '.');
      const entre = i < partes.length - 1 ? (y === redeaLinha ? 'L' : '.').repeat(vao) : '';
      linhas[y] += l + entre;
    }
  });
  return linhas;
};
const quadro = (pernas: string[]) =>
  juntar([treno, [...cabeca('b'), ...pernas], [...cabeca('O'), ...pernas]], 3, 10);
export const PALETA_TRENO: Record<string, string> = {
  R: '#d8322f', W: '#f6f1e7', S: '#f2c29b', E: '#1c1a17', K: '#3a2f25', Y: '#f2c94c', N: '#8a5a33', G: '#3f9c5a',
  B: '#9a6a3f', b: '#7a5030', A: '#d9b48a', L: '#5a3f2a', O: '#ff3b30',
};

export const TRENO_A = quadro(pernasA);
export const TRENO_B = quadro(pernasB);
