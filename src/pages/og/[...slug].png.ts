import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts } from '../../lib/posts';
import { ogImage } from '../../lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  return [
    { params: { slug: 'home' }, props: { title: 'I build AI agents that do real work, and write about making them reliable.', kicker: 'AI Engineer · New York' } },
    ...posts.map((p) => ({ params: { slug: p.id }, props: { title: p.data.title, kicker: 'Writing' } })),
  ];
};

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await ogImage(props as { title: string; kicker: string })), {
    headers: { 'Content-Type': 'image/png' },
  });
