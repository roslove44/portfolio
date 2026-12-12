export const SITE_URL = "https://www.rostand.dev";

export const CAL_LINK = "rostand-dev/let-s-build-something";

// CV per locale: the route that opens it, the PDF in public/ and the name it downloads under
export const RESUMES = {
	en: { route: "/resume", file: "resume.pdf", downloadName: "Rostand_MIGAN_Resume.pdf" },
	fr: { route: "/cv", file: "resume-fr.pdf", downloadName: "Rostand_MIGAN_CV.pdf" },
} as const;

export function getResume(locale: string) {
	return locale === "fr" ? RESUMES.fr : RESUMES.en;
}

export const SOCIAL_LINKS = {
	github: "https://github.com/roslove44",
	linkedin: "https://www.linkedin.com/in/rostand-migan/",
	x: "https://x.com/migan_rostand",
	npm: "https://www.npmjs.com/~rostand_dev",
	builderswave: "https://builderswave.com/builder/rostand-migan",
	email: "hello@rostand.dev",
	gmail: "rostandmigan68@gmail.com"
} as const;

export const TWITTER_HANDLE = "@migan_rostand";

export const AVATAR = {
	path: "/avatar.webp",
	width: 896,
	height: 1152,
	caption: "Rostand MIGAN",
} as const;

export type Tech = { name: string; key: string };

export const STACK_CATEGORIES: Record<string, Tech[]> = {
	frontend: [
		{ name: "Next.js", key: "nextjs" },
		{ name: "React", key: "react" },
		{ name: "TypeScript", key: "typescript" },
		{ name: "Tailwind CSS", key: "tailwindcss" },
		{ name: "Motion", key: "motion" },
	],
	backend: [
		{ name: "Symfony", key: "symfony" },
		{ name: "Laravel", key: "laravel" },
		{ name: "AdonisJS", key: "adonisjs" },
		{ name: "Node.js", key: "nodejs" },
		{ name: "Go", key: "go" },
		{ name: "Python", key: "python" },
		{ name: "PHP", key: "php" },
		{ name: "API Platform", key: "apiplatform" },
		{ name: "Docker", key: "docker" },
		{ name: "Linux / VPS", key: "linux" },
	],
	database: [
		{ name: "PostgreSQL", key: "postgresql" },
		{ name: "MySQL", key: "mysql" },
		{ name: "SQLite", key: "sqlite" },
		{ name: "Redis", key: "redis" },
		{ name: "MongoDB", key: "mongodb" },
	],
	cms: [
		{ name: "WordPress", key: "wordpress" },
		{ name: "Payload CMS", key: "payloadcms" },
		{ name: "Directus", key: "directus" },
	],
	ai: [
		{ name: "Claude Code", key: "claudecode" },
		{ name: "MCP", key: "mcp" },
	],
	tests: [
		{ name: "Jest", key: "jest" },
		{ name: "Vitest", key: "vitest" },
		{ name: "Playwright", key: "playwright" },
		{ name: "Cypress", key: "cypress" },
	],
	tools: [
		{ name: "Git", key: "git" },
		{ name: "GitHub Actions", key: "githubactions" },
		{ name: "Vercel", key: "vercel" },
		{ name: "Figma", key: "figma" },
		{ name: "VS Code", key: "vscode" },
	],
};

// Techs used in projects but not listed in the stack section, with the category they get in a project's terminal
export const PROJECT_TECHS: Record<string, Tech & { category: string }> = {
	Tiptap: { name: "Tiptap", key: "tiptap", category: "frontend" },
	"shadcn/ui": { name: "shadcn/ui", key: "shadcnui", category: "frontend" },
	Twig: { name: "Twig", key: "twig", category: "frontend" },
	Stimulus: { name: "Stimulus", key: "stimulus", category: "frontend" },
	Bootstrap: { name: "Bootstrap", key: "bootstrap", category: "frontend" },
	Gotenberg: { name: "Gotenberg", key: "gotenberg", category: "backend" },
	Satori: { name: "Satori", key: "satori", category: "backend" },
	resvg: { name: "resvg", key: "resvg", category: "backend" },
	Selenium: { name: "Selenium", key: "selenium", category: "backend" },
	BeautifulSoup: { name: "BeautifulSoup", key: "beautifulsoup", category: "backend" },
	Supabase: { name: "Supabase", key: "supabase", category: "database" },
};
