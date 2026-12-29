import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ASSUNTOS, TIPOS } from './config';
import { IDIOMAS } from './i18n/idiomas';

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
    // O que a pessoa quer ao abrir a nota: entender, aprender, fazer ou consultar. Não aparece no site.
    tipo: z.enum(TIPOS).optional(),
    // Notas para ler antes e para continuar (nome do arquivo, sem .mdx).
    antes: z.array(z.string()).default([]),
    depois: z.array(z.string()).default([]),
    // Como a IA foi usada. Aparece pequeno no rodapé da nota; sem isto, nada aparece.
    ia: z.string().optional(),
    // Língua em que a nota foi escrita (o site mostra a nota com a interface do idioma do visitante).
    idioma: z.enum(IDIOMAS).default('pt'),
    // Fixa a nota no bloco de destaque da página inicial (senão, a mais nova fica em destaque).
    destaque: z.boolean().default(false),
    // Rascunhos não são publicados (veja src/lib/notas.ts).
    draft: z.boolean().default(false),
  }),
});

export const collections = { notas };
