import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const releaseAssetSchema = z.object({
  name: z.string(),
  url: z.string().url(),
  size: z.number().int().nonnegative(),
  target: z.string(),
});

const releaseSchema = z.object({
  tag: z.string(),
  name: z.string(),
  publishedAt: z.string(),
  url: z.string().url(),
  assets: z.array(releaseAssetSchema).default([]),
});

const apps = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/apps' }),
  schema: z.object({
    name: z.string(),
    icon: z.string().optional(),
    monogram: z.string().optional(),
    tagline: z.string(),
    description: z.string(),
    platform: z.enum(['web', 'android', 'desktop', 'cli']),
    platforms: z.array(z.enum(['web', 'android', 'linux', 'macos', 'windows', 'cli'])).min(1),
    category: z.string(),
    status: z.enum(['produccion', 'beta', 'alpha', 'en-desarrollo']),
    featured: z.boolean().default(false),
    repo: z.string(),
    repoUrl: z.string().url(),
    liveUrl: z.string().url().optional(),
    license: z.string().optional(),
    stack: z.array(z.string()).min(1),
    highlights: z.array(z.string()).min(1),
    installNotes: z.string().optional(),
    updatedAt: z.string(),
    release: releaseSchema.optional(),
  }),
});

export const collections = { apps };
