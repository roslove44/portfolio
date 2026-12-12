import type { ReactNode } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ExternalLinkIcon } from "lucide-react";
import { GitHubAltIcon } from "@/components/ui/icons";
import type { Project } from "@/data/projects";
import type { CardRect } from "@/components/projects/project-modal";
import { outboundLink } from "@/utils/outbound-link";

interface Props {
	project: Project;
	t: (key: string) => string;
	onSelect: (project: Project, rect: CardRect) => void;
	/** Small text right of the name: the rail numbers its cards, the grid dates them */
	label: ReactNode;
	/** next/image sizes of the cover, which depend on the layout */
	sizes: string;
	/** utm_content of the outbound links, to tell placements apart */
	placement: string;
	className?: string;
}

// Framed project card, shared by the home rail and the projects grid. The card itself opens the
// project modal. The status badge and the GitHub and live links sit on top of it, outside the
// button, because a link cannot be nested inside a button.
export default function ProjectTile({ project, t, onSelect, label, sizes, placement, className }: Props) {
	return (
		<li className={clsx("group relative", className)}>
			<button
				type="button"
				onClick={(e) => {
					const r = e.currentTarget.getBoundingClientRect();
					onSelect(project, { top: r.top, left: r.left, width: r.width, height: r.height });
				}}
				className="flex h-full w-full flex-col rounded-xl border border-border bg-surface p-2 text-left transition-colors duration-200 hover:border-text-secondary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
			>
				<div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-background">
					{project.cover && (
						<Image
							src={`/projects/${project.key}/${project.cover}`}
							alt=""
							fill
							sizes={sizes}
							className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
						/>
					)}
				</div>
				<div className="flex flex-1 flex-col px-1.5 pb-1 pt-3">
					<div className="flex items-baseline justify-between gap-2">
						<h3 className="text-sm font-medium tracking-tight text-text-primary">{t(`${project.key}.name`)}</h3>
						{label}
					</div>
					<p className="mt-1 line-clamp-2 text-[12.5px] text-text-secondary">{t(`${project.key}.summary`)}</p>
					{project.stack.length > 0 && (
						<p className="mt-auto truncate pt-3 font-mono text-[11px] text-text-secondary" aria-label={`Stack: ${project.stack.join(", ")}`}>
							{project.stack.map((tech) => `#${tech}`).join(" ")}
						</p>
					)}
				</div>
			</button>

			{project.status && project.status !== "completed" && (
				<span className="pointer-events-none absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-2 py-0.5 text-[11px] font-medium text-text-primary backdrop-blur-md">
					<span className={`size-1.5 rounded-full ${project.status === "live" ? "bg-emerald-500" : "bg-amber-500"}`} aria-hidden="true" />
					{t(`status.${project.status}`)}
				</span>
			)}

			{(project.github || project.live) && (
				<div className="pointer-events-none absolute right-4 top-4 flex items-center gap-2 rounded-full border border-border bg-background/80 px-2 py-1 opacity-0 backdrop-blur-md transition-opacity duration-200 focus-within:pointer-events-auto focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 [@media(hover:none)]:hidden">
					{project.github && (
						<a
							href={project.github}
							target="_blank"
							rel="noopener noreferrer"
							className="text-text-secondary transition-colors hover:text-accent"
							aria-label={`GitHub, ${t(`${project.key}.name`)}`}
						>
							<GitHubAltIcon className="size-3.5" />
						</a>
					)}
					{project.live && (
						<a
							{...outboundLink(project.live, placement)}
							target="_blank"
							className="text-text-secondary transition-colors hover:text-accent"
							aria-label={`${t(`${project.key}.name`)}, Live`}
						>
							<ExternalLinkIcon size={13} />
						</a>
					)}
				</div>
			)}
		</li>
	);
}
