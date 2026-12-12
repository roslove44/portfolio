"use client";
import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/ui/lightbox";

interface Props {
	src: string;
	alt?: string;
	caption?: string;
	/** Width divided by height, so the space kept before the image loads has the right height */
	ratio?: number;
}

const WIDTH = 768;

export default function BlogImage({ src, alt = "", caption, ratio }: Props) {
	const [open, setOpen] = useState(false);
	const slides = [{ type: "image" as const, src, alt }];

	return (
		<>
			<figure className="my-6">
				<button
					type="button"
					onClick={() => setOpen(true)}
					aria-label={alt ? `View image: ${alt}` : "View image in fullscreen"}
					className="group relative w-full cursor-zoom-in overflow-hidden rounded-lg border border-border/30"
				>
					<Image
						src={src}
						alt={alt}
						width={WIDTH}
						height={Math.round(WIDTH / (ratio ?? 16 / 9))}
						// Only for measured images: forcing 16:9 on the others would crop them
						style={ratio ? { aspectRatio: ratio } : undefined}
						className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
					/>
				</button>
				{caption && (
					<figcaption className="mt-2 text-center text-xs text-text-secondary">
						{caption}
					</figcaption>
				)}
			</figure>

			<Lightbox slides={slides} initialIndex={0} open={open} onClose={() => setOpen(false)} />
		</>
	);
}
