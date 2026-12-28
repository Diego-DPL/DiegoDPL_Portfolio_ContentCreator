import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  diario: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/diario' }),
    schema: z.object({
      titulo: z.string(), resumen: z.string(), fecha: z.coerce.date(), lugar: z.string(), foto: z.string(), alt: z.string(),
      pieza: z.string().optional(), // id de la película con la que se relaciona
      borrador: z.boolean().default(false), // los borradores no salen en la web publicada
    }),
  }),
};
