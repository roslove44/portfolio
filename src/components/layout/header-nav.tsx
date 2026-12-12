"use client";
import NextLink from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { getResume } from "@/data/constants";

const SECTIONS = ["projects", "blog"] as const;

function linkClass(active: boolean) {
	return `text-sm transition-colors hover:text-text-primary ${active ? "text-text-primary" : "text-text-secondary"}`;
}

// Main sections of the site, so every page links to them from the top
export default function HeaderNav({ className = "" }: { className?: string }) {
	const t = useTranslations("header");
	const pathname = usePathname();
	const resume = getResume(useLocale());

	return (
		<nav aria-label={t("nav")} className={`flex items-center gap-4 ${className}`}>
			{SECTIONS.map((section) => {
				const href = `/${section}`;
				const active = pathname === href || pathname.startsWith(`${href}/`);
				return (
					<Link key={section} href={href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
						{t(section)}
					</Link>
				);
			})}
			<NextLink href={resume.route} className={linkClass(false)}>
				{t("resume")}
			</NextLink>
		</nav>
	);
}
