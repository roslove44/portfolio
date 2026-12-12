import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { BlogPost } from "@/lib/blog";
import { formatDate } from "@/utils/date";

interface Props {
	post: BlogPost;
}

export default function BlogCard({ post }: Props) {
	const locale = useLocale();

	return (
		<Link
			href={`/blog/${post.slug}`}
			className="group relative rounded-sm border border-transparent px-2 py-1.5 text-left transition-all duration-200 hover:border-border/60 hover:bg-surface/60 hover:shadow-xs hover:backdrop-blur-md dark:hover:border-border/40 dark:hover:bg-surface/40"
		>
			<div className="flex items-start justify-between gap-2">
				<h3 className="text-sm font-medium text-text-primary line-clamp-2">
					{post.title}
				</h3>
				<time className="shrink-0 text-xs text-text-secondary" dateTime={post.date}>
					{formatDate(post.date, locale, { month: "short", day: "numeric" })}
				</time>
			</div>
			<p className="mt-0.5 text-[13px] text-text-secondary line-clamp-2">
				{post.description}
			</p>

			{post.tags && post.tags.length > 0 && (
				<div className="mt-1.5 flex flex-wrap gap-x-1.5 gap-y-0.5 font-medium" aria-label={`Tags: ${post.tags.join(", ")}`} role="list">
					{post.tags.map((tag) => (
						<span key={tag} className="text-[11px] text-text-secondary" role="listitem" aria-label={tag}>
							<span aria-hidden="true">#</span>{tag}
						</span>
					))}
				</div>
			)}
		</Link>
	);
}
