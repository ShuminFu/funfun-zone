/**
 * The second language of a bilingual note.
 *
 * A bilingual note keeps its translation in `<section lang="en" data-alt-lang>`
 * inside the body, and a reader switches to it with the language control at the
 * top of the note. The translated title is the section's
 * `<p class="alt-title">`. Layouts and search read both from here, so the
 * page title, the tab title and search can follow the language the reader chose.
 */

const ALT_SECTION = /<section\b([^>]*\bdata-alt-lang\b[^>]*)>([\s\S]*?)<\/section>/i;
const ALT_TITLE = /<p\b[^>]*\bclass="[^"]*\balt-title\b[^"]*"[^>]*>([\s\S]*?)<\/p>/i;

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** Text of an HTML fragment: tags removed, common entities decoded. */
export function htmlText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => ENTITIES[name.toLowerCase()] ?? match)
    .replace(/\s+/g, ' ')
    .trim();
}

export interface AltLanguage {
  /** BCP 47 tag of the translation, for example "en". */
  lang: string;
  /** The translated title, when the note gives one. */
  title?: string;
}

export function altLanguage(body: string): AltLanguage | undefined {
  const section = ALT_SECTION.exec(body);
  if (!section) return undefined;
  const lang = /\blang="([^"]+)"/i.exec(section[1])?.[1] ?? 'en';
  const title = ALT_TITLE.exec(section[2]);
  return { lang, title: title ? htmlText(title[1]) || undefined : undefined };
}
