import talks from '../content/talks/talks.json';

/** All talks and podcasts, newest first. */
export const sortedTalks = [...talks].sort((a, b) => b.date.localeCompare(a.date));

/** Format a talk's date as a month and year, such as "Jul 2026". */
export function formatTalkMonth(date: string): string {
    return new Date(date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
