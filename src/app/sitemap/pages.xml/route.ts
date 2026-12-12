import { SITE_URL } from "@/data/constants";
import { routing } from "@/i18n/routing";
import { localeUrl } from "@/lib/metadata";
import { PROJECTS_BY_DATE } from "@/data/projects";
import { projectPath } from "@/lib/projects";
import { urlSetResponse, type SitemapEntry } from "@/utils/sitemap";

const staticPaths = ["", "/projects", "/blog", ...PROJECTS_BY_DATE.map((project) => projectPath(project.key))];

export function GET() {
	const entries: SitemapEntry[] = routing.locales.flatMap((locale) => staticPaths.map((path) => ({ url: localeUrl(locale, path) })));
	entries.push({ url: `${SITE_URL}/resume` }, { url: `${SITE_URL}/cv` });

	return urlSetResponse(entries);
}
