// Reads a content collection without its drafts.
// A page with `draft: true` in its Markdown file is shown only in the local preview (npm run dev).
// In a real build it does not exist: no page, no sitemap line, no search entry, no link.
// The one exception is the private test site that Dr Sriram reviews: it sets PUBLIC_SHOW_DRAFTS=true as a
// Cloudflare build variable so he can read the drafts. NEVER set that variable on the real website.
import { getCollection, type CollectionKey } from 'astro:content';

export const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';

export async function live<C extends CollectionKey>(name: C) {
  const all = await getCollection(name);
  return all.filter((e) => showDrafts || !(e.data as { draft?: boolean }).draft);
}
