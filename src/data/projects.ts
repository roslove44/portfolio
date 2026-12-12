import type { Project } from "@/types/project";
export type { Project, ProjectType } from "@/types/project";
export { PROJECT_TYPES } from "@/types/project";

export const HIGHLIGHTED_PROJECTS: Project[] = [
	{
		key: "comptaopen",
		type: "saas",
		status: "live",
		featured: true,
		date: "2026-12-08",
		stack: ["Next.js", "TypeScript", "AdonisJS", "PostgreSQL", "Docker", "Gotenberg", "Tiptap"],
		live: "https://comptaopen.com",
		articles: ["comptaopen-launch", "how-comptaopen-is-built"],
		cover: "cover-live.webp",
		video: "", // test video done, will replace with a proper demo once I have one
	},
	{
		key: "brand-artisan",
		type: "tool",
		featured: true,
		date: "2026-06-26",
		stack: ["TypeScript", "React", "Satori", "resvg", "Node.js"],
		github: "https://github.com/roslove44/brand-artisan",
		live: "https://www.npmjs.com/package/brand-artisan",
		articles: ["brand-artisan-jsx-to-image"],
		cover: "cover.png",
	},
	{
		key: "bailto",
		type: "saas",
		featured: true,
		date: "2026-01-26",
		live: "https://bailto.com",
		stack: ["Next.js", "Supabase", "TypeScript", "Tiptap", "shadcn/ui"],
		cover: "cover.webp",
		owner: { name: "Marius DJENONTIN", url: "https://github.com/mariusdjen", social: "github" }
	},
	{
		key: "gmaps-scraper",
		type: "tool",
		featured: true,
		date: "2025-01-13",
		stack: ["Python", "Selenium", "BeautifulSoup"],
		github: "https://github.com/roslove44/GoogleMapsScrape",
		cover: "cover.webp",
	},
];

export const PROJECTS: Project[] = [
	...HIGHLIGHTED_PROJECTS,
	{
		key: "lemarchedelacom",
		type: "website",
		featured: false,
		date: "2024-10-27",
		live: "https://lemarchedelacom.fr",
		stack: ["WordPress", "Symfony"],
		cover: "cover.webp",
	},
	{
		key: "fmcbenin",
		type: "website",
		featured: false,
		date: "2024-06-26",
		live: "https://fmcbenin.com",
		stack: ["Symfony", "Twig", "Stimulus", "Bootstrap"],
		cover: "cover.webp",
	},
	{
		key: "csplus",
		type: "website",
		featured: false,
		date: "2024-08-20",
		live: "https://csplusbj.com",
		stack: ["Symfony", "Twig", "MySQL", "Bootstrap"],
		cover: "cover.webp",
	},
];

// Newest first: the order of the projects page and of the previous and next links on a project page
export const PROJECTS_BY_DATE: Project[] = [...PROJECTS].sort((a, b) => b.date.localeCompare(a.date));

export function getProject(key: string): Project | undefined {
	return PROJECTS.find((project) => project.key === key);
}
