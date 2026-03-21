import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    technologies: z.array(z.string()),
    github: z.string().optional(),
    url: z.string().optional(),
    publishDate: z.date().optional(),
    slug: z.string().optional(),
    date: z.date().optional(),
    image: image().optional(),
    projectPlace: z.string().optional(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: () => z.object({
    position: z.string(),
    company: z.string(),
    date: z.date(),
    description: z.string(),
    technologies: z.array(z.string()),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: () => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    category: z.string(),
    tags: z.array(z.string()),
    readingTime: z.string().optional(),
  }),
});

export const collections = { projects, experience, blog };
