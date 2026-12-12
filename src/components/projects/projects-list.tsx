"use client";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "motion/react";
import { PROJECTS, PROJECT_TYPES, type Project, type ProjectType } from "@/data/projects";
import ProjectTile from "@/components/projects/project-tile";
import ProjectModal, { type CardRect } from "@/components/projects/project-modal";
import { formatDate } from "@/utils/date";

type Filter = "all" | ProjectType;
const FILTERS: Filter[] = ["all", ...PROJECT_TYPES];

function getFilteredProjects(filter: Filter): Project[] {
	const projects = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);
	return [...projects].sort((a, b) => b.date.localeCompare(a.date));
}

export default function ProjectsList() {
	const t = useTranslations("projects");
	const locale = useLocale();
	const [filter, setFilter] = useState<Filter>("all");
	const [selected, setSelected] = useState<{ project: Project; rect: CardRect | null } | null>(null);
	const projects = getFilteredProjects(filter);
	const openProject = (project: Project, rect: CardRect) => setSelected({ project, rect });

	return (
		<>
			<div className="mb-6 flex items-center justify-between">
				<h1 className="text-xl font-semibold tracking-tight text-text-primary">
					{t("title")}
				</h1>

				<h2 className="sr-only">
					{t("list")}
				</h2>

				<div
					role="radiogroup"
					className="relative flex items-center gap-0.5 rounded-lg border border-border bg-border/50 px-0.5 py-0.5 dark:bg-surface"
				>
					{FILTERS.map((id) => {
						const isActive = filter === id;
						return (
							<button
								key={id}
								role="radio"
								aria-checked={isActive}
								onClick={() => setFilter(id)}
								className="relative z-10 rounded-md px-1.5 py-px transition-colors"
							>
								<span className={`text-xs font-medium ${isActive ? "text-text-primary" : "text-text-primary/70 hover:text-text-primary"}`}>
									{t(`filters.${id}`)}
								</span>
								{isActive && (
									<motion.span
										layoutId="project-filter"
										className="absolute inset-0 rounded-md bg-background shadow-sm"
										style={{ zIndex: -1 }}
										transition={{ type: "spring", stiffness: 500, damping: 35 }}
									/>
								)}
							</button>
						);
					})}
				</div>
			</div>

			{(filter === "all" || filter === "website") && (
				<p className="mb-4 text-[13px] text-text-secondary">{t("websiteDisclaimer")}</p>
			)}

			{projects.length === 0 ? (
				<p className="text-sm text-text-secondary text-center">{t("empty")}</p>
			) : (
				<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					{projects.map((project) => (
						<ProjectTile
							key={project.key}
							project={project}
							t={t}
							onSelect={openProject}
							label={
								<time className="shrink-0 font-mono text-[11px] text-text-secondary" dateTime={project.date}>
									{formatDate(project.date, locale, { month: "short", year: "numeric" })}
								</time>
							}
							sizes="(min-width: 640px) 352px, 100vw"
							placement="project-card"
						/>
					))}
				</ul>
			)}

			<ProjectModal
				project={selected?.project ?? null}
				cardRect={selected?.rect ?? null}
				onClose={() => setSelected(null)}
			/>
		</>
	);
}
