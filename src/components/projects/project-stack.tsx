import clsx from "clsx";

// Long enough to fill the widest line; the overflow is clipped
const DOTS = "·".repeat(120);

interface Props {
	/** Working directory shown in the title bar, e.g. ~/projects/comptaopen */
	path: string;
	/** Without category, the techs are listed without a folder */
	groups: { category?: string; techs: { name: string; desc?: string }[] }[];
}

// A project's stack as a static terminal, in the style of the stack modal: one folder per category when
// there are layers to show, each tech with its description at the end of a dotted line.
// Rendered on the server, so it is in the HTML.
export default function ProjectStack({ path, groups }: Props) {
	return (
		<div className="overflow-hidden rounded-lg border border-terminal-border bg-terminal-bg font-mono text-sm">
			<div className="flex items-center gap-2 border-b border-terminal-border bg-terminal-header px-4 py-2.5" aria-hidden="true">
				<div className="flex gap-1.5">
					<span className="size-3 rounded-full bg-terminal-dot-close" />
					<span className="size-3 rounded-full bg-terminal-dot-minimize" />
					<span className="size-3 rounded-full bg-terminal-dot-maximize" />
				</div>
				<span className="flex-1 truncate text-center text-xs text-terminal-text-muted">
					<span className="hidden sm:inline">rostand@dev: </span>
					{path}
				</span>
			</div>

			<div className="p-4 leading-relaxed">
				{groups.map(({ category, techs }, i) => (
					<div key={category ?? "stack"} className={i === 0 ? undefined : "mt-6"}>
						{category && <p className="text-terminal-category">{category}/</p>}
						<ul>
							{techs.map((tech) => (
								<li key={tech.name} className={clsx("flex items-baseline gap-x-2", category && "pl-2")}>
									<span className="shrink-0 text-terminal-text">{tech.name}</span>
									{tech.desc && (
										<>
											<span className="mx-1.5 hidden min-w-2 flex-1 overflow-hidden text-terminal-text-dim sm:inline" aria-hidden="true">
												{DOTS}
											</span>
											{/* Wraps on narrow screens rather than being cut */}
											<span className="min-w-0 flex-1 text-right text-terminal-text-muted sm:flex-none sm:shrink-0">{tech.desc}</span>
										</>
									)}
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</div>
	);
}
