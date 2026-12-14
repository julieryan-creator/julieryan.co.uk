import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files starting with "_" (the templates) are ignored by every collection.
const entries = (base: string) => glob({ pattern: '**/[^_]*.md', base });

const projects = defineCollection({
  loader: entries('./src/content/projects'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(140),
      status: z.enum(['live', 'in-progress', 'archived']),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      repo: z.url().optional(),
      demo: z.url().optional(),
      thumbnail: image().optional(),
      thumbnailAlt: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const writing = defineCollection({
  loader: entries('./src/content/writing'),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(200),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const now = defineCollection({
  loader: glob({ pattern: 'now.md', base: './src/content' }),
  schema: z.object({
    updated: z.coerce.date(),
  }),
});

export const collections = { projects, writing, now };
