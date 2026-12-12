import type { Project } from "@/data/projects";
import { SITE_URL } from "@/data/constants";
import { localeUrl, PERSON_ID } from "@/lib/metadata";
import { getImageSize } from "@/lib/image-sizes";

export function projectPath(key: string): string {
	return `/projects/${key}`;
}

/** Cover of a project: its path in public/, its absolute URL and, when measured, its size */
export function projectCover(project: Project) {
	if (!project.cover) return undefined;
	const src = `/projects/${project.key}/${project.cover}`;
	return { src, url: `${SITE_URL}${src}`, ...getImageSize(src) };
}

const TYPE_TO_SCHEMA: Record<string, string> = {
	saas: "SoftwareApplication",
	app: "SoftwareApplication",
	tool: "SoftwareApplication",
	website: "WebSite",
};

/** schema.org entity of a project, shared by the list of the projects page and the project page */
export function buildProjectLd(project: Project, locale: string, name: string, description: string) {
	const schemaType = TYPE_TO_SCHEMA[project.type] ?? "CreativeWork";
	const itemUrl = project.live ?? project.github;

	return {
		"@type": schemaType,
		"@id": `${localeUrl(locale, projectPath(project.key))}#project`,
		name,
		description,
		...(itemUrl && { url: itemUrl }),
		...(project.date && { dateCreated: project.date }),
		...(schemaType === "SoftwareApplication" && {
			applicationCategory: "BusinessApplication",
			operatingSystem: "Web",
		}),
		author: { "@id": PERSON_ID },
	};
}
