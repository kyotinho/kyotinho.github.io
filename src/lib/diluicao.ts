// O que acontece com o dono quando a empresa vende ações novas.
// Supõe que o dinheiro entra valendo ele mesmo, sem contar o lucro que possa gerar.

export interface Oferta {
  /** Valor da empresa antes da oferta. */
  valor: number;
  /** Ações antes da oferta, todas do dono. */
  acoes: number;
  levantado: number;
  /** Preço de cada ação nova. */
  preco: number;
}

export function depoisDaOferta({ valor, acoes, levantado, preco }: Oferta) {
  const novas = levantado / preco;
  const porAcao = (valor + levantado) / (acoes + novas);
  const parte = acoes * porAcao;
  return { novas, porAcao, parte, fatia: acoes / (acoes + novas), diferenca: parte - valor };
}
