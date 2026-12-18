import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ASSUNTOS } from './config';

const nomes = ASSUNTOS.map((a) => a.nome) as [string, ...string[]];

const notas = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notas' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    assunto: z.enum(nomes),
    tags: z.array(z.string()).default([]),
    // Rascunhos não são publicados (veja src/lib/notas.ts).
    draft: z.boolean().default(false),
  }),
});

export const collections = { notas };
