interface Props {
	label?: string;
	children: React.ReactNode;
}

export default function Warning({ label = "Attention", children }: Props) {
	return (
		<div role="note" className="my-6 rounded-2xl bg-amber-50 px-5 py-4 text-amber-950 sm:px-6 dark:bg-amber-400/10 dark:text-amber-100">
			<p className="not-prose text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">{label}</p>
			<div className="mt-1 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">{children}</div>
		</div>
	);
}
