// Cripto e ouro ao vivo: pergunta à Binance (dados públicos, sem chave) a cada minuto,
// só com a página visível. Se falhar, ficam os números do build.
import { textoMudanca } from './mercadoTexto';

const PARES: Record<string, { id: string; casas: number }> = {
  BTCUSDT: { id: 'btc', casas: 0 },
  ETHUSDT: { id: 'eth', casas: 2 },
  PAXGUSDT: { id: 'ouro', casas: 2 },
};
const URL_API = `https://data-api.binance.vision/api/v3/ticker/tradingDay?symbols=${encodeURIComponent(JSON.stringify(Object.keys(PARES)))}`;

export function iniciarAoVivo(): void {
  if (!document.querySelector('[data-valor="btc"], [data-valor="eth"], [data-valor="ouro"]')) return;
  const locale = document.documentElement.lang;
  let ultima = 0;

  const atualizar = async () => {
    if (document.hidden || Date.now() - ultima < 55_000) return;
    ultima = Date.now();
    try {
      const r = await fetch(URL_API, { signal: AbortSignal.timeout(8000), referrerPolicy: 'no-referrer' });
      if (!r.ok) return;
      for (const q of (await r.json()) as { symbol: string; lastPrice: string; openPrice: string }[]) {
        const par = PARES[q.symbol];
        const preco = Number(q.lastPrice);
        const abertura = Number(q.openPrice);
        if (!par || !(preco > 0) || !(abertura > 0)) continue;
        const valor = 'US$ ' + preco.toLocaleString(locale, { minimumFractionDigits: par.casas, maximumFractionDigits: par.casas });
        document.querySelectorAll(`[data-valor="${par.id}"]`).forEach((e) => (e.textContent = valor));
        // No dia, contra a abertura; no mês e no ano (só em /mercado/), contra a base de cada um.
        document.querySelectorAll<HTMLElement>(`[data-dia="${par.id}"], [data-desde="${par.id}"]`).forEach((e) => {
          const m = textoMudanca(Number(((preco / Number(e.dataset.base ?? abertura) - 1) * 100).toFixed(2)) || 0, locale, '%');
          e.textContent = m.texto;
          e.classList.remove('sobe', 'desce', 'igual');
          e.classList.add(m.direcao);
        });
        const hoje = new Date().toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });
        document.querySelectorAll(`[data-data="${par.id}"]`).forEach((e) => (e.textContent = hoje));
        document.querySelectorAll<HTMLElement>(`[data-ao-vivo="${par.id}"]`).forEach((e) => (e.hidden = false));
      }
      dispatchEvent(new CustomEvent('mercado-mudou'));
    } catch {}
  };

  atualizar();
  setInterval(atualizar, 60_000);
  document.addEventListener('visibilitychange', atualizar);
}
