/**
 * The tags used most, for the topic cards on the home page. A topic keeps its
 * own colour and icon wherever it stands in the count; a tag that is not
 * listed here shows its own name with a tag icon.
 */

import type { IconName } from '../components/Icon.astro';
import type { Post } from '../types';
import { NOTES_TAG } from './growth';

const KNOWN: Record<string, { label: string; icon: IconName; tile: number }> = {
  'ai-agents': { label: 'AI agents', icon: 'chat', tile: 1 },
  workflow: { label: 'Workflow', icon: 'branch', tile: 2 },
  codex: { label: 'Codex', icon: 'code', tile: 3 },
  'claude-code': { label: 'Claude Code', icon: 'stack', tile: 4 },
  'reading-notes': { label: 'Reading notes', icon: 'book', tile: 5 },
  'agent-future': { label: 'Agent future', icon: 'leaf', tile: 6 },
};

export function topTopics(posts: Post[], limit = 6) {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      if (tag !== NOTES_TAG) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts]
    // On a tie, a topic with a card of its own comes first.
    .sort(([a, x], [b, y]) => y - x || Number(b in KNOWN) - Number(a in KNOWN) || a.localeCompare(b))
    .slice(0, limit)
    .map(([tag, count]) => ({ tag, count, ...(KNOWN[tag] ?? { label: tag, icon: 'tag' as IconName, tile: 0 }) }));
}
