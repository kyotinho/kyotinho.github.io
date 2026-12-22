// Páscoa: jardim. De dia (claro) caem pétalas e voam borboletas; de noite (escuro) há
// vaga-lumes, que se juntam em volta do mouse. No chão do rodapé, grama com flores e um
// coelho que aparece, para um pouco e vai embora.
import { entre, estrelas, pintar, semente, sortear, type Cena } from './base.ts';

export const COELHO_PARADO = [
  '..ww........',
  '..wPw.......',
  '..wPw.......',
  '..wwww......',
  '.wwwwww.....',
  '.wkwwwwwww..',
  'Pwwwwwwwwww.',
  '.wwwwwwwwwwT',
  '..wwwwwwwwwT',
  '..wwwwwwwww.',
  '..ww...wwww.',
];
export const COELHO_PULO = [
  '...ww.......',
  '...wPw......',
  '....wPw.....',
  '..wwwww.....',
  '.wwwwwww....',
  '.wkwwwwwwww.',
  'Pwwwwwwwwwww',
  '.wwwwwwwwwwT',
  '..wwwwwwwww.',
  '.ww.....www.',
  'ww........ww',
];
export const BORBOLETA_A = ['pp...pp', 'pqp.pqp', '.ppkpp.', '..pkp..', '.qp.pq.'];
export const BORBOLETA_B = ['..p.p..', '..pkp..', '..pkp..', '..pkp..', '..q.q..'];
export const FLOR = ['.p.', 'pyp', '.p.', '.g.', 'gg.', '.g.'];
export const TULIPA = ['p.p', 'ppp', 'ppp', '.g.', '.gg', '.g.'];
const PASTEIS = ['#f29bb8', '#c79bf2', '#f7c95c', '#8fbcf5', '#ff9d7a'];

type Voo = { x: number; y: number; rumo: number; v: number; fase: number; cor: string };

export function criar(): Cena {
  let petalas: { x: number; y: number; v: number; fase: number; cor: string }[] = [];
  let borboletas: Voo[] = [];
  let lumes: Voo[] = [];
  let coelho: { x: number; alvo: number; fim: number; dir: 1 | -1; pausa: number } | null = null;
  let espera = 1.5;

  return {
    fundo(g, a, dt, t) {
      const tt = a.parado ? 0 : t;
      if (!a.claro) estrelas(g, a, t, '#dfeee0', 0.35);
      const n = Math.round((a.w * a.h) / (a.claro ? 3600 : 10000));
      while (petalas.length < n) petalas.push({ x: Math.random() * a.w, y: Math.random() * a.h, v: entre(5, 12), fase: entre(0, 6), cor: sortear(['#f2a5bd', '#f7c3d2', '#e88aa8']) });
      petalas.length = n;
      g.globalAlpha = a.claro ? 0.75 : 0.3;
      for (const p of petalas) {
        p.y += p.v * dt;
        p.x += (3 + Math.sin(tt * 0.9 + p.fase) * 7) * dt;
        if (p.y > a.h + 4 || p.x > a.w + 4) {
          p.y = p.y > a.h ? -4 : p.y;
          p.x = p.x > a.w ? -4 : Math.random() * a.w;
        }
        g.fillStyle = p.cor;
        const aberta = Math.sin(tt * 1.6 + p.fase) > 0;
        // Pétala de cerejeira girando: de frente, mais larga; de lado, um risquinho.
        const x = Math.round(p.x);
        const y = Math.round(p.y);
        g.fillRect(x, y, aberta ? 4 : 2, aberta ? 2 : 3);
        if (aberta) g.fillRect(x + 1, y - 1, 2, 4);
      }
      g.globalAlpha = 1;
      if (a.parado) return;

      if (a.claro) {
        const nb = a.w > 440 ? 6 : 2;
        while (borboletas.length < nb) borboletas.push({ x: Math.random() * a.w, y: entre(a.h * 0.1, a.h * 0.9), rumo: entre(0, 6.28), v: entre(14, 24), fase: entre(0, 6), cor: PASTEIS[borboletas.length % PASTEIS.length] });
        for (const b of borboletas) {
          b.rumo += Math.sin(t * 0.8 + b.fase) * 1.4 * dt;
          let v = b.v;
          // Perto do mouse, foge.
          if (a.mouse && Math.hypot(b.x - a.mouse.x, b.y - a.mouse.y) < 45) {
            b.rumo = Math.atan2(b.y - a.mouse.y, b.x - a.mouse.x);
            v *= 3;
          }
          b.x += Math.cos(b.rumo) * v * dt;
          b.y += (Math.sin(b.rumo) * v + Math.sin(t * 7 + b.fase) * 9) * dt;
          if (b.x < -12) b.x = a.w + 10;
          if (b.x > a.w + 12) b.x = -10;
          if (b.y < 25 || b.y > a.h - 12) {
            b.y = Math.min(a.h - 12, Math.max(25, b.y));
            b.rumo = -b.rumo;
          }
          g.globalAlpha = 0.85;
          pintar(g, Math.sin(t * 13 + b.fase) > -0.2 ? BORBOLETA_A : BORBOLETA_B, { p: b.cor, q: '#fff4d6', k: '#4a3a3a' }, b.x - 7, b.y - 5, false, 2);
        }
        g.globalAlpha = 1;
      } else {
        const nl = Math.round((a.w * a.h) / 4800);
        while (lumes.length < nl) lumes.push({ x: Math.random() * a.w, y: Math.random() * a.h, rumo: entre(0, 6.28), v: entre(4, 10), fase: entre(0, 6), cor: sortear(['#d8ff7a', '#ffe98a']) });
        lumes.length = nl;
        for (const l of lumes) {
          l.rumo += Math.sin(t * 0.7 + l.fase * 3) * 1.8 * dt;
          let vx = Math.cos(l.rumo) * l.v;
          let vy = Math.sin(l.rumo) * l.v;
          if (a.mouse) {
            // Dentro do alcance, vão até perto do mouse e ficam girando em volta.
            const dx = a.mouse.x - l.x;
            const dy = a.mouse.y - l.y;
            const d = Math.hypot(dx, dy) || 1;
            if (d < 130) {
              const puxa = d > 26 ? 26 : -14;
              vx += (dx / d) * puxa - (dy / d) * 16;
              vy += (dy / d) * puxa + (dx / d) * 16;
            }
          }
          l.x = (l.x + vx * dt + a.w) % a.w;
          l.y = (l.y + vy * dt + a.h) % a.h;
          const brilho = Math.max(0, Math.sin(t * 1.3 + l.fase * 2)) ** 0.7;
          g.fillStyle = l.cor;
          const x = Math.round(l.x);
          const y = Math.round(l.y);
          g.globalAlpha = 0.06 * brilho;
          g.fillRect(x - 4, y - 3, 10, 8);
          g.fillRect(x - 3, y - 4, 8, 10);
          g.globalAlpha = 0.16 * brilho;
          g.fillRect(x - 1, y - 2, 4, 6);
          g.fillRect(x - 2, y - 1, 6, 4);
          g.globalAlpha = 0.8 * brilho;
          g.fillRect(x, y, 2, 2);
        }
        g.globalAlpha = 1;
      }
    },

    chao(g, a, dt, t) {
      const tt = a.parado ? 0 : t;
      const morro = (x: number) => Math.round(a.h - 7 - 3 * Math.sin(x * 0.03 + 1) - 1.5 * Math.sin(x * 0.071));
      g.fillStyle = a.claro ? '#d3dfc0' : '#14201a';
      for (let x = 0; x < a.w; x++) g.fillRect(x, morro(x), 1, a.h);
      const r = semente(12);
      const verde = a.claro ? '#5f9150' : '#2f6140';
      // Flores (o canto esquerdo tem o texto: lá só grama baixa).
      for (let x = a.livre + 4; x < a.w - 4; x += 6 + r() * 17) {
        const desenho = r() < 0.55 ? FLOR : TULIPA;
        const cor = PASTEIS[Math.floor(r() * PASTEIS.length)];
        const balanco = Math.round(Math.sin(tt * 1.1 + x * 0.09) * 0.8);
        const topo = a.h - 7 - Math.floor(r() * 5);
        g.globalAlpha = a.claro ? 1 : 0.8;
        pintar(g, desenho.slice(0, 3), { p: cor, y: '#ffe08a' }, x + balanco, topo - 2);
        g.fillStyle = verde;
        g.fillRect(Math.round(x) + 1, topo + 1, 1, a.h - topo);
      }
      g.globalAlpha = 1;

      if (!a.parado) {
        espera -= dt;
        if (!coelho && espera <= 0) {
          const dir = Math.random() < 0.5 ? 1 : -1;
          const meio = entre(a.livre + 14, Math.max(a.livre + 20, a.w * 0.85));
          coelho = { x: a.w + 4, alvo: meio, fim: a.w + 14, dir: -1, pausa: entre(3, 6) };
          if (dir > 0) coelho.alvo = a.livre + (a.w - a.livre) * 0.5;
        }
        if (coelho) {
          const c = coelho;
          const parado = c.dir < 0 && c.x <= c.alvo && c.pausa > 0;
          if (parado) c.pausa -= dt;
          else if (c.dir < 0 && c.x <= c.alvo) c.dir = 1;
          const pulo = parado ? 0 : Math.abs(Math.sin(t * 6));
          if (!parado) c.x += c.dir * 26 * dt * (0.4 + pulo);
          // Parado, dá uma espiada: abaixa e levanta a cabeça.
          const espia = parado && Math.sin(t * 2.2) > 0.6 ? 1 : 0;
          const pal = { w: a.claro ? '#ffffff' : '#d9dfd6', P: '#f0a0b4', k: '#2a2424', T: a.claro ? '#f2e9e4' : '#ffffff' };
          const arte = pulo > 0.35 ? COELHO_PULO : COELHO_PARADO;
          if (a.claro) pintar(g, arte, { w: '#8b7f78', P: '#8b7f78', T: '#8b7f78' }, c.x + 1, a.h - 12 - pulo * 6 + espia, c.dir > 0);
          pintar(g, arte, pal, c.x, a.h - 13 - pulo * 6 + espia, c.dir > 0);
          if (c.dir > 0 && c.x > c.fim) {
            coelho = null;
            espera = entre(6, 13);
          }
        }
      }

      // Grama na frente, balançando com o vento.
      const rg = semente(5);
      for (let x = 0; x < a.w; x++) {
        const alto = 2 + Math.floor(rg() * (x < a.livre ? 2 : 4));
        const vento = Math.sin(tt * 1.4 + x * 0.06) > 0.35 ? 1 : 0;
        g.fillStyle = rg() < 0.5 ? verde : a.claro ? '#7dab66' : '#3b7550';
        g.fillRect(x, a.h - alto + 1, 1, alto);
        if (alto > 3) g.fillRect(x + vento, a.h - alto, 1, 1);
      }
    },
  };
}
