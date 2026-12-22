import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const emptyToUndefined = (value: unknown) => {
  if (value === '' || value === null) return undefined;
  if (typeof value === 'string' && value.trim() === '') return undefined;
  return value;
};

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      author: z.string().default('Team'),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      image: image().optional(),
      imageAlt: z.preprocess(emptyToUndefined, z.string().optional()),
      sourceUrl: z.preprocess(emptyToUndefined, z.string().url().optional()),
      sourceName: z.preprocess(emptyToUndefined, z.string().optional()),
    }),
});

export const collections = { blog };
