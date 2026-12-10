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
    draft: z.boolean().default(false), // true: shown only in local preview, never built (see src/lib/content.ts)
  }),
});

// Medical pages: one per service or condition (Phase B and D). Author and reviewer are required.
const medicalFields = {
  title: z.string().max(60),
  description: z.string().min(50).max(155),
  heading: z.string().optional(),
  intro: z.string().optional(),
  author: z.string(), // e.g. "Dr Sriram Shankar"
  reviewer: z.string().optional(), // the doctor who checked the medical statements
  reviewed: day.optional(), // date of that review, shown on the page
  updated: day,
  order: z.number().default(100),
  // A draft is shown only in local preview and is never built, so unreviewed medical text cannot go live.
  draft: z.boolean().default(false),
};
// A page that is not a draft must name who reviewed it and when.
const reviewed = (d: { draft: boolean; reviewer?: string; reviewed?: Date }) => d.draft || (!!d.reviewer && !!d.reviewed);
const reviewedMessage = { message: 'A medical page that is not a draft needs a reviewer and a reviewed date' };

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: base('services') }),
  schema: z.object(medicalFields).refine(reviewed, reviewedMessage),
});

// Patient education articles.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: base('articles') }),
  // topic: which group the article sits in on the Patient education page (see src/sites/<site>/patient-education.ts).
  schema: z.object({
    ...medicalFields,
    published: day,
    topic: z.enum(['journey', 'approach', 'conditions', 'clinic']).default('clinic'),
    // "Key takeaways": 2 to 5 short points shown in a box at the top. They may only repeat what the article says.
    takeaways: z.array(z.string().min(10).max(200)).min(2).max(5).optional(),
    // "Next step": links shown at the end. A link to a service page or article that is still a draft is hidden
    // until that page is published (see src/components/NextStep.astro), so no link ever leads to a missing page.
    nextSteps: z.array(z.object({ label: z.string().min(3).max(80), href: z.string().startsWith('/') })).max(4).default([]),
  }).refine(reviewed, reviewedMessage),
});

export const collections = { pages, services, articles };
