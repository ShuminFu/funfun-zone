/** Notes in the order given, cut into groups that share a month: "December 2026". */

import { siteConfig } from '../config';
import type { Post } from '../types';

const month = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', timeZone: siteConfig.timezone });

export function byMonth(posts: Post[]): { label: string; posts: Post[] }[] {
  const groups: { label: string; posts: Post[] }[] = [];
  for (const post of posts) {
    const label = month.format(post.data.planted);
    const last = groups[groups.length - 1];
    if (last?.label === label) last.posts.push(post);
    else groups.push({ label, posts: [post] });
  }
  return groups;
}
