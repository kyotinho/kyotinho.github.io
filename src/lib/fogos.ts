// Fogos de artifício do Ano-Novo: só a física, sem desenho. O componente
// desenha cada faísca como um quadrado (pixel art), como a neve.
import { CORES_LAMPADAS } from './natal.ts';

export type Faisca = { x: number; y: number; vx: number; vy: number; vida: number; cor: string };

// Mesmas cores das lâmpadas do Natal.
export const CORES_FOGOS = CORES_LAMPADAS;

// Um anel de faíscas saindo do ponto, com velocidades entre 1,2 e 3,4 px/quadro.
export function explodir(x: number, y: number, cor: string, aleatorio: () => number, n = 48): Faisca[] {
  const fs: Faisca[] = [];
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI * 2 + (aleatorio() - 0.5) * 0.3;
    const vel = 1.2 + aleatorio() * 2.2;
    fs.push({ x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, vida: 1, cor });
  }
  return fs;
}

// Um quadro: gravidade, atrito e desbotar; devolve só as que ainda brilham.
export function avancar(fs: Faisca[], gravidade = 0.045, atrito = 0.985, desbota = 0.012): Faisca[] {
  const vivas: Faisca[] = [];
  for (const f of fs) {
    f.vx *= atrito;
    f.vy = f.vy * atrito + gravidade;
    f.x += f.vx;
    f.y += f.vy;
    f.vida -= desbota;
    if (f.vida > 0) vivas.push(f);
  }
  return vivas;
}
