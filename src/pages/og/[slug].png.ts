import type { APIRoute, GetStaticPaths } from 'astro';
import { getNotas, dataCurta, type Nota } from '../../lib/notas';
import { gerarOg } from '../../lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
  const notas = await getNotas();
  return notas.map((nota) => ({ params: { slug: nota.id }, props: { nota } }));
};

export const GET: APIRoute = async ({ props }) => {
  const { nota } = props as { nota: Nota };
  const png = await gerarOg({
    comando: `cat notas/${nota.id}.mdx`,
    titulo: nota.data.title,
    subtitulo: nota.data.description,
    rodapeDireita: `${nota.data.assunto.toLowerCase()}  ${dataCurta(nota.data.date)}`,
  });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
