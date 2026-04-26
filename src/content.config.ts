import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const moviesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/movies' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    rating: z.number().min(0).max(10).optional(),
    poster: z.string().optional(),
    watched: z.boolean().default(false),
    genre: z.array(z.string()).default([]),
    director: z.array(z.string()).default([]),
    duration: z.number().optional(),
  }),
});

const gamesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    console: z.string(),
    physical: z.boolean(),
    rating: z.number().min(0).max(10).optional(),
    cover: z.string().optional(),
    completed: z.boolean().default(false),
  }),
});

export const collections = {
  movies: moviesCollection,
  games: gamesCollection,
};
