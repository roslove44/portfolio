import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Metadata, ResolvingMetadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import ProjectsList from "@/components/projects/projects-list";
import { PROJECTS_BY_DATE } from "@/data/projects";
import { buildMetadataAlternates, localeUrl, buildBreadcrumbLd, PERSON_ID, WEBSITE_ID } from "@/lib/metadata";
import { buildProjectLd, projectPath } from "@/lib/projects";

async function buildCollectionLd(locale: string) {
	const t = await getTranslations({ locale, namespace: "projects" });
	const url = localeUrl(locale, "/projects");

	// Same order as the page, each item pointing to its project page
	const items = PROJECTS_BY_DATE.map((project, index) => ({
		"@type": "ListItem",
		position: index + 1,
		url: localeUrl(locale, projectPath(project.key)),
		item: buildProjectLd(project, locale, t(`${project.key}.name` as never), t(`${project.key}.summary` as never)),
	}));

	return {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		"@id": `${url}#collectionpage`,
		url,
		inLanguage: locale === "fr" ? "fr" : "en",
		name: t("pageTitle"),
		isPartOf: { "@id": WEBSITE_ID },
		about: { "@id": PERSON_ID },
		mainEntity: {
			"@type": "ItemList",
			numberOfItems: items.length,
			itemListElement: items,
		},
	};
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }, parent: ResolvingMetadata): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "projects" });
	const tm = await getTranslations({ locale, namespace: "metadata" });
	const url = localeUrl(locale, "/projects");
	const title = t("pageTitle");
	const description = tm("projectsDescription");
	const parentImages = (await parent).openGraph?.images || [];

	return {
		title,
		description,
		robots: { index: true, follow: true },
		alternates: buildMetadataAlternates(locale, "/projects"),
		openGraph: {
			type: "website",
			title,
			description,
			url,
			siteName: "Rostand MIGAN",
			images: parentImages,
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: parentImages,
		},
	};
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params;
	setRequestLocale(locale);

	const t = await getTranslations("projects");
	const th = await getTranslations("header");
	const collectionLd = await buildCollectionLd(locale);
	const breadcrumbLd = buildBreadcrumbLd(locale, "/projects", [
		{ name: th("home"), path: "" },
		{ name: t("pageTitle") },
	]);

	return (
		<section className="py-8">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
			/>
			<Link
				href="/"
				className="mb-6 inline-flex items-center gap-1 text-sm text-text-secondary transition-colors hover:text-accent"
			>
				<ArrowLeft size={14} />
				<span>{t("backHome")}</span>
			</Link>

			<ProjectsList />
		</section>
	);
}
