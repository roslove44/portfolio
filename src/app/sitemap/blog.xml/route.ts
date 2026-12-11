import { routing } from "@/i18n/routing";
import { getBlogPosts } from "@/lib/blog";
import { localeUrl } from "@/lib/metadata";
import { urlSetResponse, type SitemapEntry } from "@/utils/sitemap";

export function GET() {
	const entries: SitemapEntry[] = routing.locales.flatMap((locale) =>
		getBlogPosts(locale).map((post) => ({
			url: localeUrl(locale, `/blog/${post.slug}`),
			lastModified: post.updatedAt ?? post.date,
		}))
	);

	return urlSetResponse(entries);
}
