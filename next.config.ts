import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { RESUMES } from "./src/data/constants";
import { resumeLinkHeader } from "./src/utils/resume-links";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
	// The static CV files point search engines to /resume and /cv, the URLs listed in the sitemap
	async headers() {
		return (["en", "fr"] as const).map((locale) => ({
			source: `/${RESUMES[locale].file}`,
			headers: [{ key: "Link", value: resumeLinkHeader(locale) }],
		}));
	},
};

export default withNextIntl(nextConfig);
