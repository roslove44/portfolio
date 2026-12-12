import sizes from "@/data/image-sizes.json";

// Width and height of each image in public/, measured by scripts/image-sizes.mjs
const IMAGE_SIZES: Record<string, number[] | undefined> = sizes;

/** Width divided by height of an image in public/, or undefined when it has not been measured */
export function getImageRatio(src: string): number | undefined {
	const size = IMAGE_SIZES[src];
	return size ? size[0] / size[1] : undefined;
}
