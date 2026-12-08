// Content collections: every page's text lives in a Markdown file in the active site's folder
// (src/sites/<siteId>/content/...). The facts at the top of each file are checked when the site is built,
// so a page cannot be published with a missing title, description, author or review date.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { clinic } from './site';

const base = (folder: string) => `./src/sites/${clinic.siteId}/content/${folder}`;

// A date written as 2026-12-08 in the file.
const day = z.coerce.date();

// Plain pages (about, contact, services overview and so on).
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: base('pages') }),
  schema: z.object({
    title: z.string().max(60, 'Title is longer than 60 characters; Google cuts it off'),
    description: z.string().min(50).max(155, 'Description is longer than 155 characters; Google cuts it off'),
    heading: z.string().optional(), // the page's main heading, if different from the title
    intro: z.string().optional(), // one or two plain sentences under the heading
    updated: day, // used as the sitemap "last changed" date; change it when the text changes
    order: z.number().default(100),
  }),
});

// Medical pages: one per service or condition (Phase B and D). Author and reviewer are required.
const medicalFields = {
  title: z.string().max(60),
  description: z.string().min(50).max(155),
  heading: z.string().optional(),
  intro: z.string().optional(),
  author: z.string(), // e.g. "Dr Sriram Shankar"
  reviewer: z.string(), // the doctor who checked the medical statements
  reviewed: day, // date of that review, shown on the page
  updated: day,
  order: z.number().default(100),
};

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: base('services') }),
  schema: z.object(medicalFields),
});

// Patient education articles.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: base('articles') }),
  schema: z.object({ ...medicalFields, published: day }),
});

export const collections = { pages, services, articles };
