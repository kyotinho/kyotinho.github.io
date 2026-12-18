// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://kyotinho.github.io',
  trailingSlash: 'always',
  // Mantém os espaços entre elementos inline (o padrão do Astro 7 remove).
  compressHTML: true,
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/og/') })],
  markdown: {
    // O processador padrão do Astro 7 (Sätteri) não tem fórmulas; o pipeline
    // remark/rehype tem, com remark-math + KaTeX.
    processor: unified({
      remarkPlugins: [
        // `$` sozinho NÃO abre fórmula, para "R$ 10" e "US$ 5" ficarem como texto.
        // Fórmula inline: $$x$$ no meio da frase. Em bloco: $$ em linha própria.
        [remarkMath, { singleDollarTextMath: false }],
      ],
      rehypePlugins: [[rehypeKatex, { strict: 'ignore', output: 'htmlAndMathml' }]],
      remarkRehype: { footnoteLabel: 'Notas de rodapé', footnoteBackLabel: 'Voltar ao texto' },
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'vitesse-dark' },
      defaultColor: false,
      wrap: false,
    },
  },
});
