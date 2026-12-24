import { siteConfig } from '../config';

/**
 * The one display format for a date on the site: "November 20, 2026",
 * in the site's display zone. Cards, list rows and the post page all use it.
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: siteConfig.timezone,
  });
}
