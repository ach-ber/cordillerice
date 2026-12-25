import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un carnet de bord = un dossier src/content/carnets/NN/ contenant index.md + les images.
const carnets = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/carnets', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      numero: z.number(),
      date: z.coerce.date(),
      lieu: z.string(),
      couverture: image().optional(),
      pages: z.array(image()).default([]),
    }),
});

// Une publication = un dossier src/content/publications/NN/ (images d'un post Instagram).
const publications = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/publications', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      ordre: z.number(),
      legende: z.string().optional(),
      images: z.array(image()).min(1),
    }),
});

export const collections = { carnets, publications };
