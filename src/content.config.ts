import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['Released', 'Research in progress', 'Prototype', 'Simulator']),
    category: z.enum(['product', 'research', 'systems']),
    draft: z.boolean().default(false),
    order: z.number().int().nonnegative(),
    role: z.string(),
    researchFocus: z.string().optional(),
    experiment: z.string().optional(),
    cover: z.object({
      path: z.string().startsWith('/images/'),
      alt: z.string(),
      caption: z.string(),
    }),
    links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    demo: z.object({ label: z.string(), path: z.string().startsWith('/experiments/') }).optional(),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/research' }),
});

export const collections = { projects, research };
