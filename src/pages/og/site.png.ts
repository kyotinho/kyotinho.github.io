import type { APIRoute } from 'astro';
import { gerarOg } from '../../lib/og';

export const GET: APIRoute = async () => {
  const png = await gerarOg({
    comando: 'cat leia-me.txt',
    titulo: 'Blog do Kyoto',
    subtitulo: 'Estudos e anotações do William: quant, finanças, economia, matemática, computação e hobbies.',
    rodapeDireita: 'quant  finanças  economia  matemática  computação  hobbies',
  });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
