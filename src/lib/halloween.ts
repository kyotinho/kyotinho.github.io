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

export const PALETA_HALLOWEEN: Record<string, string> = {'w':  '#f4f1ea',  'W':  '#a9a397',  'k':  '#15161a',  's':  '#8f949c',  'S':  '#5d626a',  't':  '#2c2f34',  'e':  '#4a3a2a',  'o':  '#f08a24',  'O':  '#b85a12',  'g':  '#4a7a2c',  'y':  '#ffd84a',  'l':  '#9aa0a8',  'r':  '#d8402f'};

/** Fantasmas passam pela inicial: sozinhos na 1ª vez da visita e de novo ao religar os enfeites. */
export function devePassar(o: { inicial: boolean; jaPassou: boolean; ligado: boolean; grande: boolean; semMovimento: boolean; clique: boolean }): boolean {
  return o.ligado && o.inicial && o.grande && !o.semMovimento && (o.clique || !o.jaPassou);
}

/** Posição da lanterna em % da foto (0–100); null com o ponteiro fora dela. */
export function posLanterna(x: number, y: number, caixa: { left: number; top: number; width: number; height: number }): { px: number; py: number } | null {
  const px = ((x - caixa.left) / caixa.width) * 100;
  const py = ((y - caixa.top) / caixa.height) * 100;
  return px < 0 || px > 100 || py < 0 || py > 100 ? null : { px, py };
}
