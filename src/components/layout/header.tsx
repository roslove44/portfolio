import { Link } from "@/i18n/navigation";
import ThemeToggle from "@/components/ui/theme-toggle";
import LangSwitch from "@/components/ui/lang-switch";
import HeaderNav from "@/components/layout/header-nav";

export default function Header() {
	return (
		<header className="flex flex-wrap items-end gap-x-5 gap-y-3 py-8">
			<a
				href="#main-content"
				className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:ring-2 focus:ring-accent"
			>
				Skip to content
			</a>
			<Link href="/" className="text-sm font-medium text-text-primary transition-opacity hover:opacity-70">
				rostand.dev
			</Link>
			{/* Sets the logo apart from the nav, whose active link has the same color. Below sm the nav takes
			its own row under the logo and the controls, so it needs no separator. */}
			<span aria-hidden="true" className="-mx-1.5 mb-[3px] hidden h-3.5 w-px bg-border sm:block" />
			<HeaderNav className="order-last w-full sm:order-none sm:w-auto" />
			<div className="ml-auto flex shrink-0 items-center gap-2">
				<LangSwitch />
				<ThemeToggle />
			</div>
		</header>
	);
}
