import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import CodeBlock from "./code-block";
import BlogImage from "./blog-image";
import BlogVideo from "./blog-video";
import BlogGallery from "./blog-gallery";
import PromptBlock from "./prompt-block";
import Lead from "./lead";
import Warning from "./warning";
import { outboundLink } from "@/utils/outbound-link";
import { getImageRatio } from "@/lib/image-sizes";

// Passes each image's real proportions, so the text below does not jump when the image loads
function SizedBlogImage(props: ComponentProps<typeof BlogImage>) {
	return <BlogImage {...props} ratio={props.ratio ?? getImageRatio(props.src)} />;
}

export const mdxComponents: MDXComponents = {
	pre: (props) => <CodeBlock {...props} />,
	figure: (props) =>
		"data-rehype-pretty-code-figure" in props ? (
			<figure className="my-6 [&>div]:my-0 [&:has(figcaption)>div]:rounded-t-none" {...props} />
		) : (
			<figure {...props} />
		),
	figcaption: (props) =>
		"data-rehype-pretty-code-title" in props ? (
			<figcaption
				className="rounded-t-lg bg-terminal-header px-4 py-2 font-mono text-xs tracking-wide text-terminal-text-muted"
				style={{ marginTop: 0, marginBottom: 0 }}
				{...props}
			/>
		) : (
			<figcaption {...props} />
		),
	table: (props) => (
		<div className="my-6 overflow-x-auto rounded-lg border border-border">
			<table className="w-full border-collapse text-sm" {...props} 
			style={{marginTop: "0", marginBottom: "0"}}
			/>
		</div>
	),
	thead: (props) => <thead className="bg-surface" {...props} />,
	tbody: (props) => <tbody className="divide-y divide-border" {...props} />,
	tr: (props) => <tr className="divide-x divide-border" {...props} />,
	th: (props) => <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary" {...props} />,
	td: (props) => <td className="px-4 py-3 text-text-primary align-top" {...props} />,
	a: ({ href, ...props }) => {
		const isExternal = href?.startsWith("http") && !href?.includes("rostand.dev");
		if (!href || !isExternal) return <a href={href} {...props} />;
		return <a {...outboundLink(href, "blog")} target="_blank" {...props} />;
	},
	img: (props) => <SizedBlogImage src={props.src ?? ""} alt={props.alt ?? ""} />,
	BlogImage: SizedBlogImage,
	BlogVideo,
	BlogGallery,
	PromptBlock,
	Lead,
	Warning,
};
