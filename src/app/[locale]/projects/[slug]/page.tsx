import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata, ResolvingMetadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { PROJECTS, PROJECTS_BY_DATE, getProject } from "@/data/projects";
import { getBlogPost } from "@/lib/blog";
import { buildMetadataAlternates, localeUrl, buildBreadcrumbLd, WEBSITE_ID } from "@/lib/metadata";
import { buildProjectLd, groupStack, projectCover, projectPath } from "@/lib/projects";
import BlogCard from "@/components/blog/blog-card";
import ProjectMedia from "@/components/projects/project-media";
import ProjectStack from "@/components/projects/project-stack";
import { GitHubAltIcon, GitHubIcon, LinkedInIcon, XIcon } from "@/components/ui/icons";
import { formatDate } from "@/utils/date";
import { outboundLink } from "@/utils/outbound-link";

const SOCIAL_ICONS = { github: GitHubIcon, x: XIcon, linkedin: LinkedInIcon } as const;

export function generateStaticParams() {
	return routing.locales.flatMap((locale) => PROJECTS.map((project) => ({ locale, slug: project.key })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }, parent: ResolvingMetadata): Promise<Metadata> {
	const { locale, slug } = await params;
	const project = getProject(slug);
	if (!project) return {};

	const t = await getTranslations({ locale, namespace: "projects" });
	const name = t(`${project.key}.name` as never);
	const description = t(`${project.key}.summary` as never);
	const cover = projectCover(project);
	const images = cover
		? [{ url: cover.url, ...(cover.width && cover.height && { width: cover.width, height: cover.height }), alt: name }]
		: (await parent).openGraph?.images || [];

	return {
		title: name,
		description,
		robots: { index: true, follow: true },
		alternates: buildMetadataAlternates(locale, projectPath(project.key)),
		openGraph: {
			type: "website",
			title: name,
			description,
			url: localeUrl(locale, projectPath(project.key)),
			siteName: "Rostand MIGAN",
			images,
		},
		twitter: {
			card: "summary_large_image",
			title: name,
			description,
			images,
		},
	};
}

// Renders `backticked` spans of a highlight as inline code
function withInlineCode(text: string) {
	return text.split(/`([^`]+)`/).map((part, i) =>
		i % 2 === 1 ? (
			<code key={i} className="rounded border border-border bg-surface px-1 py-px font-mono text-[12px] text-text-primary">
				{part}
			</code>
		) : (
			part
		)
	);
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div className="min-w-0">
			<dt className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">{label}</dt>
			<dd className="mt-1 text-sm text-text-primary">{children}</dd>
		</div>
	);
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
	const { locale, slug } = await params;
	setRequestLocale(locale);

	const project = getProject(slug);
	if (!project) notFound();

	const t = await getTranslations({ locale, namespace: "projects" });
	const th = await getTranslations({ locale, namespace: "header" });
	const ts = await getTranslations({ locale, namespace: "stack" });
	const name = t(`${project.key}.name` as never);
	const summary = t(`${project.key}.summary` as never);
	const role = t.has(`${project.key}.role` as never) ? t(`${project.key}.role` as never) : undefined;
	const kind = t.has(`${project.key}.type` as never) ? t(`${project.key}.type` as never) : undefined;
	const highlights = t.has(`${project.key}.desc` as never) ? (t.raw(`${project.key}.desc` as never) as string[]) : [];
	// A draft or missing article is skipped
	const articles = (project.articles ?? []).flatMap((article) => getBlogPost(locale, article) ?? []);
	const cover = projectCover(project);
	const stackGroups = groupStack(project).map(({ category, techs }) => ({
		category,
		techs: techs.map((tech) => ({ name: tech.name, desc: tech.key && ts.has(`desc.${tech.key}` as never) ? ts(`desc.${tech.key}` as never) : undefined })),
	}));

	const position = PROJECTS_BY_DATE.findIndex((p) => p.key === project.key);
	const previous = PROJECTS_BY_DATE[position - 1];
	const next = PROJECTS_BY_DATE[position + 1];

	const url = localeUrl(locale, projectPath(project.key));
	const projectLd = buildProjectLd(project, locale, name, summary);
	const breadcrumbLd = buildBreadcrumbLd(locale, projectPath(project.key), [
		{ name: th("home"), path: "" },
		{ name: t("pageTitle"), path: "/projects" },
		{ name },
	]);
	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				"@id": `${url}#webpage`,
				url,
				name: `${name} | Rostand MIGAN`,
				description: summary,
				inLanguage: locale === "fr" ? "fr" : "en",
				isPartOf: { "@id": WEBSITE_ID },
				mainEntity: { "@id": projectLd["@id"] },
				...(cover && { primaryImageOfPage: { "@id": `${url}#cover` } }),
			},
			{
				...projectLd,
				mainEntityOfPage: { "@id": `${url}#webpage` },
				...(cover && { image: { "@id": `${url}#cover` } }),
			},
			...(cover
				? [{
					"@type": "ImageObject",
					"@id": `${url}#cover`,
					url: cover.url,
					contentUrl: cover.url,
					...(cover.width && cover.height && { width: cover.width, height: cover.height }),
					caption: name,
				}]
				: []),
		],
	};

	const liveHost = project.live ? new URL(project.live).hostname.replace(/^www\./, "") : undefined;
	const showStatus = project.status && project.status !== "completed";
	const OwnerIcon = project.owner ? SOCIAL_ICONS[project.owner.social] : undefined;

	return (
		<article className="py-8">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<Link
				href="/projects"
				className="mb-6 inline-flex items-center gap-1 text-sm text-text-secondary transition-colors hover:text-accent"
			>
				<ArrowLeft size={14} />
				<span>{t("pageTitle")}</span>
			</Link>

			<header className="mb-8">
				<div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-text-secondary">
					<span>{t(`filters.${project.type}`)}</span>
					<span aria-hidden="true">·</span>
					<time dateTime={project.date}>{formatDate(project.date, locale, { year: "numeric" })}</time>
					{showStatus && (
						<span className="ms-1 flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 font-sans text-[11px] font-medium normal-case tracking-normal text-text-primary">
							<span className={`size-1.5 rounded-full ${project.status === "live" ? "bg-emerald-500" : "bg-amber-500"}`} aria-hidden="true" />
							{t(`status.${project.status}`)}
						</span>
					)}
				</div>
				<h1 className="mt-2 text-2xl font-bold tracking-tight text-text-primary">{name}</h1>
				<p className="mt-2 text-text-secondary">{summary}</p>

				{(project.live || project.github) && (
					<div className="mt-5 flex flex-wrap items-center gap-2">
						{project.live && (
							<a
								{...outboundLink(project.live, "project-page")}
								target="_blank"
								className="inline-flex items-center gap-1 rounded-lg bg-text-primary px-3 py-1.5 text-[13px] font-medium text-background transition-opacity hover:opacity-85"
							>
								{liveHost}
								<ArrowUpRight size={14} aria-hidden="true" />
							</a>
						)}
						{project.github && (
							<a
								href={project.github}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-[13px] font-medium text-text-primary transition-colors hover:border-text-secondary/50"
							>
								<GitHubAltIcon className="size-3.5" />
								GitHub
							</a>
						)}
					</div>
				)}
			</header>

			<ProjectMedia
				name={name}
				cover={cover?.src}
				images={(project.images ?? []).map((image) => `/projects/${project.key}/${image}`)}
				video={project.video || undefined}
				labels={{ zoom: t("page.zoom"), video: t("labels.video"), gallery: t("page.gallery") }}
			/>

			<dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-border py-5 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none">
				{role && <Fact label={t("labels.role")}>{role}</Fact>}
				{kind && <Fact label={t("labels.type")}>{kind}</Fact>}
				<Fact label={t("labels.date")}>
					<time dateTime={project.date}>{formatDate(project.date, locale, { month: "long", year: "numeric" })}</time>
				</Fact>
				{project.owner && OwnerIcon && (
					<Fact label={t("labels.owner")}>
						<a
							href={project.owner.url}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
						>
							<OwnerIcon className="size-3.5" />
							{project.owner.name}
						</a>
					</Fact>
				)}
			</dl>

			{highlights.length > 0 && (
				<section className="mt-10">
					<h2 className="font-semibold tracking-wide text-text-primary">{t("page.highlights")}</h2>
					<ol className="mt-3 divide-y divide-border">
						{highlights.map((highlight, i) => (
							<li key={i} className="flex gap-4 py-3 text-sm leading-relaxed text-text-primary">
								<span className="pt-0.5 font-mono text-[11px] text-text-secondary" aria-hidden="true">
									{String(i + 1).padStart(2, "0")}
								</span>
								<p>{withInlineCode(highlight)}</p>
							</li>
						))}
					</ol>
				</section>
			)}

			{project.stack.length > 0 && (
				<section className="mt-10">
					<h2 className="font-semibold tracking-wide text-text-primary">{t("page.stack")}</h2>
					<div className="mt-4">
						<ProjectStack path={`~/projects/${project.key}`} groups={stackGroups} />
					</div>
				</section>
			)}

			{articles.length > 0 && (
				<section className="mt-10">
					<h2 className="font-semibold tracking-wide text-text-primary">{t("page.articles")}</h2>
					<div className="mt-3 grid grid-cols-1 gap-y-2">
						{articles.map((post) => (
							<BlogCard key={post.slug} post={post} />
						))}
					</div>
				</section>
			)}

			{(previous || next) && (
				<nav aria-label={t("page.nav")} className="mt-12 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2">
					{previous && (
						<Link
							href={projectPath(previous.key)}
							className="group rounded-xl border border-border p-4 transition-colors hover:border-text-secondary/40"
						>
							<span className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-text-secondary">
								<ArrowLeft size={12} className="transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
								{t("page.previous")}
							</span>
							<span className="mt-1 block text-sm font-medium text-text-primary">{t(`${previous.key}.name` as never)}</span>
						</Link>
					)}
					{next && (
						<Link
							href={projectPath(next.key)}
							className="group rounded-xl border border-border p-4 text-right transition-colors hover:border-text-secondary/40 sm:col-start-2"
						>
							<span className="flex items-center justify-end gap-1 font-mono text-[11px] uppercase tracking-wider text-text-secondary">
								{t("page.next")}
								<ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
							</span>
							<span className="mt-1 block text-sm font-medium text-text-primary">{t(`${next.key}.name` as never)}</span>
						</Link>
					)}
				</nav>
			)}
		</article>
	);
}
