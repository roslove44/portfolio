import type { Project } from "@/data/projects";
import { SITE_URL, STACK_CATEGORIES, PROJECT_TECHS, type Tech } from "@/data/constants";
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

const CATEGORY_ORDER = Object.keys(STACK_CATEGORIES);

function findTech(name: string): { category: string; tech: Tech } {
	for (const [category, techs] of Object.entries(STACK_CATEGORIES)) {
		const tech = techs.find((t) => t.name === name);
		if (tech) return { category, tech };
	}
	const extra = PROJECT_TECHS[name];
	if (extra) return { category: extra.category, tech: { name, key: extra.key } };
	// Unknown tech: listed under tools/, without a description
	return { category: "tools", tech: { name, key: "" } };
}

/**
 * A project's stack grouped by category, in the order of the stack section (frontend/, backend/, database/…).
 * Folders only show the layers of a site or an app: a tool (library, script) or a single-layer project
 * gets one group without category, still in that order.
 */
export function groupStack(project: Project): { category?: string; techs: Tech[] }[] {
	const groups = new Map<string, Tech[]>();
	for (const name of project.stack) {
		const { category, tech } = findTech(name);
		groups.set(category, [...(groups.get(category) ?? []), tech]);
	}
	const sorted = [...groups]
		.sort(([a], [b]) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b))
		.map(([category, techs]) => ({ category, techs }));
	if (project.type !== "tool" && sorted.length > 1) return sorted;
	return [{ techs: sorted.flatMap((group) => group.techs) }];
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
