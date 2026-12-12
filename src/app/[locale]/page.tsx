import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Hero from "@/components/sections/hero";
import Stack from "@/components/sections/stack";
import Activity from "@/components/sections/activity";
import Projects from "@/components/sections/projects";
import Resume from "@/components/sections/resume";
import Blog from "@/components/sections/blog";
import { buildMetadataAlternates, localeUrl, buildAvatarImageObject, AVATAR_ID, PERSON_ID, WEBSITE_ID } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
	const { locale } = await params;
	return {
		alternates: buildMetadataAlternates(locale),
	};
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params;
	setRequestLocale(locale);

	const tm = await getTranslations({ locale, namespace: "metadata" });
	const url = localeUrl(locale);
	const profilePageLd = {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		"@id": `${url}#profilepage`,
		url,
		inLanguage: locale === "fr" ? "fr" : "en",
		name: tm("title"),
		primaryImageOfPage: buildAvatarImageObject(),
		image: { "@id": AVATAR_ID },
		mainEntity: { "@id": PERSON_ID },
		about: { "@id": PERSON_ID },
		isPartOf: { "@id": WEBSITE_ID },
	};

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageLd) }}
			/>
			<Hero />
			<Stack />
			<Activity />
			<Projects />
			<Blog />
			<Resume />
		</>
	);
}
