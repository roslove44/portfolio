"use client";
import { useState } from "react";
import Image from "next/image";
import { PlayIcon } from "lucide-react";
import Lightbox, { type Slide } from "@/components/ui/lightbox";
import { toEmbedUrl } from "@/utils/video";

interface Props {
	name: string;
	cover?: string;
	images: string[];
	video?: string;
	labels: { zoom: string; video: string; gallery: string };
}

// Cover of a project page, in the same frame as the project cards, then the screenshots if any.
// Every image opens the lightbox, which also plays the video when the project has one.
export default function ProjectMedia({ name, cover, images, video, labels }: Props) {
	const [open, setOpen] = useState(false);
	const [start, setStart] = useState(0);
	const show = (index: number) => {
		setStart(index);
		setOpen(true);
	};

	const slides: Slide[] = [
		...(video ? [{ type: "video" as const, embedUrl: toEmbedUrl(video) }] : []),
		...(cover ? [{ type: "image" as const, src: cover, alt: name }] : []),
		...images.map((src) => ({ type: "image" as const, src, alt: name })),
	];
	const first = video ? 1 : 0;
	const imageStart = first + (cover ? 1 : 0);

	return (
		<>
			{(cover || video) && (
				<div className="rounded-xl border border-border bg-surface p-2">
					{cover && (
						<button
							type="button"
							onClick={() => show(first)}
							aria-label={labels.zoom}
							className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-lg bg-background"
						>
							<Image
								src={cover}
								alt={name}
								fill
								loading="eager"
								fetchPriority="high"
								sizes="(min-width: 768px) 704px, 100vw"
								className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-[1.02] sm:p-6"
							/>
						</button>
					)}
					{video && (
						<button
							type="button"
							onClick={() => show(0)}
							className="flex not-first:mt-2 w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-background hover:text-text-primary"
						>
							<PlayIcon size={12} className="fill-current" aria-hidden="true" />
							{labels.video}
						</button>
					)}
				</div>
			)}

			{images.length > 0 && (
				<section className="mt-10">
					<h2 className="font-semibold tracking-wide text-text-primary">{labels.gallery}</h2>
					<ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
						{images.map((src, i) => (
							<li key={src}>
								<button
									type="button"
									onClick={() => show(imageStart + i)}
									aria-label={labels.zoom}
									className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-lg border border-border bg-surface"
								>
									<Image
										src={src}
										alt=""
										fill
										sizes="(min-width: 640px) 352px, 100vw"
										className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
									/>
								</button>
							</li>
						))}
					</ul>
				</section>
			)}

			{/* Lightbox reads its starting slide once, so it remounts (while closed) when another one is asked for */}
			<Lightbox key={start} slides={slides} initialIndex={start} open={open} onClose={() => setOpen(false)} />
		</>
	);
}
