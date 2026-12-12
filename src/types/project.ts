export type ProjectType = "saas" | "app" | "tool" | "website";

export const PROJECT_TYPES: ProjectType[] = ["saas", "app", "tool", "website"];

export type ProjectStatus = "in-progress" | "live" | "completed";

export type Project = {
	key: string;
	type: ProjectType;
	status?: ProjectStatus;
	featured: boolean;
	date: string;
	stack: string[];
	github?: string;
	live?: string;
	articles?: string[]; // slugs of the related articles in content/blog/<locale>/, shown on the project page
	video?: string;
	images?: string[];
	cover?: string;
	owner?: { name: string; url: string; social: "github" | "x" | "linkedin" };
};
