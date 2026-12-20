// Geradores de SVG das decorações de Natal. Rodam no build (Astro) e são puros.

export const CORES_LAMPADAS = ['#ff5a4e', '#ffb648', '#5fcf86', '#5aa8ff', '#ffb648', '#ff5a4e', '#c58cff'];
const VAO = 96; // largura de cada curva do fio
const FLECHA = 11; // quanto o fio cai no meio da curva
const PASSO = 32; // distância entre lâmpadas

const yFio = (x: number) => {
  const t = (x % VAO) / VAO;
  return 1 + FLECHA * 4 * t * (1 - t);
};

/** Fio de luzes coloridas estilo antigo, `largura` px de largura e 40 de altura. */
export function svgLuzes(largura: number): string {
  let defs = '<filter id="luz-brilho" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="4"/></filter>';
  CORES_LAMPADAS.forEach((c, i) => {
    defs += `<radialGradient id="luz-g${i}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".85"/></radialGradient>`;
  });
  let d = 'M0 1';
  for (let x = 2; x <= largura; x += 2) d += ` L${x} ${yFio(x).toFixed(2)}`;
  let corpo = `<path class="fio" d="${d}" fill="none" stroke-width="1.4" pathLength="1"/>`;
  let i = 0;
  for (let x = PASSO / 2; x < largura; x += PASSO, i++) {
    const inclinacao = (FLECHA * 4 * (1 - 2 * ((x % VAO) / VAO))) / VAO;
    const ang = Math.atan(inclinacao) * (180 / Math.PI) * 0.6 + (i % 2 ? 6 : -6);
    const ci = i % CORES_LAMPADAS.length;
    corpo +=
      `<g class="lampada" style="--i:${i}" transform="translate(${x} ${yFio(x).toFixed(2)}) rotate(${ang.toFixed(1)})">` +
      `<ellipse class="halo" cy="11" rx="9" ry="10" fill="${CORES_LAMPADAS[ci]}" filter="url(#luz-brilho)"/>` +
      `<rect class="soquete" x="-2.4" y="0" width="4.8" height="5" rx="1"/>` +
      `<path d="M0 4.5C4.6 4.5 5.2 10 3.6 13.6C2.6 16 1.2 17.4 0 17.6C-1.2 17.4-2.6 16-3.6 13.6C-5.2 10-4.6 4.5 0 4.5Z" fill="url(#luz-g${ci})"/>` +
      `<ellipse cx="-1.4" cy="8.5" rx=".9" ry="2" fill="#fff" opacity=".6"/></g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="40" viewBox="0 0 ${largura} 40" aria-hidden="true" focusable="false"><defs>${defs}</defs>${corpo}</svg>`;
}

/**
 * Pixel art a partir de uma grade de caracteres: cada caractere da `paleta` vira
 * um quadrado; os outros ficam transparentes. `classes` marca caracteres que
 * precisam de animação (ex.: enfeites que piscam).
 */
export function svgPixel(
  linhas: string[],
  paleta: Record<string, string>,
  escala: number,
  classes: Record<string, string> = {},
): string {
  const altura = linhas.length;
  const largura = Math.max(0, ...linhas.map((l) => l.length));
  let rects = '';
  linhas.forEach((linha, y) =>
    [...linha].forEach((ch, x) => {
      const cor = paleta[ch];
      if (!cor) return;
      const cls = classes[ch] ? ` class="${classes[ch]}" style="--i:${x + y}"` : '';
      rects += `<rect${cls} x="${x}" y="${y}" width="1.02" height="1.02" fill="${cor}"/>`;
    }),
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${largura * escala}" height="${altura * escala}" viewBox="0 0 ${largura} ${altura}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${rects}</svg>`;
}
