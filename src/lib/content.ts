// Reads a content collection without its drafts.
// A page with `draft: true` in its Markdown file is shown only in the local preview (npm run dev).
// In a real build it does not exist: no page, no sitemap line, no search entry, no link.
import { getCollection, type CollectionKey } from 'astro:content';

export const showDrafts = import.meta.env.DEV;

export async function live<C extends CollectionKey>(name: C) {
  const all = await getCollection(name);
  return all.filter((e) => showDrafts || !(e.data as { draft?: boolean }).draft);
}
