export const LONG_DATE: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" };

/**
 * Formats a YYYY-MM-DD date in the page language.
 * Done in UTC: these dates are calendar days, so the day shown never shifts with the server's or the reader's time zone,
 * and the server and browser renders of a client component always match.
 */
export function formatDate(date: string, locale: string, options: Intl.DateTimeFormatOptions): string {
	return new Date(date).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", { ...options, timeZone: "UTC" });
}
