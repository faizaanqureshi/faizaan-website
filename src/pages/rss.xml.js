import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: 'Faizaan Qureshi',
    description: 'Notes on building AI agents that hold up in production.',
    site: context.site,
    items: posts.filter((p) => !p.data.draft).map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/writing/${p.id}/`,
    })),
  });
}
