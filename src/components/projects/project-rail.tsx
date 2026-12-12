"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import type { CardRect } from "@/components/projects/project-modal";
import ProjectTile from "@/components/projects/project-tile";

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
					<ProjectTile
						key={project.key}
						project={project}
						t={t}
						onSelect={onSelect}
						label={
							<span className="font-mono text-[11px] text-text-secondary" aria-hidden="true">
								{String(i + 1).padStart(2, "0")}
							</span>
						}
						sizes="(min-width: 436px) 340px, 78vw"
						placement="project-rail"
						className="w-[78vw] max-w-[340px] shrink-0 snap-start"
					/>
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
