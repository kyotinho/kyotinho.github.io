import type { APIRoute, GetStaticPaths } from 'astro';
import { getNotas, type Nota } from '../../lib/notas';
import { formatarData, textos } from '../../i18n';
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
    rodapeDireita: `${(textos(nota.data.idioma).assuntos[nota.data.assunto as 'Quant']?.nome ?? nota.data.assunto).toLowerCase()}  ${formatarData(nota.data.idioma, nota.data.date, 'curta')}`,
  });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
