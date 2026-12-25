// Texto de uma variação, igual no build e no navegador (sem depender dos textos do site).
export type Direcao = 'sobe' | 'desce' | 'igual';

/** "▲ 1,91%", "▼ 0,40%", "0,00%"; o sinal +/− vai junto para não depender só da seta e da cor. */
export function textoMudanca(v: number | null, locale: string, sufixo: string): { texto: string; direcao: Direcao } {
  if (v === null) return { texto: '', direcao: 'igual' };
  const n = Math.abs(v).toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (v === 0) return { texto: n + sufixo, direcao: 'igual' };
  return v > 0 ? { texto: `▲ +${n}${sufixo}`, direcao: 'sobe' } : { texto: `▼ −${n}${sufixo}`, direcao: 'desce' };
}
