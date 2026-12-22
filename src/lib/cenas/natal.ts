// Natal: aurora boreal e estrelas (no escuro), o trenó cruzando o céu de tempos em
// tempos e, no chão do rodapé, uma vila nevada com pinheiros e boneco de neve.
import { PALETA_TRENO, TRENO_A, TRENO_B } from '../noel.ts';
import { entre, estrelas, particulas, pintar, semente, type Cena, type Particula } from './base.ts';

export const BONECO = [
  '....KKKKK....',
  '....KKKKK....',
  '..KKKKKKKKK..',
  '....WWWWW....',
  '...WWkWkWW...',
  '...WWWoooW...',
  '....WWWWW....',
  '..RRRRRRRRR..',
  'a..WWWWRW..a.',
  '.aWWWkWRWWa..',
  '..WWWWWWWWW..',
  '..WWWWkWWWW..',
  '..WWWWWWWWW..',
  '.WWWWWWWWWWW.',
  '.WWWWWWWWWWW.',
  '..wwwwwwwww..',
];
export const PINHEIRO = [
  '.....s.....',
  '.....s.....',
  '....sgg....',
  '....ggg....',
  '...sssgg...',
  '....ggg....',
  '...ggggg...',
  '..ssssggg..',
  '...ggggg...',
  '..ggggggg..',
  '.ssssssggg.',
  '..ggggggg..',
  '.ggggggggg.',
  '.....t.....',
  '.....t.....',
];
export const CASA = [
  '..........cc..',
  '....ssss..cc..',
  '...ssssssscc..',
  '..ssssssssss..',
  '.ssssssssssss.',
  'ssssssssssssss',
  '.pppppppppppp.',
  '.pyyppppppyyp.',
  '.pyyppddppyyp.',
  '.ppppPddppppp.',
  '.ppppPddppppp.',
];
export const PALETA_NATAL = {
  K: '#2b2f38', W: '#f2f6fa', w: '#b9c9d8', k: '#1c1f26', o: '#ff9340', R: '#d8322f', a: '#7a5a3c',
  s: '#eef4f9', g: '#2c6e4a', t: '#5a3f2a', c: '#8a4b3c', p: '#8c5a3e', P: '#6d4530', y: '#ffd66b', d: '#4a2f20',
};

export function criar(): Cena {
  let noel: { x: number; y: number; dir: 1 | -1; brilho: Particula[] } | null = null;
  let espera = 2.5;
  let fumaca: Particula[] = [];

  return {
    fundo(g, a, dt, t) {
      if (!a.claro) {
        estrelas(g, a, t, '#dfe9ff', 0.55);
        // Aurora: cortinas em colunas, cada uma desbotando para cima.
        const tt = a.parado ? 0 : t;
        const faixas = [
          { cor: '#3fe0a0', base: 0.44, alt: 0.3, v: 0.16, f: 0.012, a: 0.2 },
          { cor: '#4aa8ff', base: 0.34, alt: 0.26, v: -0.11, f: 0.017, a: 0.15 },
          { cor: '#b07cff', base: 0.27, alt: 0.2, v: 0.08, f: 0.009, a: 0.12 },
        ];
        for (const c of faixas) {
          g.fillStyle = c.cor;
          for (let x = 0; x < a.w; x += 4) {
            const onda = Math.sin(x * c.f + tt * c.v * 3) + 0.5 * Math.sin(x * c.f * 2.7 - tt * c.v * 4);
            const pe = a.h * (c.base + onda * 0.05);
            const alt = a.h * c.alt * (0.65 + 0.35 * Math.sin(x * 0.05 + tt * c.v * 5));
            const forca = c.a * (0.55 + 0.45 * Math.sin(x * 0.021 - tt * c.v * 6));
            for (let k = 0; k < 9; k++) {
              g.globalAlpha = Math.max(0, forca * (1 - k / 9) ** 1.6);
              g.fillRect(x, Math.round(pe - (alt * (k + 1)) / 9), 4, Math.ceil(alt / 9));
            }
          }
        }
        g.globalAlpha = 1;
      }
      if (a.parado) return;
      espera -= dt;
      if (!noel && espera <= 0) {
        const dir = Math.random() < 0.5 ? 1 : -1;
        noel = { x: dir > 0 ? -80 : a.w + 10, y: entre(a.h * 0.12, a.h * 0.6), dir, brilho: [] };
      }
      if (!noel) return;
      noel.x += noel.dir * 34 * dt;
      const y = noel.y + Math.sin(t * 1.3) * 4;
      if (Math.random() < 0.7)
        noel.brilho.push({ x: noel.x + (noel.dir > 0 ? 2 : 66), y: y + 11, vx: -noel.dir * entre(4, 14), vy: entre(-3, 5), vida: 1, dura: entre(1, 2.6), cor: a.claro ? '#d49a2a' : '#ffd66b', tam: 1 });
      noel.brilho = particulas(g, noel.brilho, dt, 5, 0.8);
      g.globalAlpha = a.claro ? 0.6 : 0.5;
      pintar(g, Math.floor(t * 5) % 2 ? TRENO_A : TRENO_B, PALETA_TRENO, noel.x, y, noel.dir < 0);
      g.globalAlpha = 1;
      if (noel.x < -120 || noel.x > a.w + 50) {
        noel = null;
        espera = entre(10, 20);
      }
    },

    chao(g, a, dt, t) {
      const morro = (x: number, base: number, amp: number, f: number) => Math.round(a.h - base - amp * Math.sin(x * f + base) - (amp / 2) * Math.sin(x * f * 2.3));
      const camada = (cor: string, crista: string, base: number, amp: number, f: number) => {
        for (let x = 0; x < a.w; x++) {
          const y = morro(x, base, amp, f);
          g.fillStyle = cor;
          g.fillRect(x, y, 1, a.h - y);
          if (!a.claro && x < a.livre) continue; // sem a linha clara atrás do texto
          g.fillStyle = crista;
          g.fillRect(x, y, 1, 1);
        }
      };
      const p = a.claro ? { ...PALETA_NATAL, s: '#fafdff', g: '#4c8a68' } : { ...PALETA_NATAL, s: '#c4d4e2', g: '#1f5239', W: '#dbe6ef', p: '#5d3f30', P: '#4a3125' };
      camada(a.claro ? '#cfdbe5' : '#141d28', a.claro ? '#ffffff' : '#33475a', 8, 3, 0.035);
      const r = semente(24);
      // Pinheiros soltos no morro de trás; o canto esquerdo fica para a árvore e o texto.
      for (let x = a.livre + 6; x < a.w - 62; x += 9 + r() * 26) pintar(g, PINHEIRO, p, x, morro(x + 5, 8, 3, 0.035) - 13);
      if (a.w > 260) {
        const vao = a.w - 60 - a.livre;
        const casas = [a.livre + vao * 0.3, a.livre + vao * 0.62];
        for (const cx of casas) {
          const y = morro(cx + 7, 8, 3, 0.035) - 9;
          pintar(g, CASA, p, cx, y);
          if (!a.parado && Math.random() < 1.6 * dt)
            fumaca.push({ x: cx + 10, y: y - 1, vx: entre(0.5, 2), vy: entre(-4, -2.5), vida: 1, dura: 3.2, cor: a.claro ? '#8d9aa6' : '#8fa3b5', tam: 1 });
        }
        fumaca = particulas(g, fumaca, dt, 0, 0.6);
      }
      camada(a.claro ? '#dfe8ef' : '#1b2735', a.claro ? '#ffffff' : '#4d667c', 2.5, 1.4, 0.05);
      if (a.w > 180) pintar(g, BONECO, p, a.w - Math.max(34, (a.w - 390) / 2 + 20), a.h - 17);
    },
  };
}
