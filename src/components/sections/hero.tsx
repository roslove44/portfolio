import { useTranslations } from "next-intl";
import { ExternalLinkIcon } from "lucide-react";
import SocialLinks from "@/components/ui/social-links";
import ContactCta from "@/components/ui/contact-cta";
import Avatar from "@/components/ui/avatar";
import AvailabilityBadge from "@/components/ui/availability-badge";
import { outboundLink } from "@/utils/outbound-link";

function Bullet({ children }: { children: React.ReactNode }) {
	return (
		<li className="relative pl-4">
			<span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-text-secondary" aria-hidden="true" />
			{children}
		</li>
	);
}

function TechName({ children }: { children: React.ReactNode }) {
	return (
		<span className="text-text-primary underline decoration-accent/30 underline-offset-4">
			{children}
		</span>
	);
}

export default function Hero() {
	const t = useTranslations("hero");
	const comptaOpen = outboundLink("https://comptaopen.com", "hero");

	return (
		<section className="py-8">
			<div className="flex items-center justify-between flex-col sm:flex-row gap-2">
				<div className="flex items-center gap-3">
					<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
						{t("greeting")}
						<span className="sr-only"> - Full Stack Developer</span>
					</h1>
					<Avatar />
				</div>
				<SocialLinks />
			</div>

			<div className="mt-4">
				<AvailabilityBadge label={t("availability")} />
			</div>

			<ul className="mt-5 space-y-2 text-text-primary text-[15px]">
				<Bullet>{t("bullet1")}</Bullet>
				<Bullet>
					{t("bullet2_prefix")}
					<TechName>PHP</TechName>, <TechName>Next.js</TechName>{" "}
					{t("and")} <TechName>AdonisJS</TechName>
					{t("bullet2_suffix")}
				</Bullet>
				<Bullet>
					{t("bullet3_prefix")}
					<a
						href={comptaOpen.href}
						target="_blank"
						rel={comptaOpen.rel}
						className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent"
					>
						ComptaOpen
						<ExternalLinkIcon size={13} className="ml-1 inline-block align-[-1px]" aria-hidden="true" />
					</a>
					{t("bullet3_suffix")}
				</Bullet>
			</ul>

			<p className="mt-6 text-text-primary text-[15px]">
				{t("cta")} {" "}
				<ContactCta text={t("ctaLink")} />
			</p>
		</section>
	);
}
