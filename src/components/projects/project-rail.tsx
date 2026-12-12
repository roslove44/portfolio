"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLinkIcon } from "lucide-react";
import { GitHubAltIcon } from "@/components/ui/icons";
import type { Project } from "@/data/projects";
import type { CardRect } from "@/components/projects/project-modal";
import { outboundLink } from "@/utils/outbound-link";

interface Props {
	projects: Project[];
	t: (key: string) => string;
	onSelect: (project: Project, rect: CardRect) => void;
}

// Gap between cards, kept in sync with the rail's gap-4
const GAP = 16;

// Horizontal rail of project cards. The rail bleeds to both edges of the viewport while
// its first card stays aligned on the page column, then snaps card by card. The wrapper is
// a size container, so 50cqw is half the column: the same offset works for the margin, the
// padding and the scroll padding, whose percentages would each resolve against a different box.
export default function ProjectRail({ projects, t, onSelect }: Props) {
	const railRef = useRef<HTMLUListElement>(null);
	const [scroll, setScroll] = useState({ atStart: true, atEnd: false, thumb: 1, offset: 0 });

	const update = useCallback(() => {
		const rail = railRef.current;
		if (!rail) return;
		const max = rail.scrollWidth - rail.clientWidth;
		setScroll({
			atStart: rail.scrollLeft <= 1,
			atEnd: rail.scrollLeft >= max - 1,
			thumb: rail.clientWidth / rail.scrollWidth,
			offset: rail.scrollLeft / rail.scrollWidth,
		});
	}, []);

	useEffect(() => {
		const rail = railRef.current;
		if (!rail) return;
		update();
		const observer = new ResizeObserver(update);
		observer.observe(rail);
		return () => observer.disconnect();
	}, [update]);

	const scrollByCard = (direction: 1 | -1) => {
		const rail = railRef.current;
		const card = rail?.firstElementChild as HTMLElement | null;
		if (!rail || !card) return;
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		rail.scrollBy({ left: direction * (card.offsetWidth + GAP), behavior: reducedMotion ? "auto" : "smooth" });
	};

	return (
		<div className="@container">
			<ul
				ref={railRef}
				onScroll={update}
				aria-label={t("title")}
				className="-my-2 mx-[calc(50cqw-50vw)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50vw-50cqw)] py-2 scroll-px-[calc(50vw-50cqw)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
			>
				{projects.map((project, i) => (
					<li key={project.key} className="group relative w-[78vw] max-w-[340px] shrink-0 snap-start">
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
										sizes="(min-width: 436px) 340px, 78vw"
										className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
									/>
								)}
							</div>
							<div className="flex flex-1 flex-col px-1.5 pb-1 pt-3">
								<div className="flex items-baseline justify-between gap-2">
									<h3 className="text-sm font-medium tracking-tight text-text-primary">{t(`${project.key}.name`)}</h3>
									<span className="font-mono text-[11px] text-text-secondary" aria-hidden="true">
										{String(i + 1).padStart(2, "0")}
									</span>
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
										{...outboundLink(project.live, "project-rail")}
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
				))}
			</ul>

			<div className="mt-4 flex items-center gap-4">
				<div className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-border" aria-hidden="true">
					<div
						className="absolute inset-y-0 rounded-full bg-text-secondary"
						style={{ left: `${scroll.offset * 100}%`, width: `${scroll.thumb * 100}%` }}
					/>
				</div>
				<div className="flex items-center gap-1.5">
					<button
						type="button"
						onClick={() => scrollByCard(-1)}
						disabled={scroll.atStart}
						aria-label={t("rail.prev")}
						className="grid size-7 place-items-center rounded-full border border-border text-text-secondary transition-colors hover:border-text-secondary/50 hover:text-text-primary disabled:pointer-events-none disabled:opacity-40"
					>
						<ArrowLeft size={14} />
					</button>
					<button
						type="button"
						onClick={() => scrollByCard(1)}
						disabled={scroll.atEnd}
						aria-label={t("rail.next")}
						className="grid size-7 place-items-center rounded-full border border-border text-text-secondary transition-colors hover:border-text-secondary/50 hover:text-text-primary disabled:pointer-events-none disabled:opacity-40"
					>
						<ArrowRight size={14} />
					</button>
				</div>
			</div>
		</div>
	);
}
