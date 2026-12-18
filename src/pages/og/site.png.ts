import type { APIRoute } from 'astro';
import { gerarOg } from '../../lib/og';

export const GET: APIRoute = async () => {
  const png = await gerarOg({
    comando: 'cat leia-me.txt',
    titulo: 'Notas sobre mercados, código e o resto.',
    subtitulo: 'Por William: quant, finanças, economia, computação e o que mais aparecer pelo caminho.',
    rodapeDireita: 'quant  finanças  economia  computação  vida',
  });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
