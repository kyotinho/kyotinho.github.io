// Números e nomes do mercado no idioma da página. Usado na faixa e em /mercado/.
import { LOCALE, formatarData, textos, type Idioma } from '../i18n';
import type { Ativo, Cotacao } from './mercado';
import { textoMudanca } from './mercadoTexto';

export function formatador(lang: Idioma) {
  const t = textos(lang);
  const num = (v: number, casas: number) =>
    v.toLocaleString(LOCALE[lang], { minimumFractionDigits: casas, maximumFractionDigits: casas });
  return {
    num,
    valor: (a: Ativo, v: number) => a.prefixo + num(v, a.casas) + (a.unidade === 'aa' ? `% ${t.faixa.aa}` : a.unidade === 'pct' ? '%' : ''),
    mudanca: (v: number | null, tipo: Ativo['variacao']) => textoMudanca(v, LOCALE[lang], tipo === 'pct' ? '%' : ` ${t.faixa.pp}`),
    rotulo: (a: Ativo) => t.mercado.curtos[a.id as keyof typeof t.mercado.curtos] ?? a.rotulo,
    nome: (a: Ativo) => t.mercado.nomes[a.id as keyof typeof t.mercado.nomes],
    /** Dia da cotação; nas séries mensais, só mês e ano. */
    data: (c: Cotacao) =>
      c.mensal
        ? new Intl.DateTimeFormat(LOCALE[lang], { month: '2-digit', year: 'numeric', timeZone: 'UTC' }).format(new Date(c.data + 'T00:00:00Z'))
        : formatarData(lang, new Date(c.data + 'T00:00:00Z'), 'curta'),
  };
}
