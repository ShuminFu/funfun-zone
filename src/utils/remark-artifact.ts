/**
 * Remark Artifact Plugin
 *
 * Puts a whole web page, such as an artifact made with Claude, in a note as a
 * live window. The page is a folder in public/artifacts/ with an index.html.
 * Requires remark-directive to be loaded first.
 *
 * Syntax, on a line of its own:
 * ::artifact{src=big-ideas-2027}
 * ::artifact[Another title]{src=big-ideas-2027 height=560}
 *
 * Without a label the window takes the page's own <title>. `height` is the
 * window's height in the note, in px. components/ArtifactWindow.astro holds
 * the style and what the buttons do.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { visit } from 'unist-util-visit';
import type { Root } from 'mdast';

const ROOT = join(process.cwd(), 'public/artifacts');

export function remarkArtifact() {
  return (tree: Root, file: any) => {
    visit(tree, (node: any) => {
      if (node.type !== 'leafDirective' || node.name !== 'artifact') return;

      const slug = node.attributes?.src ?? '';
      const index = join(ROOT, slug, 'index.html');
      if (!/^[a-z0-9-]+$/.test(slug) || !existsSync(index)) {
        file.fail(`::artifact{src=${slug}} needs a page at public/artifacts/${slug || '<name>'}/index.html`, node);
      }

      const label = node.children?.map((child: any) => child.value ?? '').join('');
      const page = readFileSync(index, 'utf8').match(/<title>([^<]*)<\/title>/i)?.[1];
      const title = label ? escapeHtml(label) : page?.trim();
      if (!title) file.fail(`public/artifacts/${slug}/index.html has no <title>, and the directive has no label`, node);

      const height = Math.max(320, Number(node.attributes?.height) || 640);
      node.type = 'html';
      node.children = undefined;
      node.value = windowHtml(`/artifacts/${slug}/`, title!, height);
    });
  };
}

// The link works without JavaScript. The buttons need it, so they start hidden.
function windowHtml(url: string, title: string, height: number): string {
  return `<figure class="artifact not-prose" style="--artifact-height:${height}px">
<div class="artifact-window" aria-label="${title}">
<div class="artifact-bar">
<span class="artifact-kind">Artifact</span><span class="artifact-title">${title}</span>
<a class="artifact-btn" href="${url}" target="_blank" rel="noopener" aria-label="Open in a new tab" title="Open in a new tab">${icon('M8.5 4.63H6.63a2 2 0 0 0-2 2v6.74a2 2 0 0 0 2 2h6.74a2 2 0 0 0 2-2V11.5M11.5 4.63h3.87V8.5M15.37 4.63 9.5 10.5')}</a>
<button class="artifact-btn" type="button" data-artifact-open aria-label="Open large" title="Open large" hidden>${icon('M11.75 4.63h3.62v3.62M8.25 15.37H4.63v-3.62M15.37 4.63l-4.5 4.5M4.63 15.37l4.5-4.5')}</button>
<button class="artifact-btn" type="button" data-artifact-close aria-label="Close" title="Close" hidden>${icon('m4.63 4.63 10.74 10.74M15.37 4.63 4.63 15.37')}</button>
</div>
<iframe src="${url}" title="${title}" loading="lazy" allow="fullscreen; clipboard-write"></iframe>
<button class="artifact-cover" type="button" data-artifact-open hidden><span>Open artifact</span></button>
</div>
</figure>`;
}

function icon(path: string): string {
  return `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${path}"/></svg>`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default remarkArtifact;
