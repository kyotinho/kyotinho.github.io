// Halloween em pixel art: grades para svgPixel ('.' = vazio).

export const FANTASMA_A: string[] = [
  '....WWWW....',
  '..WWwwwwWW..',
  '.WwwwwwwwwW.',
  '.WwkkwwkkwW.',
  '.WwkkwwkkwW.',
  'WwwwwwwwwwwW',
  'WwwwwkkwwwwW',
  'WwwwwkkwwwwW',
  'WwwwwwwwwwwW',
  'WwwwwwwwwwwW',
  'WwWWwwWWwwWW',
  'WW..WW..WW..',
  'W....W....W.',
];

export const FANTASMA_B: string[] = [
  '....WWWW....',
  '..WWwwwwWW..',
  '.WwwwwwwwwW.',
  '.WwkkwwkkwW.',
  '.WwkkwwkkwW.',
  'WwwwwwwwwwwW',
  'WwwwwkkwwwwW',
  'WwwwwkkwwwwW',
  'WwwwwwwwwwwW',
  'WwwwwwwwwwwW',
  'WWwwWWwwWWwW',
  '..WW..WW..WW',
  '.W....W....W',
];

export const TUMULO: string[] = [
  '....SSSSS....',
  '..SSsssssSS..',
  '.SsssssssssS.',
  '.SsssssssssS.',
  '.SsssssssssS.',
  '.SttsststtsS.',
  '.StststststS.',
  '.SttsststtsS.',
  '.StstststssS.',
  '.SsssssssssS.',
  '.SsssssssssS.',
  '.SsssssssssS.',
  'eeeeeeeeeeeee',
];

export const ABOBORA: string[] = [
  '......gg.....',
  '.....gg......',
  '..oooOoOooo..',
  '.ooooOoOoooo.',
  'ooyyoOoOoyyoo',
  'ooyyoOoOoyyoo',
  'oooooOoOooooo',
  'ooyoyoyoyoyoo',
  '.ooyyyyyyyoo.',
  '..oooOoOooo..',
];

export const TEIA: string[] = [
  'lllllllllllllllll',
  '....l...l....llll',
  '.....l...l..ll.ll',
  '.....l...lll..l.l',
  '.....l...l....lll',
  '......lll.l..l..l',
  '.....ll....l.l..l',
  '...ll..l....ll..l',
  '..l.....l..l..lll',
  '.........l.l....l',
  '..........ll....l',
  '..........l.lll.l',
  '.........l.....ll',
];

export const ARANHA: string[] = [
  '.k...k.',
  'k.kkk.k',
  '..krk..',
  'k.kkk.k',
  '.k...k.',
];

export const ARVORE = [
  '..............................',
  '..............a......a........',
  '..............a......aa.......',
  '.......a..a...a.......a.......',
  '......aa..a...a...a...aa...a..',
  '......a...a....a.aa....a..a...',
  '.....aa...a....a.a.....a.a....',
  '..a..a.....a...a.a.....aa.....',
  '...a.a.....aa..aaa.....a......',
  '....aa......aa.aa..a..a.......',
  '.....a.......aaaA..a..a.......',
  '......a.......aA...a..a..aaa..',
  '......a..a....aA...a..aaa.....',
  '..aaa.a..a....aA...a.aA.......',
  '....aaaA.a...aaA...aaA........',
  '.......aAa...aA...aaA.........',
  '........aaA..aAA.aaA..........',
  '.........aAA.aAAaA............',
  '..........aAAaAaA.............',
  '............aAAA..............',
  '.............aAAA.............',
  '..............aAA.............',
  '..............aAA.............',
  '..............aAA.............',
  '..............aAAA............',
  '..............aAAA............',
  '..............aAAA............',
  '..............aAAA............',
  '..............aAAA............',
  '.............aAAa.............',
  '............aaAAaa............',
  '............aAAAAa............',
  '...........aaAAAAaa...........',
  '...........aAaAAA.a...........',
];

export const PALETA_HALLOWEEN: Record<string, string> = {'a':  '#4b433b',  'A':  '#2f2a25',  'w':  '#f4f1ea',  'W':  '#a9a397',  'k':  '#15161a',  's':  '#8f949c',  'S':  '#5d626a',  't':  '#2c2f34',  'e':  '#4a3a2a',  'o':  '#f08a24',  'O':  '#b85a12',  'g':  '#4a7a2c',  'y':  '#ffd84a',  'l':  '#9aa0a8',  'r':  '#d8402f'};

/** O trio passa pelo pé do topo da inicial enquanto ela estiver aberta (com pausas). */
export function devePassar(o: { inicial: boolean; ligado: boolean; grande: boolean; semMovimento: boolean }): boolean {
  return o.ligado && o.inicial && o.grande && !o.semMovimento;
}

/** Travessia de um fantasma do fundo: tamanho, altura, lado e tempo sorteados. */
export function sortearPasseio(aleatorio: () => number, w: number, h: number) {
  const escala = 2 + Math.floor(aleatorio() * 3);
  const largura = FANTASMA_A[0].length * escala;
  const altura = FANTASMA_A.length * escala;
  const y = h * 0.1 + aleatorio() * Math.max(0, h * 0.85 - altura - 20);
  const daEsquerda = aleatorio() < 0.5;
  const fora = -largura - 10;
  return {
    escala, largura, altura, y,
    de: daEsquerda ? fora : w + 10,
    ate: daEsquerda ? w + 10 : fora,
    duracao: 14000 + aleatorio() * 14000,
  };
}

type Retangulo = { left: number; top: number; right: number; bottom: number };

/** Ponto sorteado da tela onde cabe algo de w×h sem encostar nos ocupados; null se não achar. */
export function lugarLivre(aleatorio: () => number, larg: number, alt: number, tam: { w: number; h: number }, ocupados: Retangulo[]): { x: number; y: number } | null {
  for (let i = 0; i < 30; i++) {
    const x = aleatorio() * (larg - tam.w);
    const y = aleatorio() * (alt - tam.h);
    if (ocupados.every((r) => x + tam.w <= r.left || x >= r.right || y + tam.h <= r.top || y >= r.bottom)) return { x, y };
  }
  return null;
}

/** Posição da lanterna em % da foto (0–100); null com o ponteiro fora dela. */
export function posLanterna(x: number, y: number, caixa: { left: number; top: number; width: number; height: number }): { px: number; py: number } | null {
  const px = ((x - caixa.left) / caixa.width) * 100;
  const py = ((y - caixa.top) / caixa.height) * 100;
  return px < 0 || px > 100 || py < 0 || py > 100 ? null : { px, py };
}
