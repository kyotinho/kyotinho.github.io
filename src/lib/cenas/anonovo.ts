// Ano-Novo: céu estrelado com fogos ao fundo de todas as páginas, o mouse vira uma
// estrelinha acesa e, no chão do rodapé, Kyoto à noite com as janelas acendendo.
// No claro, os fogos dividem o céu com confete.
import { CORES_FOGOS } from '../fogos.ts';
import { entre, estrelas, particulas, pintar, semente, sortear, type Cena, type Particula } from './base.ts';

export const PAGODE = [
  '..........p..........',
  '..........p..........',
  '..........p..........',
  '.........ppp.........',
  '......ppppppppp......',
  '....ppppppppppppp....',
  '........wyyyw........',
  '........wyyyw........',
  '.....ppppppppppp.....',
  '...ppppppppppppppp...',
  '.......wyywyyw.......',
  '.......wyywyyw.......',
  '....ppppppppppppp....',
  '..ppppppppppppppppp..',
  '......wyyywyyyw......',
  '......wyyywyyyw......',
  '...ppppppppppppppp...',
  '.ppppppppppppppppppp.',
  '.....wyyywwwyyyw.....',
  '.....wyyywwwyyyw.....',
  '.....wwwwwwwwwww.....',
];
export const TORRE = [
  '....r....',
  '....r....',
  '....w....',
  '....r....',
  '....w....',
  '...www...',
  '..rrrrr..',
  '.wyyyyyw.',
  '..rrrrr..',
  '...www...',
  '....w....',
  '....w....',
  '....w....',
  '....w....',
  '...www...',
  '...www...',
  '...www...',
  '..wwwww..',
  '..wwwww..',
  '..wwwww..',
  '.wwwwwww.',
  '.wwwwwww.',
];

type Papel = { x: number; y: number; v: number; fase: number; cor: string; fita: boolean };

/** Estouro do fundo: anel, chuva de ouro (cai devagar) ou coração. */
export function estouro(x: number, y: number, cor: string, tipo: 'anel' | 'chuva' | 'coracao'): Particula[] {
  const n = tipo === 'chuva' ? 120 : 96;
  return Array.from({ length: n }, (_, i) => {
    const ang = (i / n) * Math.PI * 2;
    const forca = i % 2 ? entre(52, 60) : entre(12, 44);
    let vx = Math.cos(ang) * forca;
    let vy = Math.sin(ang) * forca;
    if (tipo === 'coracao') {
      vx = 3.6 * 16 * Math.sin(ang) ** 3 * 0.9;
      vy = -3.6 * (13 * Math.cos(ang) - 5 * Math.cos(2 * ang) - 2 * Math.cos(3 * ang) - Math.cos(4 * ang)) * 0.9;
    }
    return { x, y, vx, vy, vida: 1, dura: tipo === 'chuva' ? entre(2, 3.6) : entre(1.5, 2.4), cor: tipo === 'chuva' ? '#ffc94a' : i % 6 ? cor : '#fff2cc', tam: i % 3 ? 2 : 1 };
  });
}

export function criar(): Cena {
  let fogos: Particula[] = [];
  let faiscas: Particula[] = [];
  let papeis: Papel[] = [];
  let espera = 0.8;
  let estrela: { x: number; y: number; vida: number } | null = null;
  let clarao: { x: number; y: number; cor: string; vida: number } | null = null;

  return {
    fundo(g, a, dt, t) {
      if (!a.claro) estrelas(g, a, t, '#e4e8ff', 0.6);
      if (a.parado) return;
      // Estrela cadente de vez em quando.
      if (!a.claro && !estrela && Math.random() < dt / 9) estrela = { x: entre(a.w * 0.2, a.w), y: entre(0, a.h * 0.3), vida: 1 };
      if (estrela) {
        estrela.x -= 190 * dt;
        estrela.y += 75 * dt;
        estrela.vida -= dt * 1.3;
        for (let k = 0; k < 16; k++) {
          g.globalAlpha = Math.max(0, estrela.vida * (1 - k / 16) * 0.8);
          g.fillStyle = '#ffffff';
          g.fillRect(Math.round(estrela.x + k * 2), Math.round(estrela.y - k * 0.8), 2, 1);
        }
        g.globalAlpha = 1;
        if (estrela.vida <= 0) estrela = null;
      }
      espera -= dt;
      if (espera <= 0) {
        const x = entre(a.w * 0.06, a.w * 0.94);
        const y = entre(a.h * 0.1, a.h * 0.6);
        const cor = sortear(CORES_FOGOS);
        const r = Math.random();
        fogos.push(...estouro(x, y, cor, r < 0.55 ? 'anel' : r < 0.85 ? 'chuva' : 'coracao'));
        clarao = { x, y, cor, vida: 1 };
        espera = entre(0.7, 1.9);
      }
      // Clarão do estouro no céu.
      if (clarao && !a.claro) {
        clarao.vida -= dt * 1.8;
        if (clarao.vida > 0) {
          const r = 120;
          const luz = g.createRadialGradient(clarao.x, clarao.y, 0, clarao.x, clarao.y, r);
          luz.addColorStop(0, clarao.cor);
          luz.addColorStop(1, 'transparent');
          g.globalAlpha = 0.2 * clarao.vida;
          g.fillStyle = luz;
          g.fillRect(clarao.x - r, clarao.y - r, r * 2, r * 2);
          g.globalAlpha = 1;
        }
      }
      for (const f of fogos) {
        f.vx *= 1 - 0.9 * dt;
        f.vy *= 1 - 0.9 * dt;
      }
      fogos = particulas(g, fogos, dt, 11, a.claro ? 0.6 : 0.5);

      if (a.claro) {
        const n = Math.round((a.w * a.h) / 4200);
        while (papeis.length < n) papeis.push({ x: Math.random() * a.w, y: Math.random() * a.h, v: entre(9, 20), fase: entre(0, 6), cor: sortear(CORES_FOGOS), fita: Math.random() < 0.12 });
        papeis.length = n;
        g.globalAlpha = 0.6;
        for (const p of papeis) {
          p.y += p.v * dt;
          if (p.y > a.h + 8) {
            p.y = -8;
            p.x = Math.random() * a.w;
          }
          const x = p.x + Math.sin(t * 1.4 + p.fase) * 5;
          g.fillStyle = p.cor;
          if (p.fita) for (let k = 0; k < 7; k++) g.fillRect(Math.round(x + Math.sin(k * 1.1 + t * 3) * 1.6), Math.round(p.y + k), 1, 1);
          else g.fillRect(Math.round(x), Math.round(p.y), 2, 1 + Math.round(Math.abs(Math.sin(t * 3 + p.fase))));
        }
        g.globalAlpha = 1;
      }

      // Estrelinha acesa na ponta do mouse.
      if (a.mouse) {
        const { x, y } = a.mouse;
        const r = 46 + Math.random() * 5;
        const luz = g.createRadialGradient(x, y, 0, x, y, r);
        luz.addColorStop(0, a.claro ? 'rgba(255,190,70,0.26)' : 'rgba(255,196,90,0.2)');
        luz.addColorStop(1, 'rgba(255,170,60,0)');
        g.fillStyle = luz;
        g.fillRect(x - r, y - r, r * 2, r * 2);
        for (let k = 0; k < 3; k++) {
          const ang = entre(0, 6.28);
          const v = entre(12, 52);
          faiscas.push({ x, y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, vida: 1, dura: entre(0.25, 0.75), cor: a.claro ? sortear(['#c27a00', '#e09a1a']) : sortear(['#ffe9a8', '#ffc94a', '#ffffff']), tam: 1 });
        }
      }
      faiscas = particulas(g, faiscas, dt, 45, 0.75);
    },

    chao(g, a, _dt, t) {
      const r = semente(31);
      const cores = a.claro ? ['#d3d5de', '#c6c9d5'] : ['#141829', '#1c2138'];
      const janela = a.claro ? '#e7b54a' : '#ffcf6a';
      const tt = a.parado ? 0 : t;
      for (const camada of [0, 1]) {
        for (let x = -4; x < a.w; ) {
          const larg = 9 + Math.floor(r() * 13);
          const alto = (camada ? 5 : 12) + Math.floor(r() * (camada ? 10 : 14));
          const y = a.h - alto;
          g.fillStyle = cores[camada];
          g.fillRect(x, y, larg, alto);
          if (r() < 0.35) g.fillRect(x + Math.floor(larg / 2), y - 4, 1, 4);
          for (let jy = y + 2; jy < a.h - 2; jy += 3)
            for (let jx = x + 2; jx < x + larg - 2; jx += 3) {
              const sorte = r();
              const fase = r();
              // Cada janela tem o próprio ritmo: acende e apaga de vez em quando.
              const acesa = sorte < 0.34 + 0.14 * Math.sin(tt * 0.35 + fase * 40);
              if (!acesa) continue;
              g.globalAlpha = jx < a.livre ? 0.2 : 0.75;
              g.fillStyle = janela;
              g.fillRect(jx, jy, 1, 1);
              g.globalAlpha = 1;
            }
          x += larg + (camada ? Math.floor(r() * 9) : 0);
        }
      }
      const p = a.claro
        ? { p: '#8b5a5a', w: '#b5b8c6', y: '#f3cf7a', r: '#c4574c' }
        : { p: '#4c2a35', w: '#59617f', y: '#ffcf6a', r: '#d8504a' };
      if (a.w - a.livre > 90) {
        const vao = a.w - a.livre;
        const xt = Math.round(a.livre + vao * 0.3);
        pintar(g, PAGODE, p, a.livre + vao * 0.58, a.h - PAGODE.length);
        pintar(g, TORRE, p, xt, a.h - TORRE.length - 6);
        g.fillStyle = cores[1];
        g.fillRect(xt - 4, a.h - 6, 17, 6);
        // Luz da torre pisca.
        if (Math.sin(tt * 3) > 0) {
          g.fillStyle = '#ff5a4e';
          g.fillRect(xt + 3, a.h - TORRE.length - 7, 3, 2);
        }
      }
    },
  };
}
