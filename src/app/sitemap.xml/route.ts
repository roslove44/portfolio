import { SITE_URL } from "@/data/constants";
import { sitemapIndexResponse } from "@/utils/sitemap";

const scopes = ["pages", "blog"];

export function GET() {
	return sitemapIndexResponse(scopes.map((scope) => ({ url: `${SITE_URL}/sitemap/${scope}.xml` })));
}
