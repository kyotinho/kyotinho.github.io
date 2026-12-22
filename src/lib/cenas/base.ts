// Base das cenas de época: tipos e desenho em pixel art direto no canvas. Sem DOM,
// para as cenas poderem ser testadas no Node.

/** Uma unidade da cena vale 2 px na tela (fundo) ou 3 px (chão do rodapé). */
export type Ambiente = {
  w: number;
  h: number;
  claro: boolean;
  /** Movimento reduzido: desenha uma imagem parada, sem personagens. */
  parado: boolean;
  mouse: { x: number; y: number } | null;
  /** Chão: onde acaba o texto do rodapé; dali para a direita os desenhos ficam livres. */
  livre: number;
};

export type Cena = {
  fundo(g: CanvasRenderingContext2D, a: Ambiente, dt: number, t: number): void;
  chao(g: CanvasRenderingContext2D, a: Ambiente, dt: number, t: number): void;
};

export type Paleta = Record<string, string>;

/** Pinta uma grade de caracteres; quadradinhos iguais vizinhos viram um retângulo só. */
export function pintar(g: CanvasRenderingContext2D, grade: string[], paleta: Paleta, x: number, y: number, espelhar = false, escala = 1) {
  const x0 = Math.round(x);
  const y0 = Math.round(y);
  grade.forEach((linha, j) => {
    for (let i = 0; i < linha.length; ) {
      const ch = linha[i];
      let n = 1;
      while (linha[i + n] === ch) n++;
      const cor = paleta[ch];
      if (cor) {
        g.fillStyle = cor;
        const col = espelhar ? linha.length - i - n : i;
        g.fillRect(x0 + col * escala, y0 + j * escala, n * escala, escala);
      }
      i += n;
    }
  });
}

/** Sorteio com semente: o mesmo desenho a cada redimensionada. */
export function semente(n: number): () => number {
  return () => {
    n = (n + 0x6d2b79f5) | 0;
    let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const entre = (a: number, b: number) => a + Math.random() * (b - a);
export const sortear = <T>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];

/** Céu de estrelas fixo por tamanho de tela; algumas piscam. */
export function estrelas(g: CanvasRenderingContext2D, a: Ambiente, t: number, cor: string, alfa: number) {
  const r = semente(7);
  const n = Math.round((a.w * a.h) / 2600);
  g.fillStyle = cor;
  for (let i = 0; i < n; i++) {
    const x = Math.floor(r() * a.w);
    const y = Math.floor(r() * r() * a.h);
    const fase = r() * 6.28;
    const grande = r() > 0.93;
    g.globalAlpha = alfa * (0.55 + 0.45 * Math.sin((a.parado ? 0 : t) * (0.6 + fase / 5) + fase));
    g.fillRect(x, y, 1, 1);
    if (grande) {
      g.fillRect(x - 1, y, 3, 1);
      g.fillRect(x, y - 1, 1, 3);
    }
  }
  g.globalAlpha = 1;
}

export type Particula = { x: number; y: number; vx: number; vy: number; vida: number; dura: number; cor: string; tam: number };

/** Anda, aplica a gravidade, desenha e devolve só as partículas vivas. */
export function particulas(g: CanvasRenderingContext2D, ps: Particula[], dt: number, gravidade: number, alfa: number): Particula[] {
  const vivas = ps.filter((p) => {
    p.vida -= dt / p.dura;
    p.vy += gravidade * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.vida <= 0) return false;
    g.globalAlpha = alfa * Math.min(1, p.vida * 1.6);
    g.fillStyle = p.cor;
    g.fillRect(Math.round(p.x), Math.round(p.y), p.tam, p.tam);
    return true;
  });
  g.globalAlpha = 1;
  return vivas;
}
