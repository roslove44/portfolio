import sizes from "@/data/image-sizes.json";

// Width and height of each image in public/, measured by scripts/image-sizes.mjs
const IMAGE_SIZES: Record<string, number[] | undefined> = sizes;

/** Width and height of an image in public/, or undefined when it has not been measured */
export function getImageSize(src: string): { width: number; height: number } | undefined {
	const size = IMAGE_SIZES[src];
	return size ? { width: size[0], height: size[1] } : undefined;
}

/** Width divided by height of an image in public/, or undefined when it has not been measured */
export function getImageRatio(src: string): number | undefined {
	const size = getImageSize(src);
	return size ? size.width / size.height : undefined;
}
