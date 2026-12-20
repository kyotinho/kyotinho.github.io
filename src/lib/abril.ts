// Parte pura do 1º de abril: embaralhar o menu e dividir texto em letras.

/** Fisher–Yates; se sair a mesma ordem, gira um passo (nunca devolve a ordem original com 2+ itens). */
export function embaralhar<T>(itens: T[], aleatorio: () => number): T[] {
  const r = [...itens];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  if (r.length >= 2 && r.every((x, i) => x === itens[i])) r.push(r.shift() as T);
  return r;
}

/** Divide por code point (acentos compostos e chinês ficam inteiros), mantendo espaços. */
export function partes(texto: string): string[] {
  return Array.from(texto);
}
