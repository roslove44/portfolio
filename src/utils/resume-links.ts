// Relative import: next.config.ts loads this file, outside the @/ alias
import { SITE_URL, RESUMES } from "../data/constants";

// HTTP Link header for a CV PDF. PDFs have no <head>, so the canonical URL and the
// EN/FR alternates go in the header: /resume.pdf and /resume both point to /resume
export function resumeLinkHeader(locale: keyof typeof RESUMES): string {
	const en = `${SITE_URL}${RESUMES.en.route}`;
	const fr = `${SITE_URL}${RESUMES.fr.route}`;
	return [
		`<${SITE_URL}${RESUMES[locale].route}>; rel="canonical"`,
		`<${en}>; rel="alternate"; hreflang="en"`,
		`<${fr}>; rel="alternate"; hreflang="fr"`,
		`<${en}>; rel="alternate"; hreflang="x-default"`,
	].join(", ");
}
