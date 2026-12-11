export type SitemapEntry = {
	url: string;
	lastModified?: string | Date;
};

const XML_HEADER = '<?xml version="1.0" encoding="UTF-8"?>';
const NAMESPACE = "http://www.sitemaps.org/schemas/sitemap/0.9";

function escapeXml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

function toLastmod(value: string | Date): string {
	return value instanceof Date ? value.toISOString() : value;
}

function renderEntry(tag: "url" | "sitemap", { url, lastModified }: SitemapEntry): string {
	const loc = `<loc>${escapeXml(url)}</loc>`;
	const mod = lastModified ? `<lastmod>${toLastmod(lastModified)}</lastmod>` : "";
	return `<${tag}>${loc}${mod}</${tag}>`;
}

function xmlResponse(body: string): Response {
	return new Response(body, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
		},
	});
}

export function urlSetResponse(entries: SitemapEntry[]): Response {
	const urls = entries.map((entry) => renderEntry("url", entry)).join("");
	return xmlResponse(`${XML_HEADER}<urlset xmlns="${NAMESPACE}">${urls}</urlset>`);
}

export function sitemapIndexResponse(entries: SitemapEntry[]): Response {
	const sitemaps = entries.map((entry) => renderEntry("sitemap", entry)).join("");
	return xmlResponse(`${XML_HEADER}<sitemapindex xmlns="${NAMESPACE}">${sitemaps}</sitemapindex>`);
}
