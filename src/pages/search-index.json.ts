/**
 * /search-index.json: the body text of every note, for site search.
 *
 * The search panel ships titles, summaries and tags with each page. Body text
 * is much larger, so it lives here and the panel fetches it the first time a
 * reader opens search.
 */

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { searchableText } from '../utils/reading';

export const GET: APIRoute = async () => {
  const posts = await getCollection('posts', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  const pages = await getCollection('pages', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  const bodies: Record<string, string> = {};
  for (const post of posts) bodies[`/posts/${post.id}/`] = searchableText(post.body || '');
  for (const page of pages) bodies[`/${page.id}/`] = searchableText(page.body || '');
  return new Response(JSON.stringify(bodies), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
