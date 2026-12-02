import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    repository: z.string(),
    demo: z.string().optional(),
    order: z.number(),
    stack: z.array(z.string()),
  }),
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '*.md' }),
  schema: z.object({ title: z.string(), description: z.string(), draft: z.boolean().default(false) }),
});

export const collections = { work, notes };
