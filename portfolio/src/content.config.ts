import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(["professional", "independent", "research", "community"]),
    tech: z.array(z.string()),
    featured: z.boolean().default(false),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/research" }),
  schema: z.object({
    title: z.string(),
    abstract: z.string(),
    status: z.enum(["published", "accepted", "submitted", "ongoing"]),
    authors: z.array(z.string()),
    tech: z.array(z.string()).default([]),
    venue: z.string().optional(),
    doi: z.string().url().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { projects, research };
