// 1º de abril: o nome do blog (errado) quicando na tela como o logo do DVD, patos e
// bananas boiando ao fundo, rastro de estrelinhas dos anos 90 no mouse e, no rodapé,
// um canteiro de obras onde um pato sempre escorrega na casca de banana.
import { entre, particulas, pintar, sortear, type Cena, type Particula } from './base.ts';

export const PATO = [
  '......yyyy..',
  '.....yyyyyy.',
  '.....yyykyoo',
  '.....yyyyyoo',
  'y.....yyyy..',
  'yy..yyyyyy..',
  'yyyyyyyyyyy.',
  'yyyYYYYyyyy.',
  '.yyyYYyyyy..',
  '..yyyyyyy...',
];
export const PATAS_A = ['...o...o....', '...oo..oo...'];
export const PATAS_B = ['....o.o.....', '....oooo....'];
export const PATO_CAIDO = [
  '...o....o...',
  '...oo...oo..',
  '..yyyyyyy...',
  '.yyyYYyyyy..',
  'yyyYYYYyyyy.',
  'yyyyyyyyyyy.',
  'yy..yyyyyyy.',
  'y....yyxyxoo',
  '.....yyyxyoo',
  '......yxyx..',
];
export const BANANA = ['...b....', '..yyy...', '.yywyy..', 'yy.y.yy.', 'y..y..y.'];
export const BANANA_INTEIRA = ['.........b..', '........yy..', '........yyy.', '.......yyyy.', 'b.....yyyyY.', 'yyyyyyyyyYY.', '.yyyyyyyYY..', '..YYYYYYY...'];
export const CONE = ['...o...', '..ooo..', '..www..', '..ooo..', '.ooooo.', '.wwwww.', 'ooooooo'];
export const CAVALETE = [
  '.l..............l.',
  'wwwwwwwwwwwwwwwwww',
  'wookwookwookwookww',
  'ookwookwookwookwoo',
  'wwwwwwwwwwwwwwwwww',
  '..t............t..',
  '..t............t..',
  '.ttt..........ttt.',
];
const LETRAS: Record<string, string[]> = {
  K: ['X..X', 'X.X.', 'XX..', 'X.X.', 'X..X'],
  Y: ['X.X', 'X.X', '.X.', '.X.', '.X.'],
  O: ['.XX.', 'X..X', 'X..X', 'X..X', '.XX.'],
  T: ['XXX', '.X.', '.X.', '.X.', '.X.'],
  I: ['X', 'X', 'X', 'X', 'X'],
  N: ['X..X', 'XX.X', 'X.XX', 'X..X', 'X..X'],
  H: ['X..X', 'X..X', 'XXXX', 'X..X', 'X..X'],
  U: ['X..X', 'X..X', 'X..X', 'X..X', '.XX.'],
};
export const LOGO = [0, 1, 2, 3, 4].map((l) => [...'KYOTINHU'].map((c) => LETRAS[c][l]).join('.'));
export const PALETA_ABRIL = { y: '#ffd23f', Y: '#e0a81f', k: '#1c1a17', o: '#ff8a2a', w: '#f4f1ea', b: '#6d4a1e', x: '#1c1a17', t: '#6b665c', l: '#ff4d3d' };
const CORES = ['#ff4d6d', '#ffb02e', '#4fd18b', '#4aa8ff', '#c07cff', '#ff7ad1'];

/** Um passo do logo: anda e quica nas bordas; diz se bateu (e se foi bem no canto). */
export function quicar(l: { x: number; y: number; vx: number; vy: number }, w: number, h: number, larg: number, alt: number, dt: number) {
  l.x += l.vx * dt;
  l.y += l.vy * dt;
  const mx = Math.max(0, w - larg);
  const my = Math.max(0, h - alt);
  const bx = l.x <= 0 || l.x >= mx;
  const by = l.y <= 0 || l.y >= my;
  if (l.x <= 0) l.vx = Math.abs(l.vx);
  else if (l.x >= mx) l.vx = -Math.abs(l.vx);
  if (l.y <= 0) l.vy = Math.abs(l.vy);
  else if (l.y >= my) l.vy = -Math.abs(l.vy);
  l.x = Math.min(mx, Math.max(0, l.x));
  l.y = Math.min(my, Math.max(0, l.y));
  return { bateu: bx || by, canto: (bx && (l.y < 6 || l.y > my - 6)) || (by && (l.x < 6 || l.x > mx - 6)) };
}

export function criar(): Cena {
  let logo: { x: number; y: number; vx: number; vy: number; cor: number } | null = null;
  let festa: Particula[] = [];
  let rastro: Particula[] = [];
  let ultimo: { x: number; y: number } | null = null;
  let boias: { x: number; y: number; v: number; fase: number; pato: boolean }[] = [];
  let pato = { x: -20, tombo: 0, jaCaiu: false, espera: 1 };

  return {
    fundo(g, a, dt, t) {
      const n = a.w > 440 ? 7 : 3;
      while (boias.length < n) boias.push({ x: Math.random() * a.w, y: ((boias.length + 0.5) / n) * a.h, v: entre(3, 8) * (boias.length % 2 ? 1 : -1), fase: entre(0, 6), pato: boias.length % 2 === 0 });
      g.globalAlpha = a.claro ? 0.4 : 0.13;
      for (const b of boias) {
        b.x += b.v * dt;
        if (b.x > a.w + 30) b.x = -28;
        if (b.x < -30) b.x = a.w + 28;
        const y = b.y + Math.sin((a.parado ? 0 : t) * 0.8 + b.fase) * 6;
        pintar(g, b.pato ? PATO : BANANA_INTEIRA, PALETA_ABRIL, b.x, y, b.v < 0, 2);
      }
      g.globalAlpha = 1;

      const larg = LOGO[0].length * 3;
      const alt = 26;
      logo ??= { x: a.w * 0.3, y: a.h * 0.55, vx: 34, vy: 25, cor: 0 };
      if (!a.parado) {
        const { bateu, canto } = quicar(logo, a.w, a.h, larg, alt, dt);
        if (bateu) logo.cor = (logo.cor + 1) % CORES.length;
        // Acertou o canto: festa, como todo mundo sempre esperou.
        if (canto)
          for (let i = 0; i < 70; i++)
            festa.push({ x: logo.x + larg / 2, y: logo.y + alt / 2, vx: entre(-90, 90), vy: entre(-90, 60), vida: 1, dura: entre(1, 2.2), cor: sortear(CORES), tam: 2 });
      }
      const cor = CORES[logo.cor];
      g.globalAlpha = a.claro ? 0.45 : 0.3;
      pintar(g, LOGO, { X: cor }, logo.x, logo.y, false, 3);
      // O "disco" achatado embaixo do nome.
      g.fillStyle = cor;
      const cx = Math.round(logo.x + larg / 2);
      for (let j = 0; j < 7; j++) {
        const meia = Math.round(Math.sqrt(1 - ((j - 3) / 3.6) ** 2) * 34);
        const furo = Math.abs(j - 3) < 2 ? 8 - Math.abs(j - 3) * 3 : 0;
        g.fillRect(cx - meia, Math.round(logo.y) + 18 + j, meia - furo, 1);
        g.fillRect(cx + furo, Math.round(logo.y) + 18 + j, meia - furo, 1);
      }
      g.globalAlpha = 1;
      if (a.parado) return;
      festa = particulas(g, festa, dt, 60, 0.7);

      if (a.mouse) {
        const andou = ultimo ? Math.hypot(a.mouse.x - ultimo.x, a.mouse.y - ultimo.y) : 0;
        if (!ultimo || andou > 4) {
          if (ultimo) rastro.push({ x: a.mouse.x + entre(-3, 3), y: a.mouse.y + entre(-3, 3), vx: entre(-5, 5), vy: entre(4, 14), vida: 1, dura: entre(0.7, 1.3), cor: CORES[Math.floor(t * 8) % CORES.length], tam: 1 });
          ultimo = { ...a.mouse };
        }
      } else ultimo = null;
      for (const s of rastro) {
        // Estrelinha de quatro pontas.
        const r = s.vida > 0.5 ? 2 : 1;
        g.globalAlpha = Math.max(0, s.vida) * 0.8;
        g.fillStyle = s.cor;
        g.fillRect(Math.round(s.x) - r, Math.round(s.y), r * 2 + 1, 1);
        g.fillRect(Math.round(s.x), Math.round(s.y) - r, 1, r * 2 + 1);
      }
      rastro = particulas(g, rastro, dt, 10, 0.8);
    },

    chao(g, a, dt, t) {
      const inicio = a.livre;
      const cav = a.livre + (a.w - a.livre) * 0.2;
      const casca = Math.round(a.livre + (a.w - a.livre) * 0.5);
      // Fita zebrada no chão.
      for (let x = Math.round(inicio); x < a.w; x++) {
        g.fillStyle = (x + (a.parado ? 0 : Math.floor(t * 3))) % 8 < 4 ? '#ffc21f' : a.claro ? '#2a2620' : '#3a352c';
        g.fillRect(x, a.h - 2, 1, 2);
      }
      const pisca = !a.parado && Math.sin(t * 5) > 0 ? '#ffe08a' : '#ff4d3d';
      if (a.w - a.livre > 170) {
        pintar(g, CAVALETE, { ...PALETA_ABRIL, l: pisca }, cav, a.h - 10);
        pintar(g, CAVALETE, { ...PALETA_ABRIL, l: pisca }, a.w * 0.82, a.h - 10);
        pintar(g, CONE, PALETA_ABRIL, cav + 23, a.h - 9);
        pintar(g, CONE, PALETA_ABRIL, a.w * 0.82 - 12, a.h - 9);
      }
      pintar(g, CONE, PALETA_ABRIL, a.w * 0.93, a.h - 9);
      pintar(g, BANANA, PALETA_ABRIL, casca, a.h - 7);
      if (a.parado) {
        pintar(g, PATO, PALETA_ABRIL, casca - 26, a.h - 13);
        pintar(g, PATAS_A, PALETA_ABRIL, casca - 26, a.h - 4);
        return;
      }
      if (pato.espera > 0) {
        pato.espera -= dt;
        pato.x = inicio;
        return;
      }
      if (pato.tombo > 0) {
        pato.tombo -= dt;
        const p = 1 - pato.tombo / 2.6;
        const alto = p < 0.25 ? Math.sin((p / 0.25) * Math.PI) * 13 : 0;
        if (p < 0.12) pintar(g, PATO, PALETA_ABRIL, pato.x + p * 60, a.h - 12 - alto);
        else pintar(g, PATO_CAIDO, PALETA_ABRIL, pato.x + Math.min(p, 0.25) * 60, a.h - 12 - alto);
        if (p > 0.25)
          for (let k = 0; k < 3; k++) {
            // Estrelinhas rodando em volta da cabeça.
            const ang = t * 5 + k * 2.1;
            g.fillStyle = '#ffd23f';
            g.fillRect(Math.round(pato.x + 24 + Math.cos(ang) * 7), Math.round(a.h - 16 + Math.sin(ang) * 2), 2, 2);
          }
        if (pato.tombo <= 0) pato.x += 15;
        return;
      }
      pato.x += 17 * dt;
      if (!pato.jaCaiu && pato.x + 9 > casca) {
        pato.jaCaiu = true;
        pato.tombo = 2.6;
      }
      const passo = Math.floor(t * 6) % 2;
      pintar(g, PATO, PALETA_ABRIL, pato.x, a.h - 13 - passo);
      pintar(g, passo ? PATAS_A : PATAS_B, PALETA_ABRIL, pato.x, a.h - 4);
      if (pato.x > a.w + 14) pato = { x: -20, tombo: 0, jaCaiu: false, espera: entre(3, 8) };
    },
  };
}
