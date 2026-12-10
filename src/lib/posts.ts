import { getCollection } from 'astro:content';

/** Published posts, newest first. Drafts show only in `astro dev`. */
export async function getPosts() {
  const posts = await getCollection('writing', (p) => import.meta.env.DEV || !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date, style: 'short' | 'long' = 'short') {
  return date.toLocaleDateString('en-US', style === 'short'
    ? { month: 'short', year: 'numeric', timeZone: 'UTC' }
    : { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function readingMinutes(body = '') {
  return Math.max(1, Math.round(body.split(/\s+/).length / 230));
}
