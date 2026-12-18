import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { textos } from '../i18n';
import { getNotas } from '../lib/notas';

export const GET: APIRoute = async (context) => {
  const notas = await getNotas();
  const t = textos('pt');
  return rss({
    title: t.meta.titulo,
    description: t.meta.descricao,
    site: context.site!,
    items: notas.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.date,
      link: `/notas/${n.id}/`,
      categories: [n.data.assunto, ...n.data.tags],
    })),
    customData: '<language>pt-br</language>',
  });
};
