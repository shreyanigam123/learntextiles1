import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['Fiber Science', 'Weaving & Structures', 'Dyeing & Finishing', 'Testing & QC']),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    level: z.string(),
    duration: z.string(),
    priceLabel: z.string(),
    status: z.enum(['Waitlist', 'Coming Soon', 'Open']),
    checkoutUrl: z.string().optional(),
  }),
});

export const collections = { blog, courses };
