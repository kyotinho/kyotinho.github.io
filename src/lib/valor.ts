// Valor de uma empresa cujo lucro cresce sempre no mesmo ritmo e vai todo para os donos
// (Gordon e Shapiro, 1956). `lucro` é o do próximo ano.
export function valorPerpetuo({ lucro, retorno, crescimento }: { lucro: number; retorno: number; crescimento: number }) {
  return crescimento >= retorno ? Infinity : lucro / (retorno - crescimento);
}
