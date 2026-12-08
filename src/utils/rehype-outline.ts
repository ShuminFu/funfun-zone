/**
 * Rehype plugin: section links and a table of contents for every note.
 *
 * Astro lists the headings of a note for the layout, but it reads Markdown
 * headings only. Most notes here are written as raw HTML, which reaches the
 * plugins as text, so their list is empty: no table of contents, and no ID on
 * a heading to link to.
 *
 * This plugin reads both kinds in document order. It gives each raw heading
 * that has no ID one, and it stores the full list as `outline` in the
 * frontmatter that `render()` returns (`remarkPluginFrontmatter.outline`).
 *
 * A heading inside `<section data-alt-lang>` (the translation of a bilingual
 * note) is marked `alt`, so the table of contents can follow the language
 * the reader chose.
 */

import { visit } from 'unist-util-visit';
import { htmlText } from './alt-lang.ts';

export interface OutlineHeading {
  depth: number;
  slug: string;
  text: string;
  /** True for a heading in the translation of a bilingual note. */
  alt?: boolean;
}

/** Elements whose content is not page structure: a "<h2>" in there is text. */
const OPAQUE = 'script|style|pre|textarea|svg|template';
const TOKEN = new RegExp(
  `<!--[\\s\\S]*?-->|<(${OPAQUE})\\b[^>]*>|<\\/?section\\b[^>]*>|<h([1-6])\\b([^>]*)>([\\s\\S]*?)<\\/h\\2\\s*>`,
  'gi',
);
const ID_ATTR = /(?:^|\s)id\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/i;
const ANY_ID = /\sid\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;

interface State {
  /** Name of the opaque element that is open, carried across raw nodes. */
  opaque: string | null;
  /** Depth of open sections inside the translation; 0 outside it. */
  altDepth: number;
  used: Set<string>;
  headings: OutlineHeading[];
}

function slugify(text: string): string {
  const slug = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
  return slug || 'section';
}

function uniqueSlug(text: string, used: Set<string>): string {
  const base = slugify(text);
  let slug = base;
  for (let n = 1; used.has(slug); n++) slug = `${base}-${n}`;
  used.add(slug);
  return slug;
}

/** Raw HTML is split at blank lines, so `state` carries what is open. */
function outlineRaw(html: string, state: State): string {
  let out = '';
  let pos = 0;
  while (pos < html.length) {
    if (state.opaque) {
      const close = new RegExp(`<\\/${state.opaque}\\s*>`, 'i').exec(html.slice(pos));
      if (!close) break;
      const end = pos + close.index + close[0].length;
      out += html.slice(pos, end);
      pos = end;
      state.opaque = null;
      continue;
    }

    TOKEN.lastIndex = pos;
    const token = TOKEN.exec(html);
    if (!token) break;
    const [match, opaque, level, attrs, inner] = token;
    out += html.slice(pos, token.index);
    pos = token.index + match.length;

    if (opaque) {
      if (!match.endsWith('/>')) state.opaque = opaque.toLowerCase();
      out += match;
    } else if (level) {
      const text = htmlText(inner);
      const id = ID_ATTR.exec(attrs);
      let slug = id ? (id[1] ?? id[2] ?? id[3]) : '';
      if (slug || !text) {
        out += match;
      } else {
        slug = uniqueSlug(text, state.used);
        out += `<h${level}${attrs} id="${slug}">${inner}</h${level}>`;
      }
      if (slug && text) {
        state.headings.push({ depth: Number(level), slug, text, ...(state.altDepth > 0 && { alt: true }) });
      }
    } else {
      if (match.startsWith('</')) {
        if (state.altDepth > 0) state.altDepth--;
      } else if (/^<section/i.test(match)) {
        if (state.altDepth > 0) state.altDepth++;
        else if (/\sdata-alt-lang\b/i.test(match)) state.altDepth = 1;
      }
      out += match;
    }
  }
  return out + html.slice(pos);
}

function elementText(node: any): string {
  if (node.type === 'text') return node.value;
  return (node.children ?? []).map(elementText).join('');
}

export function rehypeOutline() {
  return function transformer(tree: any, file: any) {
    const state: State = { opaque: null, altDepth: 0, used: new Set(), headings: [] };

    // A new ID must not repeat one the note already uses, on any element.
    visit(tree, (node: any) => {
      if (node.type === 'element' && typeof node.properties?.id === 'string') state.used.add(node.properties.id);
      if (node.type === 'raw') {
        for (const id of node.value.matchAll(ANY_ID)) state.used.add(id[1] ?? id[2]);
      }
    });

    visit(tree, (node: any) => {
      if (node.type === 'raw') {
        node.value = outlineRaw(node.value, state);
      } else if (node.type === 'element' && /^h[1-6]$/.test(node.tagName) && !state.opaque) {
        const slug = node.properties?.id;
        const text = elementText(node).trim();
        if (typeof slug === 'string' && slug && text) {
          state.headings.push({ depth: Number(node.tagName[1]), slug, text, ...(state.altDepth > 0 && { alt: true }) });
        }
      }
    });

    file.data.astro ??= {};
    file.data.astro.frontmatter ??= {};
    file.data.astro.frontmatter.outline = state.headings;
  };
}
