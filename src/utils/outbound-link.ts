// Outbound links. Links to ComptaOpen keep the referrer and carry UTM tags, so its
// analytics can credit rostand.dev and the placement of the link. Every other
// external link stays noreferrer.
const TRACKED_HOSTS = ["comptaopen.com"];

function isTracked(url: URL) {
	return TRACKED_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`));
}

export function outboundLink(href: string, placement: string): { href: string; rel: string } {
	let url: URL;
	try {
		url = new URL(href);
	} catch {
		return { href, rel: "noopener noreferrer" };
	}
	if (!isTracked(url)) return { href, rel: "noopener noreferrer" };

	url.searchParams.set("utm_source", "rostand.dev");
	url.searchParams.set("utm_medium", "referral");
	url.searchParams.set("utm_content", placement);
	return { href: url.toString(), rel: "noopener" };
}
